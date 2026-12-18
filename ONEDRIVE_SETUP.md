# OneDrive sync setup

この版では、4つの index 値を localStorage に保持したまま、Microsoft Graph の OneDrive App Folder に `settings.json` として同期します。

## 1. Microsoft Entra ID にアプリを登録

Microsoft Entra admin center の **App registrations** で新しいアプリを作成します。

- Supported account types: **Personal Microsoft accounts only**
- Platform: **Single-page application (SPA)**
- Redirect URI: **`https://sato-mas.github.io/baltane-special-unit/redirect.html`**

Client secret は不要です。

## 2. Microsoft Graph 権限を追加

**API permissions** から Microsoft Graph の Delegated permission を追加します。

- `Files.ReadWrite.AppFolder`

## 3. client ID を設定

`js/script.js` の次の1行を変更します。

```javascript
var ONEDRIVE_CLIENT_ID = "81ef77f2-2ef5-4077-a217-152f4161d538";
```

`Application (client) ID` は `81ef77f2-2ef5-4077-a217-152f4161d538` を設定済みです。

## 同期動作

- 同期未利用のブラウザー: 白い背景で従来どおり localStorage のみで動作
- 同期利用済みのブラウザー: サインイン待ちは薄い黄色、通信・クラウド障害は薄い赤色の背景と注意文を表示。通常画面・詳細画面とも同期確認中だけ更新操作を一時停止。サインイン待ち・障害時・保存中は操作可能。同期成功で白い背景に戻る
- 初回サインイン時に OneDrive の `Apps/{アプリ名}/settings.json` を確認
- settings.json が無ければ現在の localStorage 値をアップロード
- 両方にデータがあれば `updatedAt` が新しい側を採用
- `-3`, `-1`, `+1`, `+3` 操作後、750 ms の debounce で OneDrive に保存
- PWA が90秒以上非表示になってから再び前面に来たとき、OneDrive の値を再確認（未サインイン時・自動保存待ち中は除く）

OneDrive 側のファイル形式:

```json
{
  "version": 1,
  "updatedAt": "2026-08-29T10:00:00.000Z",
  "dai-index": 0,
  "eyrlys-index": 0,
  "elsie-index": 0,
  "kaoru-index": 0
}
```

同期用に localStorage へ `onedrive-sync-updated-at` も追加されます。Microsoft Authentication Library (MSAL) の認証キャッシュも localStorage を使用しますが、OneDrive にアップロードするのは上記4つの index と同期時刻だけです。

## ファイル追加について

MSAL Browser v5 の認証応答を受け取るため、プロジェクトのルートに `redirect.html` を追加しています。Microsoftの現行仕様では、popup認証でも専用のredirect bridgeページが必要です。

MSAL本体はビルド環境を追加せずに使えるよう、`esm.unpkg.com` から v5.19.0 を動的importします。OneDrive同期が未設定またはMSAL取得に失敗した場合、同期未利用ならlocalStorage動作を継続し、同期利用済みなら薄い赤色の背景と注意文を表示します。

## 同期利用履歴と注意表示

認証済みアカウントを検出した時点で `onedrive-sync-used=true` をlocalStorageに保存します。認証キャッシュとは別に保持し、同期未確認時は背景色と画面上部の注意文で知らせます。起動時の確認中は薄い黄色、再試行中は直前の注意表示を維持し、同期成功時に解除します。同期確認中は半透明の覆いと「同期確認中…」を表示し、通常・詳細画面の更新ボタンと更新処理を一時停止します。認証初期化（同期利用済みの場合）と同期確認には、それぞれ15秒のタイムアウトを設け、失敗時は薄い赤色の注意表示に切り替えて操作を再開します。通信を中断し、遅れて届いた応答は反映しません。注意文には「変更はこのPCに保存されます。他のPCの変更が未反映の可能性があります。」を含めます。障害中もローカルへの保存を継続します。

旧版からの移行時は、MSALにアカウントが残っていれば利用履歴を記録します。旧版で認証キャッシュが既に消えている場合は一度サインインが必要です。既存の `onedrive-sync-updated-at` はローカルのみの利用でも記録されるため、同期利用の証拠としては使いません。履歴はブラウザーごとなので、サイトデータを削除した場合も過去の利用を判定できなくなります。

## 別PCでサインインが必要になる理由

PC-AとPC-Bの認証キャッシュとMicrosoftログインセッションは別管理であり、PC-Aで利用してもPC-Bの認証情報は更新されません。SPAの更新トークンは通常24時間で期限を迎え、その後の自動認証にはMicrosoft側のセッションなどが必要です。セッション切れやCookie制限で自動認証できなければ、再サインインが必要になります。

- [Microsoft: トークンの有効期間](https://learn.microsoft.com/en-us/entra/msal/javascript/browser/token-lifetimes)
- [Microsoft: 認証キャッシュ](https://learn.microsoft.com/en-us/entra/msal/javascript/browser/caching)

再認証が必要なMSALエラーやHTTP 401はサインイン待ち（黄色）、通信エラーやその他の同期失敗は障害（赤色）として表示します。更新時刻による同期方式は従来どおりのため、古い状態のPCで操作すると、復旧後に他のPCの変更を上書きする可能性があります。

## 状態別の表示と操作

| 状況 | 表示 | 更新操作 |
|---|---|---|
| 同期未利用 | 白・ローカルのみ | 可能 |
| 起動・画面復帰・再ログイン後の同期確認 | 半透明の覆い・同期確認中… | 一時停止 |
| ログイン画面を表示中 | 黄・サインイン中… | 可能 |
| 同期済み | 白・同期済み | 可能 |
| 保存待ち・保存中 | 背景を維持・保存待ち／保存中… | 可能 |
| サインイン待ち | 黄・注意文 | 可能 |
| 通信・クラウド障害／タイムアウト | 赤・注意文 | 可能 |

保存処理も15秒でタイムアウトします。保存を直列に実行し、保存途中に追加操作された場合は「保存待ち」と表示します。再試行中は注意色を維持し、同期成功時に解除します。