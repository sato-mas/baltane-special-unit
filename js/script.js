var FAV_TABLES = {
  "dai": [
    [-1,-1,1,0,0,2], [0,0,-1,-1,2,1], [-1,-1,1,0,0,0], [0,0,-1,-1,1,0], [0,1,0,0,-1,-1],
    [-1,-1,1,0,0,0], [-1,-1,1,0,0,0], [0,0,1,0,-1,-1], [-1,-1,1,0,0,0], [0,0,0,1,-1,-1],
    [-1,-1,1,0,0,0], [0,1,0,0,-1,-1], [0,0,1,0,-1,-1], [0,0,-1,-1,0,1], [1,0,0,0,-1,-1],
    [0,0,-1,-1,0,1], [-1,-1,0,0,1,0], [-1,-1,1,0,0,0], [-1,-1,1,0,0,0], [0,0,0,1,-1,-1],
    [-1,-1,0,0,1,0], [-1,-1,1,0,0,0], [-1,-1,1,0,0,0], [-1,-1,0,0,1,0], [0,0,-1,-1,1,0],
    [-1,-1,0,1,0,0], [-1,-1,0,0,1,0], [-1,-1,1,0,0,0], [0,0,0,1,-1,-1], [1,0,-1,-1,0,0],
    [-1,-1,0,0,0,1], [-1,-1,1,0,0,0], [0,0,0,1,-1,-1], [0,0,1,0,-1,-1], [-1,-1,0,0,1,0],
    [0,0,-1,-1,1,0], [0,0,0,1,-1,-1], [-1,-1,1,0,0,0], [0,0,-1,-1,1,0], [0,1,0,0,-1,-1],
    [-1,-1,1,0,0,0], [0,0,-1,-1,1,0], [-1,-1,1,0,0,0], [0,0,-1,-1,0,1], [1,0,-1,-1,0,0],
    [0,0,-1,-1,0,1], [0,0,1,0,-1,-1], [0,0,-1,-1,0,1], [0,0,1,0,-1,-1], [-1,-1,0,0,1,0],
    [-1,-1,0,1,0,0], [0,0,-1,-1,1,0], [0,0,-1,-1,1,0], [-1,-1,1,0,0,0], [-1,-1,0,0,1,0],
    [0,1,-1,-1,0,0], [0,1,0,0,-1,-1], [0,0,1,0,-1,-1], [0,0,1,0,-1,-1], [0,0,1,0,-1,-1],
    [-1,-1,1,0,0,0], [0,0,1,0,-1,-1], [-1,-1,0,0,1,0], [0,1,0,0,-1,-1], [0,0,0,1,-1,-1],
    [-1,-1,0,0,1,0], [0,0,1,0,-1,-1], [-1,-1,0,0,1,0], [0,0,1,0,-1,-1], [-1,-1,0,0,1,0],
    [0,0,1,0,-1,-1], [0,1,-1,-1,0,0], [-1,-1,1,0,0,0], [1,0,0,0,-1,-1], [0,0,0,1,-1,-1],
    [0,0,1,0,-1,-1], [0,1,-1,-1,0,0], [-1,-1,1,0,0,0], [-1,-1,0,0,1,0], [0,0,1,0,-1,-1],
    [1,0,-1,-1,0,0], [0,0,-1,-1,0,1], [0,1,0,0,-1,-1], [-1,-1,0,0,0,1], [-1,-1,0,0,1,0],
    [1,0,-1,-1,0,0], [-1,-1,0,0,1,0], [-1,-1,0,0,0,1], [0,0,-1,-1,1,0], [1,0,0,0,-1,-1],
    [0,0,-1,-1,1,0], [-1,-1,0,1,0,0], [0,0,1,0,-1,-1], [0,0,-1,-1,1,0], [0,0,0,1,-1,-1],
    [-1,-1,0,0,0,1], [0,0,-1,-1,1,0],
  ],
  "eyrlys": [
    [1,0,0,2,-1,0], [2,0,1,0,0,0], [0,0,0,1,-1,0], [-1,0,1,0,0,0], [1,-1,0,0,0,0],
    [-1,1,0,-1,0,0], [1,0,0,0,0,-1], [1,0,0,0,-1,0], [0,1,-1,-1,0,0], [1,0,-1,0,0,0],
    [0,1,-1,0,0,0], [-1,0,0,-1,1,0], [0,1,0,0,0,-1], [0,1,0,-1,0,0], [0,-1,0,1,-1,0],
    [-1,0,0,0,-1,1], [0,1,-1,0,0,0], [0,-1,0,-1,1,0], [1,0,-1,0,0,0], [0,1,-1,0,0,0],
    [-1,-1,0,0,0,1], [0,0,-1,0,1,-1], [-1,0,0,-1,0,1], [0,0,0,-1,-1,1], [-1,0,-1,1,0,0],
    [-1,1,0,0,0,0], [0,0,0,1,0,-1], [-1,0,1,0,0,-1], [0,-1,-1,0,1,0], [0,-1,0,0,1,0],
    [1,0,0,-1,0,0], [1,0,0,-1,0,0], [1,0,0,0,-1,0], [-1,1,0,0,0,0], [-1,1,0,0,0,-1],
    [-1,1,-1,0,0,0], [1,0,-1,0,0,-1], [0,-1,0,1,0,0], [1,-1,0,0,0,0], [1,0,0,-1,0,0],
    [0,0,-1,1,0,0], [0,-1,1,0,0,0], [0,0,1,-1,0,0], [-1,1,0,0,0,0], [0,0,-1,1,0,0],
    [0,0,1,0,0,-1], [-1,-1,0,1,0,0], [0,-1,-1,1,0,0], [1,0,-1,0,0,0], [0,0,-1,1,0,-1],
    [0,1,0,0,-1,0], [1,0,0,-1,0,0], [1,0,-1,0,0,0], [0,1,0,-1,0,0], [-1,1,0,-1,0,0],
    [0,0,-1,-1,0,1], [-1,0,0,0,0,1], [1,0,0,0,-1,0], [-1,1,0,0,0,0], [0,-1,0,1,-1,0],
    [-1,0,1,0,0,0], [-1,-1,0,0,1,0], [-1,1,0,0,-1,0], [-1,1,0,-1,0,0], [0,0,-1,1,-1,0],
    [1,0,0,-1,0,0], [0,1,0,0,-1,0], [1,0,0,0,0,-1], [1,0,0,0,-1,0], [1,0,0,-1,0,0],
    [0,-1,1,0,0,-1], [-1,1,0,0,-1,0], [-1,1,0,0,0,0], [0,0,1,0,-1,0], [-1,1,0,0,0,-1],
    [1,0,0,0,0,-1], [-1,1,0,0,0,0], [1,-1,0,0,0,0], [-1,1,0,0,0,0], [0,0,0,-1,1,0],
    [1,0,0,0,-1,0], [-1,1,0,-1,0,0], [-1,-1,0,1,0,0], [1,0,0,0,0,-1], [0,-1,0,0,1,0],
    [-1,-1,1,0,0,0], [-1,1,0,0,0,-1], [0,1,0,0,0,-1], [-1,0,0,1,0,0], [0,0,0,1,0,-1],
    [1,0,0,0,0,-1], [0,1,0,0,0,-1], [-1,0,-1,1,0,0], [1,0,0,0,0,-1], [1,0,0,0,-1,-1],
    [0,0,-1,-1,0,1], [0,-1,0,1,0,0]
  ],
  "kaoru": [
    [0,0,1,0,0,2], [0,0,1,0,2,0], [0,1,0,0,0,0], [0,0,0,1,0,0], [0,0,1,0,0,0],
    [0,0,0,0,0,1], [0,1,0,0,0,0], [0,0,0,1,0,0], [0,0,0,0,0,1], [0,0,0,1,0,0],
    [1,0,0,0,0,0], [1,0,0,0,0,0], [0,0,0,0,1,0], [0,0,0,0,0,1], [0,0,0,1,0,0],
    [0,0,0,0,1,0], [0,0,0,0,0,1], [1,0,0,0,0,0], [1,0,0,0,0,0], [1,0,0,0,0,0],
    [0,0,0,0,1,0], [0,0,0,0,0,1], [1,0,0,0,0,0], [0,0,0,0,1,0], [0,0,1,0,0,0],
    [1,0,0,0,0,0], [0,0,0,0,1,0], [0,1,0,0,0,0], [0,0,0,0,0,1], [1,0,0,0,0,0],
    [1,0,0,0,0,0], [0,0,1,0,0,0], [0,0,0,0,0,1], [1,0,0,0,0,0], [0,0,0,0,1,0],
    [1,0,0,0,0,0], [0,1,0,0,0,0], [0,1,0,0,0,0], [0,1,0,0,0,0], [0,0,1,0,0,0],
    [0,1,0,0,0,0], [0,0,0,0,0,1], [0,0,0,0,1,0], [0,0,0,1,0,0], [0,1,0,0,0,0],
    [0,0,1,0,0,0], [0,0,0,0,1,0], [0,0,0,0,0,1], [0,0,1,0,0,0], [0,0,0,0,0,1],
    [0,0,0,1,0,0], [1,0,0,0,0,0], [0,0,1,0,0,0], [0,0,0,0,1,0], [0,0,0,1,0,0],
    [0,0,0,1,0,0], [0,0,0,1,0,0], [0,0,0,0,1,0], [0,0,0,0,1,0], [0,0,1,0,0,0],
    [0,0,1,0,0,0], [0,1,0,0,0,0], [0,0,0,0,1,0], [0,1,0,0,0,0], [1,0,0,0,0,0],
    [0,1,0,0,0,0], [0,0,0,1,0,0], [0,0,0,0,0,1], [0,0,0,0,1,0], [0,1,0,0,0,0],
    [0,0,1,0,0,0], [0,0,0,0,1,0], [0,0,0,0,0,1], [0,1,0,0,0,0], [1,0,0,0,0,0],
    [1,0,0,0,0,0], [0,0,0,1,0,0], [1,0,0,0,0,0], [1,0,0,0,0,0], [0,0,0,0,1,0],
    [0,0,0,1,0,0], [0,0,0,1,0,0], [0,1,0,0,0,0], [0,0,0,0,1,0], [0,0,0,1,0,0],
    [0,0,0,0,0,1], [1,0,0,0,0,0], [0,0,0,0,1,0], [0,0,0,0,0,1], [0,0,0,1,0,0],
    [0,0,0,0,0,1], [0,0,0,0,1,0], [0,0,0,0,0,1], [0,1,0,0,0,0], [1,0,0,0,0,0],
    [0,0,0,1,0,0], [0,1,0,0,0,0]
  ],
  "elsie": [
    [0,0,0,1,0,0], [2,0,1,0,0,0], [0,0,0,0,1,0], [0,0,0,0,0,1], [0,0,0,0,1,0],
    [0,0,1,0,0,0], [0,0,0,0,0,1], [0,0,0,0,0,1], [0,0,1,0,0,0], [1,0,0,0,0,0],
    [0,1,0,0,0,0], [0,0,1,0,0,0], [0,0,0,0,0,1], [0,0,1,0,0,0], [0,1,0,0,0,0],
    [0,0,1,0,0,0], [1,0,0,0,0,0], [0,0,0,1,0,0], [0,0,1,0,0,0], [0,0,1,0,0,0],
    [0,0,1,0,0,0], [0,0,0,0,0,1], [0,0,1,0,0,0], [0,0,0,1,0,0], [0,0,1,0,0,0],
    [0,0,0,0,0,1], [1,0,0,0,0,0], [0,0,0,0,1,0], [0,0,1,0,0,0], [0,0,1,0,0,0],
    [0,0,1,0,0,0], [0,0,0,0,0,1], [0,0,0,1,0,0], [0,0,0,0,0,1], [0,1,0,0,0,0],
    [0,0,0,0,0,1], [0,0,1,0,0,0], [0,0,0,1,0,0], [1,0,0,0,0,0], [0,1,0,0,0,0],
    [0,0,1,0,0,0], [0,0,1,0,0,0], [1,0,0,0,0,0], [0,0,0,0,0,1], [0,0,0,1,0,0],
    [0,0,0,0,0,1], [0,0,0,1,0,0], [0,0,1,0,0,0], [0,0,1,0,0,0], [0,0,0,0,0,1],
    [0,0,1,0,0,0], [0,1,0,0,0,0], [0,0,0,0,0,1], [0,0,1,0,0,0], [1,0,0,0,0,0],
    [0,0,1,0,0,0], [0,0,1,0,0,0], [0,0,1,0,0,0], [0,0,0,0,1,0], [0,0,0,0,0,1],
    [0,0,1,0,0,0], [0,0,1,0,0,0], [1,0,0,0,0,0], [0,1,0,0,0,0], [0,0,0,0,0,1],
    [0,0,0,0,0,1], [0,0,1,0,0,0], [0,0,1,0,0,0], [0,0,1,0,0,0], [0,0,0,0,1,0],
    [0,0,1,0,0,0], [0,1,0,0,0,0], [0,0,0,1,0,0], [0,0,1,0,0,0], [0,0,0,0,1,0],
    [0,0,1,0,0,0], [0,0,0,0,1,0], [0,0,0,0,0,1], [1,0,0,0,0,0], [0,0,1,0,0,0],
    [0,0,1,0,0,0], [0,0,0,0,0,1], [0,1,0,0,0,0], [0,0,1,0,0,0], [0,0,1,0,0,0],
    [0,0,0,0,1,0], [0,0,0,0,0,1], [1,0,0,0,0,0], [1,0,0,0,0,0], [0,0,0,0,1,0],
    [0,0,0,0,1,0], [0,0,0,0,1,0], [0,0,0,0,1,0], [0,0,0,0,0,1], [0,0,1,0,0,0],
    [0,0,1,0,0,0], [1,0,0,0,0,0]
  ]
}

var CHARACTERS = ["dai", "eyrlys", "elsie", "kaoru"]

function normalize_index(character_name, index) {
  if (index < 0)
    return FAV_TABLES[character_name].length + index % FAV_TABLES[character_name].length
  return index % FAV_TABLES[character_name].length
}

function get_default_index(name) {
  if (localStorage.getItem(name+"-index"))
    return parseInt(localStorage.getItem(name+"-index"))
  return 0;
}

// OneDrive sync -------------------------------------------------------------
// Microsoft Entra admin center で登録した Application (client) ID に置き換えてください。
var ONEDRIVE_CLIENT_ID = "81ef77f2-2ef5-4077-a217-152f4161d538";
var ONEDRIVE_SCOPES = ["Files.ReadWrite.AppFolder"];
var ONEDRIVE_SETTINGS_FILE = "settings.json";
var ONEDRIVE_LOCAL_UPDATED_KEY = "onedrive-sync-updated-at";
var ONEDRIVE_USED_KEY = "onedrive-sync-used";
var ONEDRIVE_GRAPH_BASE = "https://graph.microsoft.com/v1.0";
var MSAL_MODULE_URL = "https://esm.unpkg.com/@azure/msal-browser@5.19.0?target=es2022";

var ractiveTables = {};
var oneDriveMsal = null;
var oneDriveSaveTimer = null;
var oneDriveSyncPromise = null;
var oneDriveChecking = false;
var oneDriveSigningIn = false;
var oneDriveSavePromise = null;
var oneDriveRevision = 0;
var ONEDRIVE_TIMEOUT_MS = 15000;
var oneDriveNotice = "pending";

// Each awaited step races the same deadline. Late responses cannot apply data or clear warnings.
async function with_onedrive_timeout(action) {
  var controller = new AbortController();
  var timer;
  var deadline = new Promise(function(resolve, reject) {
    timer = setTimeout(function() {
      var error = new Error("OneDrive通信がタイムアウトしました");
      error.name = "TimeoutError";
      reject(error);
      controller.abort();
    }, ONEDRIVE_TIMEOUT_MS);
  });
  var operation = {
    signal: controller.signal,
    wait: function(promise) { return Promise.race([promise, deadline]); }
  };
  try {
    return await action(operation);
  } finally {
    clearTimeout(timer);
  }
}

function update_sync_notice() {
  var used = localStorage.getItem(ONEDRIVE_USED_KEY) === "true";
  var state = used || oneDriveSigningIn ? oneDriveNotice : "";
  var notice = $("#onedrive-notice");
  $("body").removeClass("sync-warning sync-error");
  notice.removeClass("alert-warning alert-danger");
  notice.prop("hidden", !state);
  if (!state) return;

  var failed = state === "error";
  $("body").addClass(failed ? "sync-error" : "sync-warning");
  notice.addClass(failed ? "alert-danger" : "alert-warning");
  var message = failed ? "同期できません。通信状態を確認し、再試行してください。" :
    state === "signin" ? "再サインインが必要です。" :
    state === "signing-in" ? "サインイン中です。" : "同期を確認しています。";
  notice.text(message + "変更はこのPCに保存されます。他のPCの変更が未反映の可能性があります。");
}

function remember_onedrive_use() {
  localStorage.setItem(ONEDRIVE_USED_KEY, "true");
  update_sync_notice();
}

function requires_onedrive_signin(error) {
  return error && (error.name === "InteractionRequiredAuthError" ||
    ["interaction_required", "login_required", "consent_required", "no_account_error", "user_cancelled"].indexOf(error.errorCode) !== -1 ||
    error.status === 401);
}

function show_onedrive_error(error, message) {
  var signin = requires_onedrive_signin(error);
  set_onedrive_status(signin ? "サインインが必要" : message,
    signin ? "text-warning" : "text-danger", signin ? "signin" : "error");
  if (signin) $("#onedrive-signin").text("OneDriveへサインイン");
}

function onedrive_http_error(message, response) {
  var error = new Error(message + " (HTTP " + response.status + ")");
  error.status = response.status;
  return error;
}
function get_onedrive_redirect_uri() {
  // MSAL Browser v5 の popup/redirect 用ブリッジページ。
  return new URL("redirect.html", window.location.href).href;
}

function set_onedrive_status(message, level, noticeState) {
  if (noticeState !== undefined) oneDriveNotice = noticeState;
  update_sync_notice();
  var status = $("#onedrive-status");
  status.removeClass("text-muted text-success text-warning text-danger");
  status.addClass(level || "text-muted");
  status.text("OneDrive同期: " + message);
}

function onedrive_is_configured() {
  return ONEDRIVE_CLIENT_ID && ONEDRIVE_CLIENT_ID !== "YOUR_CLIENT_ID_HERE";
}

function get_local_sync_time() {
  var value = localStorage.getItem(ONEDRIVE_LOCAL_UPDATED_KEY);
  var time = value ? Date.parse(value) : 0;
  return isNaN(time) ? 0 : time;
}

function get_remote_sync_time(settings) {
  var time = settings && settings.updatedAt ? Date.parse(settings.updatedAt) : 0;
  return isNaN(time) ? 0 : time;
}

function get_local_settings() {
  var settings = {
    version: 1,
    updatedAt: localStorage.getItem(ONEDRIVE_LOCAL_UPDATED_KEY) || null
  };

  for (var i = 0; i < CHARACTERS.length; i++) {
    var name = CHARACTERS[i];
    var value = parseInt(localStorage.getItem(name + "-index"));
    settings[name + "-index"] = isNaN(value) ? 0 : normalize_index(name, value);
  }
  return settings;
}

function validate_remote_settings(settings) {
  if (!settings || typeof settings !== "object")
    return false;

  for (var i = 0; i < CHARACTERS.length; i++) {
    var name = CHARACTERS[i];
    var value = settings[name + "-index"];
    if (!Number.isInteger(value) || value < 0 || value >= FAV_TABLES[name].length)
      return false;
  }
  return true;
}

function apply_remote_settings(settings) {
  for (var i = 0; i < CHARACTERS.length; i++) {
    var name = CHARACTERS[i];
    var value = settings[name + "-index"];
    localStorage.setItem(name + "-index", value);
    if (ractiveTables[name])
      ractiveTables[name].set("index", value);
  }

  if (settings.updatedAt)
    localStorage.setItem(ONEDRIVE_LOCAL_UPDATED_KEY, settings.updatedAt);
}

function mark_local_settings_changed() {
  oneDriveRevision++;
  localStorage.setItem(ONEDRIVE_LOCAL_UPDATED_KEY, new Date().toISOString());

  if (!oneDriveMsal || !oneDriveMsal.getActiveAccount())
    return;

  if (oneDriveSigningIn) return;
  set_onedrive_status("保存待ち", "text-muted");

  if (oneDriveSaveTimer)
    clearTimeout(oneDriveSaveTimer);

  oneDriveSaveTimer = setTimeout(function() {
    oneDriveSaveTimer = null;
    save_settings_to_onedrive(false);
  }, 750);
}

function setSyncChecking(checking) {
  oneDriveChecking = checking;
  $("#sync-overlay").prop("hidden", !checking);
  Object.keys(ractiveTables).forEach(function(name) {
    ractiveTables[name].set("editLocked", checking);
  });
}

async function get_onedrive_access_token(interactive) {
  var account = oneDriveMsal.getActiveAccount();
  if (!account) {
    var accounts = oneDriveMsal.getAllAccounts();
    if (accounts.length > 0) {
      account = accounts[0];
      oneDriveMsal.setActiveAccount(account);
    }
  }

  if (!account) {
    if (!interactive)
      return null;

    var loginResult = await oneDriveMsal.loginPopup({
      scopes: ONEDRIVE_SCOPES,
      prompt: "select_account"
    });
    account = loginResult.account;
    oneDriveMsal.setActiveAccount(account);
  }

  remember_onedrive_use();

  try {
    var tokenResult = await oneDriveMsal.acquireTokenSilent({
      scopes: ONEDRIVE_SCOPES,
      account: account
    });
    return tokenResult.accessToken;
  } catch (error) {
    if (!requires_onedrive_signin(error)) throw error;
    if (!interactive) return null;

    var popupResult = await oneDriveMsal.acquireTokenPopup({
      scopes: ONEDRIVE_SCOPES,
      account: account
    });
    return popupResult.accessToken;
  }
}

async function ensure_onedrive_app_root(token, operation) {
  var response = await operation.wait(fetch(ONEDRIVE_GRAPH_BASE + "/me/drive/special/approot", {
    signal: operation.signal,
    headers: { "Authorization": "Bearer " + token }
  }));
  if (!response.ok)
    throw onedrive_http_error("App Folderの取得に失敗しました", response);
}

async function load_settings_from_onedrive(token, operation) {
  await ensure_onedrive_app_root(token, operation);

  var url = ONEDRIVE_GRAPH_BASE + "/me/drive/special/approot:/" +
            encodeURIComponent(ONEDRIVE_SETTINGS_FILE) + ":/content";
  var response = await operation.wait(fetch(url, {
    signal: operation.signal,
    headers: { "Authorization": "Bearer " + token }
  }));

  if (response.status === 404)
    return null;
  if (!response.ok)
    throw onedrive_http_error("settings.jsonの取得に失敗しました", response);

  var settings = await operation.wait(response.json());
  if (!validate_remote_settings(settings))
    throw new Error("OneDrive上のsettings.jsonの形式が不正です");
  return settings;
}

async function upload_settings_to_onedrive(token, settings, operation) {
  await ensure_onedrive_app_root(token, operation);

  var url = ONEDRIVE_GRAPH_BASE + "/me/drive/special/approot:/" +
            encodeURIComponent(ONEDRIVE_SETTINGS_FILE) + ":/content";
  var response = await operation.wait(fetch(url, {
    signal: operation.signal,
    method: "PUT",
    headers: {
      "Authorization": "Bearer " + token,
      "Content-Type": "text/plain; charset=utf-8"
    },
    body: JSON.stringify(settings, null, 2)
  }));

  if (!response.ok)
    throw onedrive_http_error("settings.jsonの保存に失敗しました", response);
}

function show_onedrive_synced() {
  remember_onedrive_use();
  set_onedrive_status("同期済み", "text-success", "");
  $("#onedrive-signin").text("アカウント変更");
}

function show_onedrive_signin_required() {
  set_onedrive_status("サインインが必要", "text-warning", "signin");
  $("#onedrive-signin").text("OneDriveへサインイン");
}

async function save_settings_to_onedrive() {
  if (!oneDriveMsal || oneDriveSigningIn || oneDriveSyncPromise) return;
  // Serialize saves so older uploads cannot overtake newer edits.
  if (oneDriveSavePromise) {
    await oneDriveSavePromise;
    return save_settings_to_onedrive();
  }
  oneDriveSavePromise = (async function() {
    try {
      set_onedrive_status("保存中...", "text-muted");
      await with_onedrive_timeout(async function(operation) {
        var token = await operation.wait(get_onedrive_access_token(false));
        if (!token) { show_onedrive_signin_required(); return; }
        var settings = get_local_settings();
        var revision = oneDriveRevision;
        if (!settings.updatedAt) {
          settings.updatedAt = new Date().toISOString();
          localStorage.setItem(ONEDRIVE_LOCAL_UPDATED_KEY, settings.updatedAt);
        }
        await upload_settings_to_onedrive(token, settings, operation);
        if (revision === oneDriveRevision) show_onedrive_synced();
        else set_onedrive_status("保存待ち", "text-muted");
      });
    } catch (error) {
      console.error("OneDrive save failed:", error);
      show_onedrive_error(error, "保存失敗");
    } finally {
      oneDriveSavePromise = null;
    }
  })();
  return oneDriveSavePromise;
}

async function sync_with_onedrive(interactive, loginToken) {
  if (!oneDriveMsal) return;
  if (oneDriveSyncPromise) return oneDriveSyncPromise;
  if (oneDriveSaveTimer) {
    clearTimeout(oneDriveSaveTimer);
    oneDriveSaveTimer = null;
  }
  oneDriveSyncPromise = (async function() {
    setSyncChecking(true);
    try {
      set_onedrive_status("確認中...", "text-muted");
      await with_onedrive_timeout(async function(operation) {
        if (oneDriveSavePromise) await operation.wait(oneDriveSavePromise);
        // Interactive sign-in happens before this locked phase.
        var token = loginToken || await operation.wait(get_onedrive_access_token(false));
        if (!token) { show_onedrive_signin_required(); return; }
        var remote = await load_settings_from_onedrive(token, operation);
        if (!remote || get_local_sync_time() > get_remote_sync_time(remote)) {
          var settings = get_local_settings();
          if (!settings.updatedAt) {
            settings.updatedAt = new Date().toISOString();
            localStorage.setItem(ONEDRIVE_LOCAL_UPDATED_KEY, settings.updatedAt);
          }
          await upload_settings_to_onedrive(token, settings, operation);
        } else {
          apply_remote_settings(remote);
        }
        show_onedrive_synced();
      });
    } catch (error) {
      console.error("OneDrive sync failed:", error);
      show_onedrive_error(error, error.name === "TimeoutError" ? "同期確認がタイムアウトしました" : "同期失敗");
    } finally {
      setSyncChecking(false);
      oneDriveSyncPromise = null;
    }
  })();
  return oneDriveSyncPromise;
}

async function initialize_onedrive_sync() {
  $("#onedrive-signin").on("click", async function() {
    if (!oneDriveMsal)
      return;

    // 明示的な操作ではアカウント選択画面を出し、選択後に同期する。
    if (oneDriveChecking || oneDriveSyncPromise || oneDriveSigningIn || oneDriveSavePromise) return;
    oneDriveSigningIn = true;
    if (oneDriveSaveTimer) {
      clearTimeout(oneDriveSaveTimer);
      oneDriveSaveTimer = null;
    }
    set_onedrive_status("サインイン中...", "text-warning", "signing-in");
    try {
      var loginResult = await oneDriveMsal.loginPopup({
        scopes: ONEDRIVE_SCOPES,
        prompt: "select_account"
      });
      oneDriveMsal.setActiveAccount(loginResult.account);
      remember_onedrive_use();
      await sync_with_onedrive(false, loginResult.accessToken);
    } catch (error) {
      console.error("OneDrive sign-in failed:", error);
      show_onedrive_error(error, "サインイン失敗");
    } finally {
      oneDriveSigningIn = false;
      update_sync_notice();
    }
  });

  if (!onedrive_is_configured()) {
    set_onedrive_status("client ID未設定", "text-warning", "error");
    $("#onedrive-signin").prop("disabled", true);
    return;
  }

  setSyncChecking(localStorage.getItem(ONEDRIVE_USED_KEY) === "true");
  try {
    await with_onedrive_timeout(async function(operation) {
      var msalModule = await operation.wait(import(MSAL_MODULE_URL));
      oneDriveMsal = new msalModule.PublicClientApplication({
        auth: {
          clientId: ONEDRIVE_CLIENT_ID,
          authority: "https://login.microsoftonline.com/consumers",
          redirectUri: get_onedrive_redirect_uri()
        },
        cache: {
          cacheLocation: "localStorage",
          storeAuthStateInCookie: false
        }
      });
      await operation.wait(oneDriveMsal.initialize());
    });
  } catch (error) {
    console.error("MSAL initialization failed:", error);
    show_onedrive_error(error, "MSAL初期化失敗");
    oneDriveMsal = null;
    return;
  } finally {
    setSyncChecking(false);
  }

  var accounts = oneDriveMsal.getAllAccounts();
  if (accounts.length > 0) {
    remember_onedrive_use();
    oneDriveMsal.setActiveAccount(accounts[0]);
    $("#onedrive-signin").text("アカウント変更");
    sync_with_onedrive(false);
  } else {
    if (localStorage.getItem(ONEDRIVE_USED_KEY) === "true") show_onedrive_signin_required();
    else set_onedrive_status("ローカルのみ", "text-muted", "");
  }

  var hiddenSince = document.visibilityState === "hidden" ? Date.now() : null;
  document.addEventListener("visibilitychange", function() {
    if (document.visibilityState === "hidden") {
      hiddenSince = Date.now();
      return;
    }
    if (document.visibilityState !== "visible")
      return;
    var hiddenDuration = hiddenSince === null ? 0 : Date.now() - hiddenSince;
    hiddenSince = null;
    // ゲームとの短い往復では同期確認を省き、90秒以上離れた場合だけ確認する。
    if (hiddenDuration < 90000)
      return;
    if (!oneDriveMsal || !oneDriveMsal.getActiveAccount())
      return;
    if (oneDriveSaveTimer || oneDriveSavePromise || oneDriveSigningIn)
      return;
    sync_with_onedrive(false);
  });
}
// --------------------------------------------------------------------------

$(function(){
  // initialize_table
  function create_table(name, index) {
    var ractive = new Ractive({
      el: "#"+name+"-table",
      template: "#template",
      data: {
        character: name,
        index: index,
        editLocked: oneDriveChecking,
        table: FAV_TABLES[name],
        normalize_index: function(num){
          return normalize_index(this.get().character, num);
        },
        get_fav: function(num) {
          var idx = normalize_index(this.get().character, num);
          return FAV_TABLES[this.get().character][idx]
        },
      }
    });

    ractiveTables[name] = ractive;

    ractive.on('-3', function(event){
      if (oneDriveChecking) return;
      var idx = normalize_index(ractive.get().character, ractive.get().index - 3);
      localStorage.setItem(ractive.get().character+"-index", idx)
      ractive.set('index', idx);
      mark_local_settings_changed();
    });
    ractive.on('-1', function(event){
      if (oneDriveChecking) return;
      var idx = normalize_index(ractive.get().character, ractive.get().index - 1);
      localStorage.setItem(ractive.get().character+"-index", idx)
      ractive.set('index', idx);
      mark_local_settings_changed();
    });
    ractive.on('+1', function(event){
      if (oneDriveChecking) return;
      var idx = normalize_index(ractive.get().character, ractive.get().index + 1);
      localStorage.setItem(ractive.get().character+"-index", idx)
      ractive.set('index', idx);
      mark_local_settings_changed();
    });
    ractive.on('+3', function(event){
      if (oneDriveChecking) return;
      var idx = normalize_index(ractive.get().character, ractive.get().index + 3);
      localStorage.setItem(ractive.get().character+"-index", idx)
      ractive.set('index', idx);
      mark_local_settings_changed();
    });
    ractive.on('show-complete-fav-table', function(event){
      var character = ractive.get().character
      var idx = normalize_index(character, ractive.get().index);
      ractive.set({'index': idx,
                   'character': character,
                   'table': FAV_TABLES[character]});
    });
  }
  for (var i=0; i < CHARACTERS.length; i++) {
    create_table(CHARACTERS[i], get_default_index(CHARACTERS[i]));
  }

  update_sync_notice();
  initialize_onedrive_sync();
});
