const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../js/script.js'), 'utf8');

// Isolated browser and timer doubles: no credentials, network or persistent data.
const prelude = `
const values=new Map(), elements={}, timers=new Map(); let nextTimer=0, ready;
const localStorage={getItem:k=>values.get(k)||null,setItem:(k,v)=>values.set(k,String(v))};
function $(arg){if(typeof arg==='function'){ready=arg;return;}const e=elements[arg]||(elements[arg]={classes:new Set()});return {removeClass(s){s.split(' ').forEach(c=>e.classes.delete(c));},addClass(s){e.classes.add(s);},prop(k,v){e[k]=v;},text(v){e.text=v;},on(k,v){e[k]=v;}};}
const console={error(){}},document={visibilityState:'visible',addEventListener(){}},window={};
const setTimeout=(fn,ms)=>{const id=++nextTimer;timers.set(id,{fn,ms});return id;},clearTimeout=id=>timers.delete(id);
class AbortController { constructor(){this.signal={aborted:false};} abort(){this.signal.aborted=true;} }
function Ractive(o){this.data=o.data;this.handlers={};this.get=()=>this.data;this.set=(k,v)=>this.data[k]=v;this.on=(k,v)=>this.handlers[k]=v;}
let fetch;
`;
const assertions = `
const assert=(v,m)=>{if(!v)throw Error(m);};
const flush=async()=>{for(let i=0;i<30;i++)await Promise.resolve();};
const deferred=()=>{let resolve;const promise=new Promise(r=>resolve=r);return {promise,resolve};};
const init=initialize_onedrive_sync; initialize_onedrive_sync=async()=>{};ready();
const actualLoad=load_settings_from_onedrive;
remember_onedrive_use();
oneDriveMsal={getActiveAccount:()=>({}),acquireTokenSilent:async()=>({accessToken:'test'})};
const remote={updatedAt:'2099-01-01','dai-index':5,'eyrlys-index':0,'elsie-index':0,'kaoru-index':0};
let response=deferred();
fetch=()=>response.promise;
let syncing=sync_with_onedrive(false);
assert(oneDriveChecking && !elements['#sync-overlay'].hidden && elements.body.classes.size===0,'sync overlay on white');
for(const table of Object.values(ractiveTables)) for(const n of ['-3','-1','+1','+3'])table.handlers[n]();
assert(localStorage.getItem('dai-index')===null,'all update actions guarded');
await flush();
const timeout=[...timers.values()].find(t=>t.ms===15000);
assert(timeout,'15 second timeout registered');timeout.fn();
await syncing;
assert(!oneDriveChecking && elements['#sync-overlay'].hidden && elements.body.classes.has('sync-error'),'timeout unlocks and shows red');
ractiveTables.dai.handlers['+1']();
assert(localStorage.getItem('dai-index')==='1','edits after timeout');
response.resolve({ok:true,json:async()=>remote});
await flush();
assert(localStorage.getItem('dai-index')==='1' && elements['#onedrive-status'].text.includes('保存待ち'),'late response cannot apply data or change current status');
fetch=async()=>({ok:true,json:async()=>remote});
await sync_with_onedrive(false);
assert(!oneDriveChecking && localStorage.getItem('dai-index')==='5' && elements.body.classes.size===0,'successful sync unlocks and clears warning');
oneDriveMsal.acquireTokenSilent=async()=>{throw {name:'InteractionRequiredAuthError'};};
await sync_with_onedrive(false);
assert(!oneDriveChecking && elements.body.classes.has('sync-warning'),'signin needed unlocks yellow');
oneDriveMsal.acquireTokenSilent=async()=>({accessToken:'test'});
ractiveTables.dai.handlers['+1']();
assert(elements['#onedrive-status'].text.includes('保存待ち'),'pending save status');
response=deferred();let uploads=0;
fetch=async(url,opts)=>{if(opts.method==='PUT'){uploads++;return response.promise;}return {ok:true};};
const saving=save_settings_to_onedrive();
await flush();
assert(!oneDriveChecking && uploads===1,'background save is unlocked');
ractiveTables.dai.handlers['+1']();
response.resolve({ok:true});await saving;
assert(elements['#onedrive-status'].text.includes('保存待ち'),'edits during save remain pending');
fetch=async()=>({ok:true});
await save_settings_to_onedrive();
assert(elements['#onedrive-status'].text.includes('同期済み'),'latest save synced');
return 'PASS: overlay, all 16 guarded actions, timeout unlock, late response ignored, successful sync, sign-in warning, editable background save, pending changes preserved';
`;
const signInAssertions = `
const assert=(v,m)=>{if(!v)throw Error(m);};
const flush=async()=>{for(let i=0;i<40;i++)await Promise.resolve();};
let loginResolve, networkResolve;
const login=new Promise(r=>loginResolve=r);
const network=new Promise(r=>networkResolve=r);
const client={initialize:async()=>{},getAllAccounts:()=>[],getActiveAccount:()=>client.account, setActiveAccount:a=>client.account=a,loginPopup:()=>login};
const mockModule={PublicClientApplication:function(){return client;}};
fetch=()=>network;
get_onedrive_redirect_uri=()=>'https://example.test/redirect.html';
ready();await flush();
assert(elements['#onedrive-status'].text.includes('ローカルのみ') && !oneDriveChecking,'unused init local only');
const clicking=elements['#onedrive-signin'].click();
assert(oneDriveSigningIn && !oneDriveChecking && elements.body.classes.size===0,'login popup white and unlocked');
ractiveTables.dai.handlers['+1']();
assert(localStorage.getItem('dai-index')==='1','login popup permits edits');
loginResolve({account:{},accessToken:'test'});await flush();
assert(oneDriveChecking && !elements['#sync-overlay'].hidden,'post-login check locks');
[...timers.values()].find(t=>t.ms===15000).fn();
await clicking;
assert(!oneDriveChecking && !oneDriveSigningIn && elements.body.classes.has('sync-error'),'post-login timeout recovers');
return 'PASS: local-only initial state, sign-in white and editable, post-login lock, timeout recovery';
`;

async function main() {
  const run = new Function('return async function(){' + prelude + source + assertions + '}')();
  console.log(await run());
  const signInSource = source.replace('import(MSAL_MODULE_URL)', 'Promise.resolve(mockModule)');
  const signInRun = new Function('return async function(){' + prelude + signInSource + signInAssertions + '}')();
  console.log(await signInRun());
}
main().catch(error => { console.error(error); process.exitCode = 1; });

