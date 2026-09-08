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

- 未サインイン時: 従来どおり localStorage のみで動作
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

MSAL本体はビルド環境を追加せずに使えるよう、`esm.unpkg.com` から v5.19.0 を動的importします。OneDrive同期が未設定またはMSAL取得に失敗した場合でも、従来のlocalStorage動作は継続します。
