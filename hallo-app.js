(() => {
const SB_URL = 'https://dsnrhfbsrzjbdjtwrrlg.supabase.co';
const SB_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImRzbnJoZmJzcnpqYmRqdHdycmxnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTQwNTg3MzcsImV4cCI6MjEwOTYzNDczN30.-DPGTmtJC_s22GfZlIyaLk5_vR9DaRFakYqDb3ak8iI';
const sb = supabase.createClient(SB_URL, SB_ANON, { auth: { storageKey: 'hallo-chat-auth' } });
sb.auth.onAuthStateChange((_ev, sess) => { try {  } catch (e) {}
try {
if (window.AndroidApp && AndroidApp.saveSession) {
if (sess) AndroidApp.saveSession(SB_URL, SB_ANON, sess.access_token, sess.refresh_token || '', sess.user.id);
else AndroidApp.saveSession(SB_URL, SB_ANON, '', '', '');
}
} catch (e) {}
});
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' }[c]));
const timeStr = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const PHOTO_NOTICE_KEY = 'hallo-photo-notice';
let openOther = null, me = null, meProfile = null, openCid = null, idb = null, channel = null;
let convs = [];
function showPop(msg, ok) {
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.35);z-index:100010;display:flex;align-items:center;justify-content:center;padding:20px';
const c = document.createElement('div');
c.style.cssText = 'background:#fff;border-radius:16px;padding:22px 20px;max-width:320px;width:100%;text-align:center;box-shadow:0 12px 36px rgba(0,0,0,.25);font-family:Poppins,system-ui,sans-serif;animation:hcPop .2s cubic-bezier(.2,.8,.2,1)';
const col = ok ? '#3b82f6' : '#e53935';
const ic = document.createElement('div');
ic.textContent = ok ? String.fromCharCode(0x2713) : '!';
ic.style.cssText = 'width:52px;height:52px;border-radius:50%;margin:0 auto 12px;display:flex;align-items:center;justify-content:center;font-size:26px;font-weight:700;color:#fff;background:' + col;
const t = document.createElement('div');
t.textContent = msg;
t.style.cssText = 'font-size:16px;color:#111;line-height:1.4;margin-bottom:16px;word-break:break-word;white-space:pre-line';
const b = document.createElement('button');
b.textContent = 'OK';
b.style.cssText = 'width:100%;border:none;border-radius:999px;padding:12px;font-size:15px;font-weight:700;color:#fff;background:' + col + ';cursor:pointer';
b.onclick = () => o.remove();
o.onclick = (e) => { if (e.target === o) o.remove(); };
c.append(ic, t, b);
o.appendChild(c);
document.body.appendChild(o);
}
function askConfirm(msg, okLabel, danger) {
return new Promise((res) => {
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:100600;display:flex;align-items:center;justify-content:center;padding:20px';
const c = document.createElement('div');
c.style.cssText = 'background:#fff;border-radius:16px;padding:22px 20px;max-width:320px;width:100%;text-align:center;box-shadow:0 12px 36px rgba(0,0,0,.25);font-family:Poppins,system-ui,sans-serif';
const t = document.createElement('div');
t.textContent = msg;
t.style.cssText = 'font-size:16px;color:#111;line-height:1.4;margin-bottom:18px;word-break:break-word';
const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px';
const mk = (label, bg, col, v) => { const b = document.createElement('button'); b.textContent = label; b.style.cssText = 'flex:1;border:0;border-radius:999px;padding:12px;font-size:15px;font-weight:700;cursor:pointer;background:' + bg + ';color:' + col; b.onclick = () => { o.remove(); res(v); }; return b; };
row.append(mk('Cancel', '#eef3f6', '#334', false), mk(okLabel || 'OK', danger ? '#e53935' : '#3b82f6', '#fff', true));
c.append(t, row); o.appendChild(c); document.body.appendChild(o);
});
}
function askChoice(title, opts, cur) {
return new Promise((res) => {
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.4);z-index:100020;display:flex;align-items:center;justify-content:center;padding:20px';
const c = document.createElement('div');
c.style.cssText = 'background:#fff;border-radius:16px;padding:18px;max-width:320px;width:100%;box-shadow:0 12px 36px rgba(0,0,0,.25);font-family:Poppins,system-ui,sans-serif';
const t = document.createElement('div'); t.textContent = title; t.style.cssText = 'font-size:17px;font-weight:700;color:#111;margin-bottom:10px;text-align:center';
c.appendChild(t);
for (const [label, val] of opts) {
const b = document.createElement('button'); b.type = 'button';
const on = val === cur;
b.textContent = label;
b.style.cssText = 'display:block;width:100%;border:0;border-radius:12px;padding:12px;margin:6px 0;font-size:15px;font-weight:600;cursor:pointer;text-align:left;background:' + (on ? '#3b82f6' : '#eef3f6') + ';color:' + (on ? '#fff' : '#223');
b.onclick = () => { o.remove(); res(val); };
c.appendChild(b);
}
const x = document.createElement('button'); x.textContent = 'Cancel'; x.style.cssText = 'display:block;width:100%;border:0;background:none;color:#58626b;padding:10px;font-size:14px;cursor:pointer';
x.onclick = () => { o.remove(); res(undefined); };
c.appendChild(x);
o.onclick = (e) => { if (e.target === o) { o.remove(); res(undefined); } };
o.appendChild(c); document.body.appendChild(o);
});
}
const DISAP_OPTS = [['Off', 0], ['1 day', 1440], ['3 days', 4320], ['7 days', 10080], ['1 month', 43200]];
const disLabelAll = (v) => (v >= 43200 ? '1 month' : v >= 10080 ? '7 days' : v >= 4320 ? '3 days' : v >= 1440 ? '1 day' : v + ' min');
async function pickDisap(cid) {
const cur = Number(flag('hc-disap:' + cid) || 0);
const v = await askChoice('Disappearing messages', DISAP_OPTS, cur);
if (v === undefined) return;
setFlag('hc-disap:' + cid, v ? String(v) : null);
toast(v ? 'New messages will disappear after ' + disLabelAll(v) : 'Disappearing messages off');
try {
const nm = (meProfile && (meProfile.display_name || meProfile.username)) || 'Someone';
const body = v ? nm + ' turned on disappearing messages (' + disLabelAll(v) + ')' : nm + ' turned off disappearing messages';
const r = await sb.from('messages').insert({ id: crypto.randomUUID(), conversation_id: cid, sender_id: me.id, kind: 'system', body });
if (r.error) console.warn('dis notice', r.error.message);
} catch (e) {}
if (window.__updDisap) window.__updDisap();
}
function HC_CLR() { try { return JSON.parse(localStorage.getItem('hc-cleared') || '{}'); } catch (e) { return {}; } }
async function hcSrvClear(cids, del) { try { var r = await sb.rpc('clear_chats', { p_cids: cids, p_delete: !!del }); if (r.error || !r.data) return false; var m = HC_CLR(); cids.forEach(function (id) { m[id] = { at: r.data, del: !!del }; }); localStorage.setItem('hc-cleared', JSON.stringify(m)); return true; } catch (e) { return false; } }
async function HC_CLR_PULL() { try { var q = await sb.from('cleared_chats').select('conversation_id,cleared_at,deleted'); if (q.error || !q.data) return; var m = {}, g = goneSet(); q.data.forEach(function (x) { m[x.conversation_id] = { at: x.cleared_at, del: x.deleted }; }); localStorage.setItem('hc-cleared', JSON.stringify(m)); q.data.forEach(function (x) { if (!x.deleted) return; var c = convs.find(function (k) { return k.id === x.conversation_id; }); var newer = c && c.last && c.last.created_at && c.last.created_at > x.cleared_at; if (!newer) g.add(x.conversation_id); }); localStorage.setItem('hc-gone', JSON.stringify([...g])); } catch (e) {} }
async function deleteChatLocal(cid) { await hcSrvClear([cid], true);
try {
const hs = hiddenSet();
for (const m of await getByCid(cid)) hs.add(m.id);
localStorage.setItem('hc-hidden', JSON.stringify([...hs]));
const g = goneSet(); g.add(cid);
localStorage.setItem('hc-gone', JSON.stringify([...g]));
} catch (e) {}
convs = convs.filter((c) => c.id !== cid);
}
function toast(msg) {
const t = $('hc-toast'); t.textContent = msg; t.classList.add('on');
clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('on'), 6000);
}
// ---------- Local storage (IndexedDB): messages, outbox, photos, convs ----------
function openIDB() {
return new Promise((res, rej) => {
const r = indexedDB.open('hallo-chat', 1);
r.onupgradeneeded = () => {
const d = r.result;
const m = d.createObjectStore('messages', { keyPath: 'id' });
m.createIndex('cid', 'conversation_id');
d.createObjectStore('outbox', { keyPath: 'id' });
d.createObjectStore('blobs');
d.createObjectStore('convs', { keyPath: 'id' });
};
r.onsuccess = () => res(r.result);
r.onerror = () => rej(r.error);
});
}
function run(store, mode, fn) {
return new Promise((res, rej) => {
const t = idb.transaction(store, mode);
const req = fn(t.objectStore(store));
t.oncomplete = () => res(req ? req.result : undefined);
t.onerror = () => rej(t.error);
});
}
// Android app: messages + chat list live in a real SQLite database (AndroidApp bridge). Browser: IndexedDB. If SQLite ever fails, fall back to IndexedDB.
let nativeOK = false;
try { nativeOK = !!(window.AndroidApp && typeof AndroidApp.dbReady === 'function' && AndroidApp.dbReady()); } catch (e) { nativeOK = false; }
const useN = (store) => nativeOK && (store === 'messages' || store === 'convs');
const nFail = () => { nativeOK = false; };
const idbPut = (store, val, key) => run(store, 'readwrite', (s) => (key === undefined ? s.put(val) : s.put(val, key)));
const put = async (store, val, key) => {
if (useN(store)) { try { if (AndroidApp.dbPutMany(store, JSON.stringify([val]))) return; } catch (e) {} nFail(); }
return idbPut(store, val, key);
};
const putMany = async (store, arr) => {
if (!arr || !arr.length) return;
if (useN(store)) { try { if (AndroidApp.dbPutMany(store, JSON.stringify(arr))) return; } catch (e) {} nFail(); }
return new Promise((res) => {
try { const t = idb.transaction(store, 'readwrite'); const os = t.objectStore(store); for (const v of arr) os.put(v); t.oncomplete = () => res(); t.onerror = () => res(); t.onabort = () => res(); } catch (e) { res(); }
});
};
const del = async (store, key) => {
if (useN(store)) { try { if (AndroidApp.dbDelete(store, String(key))) return; } catch (e) {} nFail(); }
return run(store, 'readwrite', (s) => s.delete(key));
};
const HCI_P = {"back":"M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z","down":"M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z","fwd":"M14 9V5l7 7-7 7v-4.1c-5 0-8.5 1.6-11 5.1 1-5 4-10 11-11z","more":"M12 8a2 2 0 100-4 2 2 0 000 4zm0 2a2 2 0 100 4 2 2 0 000-4zm0 6a2 2 0 100 4 2 2 0 000-4z","play":"M8 5v14l11-7z","pause":"M6 5h4v14H6zM14 5h4v14h-4z","send":"M2.01 21L23 12 2.01 3 2 10l15 2-15 2z","stop":"M6 6h12v12H6z","retry":"M17.65 6.35A8 8 0 104.08 14h2.02a6 6 0 116.9-7.9L11 9h9V0z","close":"M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z","clock":"M12 2a10 10 0 100 20 10 10 0 000-20zm.5 5H11v6l5.2 3.2.8-1.3-4.5-2.7z","pin":"M12 2C8.1 2 5 5.1 5 9c0 5.2 7 13 7 13s7-7.8 7-13c0-3.9-3.1-7-7-7zm0 9.5A2.5 2.5 0 119.5 9 2.5 2.5 0 0112 11.5z","eye":"M12 4.5C7 4.5 2.7 7.6 1 12c1.7 4.4 6 7.5 11 7.5s9.3-3.1 11-7.5c-1.7-4.4-6-7.5-11-7.5zM12 17a5 5 0 110-10 5 5 0 010 10zm0-8a3 3 0 100 6 3 3 0 000-6z","lock":"M18 8h-1V6a5 5 0 00-10 0v2H6a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V10a2 2 0 00-2-2zM9 6a3 3 0 016 0v2H9z","eyeoff":"M12 7a5 5 0 015 5c0 .6-.1 1.1-.3 1.6l2.9 2.9A11.8 11.8 0 0023 12c-1.7-4.4-6-7.5-11-7.5-1.4 0-2.7.2-3.9.7l2.2 2.2c.5-.2 1.1-.4 1.7-.4zM2 4.3l2.3 2.3A11.8 11.8 0 001 12c1.7 4.4 6 7.5 11 7.5 1.5 0 3-.3 4.3-.9l2.7 2.7 1.3-1.3L3.3 3 2 4.3zM7.5 9.8l1.5 1.5A3 3 0 009 12a3 3 0 003 3c.2 0 .5 0 .7-.1l1.5 1.5c-.7.3-1.4.5-2.2.5a5 5 0 01-5-5c0-.8.2-1.5.5-2.1z","trash":"M6 19a2 2 0 002 2h8a2 2 0 002-2V7H6v12zM19 4h-3.5l-1-1h-5l-1 1H5v2h14V4z","sweep":"M15 16h4v2h-4zm0-8h7v2h-7zm0 4h6v2h-6zM3 18c0 1.1.9 2 2 2h6c1.1 0 2-.9 2-2V8H3v10zM14 5h-3l-1-1H6L5 5H2v2h12z","block":"M12 2a10 10 0 100 20 10 10 0 000-20zM4 12a8 8 0 018-8c1.8 0 3.5.6 4.9 1.7L5.7 16.9A8 8 0 014 12zm8 8c-1.8 0-3.5-.6-4.9-1.7L18.3 7.1A8 8 0 0112 20z","bell":"M12 22a2 2 0 002-2h-4a2 2 0 002 2zm6-6V11c0-3.1-1.6-5.6-4.5-6.3V4a1.5 1.5 0 00-3 0v.7C7.6 5.4 6 7.9 6 11v5l-2 2v1h16v-1z","pushpin":"M16 9V4h1V2H7v2h1v5c0 1.7-1.3 3-3 3v2h6v7h2v-7h6v-2c-1.7 0-3-1.3-3-3z","video":"M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11z","image":"M21 19V5a2 2 0 00-2-2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2zM8.5 13.5l2.5 3 3.5-4.5 4.5 6H5z","doc":"M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zm-1 7V3.5L18.5 9z","check":"M12 2a10 10 0 100 20 10 10 0 000-20zm-2 15l-5-5 1.4-1.4L10 14.2l7.6-7.6L19 8z"};
const HCI = (n, s) => '<svg viewBox="0 0 24 24" width="' + (s || 20) + '" height="' + (s || 20) + '" fill="currentColor" aria-hidden="true"><path d="' + HCI_P[n] + '"/></svg>';
const getAll = async (store) => {
if (useN(store)) { try { return JSON.parse(AndroidApp.dbGetAll(store)); } catch (e) { nFail(); } }
return run(store, 'readonly', (s) => s.getAll());
};
const getOne = async (store, key) => {
if (useN(store)) { try { const r = AndroidApp.dbGetOne(store, String(key)); return r ? JSON.parse(r) : undefined; } catch (e) { nFail(); } }
return run(store, 'readonly', (s) => s.get(key));
};
const getByCid = async (cid) => {
if (nativeOK) { try { return JSON.parse(AndroidApp.dbGetByCid(cid)); } catch (e) { nFail(); } }
return run('messages', 'readonly', (s) => s.index('cid').getAll(cid));
};
// One-time copy of old IndexedDB chats into SQLite (Android only).
async function migrateToSql() {
if (!nativeOK) return;
try {
if (localStorage.getItem('hc-sqlmig') === '1') return;
for (const st of ['convs', 'messages']) {
const rows = await run(st, 'readonly', (s) => s.getAll());
for (let i = 0; i < rows.length; i += 200) { if (!AndroidApp.dbPutMany(st, JSON.stringify(rows.slice(i, i + 200)))) throw new Error('mig'); }
}
localStorage.setItem('hc-sqlmig', '1');
} catch (e) { nFail(); }
}
async function clearLocal() {
try { if (window.AndroidApp && AndroidApp.dbClear) AndroidApp.dbClear(); localStorage.removeItem('hc-sqlmig'); localStorage.removeItem('hallo-chat-auth'); } catch (e) {}
if (idb) idb.close();
await new Promise((res) => { const r = indexedDB.deleteDatabase('hallo-chat'); r.onsuccess = r.onerror = r.onblocked = () => res(); });
}
// ---------- Auth and start ----------
// Login
const LF_KEY = 'hc-lf';
const lfGet = () => { try { return JSON.parse(localStorage.getItem(LF_KEY) || '{}') || {}; } catch (x) { return {}; } };
const lfSet = (o) => { try { if (o) localStorage.setItem(LF_KEY, JSON.stringify(o)); else localStorage.removeItem(LF_KEY); } catch (x) {} };
let lfTimer = null;
function lfTick() {
clearInterval(lfTimer);
const btn = $('hc-loginBtn'), er = $('hc-loginErr');
const upd = () => {
const left = Math.ceil(((lfGet().until || 0) - Date.now()) / 1000);
if (left > 0) { btn.classList.remove('hc-busy'); btn.disabled = true; er.textContent = 'Too many attempts. Try again in ' + left + 's'; return true; }
btn.disabled = false; return false;
};
if (upd()) lfTimer = setInterval(() => { if (!upd()) { clearInterval(lfTimer); er.textContent = ''; } }, 1000);
}
lfTick();
(() => { const $r = (id) => document.getElementById(id); const msg = (t, ok) => { const el = $r('rs-msg'); el.textContent = t || ''; el.classList.toggle('rs-ok', !!ok); }; const show = (id, on) => $r(id).classList.toggle('hc-hide', !on); const post = async (body) => { const r = await fetch(SB_URL + '/functions/v1/reset-request', { method: 'POST', headers: { 'content-type': 'application/json', apikey: SB_ANON, authorization: 'Bearer ' + SB_ANON }, body: JSON.stringify(body) }); return { ok: r.ok, d: await r.json().catch(() => ({})) }; }; let uname = ''; let rsc = null; $r('hc-forgot').onclick = () => { show('hc-loginForm', false); show('hc-reset', true); msg(''); }; $r('rs-back').onclick = () => { show('hc-reset', false); show('hc-loginForm', true); msg(''); }; $r('rs-send').onclick = async () => { const u = $r('rs-email').value.trim().toLowerCase(); if (!/^[a-z0-9._]{3,30}$/.test(u)) return msg('Enter a valid username'); msg('Sending...'); const { d } = await post({ action: 'request', username: u }); if (!d.found) return msg('No users found with this username.'); uname = u; show('rs-otpBox', true); msg('OTP sent to ' + d.masked); }; $r('rs-verify').onclick = async () => { const { ok, d } = await post({ action: 'verify', username: uname, token: $r('rs-otp').value.trim() }); if (!ok || !d.access_token) return msg('Wrong or expired OTP'); rsc = supabase.createClient(SB_URL, SB_ANON, { auth: { persistSession: false, autoRefreshToken: false } }); await rsc.auth.setSession({ access_token: d.access_token, refresh_token: d.refresh_token }); show('rs-newBox', true); msg(''); }; $r('rs-save').onclick = async () => { const p1 = $r('rs-pw').value; if (p1.length < 8 || !/[A-Z]/.test(p1) || !/[^A-Za-z0-9]/.test(p1)) return msg('Password needs 8+ characters, one capital letter and one special symbol'); if (p1 !== $r('rs-pw2').value) return msg('Passwords do not match'); if (!rsc) return msg('Verify OTP first'); const { error } = await rsc.auth.updateUser({ password: p1 }); await rsc.auth.signOut(); rsc = null; msg(error ? 'Could not reset. Request a new OTP.' : 'Password changed. You can log in now.', !error); if (!error) { setTimeout(() => msg('Redirecting to login...', true), 3000); setTimeout(() => $r('rs-back').click(), 6000); } }; })();
(() => { const $r = (id) => document.getElementById(id); const css = document.createElement('style'); css.textContent = '#rs-msg.rs-ok{display:flex;align-items:center;gap:10px;margin-top:12px;padding:14px 16px;border-radius:16px;background:linear-gradient(180deg,#34d399,#059669);color:#fff;font-weight:600;box-shadow:0 6px 0 #047857,0 12px 18px rgba(5,150,105,.35),inset 0 2px 2px rgba(255,255,255,.45)}#rs-msg.rs-ok:before{content:"";flex:0 0 30px;height:30px;border-radius:50%;background:#fff url("data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22%3E%3Cpath fill=%22none%22 stroke=%22%23059669%22 stroke-width=%223%22 stroke-linecap=%22round%22 stroke-linejoin=%22round%22 d=%22M5 12.5l4.5 4.5L19 7.5%22/%3E%3C/svg%3E") center/18px no-repeat;box-shadow:0 2px 4px rgba(0,0,0,.25)}@keyframes rsIn{from{opacity:0;transform:translateY(12px) rotateX(-6deg)}to{opacity:1;transform:none}} #hc-reset .rs-anim{animation:rsIn .45s cubic-bezier(.2,.8,.2,1) both;transform-style:preserve-3d} #hc-reset .rs-h{font-size:20px;font-weight:700;margin:4px 0 14px;color:#111} #hc-reset .rs-hide{display:none!important}'; document.head.appendChild(css); const reset = $r('hc-reset'); const h = document.createElement('div'); h.className = 'rs-h'; reset.insertBefore(h, reset.firstChild); const send = $r('rs-send'), otpBox = $r('rs-otpBox'), newBox = $r('rs-newBox'), verify = $r('rs-verify'), save = $r('rs-save'), otp = $r('rs-otp'); const pre = [...reset.children].filter(c => c !== h && (c.compareDocumentPosition(send) & Node.DOCUMENT_POSITION_FOLLOWING)); const titles = ['Reset password', 'Enter the 6-digit code', 'Set a new password']; send.textContent = 'Send code'; save.textContent = 'Set new password'; verify.classList.add('rs-hide'); const step = (n) => { pre.forEach(el => el.classList.toggle('rs-hide', n !== 1)); send.classList.toggle('rs-hide', n !== 1); otpBox.classList.toggle('rs-hide', n !== 2); newBox.classList.toggle('rs-hide', n !== 3); h.textContent = titles[n - 1]; const cur = n === 1 ? pre.concat([send]) : n === 2 ? [otpBox] : [newBox]; cur.forEach(el => { el.classList.remove('rs-anim'); void el.offsetWidth; el.classList.add('rs-anim'); }); }; const mo = new MutationObserver(() => { const t = !newBox.classList.contains('hc-hide') ? 3 : !otpBox.classList.contains('hc-hide') ? 2 : 1; if (t !== mo.at) { mo.at = t; step(t); } }); mo.observe(otpBox, { attributes: true, attributeFilter: ['class'] }); mo.observe(newBox, { attributes: true, attributeFilter: ['class'] }); $r('hc-forgot').addEventListener('click', () => setTimeout(() => step(otpBox.classList.contains('hc-hide') ? 1 : 2), 0)); otp.addEventListener('input', () => { if (otp.value.trim().length === 6) verify.click(); }); step(1); })();
$('hc-loginForm').onsubmit = async (e) => {
e.preventDefault();
const er = $('hc-loginErr'), btn = $('hc-loginBtn');
if ((lfGet().until || 0) > Date.now()) { lfTick(); return; }
er.textContent = '';
const uname = $('hc-email').value.trim().toLowerCase(), pw = $('hc-pass').value;
if (!/^[a-z0-9_]{3,40}$/.test(uname)) { er.textContent = 'Enter a valid username'; return; }
if (!pw || pw.length > 128) { er.textContent = 'Enter your password'; return; }
if (!navigator.onLine) { er.textContent = 'No internet connection'; return; }
btn.classList.add('hc-busy'); btn.disabled = true;
const fail = (msg) => {
const st = lfGet(), n = (st.n || 0) + 1;
lfSet({ n, until: n >= 5 ? Date.now() + Math.min(300, 30 * Math.pow(2, n - 5)) * 1000 : 0 });
$('hc-pass').value = '';
er.textContent = msg;
if (n >= 5) lfTick(); else btn.disabled = false;
};
const RATE = 'Too many requests. Wait a minute and try again';
try {
// 1) Server login (the email never reaches the browser).
let r = null;
try {
r = await fetch(SB_URL + '/functions/v1/login', { method: 'POST', headers: { 'content-type': 'application/json', apikey: SB_ANON, Authorization: 'Bearer ' + SB_ANON }, body: JSON.stringify({ username: uname, password: pw, device_id: deviceId(), label: devLabel(navigator.userAgent).name }) });
} catch (x1) { r = null; }
if (r && r.status === 429) { btn.disabled = false; er.textContent = RATE; return; }
if (r && r.status === 401) { fail('Wrong username or password'); return; } if (r && r.status === 409) { const dl = await r.json().catch(() => ({})); btn.disabled = false; er.textContent = dl.message || 'Max 3 devices are already logged in to this account. Log out from an old device, then try again.'; return; }
if (r && (r.ok || r.status === 202)) {
let d = await r.json().catch(() => ({}));
if (r.status === 202) {
d = await waitApproval(uname, pw, d.approval_id, er, btn);
if (!d) return;
}
const { error: se } = await sb.auth.setSession({ access_token: d.access_token, refresh_token: d.refresh_token });
if (se) { fail('Could not log in. Try again'); return; }
const { data: isPrimary } = await sb.rpc('my_is_primary');
if (r.status !== 202 && !isPrimary) {
  apvStat(btn, 'Request sent to your primary device and email. Check your inbox or spam folder.', 'Waiting for approval...'); localStorage.setItem('hc-apv-pending', '1'); const approved = await waitForApproval(); localStorage.removeItem('hc-apv-pending'); apvStat(btn, approved ? 'Approved' : '');
  if (!approved) { await sb.auth.signOut(); fail('Login was not approved or has expired'); return; }
}
} else {
// 2) Fallback while the login function is not deployed yet.
const { data: em, error: e1 } = await sb.rpc('username_to_email', { p_username: uname });
if (e1 && (e1.status === 429 || /rate|limit/i.test(e1.message || ''))) { btn.disabled = false; er.textContent = RATE; return; }
if (!em) { fail('Wrong username or password'); return; }
const { error } = await sb.auth.signInWithPassword({ email: em, password: pw });
if (error) {
if (error.status === 429 || /rate|limit/i.test(error.message || '')) { btn.disabled = false; er.textContent = RATE; return; }
fail(error.status && error.status < 500 ? 'Wrong username or password' : 'Could not log in. Try again'); return;
const { data: isPrimary } = await sb.rpc('my_is_primary');
if (!isPrimary) {
  apvStat(btn, 'Request sent to your primary device and email. Check your inbox or spam folder.', 'Waiting for approval...'); localStorage.setItem('hc-apv-pending', '1'); const approved = await waitForApproval(); localStorage.removeItem('hc-apv-pending'); apvStat(btn, approved ? 'Approved' : '');
  if (!approved) { await sb.auth.signOut(); fail('Login was not approved or has expired'); return; }
}
}
}
} catch (x) { btn.disabled = false; er.textContent = 'Could not log in. Try again'; return; }
lfSet(null); $('hc-pass').value = ''; btn.disabled = false;
await start();
};
// Tabs
function showTab(which) {
const isLogin = which === 'login';
$('hc-tab-login').classList.toggle('on', isLogin);
$('hc-tab-signup').classList.toggle('on', !isLogin);
$('hc-loginForm').classList.toggle('hc-hide', !isLogin);
$('hc-signupForm').classList.toggle('hc-hide', isLogin);
}
$('hc-tab-login').onclick = () => showTab('login');
$('hc-tab-signup').onclick = () => showTab('signup');
$('hc-start').onclick = () => $('hc-login').classList.remove('hc-intro');
// Username availability check (uses database function)
let userTimer = null;
$('su-user').addEventListener('input', () => {
clearTimeout(userTimer);
const u = $('su-user').value.trim().toLowerCase();
$('su-userMsg').textContent = '';
if (!u) return;
if (!/^[a-z0-9_]{3,40}$/.test(u)) { $('su-userMsg').textContent = '3 to 20 characters, only a-z, 0-9 and _'; return; }
userTimer = setTimeout(async () => {
const { data } = await sb.rpc('is_username_available', { p_username: u });
$('su-userMsg').textContent = data ? 'Username is available' : 'This username is already taken, choose another';
$('su-userMsg').style.color = data ? '#1e7b3a' : '#b00020';
}, 400);
});
// Sign up
// ---- Sign-up field validation (pattern matching)
const SU_RULES = {
'su-first': (v) => /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,29}$/u.test(v) || 'First name: 2-30 letters only',
'su-last': (v) => /^[\p{L}\p{M}][\p{L}\p{M} .'-]{1,29}$/u.test(v) || 'Last name: 2-30 letters only',
'su-mobile': (v) => v.replace(/[ -]/g, '') === '' || /^[6-9][0-9]{9}$/.test(v.replace(/[ -]/g, '')) || 'Enter a valid 10-digit mobile number (starts with 6, 7, 8 or 9)',
'su-email': (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) || 'Enter a valid email like you@example.com',
'su-recovery': (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? 'Enter a valid recovery email' : (v.trim().toLowerCase() === (document.getElementById('su-email')?.value || '').trim().toLowerCase()) ? 'Recovery email must be different from your primary email' : true,
'su-user': (v) => /^(?!.*\.\.)(?!\.)(?!.*\.$)[a-z0-9._]{3,30}$/.test(v) || 'Username: 3-30 characters, lowercase letters, numbers, dot or underscore only',
'su-pass': (v) => /^(?=\S*[A-Z])(?=\S*[^A-Za-z0-9\s])\S{8,64}$/.test(v) || 'Password: min 8 characters, 1 capital letter and 1 special symbol, no spaces',
'su-pass2': (v) => v === $('su-pass').value || 'Passwords do not match'
};
const suCheck = (id, show) => {
const el = $(id), v = el.value.trim(), msg = SU_RULES[id](id === 'su-pass' || id === 'su-pass2' ? el.value : v);
const h = $(id + '-e'); if (h && show) h.textContent = msg === true ? '' : msg;
if (el.style) el.style.outline = show && msg !== true ? '2px solid #d93025' : '';
return msg === true ? '' : msg;
};
{ const mx = { 'su-first': 30, 'su-last': 30, 'su-mobile': 16, 'su-email': 100, 'su-user': 20, 'su-pass': 30, 'su-pass2': 30 };
Object.keys(SU_RULES).forEach((id) => {
const el = $(id); if (!el) return;
el.maxLength = mx[id];
if (id !== 'su-user') el.insertAdjacentHTML('afterend', '<div class="hc-ferr" id="' + id + '-e"></div>');
let touched = false;
el.addEventListener('blur', () => { if (el.value || touched) { touched = true; suCheck(id, true); } });
el.addEventListener('input', () => { if (touched) suCheck(id, true); if (id === 'su-pass' && $('su-pass2').value) suCheck('su-pass2', true); if (id === 'su-email' && $('su-recovery').value) suCheck('su-recovery', true); });
});
}
function suAll() {
let first = '';
for (const id of Object.keys(SU_RULES)) { const m = suCheck(id, true); if (m && !first) { first = m; $(id).focus(); } }
return first;
}
$('hc-signupForm').onsubmit = async (e) => {
e.preventDefault();
const err = (m) => { $('su-err').textContent = m; };
err('');
{ const bad = suAll(); if (bad) return err(bad); }
const first = $('su-first').value.trim(), last = $('su-last').value.trim();
const mobile = $('su-mobile').value.trim(), email = $('su-email').value.trim();
const username = $('su-user').value.trim().toLowerCase();
const p1 = $('su-pass').value, p2 = $('su-pass2').value;
if (!first || !last) return err('First name and last name are both required');
if (mobile && !/^[6-9][0-9]{9}$/.test(mobile.replace(/[ -]/g, ''))) return err('Enter a valid 10-digit mobile number (starts with 6, 7, 8 or 9)');
if (!email) return err('Email is required');
const recovery = $('su-recovery').value.trim().toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(recovery)) return err('Enter a valid recovery email');
if (!/^[a-z0-9_]{3,40}$/.test(username)) return err('Username format is invalid');
if (p1.length < 6) return err('Password must be at least 6 characters');
if (p1 !== p2) return err('Passwords do not match');
if (!$('su-agree').checked) return err('You must agree to the disclaimer');
const { data: free } = await sb.rpc('is_username_available', { p_username: username });
if (!free) return err('This username is already taken');
$('su-btn').disabled = true;
const { data, error } = await sb.auth.signUp({
email, password: p1,
options: { data: { username, first_name: first, last_name: last, mobile, recovery_email: recovery } }
});
$('su-btn').disabled = false;
if (error) return err(error.message);
if (data.session) { await start(); return; }
err('');
$('su-err').style.color = '#1e7b3a';
$('su-err').textContent = 'Account created. Check your email (inbox aur spam folder) for confirmation, then log in.';
};
function show(section) {
['hc-login', 'hc-deact', 'hc-app'].forEach((id) => $(id).classList.toggle('hc-hide', id !== section));
}
async function checkRecoverySetup() {
try {
const { data: pr } = await sb.from('profiles').select('recovery_setup_done').eq('id', me.id).maybeSingle();
if (pr && pr.recovery_setup_done === false) showRecoverySetup();
} catch (e) {}
}
function genBackupCode() {
const a = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
const b = new Uint8Array(12); crypto.getRandomValues(b);
let s = ''; for (const x of b) s += a[x % a.length];
return s.slice(0, 4) + '-' + s.slice(4, 8) + '-' + s.slice(8, 12);
}
function showRecoverySetup() {
const ov = document.createElement('div');
ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px';
const box = document.createElement('div');
box.style.cssText = "background:linear-gradient(180deg,#ffffff,#eef4ff);color:#111;border-radius:22px;padding:22px;max-width:360px;width:100%;font-family:Poppins,system-ui,sans-serif;box-shadow:inset 0 2px 2px rgba(255,255,255,.9),inset 0 -4px 8px rgba(120,134,175,.22),0 12px 26px rgba(120,134,175,.38);";
const h = document.createElement('h3'); h.style.cssText = 'margin:0 0 8px'; h.textContent = 'Account recovery setup';
const p = document.createElement('p'); p.style.cssText = 'margin:0 0 10px;font-size:14px;line-height:1.4';
p.textContent = 'Confirm your recovery email. This backup code will also be sent to your recovery email. Use this code in an emergency (when you cannot access your primary email). The mail may be in your spam folder, so check there too.';
const inp = document.createElement('input');
inp.type = 'email'; inp.value = (me.user_metadata && me.user_metadata.recovery_email) || '';
inp.style.cssText = "width:100%;padding:11px 14px;border:0;border-radius:999px;background:#fff;box-sizing:border-box;margin-bottom:10px;outline:none;font:600 14px Poppins,system-ui,sans-serif;box-shadow:inset 2px 2px 5px rgba(120,134,175,.25),inset -2px -2px 5px rgba(255,255,255,.9);";
const er = document.createElement('div'); er.style.cssText = 'color:#c62828;font-size:13px;min-height:18px;margin-bottom:6px';
codeBox.style.cssText = "display:none;font-size:22px;font-weight:700;letter-spacing:2px;text-align:center;padding:12px;background:#fff;border-radius:16px;margin-bottom:10px;box-shadow:inset 0 2px 3px rgba(255,255,255,.9),inset 0 -3px 6px rgba(120,134,175,.2);";
const btn = document.createElement('button');
btn.textContent = "Backup code banao"; btn.style.cssText = "width:100%;padding:12px;border:0;border-radius:999px;background:linear-gradient(180deg,#5b9cff,#2563eb);color:#fff;font-weight:600;cursor:pointer;box-shadow:0 4px 0 #1d4fbf,0 8px 14px rgba(37,99,235,.35);";
btn.onclick = async () => {
const rec = inp.value.trim().toLowerCase();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rec)) { er.textContent = 'Enter a valid recovery email'; return; }
btn.disabled = true; er.textContent = '';
const code = genBackupCode();
const { error } = await sb.rpc('set_backup_code', { p_code: code, p_recovery_email: rec });
if (error) { btn.disabled = false; er.textContent = 'Setup failed: ' + error.message; return; }
try {
const { data: sess } = await sb.auth.getSession();
await fetch(SB_URL + '/functions/v1/send-recovery-code', { method: 'POST', headers: { 'content-type': 'application/json', apikey: SB_ANON, Authorization: 'Bearer ' + sess.session.access_token }, body: JSON.stringify({ code }) });
} catch (e) {}
codeBox.style.display = 'block'; codeBox.textContent = code;
p.textContent = 'Write this backup code down and keep it offline. It has also been sent to your recovery email. The mail may be in your spam folder, so check there too.';
btn.textContent = 'Done';
btn.disabled = false;
btn.onclick = () => ov.remove();
};
const svgNs = "http://www.w3.org/2000/svg"; const sv = document.createElementNS(svgNs, "svg");
sv.setAttribute("viewBox", "0 0 24 24"); sv.setAttribute("width", "30"); sv.setAttribute("height", "30"); sv.setAttribute("fill", "none"); sv.setAttribute("stroke", "#2563eb"); sv.setAttribute("stroke-width", "2.2"); sv.setAttribute("stroke-linecap", "round"); sv.setAttribute("stroke-linejoin", "round");
sv.style.cssText = "display:block;margin:0 auto 8px;filter:drop-shadow(0 3px 3px rgba(37,99,235,.35))"; const pa = document.createElementNS(svgNs, "path"); pa.setAttribute("d", "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"); sv.appendChild(pa);
box.append(sv, h, p, inp, er, codeBox, btn);
ov.append(box);
document.body.append(ov);
}
async function start() {
const { data } = await sb.auth.getSession();
if (!data.session) { show('hc-login'); return; }
me = data.session.user;
checkRecoverySetup();
if (!idb) idb = await openIDB();
await migrateToSql();
let earlyConv = null;
try {
const cc = await getAll('convs');
const ts0 = (me.user_metadata && me.user_metadata.twostep) || {};
const okLocal = String(flag('hc-2fa-ok') || '').indexOf(me.id + '|') === 0 || ts0.on !== true;
if (cc && cc.length && okLocal) { convs = cc; show('hc-app'); renderList(); earlyConv = loadConvs().catch(() => {}); }
} catch (e) {}
if (!(await twoStepGate(data.session))) return;
try { const cp = JSON.parse(localStorage.getItem('hc-profile') || 'null'); if (cp && cp.id === me.id && cp.status === 'active') show('hc-app'); } catch (e) {}
const convP = earlyConv || loadConvs().catch(() => {});
const { data: p, error } = await sb.from('profiles').select('id,username,display_name,status,role,about,avatar_data,show_last_seen,read_receipts,mood,mood_until').eq('id', me.id).maybeSingle();
if (error) { show('hc-app'); convs = await getAll('convs'); renderList(); return; }
if (!p) { show('hc-login'); return; }
if (p.status !== 'active') { await showDeactivated(); return; }
meProfile = p; try { localStorage.setItem('hc-profile', JSON.stringify({ id: p.id, status: p.status })); } catch (e) {}
setTimeout(registerDevice, 800);
setTimeout(checkSession, 1500);
setTimeout(secBanner, 3000);
try { sb.from('profiles').select('export_disabled').eq('id', me.id).maybeSingle().then(({ data, error }) => { if (!error && data) meProfile.export_disabled = !!data.export_disabled; }); } catch (e) {}
show('hc-app');
if (window.__dscPushToken) registerPush(window.__dscPushToken);
subscribe();
try { drawMyMood(); } catch (e) {}
startHeartbeat();
applySettings();
await convP;
flushOutbox();
setTimeout(async () => { try { for (const c of convs.slice(0, 6)) { if (openCid) break; await syncMessages(c.id); } } catch (e) {} }, 1200);
}
async function showDeactivated() {
const { data } = await sb.rpc('get_admin_contact');
const c = data && data[0];
$('hc-deact').innerHTML = `<strong>Your account is deactivated.</strong><div style="margin-top:8px">Contact admin: ${esc(c?.display_name || '')} ${c?.email ? '(' + esc(c.email) + ')' : ''}</div>`;
show('hc-deact');
}
// ---------- Push token (Android app calls this) ----------
// Logout: server must forget this phone's push token, and the app must drop its session + token.
async function logoutCleanup() {
try { if (window.__dscPushToken) await sb.rpc('unregister_push_token', { p_token: window.__dscPushToken }); } catch (e) {}
try { if (window.AndroidApp && AndroidApp.onLogout) AndroidApp.onLogout(); } catch (e) {}
window.__dscPushToken = null;
}
window.dscSetPushToken = async (t) => { window.__dscPushToken = t; if (me) registerPush(t); };
async function registerPush(t) { try { await sb.rpc('register_push_token', { p_token: t }); } catch (e) {} }
// ---------- Conversation list (default screen) ----------
const moodOf = (p) => (p && p.mood && p.mood_until && new Date(p.mood_until).getTime() > Date.now()) ? p.mood : '';
const MOODS = [['\ud83d\ude34', 'Sleeping', '1f634'], ['\u23f3', 'Busy', '23f3'], ['\ud83d\ude21', 'Angry', '1f621'], ['\ud83e\udd71', 'Tired', '1f971'], ['\ud83e\udd23', 'Happy', '1f923'], ['\ud83d\ude2d', 'Crying', '1f62d'], ['\ud83d\ude0e', 'Chilling', '1f60e'], ['\ud83c\udfb6', 'Music listening', '1f3b6'], ['\ud83d\ude0b', 'Eating', '1f60b'], ['\ud83d\udcda', 'Studying', '1f4da'], ['\ud83d\udcbb', 'Coding', '1f4bb'], ['\ud83d\ude97', 'On the way', '1f697'], ['\ud83d\udc7e', 'Gaming', '1f47e'], ['\ud83e\udd70', 'In love', '1f970'], ['\ud83e\udd12', 'Not well', '1f912'], ['\ud83d\udcaa', 'Gym', '1f4aa'], ['\u2708\ufe0f', 'Travelling', '2708_fe0f'], ['\ud83d\ude4f', 'Praying', '1f64f'], ['\u2702\ufe0f', 'In saloon', '2702_fe0f'], ['\ud83c\udf89', 'Celebrating', '1f389'], ['\ud83e\udd10', 'Silent mode', '1f910'], ['\ud83d\udd25', 'On fire', '1f525'], ['\ud83d\ude10', 'Disappointed', '1f610'], ['\ud83d\ude2a', 'Sad', '1f62a'], ['\ud83d\ude07', 'Blessed', '1f607'], ['\ud83d\ude33', 'Shocking', '1f633'], ['\ud83d\ude30', 'Feared', '1f630']];
const EMO = {}; MOODS.forEach((m) => { EMO[Array.from(m[0])[0]] = m[2]; }); EMO['\ud83d\ude0a'] = '1f60a';
const stImg = (e, code, px) => '<img class="hc-st" alt="' + e + '" style="width:' + px + 'px;height:' + px + 'px" src="https://fonts.gstatic.com/s/e/notoemoji/latest/' + code + '/512.gif" onerror="this.replaceWith(document.createTextNode(this.alt))">';
const moodHtml = (t) => { const a = Array.from(t), c = EMO[a[0]]; if (!c) return esc(t); const r = a.slice(1); if (r[0] === '\ufe0f') r.shift(); const tx = r.join('').replace(/^\s+/, ''); return stImg(esc(a[0]), c, 26) + (tx.length > 18 ? '<span style="font-size:11px">' + esc(tx) + '</span>' : esc(tx)); };
function drawMyMood() {
const el = document.getElementById('hc-mymood'); if (!el) return;
const m = meProfile ? moodOf(meProfile) : '';
if (!m) { el.style.display = 'none'; el.innerHTML = ''; return; }
el.style.display = 'inline-flex';
el.innerHTML = moodHtml(m) + '<span style="opacity:.85;font-size:11px;margin-left:6px">' + moodLeft(meProfile.mood_until) + '</span>';
el.onclick = () => { openSettings(); _pBack = settingsProfile; editMood(); };
}
setInterval(() => { try { drawMyMood(); } catch (e) {} }, 30000);
const moodLeft = (u) => { const m = Math.max(1, Math.ceil((new Date(u).getTime() - Date.now()) / 60000)); return m < 60 ? m + ' min left' : Math.floor(m / 60) + ' h ' + (m % 60) + ' min left'; };
const CONV_PAGE = 30;
let convsMore = false, convsCursor = null;
const rowToConv = (r) => {
const lm = r.last_message_at ? { conversation_id: r.conversation_id, sender_id: r.last_sender_id, body: r.last_body, kind: r.last_kind, created_at: r.last_message_at } : null;
if (r.is_group) return { id: r.conversation_id, is_group: true, member_count: r.member_count, other: { id: r.conversation_id, username: '', display_name: r.group_name, avatar_data: null, group_icon: r.group_icon, is_group: true, member_count: r.member_count }, last: lm }; if (!r.other_id) return { id: r.conversation_id, other: { id: me.id, username: (meProfile && meProfile.username) || '', display_name: 'My notes' }, last: lm };
return { id: r.conversation_id, other: { id: r.other_id, username: r.username, display_name: r.display_name, mood: r.mood, mood_until: r.mood_until, avatar_data: r.avatar_data }, last: lm };
};
async function addUnread(list) {
for (const c of list) { const sn = new Date(flag('hc-seen:' + c.id) || 0); c.unread = (await getByCid(c.id)).filter((m) => m.sender_id !== me.id && !m.read_at && new Date(m.created_at) > sn).length; }
}
var HC_SKEL = function (on) { var s = document.getElementById('hc-sk'); if (!on) { if (s) s.remove(); return; } if (convs && convs.length) return; var bb = document.getElementById('hc-lbar'); if (!bb || s) return; s = document.createElement('div'); s.id = 'hc-sk'; s.innerHTML = '<div class="hc-skr"><i class="hc-ska"></i><div><i class="hc-skl"></i><i class="hc-skl" style="width:80%"></i></div></div>'.repeat(5); bb.parentNode.insertBefore(s, bb.nextSibling); };
function HC_MB(b) { return (b / 1048576).toFixed(0) + ' MB'; }
async function HC_NEED(ids) { var r = await sb.from('messages').select('id', { count: 'exact', head: true }).in('conversation_id', ids); return (r.count || 0) * 1024; } // shortcut: ~1 KB per message estimate, media not counted
async function HC_FREE() { try { if (window.AndroidApp && AndroidApp.freeBytes) return +AndroidApp.freeBytes(); var e = await navigator.storage.estimate(); return (e.quota || 0) - (e.usage || 0); } catch (e) { return Infinity; } }
async function HC_BK() {
  if (window.__bkRun || !navigator.onLine || !me) return; window.__bkRun = true;
  var K = 'hc-bk:' + me.id, N = window.__bkN || 100, st = {};
  try { st = JSON.parse(localStorage.getItem(K) || '{}'); } catch (e) {}
  var b = document.getElementById('hc-lbar'), tx = b && b.querySelector('.tx');
  try {
    var n0 = 0; while (convsMore && n0++ < 100) await loadMoreConvs();
    var ids = convs.map(function (c) { return c.id; }).filter(function (i) { return /^[0-9a-f-]{36}$/.test(i); });
    var need = await HC_NEED(ids), free = await HC_FREE(); if (need > free) { toast('Backup needs ~' + HC_MB(need) + ', free storage ' + HC_MB(free) + '. Free ' + HC_MB(need - free) + ' more.'); return; }
    var done = 0, tot = ids.length;
    if (b && tx && ids.some(function (i) { return st[i] !== 'done'; })) { tx.textContent = 'Restoring chats'; b.classList.add('on'); }
    for (var cid of ids) {
      while (st[cid] !== 'done') {
        var q = sb.from('messages').select('*').eq('conversation_id', cid), cl = HC_CLR()[cid];
        if (cl) q = q.gt('created_at', cl.at);
        if (st[cid]) q = q.lt('created_at', st[cid]);
        var r = await q.order('created_at', { ascending: false }).limit(N);
        if (r.error) throw r.error;
        var d = r.data || [];
        if (d.length) await putMany('messages', d);
        st[cid] = d.length < N ? 'done' : d[d.length - 1].created_at;
        localStorage.setItem(K, JSON.stringify(st));
      }
      done++; if (window.hcProg) window.hcProg(100 * done / tot);
    }
  } catch (e) { window.__bkErr = String((e && e.message) || e).slice(0, 200); }
  finally { window.__bkRun = false; if (b && tx) { b.classList.remove('on'); tx.textContent = 'Loading chats'; } }
}
window.hcBackup = HC_BK;
// Mark delivered only for chats whose last incoming message is new since last mark (saves one call per chat on every open).
  function HC_DLV(rows) { (rows || []).forEach(function (r) { try { if (!r.last_message_at || r.last_sender_id === me.id) return; var k = 'hc-dlv:' + r.conversation_id; if (localStorage.getItem(k) === r.last_message_at) return; Promise.resolve(sb.rpc('mark_delivered', { p_cid: r.conversation_id })).then(function () { try { localStorage.setItem(k, r.last_message_at); } catch (e) {} }).catch(function () {}); } catch (e) {} }); }
  async function loadConvs() { var b = document.getElementById('hc-lbar'); if (!b) { b = document.createElement('div'); b.id = 'hc-lbar'; b.innerHTML = '<div class="sp"></div><span class="tx">Loading chats</span><b>0%</b>'; var app = document.getElementById('hc-app'); var top = app && app.querySelector('.hc-top'); if (top) top.parentNode.insertBefore(b, top.nextSibling); else if (app) app.insertBefore(b, app.firstChild); } window.hcProg = function (p) { var x = b.querySelector('b'); if (x) x.textContent = Math.round(p) + '%'; }; var first = !window.__convsReady; var quiet = false; if (first) { try { var lc = await getAll('convs'); if (lc && lc.length) { convs = lc.sort((x, y) => new Date(y.last?.created_at || 0) - new Date(x.last?.created_at || 0)); renderList(); quiet = true; } } catch (e) {} } if (first) { window.hcProg(3); window.__hcBusy = true; if (!quiet) { b.classList.add('on'); HC_SKEL(true); } } try { const r = await loadConvsCore(); window.__convsReady = true; HC_SKEL(false); window.hcProg(40); if (first && !window.AndroidApp) await HC_BG(); if (first) { await HC_CLR_PULL(); renderList(); if (window.AndroidApp) HC_BK(); } return r; } catch (e) { window.__convsErr = String((e && e.stack) || e).slice(0, 300); throw e; } finally { window.hcProg(100); b.classList.remove('on'); window.__hcBusy = false; HC_SKEL(false); } }
async function HC_BG() { try { var q = await sb.from('conversation_participants').select('conversation_id', { count: 'exact', head: true }).eq('user_id', me.id); var tot = Math.max(q.count || 0, convs.length, 1); var n = 0; while (convsMore && n++ < 40) { await loadMoreConvs(); window.hcProg(40 + 60 * Math.min(1, convs.length / tot)); } } catch (e) {} }
async function loadConvsCore() { localStorage.setItem('hc-t:convs', String(Date.now()));
if (!navigator.onLine) { convs = await getAll('convs'); renderList(); return; }
const lim = (window.__convsReady || window.AndroidApp) ? CONV_PAGE : 10; const { data: rows, error } = await sb.rpc('get_chat_list', { p_limit: lim }); if (window.hcProg) window.hcProg(30);
if (error || !Array.isArray(rows)) return loadConvsOld();
if (!rows.length) { convs = []; convsMore = false; renderList(); return; }
convs = rows.map(rowToConv).sort((a, b) => new Date(b.last?.created_at || 0) - new Date(a.last?.created_at || 0));
convsMore = rows.length === lim && !!rows[rows.length - 1].last_message_at;
convsCursor = convsMore ? rows[rows.length - 1].last_message_at : null;
if (rows.length < lim) { const keep = new Set(rows.map(r => r.conversation_id)); for (const c of await getAll('convs')) if (!keep.has(c.id)) await del('convs', c.id); }
  await addUnread(convs);
renderList(); for (const c of convs) await put('convs', c);
renderList(); HC_DLV(rows);
}
async function loadMoreConvs() {
if (!convsMore || !convsCursor) return;
const { data: rows, error } = await sb.rpc('get_chat_list', { p_limit: CONV_PAGE, p_before: convsCursor });
if (error || !Array.isArray(rows)) { toast('Could not load more chats'); return; }
const seen = new Set(convs.map((c) => c.id));
const add = rows.filter((r) => !seen.has(r.conversation_id)).map(rowToConv);
convs = convs.concat(add);
convsMore = rows.length === CONV_PAGE && !!rows[rows.length - 1].last_message_at;
convsCursor = convsMore ? rows[rows.length - 1].last_message_at : null;
await addUnread(add);
for (const c of add) await put('convs', c);
HC_DLV(rows);
renderList();
}
async function loadConvsOld() {
if (!navigator.onLine) { convs = await getAll('convs'); renderList(); return; }
const { data: parts } = await sb.from('conversation_participants').select('conversation_id,user_id').eq('user_id', me.id);
const ids = (parts || []).map((p) => p.conversation_id);
if (!ids.length) { convs = []; renderList(); return; }
const { data: all } = await sb.from('conversation_participants').select('conversation_id,user_id').in('conversation_id', ids);
const otherIds = [...new Set((all || []).filter((p) => p.user_id !== me.id).map((p) => p.user_id))];
const [{ data: profs }, { data: msgs }] = await Promise.all([sb.from('profiles').select('id,username,display_name,mood,mood_until,avatar_data').in('id', otherIds), sb.from('messages').select('id,conversation_id,sender_id,body,image_path,image_expired,created_at,deleted_at').in('conversation_id', ids).order('created_at', { ascending: false }).limit(1000)]);
const pmap = Object.fromEntries((profs || []).map((p) => [p.id, p]));
const last = {};
(msgs || []).forEach((m) => { if (!last[m.conversation_id]) last[m.conversation_id] = m; });
const cachedC = await getAll('convs');
convs = ids.map((cid) => {
const oid = (all || []).find((p) => p.conversation_id === cid && p.user_id !== me.id)?.user_id;
if (!oid) {
const cc = cachedC.find((x) => x.id === cid);
const lm = last[cid];
const gone = (cc && cc.other && cc.other.id !== me.id) || (lm && lm.sender_id !== me.id);
if (gone) return { id: cid, other: { id: (cc && cc.other && cc.other.id !== me.id) ? cc.other.id : 'deleted-' + cid, username: 'deleted', display_name: 'Deleted user', deleted: true }, last: lm || null };
return { id: cid, other: { id: me.id, username: meProfile.username, display_name: 'My notes' }, last: lm || null };
}
return { id: cid, other: pmap[oid] || { id: oid, username: 'deleted', display_name: 'Deleted user', deleted: true }, last: last[cid] || null };
}).sort((a, b) => new Date(b.last?.created_at || 0) - new Date(a.last?.created_at || 0));
for (const c of convs) { const sn = new Date(flag('hc-seen:' + c.id) || 0); c.unread = (await getByCid(c.id)).filter((m) => m.sender_id !== me.id && !m.read_at && new Date(m.created_at) > sn).length; }
for (const c of convs) await put('convs', c);
for (const cid of ids) await sb.rpc('mark_delivered', { p_cid: cid });
renderList();
}
function stParse(b) {
if (!b) return null;
if (b.indexOf('\u21A9ST|') === 0 || b.indexOf('\u21A9TG|') === 0) {
const nl = b.indexOf('\n'); const h = (nl < 0 ? b : b.slice(0, nl)).split('|');
return { id: h[1], owner: h[2], kind: h[3], snip: h.slice(4).join('|'), text: nl < 0 ? '' : b.slice(nl + 1), tag: b.indexOf('\u21A9TG|') === 0 };
}
if (b.indexOf('\u21A9 Status: ') === 0) {
const nl = b.indexOf('\n');
return { id: '', owner: '', kind: '', snip: (nl < 0 ? b : b.slice(0, nl)).slice(10), text: nl < 0 ? '' : b.slice(nl + 1) };
}
return null;
}
const plainBody = (b) => { const sp = stParse(b); return sp ? (sp.tag ? 'Tagged you in a status' : '\u21A9 ' + (sp.text || sp.snip)) : b; };
const stIcon = (k, snip) => (k === 'image' || snip === 'Photo' ? '\u25A3' : k === 'video' || snip === 'Video' ? '\u25B6' : 'Aa');
function stCardHtml(sp, mine) {
return '<div class="hc-strep" data-sid="' + esc(sp.id || '') + '" data-sown="' + esc(sp.owner || '') + '" data-ssn="' + esc(sp.snip) + '" data-mine="' + (mine ? 1 : 0) + '"><span class="hc-strep-ic">' + stIcon(sp.kind, sp.snip) + '</span><div class="hc-strep-t"><b>' + (sp.tag ? 'Tagged you in a status' : 'Status') + '</b><span>' + esc(sp.snip) + '</span></div></div>';
}
const pvI = (h) => (h.charAt(0) === '\u25A3' ? '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px"><rect x="3" y="3" width="18" height="18" rx="3"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="M21 15l-5-5L5 21"/></svg>' + h.slice(1) : h);
function preview(m) {
if (!m) return 'Start chat';
if (m.deleted_at) return 'This message was deleted';
if (m.kind === 'nudge') return '👋 Nudge';
if (m.kind === 'album') { let d = {}; try { d = JSON.parse(m.body || '{}'); } catch (e) {} const a = Array.isArray(d.m) ? d.m : (Array.isArray(m.album) ? m.album.map((x) => x.t) : []); const n = a.length || 1; const lbl = a.every((x) => x === 'i') ? (n === 1 ? 'Photo' : n + ' photos') : n + ' items'; return '\u25A3 ' + lbl + (d.c ? ' ' + d.c : (typeof m.body === 'string' && m.body && m.body.charAt(0) !== '{' ? ' ' + m.body : '')); }
if (m.body) { const sp = stParse(m.body); return sp ? (sp.tag ? '\u21A9 Tagged you in a status' : '\u21A9 Status reply: ' + (sp.text || sp.snip)) : fxPlain(m.body); }
if (m.image_path || m.image_expired) return 'Photo';
return '';
}
// ---------- Archive, lock, hidden chats, link helpers ----------
const flag = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
const setFlag = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} if (String(k).indexOf('hc-mute:') === 0) { try { syncNative(); } catch (e) {} } };
const isArch = (cid) => !!flag('hc-arch:' + cid);
const isHid = (cid) => !!flag('hc-hid:' + cid);
const isLocked = (cid) => !!flag('hc-lock:' + cid);
const unlockedSet = new Set();
let archView = false, hidView = false;
let pendHide = new Set();
async function sha(t) {
const h = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('hallo|' + t));
return [...new Uint8Array(h)].map((x) => x.toString(16).padStart(2, '0')).join('');
}
function pinDialog(title, fields, forgot, info) {
return new Promise((res) => {
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100030;display:flex;align-items:center;justify-content:center;padding:20px';
const c = document.createElement('div');
c.style.cssText = 'background:#fff;border-radius:16px;padding:22px 20px;max-width:330px;width:100%;box-shadow:0 14px 40px rgba(0,0,0,.3),inset 0 1px 2px #fff;font-family:Poppins,system-ui,sans-serif;color:#111;animation:hcpop .2s ease';
const t = document.createElement('div'); t.textContent = title; t.style.cssText = 'font-size:18px;font-weight:700;text-align:center;margin-bottom:14px';
c.appendChild(t);
if (info) { const n = document.createElement('div'); n.textContent = info; n.style.cssText = 'font-size:13px;line-height:1.45;color:#556;background:#eef6fb;border-radius:12px;padding:10px 12px;margin-bottom:12px'; c.appendChild(n); }
const ins = fields.map((f) => { const i = document.createElement('input'); i.type = 'password'; i.placeholder = f.ph; i.autocomplete = 'off'; if (f.pin) { i.inputMode = 'numeric'; i.maxLength = 4; } i.style.cssText = 'width:100%;box-sizing:border-box;margin-bottom:10px;padding:12px 14px;border:0;border-radius:14px;background:#eef3f6;box-shadow:inset 0 2px 5px rgba(0,50,90,.15);font-size:16px;text-align:center;' + (f.pin ? 'letter-spacing:8px;' : ''); c.appendChild(i); return i; });
const err = document.createElement('div'); err.style.cssText = 'color:#e53935;font-size:13px;text-align:center;min-height:16px;margin-bottom:6px'; c.appendChild(err);
const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px';
const mk = (l, bg, col) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.style.cssText = 'flex:1;border:0;border-radius:999px;padding:12px;font-size:15px;font-weight:700;cursor:pointer;background:' + bg + ';color:' + col; return b; };
const cb = mk('Cancel', '#eef3f6', '#334'), ok = mk('OK', '#1ca7e8', '#fff');
row.append(cb, ok); c.appendChild(row);
const done = (v) => { o.remove(); res(v); };
cb.onclick = () => done(null);
ok.onclick = () => { const v = ins.map((i) => i.value); const e = fields.map((f, k) => f.pin && !/^\d{4}$/.test(v[k]) ? 'Enter a 4-digit PIN' : '').find(Boolean); if (e) { err.textContent = e; return; } if (v.length === 2 && v[0] !== v[1]) { err.textContent = 'PINs do not match'; return; } done(v[0]); };
ins.forEach((i) => i.addEventListener('keydown', (e) => { if (e.key === 'Enter') ok.click(); }));
if (forgot) { const f = document.createElement('div'); f.textContent = typeof forgot === 'string' ? forgot : 'Forgot PIN?'; f.style.cssText = 'text-align:center;margin-top:12px;color:#1ca7e8;font-weight:600;font-size:14px;cursor:pointer'; f.onclick = () => done('__forgot'); c.appendChild(f); }
o.appendChild(c); document.body.appendChild(o); setTimeout(() => ins[0].focus(), 50);
});
}
async function askPin(title, key) {
const stored = flag(key);
if (!stored) {
const v = await pinDialog(title + ' - set a 4-digit PIN', [{ ph: 'New PIN', pin: 1 }, { ph: 'Confirm PIN', pin: 1 }]);
if (!v) return false;
setFlag(key, await sha(v)); return true;
}
for (;;) {
const v = await pinDialog(title, [{ ph: 'Enter PIN', pin: 1 }], key === 'hc-hidpin' ? 'Forgot passkey?' : true);
if (v === null) return false;
if (v === '__forgot') {
const pw = await pinDialog('Forgot ' + (key === 'hc-hidpin' ? 'passkey' : 'PIN') + ': enter your account password to reset it', [{ ph: 'Account password' }]);
if (!pw) continue;
if (window.__pinLock && window.__pinLock.until > Date.now()) { toast('Too many attempts. Try again in ' + Math.ceil((window.__pinLock.until - Date.now()) / 1000) + 's'); continue; }
try {
const u = (await sb.auth.getUser()).data.user;
const { error } = await sb.auth.signInWithPassword({ email: u.email, password: pw });
if (error) { const L = window.__pinLock || (window.__pinLock = { n: 0, until: 0 }); L.n++; if (L.n >= 3) { L.until = Date.now() + 60000 * Math.min(L.n - 2, 5); } toast('Wrong password'); continue; }
window.__pinLock = null;
} catch (e) { toast('Could not verify'); continue; }
setFlag(key, null); toast('PIN reset. Set a new one');
return askPin(title, key);
}
if ((await sha(v)) === stored) return true;
toast('Wrong PIN');
}
}
function linkify(t) {
return esc(t).replace(/\n/g, '<br>').replace(/(https?:\/\/[^\s<]+)/g, (u) => `<a href="${u}" target="_blank" rel="noopener noreferrer" class="hc-link">${u}</a>`);
}
const LP_URL = SB_URL + '/functions/v1/link-preview';
const lpCache = new Map();
function firstUrl(t) { const x = String(t || '').match(/https?:\/\/[^\s<>"]+/); return x ? x[0] : null; }
async function hydrateLinks() {
for (const el of document.querySelectorAll('#hc-msgs .hc-lp[data-url]')) {
const u = el.dataset.url;
let d = lpCache.get(u);
if (!d) {
try {
const r = await fetch(LP_URL + '?url=' + encodeURIComponent(u), { headers: { apikey: SB_ANON, Authorization: 'Bearer ' + SB_ANON } });
d = await r.json();
lpCache.set(u, d);
} catch (e) { continue; }
}
if (!d || !d.title) continue;
el.innerHTML = `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer" class="hc-lp-card">${d.image ? `<img src="${esc(d.image)}" alt="" loading="lazy" referrerpolicy="no-referrer">` : ''}<div class="hc-lp-t">${esc(d.title)}</div>${d.description ? `<div class="hc-lp-d">${esc(d.description)}</div>` : ''}<div class="hc-lp-s">${esc(d.site || '')}</div></a>`;
}
}
const revealed = new Map();
function setSecure(on) {
try { if (window.AndroidApp && AndroidApp.setSecure) AndroidApp.setSecure(!!on); } catch (e) {}
}
const openedAt = (ts) => { const d = new Date(ts), t = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }); return (d.toDateString() === new Date().toDateString() ? 'today at ' : d.toLocaleDateString([], { day: 'numeric', month: 'short' }) + ' at ') + t; };
const onceMediaOf = (m) => !!(m.view_once && (m.image_path || m.image_expired || m._hasImg || m.file_name));
const onceIcon = () => '\uD83D\uDC41 ';
function onceHtml(m) {
const media = onceMediaOf(m);
const kd = media ? ((m.file_type || '').startsWith('video/') ? 'video' : 'photo') : '';
const label = media ? 'View-once ' + kd : 'View-once message';
const head = (c, t) => '<div style="color:' + c + ';font-weight:600">' + onceIcon(c) + t + '</div>';
const opened = m.viewed_at ? '<div style="font-size:11px;opacity:.75;margin:2px 0 0 24px">Opened ' + openedAt(m.viewed_at) + '</div>' : '';
if (m.sender_id === me.id) return '<div>' + head('#5b6b78', label) + opened + '</div>';
if (!media && revealed.has(m.id)) return `<div>${linkify(revealed.get(m.id))}</div>`;
if (m.viewed_at) return '<div>' + head('#5b6b78', label) + opened + '</div>';
return `<div class="hc-once" data-mid="${m.id}"${media ? ' data-media="1"' : ''} style="cursor:pointer">${head('#1a73e8', 'Tap to view once' + (media ? ' (' + kd + ')' : ''))}</div>`;
}
function checklistHtml(m) {
let d = {}; try { d = JSON.parse(m.body || '{}'); } catch (e) {}
const me2 = m.sender_id === me.id;
const items = (d.items || []).map((it, i) => `<div class="hc-ck${it.done ? ' done' : ''}" data-mid="${m.id}" data-i="${i}"><span class="hc-ckx"></span><span class="hc-ckl">${esc(it.t)}</span></div>`).join('');
return `<div class="hc-msgrow ${me2 ? 'me' : ''}"><div class="hc-b hc-ckb ${me2 ? 'me' : ''}" data-mid="${m.id}"><div class="hc-ckt">${esc(d.title || 'Checklist')}</div>${items}<div class="hc-t">${timeStr(m.created_at)}</div></div></div>`;
}
const mw = document.getElementById('hc-msgs');
mw.addEventListener('click', async (e) => {
const o = e.target.closest('.hc-once[data-mid]');
if (o && o.dataset.media) {
if (window.__hcOnceBusy) return;
window.__hcOnceBusy = true;
const ac = new AbortController();
let v = null, blobUrl = null;
try {
const mid = o.dataset.mid, m = await getOne('messages', mid);
if (!m) return;
const vid = (m.file_type || '').startsWith('video/');
v = document.createElement('div'); v.id = 'hc-dpv';
v.style.cssText = 'position:fixed;inset:0;z-index:100030;background:rgba(0,0,0,.95);display:flex;align-items:center;justify-content:center;flex-direction:column;color:#fff;font-size:15px;padding:20px;box-sizing:border-box;text-align:center';
const closeV = () => { ac.abort(); if (blobUrl) { try { URL.revokeObjectURL(blobUrl); } catch (e) {} } setSecure(false); history.back(); };
v.onclick = (ev) => { if (['IMG', 'VIDEO', 'BUTTON'].includes(ev.target.tagName)) return; closeV(); };
const st = document.createElement('div'); st.textContent = 'Starting download...'; st.style.cssText = 'font-size:16px;font-weight:600;margin-bottom:12px';
const bar = document.createElement('div'); bar.style.cssText = 'width:min(260px,80%);height:8px;border-radius:99px;background:rgba(255,255,255,.2);overflow:hidden';
const fill = document.createElement('div'); fill.style.cssText = 'height:100%;width:0;background:#1ca7e8;transition:width .15s'; bar.appendChild(fill);
const hint = document.createElement('div'); hint.textContent = 'Tap outside to cancel'; hint.style.cssText = 'font-size:12px;opacity:.6;margin-top:14px';
v.append(st, bar, hint); document.body.appendChild(v);
const { data: su } = await sb.storage.from(vid ? 'chat-files' : 'chat-images').createSignedUrl(vid ? m.file_path : m.image_path, 900);
if (!su || !su.signedUrl) { v.remove(); toast('This photo or video is no longer available'); return; }
let blob;
try {
const res = await fetch(su.signedUrl, { signal: ac.signal });
if (!res.ok) throw new Error('http ' + res.status);
const total = Number(res.headers.get('content-length')) || m.file_size || 0;
const rd = res.body && res.body.getReader ? res.body.getReader() : null;
if (rd) {
const parts = []; let got = 0;
for (;;) {
const { done, value } = await rd.read(); if (done) break;
parts.push(value); got += value.length;
if (total) { const pc = Math.min(99, Math.floor(got * 100 / total)); st.textContent = 'Downloading ' + pc + '%'; fill.style.width = pc + '%'; }
else st.textContent = 'Downloading ' + (got / 1048576).toFixed(1) + ' MB';
}
blob = new Blob(parts, { type: m.file_type || res.headers.get('content-type') || (vid ? 'video/mp4' : 'image/jpeg') });
} else blob = await res.blob();
} catch (e) { if (v.isConnected) { v.remove(); setSecure(false); toast('Download failed. Check your internet and try again.'); } return; }
if (!v.isConnected) return;
blobUrl = URL.createObjectURL(blob);
st.textContent = 'Download complete 100%'; fill.style.width = '100%';
hint.textContent = 'It will be counted as viewed when you tap Open.';
const ob = document.createElement('button'); ob.type = 'button'; ob.textContent = 'Open';
ob.style.cssText = 'margin-top:18px;border:0;border-radius:999px;padding:12px 44px;font-size:16px;font-weight:700;color:#fff;background:linear-gradient(160deg,#6fd2ff,#1ca7e8 60%,#0a7fbf)';
v.insertBefore(ob, hint);
setSecure(true);
let opening = false;
ob.onclick = async () => {
if (opening) return; opening = true; ob.disabled = true; ob.textContent = 'Opening...';
const { data: cap, error: oe } = await sb.rpc('open_once', { p_mid: mid });
if (oe) {
closeV();
if (/already|not allowed/i.test(oe.message || '')) { await put('messages', { ...m, viewed_at: m.viewed_at || new Date().toISOString() }); toast('This message was already opened'); } else toast('Could not open: ' + oe.message);
if (openCid) renderMessages(openCid); return;
}
await put('messages', { ...m, viewed_at: new Date().toISOString() });
if (openCid) renderMessages(openCid);
v.textContent = '';
const mm = document.createElement(vid ? 'video' : 'img'); mm.src = blobUrl;
if (vid) { mm.controls = true; mm.autoplay = true; mm.playsInline = true; }
mm.style.cssText = 'max-width:100%;flex:1;min-height:0;object-fit:contain';
const top = document.createElement('div'); top.textContent = 'View once \u00b7 tap outside to close';
top.style.cssText = 'padding:12px;font-size:13px;opacity:.8';
v.append(top, mm);
if (cap) { const cp = document.createElement('div'); cp.textContent = cap; cp.style.cssText = 'padding:14px 18px;font-size:16px;text-align:center;background:rgba(0,0,0,.5);width:100%;box-sizing:border-box;overflow-wrap:anywhere'; v.appendChild(cp); }
};
} finally { window.__hcOnceBusy = false; }
return;
}
if (o) {
const mid = o.dataset.mid;
const { data: text, error } = await sb.rpc('open_once', { p_mid: mid });
if (error || !text) { toast('This message was already opened'); if (openCid) renderMessages(openCid); return; }
revealed.set(mid, text);
setSecure(true);
if (openCid) renderMessages(openCid);
return;
}
const ck = e.target.closest('.hc-ck[data-mid]');
if (ck) {
const { data: b, error } = await sb.rpc('toggle_checklist', { p_mid: ck.dataset.mid, p_idx: Number(ck.dataset.i) });
if (error) { toast('Checklist not updated'); return; }
const m = await getOne('messages', ck.dataset.mid);
if (m) await put('messages', { ...m, body: JSON.stringify(b) });
if (openCid) renderMessages(openCid);
}
});
const liveWatch = {};
function liveParse(m) { try { return JSON.parse(m.body || '{}'); } catch (e) { return {}; } }
function liveHtml(m) {
const d = liveParse(m);
const active = d.until && Date.now() < d.until;
const mine = m.sender_id === me.id;
const link = d.lat != null ? `https://maps.google.com/?q=${d.lat},${d.lng}` : '';
const label = active ? '📍 Live location is active' : '📍 Live location ended';
return `<div class="hc-msgrow ${mine ? 'me' : ''}"><div class="hc-b ${mine ? 'me' : ''}" data-mid="${m.id}"><div>${label}</div>${link ? `<div><a href="${link}" target="_blank" rel="noopener noreferrer" class="hc-link">View on map</a></div>` : ''}<div class="hc-t">${timeStr(m.created_at)}</div></div></div>`;
}
function sendLocation() {
if (!openCid) return;
if (!navigator.geolocation) { toast('Location is not supported'); return; }
if (document.getElementById('hc-locsheet')) return;
const o = document.createElement('div');
o.id = 'hc-locsheet';
o.style.cssText = 'position:fixed;inset:0;z-index:100010;background:#fff;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif';
const LIVE_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="2.2" fill="#fff"/><path d="M7.8 7.8a6 6 0 0 0 0 8.4M16.2 7.8a6 6 0 0 1 0 8.4M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/></svg>';
const CUR_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.6" fill="#fff"/></svg>';
const SEND_SVG = '<svg viewBox="0 0 24 24" width="24" height="24" fill="#fff"><path d="M3 20.5 21 12 3 3.5l.01 6.6L15 12 3.01 13.9z"/></svg>';
o.innerHTML = '<div class="lh"><button type="button" id="hc-lx" aria-label="Back"></button><span>Send location</span></div>' +
'<div id="hc-lmapw"><div id="hc-lmap">Finding your location...</div><button type="button" id="hc-lloc" aria-label="My location"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="2.6" fill="currentColor"/><path d="M12 1v4M12 19v4M1 12h4M19 12h4"/></svg></button></div>' +
'<div id="hc-lmain"><div class="lrow" id="hc-llive"><span class="lic">' + LIVE_SVG + '</span><b>Share live location</b></div>' +
'<div class="lsec">Nearby</div>' +
'<div class="lrow dis" id="hc-lcur"><span class="lic">' + CUR_SVG + '</span><div><b>Send your current location</b><small id="hc-lacc">Finding your location...</small></div></div><div class="lcm"><input type="text" class="hc-lcm" placeholder="Add comment (optional)" maxlength="200" autocomplete="off"></div></div>' +
'<div id="hc-llivep"><div class="lt">Share live location</div><div id="hc-ldur"><button type="button" data-d="15" class="on">15 minutes</button><button type="button" data-d="60">1 hour</button><button type="button" data-d="480">8 hours</button></div><div class="lcm"><input type="text" class="hc-lcm" placeholder="Add comment" maxlength="200" autocomplete="off"></div><div class="lnote">Your friend can follow your movement in the chat for the chosen time.</div><button type="button" id="hc-lsend" aria-label="Send">' + SEND_SVG + '</button></div>';
o.style.background = 'var(--lbg)';
const st = document.createElement('style');
st.textContent = '#hc-locsheet{--lbg:#e9eefb;--lcard:#fff;--link:#14202b;--lmut:#6a7686;--lac:var(--hc-ac,#1ca7e8)}body.hc-dark #hc-locsheet{--lbg:#111b21;--lcard:#202c33;--link:#e9edef;--lmut:#8696a0}' +
'#hc-locsheet .lh{display:flex;align-items:center;gap:12px;background:var(--lac);color:#fff;padding:12px 14px;font-weight:700;font-size:19px;border-radius:0 0 26px 26px;box-shadow:0 10px 22px rgba(0,0,0,.2),inset 0 -5px 10px rgba(0,0,0,.14),inset 0 5px 10px rgba(255,255,255,.3);position:relative;z-index:3}' +
'#hc-lx{width:40px;height:40px;min-width:40px;border-radius:50%;border:0;background:rgba(255,255,255,.22);box-shadow:inset 0 1px 2px rgba(255,255,255,.4),0 3px 8px rgba(0,60,100,.25);cursor:pointer;position:relative;padding:0}#hc-lx::before{content:"";position:absolute;left:16px;top:14px;width:11px;height:11px;border-left:2.5px solid #fff;border-bottom:2.5px solid #fff;transform:rotate(45deg)}' +
'#hc-lmapw{flex:0 0 42%;position:relative;margin:-14px 0 0;z-index:1;overflow:hidden}#hc-lmap{position:absolute;inset:0;background:#dfe6f3;display:flex;align-items:center;justify-content:center;color:#58626b;font-size:15px;text-align:center;padding:20px;transition:opacity .3s}' +
'#hc-lloc{position:absolute;top:26px;right:14px;width:46px;height:46px;border-radius:50%;border:0;background:linear-gradient(145deg,#fff,#d9e3f8);color:var(--lac);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:5px 5px 12px rgba(0,0,0,.3),-2px -2px 6px rgba(255,255,255,.5),inset 0 -3px 6px rgba(120,134,175,.3);z-index:2}#hc-lloc:active{transform:scale(.92)}' +
'#hc-lmain,#hc-llivep{flex:1;overflow:auto;padding:12px 0 18px;animation:hcRise .3s ease}#hc-llivep{display:none;padding:18px 16px;background:var(--lcard);border-radius:26px 26px 0 0;box-shadow:0 -10px 24px rgba(60,72,110,.2);margin-top:-18px;position:relative;z-index:2;flex:1}' +
'#hc-locsheet .lsec{font-size:13px;font-weight:600;color:var(--lmut);margin:14px 18px 4px}' +
'#hc-locsheet .lrow{display:flex;align-items:center;gap:14px;margin:8px 14px;padding:12px 14px;border-radius:20px;background:var(--lcard);color:var(--link);cursor:pointer;box-shadow:6px 6px 14px rgba(120,134,175,.28),-5px -5px 12px rgba(255,255,255,.9),inset 0 -3px 6px rgba(120,134,175,.1);transition:transform .15s ease}body.hc-dark #hc-locsheet .lrow{box-shadow:6px 6px 14px rgba(0,0,0,.45)}#hc-locsheet .lrow:active{transform:scale(.98)}#hc-locsheet .lrow.dis{opacity:.5;pointer-events:none}' +
'#hc-locsheet .lrow b{display:block;font-size:16px;font-weight:600}#hc-locsheet .lrow small{display:block;font-size:13px;color:var(--lmut);margin-top:2px}' +
'#hc-locsheet .lic{flex:0 0 46px;width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.7),rgba(255,255,255,0) 40%),linear-gradient(160deg,#6fe3a2,#22b866 60%,#118a48);box-shadow:inset 0 2px 3px rgba(255,255,255,.6),inset 0 -4px 7px rgba(0,60,30,.35),0 8px 14px rgba(18,138,72,.35)}#hc-lcur .lic{background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.7),rgba(255,255,255,0) 40%),linear-gradient(160deg,#7fdcff,var(--lac) 60%,#0a7fbf);box-shadow:inset 0 2px 3px rgba(255,255,255,.6),inset 0 -4px 7px rgba(0,60,100,.35),0 8px 14px rgba(10,127,191,.35)}' +
'#hc-llivep .lt{font-size:19px;font-weight:700;color:var(--link);margin-bottom:14px}#hc-ldur{display:flex;gap:8px}#hc-ldur button{flex:1;border:0;border-radius:14px;padding:13px 4px;font-size:14px;font-weight:600;background:var(--lbg);color:var(--link);cursor:pointer;transition:all .2s;box-shadow:inset 3px 3px 7px rgba(120,134,175,.25),inset -3px -3px 7px rgba(255,255,255,.7)}body.hc-dark #hc-ldur button{box-shadow:none}#hc-ldur button.on{background:linear-gradient(160deg,#6fe3a2,#22b866);color:#fff;box-shadow:0 7px 14px rgba(18,138,72,.35),inset 0 -3px 6px rgba(0,60,30,.3),inset 0 3px 6px rgba(255,255,255,.4)}' +
'#hc-llivep .lnote{font-size:13px;color:var(--lmut);margin:14px 2px 6px;padding-right:70px;min-height:48px}#hc-locsheet .lcm{margin:10px 16px 0}#hc-llivep .lcm{margin:16px 0 0;padding-right:74px}#hc-locsheet .lcm input{width:100%;box-sizing:border-box;border:2px solid var(--lac);border-radius:999px;padding:14px 20px;font-size:16px;font-weight:500;background:var(--lcard);color:var(--link);outline:0;box-shadow:0 6px 14px rgba(28,167,232,.22),inset 0 -3px 6px rgba(120,134,175,.12)}#hc-locsheet .lcm input::placeholder{color:var(--lac);opacity:.85;font-weight:600}#hc-locsheet .lcm input:focus{box-shadow:0 0 0 4px rgba(28,167,232,.22),0 6px 14px rgba(28,167,232,.22)}body.hc-dark #hc-locsheet .lcm input{background:#2a3942}#hc-lsend{position:absolute;right:16px;bottom:18px;width:58px;height:58px;border-radius:50%;border:0;background:linear-gradient(160deg,#6fe3a2,#22b866 60%,#118a48);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 10px 18px rgba(18,138,72,.4),inset 0 -5px 8px rgba(0,60,30,.3),inset 0 4px 8px rgba(255,255,255,.45)}#hc-lsend:active{transform:scale(.93)}';
o.appendChild(st);
document.body.appendChild(o);
let pos = null, mins = 15;
const q = (id) => o.querySelector(id);
const showLive = (on) => { q('#hc-lmain').style.display = on ? 'none' : 'block'; q('#hc-llivep').style.display = on ? 'block' : 'none'; };
q('#hc-lx').onclick = () => { if (q('#hc-llivep').style.display === 'block') showLive(false); else o.remove(); };
q('#hc-llive').onclick = () => showLive(true);
q('#hc-ldur').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; mins = Number(b.dataset.d); q('#hc-ldur').querySelectorAll('button').forEach((x) => x.classList.toggle('on', x === b)); };
const gotPos = (p) => {
pos = p;
const la = p.coords.latitude, ln = p.coords.longitude;
const bb = [ln - 0.004, la - 0.0025, ln + 0.004, la + 0.0025].map((v) => v.toFixed(6)).join('%2C');
q('#hc-lmap').style.padding = '0';
q('#hc-lmap').innerHTML = '<iframe title="map" style="border:0;width:100%;height:100%" src="https://www.openstreetmap.org/export/embed.html?bbox=' + bb + '&layer=mapnik&marker=' + la.toFixed(6) + '%2C' + ln.toFixed(6) + '"></iframe>';
q('#hc-lacc').textContent = 'Accurate to ' + Math.round(p.coords.accuracy || 0) + ' meters';
q('#hc-lcur').classList.remove('dis');
};
const findMe = () => { q('#hc-lacc').textContent = 'Finding your location...'; navigator.geolocation.getCurrentPosition(gotPos, () => { q('#hc-lmap').style.padding = '20px'; q('#hc-lmap').textContent = 'Location not found. Allow location permission and try again.'; q('#hc-lacc').textContent = 'Location not available'; }, { enableHighAccuracy: true, timeout: 20000 }); };
q('#hc-lloc').onclick = findMe;
findMe();
const cms = [...o.querySelectorAll('.hc-lcm')];
cms.forEach((c) => { c.oninput = () => cms.forEach((x) => { if (x !== c) x.value = c.value; }); });
const sendComment = (cid, txt) => { if (txt) setTimeout(() => { queue({ id: crypto.randomUUID(), conversation_id: cid, body: txt }); }, 500); };
q('#hc-lcur').onclick = () => {
if (!pos) return;
const txt = cms[0].value.trim(), cid = openCid;
o.remove();
queue({ id: crypto.randomUUID(), conversation_id: cid, body: '📍 My location: https://maps.google.com/?q=' + pos.coords.latitude.toFixed(6) + ',' + pos.coords.longitude.toFixed(6) });
sendComment(cid, txt);
};
q('#hc-lsend').onclick = async () => { if (!pos) { toast('Location not found yet'); return; } const txt = cms[0].value.trim(), cid = openCid; o.remove(); await startLiveShare(mins); sendComment(cid, txt); };
}
async function startLiveShare(mins) {
if (!openCid) return;
if (!navigator.onLine) { toast('Internet needed for live location'); return; }
const cid = openCid, id = crypto.randomUUID();
const until = Date.now() + mins * 60000;
let native = false;
try {
if (window.AndroidApp && AndroidApp.startLive) {
native = AndroidApp.startLive(id, cid, until);
if (!native) { toast('Allow location permission, then send'); return; }
}
} catch (e) {}
const ins = await sb.from('messages').insert({ id, conversation_id: cid, sender_id: me.id, kind: 'live', body: JSON.stringify({ live: true, until }) });
if (ins.error) { toast('Live location not sent'); return; }
if (native) { toast('Live location started (even when app is closed)'); return; }
let last = 0;
const wid = navigator.geolocation.watchPosition((pos) => {
const now = Date.now();
if (now - last < 10000) return;
last = now;
const body = JSON.stringify({ live: true, until, lat: +pos.coords.latitude.toFixed(6), lng: +pos.coords.longitude.toFixed(6) });
sb.from('messages').update({ body }).eq('id', id).then(() => {});
}, () => toast('Check location permission'), { enableHighAccuracy: true });
liveWatch[id] = wid;
setTimeout(() => {
navigator.geolocation.clearWatch(wid);
delete liveWatch[id];
sb.from('messages').update({ body: JSON.stringify({ live: true, until: 0 }) }).eq('id', id).then(() => {});
}, mins * 60000);
toast('Live location started');
}
async function openMyNotes() {
const { data: sid, error } = await sb.rpc('get_or_create_self_chat');
if (error) return toast(error.message);
await loadConvs();
openChat(sid, { id: me.id, username: meProfile.username, display_name: 'My notes' });
}
function addViewRows() {
if (openCid) return;
const box = $('hc-convs');
if (hidView) { box.insertAdjacentHTML('afterbegin', '<div class="hc-hidhead"><button type="button" class="hc-hh-back" aria-label="Back">&#8592;</button><span>Hidden chats</span><button type="button" class="hc-hh-menu" aria-label="Menu"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg></button></div>');
box.querySelector('.hc-hh-back').onclick = () => { hidView = false; renderList(); };
box.querySelector('.hc-hh-menu').onclick = (e) => { e.stopPropagation(); hidMenu(e.currentTarget); };
return; }
const na = convs.filter((c) => isArch(c.id)).length;
box.insertAdjacentHTML('beforeend', `<div class="hc-conv hc-viewrow" data-v="arch"><div class="hc-cname">${archView ? HCI('back', 16) + ' Back to chats' : 'Archived chats (' + na + ')'}</div></div>`);
box.querySelectorAll('.hc-viewrow').forEach((el) => { el.onclick = () => { archView = !archView; renderList(); }; });
}
function hidMenu(anchor) {
const old = document.getElementById('hc-hidmenu'); if (old) { old.remove(); return; }
const has = !!flag('hc-hidpin');
const m = document.createElement('div'); m.id = 'hc-hidmenu';
m.style.cssText = 'position:fixed;top:56px;right:10px;background:#fff;color:#111;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.3);z-index:100040;overflow:hidden;min-width:190px;font-family:Poppins,system-ui,sans-serif';
const item = (l, fn) => { const b = document.createElement('div'); b.textContent = l; b.style.cssText = 'padding:14px 18px;font-size:15px;cursor:pointer;border-bottom:1px solid #eef1f4'; b.onclick = () => { m.remove(); fn(); }; m.appendChild(b); };
item(has ? 'Change PIN' : 'Set PIN', setHidPasskey);
if (has) item('Remove PIN', async () => { if (await askPin('Enter current passkey', 'hc-hidpin')) { setFlag('hc-hidpin', null); toast('PIN removed'); } });
document.body.appendChild(m);
setTimeout(() => { const cl = () => { m.remove(); document.removeEventListener('click', cl); }; document.addEventListener('click', cl); }, 0);
}
async function setHidPasskey() {
const before = flag('hc-hidpin');
if (before) { if (!(await askPin('Enter current passkey', 'hc-hidpin'))) return; if (flag('hc-hidpin') !== before) { toast('Passkey set'); return; } }
const v = await pinDialog('Set PIN', [{ ph: 'New 4-digit passkey', pin: 1 }, { ph: 'Confirm passkey', pin: 1 }], false, 'What is this? Hidden chats open directly when you tap "Hallo Chat". A passkey adds a lock, so nobody can open the hidden list without it. Forgot it? Tap "Forgot passkey?" on the unlock screen and enter your account password to reset it.');
if (!v) return;
setFlag('hc-hidpin', await sha(v)); toast('Passkey set');
}
async function openHidden() {
const nh = convs.filter((c) => isHid(c.id)).length;
if (!nh) { toast('No hidden chats'); return; }
if (flag('hc-hidpin') && !(await askPin('Hidden chats', 'hc-hidpin'))) return;
hidView = true; archView = false; renderList();
}
{ const tt = document.querySelector('#hc-app .hc-top strong'); if (tt) { tt.style.cursor = 'pointer'; tt.onclick = () => { if (hidView) { hidView = false; renderList(); } else openHidden(); }; } }
const selSet = new Set();
var FAVK = 'hc-favs'; var chipF = 'all';
function favSet() { try { return new Set(JSON.parse(localStorage.getItem(FAVK) || '[]')); } catch (e) { return new Set(); } }
function favSave(s) { try { localStorage.setItem(FAVK, JSON.stringify([...s])); } catch (e) {} }
function chipOk(c) { return chipF === 'unread' ? c.unread > 0 : chipF === 'fav' ? favSet().has(c.id) : true; }
function drawChips() { const bar = document.getElementById('hc-chips'); if (!bar) return; bar.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.f === chipF)); }
(function () {
  const cv = document.getElementById('hc-convs'); if (!cv || document.getElementById('hc-chips')) return;
  const st = document.createElement('style');
  st.textContent = '#hc #hc-chips{display:flex;gap:10px;padding:8px 14px 12px;overflow-x:auto}#hc #hc-chips button{flex:0 0 auto;padding:8px 16px;min-height:36px;border:0;border-radius:999px;background:#fff;color:#58647a;font:600 13px Poppins,system-ui,sans-serif;cursor:pointer;box-shadow:3px 3px 7px rgba(120,134,175,.35),-2px -2px 6px rgba(255,255,255,.9);height:auto;width:auto;transition:transform .15s ease}#hc #hc-chips button:active{transform:scale(.95)}#hc #hc-chips button.on{background:var(--hc-ac,#1ca7e8);color:#fff;box-shadow:inset 2px 2px 5px rgba(0,60,100,.35),inset -2px -2px 5px rgba(255,255,255,.25)}body.hc-dark #hc #hc-chips button{background:#2a3942;color:#8696a0;box-shadow:3px 3px 7px rgba(0,0,0,.45),-2px -2px 6px rgba(255,255,255,.04)}body.hc-dark #hc #hc-chips button.on{background:var(--hc-ac,#1ca7e8);color:#fff;box-shadow:inset 2px 2px 5px rgba(0,60,100,.4),inset -2px -2px 5px rgba(255,255,255,.2)}';
  document.head.appendChild(st);
  const bar = document.createElement('div'); bar.id = 'hc-chips';
  [['all', 'All'], ['unread', 'Unread'], ['fav', 'Favourites']].forEach((x) => { const b = document.createElement('button'); b.type = 'button'; b.dataset.f = x[0]; b.textContent = x[1]; b.onclick = () => { chipF = x[0]; drawChips(); renderList(); }; bar.appendChild(b); });
  cv.parentNode.insertBefore(bar, cv); drawChips();
})();
function renderList() {
renderListBase();
addViewRows();
if (convsMore && !openCid && !archView && !hidView) { $('hc-convs').insertAdjacentHTML('beforeend', '<button id="hc-more-btn" type="button" style="display:block;margin:12px auto;padding:8px 18px;border:0;border-radius:999px;background:#1ca7e8;color:#fff;font-weight:600;cursor:pointer">Show older chats</button>'); $('hc-more-btn').onclick = loadMoreConvs; }
}
function renderListBase() {
if (openCid) return;
if ($('hc-search') && $('hc-search').value.trim() && !archView && !hidView) { searchUsers(); return; }
$('hc-convs').innerHTML = convs.filter((c) => (c.other.id !== me.id || flag('hc-notes-show')) && !isBlocked(c.other.id) && !goneSet().has(c.id) && (archView ? isArch(c.id) : !isArch(c.id)) && (hidView ? isHid(c.id) : !isHid(c.id)) && (archView || hidView || chipOk(c))).map((c) => {
const name = c.other.display_name || c.other.username;
return `<div class="hc-conv${selSet.has(c.id) ? ' hc-sel' : ''}" data-cid="${c.id}" data-oid="${c.other.id || ''}">
<div class="hc-av">${(c.other.avatar_data || (/^data:image\//.test(c.other.group_icon || '') ? c.other.group_icon : '')) ? '<img src="' + esc((c.other.avatar_data || (/^data:image\//.test(c.other.group_icon || '') ? c.other.group_icon : ''))) + '" style="width:100%;height:100%;object-fit:cover" alt="">' : esc((name || '?')[0].toUpperCase())}</div>
<div style="min-width:0;flex:1">
<div class="hc-nrow"><div class="hc-cname"><span class="hc-selc${selSet.has(c.id) ? ' on' : ''}"></span>${esc(name)}</div>${moodOf(c.other) ? '<span class="hc-mood">' + moodHtml(moodOf(c.other)) + '</span>' : ''}</div>
<div class="hc-cprev">${pvI(esc(preview(c.last)))}</div>
</div>
<div class="hc-ctime">${c.last ? timeStr(c.last.created_at) : ''}${c.unread && c.id !== openCid ? '<span class="hc-badge">' + c.unread + '</span>' : ''}</div>
</div>`;
}).join('') || '<div class="hc-empty">' + (chipF === 'unread' ? 'No unread chats.' : chipF === 'fav' ? 'No favourite chats. Select a chat, tap the menu and choose Add to favourites.' : 'No chats yet. Type a username above to start a chat.') + '</div>';
}
let lpBlock = 0;
$('hc-convs').onclick = (e) => {
const el = e.target.closest('.hc-conv'); if (!el) return;
if (Date.now() < lpBlock) return;
if (selSet.size) { toggleSel(el.dataset.cid); return; }
const c = convs.find((x) => x.id === el.dataset.cid); if (c) openChat(c.id, c.other);
};
// ---------- Start a chat by username ----------
async function startWith(uid, p) {
const { data: cid, error } = await sb.rpc('get_or_create_dm', { other_user_id: uid });
if (error) return toast(error.message);
$('hc-search').value = '';
{ const g = goneSet(); if (g.delete(cid)) { try { localStorage.setItem('hc-gone', JSON.stringify([...g])); } catch (e) {} } }
await loadConvs();
openChat(cid, p);
}
// Prefix search: "d" -> sab usernames jo d se shuru hote hain
let sTimer;
$('hc-search').addEventListener('input', () => { clearTimeout(sTimer); sTimer = setTimeout(searchUsers, 250); });
async function searchUsers() {
const q = $('hc-search').value.trim().toLowerCase();
if (!q) { renderList(); return; }
const pat = q.replace(/[%_\\]/g, '\\$&') + '%';
const { data } = await sb.from('profiles').select('id,username,display_name').ilike('username', pat).neq('id', me.id).order('username').limit(20);
const box = $('hc-convs');
const seq = (window.__sSeq = (window.__sSeq || 0) + 1);
const hl = (s) => { const t = String(s || ''); const i = t.toLowerCase().indexOf(q); return i < 0 ? esc(t) : esc(t.slice(0, i)) + '<b>' + esc(t.slice(i, i + q.length)) + '</b>' + esc(t.slice(i + q.length)); };
const ini = (n) => esc((n || '?')[0]).toUpperCase();
const hd = (t) => '<div class="hc-shd">' + t + '</div>';
const nm = (c) => c.other.display_name || c.other.username || '';
const chats = convs.filter((c) => c.other && c.other.id !== me.id && !isBlocked(c.other.id) && !goneSet().has(c.id) && (nm(c).toLowerCase().includes(q) || String(c.other.username || '').toLowerCase().includes(q)));
const have = new Set(chats.map((c) => c.other.id));
const ppl = (data || []).filter((p) => !have.has(p.id));
let h = '';
if (chats.length) h += hd('Chats') + chats.map((c) => `<div class="hc-conv" data-cid="${esc(c.id)}"><div class="hc-av">${ini(nm(c))}</div><div><div class="hc-cname">${hl(nm(c))}</div><div class="hc-cprev">@${esc(c.other.username || '')}</div></div></div>`).join('');
if (ppl.length) h += hd('People') + ppl.map((p) => `<div class="hc-conv" data-uid="${p.id}" data-un="${esc(p.username)}"><div class="hc-av">${ini(p.display_name || p.username)}</div><div><div class="hc-cname">${esc(p.display_name || p.username)}</div><div class="hc-cprev">@${esc(p.username)}</div></div></div>`).join('');
box.innerHTML = h;
let mh = '';
try {
  const byId = {}; convs.forEach((c) => { byId[c.id] = c; });
  const all = await getAll('messages');
  const hits = (all || []).filter((m) => byId[m.conversation_id] && !m.deleted_at && m.kind !== 'nudge' && m.body && !isBlocked(byId[m.conversation_id].other.id) && !goneSet().has(m.conversation_id) && String(preview(m)).toLowerCase().includes(q)).sort((a, b) => String(b.created_at).localeCompare(String(a.created_at))).slice(0, 30);
  const fmt = (t) => { const d = new Date(t); return d.toDateString() === new Date().toDateString() ? d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) : d.toLocaleDateString([], { day: '2-digit', month: '2-digit', year: '2-digit' }); };
  mh = hits.map((m) => { const c = byId[m.conversation_id]; return `<div class="hc-conv hc-msr" data-cid="${esc(m.conversation_id)}" data-mid="${esc(m.id)}"><div class="hc-av">${ini(nm(c))}</div><div style="min-width:0;flex:1"><div class="hc-cname">${esc(nm(c))}</div><div class="hc-cprev">${m.sender_id === me.id ? 'You: ' : ''}${pvI(hl(preview(m)))}</div></div><div class="hc-cprev" style="flex:none">${esc(fmt(m.created_at))}</div></div>`; }).join('');
} catch (e) { console.error('hc-search', e && e.message); mh = ''; }
if (seq !== window.__sSeq) return;
if (mh) box.insertAdjacentHTML('beforeend', hd('Messages') + mh);
if (!h && !mh) box.innerHTML = '<div class="hc-empty">No results found</div>';
box.querySelectorAll('.hc-conv').forEach((el) => {
  el.onclick = () => {
    if (el.dataset.cid) {
      const c = convs.find((x) => x.id === el.dataset.cid); if (!c) return;
      const mid = el.dataset.mid; $('hc-search').value = ''; openChat(c.id, c.other);
      if (mid) setTimeout(() => { const b = document.querySelector('.hc-b[data-mid="' + mid + '"]'); if (b) { b.scrollIntoView({ block: 'center' }); b.style.transition = 'box-shadow .3s'; b.style.boxShadow = '0 0 0 3px #1ca7e8'; setTimeout(() => { b.style.boxShadow = ''; }, 1500); } }, 700);
      return;
    }
    startWith(el.dataset.uid, { id: el.dataset.uid, username: el.dataset.un, display_name: el.querySelector('.hc-cname').textContent });
  };
});
}
// ---------- Open chat ----------
async function openChat(cid, other) { if (window.__hcBusy) { toast('Loading chats…'); return; }
commitDel(); msgSel.clear(); refreshMsgSel();
if (isLocked(cid) && !unlockedSet.has(cid)) {
if (!(await askPin('Chat lock', 'hc-lock:' + cid))) return;
unlockedSet.add(cid);
}
openCid = cid;
openOther = other;
if (other.is_group) giLoad(cid).catch(() => {});
lastFull = ''; lastFullCid = null; focusPending = cid; if (window.__updDisap) setTimeout(window.__updDisap, 0); seenBefore = new Date(flag('hc-seen:' + cid) || 0).getTime();
loadSeen(other.id);
clearInterval(window.__seenPoll);
window.__seenPoll = setInterval(() => loadSeen(other.id), 30000);
$('hc-list').classList.add('hc-hide');
$('hc-tabs').classList.add('hc-hide');
$('hc-statusview').classList.add('hc-hide');
$('hc-chat').classList.remove('hc-hide');
$('hc-peer').textContent = other.display_name || other.username;
{ const av = $('hc-peer-av'); av.innerHTML = ''; av.textContent = (other.display_name || other.username || '?')[0].toUpperCase(); if (other.is_group && typeof other.group_icon === 'string' && /^data:image\//.test(other.group_icon)) { const gi = document.createElement('img'); gi.src = other.group_icon; gi.style.cssText = 'width:100%;height:100%;object-fit:cover;'; av.textContent = ''; av.appendChild(gi); }
sb.from('profiles').select('avatar_data').eq('id', other.id).maybeSingle().then(({ data }) => {
if (data && data.avatar_data && openOther && openOther.id === other.id) { const im = document.createElement('img'); im.src = data.avatar_data; im.style.cssText = 'width:100%;height:100%;object-fit:cover'; av.textContent = ''; av.appendChild(im); }
}); }
updatePeerSub();
if (other.is_group) loadGroupNames(cid);
await renderMessages(cid);
await syncMessages(cid);
if (navigator.onLine && meProfile.read_receipts !== false) await sb.rpc('mark_read', { p_cid: cid });
markSeen(cid);
focusPending = null;
clearInterval(window.__hcPoll);
window.__hcPoll = setInterval(() => { if (openCid === cid && navigator.onLine) syncMessages(cid); }, 4000);
}
async function markSeen(cid) {
try {
let mx = 0;
for (const m of await getByCid(cid)) if (m.sender_id !== me.id) mx = Math.max(mx, new Date(m.created_at).getTime());
if (mx) setFlag('hc-seen:' + cid, new Date(mx).toISOString());
const c = convs.find((x) => x.id === cid);
if (c) { c.unread = 0; await put('convs', c); }
} catch (e) {}
}
async function refreshLasts() {
try {
const hid = hiddenSet();
const ob = await getAll('outbox');
for (const c of convs) {
let best = null;
for (const m of await getByCid(c.id)) if (!hid.has(m.id) && (!best || m.created_at > best.created_at)) best = m;
for (const o of ob) if (o.conversation_id === c.id && (!best || o.created_at > best.created_at)) best = { ...o, image_path: o.blob && !o.body ? 'x' : o.image_path };
if (best) c.last = best;
}
convs.sort((a, b) => new Date(b.last ? b.last.created_at : 0) - new Date(a.last ? a.last.created_at : 0));
} catch (e) {}
}
$('hc-back').onclick = () => {
msgSel.clear(); refreshMsgSel();
const bcid = openCid; typingFor = null; { const tb = document.getElementById('hc-typing'); if (tb) tb.style.display = 'none'; }
if (bcid) { const c0 = convs.find((x) => x.id === bcid); if (c0) c0.unread = 0; markSeen(bcid).then(() => { if (!openCid) renderList(); }); }
openCid = null;
refreshLasts().then(() => { if (!openCid) renderList(); });
revealed.clear();
setSecure(false);
$('hc-chat').classList.add('hc-hide');
$('hc-tabs').classList.remove('hc-hide');
showChatsTab();
};
async function hcOlder(cid) { const lo = window.__hcLo && window.__hcLo[cid]; if (!lo || window.__hcLoadingOld || window.AndroidApp || !navigator.onLine) return; window.__hcLoadingOld = true; try { const box = $('hc-msgs'); const { data } = await sb.from('messages').select('*').eq('conversation_id', cid).lt('created_at', lo).gt('created_at', (HC_CLR()[cid] || { at: '1970-01-01' }).at).order('created_at', { ascending: false }).limit(50); const d = data || []; window.__hcLo[cid] = d.length >= 50 ? d[d.length - 1].created_at : null; if (!d.length) return; await putMany('messages', d); const h = box.scrollHeight, t = box.scrollTop; await renderMessages(cid); box.scrollTop = t + (box.scrollHeight - h); } catch (e) {} finally { window.__hcLoadingOld = false; } }
document.addEventListener('scroll', function (ev) { var b = ev.target; if (b && b.id === 'hc-msgs') { window.__hcWhy = [Math.round(b.scrollTop), String(typeof openCid === 'undefined' ? 'undef' : openCid).slice(0, 4), !!(window.__hcLo && window.__hcLo[openCid]), !!window.AndroidApp, !!window.__hcLoadingOld]; if (b.scrollTop < 120 && openCid) hcOlder(openCid); } }, true);
async function syncMessages(cid) { localStorage.setItem('hc-t:msgs', String(Date.now()));
if (!navigator.onLine) return;
await flushDeletes();
const lazy = !window.AndroidApp; let bq = sb.from('messages').select('*').eq('conversation_id', cid); const cl0 = HC_CLR()[cid]; if (cl0) bq = bq.gt('created_at', cl0.at); let { data } = lazy ? await bq.order('created_at', { ascending: false }).limit(50) : await bq.order('created_at', { ascending: false }).limit(100); if (lazy) { data = data || []; window.__hcLo = window.__hcLo || {}; window.__hcLo[cid] = data.length >= 50 ? data[data.length - 1].created_at : null; }
await putMany('messages', data || []);
if ((data || []).some((m) => m.sender_id !== me.id && !m.delivered_at)) await sb.rpc('mark_delivered', { p_cid: cid });
if (openCid === cid) { await loadRxn(cid); renderMessages(cid); }
}
// ---------- Render messages ----------
let srJump2 = false, lastFull = '', lastFullCid = null, focusPending = null, seenBefore = 0;
async function renderMessages(cid) {
applyWall(cid);
const msgs = (await getByCid(cid)).sort((a, b) => new Date(a.created_at) - new Date(b.created_at));
const pending = (await getAll('outbox')).filter((o) => o.conversation_id === cid).map((o) => ({ ...o, _pending: true, _failed: !!o.failed, _hasImg: !!o.blob && !o.file_name }));
const hid = hiddenSet(); pendHide.forEach((x) => hid.add(x)); const clr = HC_CLR()[cid];
const nowT = Date.now();
const all = [...msgs, ...pending].filter((m) => !hid.has(m.id) && !(clr && m.created_at <= clr.at) && !(m.expires_at && new Date(m.expires_at).getTime() < nowT));
const byId = Object.fromEntries(all.map((m) => [m.id, m]));
const q = searchQ.trim().toLowerCase();
const shown = all;
const pin = pinnedId(cid);
const pinned = pin && all.find((m) => m.id === pin);
let html = '', lastDay = '';
for (const m of shown) {
const day = new Date(m.created_at).toDateString();
if (day !== lastDay) { lastDay = day; html += '<div class="hc-day"><span>' + dayLabel(m.created_at) + '</span></div>'; }
if (m.kind === 'system') { let sb2 = String(m.body || ''); if (m.sender_id === me.id) { const mn = (meProfile && (meProfile.display_name || meProfile.username)) || ''; if (mn && sb2.startsWith(mn + ' turned')) sb2 = 'You' + sb2.slice(mn.length); } html += '<div class="hc-sys">' + HCI('clock', 14) + ' ' + esc(sb2) + '</div>'; continue; }
if (m.kind === 'live') { html += liveHtml(m); continue; }
if (m.kind === 'checklist') { html += checklistHtml(m); continue; }
if (m.kind === 'nudge') { if (m.sender_id !== me.id && flag('hc-nudge') === '0') continue; html += '<div class="hc-sys">👋 ' + (m.sender_id === me.id ? 'You sent a nudge' : 'Nudge received') + '</div>'; continue; }
html += bubble(m, byId);
}
updatePinBar(pinned || null);
const full = (html || '<div class="hc-empty">' + ('No messages yet') + '</div>');
if (full === lastFull && lastFullCid === cid) { if (q && window.__hcSearchHook) window.__hcSearchHook(shown); return; }
const box = $('hc-msgs');
const nearBottom = lastFullCid !== cid || (box.scrollHeight - box.scrollTop - box.clientHeight < 140);
lastFull = full; lastFullCid = cid;
const bt = box.getBoundingClientRect().top;
let anc = null, ancOff = 0;
for (const e of box.querySelectorAll('[data-mid]')) { const r = e.getBoundingClientRect(); if (r.bottom > bt + 8) { anc = e.dataset.mid; ancOff = r.top - bt; break; } }
const tpl = document.createElement("div");
tpl.innerHTML = full;
const oldRows = new Map();
for (const c of box.children) { if (!c._h) continue; const d = c.querySelector("[data-mid]"); oldRows.set(d ? d.dataset.mid : c.textContent.slice(0, 60), c); }
for (const c of [...tpl.children]) { const d = c.querySelector("[data-mid]"); const k = d ? d.dataset.mid : c.textContent.slice(0, 60); const o = oldRows.get(k); const h = c.outerHTML; if (o && o._h === h) tpl.replaceChild(o, c); else c._h = h; }
box.replaceChildren(...tpl.children);
if (!nearBottom && anc) {
const fixAnc = () => { const el = box.querySelector('[data-mid="' + anc + '"]'); if (el) box.scrollTop += el.getBoundingClientRect().top - box.getBoundingClientRect().top - ancOff; };
box._fixAnc = fixAnc;
fixAnc();
if (!box._ancL) { box._ancL = true; box.addEventListener('load', () => { if (box._ancUntil > Date.now() && box._fixAnc) box._fixAnc(); }, true); }
box._ancUntil = Date.now() + 4000;
} else box._ancUntil = 0;
renderReplyBar();
hydratePhotos();
hydrateFiles();
hydrateLinks();
if (q && window.__hcSearchHook) { srJump2 = window.__hcSearchHook(shown); if (srJump2) return; }
else if (window.__hcSearchHook && !q) window.__hcSearchHook(shown);
const pinTo = (fn) => { box._fixAnc = fn; box._ancUntil = Date.now() + 6000; if (!box._ancL) { box._ancL = true; box.addEventListener('load', () => { if (box._ancUntil > Date.now() && box._fixAnc) box._fixAnc(); }, true); } if (!box._ancU) { box._ancU = true; ['wheel', 'touchstart', 'pointerdown'].forEach((ev) => box.addEventListener(ev, () => { box._ancUntil = 0; }, { passive: true })); } fn(); };
if (focusPending === cid) {
const fu = window.__hcLastFocus ? null : shown.find((m) => m.sender_id !== me.id && m.id && new Date(m.created_at).getTime() > seenBefore); window.__hcLastFocus = false;
pinTo(() => { const el = fu && box.querySelector('[data-mid="' + fu.id + '"]'); if (el) box.scrollTop = Math.max(0, box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - 60); else box.scrollTop = box.scrollHeight; });
return;
}
if (nearBottom) pinTo(() => { box.scrollTop = box.scrollHeight; });
}
function hcOU(b) { window.__hcOU = window.__hcOU || new WeakMap(); let u = window.__hcOU.get(b); if (!u) { u = URL.createObjectURL(b); window.__hcOU.set(b, u); } return u; }
function hcPbar(id) { const f = (window.__hcP && window.__hcP[id]) || 0; return '<div data-pid="' + id + '" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:52px;height:52px;border-radius:50%;background:rgba(0,0,0,.55);z-index:2;pointer-events:none"><svg viewBox="0 0 44 44" width="52" height="52" style="transform:rotate(-90deg)"><circle cx="22" cy="22" r="18" fill="none" stroke="rgba(255,255,255,.3)" stroke-width="3"/><circle cx="22" cy="22" r="18" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-dasharray="113.1" stroke-dashoffset="' + (113.1 * (1 - f)) + '" style="transition:stroke-dashoffset .25s"/></svg></div>'; }
function albumHtml(m) {
let d = {}; try { d = JSON.parse(m.body || "{}") || {}; } catch (e) { d = {}; }
const pend = !!m._pending && Array.isArray(m.album);
const items = pend ? m.album.map((a) => (a.t === "i" ? "i" : a.t + "|" + (a.file_name || "file"))) : (Array.isArray(d.m) ? d.m : []);
const tiles = items.slice(0, 4).map((t, k) => {
const more = k === 3 && items.length > 4 ? '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.5);color:#fff;font-size:22px;font-weight:700">+' + (items.length - 4) + '</div>' : "";
const body = (pend && t === "i") ? '<img src="' + hcOU(m.album[k].blob) + '" alt="photo" style="width:100%;height:100%;object-fit:cover;display:block">' : t === "i" ? '<img class="hc-img" data-mid="' + m.id + '_' + k + '" data-path="' + esc(m.sender_id + "/" + m.id + "_" + k + ".jpg") + '" alt="photo" style="width:100%;height:100%;object-fit:cover;display:block">' : '<div style="height:100%;display:flex;align-items:center;justify-content:center;color:#fff;background:#333;font-size:12px;padding:6px;text-align:center">' + esc(t.split("|")[1] || "file") + '</div>';
return '<div style="position:relative;overflow:hidden;border-radius:6px;aspect-ratio:1;background:#ddd">' + body + more + '</div>';
}).join("");
return '<div class="hc-album" style="position:relative;display:grid;grid-template-columns:1fr 1fr;gap:3px;min-width:220px;max-width:320px">' + (pend ? hcPbar(m.id) : "") + tiles + '</div>' + (d.c ? '<div style="padding-top:4px">' + esc(d.c) + '</div>' : "");
}
function bubble(m, byId = {}) {
const mine = m.sender_id === me.id;
const hasImg = !!(m.image_path || m.image_expired || m._hasImg);
let inner = (openOther && openOther.is_group && !mine) ? sndHtml(m.sender_id) : '';
const q = m.reply_to && byId[m.reply_to];
if (q) inner += `<div class="hc-q" data-qid="${esc(m.reply_to)}" style="cursor:pointer">${esc(q.deleted_at ? 'This message was deleted' : (stParse(q.body) ? (stParse(q.body).text || 'Status') : (fxPlain(q.body) || 'Photo')))}</div>`;
if (m.deleted_at) inner += '<i>Message deleted</i>';
else {
if (hasImg && !m.view_once) inner += `<img class="hc-img" data-mid="${m.id}" data-path="${esc(m.image_path || '')}" alt="photo">`;
if (m.kind === "album" && !m.view_once) inner += albumHtml(m);
if (m.file_name && !m.view_once) inner += fileHtml(m);
if (m.view_once) inner += onceHtml(m);
else if (m.body && m.kind !== "album") { const sp = stParse(m.body); if (sp) { inner += stCardHtml(sp, mine); if (sp.text) inner += `<div>${linkify(sp.text)}</div>`; } else { const fx = fxParse(m.body); inner += fx ? fxHtml(fx, m.id, m.created_at) : `<div>${linkify(m.body)}</div>`; } }
if (!m.view_once && m.body && firstUrl(m.body)) inner += `<div class="hc-lp" data-url="${esc(firstUrl(m.body))}"></div>`;
}
const rs = rxn[m.id];
if (rs && rs.length) {
const counts = {};
rs.forEach((r) => { counts[r.emoji] = (counts[r.emoji] || 0) + 1; });
inner += `<div class="hc-rx">${Object.entries(counts).map(([e, n]) => (n > 1 ? e + n : e)).join(' ')}</div>`;
}
const gq = hcGq(m); const tick = !mine ? '' : gq ? gq : m.read_at ? ' <span class="hc-tk read">\u{2713}\u{2713}</span>' : m.delivered_at ? ' <span class="hc-tk">\u{2713}\u{2713}</span>' : ' <span class="hc-tk">\u{2713}</span>';
const edited = m.edited_at && !m.deleted_at ? ' \u{b7} edited' : '';
return `<div class="hc-msgrow ${mine ? 'me' : ''}"><div class="hc-b ${mine ? 'me' : ''}" data-mid="${m.id}">${inner}<div class="hc-t">${timeStr(m.created_at)}${edited}${m._failed ? '<button type="button" class="hc-retry" data-rid="' + m.id + '">Not sent · Tap to retry</button>' : m._pending ? ' \u{b7} pending' : tick}</div></div></div>`;
}
const CK = String.fromCharCode(10003);
const hcRc = {};
function hcGq(m) {
  const cid = m.conversation_id || openCid;
  const c = convs.find(x => x.id === cid);
  if (!c || !c.is_group) return '';
  if (!hcRc[cid]) hcRcLoad(cid);
  const s = hcRc[cid] && hcRc[cid][m.id];
  if (!s || s.t < 1) return ' <span class="hc-tk">' + CK + '</span>';
  if (s.r >= s.t) return ' <span class="hc-tk read">' + CK + CK + '</span>';
  if (s.d >= s.t) return ' <span class="hc-tk">' + CK + CK + '</span>';
  return ' <span class="hc-tk">' + CK + '</span>';
}
async function hcRcLoad(cid) {
  if (!hcRc[cid]) hcRc[cid] = {};
  const r = await sb.rpc('group_receipt_summary', { p_cid: cid });
  if (r.error || !r.data) return;
  const o = {};
  r.data.forEach(x => { o[x.message_id] = { t: x.total, d: x.delivered, r: x.read }; });
  hcRc[cid] = o;
  if (openCid !== cid) return;
  document.querySelectorAll('#hc-msgs .hc-b.me[data-mid]').forEach(b => {
    const s = o[b.dataset.mid], k = b.querySelector('.hc-tk');
    if (!s || !k || s.t < 1) return;
    k.textContent = s.d >= s.t ? '' + CK + CK + '' : '' + CK + '';
    k.classList.toggle('read', s.r >= s.t);
  });
}
setInterval(() => { if (!document.hidden && openCid && convs.some(c => c.id === openCid && c.is_group)) hcRcLoad(openCid); }, 8000);
// Photo: first time server se, phir hamesha local copy se.
function showPhoto(src, m) {
let o = document.getElementById('hc-photo');
if (!o) {
o = document.createElement('div');
o.id = 'hc-photo';
o.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#000;display:flex;align-items:center;justify-content:center;padding:62px 0 62px;box-sizing:border-box;';
o.onclick = () => history.back();
document.body.appendChild(o); o.__close = () => history.back();
}
o.innerHTML = '';
const im = document.createElement('img');
im.src = src;
im.style.cssText = 'max-width:100%;max-height:100%;object-fit:contain;transform-origin:center center;will-change:transform;-webkit-user-drag:none;';
im.draggable = false;
const bar = document.createElement('div');
bar.style.cssText = 'position:absolute;top:0;left:0;right:0;height:62px;padding:8px 12px;box-sizing:border-box;display:flex;align-items:center;gap:10px;background:#0b141a;z-index:1;';
const btn = (t, fn) => {
const b = document.createElement('button');
b.innerHTML = t;
b.style.cssText = 'width:44px;height:44px;border-radius:50%;border:none;background:transparent!important;box-shadow:none!important;color:#fff;font-size:20px;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;';
b.onclick = (e) => { e.stopPropagation(); fn(); };
return b;
};
const menu = document.createElement('div');
menu.style.cssText = 'display:none;position:absolute;top:64px;right:12px;min-width:220px;background:#fff;color:#111;border-radius:12px;padding:6px 0;box-shadow:0 4px 16px rgba(0,0,0,.35);';
menu.onclick = (e) => e.stopPropagation();
const item = (t, fn) => {
const b = document.createElement('button');
b.textContent = t;
b.style.cssText = 'display:block;width:100%;text-align:left;background:none;border:0;padding:12px 16px;font-size:15px;color:#111;';
b.onclick = (e) => { e.stopPropagation(); menu.style.display = 'none'; fn(); };
return b;
};
const mid = m ? m.id : null;
const items = [];
if (m) {
items.push(item('Show in chat', () => {
o.remove();
const el = document.querySelector('#hc-msgs [data-mid="' + mid + '"]');
if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); else toast('Message not found in chat');
}));
items.push(item(isStarred(mid) ? 'Unstar' : 'Star', () => toggleStar(mid)));
items.push(item(pinnedId(openCid) === mid ? 'Unpin' : 'Pin', () => togglePin(mid)));
if (m.sender_id === me.id) {
items.push(item('Message info', () => showInfo(m)));
items.push(item('Delete for everyone', () => { o.remove(); deleteMsg(mid); }));
}
items.push(item('Delete for me', () => {
o.remove();
const set = hiddenSet();
set.add(mid);
try { localStorage.setItem('hc-hidden', JSON.stringify([...set])); } catch (e) {}
if (openCid) renderMessages(openCid);
}));
}
menu.append(...items);
const share = async () => {
try {
const blob = await (await fetch(src)).blob();
const file = new File([blob], 'photo.jpg', { type: blob.type || 'image/jpeg' });
if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
toast('Share is not supported here');
} catch (e) { toast('Share failed'); }
};
const ttlEl = () => { const c = convs.find((x) => x.id === openCid); const d = document.createElement('div'); d.style.cssText = 'flex:1;min-width:0;display:flex;flex-direction:column;color:#fff;line-height:1.2;'; const nm = document.createElement('b'); nm.textContent = c && c.other ? (c.other.display_name || c.other.username || '') : ''; nm.style.cssText = 'font-size:16px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'; const tm = document.createElement('small'); tm.textContent = m && m.created_at ? timeStr(m.created_at) : ''; tm.style.cssText = 'font-size:12px;opacity:.85;'; d.append(nm, tm); return d; };
bar.append(btn('<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>', () => history.back()), ttlEl(),
btn('<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>', async () => { try { const b = await (await fetch(src)).blob(); saveBlob(b, 'photo-' + Date.now() + '.jpg'); } catch (e) { toast('Download failed'); } }),
btn('<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l7 7-7 7"/><path d="M21 12H9a6 6 0 0 0-6 6v1"/></svg>', () => pickForward(m)),
btn('<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="1.6" fill="#fff"/><circle cx="12" cy="12" r="1.6" fill="#fff"/><circle cx="12" cy="19" r="1.6" fill="#fff"/></svg>', () => { menu.style.display = menu.style.display === 'none' ? 'block' : 'none'; })
);
o.style.touchAction = 'none';
let vz = 1, vtx = 0, vty = 0, vd0 = 0, vz0 = 1, vm0 = null, vx0 = 0, vy0 = 0, vmoved = false, vtap = 0;
const vpts = new Map();
const vap = () => { im.style.transform = 'translate(' + vtx + 'px,' + vty + 'px) scale(' + vz + ')'; };
const vdist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
o.onclick = null;
o.onpointerdown = (e) => {
if (e.target.closest('button')) return;
vpts.set(e.pointerId, { x: e.clientX, y: e.clientY });
try { o.setPointerCapture(e.pointerId); } catch (err) {}
vmoved = false;
if (vpts.size === 2) { const ar = [...vpts.values()]; vd0 = vdist(ar[0], ar[1]); vz0 = vz; vm0 = { x: (ar[0].x + ar[1].x) / 2, y: (ar[0].y + ar[1].y) / 2 }; vx0 = vtx; vy0 = vty; }
else if (vpts.size === 1) { vm0 = { x: e.clientX, y: e.clientY }; vx0 = vtx; vy0 = vty; }
};
o.onpointermove = (e) => {
if (!vpts.has(e.pointerId)) return;
vpts.set(e.pointerId, { x: e.clientX, y: e.clientY });
if (vpts.size === 2 && vd0) { const ar = [...vpts.values()]; vz = Math.max(1, Math.min(8, vz0 * (vdist(ar[0], ar[1]) / vd0))); const mx = (ar[0].x + ar[1].x) / 2, my = (ar[0].y + ar[1].y) / 2; vtx = vx0 + (mx - vm0.x); vty = vy0 + (my - vm0.y); vmoved = true; vap(); }
else if (vpts.size === 1 && vz > 1 && vm0) { vtx = vx0 + (e.clientX - vm0.x); vty = vy0 + (e.clientY - vm0.y); if (Math.abs(e.clientX - vm0.x) + Math.abs(e.clientY - vm0.y) > 6) vmoved = true; vap(); }
};
const vup = (e) => {
vpts.delete(e.pointerId);
if (vpts.size < 2) vd0 = 0;
if (vpts.size === 0 && !vmoved && !e.target.closest('button')) {
const now = Date.now();
if (now - vtap < 300) { vz = vz > 1 ? 1 : 2.5; vtx = 0; vty = 0; vap(); vtap = 0; }
else { vtap = now; setTimeout(() => { if (vtap === now) { if (menu.style.display === 'block') menu.style.display = 'none'; else o.remove(); } }, 300); }
}
};
o.onpointerup = vup;
o.onpointercancel = vup;
const cb = document.createElement('div');
cb.style.cssText = 'position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:4px;padding:8px 10px;box-sizing:border-box;background:#0b141a!important;border-radius:0!important;box-shadow:none!important;z-index:2;';
const ci = document.createElement('input');
ci.placeholder = 'Reply...';
ci.style.cssText = 'flex:1;min-width:0;height:42px;border-radius:21px;border:0;padding:0 16px;font-size:15px;background:#1f2c34;color:#fff;outline:none;';
const cs = document.createElement('button');
cs.innerHTML = HCI('send', 22);
cs.setAttribute('aria-label', 'Send');
cs.style.cssText = 'width:46px;height:46px;border-radius:50%;border:0;background:#38bdf8!important;color:#fff!important;box-shadow:none!important;margin:0!important;font-size:20px;cursor:pointer;flex:0 0 auto;padding:0;';
cs.onclick = async (e) => { e.stopPropagation(); cs.disabled = true; try { const tx = ci.value.trim(); if (!tx || !openCid) { cs.disabled = false; return; } await queue({ id: crypto.randomUUID(), conversation_id: openCid, body: tx, reply_to: mid || null }); toast('Reply sent'); o.remove(); } catch (err) { toast('Send failed'); cs.disabled = false; } };
cb.onpointerdown = cb.onpointerup = (e) => e.stopPropagation();
const rx = (e) => { const b = document.createElement('button'); b.textContent = e; b.style.cssText = 'width:40px;height:40px;border:0;background:transparent!important;box-shadow:none!important;border-radius:50%!important;margin:0!important;font-size:24px;cursor:pointer;padding:0;flex:0 0 auto'; b.onclick = (ev) => { ev.stopPropagation(); ci.setRangeText(e, ci.selectionStart == null ? ci.value.length : ci.selectionStart, ci.selectionEnd == null ? ci.value.length : ci.selectionEnd, 'end'); ci.dispatchEvent(new Event('input')); ci.focus(); }; return b; }; cs.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>'; cs.style.cssText += ';display:none;align-items:center!important;justify-content:center!important;padding:0!important;line-height:0!important'; ci.oninput = () => { cs.style.display = ci.value.trim() ? 'flex' : 'none'; }; cb.append(ci, rx('\u2764\uFE0F'), rx('\uD83D\uDE4F'), rx('\uD83D\uDE0A'), cs);
o.append(im, bar, menu, cb);
}
function fileHtml(m) {
const size = m.file_size ? (m.file_size / 1048576).toFixed(1) + ' MB' : '';
if ((m.file_type || '').startsWith('audio/')) {
return '<div class="hc-ap"><button type="button" class="hc-ap-b" aria-label="Play audio"><svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M8 5v14l11-7z"/></svg></button><div class="hc-ap-bar"><i></i></div><span class="hc-ap-t">0:00</span><button type="button" class="hc-ap-s">1x</button><audio class="hc-aud" data-mid="' + m.id + '" data-path="' + esc(m.file_path || '') + '" preload="metadata" style="display:none"></audio></div>';
}
if ((m.file_type || '').startsWith('video/')) {
return '<div class="hc-vcard" data-mid="' + m.id + '" data-path="' + esc(m.file_path || '') + '" data-size="' + (Number(m.file_size) || 0) + '" data-mine="' + ((typeof me !== 'undefined' && me && m.sender_id === me.id) ? '1' : '0') + '" data-ts="' + esc(m.created_at || '') + '" data-name="' + esc(m.file_name || 'video.mp4') + '" style="position:relative;width:260px;max-width:100%;height:180px;border-radius:8px;overflow:hidden;background:#0b141a;cursor:pointer"><video class="hc-vth" muted playsinline preload="metadata" style="width:100%;height:100%;object-fit:cover;display:block;pointer-events:none"></video><button type="button" class="hc-vbtn" aria-label="Download" style="position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:56px;height:56px;border-radius:50%;border:0;background:rgba(0,0,0,.55);color:#fff;font-size:22px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M6 12l6 6 6-6"/></svg></button><span class="hc-vbadge" style="position:absolute;right:8px;bottom:8px;background:rgba(0,0,0,.55);color:#fff;font:600 11px system-ui,sans-serif;padding:3px 8px;border-radius:10px">' + size + '</span></div>';
}
return `<div class="hc-doc" data-mid="${m.id}" data-path="${esc(m.file_path || '')}" data-name="${esc(m.file_name)}" style="display:flex;gap:8px;align-items:center;background:#f0f6fb;border-radius:10px;padding:8px 10px;cursor:pointer;margin-bottom:4px"><span style="font-weight:700;color:#0b5c8a">DOC</span><span style="flex:1;word-break:break-all">${esc(m.file_name)}<br><small style="color:#777">${size}</small></span></div>`;
}
async function getFileBlob(mid, path) {
let blob = await getOne('blobs', mid);
if (!blob && path && navigator.onLine) {
const { data } = await sb.storage.from('chat-files').createSignedUrl(path, 3600);
if (data?.signedUrl) { try { blob = await (await fetch(data.signedUrl)).blob(); await put('blobs', blob, mid); } catch (e) {} }
}
return blob;
}
function openVideoViewer(blob, meta) {
meta = meta || {};
const url = URL.createObjectURL(blob);
const fname = meta.name || 'video.mp4';
let title = 'You';
if (!meta.mine) { try { title = $('hc-peer').textContent || 'Video'; } catch (e) { title = 'Video'; } }
let sub = '';
const dt = new Date(meta.ts || '');
if (!isNaN(dt)) {
const d0 = new Date(); d0.setHours(0, 0, 0, 0);
const diff = Math.round((d0 - new Date(dt.getFullYear(), dt.getMonth(), dt.getDate())) / 86400000);
const day = diff === 0 ? 'Today' : diff === 1 ? 'Yesterday' : dt.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
sub = day + ', ' + dt.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true }).toLowerCase();
}
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;z-index:99999;background:#000;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif;color:#fff';
const mk = (css, txt, lbl) => { const el = document.createElement('button'); el.type = 'button'; el.style.cssText = css; if (HCI_P[txt]) el.innerHTML = HCI(txt, 22); else el.textContent = txt; if (lbl) el.setAttribute('aria-label', lbl); return el; };
const IB = 'width:44px;height:44px;border:0;background:transparent;color:#fff;font-size:22px;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center';
const top = document.createElement('div');
top.style.cssText = 'display:flex;align-items:center;gap:6px;padding:10px 8px;background:#0b141a;flex:0 0 auto';
const back = mk(IB, 'back', 'Back');
const tb = document.createElement('div'); tb.style.cssText = 'flex:1;min-width:0';
const t1 = document.createElement('div'); t1.style.cssText = 'font-size:17px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'; t1.textContent = title;
const t2 = document.createElement('div'); t2.style.cssText = 'font-size:13px;opacity:.8'; t2.textContent = sub;
tb.append(t1, t2);
const dl = mk(IB, 'down', 'Download');
const fw = mk(IB, 'fwd', 'Forward');
const more = mk(IB, 'more', 'More');
back.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'; dl.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'; fw.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 5l7 7-7 7"/><path d="M21 12H9a6 6 0 0 0-6 6v1"/></svg>'; more.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="5" r="1.6" fill="#fff"/><circle cx="12" cy="12" r="1.6" fill="#fff"/><circle cx="12" cy="19" r="1.6" fill="#fff"/></svg>'; top.append(back, tb, dl, fw, more);
const stage = document.createElement('div'); stage.style.cssText = 'position:relative;flex:1;min-height:0;background:#000';
const vd = document.createElement('video');
vd.src = url; vd.autoplay = true; vd.playsInline = true; vd.controls = false;
vd.setAttribute('disablePictureInPicture', '');
vd.style.cssText = 'width:100%;height:100%;object-fit:contain;background:#000;display:block';
vd.addEventListener('contextmenu', (e) => e.preventDefault());
const center = mk('position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:92px;height:92px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;font-size:38px;cursor:pointer;display:none;align-items:center;justify-content:center;padding:0;z-index:2', 'play', 'Play');
const fmt = (s) => { if (!isFinite(s) || s < 0) s = 0; const m = Math.floor(s / 60), r = Math.floor(s % 60); return (m < 10 ? '0' : '') + m + ':' + (r < 10 ? '0' : '') + r; };
const bar = document.createElement('div');
bar.style.cssText = 'position:absolute;left:0;right:0;bottom:0;display:flex;align-items:center;gap:10px;padding:16px 16px 18px;background:linear-gradient(to top,rgba(0,0,0,.7),rgba(0,0,0,0));font:600 15px system-ui,sans-serif;z-index:2';
const cur = document.createElement('span'); cur.textContent = '00:00';
const track = document.createElement('div'); track.style.cssText = 'flex:1;height:28px;display:flex;align-items:center;cursor:pointer;touch-action:none';
const line = document.createElement('div'); line.style.cssText = 'width:100%;height:3px;background:rgba(255,255,255,.4);border-radius:3px;position:relative';
const fill = document.createElement('div'); fill.style.cssText = 'position:absolute;left:0;top:0;bottom:0;width:0;background:#38bdf8;border-radius:3px';
const dot = document.createElement('div'); dot.style.cssText = 'position:absolute;top:50%;left:0;width:16px;height:16px;margin:-8px 0 0 -8px;border-radius:50%;background:#38bdf8';
line.append(fill, dot); track.appendChild(line);
const dur = document.createElement('span'); dur.textContent = '00:00';
const speed = mk('border:0;background:transparent;color:#fff;font:600 15px system-ui,sans-serif;cursor:pointer;padding:4px 6px', '1.0x', 'Speed');
bar.append(cur, track, dur, speed);
stage.append(vd, center, bar);
const menu = document.createElement('div');
menu.style.cssText = 'position:absolute;top:56px;right:10px;background:#233138;border-radius:10px;padding:6px 0;min-width:170px;display:none;z-index:5;box-shadow:0 6px 20px rgba(0,0,0,.5)';
const mi = (txt, fn) => { const it = mk('display:block;width:100%;text-align:left;border:0;background:transparent;color:#fff;font-size:15px;padding:12px 16px;cursor:pointer', txt); it.onclick = () => { menu.style.display = 'none'; fn(); }; return it; };
const RATES = [1, 1.5, 2]; let ri = 0, drag = false;
const toggle = () => { if (vd.paused) vd.play().catch(() => {}); else vd.pause(); };
const setRate = () => { ri = (ri + 1) % RATES.length; vd.playbackRate = RATES[ri]; speed.textContent = RATES[ri].toFixed(1) + 'x'; };
const save = () => { try { saveBlob(blob, fname); toast('Saved'); } catch (e) { toast('Save failed'); } };
const share = async () => {
try {
const file = new File([blob], fname, { type: blob.type || 'video/mp4' });
if (navigator.canShare && navigator.canShare({ files: [file] })) { await navigator.share({ files: [file] }); return; }
} catch (e) { if (e && e.name === 'AbortError') return; }
toast('Share not supported here, saved instead'); save();
};
menu.append(mi('Save to device', save), mi('Share', share), mi('Playback speed', setRate));
const rrow = document.createElement('div');
rrow.style.cssText = 'display:flex;align-items:center;gap:6px;padding:8px 10px;background:#0b141a;flex:0 0 auto';
const rin = document.createElement('input'); rin.type = 'text'; rin.placeholder = 'Reply'; rin.maxLength = 1000; rin.autocomplete = 'off';
rin.style.cssText = 'flex:1;min-width:0;border:0;outline:0;background:#1f2c34;color:#fff;font-size:16px;padding:12px 16px;border-radius:24px';
const EB = 'width:40px;height:40px;border:0;background:transparent;font-size:24px;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center';
const react = (emo) => { rin.setRangeText(emo, rin.selectionStart == null ? rin.value.length : rin.selectionStart, rin.selectionEnd == null ? rin.value.length : rin.selectionEnd, 'end'); rin.dispatchEvent(new Event('input')); rin.focus(); };
const hb = mk(EB, '\u2764\uFE0F', 'Like'); hb.onclick = () => react('\u2764\uFE0F');
const pb = mk(EB, '\uD83D\uDE4F', 'Thanks'); pb.onclick = () => react('\uD83D\uDE4F');
const eb = mk(EB, '\uD83D\uDE0A', 'More reactions');
const pick = document.createElement('div');
pick.style.cssText = 'position:absolute;right:10px;bottom:70px;background:#233138;border-radius:24px;padding:6px 10px;display:none;gap:4px;z-index:5';
['\uD83D\uDC4D', '\uD83D\uDE02', '\uD83D\uDE2E', '\uD83D\uDE22', '\uD83D\uDD25', '\uD83C\uDF89'].forEach((em) => { const b = mk(EB, em, 'React ' + em); b.onclick = () => { pick.style.display = 'none'; react(em); }; pick.appendChild(b); });
eb.onclick = (ev) => { ev.stopPropagation(); pick.style.display = pick.style.display === 'none' ? 'flex' : 'none'; };
const snd = mk('width:44px;height:44px;border-radius:50%;border:0;background:#1ca7e8;color:#fff;font-size:18px;cursor:pointer;display:none;align-items:center;justify-content:center;padding:0', 'send', 'Send');
const doSend = async () => { const t = rin.value.trim(); if (!t || !openCid) return; snd.disabled = true; try { await queue({ id: crypto.randomUUID(), conversation_id: openCid, body: t, reply_to: meta.mid || null }); toast('Reply sent'); close(); } catch (e) { toast('Send failed'); snd.disabled = false; } };
snd.onclick = doSend;
rin.onkeydown = (e) => { if (e.key === 'Enter') { e.preventDefault(); doSend(); } };
rin.oninput = () => { const has = !!rin.value.trim(); snd.style.display = has ? 'flex' : 'none'; hb.style.display = pb.style.display = eb.style.display = has ? 'none' : 'flex'; };
rrow.append(rin, hb, pb, eb, snd);
o.append(top, stage, rrow, menu, pick);
const seek = (e) => { const r = line.getBoundingClientRect(); if (vd.duration) vd.currentTime = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)) * vd.duration; };
track.onpointerdown = (e) => { drag = true; try { track.setPointerCapture(e.pointerId); } catch (er) {} seek(e); };
track.onpointermove = (e) => { if (drag) seek(e); };
track.onpointerup = track.onpointercancel = () => { drag = false; };
vd.onclick = () => { menu.style.display = 'none'; toggle(); }; center.onclick = toggle;
speed.onclick = setRate; dl.onclick = save; fw.onclick = () => { if (meta.mid) getOne('messages', meta.mid).then((mm) => { if (mm) pickForward(mm); else share(); }); else share(); };
more.onclick = (e) => { e.stopPropagation(); menu.style.display = menu.style.display === 'none' ? 'block' : 'none'; };
vd.onplay = () => { center.style.display = 'none'; };
vd.onpause = () => { center.innerHTML = HCI('play', 34); center.style.display = 'flex'; };
vd.onended = () => { center.textContent = '\u21BB'; center.style.display = 'flex'; };
vd.onloadedmetadata = () => { dur.textContent = fmt(vd.duration); };
vd.ontimeupdate = () => { const p = vd.duration ? vd.currentTime / vd.duration * 100 : 0; fill.style.width = p + '%'; dot.style.left = p + '%'; cur.textContent = fmt(vd.currentTime); };
const onKey = (e) => { if (e.target && e.target.tagName === 'INPUT') { if (e.key === 'Escape') close(); return; } if (e.key === 'Escape') close(); else if (e.key === ' ') { e.preventDefault(); toggle(); } };
const close = () => { try { vd.pause(); } catch (e) {} URL.revokeObjectURL(url); o.remove(); document.removeEventListener('keydown', onKey); };
back.onclick = close; o.__close = close;
document.addEventListener('keydown', onKey);
document.body.appendChild(o);
}
function setupVideoCard(c) {
c.dataset.hv = '1';
const mid = c.dataset.mid, path = c.dataset.path, total = Number(c.dataset.size) || 0;
const th = c.querySelector('.hc-vth'), btn = c.querySelector('.hc-vbtn'), badge = c.querySelector('.hc-vbadge');
let blob = null, busy = false;
const setReady = (b) => {
blob = b;
th.src = URL.createObjectURL(b) + '#t=0.1';
btn.textContent = '\u25B6'; btn.style.fontSize = '22px'; btn.setAttribute('aria-label', 'Play');
badge.style.display = 'none';
};
(async () => {
let b = null;
try { b = await getOne('blobs', mid); } catch (e) {}
if (b) { setReady(b); return; }
if (!path) { c.outerHTML = '<div class="hc-gone" style="font-size:13px;opacity:.7">Removed from file server</div>'; return; }
if (navigator.onLine) {
try {
const { data } = await sb.storage.from('chat-files').createSignedUrl(path, 3600);
if (data && data.signedUrl) th.src = data.signedUrl + '#t=0.1';
} catch (e) {}
}
})();
c.onclick = async () => {
if (blob) { openVideoViewer(blob, { mine: c.dataset.mine === '1', ts: c.dataset.ts, name: c.dataset.name, mid: c.dataset.mid }); return; }
if (busy) return;
busy = true;
btn.textContent = '0%'; btn.style.fontSize = '13px';
try {
const { data } = await sb.storage.from('chat-files').createSignedUrl(path, 3600);
if (!data || !data.signedUrl) throw new Error('url');
const r = await fetch(data.signedUrl);
if (!r.ok || !r.body) throw new Error('http');
const len = Number(r.headers.get('content-length')) || total;
const rd = r.body.getReader();
const parts = []; let got = 0;
for (;;) {
const { done, value } = await rd.read();
if (done) break;
parts.push(value); got += value.length;
btn.textContent = (len ? Math.min(99, Math.round(got / len * 100)) : 0) + '%';
badge.textContent = (got / 1048576).toFixed(1) + (len ? ' / ' + (len / 1048576).toFixed(1) : '') + ' MB';
}
const nb = new Blob(parts, { type: r.headers.get('content-type') || 'video/mp4' });
try { await put('blobs', nb, mid); } catch (e) {}
setReady(nb);
} catch (e) {
toast('Download failed');
btn.textContent = '\u2193'; btn.style.fontSize = '22px';
}
busy = false;
};
}
if (!window.__hcqInit) {
window.__hcqInit = true;
document.addEventListener('click', (e) => {
const qd = e.target && e.target.closest ? e.target.closest('#hc-msgs .hc-q[data-qid]') : null;
if (!qd) return;
const id = qd.dataset.qid;
const el = [...document.querySelectorAll('#hc-msgs .hc-b[data-mid]')].find((x) => x.dataset.mid === id);
if (!el) { toast('Original message not found'); return; }
const row = el.closest('.hc-msgrow') || el;
row.scrollIntoView({ behavior: 'smooth', block: 'center' });
try { row.animate([{ background: 'rgba(56,189,248,.38)', backdropFilter: 'blur(6px) saturate(170%)', webkitBackdropFilter: 'blur(6px) saturate(170%)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.55)' }, { background: 'rgba(56,189,248,.38)', backdropFilter: 'blur(6px) saturate(170%)', webkitBackdropFilter: 'blur(6px) saturate(170%)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,.55)', offset: 0.65 }, { background: 'rgba(56,189,248,0)', backdropFilter: 'blur(0px) saturate(100%)', webkitBackdropFilter: 'blur(0px) saturate(100%)', boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0)' }], { duration: 2200 }); } catch (er) {}
});
}
function apFmt(s) { if (!isFinite(s)) return '0:00'; s = Math.floor(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function apInit(a) {
  if (a.dataset.ap) return; a.dataset.ap = '1';
  const w = a.closest('.hc-ap'); if (!w) return;
  const bar = w.querySelector('.hc-ap-bar i'), tm = w.querySelector('.hc-ap-t'), pb = w.querySelector('.hc-ap-b');
  const dur = () => (isFinite(a.duration) ? a.duration : 0);
  a.addEventListener('loadedmetadata', () => {
    if (a.duration === Infinity) { a.currentTime = 1e7; const f = () => { a.removeEventListener('timeupdate', f); a.currentTime = 0; tm.textContent = apFmt(a.duration); }; a.addEventListener('timeupdate', f); }
    else tm.textContent = apFmt(a.duration);
  });
  a.addEventListener('timeupdate', () => { if (dur()) bar.style.width = (a.currentTime / dur() * 100) + '%'; if (!a.paused) tm.textContent = apFmt(a.currentTime); });
  a.addEventListener('play', () => { pb.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>'; document.querySelectorAll('.hc-ap audio').forEach((x) => { if (x !== a) x.pause(); }); });
  a.addEventListener('pause', () => { pb.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M8 5v14l11-7z"/></svg>'; });
  a.addEventListener('ended', () => { pb.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="#fff"><path d="M8 5v14l11-7z"/></svg>'; bar.style.width = '0'; a.currentTime = 0; tm.textContent = apFmt(dur()); });
  if (!window.__apOn) {
    window.__apOn = 1;
    document.addEventListener('click', (e) => {
      const t = e.target.closest ? e.target.closest('.hc-ap-b,.hc-ap-s,.hc-ap-bar') : null; if (!t) return;
      const au = t.closest('.hc-ap').querySelector('audio'); if (!au || !au.src) return;
      if (t.classList.contains('hc-ap-b')) { if (au.paused) au.play().catch(() => {}); else au.pause(); }
      else if (t.classList.contains('hc-ap-s')) { const r = au.playbackRate >= 2 ? 1 : au.playbackRate >= 1.5 ? 2 : 1.5; au.playbackRate = r; t.textContent = r + 'x'; }
      else { const b = t.getBoundingClientRect(); if (isFinite(au.duration)) au.currentTime = Math.max(0, Math.min(1, (e.clientX - b.left) / b.width)) * au.duration; }
    });
  }
}
async function hydrateFiles() {
for (const c of document.querySelectorAll('#hc-msgs .hc-vcard:not([data-hv])')) setupVideoCard(c);
for (const v of document.querySelectorAll('#hc-msgs video.hc-vid, #hc-msgs audio.hc-aud')) {
if (v.tagName === 'AUDIO') apInit(v);
const blob = await getFileBlob(v.dataset.mid, v.dataset.path);
if (blob) v.src = URL.createObjectURL(blob);
else if (!v.dataset.path) (v.closest('.hc-ap') || v).outerHTML = '<div class="hc-gone" style="font-size:13px;opacity:.7">Removed from file server</div>';
}
for (const d of document.querySelectorAll('#hc-msgs .hc-doc')) {
d.onclick = async () => {
const blob = await getFileBlob(d.dataset.mid, d.dataset.path);
if (!blob) { toast(d.dataset.path ? 'File is not available yet' : 'Removed from file server'); return; }
saveBlob(blob, d.dataset.name);
};
}
}
async function hydratePhotos() {
await Promise.all([...document.querySelectorAll('#hc-msgs img.hc-img')].map(async (img) => {
const mid = img.dataset.mid, path = img.dataset.path;
const memU = (window.__hcImgMem = window.__hcImgMem || new Map()); const cu = memU.get(mid); if (cu) { img.src = cu; img.onclick = async () => showPhoto(img.src, await getOne('messages', mid)); return; }
const nm = mid + '.jpg'; if (window.AndroidApp && AndroidApp.hasMedia && AndroidApp.hasMedia(nm)) { img.src = 'https://hallo-media.local/' + nm; memU.set(mid, img.src); img.onclick = async () => showPhoto(img.src, await getOne('messages', mid)); return; }
let blob = await getOne('blobs', mid);
if (!blob && path && navigator.onLine) {
window.__phInfl = window.__phInfl || new Map();
let pr = window.__phInfl.get(mid);
if (!pr) { pr = (async () => { try { const { data } = await sb.storage.from('chat-images').createSignedUrl(path, 3600); if (data?.signedUrl) { try { window.AndroidApp && AndroidApp.cacheMedia(data.signedUrl, mid + '.jpg'); } catch (e) {} const b = await (await fetch(data.signedUrl)).blob(); await put('blobs', b, mid); return b; } } catch (e) {} return null; })().finally(() => window.__phInfl.delete(mid)); window.__phInfl.set(mid, pr); }
blob = await pr;
}
if (blob && path && navigator.onLine && window.AndroidApp && AndroidApp.cacheMedia) { try { sb.storage.from('chat-images').createSignedUrl(path, 3600).then((r) => { if (r.data?.signedUrl) AndroidApp.cacheMedia(r.data.signedUrl, mid + '.jpg'); }).catch(() => {}); } catch (e) {} }
if (blob) { img.src = URL.createObjectURL(blob); memU.set(mid, img.src); img.onclick = async () => showPhoto(img.src, await getOne('messages', mid)); }
else if (navigator.onLine || !path) {
const d = document.createElement('div');
d.className = 'hc-gone';
d.textContent = 'Photo removed from server (after 7 days). It was not downloaded in time.';
img.replaceWith(d);
}
}));
}
function maybePhotoNotice() {
try {
if (localStorage.getItem(PHOTO_NOTICE_KEY)) return;
localStorage.setItem(PHOTO_NOTICE_KEY, '1');
} catch (e) {}
toast('Photos stay on the server for 7 days. After the first download they are saved on your device.');
}
// ---------- Send text and photos (offline queue) ----------
async function queue(item) {
if (flag('hc-once:' + item.conversation_id) && !item.blob) { item.view_once = true; setFlag('hc-once:' + item.conversation_id, null); }
const dmin = flag('hc-disap:' + item.conversation_id);
if (dmin && !item.expires_at) item.expires_at = new Date(Date.now() + Number(dmin) * 60000).toISOString();
await put('outbox', { ...item, created_at: new Date().toISOString(), sender_id: me.id });
if (item.blob) await put('blobs', item.blob, item.id);
if (openCid) renderMessages(openCid);
flushOutbox();
}
{
const comp = $('hc-send').parentElement, inp = $('hc-input'), mb = document.getElementById('hc-mic');
const sty = document.createElement('style');
const MIC = 'url("data:image/svg+xml,' + encodeURIComponent("<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path fill='white' d='M12 14a3 3 0 0 0 3-3V5a3 3 0 0 0-6 0v6a3 3 0 0 0 3 3zm5-3a5 5 0 0 1-10 0H5a7 7 0 0 0 6 6.92V21h2v-3.08A7 7 0 0 0 19 11h-2z'/></svg>") + '")';
sty.textContent = '#hc-mic{display:none!important}' +
'#hc #hc-compose.hc-empty #hc-send::after{content:"";display:inline-block;width:24px;height:24px;vertical-align:middle;background:' + MIC + ' center/contain no-repeat}' +
'#hc #hc-compose.hc-rec #hc-send::after{content:"";display:inline-block;width:16px;height:16px;vertical-align:middle;border-radius:3px;background:#fff}' +
'#hc #hc-compose.hc-rec #hc-send{background:#e53935!important;animation:hcrp 1.2s infinite}' +
'@keyframes hcrp{0%{box-shadow:0 0 0 0 rgba(229,57,53,.5)}100%{box-shadow:0 0 0 12px rgba(229,57,53,0)}}';
document.head.appendChild(sty);
const sync = () => { comp.classList.toggle('hc-empty', !inp.value.trim()); };
inp.addEventListener('input', sync); sync(); setInterval(sync, 300);
inp.addEventListener('input', hcSugg);(()=>{const st=document.createElement('style');st.textContent='#hc.sg-off #hc-fxbar{display:none!important}';document.head.appendChild(st);document.addEventListener('input',()=>{const h=document.getElementById('hc');if(h)h.classList.toggle('sg-off',flag('hc-sugg')==='0');},true);})();
if (mb) new MutationObserver(() => { comp.classList.toggle('hc-rec', mb.textContent === '\u23F9'); }).observe(mb, { childList: true, characterData: true, subtree: true });
$('hc-send').onclick = () => {
if (!inp.value.trim() || comp.classList.contains('hc-rec')) { if (mb) mb.click(); return; }
sendText();
};
}
{
const FX_LIST = [['fire', 'Fire'], ['gift', 'Gift'], ['neon', 'Neon'], ['ice', 'Ice'], ['rainbow', 'Rainbow'], ['love', 'Love'], ['cracker', 'Cracker'], ['ghost', 'Ghost'], ['diamond', 'Diamond'], ['storm', 'Lightning'], ['sakura', 'Sakura']];
const FX_OLD = ['gm', 'gn', 'glass', 'water', 'galaxy', 'gold', 'ghost', 'thunder', 'confetti', 'bubble', 'glitch', 'shake', 'matrix', 'sparkle'];
window.fxParse = function (b) { const m = /^~fx:([a-z]+)~([\s\S]*)$/.exec(String(b || '')); if (!m || !(FX_LIST.some((x) => x[0] === m[1]) || FX_OLD.indexOf(m[1]) >= 0)) return null; return { id: m[1], text: m[2] }; };
window.fxPlain = function (b) { const f = window.fxParse(b); return f ? f.text : b; };
const gopen = () => { try { return JSON.parse(localStorage.getItem('hc-gopen') || '[]'); } catch (e) { return []; } };
window.fxHtml = function (f, mid, created) { if (f.id === 'gift') return '<div class="hc-gift' + (gopen().indexOf(mid) >= 0 ? ' open' : '') + '" data-gid="' + esc(mid || '') + '"><div class="hc-glid"><i class="hc-gb1"></i><i class="hc-gb2"></i><i class="hc-gb3"></i></div><div class="hc-gmsg"><span>' + esc(f.text) + '</span></div></div>'; return '<div class="hc-fx hc-fx-' + f.id + ((created && Date.now() - new Date(created).getTime() > 8000) ? ' hc-fxold' : '') + '"><span>' + esc(f.text) + '</span></div>'; };
document.addEventListener('click', (e) => { const g = e.target.closest && e.target.closest('.hc-gift'); if (!g) return; const id = g.dataset.gid; const op = g.classList.contains('open'); g.classList.remove('opening', 'closing'); void g.offsetWidth; if (op) { g.classList.remove('open'); g.classList.add('closing'); setTimeout(() => g.classList.remove('closing'), 800); } else { g.classList.add('opening', 'open'); } if (id) { try { const a = gopen().filter((x) => x !== id); if (!op) a.push(id); localStorage.setItem('hc-gopen', JSON.stringify(a.slice(-200))); } catch (x) {} } });
const inp = $('hc-input'), comp = $('hc-compose');
const st = document.createElement('style'); st.textContent = '#hc-fxbar{display:none;flex:0 0 auto;min-height:62px;box-sizing:content-box;scrollbar-width:none;gap:6px;overflow-x:auto;overflow-y:hidden;padding:30px 10px 6px;background:rgba(0,0,0,.25);-webkit-overflow-scrolling:touch}#hc #hc-fxbar .hc-fxchip{flex:0 0 auto;border:2px solid transparent!important;background:none!important;box-shadow:none!important;padding:4px 8px!important;border-radius:26px!important;margin:0!important;cursor:pointer}#hc #hc-fxbar .hc-fxchip.on{border-color:#38bdf8!important}#hc-fxbar .hc-fx{font-size:14px;padding:8px 18px;pointer-events:none;white-space:nowrap}#hc .hc-b:has(.hc-fx),#hc .hc-b:has(.hc-gift),#hc .hc-b.me:has(.hc-fx),#hc .hc-b.me:has(.hc-gift){background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;padding:2px!important}#hc .hc-b:has(.hc-fx):before,#hc .hc-b:has(.hc-fx):after,#hc .hc-b:has(.hc-gift):before,#hc .hc-b:has(.hc-gift):after{display:none!important}.hc-fx{position:relative;display:inline-block;padding:10px 22px;border-radius:26px;font-weight:600;font-size:16px;line-height:1.3;color:#fff;word-break:break-word;max-width:100%}.hc-fx:before,.hc-fx:after{position:absolute;font-size:20px;line-height:1}.hc-fx-fire span,.hc-fx-love span{position:relative}.hc-fx-fire{background:linear-gradient(90deg,#ff7a00,#ffb300);box-shadow:0 0 16px #ff7a00cc,0 -6px 18px #ffb30088}.hc-fx-fire:before{content:"\\1F525";left:-6px;top:-14px;font-size:26px;animation:hcflick .6s ease-in-out infinite alternate}.hc-fx-fire:after{content:"\\1F525";right:-6px;top:-14px;font-size:26px;animation:hcflick .5s .2s ease-in-out infinite alternate}.hc-fx-fire span:before{content:"\\1F525";position:absolute;left:50%;top:-24px;margin-left:-12px;font-size:28px;line-height:1;animation:hcflick .55s .1s ease-in-out infinite alternate}@keyframes hcflick{0%{transform:scale(.85) translateY(2px) rotate(-6deg)}100%{transform:scale(1.15) translateY(-3px) rotate(6deg)}}.hc-fx-gift{background:linear-gradient(transparent 42%,#dfeaff 42%,#fff 50%,#dfeaff 58%,transparent 58%),#ff3d7f}.hc-fx-gift span{opacity:0}.hc-fx-gift:before{content:"\\1F380";left:50%;top:50%;margin:-14px 0 0 -14px;font-size:26px}.hc-fx-neon{background:#0b0b1a;color:#7df9ff;text-shadow:0 0 6px #00e5ff,0 0 14px #00e5ff;box-shadow:0 0 12px #00e5ff88 inset,0 0 10px #00e5ff55}.hc-fx-ice{background:linear-gradient(135deg,#a8e6ff,#e6f7ff);color:#055a82}.hc-fx-ice:before{content:"\\2744";left:-6px;top:-8px;color:#38bdf8}.hc-fx-rainbow{background:#1b1b2b}.hc-fx-rainbow span{background:linear-gradient(90deg,#ff3b3b,#ffb300,#37d67a,#2bb5ff,#a64dff);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}.hc-fx-love{background:linear-gradient(135deg,#5b5bff,#7a4dff)}.hc-fx-love:before{content:"\\1F497";left:-8px;top:-8px;font-size:22px}.hc-fx-love:after{content:"\\1F497";right:14px;top:-12px;font-size:18px;animation:hcrise 2.2s ease-out infinite}.hc-fx-love span:before{content:"\\1F496";position:absolute;left:30%;top:-12px;font-size:16px;line-height:1;animation:hcrise 2.2s 1.1s ease-out infinite}@keyframes hcrise{0%{transform:translateY(0) scale(.6);opacity:0}15%{opacity:1}100%{transform:translateY(-48px) scale(1.2);opacity:0}}.hc-fx-gold{background:linear-gradient(110deg,#b8860b,#ffd700,#fff3b0,#ffd700,#b8860b);background-size:250% 100%;animation:hcshine 2.5s linear infinite;color:#3d2b00}.hc-fx-ghost{background:rgba(255,255,255,.18);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);animation:hcghost 2.4s ease-in-out infinite}.hc-fx-ghost:before{content:"\\1F47B";left:-8px;top:-10px}.hc-fx-thunder{background:#ffe600;color:#222;animation:hcflash 1.2s infinite}.hc-fx-thunder:before{content:"\\26A1";right:-6px;top:-10px}.hc-fx-confetti{background:linear-gradient(135deg,#7c4dff,#ff4081)}.hc-fx-confetti:before{content:"\\1F389";right:-6px;top:-12px}.hc-fx-bubble{background:linear-gradient(135deg,#6dd5fa,#2980b9)}.hc-fx-bubble:before{content:"\\1F4A7";left:-6px;top:-10px}.hc-fx-glitch{background:#111;text-shadow:2px 0 #ff2bd6,-2px 0 #00e5ff;animation:hcglitch .9s steps(2) infinite}.hc-fx-shake{background:#e53935;animation:hcshake .5s infinite}.hc-fx-matrix{background:#001a00;color:#39ff14;font-family:monospace;text-shadow:0 0 6px #39ff14}.hc-fx-sparkle{background:linear-gradient(135deg,#8e2de2,#4a00e0)}.hc-fx-sparkle:before{content:"\\2728";left:-8px;top:-10px;animation:hctw 1.4s infinite}.hc-fx-sparkle:after{content:"\\2728";right:-8px;bottom:-8px;animation:hctw 1.4s .7s infinite}.hc-gift{position:relative;display:inline-block;margin:6px 4px;cursor:pointer;-webkit-tap-highlight-color:transparent}.hc-gmsg{display:block;min-width:150px;box-sizing:border-box;padding:11px 24px;border-radius:28px;background:#5b2147;border:2px solid #e9715f;color:#fff;font-size:16px;line-height:1.3;text-align:center;word-break:break-word}.hc-gmsg span{opacity:0;transition:opacity .45s .55s}.hc-gift.open .hc-gmsg span{opacity:1}.hc-glid{position:absolute;left:-2px;right:-2px;top:-2px;bottom:-2px;border-radius:28px;background:linear-gradient(#ff5a93,#ff2d73);box-shadow:0 3px 8px rgba(0,0,0,.35);z-index:2;overflow:hidden}.hc-glid:before{content:"";position:absolute;left:0;right:0;top:50%;height:9px;margin-top:-4px;background:linear-gradient(#bcd7ff,#fff 50%,#bcd7ff)}.hc-glid:after{content:"\\1F380";position:absolute;left:50%;top:50%;font-size:34px;line-height:1;transform:translate(-50%,-50%)}.hc-gift.open .hc-glid{opacity:0;pointer-events:none}.hc-gift.opening .hc-glid{animation:hclid 1.15s ease-in-out forwards}@keyframes hclid{0%{transform:perspective(500px);opacity:1}30%{transform:perspective(500px) translate(-8px,-16px) rotateX(-20deg) rotate(-6deg);opacity:1}55%{transform:perspective(500px) translate(-6px,-18px) rotateX(-14deg) rotate(-5deg);opacity:1}100%{transform:perspective(500px) translate(2px,90px) rotateX(40deg) rotate(10deg);opacity:0}}.hc-fx{--e:rgba(0,0,0,.3);text-shadow:0 1px 1px rgba(0,0,0,.35);box-shadow:inset 0 2px 2px rgba(255,255,255,.55),inset 0 -4px 6px rgba(0,0,0,.28),0 4px 0 var(--e),0 9px 14px rgba(0,0,0,.35),var(--g,0 0 0 transparent)}.hc-fx-fire{--e:#a33f00;--g:0 0 18px #ff7a00cc;background:linear-gradient(to top,#ffd54a,#ff8a00 55%,#e65100)}.hc-fx-love{--e:#2f2599;--g:0 0 14px #7a4dffaa;background:radial-gradient(120% 90% at 30% 0%,rgba(255,255,255,.4),transparent 55%),linear-gradient(#6a6aff,#4a38d8)}.hc-fx-neon{--e:#00505f;--g:0 0 16px #00e5ffaa}.hc-fx-ice{--e:#6fb7d6;text-shadow:0 1px 0 rgba(255,255,255,.6)}.hc-fx-rainbow{--e:#05050c}.hc-fx-gold{--e:#7a5a00;--g:0 0 12px #ffd70088}.hc-fx-ghost{--e:rgba(255,255,255,.12)}.hc-fx-thunder{--e:#a38c00;--g:0 0 14px #ffe600aa;text-shadow:0 1px 0 rgba(255,255,255,.5)}.hc-fx-confetti{--e:#7a1a52}.hc-fx-bubble{--e:#18567f}.hc-fx-glitch{--e:#000}.hc-fx-shake{--e:#8e1b19}.hc-fx-matrix{--e:#003300;--g:0 0 12px #39ff1488}.hc-fx-sparkle{--e:#2f1580;--g:0 0 14px #8e2de2aa}.hc-fx-fire:before,.hc-fx-fire:after,.hc-fx-fire span:before{filter:drop-shadow(0 0 6px #ff9800) drop-shadow(0 3px 3px rgba(0,0,0,.45))}.hc-fx-love:before,.hc-fx-love:after,.hc-fx-love span:before{filter:drop-shadow(0 3px 3px rgba(0,0,0,.4))}.hc-gmsg{background:radial-gradient(120% 90% at 30% 0%,rgba(255,255,255,.18),transparent 55%),#5b2147;box-shadow:inset 0 2px 2px rgba(255,255,255,.25),inset 0 -4px 6px rgba(0,0,0,.4),0 4px 0 #2e0f24,0 9px 14px rgba(0,0,0,.4)}.hc-glid{background:radial-gradient(120% 90% at 30% 0%,rgba(255,255,255,.55),transparent 55%),linear-gradient(#ff5a93,#e01f66);box-shadow:inset 0 2px 2px rgba(255,255,255,.6),inset 0 -5px 8px rgba(120,0,40,.45),0 5px 0 #a3124a,0 10px 16px rgba(0,0,0,.4)}.hc-glid:before{height:11px;margin-top:-5px;background:linear-gradient(#8fb4f2,#fff 40%,#fff 55%,#8fb4f2);box-shadow:0 1px 2px rgba(0,0,0,.3)}.hc-glid:after{content:none!important}.hc-glid i{position:absolute;left:50%;top:50%;display:block}.hc-gb1,.hc-gb2{width:30px;height:20px;margin-top:-10px;border-radius:50%;background:radial-gradient(ellipse at 35% 30%,#fff,#cfe0ff 55%,#8fb0ec);box-shadow:inset 0 -3px 5px rgba(60,90,160,.45),0 2px 3px rgba(0,0,0,.35)}.hc-gb1{margin-left:-28px;transform:rotate(-24deg);transform-origin:100% 50%}.hc-gb2{margin-left:-2px;transform:rotate(24deg);transform-origin:0 50%}.hc-gb3{width:14px;height:16px;margin:-8px 0 0 -7px;border-radius:40%;background:radial-gradient(circle at 35% 30%,#fff,#bcd4ff 60%,#7f9fe0);box-shadow:inset 0 -2px 3px rgba(50,80,150,.5),0 2px 3px rgba(0,0,0,.4)}#hc-msgs .hc-fx,#hc-msgs .hc-fx:before,#hc-msgs .hc-fx:after,#hc-msgs .hc-fx span:before{animation-iteration-count:3!important;animation-fill-mode:forwards!important}#hc-msgs .hc-fxold,#hc-msgs .hc-fxold:before,#hc-msgs .hc-fxold:after,#hc-msgs .hc-fxold span:before{animation:none!important}#hc-msgs .hc-fx-love.hc-fxold:after,#hc-msgs .hc-fx-love.hc-fxold span:before{display:none}.hc-gb1,.hc-gb2{width:32px;height:24px;margin-top:-12px;border-radius:50%;background:linear-gradient(#fff,#c4d8ff 70%,#9db8ee);box-shadow:inset 0 -2px 3px rgba(60,90,160,.4),0 2px 4px rgba(0,0,0,.35)}.hc-gb1:after,.hc-gb2:after{content:"";position:absolute;left:7px;right:7px;top:5px;bottom:5px;border-radius:50%;background:radial-gradient(ellipse at 50% 30%,#7f9fe0,#a9c0f0);box-shadow:inset 0 2px 3px rgba(20,30,90,.45)}.hc-gb1{margin-left:-33px;transform:rotate(-16deg)}.hc-gb2{margin-left:1px;transform:rotate(16deg)}.hc-gb3{z-index:2;width:14px;height:18px;margin:-9px 0 0 -7px;border-radius:45%}.hc-gb3:before,.hc-gb3:after{content:"";position:absolute;top:12px;width:8px;height:13px;background:linear-gradient(#fff,#a9c0f0);box-shadow:0 2px 3px rgba(0,0,0,.35);z-index:-1}.hc-gb3:before{left:-5px;transform:rotate(18deg);clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%)}.hc-gb3:after{right:-5px;transform:rotate(-18deg);clip-path:polygon(0 0,100% 0,100% 100%,50% 80%,0 100%)}.hc-fx-fire:before,.hc-fx-fire:after,.hc-fx-fire span:before{content:none!important}.hc-fx-fire{background:linear-gradient(to top,#ffb300,#ff6d00 50%,#b71c1c);--g:0 0 22px #ff6d00dd,0 -8px 24px #ffb30099}.hc-fx-fire span,.hc-fx-glass span,.hc-fx-water span,.hc-fx-galaxy span{position:relative;z-index:1}.hc-fx-gold{--e:#6b4a00;--g:0 0 14px #ffd70066;color:#4a3000;text-shadow:0 1px 0 rgba(255,255,255,.55);background:linear-gradient(115deg,#8a6a10 0%,#e8c14a 18%,#fff2a8 32%,#d4a62a 48%,#8a6a10 62%,#e8c14a 80%,#fff2a8 92%,#b38a1f 100%);background-size:220% 100%;animation:hcshine 2.6s linear infinite}.hc-fx-glass{--e:rgba(40,70,140,.55);overflow:hidden;color:#fff;background:linear-gradient(160deg,rgba(255,255,255,.5),rgba(255,255,255,0) 50%),rgba(60,110,200,.5);-webkit-backdrop-filter:blur(8px) saturate(160%);backdrop-filter:blur(8px) saturate(160%);border:1px solid rgba(255,255,255,.6);text-shadow:0 1px 3px rgba(0,0,0,.45)}.hc-fx-glass:after{content:"";top:0;left:-40%;width:30%;height:100%;font-size:0;background:linear-gradient(100deg,transparent,rgba(255,255,255,.7),transparent);transform:skewX(-20deg);animation:hcglint 2.4s ease-in-out infinite}.hc-fx-water{--e:#0b4f85;--g:0 0 14px #29b6f688;overflow:hidden;background:linear-gradient(#4fc3f7,#0277bd 70%,#01579b)}.hc-fx-water:before,.hc-fx-water:after{content:"";left:-50%;top:-75%;width:200%;height:150%;font-size:0;border-radius:42%;background:rgba(255,255,255,.28);animation:hcwave 5s linear infinite}.hc-fx-water:after{border-radius:38%;background:rgba(255,255,255,.18);animation-duration:7s;animation-direction:reverse}.hc-fx-galaxy{--e:#1a0b3d;--g:0 0 16px #7c4dffaa;overflow:hidden;background:radial-gradient(circle at 20% 30%,#7c4dff88,transparent 45%),radial-gradient(circle at 80% 70%,#ff4081aa,transparent 45%),#0d0630}.hc-fx-galaxy:before{content:"";inset:0;left:0;top:0;right:0;bottom:0;font-size:0;background:radial-gradient(1.5px 1.5px at 12% 30%,#fff,transparent),radial-gradient(1px 1px at 30% 75%,#fff,transparent),radial-gradient(1.5px 1.5px at 55% 25%,#fff,transparent),radial-gradient(1px 1px at 72% 60%,#fff,transparent),radial-gradient(1.5px 1.5px at 90% 30%,#fff,transparent);animation:hctw 1.6s ease-in-out infinite}@keyframes hcglint{0%{left:-40%}60%,100%{left:130%}}@keyframes hcwave{to{transform:rotate(360deg)}}.hc-fx-love span,.hc-fx-ghost span{position:relative;z-index:1}.hc-fx-love:before,.hc-fx-love:after,.hc-fx-love span:before,.hc-fx-ghost:before{content:none!important}.hc-fx-love{--e:rgba(120,10,40,.6);--g:0 0 16px #ff2d5566;color:#fff;background:linear-gradient(160deg,rgba(255,255,255,.55),rgba(255,255,255,0) 48%),rgba(220,40,80,.55);-webkit-backdrop-filter:blur(8px) saturate(160%);backdrop-filter:blur(8px) saturate(160%);border:1px solid rgba(255,255,255,.6);text-shadow:0 1px 3px rgba(0,0,0,.45)}.hc-fx-ghost{--e:rgba(120,130,200,.5);color:#3b3f73;text-shadow:0 1px 0 rgba(255,255,255,.7);background:linear-gradient(160deg,rgba(255,255,255,.8),rgba(190,200,255,.5))}.hc-fx-cracker span{position:relative;z-index:1}.hc-fx-cracker{--e:#6e0b0b;--g:0 0 14px #ff3b30aa;color:#fff;text-shadow:0 1px 2px rgba(0,0,0,.5);background:repeating-linear-gradient(90deg,transparent 0 14px,rgba(255,215,0,.35) 14px 18px),linear-gradient(160deg,rgba(255,255,255,.4),transparent 45%),linear-gradient(#e53935,#b71c1c)}.hc-fx-cracker:before{content:"";top:-14px;right:24px;width:3px;height:15px;font-size:0;background:#6d4c41;border-radius:2px;transform:rotate(18deg)}.hc-fx-cracker:after{content:"";top:-21px;right:15px;width:9px;height:9px;font-size:0;border-radius:50%;background:radial-gradient(#fff,#ffeb3b 50%,#ff9800);box-shadow:0 0 10px 3px #ffb300;animation:hctw .5s ease-in-out infinite alternate}.hc-gift:not(.open):not(.opening):not(.closing) .hc-glid{animation:hcgbounce 1.8s ease-in-out infinite}.hc-gift.closing .hc-glid{animation:hcclose .75s cubic-bezier(.3,1.3,.5,1) both}.hc-gift:not(.open) .hc-gmsg span{transition:opacity .2s 0s}@keyframes hcgbounce{0%,55%,100%{transform:none}12%{transform:translateY(-7px) rotate(-1.5deg)}24%{transform:translateY(0)}34%{transform:translateY(-4px) rotate(1deg)}44%{transform:none}}@keyframes hcclose{0%{transform:perspective(500px) translate(2px,-70px) rotateX(-25deg) rotate(-8deg);opacity:0}40%{opacity:1}100%{transform:none;opacity:1}}.hc-fx-diamond span,.hc-fx-storm span,.hc-fx-sakura span{position:relative;z-index:1}.hc-fx-diamond{--e:#3f87b0;--g:0 0 16px #81d4fa99;color:#06466b;text-shadow:0 1px 0 rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.9);background:linear-gradient(115deg,transparent 35%,rgba(255,255,255,.9) 50%,transparent 65%) 130% 0/250% 100% no-repeat,conic-gradient(from 20deg,#e0f7ff,#81d4fa,#fff,#b3e5fc,#4fc3f7,#fff,#e1f5fe,#81d4fa,#e0f7ff);animation:hcdshine 2.6s ease-in-out infinite}#hc-msgs .hc-fx.hc-fx-diamond{animation-iteration-count:infinite!important}.hc-fx-storm{--e:#0a0f1c;--g:0 0 16px #7c9cff99;color:#eaf1ff;text-shadow:0 0 8px #9db8ff,0 1px 2px #000;background:radial-gradient(circle at 25% 0,rgba(124,156,255,.55),transparent 55%),linear-gradient(#2b3a55,#0b1220);border:1px solid rgba(160,185,255,.5)}.hc-fx-storm.hc-flash{filter:brightness(1.8) saturate(1.2)}.hc-fx-sakura{--e:#a0245a;--g:0 0 14px #f8bbd088;color:#fff;text-shadow:0 1px 2px rgba(120,0,50,.6);background:linear-gradient(160deg,rgba(255,255,255,.65),transparent 45%),linear-gradient(#ff9ec4,#e8508a)}@keyframes hcdshine{from{background-position:130% 0,0 0}to{background-position:-30% 0,0 0}}@keyframes hcshine{to{background-position:-250% 0}}@keyframes hcghost{50%{opacity:.45}}@keyframes hcflash{50%{filter:brightness(1.4)}}@keyframes hcglitch{0%{transform:translate(0)}50%{transform:translate(-1px,1px)}100%{transform:translate(1px,-1px)}}@keyframes hcshake{0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}@keyframes hctw{50%{opacity:.3;transform:scale(.7)}}@keyframes hcfloat{0%{transform:translateY(0);opacity:1}100%{transform:translateY(-14px);opacity:0}}'; document.head.appendChild(st);
const bar = document.createElement('div'); bar.id = 'hc-fxbar'; comp.before(bar);
let hid = false;
window.__fxReset = () => { window.__fx = null; hid = false; bar.style.display = 'none'; };
const build = (t) => { const sl = bar.scrollLeft; bar.textContent = ''; const pv = t.length > 16 ? t.slice(0, 15) + '...' : t; FX_LIST.forEach((f) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hc-fxchip' + (window.__fx === f[0] ? ' on' : ''); const d = document.createElement('div'); d.className = 'hc-fx hc-fx-' + f[0]; const sp = document.createElement('span'); sp.textContent = pv; d.appendChild(sp); b.appendChild(d); b.title = f[1]; b.onclick = () => { if (!inp.value.trim()) return; window.__fx = f[0]; sendText(); }; bar.appendChild(b); }); bar.scrollLeft = sl; };
const sync = () => { const t = inp.value.trim(); if (!t || (typeof editing !== 'undefined' && editing)) { window.__fxReset(); return; } if (!window.__fx && t.split(/\s+/).length > 2) hid = true; if (hid && !window.__fx) { bar.style.display = 'none'; return; } bar.style.display = 'flex'; build(t); };
inp.addEventListener('input', sync);
setInterval(() => { if (!inp.value.trim() && (bar.style.display !== 'none' || window.__fx)) window.__fxReset(); }, 400);
}
{
const spr = (r, g, b) => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const q = x.createRadialGradient(32, 32, 0, 32, 32, 32); q.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',1)'); q.addColorStop(0.4, 'rgba(' + r + ',' + g + ',' + b + ',.5)'); q.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)'); x.fillStyle = q; x.fillRect(0, 0, 64, 64); return c; };
const S = [spr(200, 40, 10), spr(255, 130, 20), spr(255, 225, 110)];
const PADX = 24;
const init = (el) => { el.setAttribute('data-f', '1'); const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;pointer-events:none'; el.insertBefore(cv, el.firstChild); el.__fs = { cv: cv, p: [], t: 0, pt: el.closest('#hc-fxbar') ? 30 : 100, boost: (el.classList.contains('hc-fxold') || el.closest('#hc-fxbar')) ? 0 : 1 }; };
const step = (el) => { const st = el.__fs, cv = st.cv, PT = st.pt; const W = el.offsetWidth, H = el.offsetHeight; const cw = W + PADX * 2, ch = H + PT; if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; cv.style.left = -PADX + 'px'; cv.style.top = -PT + 'px'; } const x = cv.getContext('2d'); x.clearRect(0, 0, cw, ch); st.t++; const kb = st.boost; st.boost = Math.max(0, kb - 0.012); const n = Math.max(2, Math.round(W / 38 * (0.5 + 1.2 * kb))); for (let i = 0; i < n; i++) st.p.push({ x: PADX + 8 + Math.random() * (W - 16), y: PT + Math.random() * 8, vx: (Math.random() - 0.5) * 0.5, vy: -(0.9 + Math.random() * 1.3) * (PT / 70) * (0.3 + 0.9 * kb), l: 1, d: 0.014 + Math.random() * 0.02, s: (14 + Math.random() * 16) * (0.5 + 0.7 * kb) }); x.globalCompositeOperation = 'lighter'; for (let i = st.p.length - 1; i >= 0; i--) { const q = st.p[i]; q.x += q.vx + Math.sin((st.t + q.y) * 0.05) * 0.35; q.y += q.vy; q.l -= q.d; if (q.l <= 0) { st.p.splice(i, 1); continue; } const sp = q.l > 0.66 ? S[2] : (q.l > 0.33 ? S[1] : S[0]); const sz = q.s * (0.35 + q.l * 0.9); x.globalAlpha = Math.min(1, q.l * 1.1) * 0.75 * Math.max(0, Math.min(1, q.y / (PT * 0.55))); x.drawImage(sp, q.x - sz / 2, q.y - sz / 2, sz, sz); } x.globalAlpha = 1; };
document.addEventListener('click', (e) => { const f = e.target.closest && e.target.closest('#hc-msgs .hc-fx-fire'); if (f && f.__fs) f.__fs.boost = 1; });
let raf = 0;
const loop = () => { raf = 0; const els = document.querySelectorAll('.hc-fx-fire[data-f]'); if (!els.length) return; if (!document.hidden) els.forEach((el) => { const r = el.getBoundingClientRect(); if (!el.offsetWidth || r.bottom < -80 || r.top > innerHeight + 80) return; step(el); }); raf = requestAnimationFrame(loop); };
setInterval(() => { document.querySelectorAll('.hc-fx-fire:not([data-f])').forEach(init); if (!raf && document.querySelector('.hc-fx-fire[data-f]')) raf = requestAnimationFrame(loop); }, 400);
}
{
const hx = String.fromCodePoint(0x1F47B);
const mk = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); return c; };
const HEART = mk(64, 64, (x) => { x.shadowColor = 'rgba(0,0,0,.45)'; x.shadowBlur = 5; x.shadowOffsetY = 3; x.beginPath(); x.moveTo(32, 56); x.bezierCurveTo(6, 38, 4, 16, 20, 10); x.bezierCurveTo(27, 8, 32, 13, 32, 19); x.bezierCurveTo(32, 13, 37, 8, 44, 10); x.bezierCurveTo(60, 16, 58, 38, 32, 56); x.closePath(); const g = x.createRadialGradient(24, 22, 2, 32, 32, 32); g.addColorStop(0, '#ffb3bd'); g.addColorStop(0.35, '#ff2d4d'); g.addColorStop(1, '#8f0019'); x.fillStyle = g; x.fill(); x.shadowColor = 'transparent'; x.fillStyle = 'rgba(255,255,255,.55)'; x.beginPath(); x.ellipse(21, 20, 7, 4, -0.6, 0, 6.3); x.fill(); });
const GHOST = mk(64, 64, (x) => { x.font = '44px sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.shadowColor = 'rgba(0,0,0,.4)'; x.shadowBlur = 4; x.shadowOffsetY = 3; x.fillText(hx, 32, 34); });
const PADX = 30;
const init = (el) => { el.setAttribute('data-l', '1'); const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;pointer-events:none'; el.insertBefore(cv, el.firstChild); el.__ls = { cv: cv, p: [], t: 0, pt: el.closest('#hc-fxbar') ? 30 : 110, spr: el.classList.contains('hc-fx-ghost') ? GHOST : HEART }; };
const step = (el) => { const st = el.__ls, cv = st.cv, PT = st.pt; const W = el.offsetWidth, H = el.offsetHeight; const cw = W + PADX * 2, ch = H + PT; if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; cv.style.left = -PADX + 'px'; cv.style.top = -PT + 'px'; } const x = cv.getContext('2d'); x.clearRect(0, 0, cw, ch); st.t++; if (st.p.length < (st.pt === 30 ? 2 : 5) && Math.random() < 0.03) st.p.push({ x: PADX + 10 + Math.random() * (W - 20), y: PT + H * 0.15, vy: -(0.45 + Math.random() * 0.55) * (PT / 110), ph: Math.random() * 6.3, l: 1, d: 0.005 + Math.random() * 0.005, s: 16 + Math.random() * 12 }); for (let i = st.p.length - 1; i >= 0; i--) { const q = st.p[i]; q.l -= q.d; if (q.l <= 0 || q.y < -10) { st.p.splice(i, 1); continue; } q.y += q.vy; q.x += Math.sin(st.t * 0.04 + q.ph) * 0.5; const a = q.l > 0.85 ? (1 - q.l) / 0.15 : (q.l < 0.3 ? q.l / 0.3 : 1); x.globalAlpha = Math.max(0, a); const sz = q.s * (0.7 + 0.3 * (1 - q.l)); x.drawImage(st.spr, q.x - sz / 2, q.y - sz / 2, sz, sz); } x.globalAlpha = 1; };
let raf = 0;
const loop = () => { raf = 0; const els = document.querySelectorAll('.hc-fx[data-l]'); if (!els.length) return; if (!document.hidden) els.forEach((el) => { const r = el.getBoundingClientRect(); if (!el.offsetWidth || r.bottom < -120 || r.top > innerHeight + 120) return; step(el); }); raf = requestAnimationFrame(loop); };
setInterval(() => { document.querySelectorAll('.hc-fx-love:not([data-l]),.hc-fx-ghost:not([data-l])').forEach(init); if (!raf && document.querySelector('.hc-fx[data-l]')) raf = requestAnimationFrame(loop); }, 400);
}
{
const COL = ['#ffd54a', '#ff7043', '#ffffff', '#ff4081', '#69f0ae', '#40c4ff'];
const init = (el) => { el.setAttribute('data-k', '1'); const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;pointer-events:none'; el.insertBefore(cv, el.firstChild); el.__ks = { cv: cv, p: [], t: 0, next: 5, force: 0, pad: el.closest('#hc-fxbar') ? 26 : 110 }; };
const burst = (st, W, H, n) => { const cx = st.pad + W * (0.15 + Math.random() * 0.7), cy = st.pad + H * (Math.random() * 0.6 - 0.2); st.cx = cx; st.cy = cy; const c = COL[(Math.random() * COL.length) | 0]; for (let i = 0; i < n; i++) { const a = Math.random() * 6.283, s = (1.2 + Math.random() * 2.2) * (st.pad / 110); st.p.push({ x: cx, y: cy, px: cx, py: cy, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 1, d: 0.012 + Math.random() * 0.012, c: Math.random() < 0.7 ? c : COL[(Math.random() * COL.length) | 0] }); } };
const step = (el) => { const st = el.__ks, cv = st.cv, P = st.pad; const W = el.offsetWidth, H = el.offsetHeight; const cw = W + P * 2, ch = H + P * 2; if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; cv.style.left = -P + 'px'; cv.style.top = -P + 'px'; } const x = cv.getContext('2d'); x.clearRect(0, 0, cw, ch); st.t++; if (st.t >= st.next || st.force) { st.force = 0; burst(st, W, H, 56); st.fl = 1; el.style.transition = 'transform .08s'; el.style.transform = 'scale(1.1)'; setTimeout(() => { el.style.transform = ''; }, 120); st.next = st.t + 100 + ((Math.random() * 60) | 0); } x.globalCompositeOperation = 'lighter'; x.lineCap = 'round'; if (st.fl > 0) { const g = x.createRadialGradient(st.cx, st.cy, 0, st.cx, st.cy, 60); g.addColorStop(0, 'rgba(255,240,180,' + st.fl + ')'); g.addColorStop(1, 'rgba(255,160,0,0)'); x.fillStyle = g; x.fillRect(0, 0, cw, ch); st.fl -= 0.1; } for (let i = st.p.length - 1; i >= 0; i--) { const q = st.p[i]; q.l -= q.d; if (q.l <= 0) { st.p.splice(i, 1); continue; } q.px = q.x; q.py = q.y; q.vx *= 0.985; q.vy = q.vy * 0.985 + 0.05; q.x += q.vx; q.y += q.vy; x.globalAlpha = Math.min(1, q.l * 1.3); x.strokeStyle = q.c; x.lineWidth = 3 * Math.max(0.4, q.l); x.beginPath(); x.moveTo(q.px, q.py); x.lineTo(q.x, q.y); x.stroke(); } x.globalAlpha = 1; };
document.addEventListener('click', (e) => { const f = e.target.closest && e.target.closest('#hc-msgs .hc-fx-cracker'); if (f && f.__ks) { f.__ks.force = 1; f.__ks.next = f.__ks.t + 8; } });
let raf = 0;
const loop = () => { raf = 0; const els = document.querySelectorAll('.hc-fx[data-k]'); if (!els.length) return; if (!document.hidden) els.forEach((el) => { const r = el.getBoundingClientRect(); if (!el.offsetWidth || r.bottom < -120 || r.top > innerHeight + 120) return; step(el); }); raf = requestAnimationFrame(loop); };
setInterval(() => { document.querySelectorAll('.hc-fx-cracker:not([data-k])').forEach(init); if (!raf && document.querySelector('.hc-fx[data-k]')) raf = requestAnimationFrame(loop); }, 400);
}
{
const mkc = (w, h, fn) => { const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d')); return c; };
const STAR = mkc(32, 32, (x) => { x.translate(16, 16); const g = x.createRadialGradient(0, 0, 0, 0, 0, 15); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(200,240,255,.8)'); g.addColorStop(1, 'rgba(150,220,255,0)'); x.fillStyle = g; x.beginPath(); x.moveTo(0, -15); x.quadraticCurveTo(1.5, -1.5, 15, 0); x.quadraticCurveTo(1.5, 1.5, 0, 15); x.quadraticCurveTo(-1.5, 1.5, -15, 0); x.quadraticCurveTo(-1.5, -1.5, 0, -15); x.fill(); });
const PETAL = mkc(32, 32, (x) => { x.translate(16, 16); const g = x.createLinearGradient(-8, -12, 8, 12); g.addColorStop(0, '#fff0f5'); g.addColorStop(0.5, '#ffb7d1'); g.addColorStop(1, '#ec6a97'); x.fillStyle = g; x.shadowColor = 'rgba(0,0,0,.3)'; x.shadowBlur = 3; x.shadowOffsetY = 2; x.beginPath(); x.moveTo(0, -13); x.bezierCurveTo(12, -10, 12, 6, 0, 13); x.bezierCurveTo(-12, 6, -12, -10, 0, -13); x.fill(); });
const init = (el) => { el.setAttribute('data-m', '1'); const cv = document.createElement('canvas'); cv.style.cssText = 'position:absolute;pointer-events:none'; el.insertBefore(cv, el.firstChild); const ty = el.classList.contains('hc-fx-diamond') ? 'd' : (el.classList.contains('hc-fx-storm') ? 's' : 'k'); el.__ms = { cv: cv, p: [], t: 0, ty: ty, pad: el.closest('#hc-fxbar') ? 30 : 90, next: 20, b: null }; };
const step = (el) => { const st = el.__ms, cv = st.cv, P = st.pad; const W = el.offsetWidth, H = el.offsetHeight; const cw = W + P * 2, ch = H + P * 2; if (cv.width !== cw || cv.height !== ch) { cv.width = cw; cv.height = ch; cv.style.width = cw + 'px'; cv.style.height = ch + 'px'; cv.style.left = -P + 'px'; cv.style.top = -P + 'px'; } const x = cv.getContext('2d'); x.clearRect(0, 0, cw, ch); st.t++;
if (st.ty === 'd') { if (st.p.length < 9 && st.t % 10 === 0) st.p.push({ x: P - 10 + Math.random() * (W + 20), y: P - 8 + Math.random() * (H + 16), l: 1, d: 0.018 + Math.random() * 0.02, s: 10 + Math.random() * 16, r: Math.random() * 3 }); x.globalCompositeOperation = 'lighter'; for (let i = st.p.length - 1; i >= 0; i--) { const q = st.p[i]; q.l -= q.d; if (q.l <= 0) { st.p.splice(i, 1); continue; } const a = Math.sin(Math.PI * (1 - q.l)); const sz = q.s * (0.4 + a * 0.8); x.save(); x.translate(q.x, q.y); x.rotate(q.r + st.t * 0.02); x.globalAlpha = a; x.drawImage(STAR, -sz / 2, -sz / 2, sz, sz); x.restore(); } }
else if (st.ty === 's') { if (st.t >= st.next) { let bx = P + W * (0.2 + Math.random() * 0.6); const pts = [[bx, 0]]; const ty = P + H * 0.2; for (let i = 1; i <= 9; i++) { bx += (Math.random() - 0.5) * 34; pts.push([bx, ty * i / 9]); } st.b = { pts: pts, l: 1 }; st.next = st.t + 110 + ((Math.random() * 90) | 0); el.classList.add('hc-flash'); setTimeout(() => el.classList.remove('hc-flash'), 110); } if (st.b) { const fa = st.b.l * (Math.random() < 0.25 ? 0.5 : 1); x.globalCompositeOperation = 'lighter'; x.lineJoin = 'round'; [[10, 0.25, '#7c9cff'], [5, 0.5, '#b8ccff'], [1.8, 1, '#ffffff']].forEach((s) => { x.globalAlpha = s[1] * fa; x.strokeStyle = s[2]; x.lineWidth = s[0]; x.beginPath(); st.b.pts.forEach((p, i) => { if (i) x.lineTo(p[0], p[1]); else x.moveTo(p[0], p[1]); }); x.stroke(); }); st.b.l -= 0.09; if (st.b.l <= 0) st.b = null; } }
else { if (st.p.length < 7 && Math.random() < 0.05) st.p.push({ x: P - 20 + Math.random() * (W + 40), y: -5, vy: 0.5 + Math.random() * 0.6, ph: Math.random() * 6.3, rot: Math.random() * 6.3, vr: (Math.random() - 0.5) * 0.06, s: 12 + Math.random() * 8 }); for (let i = st.p.length - 1; i >= 0; i--) { const q = st.p[i]; q.y += q.vy; q.x += Math.sin(st.t * 0.03 + q.ph) * 0.6; q.rot += q.vr; if (q.y > ch + 10) { st.p.splice(i, 1); continue; } x.save(); x.translate(q.x, q.y); x.rotate(q.rot); x.drawImage(PETAL, -q.s / 2, -q.s / 2, q.s, q.s); x.restore(); } }
x.globalAlpha = 1; };
let raf = 0;
const loop = () => { raf = 0; const els = document.querySelectorAll('.hc-fx[data-m]'); if (!els.length) return; if (!document.hidden) els.forEach((el) => { const r = el.getBoundingClientRect(); if (!el.offsetWidth || r.bottom < -120 || r.top > innerHeight + 120) return; step(el); }); raf = requestAnimationFrame(loop); };
setInterval(() => { document.querySelectorAll('.hc-fx-diamond:not([data-m]),.hc-fx-storm:not([data-m]),.hc-fx-sakura:not([data-m])').forEach(init); if (!raf && document.querySelector('.hc-fx[data-m]')) raf = requestAnimationFrame(loop); }, 400);
}
{
const st = document.createElement('style');
st.textContent = '.hc-scene{display:block;width:232px;max-width:100%;border-radius:16px;overflow:hidden;box-shadow:0 5px 0 rgba(0,0,0,.18),0 10px 18px rgba(0,0,0,.25);cursor:pointer;line-height:0}.hc-scene svg{width:100%;height:auto;display:block}#hc .hc-b:has(.hc-scene),#hc .hc-b.me:has(.hc-scene){background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;padding:2px!important}#hc .hc-b:has(.hc-scene):before,#hc .hc-b:has(.hc-scene):after{display:none!important}.sg-gs{opacity:0;animation:sgw 8s linear both}.sg-bob{animation:sgbob .28s ease-in-out 0s 4,sgbob .28s ease-in-out 5.3s 4}.sg-sl{animation:sgsl 8s linear both}.sg-bub{opacity:0;animation:sgbub 8s linear both}.hc-sc-n .sg-bub{animation-name:sgbubn}.sg-eye{transform-box:fill-box;transform-origin:center;animation:sgeye 8s linear both}.sg-al{animation:sgupl 8s ease-in-out both}.sg-ar{animation:sgupr 8s ease-in-out both}.sg-yw{transform-box:fill-box;transform-origin:center;transform:scaleY(0);animation:sgyw 8s ease-in-out both}.sg-st{animation:sgst 1.4s ease-in-out 0s 5 both}.sg-z{animation:sgz 2s ease-out 6s 3 both}.sg-z2{animation-delay:6.5s}.sg-z3{animation-delay:7s}.sg-tw{animation:sgtw 1.6s ease-in-out 5}.hc-scene.hc-fxold *{animation:none!important}@keyframes sgw{0%{transform:translateX(-120px);opacity:1}13%{transform:translateX(0);opacity:1}66%{transform:translateX(0);opacity:1}78%{transform:translateX(62px);opacity:1}79%,100%{transform:translateX(62px);opacity:0}}@keyframes sgbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}@keyframes sgsl{0%,77%{opacity:0}80%,100%{opacity:1}}@keyframes sgbub{0%,22%{opacity:0;transform:scale(.3)}27%{opacity:1;transform:scale(1.08)}30%{opacity:1;transform:scale(1)}60%{opacity:1;transform:scale(1)}65%,100%{opacity:0;transform:scale(.3)}}@keyframes sgbubn{0%,33%{opacity:0;transform:scale(.3)}38%{opacity:1;transform:scale(1.08)}41%{opacity:1;transform:scale(1)}62%{opacity:1;transform:scale(1)}67%,100%{opacity:0;transform:scale(.3)}}@keyframes sgeye{0%,9%{transform:scaleY(.12)}16%,60%{transform:scaleY(1)}68%,100%{transform:scaleY(.2)}}@keyframes sgupl{0%,13%{transform:rotate(0)}19%,27%{transform:rotate(165deg)}31%,100%{transform:rotate(0)}}@keyframes sgupr{0%,13%{transform:rotate(0)}19%,27%{transform:rotate(-165deg)}31%,100%{transform:rotate(0)}}@keyframes sgyw{0%,14%{transform:scaleY(0)}19%,27%{transform:scaleY(1)}31%,100%{transform:scaleY(0)}}@keyframes sgst{0%{opacity:0;transform:translateY(3px)}50%{opacity:.9}100%{opacity:0;transform:translateY(-4px)}}@keyframes sgz{0%{opacity:0;transform:translate(-5px,9px) scale(.6)}30%{opacity:1}100%{opacity:1;transform:none}}@keyframes sgtw{0%,100%{opacity:.3}50%{opacity:1}}.hc-fx-gm{background:linear-gradient(#ffe082,#ffa726);color:#5d3300;--e:#c77800;--g:0 0 12px #ffb74d99}.hc-fx-gn{background:linear-gradient(#5c6bc0,#1a237e);color:#fff;--e:#0d1440;--g:0 0 12px #7986cb99}.hc-fx-gm span:before{content:"\\2600  "}.hc-fx-gn span:before{content:"\\1F319  "}';
document.head.appendChild(st);
const E2 = (s) => { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
const SK = '#f4bf9e';
const DEFS = '<defs><radialGradient id="sgs" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe9d8"/><stop offset="1" stop-color="#eaa77f"/></radialGradient><linearGradient id="sgh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a35"/><stop offset="1" stop-color="#2b170f"/></linearGradient><linearGradient id="sg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc9de"/><stop offset="1" stop-color="#ec5f95"/></linearGradient><linearGradient id="sg2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a9b2ff"/><stop offset="1" stop-color="#5360c4"/></linearGradient><linearGradient id="sg3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#cdeeff"/><stop offset="1" stop-color="#5bb8ea"/></linearGradient><linearGradient id="sgb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9a0e6"/><stop offset="1" stop-color="#8e3fb0"/></linearGradient><linearGradient id="sgp" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#cbd9ee"/></linearGradient><linearGradient id="sgw" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d89a55"/><stop offset="1" stop-color="#8a5226"/></linearGradient><linearGradient id="sgm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#e2e6f7"/></linearGradient><linearGradient id="sgd1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fdcff"/><stop offset="1" stop-color="#fff1c9"/></linearGradient><linearGradient id="sgd2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121c48"/><stop offset="1" stop-color="#4c3b90"/></linearGradient></defs>';
const hand = (x, y) => '<circle cx="' + x + '" cy="' + y + '" r="3.4" fill="' + SK + '"/>';
const G = (n) => {
  const larm = '<g transform="translate(-12,-44)"><g class="' + (n ? 'sg-al' : 'sg-a0') + '"><path d="M0 0L-3 17" stroke="' + SK + '" stroke-width="5.5" stroke-linecap="round"/>' + hand(-3, 17) + '</g></g>';
  const rarm = n ? '<g transform="translate(12,-44)"><g class="sg-ar"><path d="M0 0L3 17" stroke="' + SK + '" stroke-width="5.5" stroke-linecap="round"/>' + hand(3, 17) + '</g></g>'
    : '<path d="M12 -44L22 -36L23 -43" stroke="' + SK + '" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round" fill="none"/><g transform="translate(23,-44)"><path d="M-6 -6h12v9a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4z" fill="#fff" stroke="#e57373" stroke-width="1"/><path d="M6 -4q5 0 4 4t-4 3" stroke="#e57373" fill="none" stroke-width="1.5"/><ellipse cx="0" cy="-6" rx="6" ry="1.7" fill="#8d5524"/><path class="sg-st" d="M-2 -9q-3 -4 0 -7q3 -3 0 -6" stroke="#b0bec5" stroke-width="1.6" fill="none" stroke-linecap="round"/><path class="sg-st" style="animation-delay:.6s" d="M3 -9q-3 -4 0 -7q3 -3 0 -6" stroke="#b0bec5" stroke-width="1.6" fill="none" stroke-linecap="round"/></g>' + hand(23, -42);
  const cap = n ? '<path d="M-16 -68q16 -28 33 -6z" fill="#5c6bc0"/><circle cx="19" cy="-76" r="3.6" fill="#fff"/>' : '<path d="M-3 -77c-2 -7 7 -9 9 -3" stroke="#3a2016" stroke-width="3" fill="none" stroke-linecap="round"/>';
  return '<g class="sg-bob"><ellipse cx="0" cy="1" rx="17" ry="3" fill="rgba(0,0,0,.2)"/><path d="M-8 -22v17M8 -22v17" stroke="#5bb8ea" stroke-width="8" stroke-linecap="round"/><ellipse cx="-8" cy="-2" rx="6" ry="3.5" fill="#ff8fb3"/><ellipse cx="8" cy="-2" rx="6" ry="3.5" fill="#ff8fb3"/><circle cx="0" cy="-62" r="20" fill="url(#sgh)"/><rect x="-13" y="-50" width="26" height="30" rx="11" fill="url(#' + (n ? 'sg2' : 'sg1') + ')"/><path d="M-6 -44l2 3l3 -1l-1 3l2 3l-3 0l-2 2l-1 -3l-3 -1z" fill="rgba(255,255,255,.7)"/>' + larm + rarm + '<circle cx="0" cy="-62" r="15" fill="url(#sgs)"/><path d="M-16 -64c0 -17 32 -17 32 0c-6 -9 -21 -11 -32 0z" fill="url(#sgh)"/>' + cap + '<g class="sg-eye"><ellipse cx="-6" cy="-62" rx="2.1" ry="2.8" fill="#2b1b17"/><ellipse cx="6" cy="-62" rx="2.1" ry="2.8" fill="#2b1b17"/><circle cx="-5.3" cy="-63" r=".8" fill="#fff"/><circle cx="6.7" cy="-63" r=".8" fill="#fff"/></g><ellipse cx="-10" cy="-57" rx="3" ry="2" fill="#ff8aa5" opacity=".6"/><ellipse cx="10" cy="-57" rx="3" ry="2" fill="#ff8aa5" opacity=".6"/><path d="M-3 -56q3 3 6 0" stroke="#b5524a" fill="none" stroke-width="1.5" stroke-linecap="round"/>' + (n ? '<ellipse class="sg-yw" cx="0" cy="-54" rx="3.2" ry="3.8" fill="#8a2f3c"/>' : '') + '</g>';
};
const BED = '<ellipse cx="172" cy="126" rx="72" ry="4" fill="rgba(0,0,0,.2)"/><rect x="226" y="64" width="10" height="60" rx="4" fill="url(#sgw)"/><rect x="106" y="92" width="8" height="32" rx="3" fill="url(#sgw)"/><rect x="108" y="112" width="128" height="9" rx="3" fill="url(#sgw)"/><rect x="112" y="100" width="116" height="15" rx="6" fill="url(#sgm)"/>';
const SZ = (n) => '<g class="sg-sl"><ellipse cx="207" cy="93" rx="21" ry="9" fill="url(#sgp)"/><ellipse cx="216" cy="90" rx="8" ry="6" fill="url(#sgh)"/><circle cx="206" cy="85" r="12" fill="url(#sgs)"/><path d="M193 83c0 -14 25 -14 25 0c-4 -5 -15 -7 -25 0z" fill="url(#sgh)"/>' + (n ? '<path d="M193 80q12 -20 26 -4z" fill="#5c6bc0"/><circle cx="221" cy="72" r="3.2" fill="#fff"/>' : '') + '<path d="M199 86q2.5 2.5 5 0M208 86q2.5 2.5 5 0" stroke="#2b1b17" stroke-width="1.4" fill="none" stroke-linecap="round"/><ellipse cx="198" cy="90" rx="2.6" ry="1.7" fill="#ff8aa5" opacity=".6"/><ellipse cx="214" cy="90" rx="2.6" ry="1.7" fill="#ff8aa5" opacity=".6"/><path d="M204 91q2 1.6 4 0" stroke="#b5524a" fill="none" stroke-width="1.2" stroke-linecap="round"/><path d="M116 103c0 -12 6 -17 15 -17h50c8 0 14 4 14 13v16h-79z" fill="url(#sgb)"/><path d="M118 104h76" stroke="rgba(255,255,255,.5)" stroke-width="3" stroke-linecap="round"/><g fill="' + (n ? '#c5cbff' : '#7e57c2') + '" font-family="Poppins,sans-serif" font-weight="800"><text class="sg-z" x="214" y="68" font-size="9">z</text><text class="sg-z sg-z2" x="223" y="55" font-size="12">z</text><text class="sg-z sg-z3" x="230" y="40" font-size="15">z</text></g></g>';
const BG = (n) => n ? '<rect width="240" height="140" fill="url(#sgd2)"/><path d="M214 12a9 9 0 1 0 8 13a7 7 0 1 1 -8 -13z" fill="#fff3b0"/><g fill="#fff"><circle class="sg-tw" cx="150" cy="16" r="1.4"/><circle class="sg-tw" style="animation-delay:.5s" cx="180" cy="30" r="1.2"/><circle class="sg-tw" style="animation-delay:1s" cx="120" cy="38" r="1.5"/><circle class="sg-tw" style="animation-delay:.3s" cx="30" cy="8" r="1.2"/><circle class="sg-tw" style="animation-delay:.8s" cx="95" cy="10" r="1.3"/></g><rect y="121" width="240" height="19" fill="#2a2766"/>'
  : '<rect width="240" height="140" fill="url(#sgd1)"/><circle cx="212" cy="24" r="17" fill="#ffe27a" opacity=".45"/><circle cx="212" cy="24" r="10" fill="#ffd54f"/><ellipse cx="150" cy="22" rx="16" ry="6" fill="#fff" opacity=".85"/><ellipse cx="162" cy="18" rx="10" ry="6" fill="#fff" opacity=".85"/><rect y="121" width="240" height="19" fill="#f3d3a2"/>';
window.__sgdefs = DEFS; const _fh = window.fxHtml;
window.fxHtml = function (f, mid, created) {
  if (f.id !== 'gm' && f.id !== 'gn') return _fh(f, mid, created);
  const n = f.id === 'gn';
  const t = String(f.text || '').slice(0, 22);
  const w = Math.round(Math.max(54, t.length * 6.3 + 20));
  const cx = Math.min(Math.max(60, w / 2 + 4), 236 - w / 2);
  const old = (created && Date.now() - new Date(created).getTime() > 9000) ? ' hc-fxold' : '';
  const tip = 60 - cx;
  return '<div class="hc-scene hc-sc-' + (n ? 'n' : 'm') + old + '"><svg viewBox="0 0 240 140" xmlns="http://www.w3.org/2000/svg">' + DEFS + BG(n) + BED + SZ(n) + '<g transform="translate(60,118)"><g class="sg-gs">' + G(n) + '</g></g><g transform="translate(' + cx + ',38)"><g class="sg-bub"><rect x="' + (-w / 2) + '" y="-29" width="' + w + '" height="22" rx="11" fill="#fff" stroke="#e0e0e0"/><path d="M' + (tip - 5) + ' -8L' + tip + ' 0L' + (tip + 5) + ' -8z" fill="#fff"/><text x="0" y="-17.5" text-anchor="middle" font-size="11" font-weight="700" fill="#5d4037" font-family="Poppins,sans-serif">' + E2(t) + '</text></g></g></svg></div>';
};
document.addEventListener('click', (e) => { const s = e.target.closest && e.target.closest('.hc-scene'); if (!s) return; s.classList.add('hc-fxold'); void s.offsetWidth; s.classList.remove('hc-fxold'); });
}
{
const st = document.createElement('style');
st.textContent = '#hc-msgs{overflow-x:hidden!important}.hc-stk{display:block;width:132px;border-radius:20px;overflow:hidden;box-shadow:0 4px 0 rgba(0,0,0,.18),0 8px 14px rgba(0,0,0,.22);cursor:pointer;line-height:0}#hc-emo .hc-stk{width:104px}.hc-stk svg{width:100%;height:auto;display:block}#hc .hc-b:has(.hc-stk),#hc .hc-b.me:has(.hc-stk){background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;padding:2px!important}#hc .hc-b:has(.hc-stk):before,#hc .hc-b:has(.hc-stk):after{display:none!important}.hc-stk.hc-fxold *{animation:none!important}.kf,.ktw,.kpu2,.kpg,.ktr,.kfd,.kfl{transform-box:fill-box;transform-origin:center}.ka-b{animation:kab .6s ease-in-out 4}.ka-j{animation:kaj .7s ease-in-out 3}.ka-sh{animation:kash .12s linear 14}.ka-sw{animation:kasw 1.2s ease-in-out 3}.ka-dn{animation:kadn .5s ease-in-out 6}.ka-lf{animation:kalf .9s ease-in-out 3}.ka-pu{animation:kapu 2.4s ease-in-out 2}.kpg{animation:kpg 2.4s ease-in-out 2}.kwv{animation:kwv .5s ease-in-out 6}.kf{animation:kf 2.2s ease-out 3 both}.kfd{animation:kfd 1.2s linear 4 both}.ktw{animation:ktw 1.4s ease-in-out 3}.kpu2{animation:kpu2 .8s ease-in-out 4}.ktr{animation:ktr 1.1s ease-in 4}@keyframes kab{0%,100%{transform:translateY(0)}50%{transform:translateY(-5px)}}@keyframes kaj{0%,100%{transform:translateY(0) scale(1,1)}20%{transform:scale(1.06,.92)}50%{transform:translateY(-12px) scale(.96,1.05)}}@keyframes kash{0%,100%{transform:translateX(0) rotate(0)}25%{transform:translateX(-1.5px) rotate(-2deg)}75%{transform:translateX(1.5px) rotate(2deg)}}@keyframes kasw{0%,100%{transform:rotate(-3deg)}50%{transform:rotate(3deg)}}@keyframes kadn{0%,100%{transform:rotate(-6deg)}50%{transform:rotate(6deg) translateY(-5px)}}@keyframes kalf{0%,100%{transform:translateY(0)}50%{transform:translateY(6px)}}@keyframes kapu{0%,100%{transform:rotate(0)}30%{transform:rotate(-5deg)}46%{transform:rotate(6deg) translateY(2px)}60%{transform:rotate(3deg)}}@keyframes kpg{0%,30%{transform:scale(1)}48%,60%{transform:scale(3.6)}78%,100%{transform:scale(1)}}@keyframes kwv{0%,100%{transform:rotate(-12deg)}50%{transform:rotate(14deg)}}@keyframes kf{0%{opacity:0;transform:translateY(8px) scale(.6)}25%{opacity:1}100%{opacity:0;transform:translateY(-18px) scale(1.1)}}@keyframes kfd{0%{opacity:0;transform:translateY(-14px)}20%{opacity:1}100%{opacity:1;transform:translateY(16px)}}@keyframes ktw{0%,100%{opacity:.4;transform:scale(.7)}50%{opacity:1;transform:scale(1.15)}}@keyframes kpu2{0%,100%{transform:scale(1)}50%{transform:scale(1.3)}}@keyframes ktr{0%{opacity:0;transform:translateY(0)}30%{opacity:1}100%{opacity:0;transform:translateY(10px)}}#kck{position:fixed;left:0;top:0;width:100%;height:100%;z-index:99999;pointer-events:none;animation:kck 3.6s forwards}@keyframes kck{0%,78%{opacity:1}100%{opacity:0}}.kcr{stroke-dasharray:1;stroke-dashoffset:1;animation:kcd .3s ease-out forwards}@keyframes kcd{to{stroke-dashoffset:0}}.kfl{animation:kfla .4s ease-out forwards}@keyframes kfla{0%{opacity:.95;transform:scale(1)}100%{opacity:0;transform:scale(14)}}.kshake{animation:kshk .5s linear}@keyframes kshk{0%,100%{transform:none}10%{transform:translate(-6px,3px) rotate(-.6deg)}25%{transform:translate(6px,-4px) rotate(.6deg)}40%{transform:translate(-5px,-3px)}55%{transform:translate(4px,4px)}70%{transform:translate(-3px,2px)}85%{transform:translate(2px,-2px)}}';
document.head.appendChild(st);
const gd = document.createElement('div');
gd.innerHTML = '<svg width="0" height="0" style="position:absolute">' + (window.__sgdefs || '') + '<defs><radialGradient id="kS" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#ffe9d8"/><stop offset="1" stop-color="#eaa77f"/></radialGradient><linearGradient id="kH" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#7a4a35"/><stop offset="1" stop-color="#2b170f"/></linearGradient></defs></svg>';
document.body.prepend(gd);
const SK = '#f4bf9e';
const HRT = 'M0 3c-5-4-7-6-3.5-8.5c2-1.2 3.5.4 3.5 1.6c0-1.2 1.5-2.8 3.5-1.6c3.5 2.5 1.5 4.5-3.5 8.5z';
const HP = (x, y) => '<path transform="translate(' + x + ',' + y + ') scale(.6)" d="' + HRT + '" fill="#ff3d71"/>';
const O = '<ellipse cx="-6" cy="-62" rx="2.1" ry="2.8" fill="#2b1b17"/><ellipse cx="6" cy="-62" rx="2.1" ry="2.8" fill="#2b1b17"/><circle cx="-5.3" cy="-63" r=".8" fill="#fff"/><circle cx="6.7" cy="-63" r=".8" fill="#fff"/>';
const CL = '<path d="M-9 -61q3 -4 6 0M3 -61q3 -4 6 0" stroke="#2b1b17" stroke-width="1.6" fill="none" stroke-linecap="round"/>';
const ST = (d) => '<path d="' + d + '" stroke="#b5524a" fill="none" stroke-width="1.5" stroke-linecap="round"/>';
const FACE = {
  s: O + ST('M-3 -56q3 3 6 0'),
  h: CL + '<path d="M-5 -57q5 8 10 0z" fill="#8a2f3c"/>',
  l: HP(-6, -62) + HP(6, -62) + ST('M-3 -56q3 3 6 0'),
  c: O + '<path d="M-10 -67q4 -3 7 -1M10 -67q-4 -3 -7 -1" stroke="#3a2016" stroke-width="1.5" fill="none"/>' + ST('M-4 -53q4 -4 8 0') + '<ellipse class="ktr" cx="-8" cy="-58" rx="1.6" ry="2.4" fill="#4fc3f7"/><ellipse class="ktr" style="animation-delay:.5s" cx="8" cy="-58" rx="1.6" ry="2.4" fill="#4fc3f7"/>',
  a: O + '<path d="M-11 -68l8 3M11 -68l-8 3" stroke="#3a2016" stroke-width="2" stroke-linecap="round"/>' + ST('M-4 -53q4 -3 8 0') + '<ellipse cx="-10" cy="-57" rx="3" ry="2" fill="#ff5252" opacity=".6"/><ellipse cx="10" cy="-57" rx="3" ry="2" fill="#ff5252" opacity=".6"/>',
  k: '<circle cx="-6" cy="-62" r="3.6" fill="#fff" stroke="#2b1b17"/><circle cx="6" cy="-62" r="3.6" fill="#fff" stroke="#2b1b17"/><circle cx="-6" cy="-62" r="1.5" fill="#2b1b17"/><circle cx="6" cy="-62" r="1.5" fill="#2b1b17"/><ellipse cx="0" cy="-54" rx="3" ry="4" fill="#8a2f3c"/>',
  z: '<path d="M-9 -62q3 2 6 0M3 -62q3 2 6 0" stroke="#2b1b17" stroke-width="1.5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-55" rx="1.8" ry="2.2" fill="#8a2f3c"/>',
  t: '<g transform="translate(1.5,-1.5)">' + O + '</g><path d="M-10 -69l6 -2" stroke="#3a2016" stroke-width="1.5" stroke-linecap="round"/>' + ST('M-2 -55h5'),
  w: '<ellipse cx="-6" cy="-62" rx="2.1" ry="2.8" fill="#2b1b17"/><path d="M3 -61q3 -4 6 0" stroke="#2b1b17" stroke-width="1.6" fill="none" stroke-linecap="round"/>' + ST('M-3 -56q3 3 6 0'),
  y: '<rect x="-12" y="-66" width="10" height="7" rx="2.5" fill="#1c1c1c"/><rect x="2" y="-66" width="10" height="7" rx="2.5" fill="#1c1c1c"/><path d="M-2 -63h4" stroke="#1c1c1c" stroke-width="1.5"/><path d="M-10 -65l3 0" stroke="rgba(255,255,255,.5)" stroke-width="1"/>' + ST('M-3 -55q4 3 7 -1'),
  g: CL + '<path d="M-6 -58h12q-1 9 -6 9t-6 -9z" fill="#8a2f3c"/><ellipse cx="0" cy="-52" rx="3" ry="1.8" fill="#ff8a9b"/>',
  u: CL + ST('M-4 -56q4 4 8 0') + '<ellipse cx="2" cy="-52.5" rx="2.2" ry="2.8" fill="#ff6f8f"/>',
  i: O + '<circle cx="0" cy="-62" r="15" fill="#9be36d" opacity=".4"/>' + ST('M-5 -54q2 -3 3.3 0t3.3 0t3.3 0') + '<path d="M2 -55l9 3" stroke="#eceff1" stroke-width="2.4" stroke-linecap="round"/><circle cx="11" cy="-52" r="2" fill="#e53935"/>',
  m: CL + '<ellipse cx="0" cy="-55" rx="2" ry="2.5" fill="#e8506a"/>'
};
const HEAD = {
  h: '<path d="M-9 -74l9 -20l9 20z" fill="#ff5252"/><path d="M-5 -82l10 0" stroke="#ffd54f" stroke-width="2"/><circle cx="0" cy="-95" r="3" fill="#ffd54f"/>',
  p: '<path d="M-17 -62a17 17 0 0 1 34 0" stroke="#37474f" stroke-width="3.5" fill="none"/><rect x="-20" y="-64" width="6" height="11" rx="3" fill="#ff5252"/><rect x="14" y="-64" width="6" height="11" rx="3" fill="#ff5252"/>',
  n: '<path d="M-16 -68q16 -28 33 -6z" fill="#5c6bc0"/><circle cx="19" cy="-76" r="3.6" fill="#fff"/>',
  g: '<circle cx="-6" cy="-62" r="5" fill="rgba(255,255,255,.3)" stroke="#333" stroke-width="1.4"/><circle cx="6" cy="-62" r="5" fill="rgba(255,255,255,.3)" stroke="#333" stroke-width="1.4"/><path d="M-1 -62h2" stroke="#333" stroke-width="1.4"/>',
  b: '<path d="M-15 -69q15 -8 30 0" stroke="#e53935" stroke-width="3.5" fill="none"/>'
};
const GL = (cls) => '<g' + (cls ? ' class="' + cls + '"' : '') + '><circle cx="0" cy="19" r="7" fill="#e53935"/><circle cx="-2.4" cy="16.6" r="2.6" fill="rgba(255,255,255,.5)"/><rect x="-5" y="11" width="10" height="4" rx="1.5" fill="#fff"/></g>';
const PR = (p, side) => {
  if (!p) return '';
  if (p === 'glove') return GL(side === 'r' ? 'kpg' : '');
  if (p.indexOf('bag:') === 0) return '<path d="M-3 18q0 -5 6 0" stroke="#555" fill="none"/><rect x="-7" y="18" width="14" height="15" rx="2" fill="' + p.slice(4) + '"/><path d="M-7 22h14" stroke="rgba(255,255,255,.4)"/>';
  return { cup: '<path d="M-5 12h10v8a3.5 3.5 0 0 1 -3.5 3.5h-3a3.5 3.5 0 0 1 -3.5 -3.5z" fill="#fff" stroke="#e57373"/><path d="M5 14q4 0 3 3.5t-3 2" stroke="#e57373" fill="none" stroke-width="1.4"/><ellipse cx="0" cy="12" rx="5" ry="1.4" fill="#8d5524"/>',
    phone: '<rect x="-4" y="14" width="8" height="14" rx="2" fill="#263238"/><rect x="-3" y="16" width="6" height="9" fill="#4fc3f7"/>',
    burger: '<path d="M-8 17a8 7 0 0 1 16 0z" fill="#ffa726"/><rect x="-8" y="17" width="16" height="2" fill="#66bb6a"/><rect x="-8" y="19" width="16" height="3" fill="#6d4c41"/><rect x="-8" y="22" width="16" height="3" rx="1.5" fill="#ffb74d"/>',
    thumb: '<rect x="2" y="12" width="7" height="4.4" rx="2.2" fill="' + SK + '"/><circle cx="0" cy="18" r="4.6" fill="' + SK + '"/>',
    case: '<path d="M-3 18v-4h6v4" stroke="#444" fill="none"/><rect x="-9" y="18" width="18" height="14" rx="2" fill="#8d6e63"/><path d="M-9 25h18" stroke="#5d4037"/>' }[p] || '';
};
const SC = {
  heart: '<g transform="translate(0,-94) scale(2.6)"><path class="kpu2" d="' + HRT + '" fill="#ff3d71"/></g>',
  laptop: '<rect x="-20" y="-36" width="40" height="22" rx="3" fill="#cfd8dc"/><rect x="-17" y="-34" width="34" height="16" rx="2" fill="#263238"/><path d="M-13 -30h14M-13 -26h22M-13 -22h10" stroke="#4fc3f7" stroke-width="1.4"/>',
  book: '<rect x="-13" y="-42" width="26" height="19" rx="2" fill="#42a5f5"/><path d="M0 -42v19" stroke="#1565c0" stroke-width="1.5"/><path d="M-9 -37h6M3 -37h6M-9 -33h6M3 -33h6" stroke="#fff" stroke-width="1"/>',
  bar: '<rect x="-34" y="-55.5" width="68" height="3" fill="#90a4ae"/><rect x="-40" y="-65" width="8" height="21" rx="2" fill="#37474f"/><rect x="32" y="-65" width="8" height="21" rx="2" fill="#37474f"/>',
  umb: '<path d="M-28 -84a28 24 0 0 1 56 0z" fill="#ef5350"/><path d="M0 -84v38" stroke="#5d4037" stroke-width="2"/><path d="M-9 -84a9 24 0 0 1 0 0" stroke="#fff" opacity=".4"/>',
  balloon: '<path d="M21 -60q-4 -14 6 -26" stroke="#999" fill="none"/><ellipse cx="28" cy="-98" rx="11" ry="14" fill="#ff5c8a"/><ellipse cx="24" cy="-103" rx="3" ry="5" fill="rgba(255,255,255,.5)"/>'
};
const CL5 = ['#ff5252', '#ffd54f', '#4fc3f7', '#69f0ae', '#ba68c8', '#ff9800', '#f06292'];
const SYM = { h: () => '<path d="' + HRT + '" fill="#ff4d79"/>', s: () => '<path d="M0 -5l1.5 3.3l3.6.4l-2.7 2.4l.8 3.5l-3.2 -1.8l-3.2 1.8l.8 -3.5l-2.7 -2.4l3.6 -.4z" fill="#ffd54f"/>', r: () => '<path d="M0 0l-2 7" stroke="#4fc3f7" stroke-width="1.5" stroke-linecap="round"/>', n: () => '<ellipse rx="2.6" ry="2" fill="#7e57c2"/><path d="M2.4 0v-9l4 1.5" stroke="#7e57c2" stroke-width="1.5" fill="none"/>', c: (i) => '<rect x="-2" y="-1" width="4" height="2.4" rx=".6" fill="' + CL5[i % 7] + '"/>', z: () => '<text font-size="10" font-weight="800" fill="#7e57c2" font-family="Poppins,sans-serif">z</text>', q: () => '<text font-size="15" font-weight="800" fill="#e65100" font-family="Poppins,sans-serif">?</text>', e: () => '<path d="M0 0v-8" stroke="#ff9800" stroke-width="2.2" stroke-linecap="round"/>', p: () => '<circle r="4" fill="#ff7043" opacity=".85"/>', d: () => '<path d="M0 -5c3 4 4 6 4 8a4 4 0 0 1 -8 0c0 -2 1 -4 4 -8z" fill="#4fc3f7"/>' };
const DC = { h: ['h', 'kf', [[18, 50, 0], [100, 60, .5], [26, 30, 1], [96, 34, 1.4]]], s: ['s', 'ktw', [[18, 20, 0], [102, 24, .4], [100, 74, .8], [14, 70, 1.1]]], r: ['r', 'kfd', [[20, 8, 0], [45, 4, .3], [75, 10, .6], [100, 6, .2], [32, 22, .9], [88, 24, .5]]], n: ['n', 'kf', [[20, 60, 0], [100, 50, .6], [28, 34, 1.2]]], c: ['c', 'kfd', [[14, 10, 0], [34, 6, .3], [56, 12, .6], [80, 5, .2], [104, 10, .8], [24, 26, 1], [94, 28, .4]]], z: ['z', 'kf', [[80, 50, 0], [88, 38, .6], [96, 24, 1.2]]], q: ['q', 'ktw', [[88, 30, 0], [24, 34, .5]]], e: ['e', 'kpu2', [[20, 36, 0, -50], [100, 36, 0, 50], [16, 60, 0, -80], [104, 60, 0, 80]]], p: ['p', 'kpu2', [[26, 34, 0], [96, 34, .3], [20, 46, .6]]], d: ['d', 'ktr', [[30, 46, 0], [90, 46, .5]]] };
const dec = (t) => { const d = DC[t]; if (!d) return ''; return d[2].map((p, i) => '<g transform="translate(' + p[0] + ',' + p[1] + ')' + (p[3] ? ' rotate(' + p[3] + ')' : '') + '"><g class="' + d[1] + '" style="animation-delay:' + p[2] + 's">' + SYM[d[0]](i) + '</g></g>').join(''); };
const CFG = [
['khi','Hi!','#ffe59a','#ffb36b',0,'h','#ec5f95',0,150,'','','','','s','b+wv'],
['kbye','Bye!','#a8e0ff','#e3f6ff',1,'s','#43a047',0,150,'','','','','x','sw+wv'],
['kloveyou','Love you','#ffc1d9','#ff8fb3',0,'l','#e91e63',140,140,'','','','heart','h','b'],
['kthanks','Thanks','#d7f5d0','#9be3a4',1,'h','#2e7d32',-35,-35,'','','','','s','sw'],
['ksorry','Sorry','#e1e5f2','#b9c2de',0,'c','#7986cb',-35,-35,'','','','','d','sh'],
['kbirthday','Birthday','#ffd1e8','#ffa6c9',1,'g','#ff7043',150,150,'','','h','','c','j'],
['kcongrats','Congrats','#fff0a8','#ffc94d',0,'g','#8e24aa',150,150,'','','','','c','j'],
['kluck','Good luck','#c8f7dc','#7fe3a8',1,'w','#00897b',0,90,'','thumb','','','s','b'],
['kmiss','Miss you','#e4d7ff','#b9a4f2',0,'c','#5e35b1',0,70,'','phone','','','h','sw'],
['keat','Hungry','#ffe0b2','#ffb74d',1,'u','#f4511e',0,75,'','burger','','','x','b'],
['kchai','Chai?','#ffe9c7','#e8b87a',0,'s','#fb8c00',0,70,'','cup','','','x','sw'],
['ksleep','Sleepy','#cfd8ff','#8e9bdc',1,'z','#3949ab',0,0,'','','n','','z','sw'],
['kangry','Angry','#ffb3a7','#ff6f61',0,'a','#c62828',25,25,'','','','','p','sh'],
['kcry','Crying','#bfe3ff','#7fbfef',1,'c','#1e88e5',55,55,'','','','','d','sh'],
['klol','LOL','#fff3a0','#ffd23f',0,'g','#ff7043',40,40,'','','','','d','j'],
['kshock','OMG','#ffd9a8','#ff9a5a',1,'k','#6d4c41',120,120,'','','','','e','j'],
['kthink','Hmm','#e0f2ff','#a7d3f5',0,'t','#00acc1',0,150,'','','','','q','sw'],
['kok','OK!','#d6f5c2','#8fdc6d',1,'y','#455a64',0,90,'','thumb','','','s','b'],
['kbusy','Busy','#e0e7ee','#b0bec5',0,'t','#ef6c00',-20,-20,'','','','laptop','x','b'],
['kstudy','Study','#fff0c2','#f5d27a',1,'s','#5c6bc0',-10,-10,'','','g','book','s','sw'],
['kgym','Gym','#ffd0d0','#ff8c8c',1,'a','#212121',120,120,'','','','bar','p','lf'],
['kdance','Dance','#f3c9ff','#c97bf0',0,'h','#e91e63',150,60,'','','','','n','dn'],
['kmusic','Music','#c9f0ff','#6fd0f5',1,'h','#7e57c2',0,0,'','','p','','n','b'],
['kparty','Party','#ffc9e0','#ff8bd0',0,'g','#00bcd4',50,150,'','','h','balloon','c','j'],
['kshop','Shopping','#ffe0f0','#ffa8d8',0,'h','#ab47bc',30,30,'bag:#ff7043','bag:#26a69a','','','h','sw'],
['ktravel','Travel','#bfe9ff','#79c6f2',1,'s','#ff7043',0,25,'','case','','','x','b'],
['krain','Rain','#b7c9de','#7f98b5',0,'s','#ffca28',0,0,'','','','umb','r','sw'],
['ksick','Sick','#d8f0c4','#a3d977',1,'i','#78909c',20,20,'','','','','x','sh'],
['kkiss','Kiss','#ffd0dd','#ff93b0',0,'m','#ec407a',0,120,'','','','','h','b'],
['kboxing','Boxing','#ffd1c4','#f2745c',0,'a','#d32f2f',55,55,'glove','glove','b','','x','pu']];
const CF = {}; CFG.forEach((c) => { CF[c[0]] = c; });
window.__stkList = [['gm', 'Good Morning'], ['gn', 'Good Night']].concat(CFG.map((c) => [c[0], c[1]]));
const arm = (side, r, prop, wv) => { const s = side === 'l' ? -1 : 1; return '<g transform="translate(' + (s * 12) + ',-44)"><g' + (wv ? ' class="kwv"' : '') + '><g transform="rotate(' + (-s * r) + ')"><path d="M0 0v17" stroke="' + SK + '" stroke-width="5.5" stroke-linecap="round"/><circle cx="0" cy="18" r="3.4" fill="' + SK + '"/>' + PR(prop, side) + '</g></g></g>'; };
const char = (c) => {
  const boy = c[4], an = c[14].split('+');
  const hair = boy ? '<path d="M-16 -64c-3 -18 35 -18 32 0c-4 -6 -10 -9 -16 -9s-12 3 -16 9z" fill="url(#kH)"/><path d="M-3 -78c-2 -5 7 -7 9 -2" stroke="#3a2016" stroke-width="3" fill="none" stroke-linecap="round"/>' : '<path d="M-16 -64c0 -17 32 -17 32 0c-6 -9 -21 -11 -32 0z" fill="url(#kH)"/>';
  return '<g class="kc ka-' + an[0] + '"><ellipse cx="0" cy="1" rx="17" ry="3" fill="rgba(0,0,0,.2)"/><path d="M-8 -22v17M8 -22v17" stroke="' + (boy ? '#4a5d8a' : '#5c6bc0') + '" stroke-width="8" stroke-linecap="round"/><ellipse cx="-8" cy="-2" rx="6" ry="3.5" fill="' + (boy ? '#eceff1' : '#ff8fb3') + '"/><ellipse cx="8" cy="-2" rx="6" ry="3.5" fill="' + (boy ? '#eceff1' : '#ff8fb3') + '"/>' + (boy ? '' : '<circle cx="0" cy="-62" r="20" fill="url(#kH)"/>') + '<rect x="-13" y="-50" width="26" height="30" rx="11" fill="' + c[6] + '"/><path d="M-13 -38a11 11 0 0 1 11 -12h4a11 11 0 0 1 4 1q-12 2 -19 11z" fill="rgba(255,255,255,.3)"/><path d="M-13 -30a11 11 0 0 0 11 10h4a11 11 0 0 0 9 -6q-10 4 -24 -4z" fill="rgba(0,0,0,.14)"/>' + (SC[c[12]] || '') + '<circle cx="0" cy="-62" r="15" fill="url(#kS)"/><ellipse cx="-5" cy="-70" rx="5" ry="3" fill="rgba(255,255,255,.35)"/>' + hair + '<ellipse cx="-10" cy="-57" rx="3" ry="2" fill="#ff8aa5" opacity=".5"/><ellipse cx="10" cy="-57" rx="3" ry="2" fill="#ff8aa5" opacity=".5"/>' + FACE[c[5]] + (HEAD[c[11]] || '') + arm('l', c[7], c[9], 0) + arm('r', c[8], c[10], an[1] === 'wv') + '</g>';
};
const _fp = window.fxParse;
window.fxParse = function (b) { const r = _fp(b); if (r) return r; const m = /^~fx:(k[a-z]+)~([\s\S]*)$/.exec(String(b || '')); return m && CF[m[1]] ? { id: m[1], text: m[2] } : null; };
const _f2 = window.fxHtml;
const fired = new Set();
window.fxHtml = function (f, mid, created) {
  const c = CF[f.id]; if (!c) return _f2(f, mid, created);
  const old = !!(created && Date.now() - new Date(created).getTime() > 9000);
  if (f.id === 'kboxing' && !old && String(mid).indexOf('stk-') !== 0 && !fired.has(mid)) { fired.add(mid); setTimeout(() => window.__crack(mid), 1150); }
  return '<div class="hc-stk' + (old ? ' hc-fxold' : '') + '" style="background:linear-gradient(' + c[2] + ',' + c[3] + ')"><svg viewBox="0 0 120 130" xmlns="http://www.w3.org/2000/svg">' + dec(c[13]) + '<g transform="translate(60,104) scale(.92)">' + char(c) + '</g><text x="60" y="125" text-anchor="middle" font-size="12" font-weight="800" fill="#37474f" stroke="#fff" stroke-width="3.2" style="paint-order:stroke" font-family="Poppins,sans-serif">' + c[1] + '</text></svg></div>';
};
window.__crack = (mid) => { try {
  const old = document.getElementById('kck'); if (old) old.remove();
  const el = /^[\w-]+$/.test(String(mid)) ? document.querySelector('[data-mid="' + mid + '"] .hc-stk') : null;
  const W = innerWidth, H = innerHeight; let cx = W / 2, cy = H / 2;
  if (el) { const r = el.getBoundingClientRect(); cx = r.left + r.width * 0.6; cy = r.top + r.height * 0.45; }
  const rnd = (a, b) => a + Math.random() * (b - a), N = 11, K = 8, P = [];
  for (let i = 0; i < N; i++) { let a = i * 6.2832 / N + rnd(-.2, .2), x = cx, y = cy; const L = Math.max(W, H) * rnd(.45, .9), pts = [[x, y]]; for (let k = 1; k <= K; k++) { a += rnd(-.28, .28); const s = L / K * (k < 3 ? .55 : 1); x += Math.cos(a) * s; y += Math.sin(a) * s; pts.push([x, y]); } P.push(pts); }
  const poly = (pts) => pts.map((p, j) => (j ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('');
  const paths = [];
  P.forEach((pts) => { paths.push([poly(pts), 0]); if (Math.random() < .7) { const b = pts[3 + ((Math.random() * 3) | 0)]; let a = rnd(0, 6.28), x = b[0], y = b[1]; const q = [[x, y]]; for (let k = 0; k < 4; k++) { a += rnd(-.4, .4); x += Math.cos(a) * rnd(14, 40); y += Math.sin(a) * rnd(14, 40); q.push([x, y]); } paths.push([poly(q), .12]); } });
  [2, 3, 5].forEach((k) => { for (let i = 0; i < N; i++) if (Math.random() < .75) paths.push([poly([P[i][k], P[(i + 1) % N][k]]), .04 * k]); });
  let sh = ''; for (let i = 0; i < N; i++) if (Math.random() < .5) { const a = P[i][3], b = P[(i + 1) % N][3], c = P[i][1]; sh += '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + 'L' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + 'L' + c[0].toFixed(1) + ' ' + c[1].toFixed(1) + 'z" fill="rgba(255,255,255,.08)"/>'; }
  const lay = (w, col, op) => paths.map((p) => '<path class="kcr" pathLength="1" style="animation-delay:' + p[1] + 's" d="' + p[0] + '" stroke="' + col + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round" fill="none" opacity="' + op + '"/>').join('');
  const d = document.createElement('div'); d.id = 'kck';
  d.innerHTML = '<svg width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '"><rect width="' + W + '" height="' + H + '" fill="rgba(255,255,255,.05)"/>' + sh + lay(3.6, 'rgba(0,0,0,.5)', 1) + lay(1.5, 'rgba(255,255,255,.95)', 1) + lay(.6, '#bfe6ff', .9) + '<circle class="kfl" cx="' + cx + '" cy="' + cy + '" r="10" fill="rgba(255,255,255,.9)"/></svg>';
  document.body.appendChild(d); setTimeout(() => d.remove(), 3700);
  const h = document.getElementById('hc') || document.body; h.classList.remove('kshake'); void h.offsetWidth; h.classList.add('kshake'); setTimeout(() => h.classList.remove('kshake'), 520);
  if (navigator.vibrate) navigator.vibrate([60, 30, 140]);
} catch (e) {} };
document.addEventListener('click', (e) => { const s = e.target.closest && e.target.closest('.hc-stk'); if (!s || !s.closest('#hc-msgs')) return; s.classList.add('hc-fxold'); void s.offsetWidth; s.classList.remove('hc-fxold'); if (s.querySelector('.kpg')) { const b = s.closest('[data-mid]'); setTimeout(() => window.__crack(b ? b.getAttribute('data-mid') : ''), 1150); } });
}
{
const st = document.createElement('style');
st.textContent = '.hc-mg{position:relative;display:block;width:224px;max-width:100%;border-radius:20px;overflow:hidden;box-shadow:0 4px 0 rgba(0,0,0,.2),0 9px 16px rgba(0,0,0,.25);line-height:1.3;user-select:none;-webkit-user-select:none}#hc .hc-b:has(.hc-mg),#hc .hc-b.me:has(.hc-mg){background:transparent!important;background-image:none!important;box-shadow:none!important;border:0!important;padding:2px!important}#hc .hc-b:has(.hc-mg):before,#hc .hc-b:has(.hc-mg):after{display:none!important}.hc-scr,.hc-fog{height:96px}.hc-scr{background:radial-gradient(circle at 30% 20%,#fff3b0,#ffc83d 55%,#f59e0b)}.hc-fog{background:linear-gradient(160deg,#6ec6ff,#d9f1ff)}.hc-scr-t,.hc-fog-t{position:absolute;left:0;top:0;right:0;bottom:0;display:flex;align-items:center;justify-content:center;padding:10px 14px;text-align:center;font:800 16px Poppins,system-ui,sans-serif;word-break:break-word}.hc-scr-t{color:#6b3a00;text-shadow:0 1px 0 rgba(255,255,255,.6)}.hc-fog-t{color:#0b3a66;text-shadow:0 1px 0 rgba(255,255,255,.5)}.hc-scr-c,.hc-fog-c{position:absolute;left:0;top:0;width:100%;height:100%;touch-action:none;cursor:crosshair;transition:opacity .5s}.hc-scr.done .hc-scr-c,.hc-fog.done .hc-fog-c{opacity:0;pointer-events:none}.hc-pt{position:absolute;left:50%;top:50%;width:8px;height:8px;border-radius:50%;pointer-events:none;animation:hcpt .8s ease-out forwards}@keyframes hcpt{to{transform:translate(var(--dx),var(--dy)) scale(.2);opacity:0}}.hc-tcap{padding:12px 14px;background:linear-gradient(160deg,#2b2f6b,#12143a);color:#fff;display:flex;gap:12px;align-items:center;min-height:84px}.hc-tcap svg{flex:0 0 40px;width:40px;height:48px;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}.hc-tcap-b{flex:1;min-width:0}.hc-tcap-h{font:700 11px Poppins,system-ui,sans-serif;letter-spacing:.08em;text-transform:uppercase;color:#ffd54f}.hc-tcap-c{font:800 18px Poppins,system-ui,sans-serif;margin-top:2px;font-variant-numeric:tabular-nums}.hc-tcap-d{font:500 11px Poppins,system-ui,sans-serif;opacity:.75;margin-top:2px}.hc-tcap-m{display:none;font:700 15px Poppins,system-ui,sans-serif;word-break:break-word;margin-top:4px}.hc-tcap .shk{transition:transform .5s;transform-box:fill-box;transform-origin:100% 100%}.hc-tcap.open{background:linear-gradient(160deg,#ffe082,#ffb300);color:#4e2a00}.hc-tcap.open .hc-tcap-h{color:#8a4b00}.hc-tcap.open .hc-tcap-m{display:block;animation:hcpop .5s ease-out}.hc-tcap.open .hc-tcap-c,.hc-tcap.open .hc-tcap-d{display:none}.hc-tcap.open .shk{transform:translateY(-5px) rotate(-30deg)}@keyframes hcpop{0%{transform:scale(.6);opacity:0}100%{transform:scale(1);opacity:1}}.hc-scr:not(.done):not(.rdy) .hc-scr-t span,.hc-fog:not(.done):not(.rdy) .hc-fog-t span{visibility:hidden}.hc-tcap.static .hc-tcap-m{animation:none}.hc-tcap.static .shk{transition:none}';
document.head.appendChild(st);
const E3 = (s) => { const d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
const MG = { mscratch: 'Scratch card', mfog: 'Fog message', mcap: 'Time capsule' };
const _fp3 = window.fxParse;
window.fxParse = function (b) { const r = _fp3(b); if (r) return r; const m = /^~fx:(m[a-z]+)~([\s\S]*)$/.exec(String(b || '')); return m && MG[m[1]] ? { id: m[1], text: m[2] } : null; };
const _pl3 = window.fxPlain;
window.fxPlain = function (b) { const f = window.fxParse(b); return f && MG[f.id] ? MG[f.id] : _pl3(b); };
window.RX_LIST = [['rsmile',[0x1F60A],'Smiling'],['rlaugh',[0x1F602],'Too much laugh'],['rhappy',[0x1F604],'Happy'],['rconfused',[0x1F615],'Confused'],['rlove',[0x1F60D],'Love'],['rcry',[0x1F62D],'Crying'],['rcool',[0x1F60E],'Cool'],['rwow',[0x1F62E],'Wow'],['rangry',[0x1F621],'Angry'],['rthink',[0x1F914],'Thinking'],['rthumbs',[0x1F44D],'Thumbs up'],['rheart',[0x2764,0xFE0F],'Heart'],['rfire',[0x1F525],'Fire'],['rclap',[0x1F44F],'Clap'],['rparty',[0x1F973],'Party'],['rfacepalm',[0x1F926],'Facepalm'],['rwink',[0x1F609],'Wink'],['rkiss',[0x1F618],'Kiss'],['rtongue',[0x1F61C],'Tongue out'],['ryum',[0x1F60B],'Yummy'],['rsad',[0x1F622],'Sad'],['rscream',[0x1F631],'Scream'],['rsleep',[0x1F634],'Sleepy'],['reyeroll',[0x1F644],'Eye roll'],['rpray',[0x1F64F],'Pray'],['rhundred',[0x1F4AF],'Hundred'],['rtada',[0x1F389],'Celebrate'],['rsparkheart',[0x1F496],'Sparkle heart'],['rwave',[0x1F44B],'Wave'],['rsmirk',[0x1F60F],'Smirk'],['rhearteyes',[0x1F970],'Adore'],['rmindblown',[0x1F92F],'Mind blown'],['rskull',[0x1F480],'Skull'],['rrofl',[0x1F923],'Rolling laugh'],['rpleading',[0x1F97A],'Pleading'],['rhug',[0x1F917],'Hug'],['rok',[0x1F44C],'OK'],['rmuscle',[0x1F4AA],'Strong'],['rrose',[0x1F339],'Rose'],['rgift',[0x1F381],'Gift'],['rrocket',[0x1F680],'Rocket'],['rstar',[0x2B50],'Star'],['rsparkles',[0x2728],'Sparkles']];
window.RXC = {};
window.RX_LIST.forEach(function (r) { window.RXC[r[0]] = String.fromCodePoint.apply(null, r[1]); });
const rxStyle = document.createElement('style');
rxStyle.textContent = '@keyframes hcRxPop{0%{transform:scale(.3) rotate(-15deg);opacity:0}60%{transform:scale(1.2) rotate(6deg);opacity:1}100%{transform:scale(1) rotate(0)}}@keyframes hcRxIdle{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}.hc-bigrx{display:inline-block;font-size:72px;line-height:1.1;padding:6px 8px;animation:hcRxPop .6s ease-out,hcRxIdle 2.4s ease-in-out .6s infinite}';
document.head.appendChild(rxStyle);
window.LOT_URL = function (k) { if (k === 'rfacepalm') return ''; var r = (window.RX_LIST || []).find(function (x) { return x[0] === k; }); return r ? 'https://fonts.gstatic.com/s/e/notoemoji/latest/' + r[1][0].toString(16) + '/lottie.json' : ''; };
var lotLoading = false;
function lotScan() { document.querySelectorAll('.hc-bigrx[data-lot]:not([data-init])').forEach(lotInit); }
function lotInit(el) {
  if (el.getAttribute('data-init')) return;
  var url = window.LOT_URL(el.getAttribute('data-lot'));
  if (!url) { el.setAttribute('data-init', '1'); return; }
  if (!window.lottie) {
    if (!lotLoading) {
      lotLoading = true;
      var sc = document.createElement('script');
      sc.src = 'https://cdn.jsdelivr.net/npm/lottie-web@5.13.0/build/player/lottie.min.js';
      sc.onload = function () { lotLoading = false; lotScan(); };
      document.head.appendChild(sc);
    }
    return;
  }
  el.setAttribute('data-init', '1');
  el.textContent = '';
  el.style.width = '96px'; el.style.height = '96px';
  window.lottie.loadAnimation({ container: el, renderer: 'svg', loop: true, autoplay: true, path: url });
}
new MutationObserver(lotScan).observe(document.body, { childList: true, subtree: true });
const _fp4 = window.fxParse;
window.fxParse = function (b) { const r = _fp4(b); if (r) return r; const x = /^~fx:(r[a-z]+)~([\s\S]*)$/.exec(String(b || '')); return x && window.RXC[x[1]] ? { id: x[1], text: x[2] } : null; };
const _pl4 = window.fxPlain;
window.fxPlain = function (b) { const f = window.fxParse(b); return f && window.RXC[f.id] ? window.RXC[f.id] : _pl4(b); };
let doneS = []; try { doneS = JSON.parse(localStorage.getItem('hc-scrdone') || '[]'); } catch (e) {}
const CAPM = new Map(); const OPN = new Set(); const SNAP = new Map(); let doneF = []; try { doneF = JSON.parse(localStorage.getItem('hc-fogdone') || '[]'); } catch (e) {}
const LOCK = '<svg viewBox="0 0 40 48"><g class="shk"><path d="M10 22v-7a10 10 0 0 1 20 0v7" fill="none" stroke="#cfd8dc" stroke-width="4.5" stroke-linecap="round"/></g><rect x="4" y="22" width="32" height="24" rx="6" fill="#ffca28"/><rect x="4" y="22" width="32" height="10" rx="6" fill="rgba(255,255,255,.3)"/><circle cx="20" cy="33" r="3.4" fill="#5d4037"/><rect x="18.8" y="34" width="2.4" height="6" rx="1.2" fill="#5d4037"/></svg>';
const _f3 = window.fxHtml;
window.fxHtml = function (f, mid, created) {
  if (!MG[f.id]) return _f3(f, mid, created);
  const sid = String(mid || '').replace(/[^\w-]/g, '');
  if (f.id === 'mscratch') return '<div class="hc-mg hc-scr' + (doneS.indexOf(sid) >= 0 ? ' done' : '') + '" data-sid="' + sid + '"><div class="hc-scr-t"><span>' + E3(f.text) + '</span></div><canvas class="hc-scr-c"></canvas></div>';
  if (f.id === 'mfog') return '<div class="hc-mg hc-fog' + (doneF.indexOf(sid) >= 0 ? ' done' : '') + '" data-sid="' + sid + '"><div class="hc-fog-t"><span>' + E3(f.text) + '</span></div><canvas class="hc-fog-c"></canvas></div>';
  const m = /^(\d{9,11})\|([\s\S]*)$/.exec(String(f.text)); const t = m ? +m[1] : 0;
  const key = sid; CAPM.set(key, m ? m[2] : String(f.text));
  return '<div class="hc-mg hc-tcap" data-sid="' + sid + '" data-t="' + t + '" data-ck="' + key + '">' + LOCK + '<div class="hc-tcap-b"><div class="hc-tcap-h">Time capsule</div><div class="hc-tcap-c">--</div><div class="hc-tcap-d"></div><div class="hc-tcap-m"></div></div></div>';
};
const rnd = (a, b) => a + Math.random() * (b - a);
const pts = (box, n) => { for (let i = 0; i < n; i++) { const s = document.createElement('span'); s.className = 'hc-pt'; s.style.background = ['#ffd54f', '#ff5c8a', '#4fc3f7', '#69f0ae', '#ba68c8'][i % 5]; s.style.setProperty('--dx', rnd(-90, 90) + 'px'); s.style.setProperty('--dy', rnd(-60, 60) + 'px'); box.appendChild(s); setTimeout(() => s.remove(), 900); } };
const pos = (c, e) => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
const noSwipe = (c) => { ['touchstart', 'touchmove', 'touchend', 'touchcancel', 'mousedown', 'mousemove', 'mouseup'].forEach((t) => c.addEventListener(t, (e) => e.stopPropagation(), { passive: true })); };
const initScr = (c) => {
  c.setAttribute('data-i', '1'); const box = c.parentElement, mid = box.getAttribute('data-sid');
  if (box.classList.contains('done')) return;
  const w = box.offsetWidth, h = box.offsetHeight; if (!w) { c.removeAttribute('data-i'); return; }
  c.width = w; c.height = h; noSwipe(c); const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#e8ecf1'); g.addColorStop(.35, '#aab3bf'); g.addColorStop(.6, '#dfe4ea'); g.addColorStop(1, '#9aa4b2'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  for (let i = 0; i < 90; i++) { x.fillStyle = 'rgba(255,255,255,' + rnd(.1, .5) + ')'; x.fillRect(rnd(0, w), rnd(0, h), rnd(1, 3), rnd(1, 3)); }
  x.fillStyle = '#6b7684'; x.font = '800 15px Poppins,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('SCRATCH HERE', w / 2, h / 2); if (SNAP.has(mid)) x.putImageData(SNAP.get(mid), 0, 0); box.classList.add('rdy');
  let down = false, lx = 0, ly = 0, n = 0;
  const cleared = () => { const d = x.getImageData(0, 0, w, h).data; let k = 0, t = 0; for (let yy = 0; yy < h; yy += 6) for (let xx = 0; xx < w; xx += 6) { t++; if (d[(yy * w + xx) * 4 + 3] < 40) k++; } return k / t; };
  const reveal = () => { if (box.classList.contains('done')) return; box.classList.add('done'); if (mid && doneS.indexOf(mid) < 0) { doneS.push(mid); try { localStorage.setItem('hc-scrdone', JSON.stringify(doneS.slice(-300))); } catch (e) {} } pts(box, 14); };
  const draw = (px, py) => { x.globalCompositeOperation = 'destination-out'; x.lineWidth = 30; x.lineCap = 'round'; x.beginPath(); x.moveTo(lx, ly); x.lineTo(px, py); x.stroke(); lx = px; ly = py; };
  c.onpointerdown = (e) => { down = true; try { c.setPointerCapture(e.pointerId); } catch (er) {} const p = pos(c, e); lx = p[0]; ly = p[1]; draw(p[0], p[1]); e.preventDefault(); };
  c.onpointermove = (e) => { if (!down) return; const p = pos(c, e); draw(p[0], p[1]); if (++n % 10 === 0) { if (cleared() > .5) reveal(); else if (mid) SNAP.set(mid, x.getImageData(0, 0, w, h)); } };
  c.onpointerup = c.onpointercancel = () => { if (!down) return; down = false; if (cleared() > .5) reveal(); else if (mid) SNAP.set(mid, x.getImageData(0, 0, w, h)); };
};
const initFog = (c) => {
  c.setAttribute('data-i', '1'); const box = c.parentElement; if (box.classList.contains('done')) return; const sid = box.getAttribute('data-sid'); const w = box.offsetWidth, h = box.offsetHeight; if (!w) { c.removeAttribute('data-i'); return; }
  c.width = w; c.height = h; noSwipe(c); const x = c.getContext('2d');
  const fog = () => { const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, 'rgba(238,245,251,1)'); g.addColorStop(1, 'rgba(214,228,240,1)'); x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, w, h); x.fillStyle = g; x.fillRect(0, 0, w, h); for (let i = 0; i < 14; i++) { const dx = rnd(8, w - 8), dy = rnd(8, h - 8), r = rnd(2, 5); const rg = x.createRadialGradient(dx - r * .3, dy - r * .3, 0, dx, dy, r); rg.addColorStop(0, 'rgba(255,255,255,.9)'); rg.addColorStop(1, 'rgba(150,180,210,.45)'); x.fillStyle = rg; x.beginPath(); x.arc(dx, dy, r, 0, 6.2832); x.fill(); } x.fillStyle = 'rgba(80,110,140,.55)'; x.font = '700 14px Poppins,system-ui,sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.fillText('Wipe to read', w / 2, h / 2); };
  if (SNAP.has(sid)) x.putImageData(SNAP.get(sid), 0, 0); else fog(); box.classList.add('rdy');
  const s = { last: 0, down: false, x: x, re: fog }; c.__fg = s; let lx = 0, ly = 0;
  const wipe = (px, py) => { x.globalCompositeOperation = 'destination-out'; const rg = x.createRadialGradient(px, py, 4, px, py, 26); rg.addColorStop(0, 'rgba(0,0,0,1)'); rg.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = rg; x.beginPath(); x.arc(px, py, 26, 0, 6.2832); x.fill(); s.last = Date.now(); };
  const seg = (px, py) => { const d = Math.hypot(px - lx, py - ly), k = Math.max(1, Math.ceil(d / 8)); for (let i = 1; i <= k; i++) wipe(lx + (px - lx) * i / k, ly + (py - ly) * i / k); lx = px; ly = py; };
  c.onpointerdown = (e) => { s.down = true; try { c.setPointerCapture(e.pointerId); } catch (er) {} const p = pos(c, e); lx = p[0]; ly = p[1]; wipe(lx, ly); e.preventDefault(); };
  let mv = 0;
  c.onpointermove = (e) => { if (!s.down) return; const p = pos(c, e); seg(p[0], p[1]); if (++mv % 10 === 0) { SNAP.set(sid, x.getImageData(0, 0, w, h)); if (clr() > .45) rev(); } };
  const clr = () => { const d = x.getImageData(0, 0, w, h).data; let k = 0, t = 0; for (let yy = 0; yy < h; yy += 6) for (let xx = 0; xx < w; xx += 6) { t++; if (d[(yy * w + xx) * 4 + 3] < 40) k++; } return k / t; };
  const rev = () => { box.classList.add('done'); if (sid && doneF.indexOf(sid) < 0) { doneF.push(sid); try { localStorage.setItem('hc-fogdone', JSON.stringify(doneF.slice(-300))); } catch (e) {} } SNAP.delete(sid); };
  c.onpointerup = c.onpointercancel = () => { s.down = false; s.last = Date.now(); SNAP.set(sid, x.getImageData(0, 0, w, h)); if (clr() > .45) rev(); };
};
const scan = () => { document.querySelectorAll('.hc-scr-c:not([data-i])').forEach(initScr); document.querySelectorAll('.hc-fog-c:not([data-i])').forEach(initFog); capTick(); };
setInterval(scan, 400);
try { const mo = new MutationObserver(() => { scan(); mo.takeRecords(); }); mo.observe(document.body, { childList: true, subtree: true }); } catch (e) {}

const capTick = () => { document.querySelectorAll('.hc-tcap').forEach((el) => {
  if (el.classList.contains('open')) return;
  const t = +el.getAttribute('data-t') * 1000, rem = t - Date.now();
  if (!t || rem <= 0) { const m = CAPM.get(el.getAttribute('data-ck')); el.querySelector('.hc-tcap-m').textContent = m == null ? '' : m; el.querySelector('.hc-tcap-h').textContent = 'Capsule opened'; el.classList.add('open'); const sd = el.getAttribute('data-sid'); if (OPN.has(sd)) el.classList.add('static'); else OPN.add(sd); return; }
  const s = Math.floor(rem / 1000), d = Math.floor(s / 86400), hh = Math.floor(s % 86400 / 3600), mm = Math.floor(s % 3600 / 60), ss = s % 60, p = (n) => (n < 10 ? '0' : '') + n;
  el.querySelector('.hc-tcap-c').textContent = (d ? d + 'd ' : '') + p(hh) + ':' + p(mm) + ':' + p(ss);
  const dd = el.querySelector('.hc-tcap-d'); if (!dd.textContent) dd.textContent = 'Opens ' + new Date(t).toLocaleString([], { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });
}); };
setInterval(capTick, 1000); setTimeout(capTick, 300);
/* ===== Magic FX pack: full-screen SVG effects + synthesized sound ===== */
(function () {
  var uid = 0, cur = null, AC = null, REG = {}, doneL = [];
  try { doneL = JSON.parse(localStorage.getItem('hc-mgdone') || '[]'); } catch (e) {}
  var rnd = function (a, b) { return a + Math.random() * (b - a); };
  var pick = function (a) { return a[Math.floor(Math.random() * a.length)]; };
  var el = function (t, c, h) { var e = document.createElement(t); if (c) e.style.cssText = c; if (h != null) e.innerHTML = h; return e; };
  var esc = function (s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; };
  var W = function () { return window.innerWidth; }, H = function () { return window.innerHeight; };
  var G = function (id, a, b) { return '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></linearGradient>'; };
  var RG = function (id, a, b) { return '<radialGradient id="' + id + '" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient>'; };
  var S = function (vb, body, par) { return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="' + vb + '" width="100%" height="100%"' + (par ? ' preserveAspectRatio="' + par + '"' : '') + ' style="display:block;overflow:visible">' + body + '</svg>'; };
  var A = {};
  var HAND = "<path d=\"M94 196C72 180 44 190 26 216C18 230 30 244 46 240C68 236 88 252 108 268Z\"/><rect x=\"78\" y=\"76\" width=\"34\" height=\"150\" rx=\"17\"/><rect x=\"116\" y=\"48\" width=\"36\" height=\"180\" rx=\"18\"/><rect x=\"156\" y=\"58\" width=\"34\" height=\"170\" rx=\"17\"/><rect x=\"194\" y=\"96\" width=\"20\" height=\"132\" rx=\"10\"/><path d=\"M80 150h134v70c0 36-22 58-48 62h-34c-30-4-52-26-52-62z\"/>";
  A.hand = function () { var i = 'g' + (++uid); return S('10 30 220 380', "<defs><linearGradient id=\"%i%a\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"0\"><stop offset=\"0\" stop-color=\"#ffe2c4\"/><stop offset=\".45\" stop-color=\"#f7c99f\"/><stop offset=\"1\" stop-color=\"#e3a373\"/></linearGradient><radialGradient id=\"%i%b\" cx=\".35\" cy=\".3\" r=\".9\"><stop offset=\"0\" stop-color=\"#ffe6cc\"/><stop offset=\".6\" stop-color=\"#f6c79c\"/><stop offset=\"1\" stop-color=\"#dd9d6d\"/></radialGradient><linearGradient id=\"%i%p\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#b265fa\"/><stop offset=\".5\" stop-color=\"#7a2bdc\"/><stop offset=\"1\" stop-color=\"#4d0fa8\"/></linearGradient><filter id=\"%i%f\"><feGaussianBlur stdDeviation=\"2.2\"/></filter></defs><path d=\"M104 262h82v34h-82z\" fill=\"url(#%i%a)\"/><path d=\"M84 150h132v70c0 36-22 58-48 62h-34c-30-4-50-26-50-62z\" fill=\"url(#%i%b)\"/><rect x=\"76\" y=\"76\" width=\"40\" height=\"150\" rx=\"20\" fill=\"url(#%i%a)\"/><rect x=\"110\" y=\"48\" width=\"42\" height=\"180\" rx=\"21\" fill=\"url(#%i%a)\"/><rect x=\"146\" y=\"58\" width=\"40\" height=\"170\" rx=\"20\" fill=\"url(#%i%a)\"/><rect x=\"180\" y=\"96\" width=\"34\" height=\"132\" rx=\"17\" fill=\"url(#%i%a)\"/><path d=\"M94 196C72 180 44 190 26 216C18 230 30 244 46 240C68 236 88 252 108 268Z\" fill=\"url(#%i%b)\"/><g fill=\"none\" stroke=\"#c98558\" stroke-opacity=\".55\" stroke-width=\"3\" stroke-linecap=\"round\" filter=\"url(#%i%f)\"><path d=\"M113 92V150\"/><path d=\"M148 70V150\"/><path d=\"M182 104V150\"/></g><g fill=\"#fff\" opacity=\".55\"><rect x=\"86\" y=\"88\" width=\"7\" height=\"58\" rx=\"3.5\"/><rect x=\"122\" y=\"62\" width=\"7\" height=\"70\" rx=\"3.5\"/><rect x=\"156\" y=\"72\" width=\"7\" height=\"62\" rx=\"3.5\"/><rect x=\"190\" y=\"108\" width=\"6\" height=\"44\" rx=\"3\"/><ellipse cx=\"50\" cy=\"218\" rx=\"14\" ry=\"4\" transform=\"rotate(-28 50 218)\"/><ellipse cx=\"116\" cy=\"200\" rx=\"14\" ry=\"22\" opacity=\".5\"/></g><rect x=\"88\" y=\"288\" width=\"116\" height=\"22\" rx=\"11\" fill=\"#fff\"/><rect x=\"88\" y=\"288\" width=\"116\" height=\"9\" rx=\"4.5\" fill=\"#eadcff\"/><path d=\"M84 306h124c4 0 6 3 6 6l-4 62c0 8-8 12-16 12H98c-8 0-16-4-16-12l-4-62c0-3 2-6 6-6z\" fill=\"url(#%i%p)\"/><rect x=\"92\" y=\"316\" width=\"10\" height=\"48\" rx=\"5\" fill=\"#fff\" opacity=\".28\"/>".replace(/%i%/g, i)); };
  A.print = function () { var i = 'pg' + (++uid); return S('14 40 206 250', "<defs><radialGradient id=\"%i%\" cx=\".5\" cy=\".6\" r=\".7\"><stop offset=\"0\" stop-color=\"#e0212f\"/><stop offset=\".7\" stop-color=\"#bd0f1f\"/><stop offset=\"1\" stop-color=\"#8e0a16\"/></radialGradient><filter id=\"%i%f\" x=\"-10%\" y=\"-10%\" width=\"120%\" height=\"120%\"><feTurbulence type=\"fractalNoise\" baseFrequency=\".9\" numOctaves=\"2\" seed=\"3\" result=\"n\"/><feDisplacementMap in=\"SourceGraphic\" in2=\"n\" scale=\"2.2\"/><feGaussianBlur stdDeviation=\".6\"/></filter></defs><g fill=\"url(#%i%)\" filter=\"url(#%i%f)\" opacity=\".92\"><path d=\"M94 196C72 180 44 190 26 216C18 230 30 244 46 240C68 236 88 252 108 268Z\"/><rect x=\"78\" y=\"76\" width=\"34\" height=\"150\" rx=\"17\"/><rect x=\"116\" y=\"48\" width=\"36\" height=\"180\" rx=\"18\"/><rect x=\"156\" y=\"58\" width=\"34\" height=\"170\" rx=\"17\"/><rect x=\"194\" y=\"96\" width=\"20\" height=\"132\" rx=\"10\"/><path d=\"M80 150h134v70c0 36-22 58-48 62h-34c-30-4-52-26-52-62z\"/></g><g stroke=\"#ffd9d9\" stroke-width=\"2\" opacity=\".35\" fill=\"none\" stroke-linecap=\"round\"><path d=\"M100 236Q140 256 190 232\"/><path d=\"M96 214Q130 260 160 276\"/></g><g fill=\"#ffb3b3\" opacity=\".3\"><ellipse cx=\"95\" cy=\"82\" rx=\"8\" ry=\"5\"/><ellipse cx=\"134\" cy=\"54\" rx=\"8\" ry=\"5\"/><ellipse cx=\"173\" cy=\"64\" rx=\"8\" ry=\"5\"/><ellipse cx=\"204\" cy=\"102\" rx=\"6\" ry=\"4\"/></g>".replace(/%i%/g, i)); };
  A.heart = function (a, b) { var i = 'g' + (++uid); return S('0 0 32 29', '<defs>' + G(i, a || '#ff6b8b', b || '#d90429') + '</defs><path d="M16 28C4 18 0 12 0 8a8 8 0 0 1 16-2 8 8 0 0 1 16 2c0 4-4 10-16 20z" fill="url(#' + i + ')"/><ellipse cx="9" cy="8" rx="3.2" ry="2" fill="#fff" opacity=".45" transform="rotate(-30 9 8)"/>'); };
  A.lips = function () { var i = 'g' + (++uid); return S('0 0 120 80', '<defs>' + G(i, '#ff5d7d', '#b5103a') + '</defs><path d="M6 40Q30 4 60 20Q90 4 114 40Q60 54 6 40z" fill="url(#' + i + ')"/><path d="M6 40Q60 54 114 40Q98 80 60 80Q22 80 6 40z" fill="url(#' + i + ')"/><path d="M6 40Q60 54 114 40" fill="none" stroke="#7a0a26" stroke-width="2.5"/><ellipse cx="42" cy="62" rx="14" ry="5" fill="#fff" opacity=".35"/>'); };
  A.rose = function () { var i = 'g' + (++uid); return S('0 0 60 100', '<defs>' + RG(i, '#ff6f91', '#a0103a') + '</defs><path d="M30 46C30 70 28 84 30 98" stroke="#2e7d32" stroke-width="4" fill="none"/><path d="M30 78c-12-2-18-10-18-16 10 0 18 6 18 16zM30 70c10-2 16-8 16-14-9 0-16 5-16 14z" fill="#43a047"/><circle cx="30" cy="30" r="24" fill="url(#' + i + ')"/><path d="M30 12c-12 4-16 16-6 24 7 5 16 0 14-8-2-6-9-6-10-1" fill="none" stroke="#ffb3c6" stroke-width="3" stroke-linecap="round"/>'); };
  A.pillow = function () { var i = 'g' + (++uid); return S('0 0 140 90', '<defs>' + G(i, '#ffffff', '#ffc4d6') + '</defs><rect x="4" y="8" width="132" height="74" rx="30" fill="url(#' + i + ')" stroke="#e79ab3" stroke-width="2"/><path d="M14 22Q70 40 126 22M14 68Q70 50 126 68" stroke="#e79ab3" stroke-width="2" fill="none"/>'); };
  A.tomato = function () { var i = 'g' + (++uid); return S('0 0 80 80', '<defs>' + RG(i, '#ff7a66', '#b3140c') + '</defs><circle cx="40" cy="44" r="32" fill="url(#' + i + ')"/><path d="M40 18l6 8 10-2-4 9 9 5-10 3 1 9-8-6-8 6 1-9-10-3 9-5-4-9 10 2z" fill="#2e9d3a"/><ellipse cx="28" cy="34" rx="7" ry="4" fill="#fff" opacity=".4" transform="rotate(-30 28 34)"/>'); };
  A.balloon = function () { var i = 'g' + (++uid); return S('0 0 70 100', '<defs>' + RG(i, '#bfe8ff', '#1976d2') + '</defs><path d="M35 88l-5 10h10z" fill="#1565c0"/><ellipse cx="35" cy="44" rx="30" ry="40" fill="url(#' + i + ')"/><ellipse cx="24" cy="26" rx="6" ry="11" fill="#fff" opacity=".5" transform="rotate(20 24 26)"/>'); };
  A.finger = function () { var i = 'g' + (++uid); return S('0 0 50 140', '<defs>' + G(i, '#ffe3c8', '#e29a68') + '</defs><rect x="6" y="2" width="38" height="160" rx="19" fill="url(#' + i + ')" stroke="#b9703f" stroke-width="2"/><rect x="14" y="10" width="22" height="26" rx="10" fill="#fff" opacity=".55"/>'); };
  A.feather = function () { return S('0 0 40 120', '<path d="M20 2C40 30 40 80 20 118C0 80 0 30 20 2z" fill="#f8bbd0" stroke="#e57399" stroke-width="2"/><path d="M20 6V118" stroke="#e57399" stroke-width="2"/>'); };
  A.gift = function () { return S('0 0 100 100', '<rect x="10" y="40" width="80" height="54" rx="6" fill="#e53935"/><rect x="44" y="40" width="12" height="54" fill="#ffd54f"/><rect x="6" y="28" width="88" height="18" rx="5" fill="#ef5350"/><rect x="44" y="28" width="12" height="18" fill="#ffd54f"/><path d="M50 28C30 8 14 20 34 28M50 28C70 8 86 20 66 28" fill="none" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/>'); };
  A.ghost = function () { var i = 'g' + (++uid); return S('0 0 80 100', '<defs>' + G(i, '#ffffff', '#c5d3e8') + '</defs><path d="M8 96V38C8 14 24 2 40 2s32 12 32 36v58l-10-9-11 9-11-9-11 9-11-9z" fill="url(#' + i + ')"/><ellipse cx="29" cy="40" rx="6" ry="9" fill="#111"/><ellipse cx="51" cy="40" rx="6" ry="9" fill="#111"/><ellipse cx="40" cy="62" rx="8" ry="11" fill="#111"/>'); };
  A.bomb = function () { var i = 'g' + (++uid); return S('0 0 100 110', '<defs>' + RG(i, '#6b7a86', '#0b0f13') + '</defs><circle cx="46" cy="66" r="34" fill="url(#' + i + ')"/><rect x="38" y="26" width="16" height="12" rx="3" fill="#455a64"/><path d="M46 26Q50 12 66 10" stroke="#a1887f" stroke-width="4" fill="none"/><ellipse cx="34" cy="52" rx="8" ry="5" fill="#fff" opacity=".3" transform="rotate(-35 34 52)"/>'); };
  A.snow = function () { var l = ''; for (var k = 0; k < 3; k++) l += '<path d="M30 4V56" stroke="#e3f2fd" stroke-width="4" stroke-linecap="round" transform="rotate(' + k * 60 + ' 30 30)"/>'; return S('0 0 60 60', l + '<circle cx="30" cy="30" r="5" fill="#fff"/>'); };
  A.bolt = function () { return S('0 0 60 100', '<path d="M36 2L8 56h18l-6 42 32-60H32z" fill="#ffe94d" stroke="#f9a825" stroke-width="2"/>'); };
  A.crack = function () { return S('0 0 60 60', '<rect x="4" y="4" width="52" height="52" rx="8" fill="#37474f"/><path d="M30 30L8 10M30 30L52 14M30 30L50 52M30 30L10 50M30 30V4" stroke="#fff" stroke-width="2.2" fill="none"/>'); };
  A.confetti = function () { return S('0 0 60 60', '<rect x="8" y="10" width="12" height="6" fill="#ef5350" transform="rotate(30 14 13)"/><rect x="34" y="6" width="12" height="6" fill="#42a5f5" transform="rotate(-20 40 9)"/><rect x="14" y="34" width="12" height="6" fill="#ffee58" transform="rotate(-40 20 37)"/><rect x="38" y="36" width="12" height="6" fill="#66bb6a" transform="rotate(50 44 39)"/><circle cx="30" cy="26" r="4" fill="#ab47bc"/>'); };
  A.fire = function () { var l = ''; for (var k = 0; k < 10; k++) l += '<path d="M30 30L30 6" stroke="' + ['#ffd54f', '#ff7043', '#4fc3f7', '#f06292', '#aed581'][k % 5] + '" stroke-width="3" stroke-linecap="round" transform="rotate(' + k * 36 + ' 30 30)"/>'; return S('0 0 60 60', l); };
  A.envelope = function () { return S('0 0 120 90', '<rect x="4" y="14" width="112" height="74" rx="8" fill="#ffe082"/><path d="M4 22L60 62L116 22" fill="none" stroke="#f9a825" stroke-width="3"/><path d="M4 88L50 50M116 88L70 50" stroke="#f9a825" stroke-width="2"/>'); };
  A.hug = function () { return '<div style="display:flex;height:100%;align-items:center;justify-content:center;gap:0"><div style="width:46%;transform:rotate(90deg)">' + A.hand() + '</div><div style="width:46%;transform:rotate(-90deg) scaleX(-1)">' + A.hand() + '</div></div>'; };
  A.poke = A.finger;

  /* ---- sound (WebAudio, synthesized) ---- */
  var ac = function () { try { if (!AC) { var C = window.AudioContext || window.webkitAudioContext; if (!C) return null; AC = new C(); } if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } };
  var nbuf = function (a) { if (a.__nb) return a.__nb; var b = a.createBuffer(1, a.sampleRate * 2, a.sampleRate), d = b.getChannelData(0); for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; a.__nb = b; return b; };
  var noise = function (at, dur, type, f, g, q) { try { var a = ac(); if (!a) return; var s = a.createBufferSource(); s.buffer = nbuf(a); var fl = a.createBiquadFilter(); fl.type = type; fl.frequency.value = f; if (q) fl.Q.value = q; var gn = a.createGain(), t = a.currentTime + at; gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.006); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); s.connect(fl); fl.connect(gn); gn.connect(a.destination); s.start(t); s.stop(t + dur + 0.05); } catch (e) {} };
  var tone = function (at, dur, type, f1, f2, g) { try { var a = ac(); if (!a) return; var o = a.createOscillator(), gn = a.createGain(), t = a.currentTime + at; o.type = type; o.frequency.setValueAtTime(f1, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur); gn.gain.setValueAtTime(0.0001, t); gn.gain.exponentialRampToValueAtTime(g, t + 0.012); gn.gain.exponentialRampToValueAtTime(0.0001, t + dur); o.connect(gn); gn.connect(a.destination); o.start(t); o.stop(t + dur + 0.05); } catch (e) {} };
  var SND = {
    slap: function () { noise(0, 0.05, 'highpass', 1800, 0.95); noise(0, 0.13, 'bandpass', 900, 0.9, 1.1); tone(0, 0.16, 'sine', 190, 48, 0.9); noise(0.03, 0.28, 'lowpass', 420, 0.35); },
    kiss: function () { tone(0, 0.07, 'sine', 500, 1100, 0.5); noise(0.05, 0.05, 'lowpass', 3200, 0.5); tone(0.09, 0.05, 'sine', 900, 1500, 0.35); },
    beat: function () { tone(0, 0.12, 'sine', 70, 40, 0.9); tone(0.17, 0.12, 'sine', 62, 38, 0.7); },
    swell: function () { noise(0, 0.9, 'lowpass', 420, 0.4); tone(0, 0.8, 'sine', 220, 330, 0.18); },
    chime: function () { tone(0, 0.7, 'sine', 880, 0, 0.25); tone(0.12, 0.7, 'sine', 1175, 0, 0.2); tone(0.24, 0.9, 'sine', 1568, 0, 0.18); },
    rustle: function () { for (var i = 0; i < 6; i++) noise(i * 0.05, 0.08, 'highpass', 3500, 0.25); },
    thud: function () { noise(0, 0.14, 'lowpass', 500, 0.9); tone(0, 0.18, 'sine', 120, 45, 0.9); },
    splat: function () { noise(0, 0.32, 'lowpass', 1300, 0.9); tone(0, 0.22, 'sine', 240, 60, 0.8); noise(0.12, 0.25, 'bandpass', 600, 0.5, 2); },
    pop: function () { noise(0, 0.06, 'highpass', 1200, 0.9); tone(0, 0.08, 'sine', 300, 90, 0.8); },
    water: function () { noise(0, 0.6, 'bandpass', 1600, 0.4, 1.5); noise(0.1, 0.5, 'lowpass', 900, 0.4); },
    boop: function () { tone(0, 0.14, 'sine', 520, 300, 0.7); },
    giggle: function () { for (var i = 0; i < 5; i++) tone(i * 0.11, 0.08, 'triangle', 760 + (i % 2) * 140, 0, 0.35); },
    glass: function () { noise(0, 0.1, 'highpass', 5000, 0.9); for (var i = 0; i < 9; i++) tone(0.03 + i * 0.045, 0.12, 'sine', rnd(2800, 6200), 0, 0.12); noise(0.05, 0.4, 'highpass', 4000, 0.25); },
    whistle: function () { tone(0, 0.55, 'sine', 500, 1700, 0.22); },
    boom: function () { noise(0, 0.9, 'lowpass', 260, 1, 0.7); tone(0, 0.7, 'sine', 110, 30, 0.95); },
    thunder: function () { noise(0, 1.4, 'lowpass', 220, 0.9); tone(0, 1, 'sine', 70, 28, 0.7); noise(0, 0.12, 'highpass', 2500, 0.8); },
    scream: function () { tone(0, 0.9, 'sawtooth', 900, 380, 0.4); tone(0, 0.9, 'square', 1330, 520, 0.2); noise(0, 0.9, 'bandpass', 1800, 0.25, 1); },
    tick: function () { noise(0, 0.03, 'bandpass', 2200, 0.7, 3); tone(0, 0.05, 'square', 1500, 0, 0.18); },
    wind: function () { noise(0, 2.2, 'bandpass', 700, 0.12, 0.8); }
  };
  var snd = function (n, at) { if (at) { var o = cur; if (o) o.__t.push(setTimeout(function () { SND[n](); }, at)); } else SND[n](); };
  var vib = function (p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) {} };
  /* ---- stage ---- */
  var close = function () { if (!cur) return; cur.__t.forEach(clearTimeout); var c = cur; cur = null; try { c.remove(); } catch (e) {} };
  var stage = function () { close(); var o = el('div', 'position:fixed;left:0;top:0;width:100vw;height:100vh;height:100dvh;z-index:100400;overflow:hidden;perspective:900px;touch-action:none;background:transparent'); var w = el('div', 'position:absolute;left:0;top:0;width:100%;height:100%;transform-style:preserve-3d'); o.appendChild(w); o.__t = []; o.__w = w; o.__close = close; document.body.appendChild(o); cur = o; return o; };
  var at = function (ms, f) { var o = cur; if (!o) return; o.__t.push(setTimeout(function () { if (cur === o) f(); }, ms)); };
  var an = function (e, k, d, x) { try { return e.animate(k, Object.assign({ duration: d, fill: 'forwards', easing: 'ease-out' }, x || {})); } catch (er) { return null; } };
  var add = function (c, h, par) { var e = el('div', c, h); (par || cur.__w).appendChild(e); return e; };
  var shake = function (mag, ms) { if (!cur) return; an(cur.__w, [{ transform: 'translate(0,0)' }, { transform: 'translate(' + mag + 'px,' + (-mag) + 'px) rotate(1deg)' }, { transform: 'translate(' + (-mag) + 'px,' + mag + 'px) rotate(-1deg)' }, { transform: 'translate(' + (mag / 2) + 'px,0)' }, { transform: 'translate(0,0)' }], ms || 380, { easing: 'linear' }); };
  var flash = function (col, ms) { var f = add('position:absolute;inset:0;background:' + col + ';opacity:0;pointer-events:none'); an(f, [{ opacity: 0.95 }, { opacity: 0 }], ms || 240); };
  var tint = function (col, inMs, outAt, outMs) { var f = add('position:absolute;inset:0;background:' + col + ';opacity:0;pointer-events:none'); an(f, [{ opacity: 0 }, { opacity: 1 }], inMs); at(outAt, function () { an(f, [{ opacity: 1 }, { opacity: 0 }], outMs); }); return f; };
  var fadeOut = function (e, atMs, ms) { at(atMs, function () { an(e, [{ opacity: 1 }, { opacity: 0 }], ms || 600); }); };

  /* ---- effects ---- */
  var E = {};
  var heartsUp = function (n, x0, x1, top, base) { for (var i = 0; i < n; i++) { var s = rnd(22, 52), hh = add('position:absolute;left:' + rnd(x0, x1) + '%;top:' + top + '%;width:' + s + 'px;height:' + s * 0.9 + 'px', A.heart()); an(hh, [{ transform: 'translateY(0) scale(.4)', opacity: 1 }, { transform: 'translateY(-' + rnd(260, 580) + 'px) scale(1)', opacity: 0 }], rnd(1500, 2600), { delay: (base || 0) + rnd(0, 700) }); } };
  E.slap = function () {
    var w = W(), h = H(), hh = Math.min(h * 1.0, w * 1.9), hw = hh * 0.6;
    var hand = add('position:absolute;left:50%;top:50%;width:' + hw + 'px;height:' + hh + 'px;margin:' + (-hh / 2) + 'px 0 0 ' + (-hw / 2) + 'px;filter:drop-shadow(0 24px 20px rgba(0,0,0,.45));transform-origin:50% 85%;z-index:5', A.hand());
    var arcs = add('position:absolute;inset:0;pointer-events:none;opacity:0', S('0 0 100 100', '<g fill="none" stroke="#fff" stroke-linecap="round" stroke-width="2.2"><path d="M78 18Q92 40 80 66"/><path d="M68 12Q88 40 72 74" opacity=".6"/></g>', 'none'));
    an(hand, [{ transform: 'translate(70%,15%) rotate(60deg) scale(.95)', opacity: 1, offset: 0 }, { transform: 'translate(0%,0%) rotate(-6deg) scale(1.12)', opacity: 1, offset: 1 }], 500, { easing: 'cubic-bezier(.45,0,.9,.5)' });
    var vig = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(255,40,40,0) 30%,rgba(190,0,0,.6) 100%)');
    var ph = Math.min(h * 1.1, w * 1.6), pw = ph * 108 / 130, wash = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:rgba(220,20,30,.26)');
    var pr = add('position:absolute;left:50%;top:50%;width:' + pw + 'px;height:' + ph + 'px;margin:' + (-ph / 2) + 'px 0 0 ' + (-pw / 2) + 'px;pointer-events:none;opacity:0;transform:rotate(-10deg)', A.print());
    at(500, function () { snd('slap'); shake(26, 420); flash('#fff', 180); vib([40, 25, 70]); an(pr, [{ opacity: 0 }, { opacity: 0.93 }], 70); an(wash, [{ opacity: 0 }, { opacity: 1 }], 120); an(vig, [{ opacity: 0 }, { opacity: 1 }], 120); an(arcs, [{ opacity: 1 }, { opacity: 0 }], 420); });
    at(850, function () { an(hand, [{ transform: 'translate(0%,0%) rotate(-6deg) scale(1.12)', opacity: 1 }, { transform: 'translate(-100%,10%) rotate(-40deg) scale(.9)', opacity: 0 }], 420, { easing: 'ease-in' }); });
    at(4000, function () { an(pr, [{ opacity: 0.93 }, { opacity: 0 }], 900); an(wash, [{ opacity: 1 }, { opacity: 0 }], 900); an(vig, [{ opacity: 1 }, { opacity: 0 }], 900); });
    return 5000;
  };
  E.kiss = function () {
    var w = W(), lw = Math.min(w * 0.85, 380), lh = lw * 0.67;
    var L = add('position:absolute;left:50%;top:50%;width:' + lw + 'px;height:' + lh + 'px;margin:' + (-lh / 2) + 'px 0 0 ' + (-lw / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.lips());
    an(L, [{ transform: 'translate(-60%,-80%) scale(.1) rotate(-40deg)', opacity: 0 }, { transform: 'scale(1.25) rotate(-10deg)', opacity: 1, offset: 0.7 }, { transform: 'scale(1) rotate(-8deg)', opacity: 1 }], 520);
    tint('rgba(255,105,150,.22)', 300, 2900, 600);
    at(420, function () {
      snd('kiss'); vib(60);
      for (var i = 0; i < 9; i++) { var s = rnd(70, 190), p = add('position:absolute;left:' + rnd(0, 88) + '%;top:' + rnd(0, 85) + '%;width:' + s + 'px;height:' + s * 0.67 + 'px;opacity:0;transform:rotate(' + rnd(-50, 50) + 'deg)', A.lips()); an(p, [{ opacity: 0 }, { opacity: 0.78 }], 220, { delay: i * 70 }); }
      heartsUp(14, 10, 90, 60, 0);
    });
    at(2900, function () { cur.__w.childNodes.forEach(function (n) { an(n, [{ opacity: 1 }, { opacity: 0 }], 600); }); });
    return 3700;
  };
  E.heart = function () {
    tint('rgba(255,120,160,.2)', 400, 4500, 700);
    var big = add('position:absolute;left:50%;top:50%;width:46vmin;height:42vmin;margin:-21vmin 0 0 -23vmin;opacity:.95;filter:drop-shadow(0 10px 10px rgba(0,0,0,.3))', A.heart());
    an(big, [{ transform: 'scale(.1)' }, { transform: 'scale(1)', offset: 0.25 }, { transform: 'scale(.88)', offset: 0.4 }, { transform: 'scale(1)', offset: 0.55 }, { transform: 'scale(.88)', offset: 0.7 }, { transform: 'scale(1.05)', offset: 0.85 }, { transform: 'scale(0)', opacity: 0 }], 3000);
    [0, 900, 1800, 2700].forEach(function (t) { snd('beat', t); });
    for (var i = 0; i < 48; i++) { var s = rnd(22, 72), c = pick([['#ff8fab', '#e5174a'], ['#ff6b8b', '#d90429'], ['#ffc2d1', '#ff4d6d']]), e = add('position:absolute;left:' + rnd(-4, 98) + '%;top:-14%;width:' + s + 'px;height:' + s * 0.9 + 'px;filter:drop-shadow(0 4px 3px rgba(0,0,0,.25))', A.heart(c[0], c[1])), sw = rnd(-50, 50); an(e, [{ transform: 'translate(0,0) rotate(' + rnd(-25, 25) + 'deg)' }, { transform: 'translate(' + sw + 'px,' + H() * 0.6 + 'px) rotate(' + rnd(-45, 45) + 'deg)', offset: 0.5 }, { transform: 'translate(' + (-sw) + 'px,' + H() * 1.25 + 'px) rotate(' + rnd(-70, 70) + 'deg)' }], rnd(2600, 4200), { delay: rnd(0, 1500), easing: 'ease-in' }); }
    vib([30, 80, 30]);
    return 5600;
  };
  E.hug = function () {
    var w = W(), h = H(), sz = Math.min(w * 0.62, h * 0.7);
    var mk = function (side) { return add('position:absolute;top:50%;' + side + ':0;width:' + sz + 'px;height:' + sz * 1.2 + 'px;margin-top:' + (-sz * 0.6) + 'px;filter:drop-shadow(0 14px 12px rgba(0,0,0,.4))', A.hand()); };
    var l = mk('left'), r = mk('right'), rotL = 'rotate(90deg)', rotR = 'rotate(-90deg) scaleX(-1)';
    an(l, [{ transform: 'translateX(-110%) ' + rotL }, { transform: 'translateX(' + w * 0.18 + 'px) ' + rotL }], 700, { easing: 'ease-in-out' });
    an(r, [{ transform: 'translateX(110%) ' + rotR }, { transform: 'translateX(' + (-w * 0.18) + 'px) ' + rotR }], 700, { easing: 'ease-in-out' });
    tint('rgba(255,150,170,.25)', 500, 2700, 600);
    at(650, function () { snd('swell'); vib([60, 40, 60]); an(cur.__w, [{ transform: 'scale(1)' }, { transform: 'scale(.94)' }, { transform: 'scale(1)' }, { transform: 'scale(.95)' }, { transform: 'scale(1)' }], 1300, { easing: 'ease-in-out' }); heartsUp(16, 20, 80, 55, 0); });
    at(2300, function () { an(l, [{ transform: 'translateX(' + w * 0.18 + 'px) ' + rotL }, { transform: 'translateX(-110%) ' + rotL }], 600); an(r, [{ transform: 'translateX(' + (-w * 0.18) + 'px) ' + rotR }, { transform: 'translateX(110%) ' + rotR }], 600); });
    return 3300;
  };
  E.rose = function () {
    var w = W(), h = H(), rw = Math.min(w * 0.5, 230), rh = rw * 1.66;
    tint('rgba(255,170,190,.2)', 400, 3300, 700);
    var r = add('position:absolute;left:50%;top:0;width:' + rw + 'px;height:' + rh + 'px;margin-left:' + (-rw / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.rose());
    an(r, [{ transform: 'translateY(-' + rh + 'px) rotate(-60deg) scale(.6)' }, { transform: 'translateY(' + h * 0.32 + 'px) rotate(10deg) scale(1)', offset: 0.8 }, { transform: 'translateY(' + h * 0.28 + 'px) rotate(0deg) scale(1)' }], 1100, { easing: 'ease-in' });
    at(1050, function () {
      snd('chime'); vib(40);
      for (var i = 0; i < 46; i++) { var s = rnd(14, 34), p = add('position:absolute;left:50%;top:' + h * 0.4 + 'px;width:' + s + 'px;height:' + s * 1.3 + 'px;background:radial-gradient(ellipse at 30% 30%,#ff8fab,#c9184a);border-radius:60% 40% 60% 40%;box-shadow:0 2px 3px rgba(0,0,0,.25)'), a = rnd(0, 6.283), d = rnd(80, Math.max(w, h) * 0.5); an(p, [{ transform: 'translate(0,0) scale(.3)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d * 0.7 + 'px) rotate(' + rnd(-180, 180) + 'deg) scale(1)', offset: 0.35, opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d * 1.2 + 'px,' + (h * 0.7 + rnd(0, 120)) + 'px) rotate(' + rnd(-360, 360) + 'deg) scale(.9)', opacity: 0 }], rnd(2200, 3600)); }
    });
    return 4600;
  };
  E.letter = function () {
    var w = W(), h = H(), ew = Math.min(w * 0.82, 380), eh = ew * 0.75;
    tint('rgba(255,224,130,.22)', 400, 3100, 600);
    var box = add('position:absolute;left:50%;top:50%;width:' + ew + 'px;height:' + eh + 'px;margin:' + (-eh / 2 + 40) + 'px 0 0 ' + (-ew / 2) + 'px;filter:drop-shadow(0 14px 12px rgba(0,0,0,.35))');
    var paper = add('position:absolute;left:8%;top:14%;width:84%;height:70%;background:#fff;border-radius:6px;box-shadow:inset 0 0 0 2px #f3d9a4;background-image:repeating-linear-gradient(#fff 0 18px,#f1e3c4 18px 20px)', '', box);
    add('position:absolute;inset:0', A.envelope(), box);
    var flap = add('position:absolute;left:0;top:0;width:100%;height:55%;transform-origin:50% 0;backface-visibility:hidden', S('0 0 120 50', '<path d="M2 4L60 48L118 4z" fill="#f9c846" stroke="#e0a21a" stroke-width="2"/>'), box);
    an(box, [{ transform: 'translateY(-' + h + 'px) scale(.5)', opacity: 0 }, { transform: 'translateY(0) scale(1)', opacity: 1 }], 650, { easing: 'cubic-bezier(.2,.9,.3,1.2)' });
    at(800, function () { snd('rustle'); an(flap, [{ transform: 'rotateX(0deg)' }, { transform: 'rotateX(180deg)' }], 500); });
    at(1200, function () { snd('chime'); an(paper, [{ transform: 'translateY(0)' }, { transform: 'translateY(-' + eh * 0.9 + 'px) scale(1.1)' }], 800); heartsUp(18, 15, 85, 50, 0); });
    return 3900;
  };
  E.pillow = function () {
    var w = W(), h = H(), pw = Math.max(w * 1.25, h * 0.9), ph = pw * 0.65;
    var p = add('position:absolute;left:50%;top:50%;width:' + pw + 'px;height:' + ph + 'px;margin:' + (-ph / 2) + 'px 0 0 ' + (-pw / 2) + 'px;filter:drop-shadow(0 20px 18px rgba(0,0,0,.4))', A.pillow());
    an(p, [{ transform: 'translateX(-120%) rotate(-35deg) scale(.7)' }, { transform: 'translateX(0) rotate(4deg) scale(1)' }], 300, { easing: 'cubic-bezier(.55,0,.95,.5)' });
    at(290, function () {
      snd('thud'); shake(24, 420); vib([50, 30, 50]); flash('rgba(255,255,255,.7)', 200);
      for (var i = 0; i < 80; i++) { var s = rnd(14, 34), f = add('position:absolute;left:' + rnd(10, 90) + '%;top:' + rnd(20, 80) + '%;width:' + s * 0.45 + 'px;height:' + s + 'px;background:' + pick(['#fff', '#fff7f2', '#ffe8ef']) + ';border-radius:50%;box-shadow:0 1px 2px rgba(0,0,0,.18)'), dx = rnd(-160, 160); an(f, [{ transform: 'translate(0,0) rotate(0deg) scale(.4)', opacity: 1 }, { transform: 'translate(' + dx * 0.5 + 'px,-' + rnd(40, 160) + 'px) rotate(' + rnd(-200, 200) + 'deg) scale(1)', offset: 0.3, opacity: 1 }, { transform: 'translate(' + dx + 'px,' + (h * 0.7 + rnd(0, 160)) + 'px) rotate(' + rnd(-540, 540) + 'deg) scale(1)', opacity: 0 }], rnd(2200, 3600), { easing: 'ease-in-out' }); }
    });
    at(520, function () { an(p, [{ transform: 'translateX(0) rotate(4deg) scale(1)', opacity: 1 }, { transform: 'translateX(120%) rotate(30deg) scale(.8)', opacity: 0 }], 380, { easing: 'ease-in' }); });
    return 4000;
  };
  var drips = function (par, n, hMin, hMax, cols) { for (var j = 0; j < n; j++) { var wd = rnd(14, 40), dr = add('position:absolute;left:' + rnd(0, 97) + '%;top:' + rnd(-4, 30) + '%;width:' + wd + 'px;height:' + rnd(H() * hMin, H() * hMax) + 'px;background:' + cols + ';border-radius:0 0 ' + wd + 'px ' + wd + 'px;transform-origin:top', '', par); an(dr, [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }], rnd(1800, 3200), { delay: 250, easing: 'ease-in' }); } };
  var blobs = function (par, n, bg) { for (var i = 0; i < n; i++) { var r = rnd(30, 120), c = add('position:absolute;left:' + rnd(-5, 100) + '%;top:' + rnd(-5, 100) + '%;width:' + r + 'px;height:' + r * rnd(0.8, 1.2) + 'px;margin:' + (-r / 2) + 'px;border-radius:' + rnd(40, 50) + '% ' + rnd(40, 55) + '% ' + rnd(40, 50) + '% ' + rnd(40, 55) + '%;background:' + bg, '', par); an(c, [{ transform: 'scale(0)' }, { transform: 'scale(1.2)', offset: 0.7 }, { transform: 'scale(1)' }], 180, { delay: rnd(0, 140) }); } };
  E.tomato = function () {
    var w = W(), h = H(), ts = Math.min(w * 0.55, 240);
    var t = add('position:absolute;left:50%;bottom:0;width:' + ts + 'px;height:' + ts + 'px;margin-left:' + (-ts / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.tomato());
    an(t, [{ transform: 'translateY(60%) scale(.15) rotate(0deg)', opacity: 1 }, { transform: 'translateY(-' + h * 0.4 + 'px) scale(1.6) rotate(240deg)', opacity: 1, offset: 0.85 }, { transform: 'translateY(-' + h * 0.42 + 'px) scale(4) rotate(300deg)', opacity: 0 }], 520, { easing: 'ease-in' });
    var sp = add('position:absolute;inset:0;pointer-events:none;opacity:0');
    at(500, function () { snd('splat'); shake(20, 360); vib([60, 40, 80]); sp.style.opacity = 1; blobs(sp, 34, 'radial-gradient(circle at 35% 30%,#ff6a55,#c62820 60%,#8c1410);opacity:.9'); drips(sp, 16, 0.15, 0.6, 'linear-gradient(90deg,#b71c1c,#e53935,#b71c1c)'); });
    at(3500, function () { an(sp, [{ opacity: 1 }, { opacity: 0 }], 900); });
    return 4500;
  };
  E.balloon = function () {
    var w = W(), h = H(), bs = Math.min(w * 0.45, 200);
    var b = add('position:absolute;left:50%;bottom:0;width:' + bs * 0.7 + 'px;height:' + bs + 'px;margin-left:' + (-bs * 0.35) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.3))', A.balloon());
    an(b, [{ transform: 'translateY(60%) scale(.2)' }, { transform: 'translateY(-' + h * 0.45 + 'px) scale(1.8)' }], 600, { easing: 'ease-in' });
    var sp = add('position:absolute;inset:0;pointer-events:none;opacity:0');
    at(590, function () { b.style.display = 'none'; snd('pop'); snd('water', 40); shake(16, 360); vib([40, 30, 40]); sp.style.opacity = 1; var wash = add('position:absolute;inset:0;background:rgba(90,170,255,.28)', '', sp); an(wash, [{ opacity: 0 }, { opacity: 1 }], 200); blobs(sp, 40, 'radial-gradient(circle at 35% 30%,rgba(255,255,255,.75),rgba(110,190,255,.45) 55%,rgba(40,130,230,.35));box-shadow:inset 0 -3px 6px rgba(255,255,255,.4)'); drips(sp, 22, 0.2, 0.7, 'linear-gradient(90deg,rgba(120,190,255,.4),rgba(255,255,255,.55),rgba(120,190,255,.4))'); });
    at(3300, function () { an(sp, [{ opacity: 1 }, { opacity: 0 }], 900); });
    return 4300;
  };

  E.poke = function () {
    var w = W(), h = H(), fw = Math.min(w * 0.2, 90);
    var f = add('position:absolute;left:50%;bottom:0;width:' + fw + 'px;height:' + fw * 2.8 + 'px;margin-left:' + (-fw / 2) + 'px;filter:drop-shadow(0 12px 10px rgba(0,0,0,.35))', A.finger());
    var spots = [[0.5, 0.45], [0.33, 0.55], [0.64, 0.4]];
    spots.forEach(function (s, i) {
      var t0 = 300 + i * 950, tx = (s[0] - 0.5) * w, ty = -(h * (1 - s[1])) + fw * 0.5;
      at(t0, function () { an(f, [{ transform: 'translate(' + (i ? spots[i - 1][0] * w - w / 2 : tx) + 'px,40px) scale(1)' }, { transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1.5)' }], 260, { easing: 'ease-in' }); });
      at(t0 + 255, function () {
        snd('boop'); vib(35); an(cur.__w, [{ transform: 'scale(1)' }, { transform: 'scale(.965)' }, { transform: 'scale(1)' }], 300);
        for (var k = 0; k < 3; k++) { var r = add('position:absolute;left:' + s[0] * 100 + '%;top:' + s[1] * 100 + '%;width:40px;height:40px;margin:-20px;border-radius:50%;border:4px solid rgba(255,255,255,.85);box-shadow:0 0 14px rgba(120,200,255,.8);opacity:0'); an(r, [{ transform: 'scale(.3)', opacity: 0.95 }, { transform: 'scale(' + (7 + k * 3) + ')', opacity: 0 }], 900, { delay: k * 140 }); }
      });
      at(t0 + 560, function () { an(f, [{ transform: 'translate(' + tx + 'px,' + ty + 'px) scale(1.5)' }, { transform: 'translate(' + tx + 'px,40px) scale(1)' }], 260); });
    });
    at(3200, function () { an(f, [{ opacity: 1 }, { opacity: 0 }], 300); });
    return 3700;
  };
  E.tickle = function () {
    var w = W(), h = H(), fw = Math.min(w * 0.26, 120);
    var f = add('position:absolute;left:0;top:0;width:' + fw + 'px;height:' + fw * 3 + 'px;filter:drop-shadow(0 10px 8px rgba(0,0,0,.3));transform-origin:50% 90%', A.feather());
    var kf = []; for (var i = 0; i < 9; i++) kf.push({ transform: 'translate(' + (i % 2 ? w * 0.7 : w * 0.05) + 'px,' + (h * 0.1 + i * h * 0.09) + 'px) rotate(' + (i % 2 ? 30 : -30) + 'deg)', offset: i / 8 });
    an(f, kf, 2600, { easing: 'ease-in-out' });
    an(cur.__w, [{ transform: 'rotate(-.8deg) translateX(-3px)' }, { transform: 'rotate(.8deg) translateX(3px)' }], 90, { iterations: 30, direction: 'alternate', easing: 'linear' });
    for (var j = 0; j < 5; j++) snd('giggle', j * 520);
    vib([30, 40, 30, 40, 30, 40, 30, 40, 30]);
    for (var k = 0; k < 24; k++) { var sp = add('position:absolute;left:' + rnd(0, 96) + '%;top:' + rnd(0, 90) + '%;width:' + rnd(10, 26) + 'px;height:' + rnd(10, 26) + 'px;background:radial-gradient(circle,#fff,#ffe082 60%,transparent 70%);border-radius:50%;opacity:0'); an(sp, [{ opacity: 0, transform: 'scale(.2)' }, { opacity: 1, transform: 'scale(1)', offset: 0.5 }, { opacity: 0, transform: 'scale(.3)' }], rnd(600, 1200), { delay: rnd(0, 2200) }); }
    return 3200;
  };
  E.crack = function () {
    var w = W(), h = H(), cx = w * rnd(0.35, 0.65), cy = h * rnd(0.35, 0.6), diag = Math.hypot(w, h), paths = '';
    for (var i = 0; i < 13; i++) { var a = i * 0.483 + rnd(-0.15, 0.15), x = cx, y = cy, d = 'M' + x.toFixed(1) + ' ' + y.toFixed(1), len = 0, tgt = rnd(diag * 0.35, diag * 0.9); while (len < tgt) { var st = rnd(40, 110); a += rnd(-0.28, 0.28); x += Math.cos(a) * st; y += Math.sin(a) * st; d += 'L' + x.toFixed(1) + ' ' + y.toFixed(1); len += st; } paths += '<path d="' + d + '" stroke-width="' + rnd(1.2, 3).toFixed(1) + '"/>'; }
    for (var r = 1; r < 5; r++) { var rr = r * Math.min(w, h) * 0.12, d2 = '', n = 10; for (var k = 0; k <= n; k++) { var ang = (k / n) * 6.283 + rnd(-0.1, 0.1), rad = rr * rnd(0.85, 1.15); d2 += (k ? 'L' : 'M') + (cx + Math.cos(ang) * rad).toFixed(1) + ' ' + (cy + Math.sin(ang) * rad).toFixed(1); } paths += '<path d="' + d2 + '" stroke-width="1.2" opacity=".75"/>'; }
    var sv = '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ' + w + ' ' + h + '" style="display:block"><defs><filter id="cks"><feDropShadow dx="1.5" dy="1.5" stdDeviation="1" flood-color="#000" flood-opacity=".7"/></filter></defs><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round" filter="url(#cks)">' + paths + '</g></svg>';
    var holder = add('position:absolute;inset:0;pointer-events:none;opacity:0', sv);
    var glass = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(circle at ' + cx + 'px ' + cy + 'px,rgba(255,255,255,.18),rgba(255,255,255,.04) 60%)');
    at(120, function () {
      snd('glass'); shake(18, 360); flash('rgba(255,255,255,.8)', 120); vib([30, 20, 60]); holder.style.opacity = 1; an(glass, [{ opacity: 0 }, { opacity: 1 }], 200);
      holder.querySelectorAll('path').forEach(function (p, idx) { var L = p.getTotalLength ? p.getTotalLength() : 600; p.style.strokeDasharray = L; an(p, [{ strokeDashoffset: L }, { strokeDashoffset: 0 }], 380 + idx * 15, { easing: 'ease-out' }); });
    });
    at(3500, function () { an(holder, [{ opacity: 1 }, { opacity: 0 }], 800); an(glass, [{ opacity: 1 }, { opacity: 0 }], 800); });
    return 4400;
  };
  E.confetti = function () {
    var w = W(), h = H(), cols = ['#ef5350', '#42a5f5', '#ffee58', '#66bb6a', '#ab47bc', '#ff9800', '#26c6da', '#f06292'];
    snd('pop'); snd('pop', 260); snd('chime', 400); vib([40, 60, 40]);
    for (var i = 0; i < 170; i++) {
      var left = i % 2 === 0, sx = left ? 0 : w, ex = rnd(0, 1) * w, mx = left ? rnd(0.1, 0.8) * w : rnd(0.2, 0.9) * w, my = h * rnd(0.12, 0.6), wd = rnd(8, 16), rot = rnd(-720, 720);
      var p = add('position:absolute;left:0;top:0;width:' + wd + 'px;height:' + wd * rnd(0.4, 1) + 'px;background:' + pick(cols) + ';border-radius:' + (Math.random() < 0.3 ? '50%' : '2px'));
      an(p, [{ transform: 'translate(' + sx + 'px,' + h + 'px) rotate(0deg)', opacity: 1 }, { transform: 'translate(' + mx + 'px,' + my + 'px) rotate(' + rot / 2 + 'deg)', offset: 0.35, opacity: 1 }, { transform: 'translate(' + ex + 'px,' + (h + 40) + 'px) rotate(' + rot + 'deg)', opacity: 1 }], rnd(2400, 3800), { delay: rnd(0, 400), easing: 'cubic-bezier(.2,.7,.4,1)' });
    }
    return 4500;
  };
  E.fireworks = function () {
    var w = W(), h = H(), cols = ['#ffd54f', '#ff7043', '#4fc3f7', '#f06292', '#aed581', '#ba68c8', '#fff176'];
    tint('rgba(2,6,30,.74)', 500, 4100, 600);
    [300, 1000, 1700, 2400, 3100].forEach(function (t0) {
      var x = rnd(0.15, 0.85) * w, y = rnd(0.15, 0.5) * h, c = pick(cols);
      at(t0, function () { snd('whistle'); var rk = add('position:absolute;left:' + x + 'px;top:' + h + 'px;width:6px;height:26px;background:linear-gradient(#fff,transparent);border-radius:3px'); an(rk, [{ transform: 'translateY(0)' }, { transform: 'translateY(-' + (h - y) + 'px)' }], 520, { easing: 'ease-out' }); });
      at(t0 + 540, function () {
        snd('boom'); vib(40); flash('rgba(255,255,255,.25)', 160);
        for (var i = 0; i < 36; i++) { var a = (i / 36) * 6.283, d = rnd(90, 230) * (w < 500 ? 0.8 : 1.3), s = rnd(5, 10), p = add('position:absolute;left:' + x + 'px;top:' + y + 'px;width:' + s + 'px;height:' + s + 'px;margin:' + (-s / 2) + 'px;border-radius:50%;background:' + (Math.random() < 0.3 ? '#fff' : c) + ';box-shadow:0 0 10px ' + c); an(p, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px)', opacity: 1, offset: 0.55 }, { transform: 'translate(' + Math.cos(a) * d * 1.05 + 'px,' + (Math.sin(a) * d + 90) + 'px)', opacity: 0 }], rnd(1300, 1900)); }
      });
    });
    return 5200;
  };

  E.gift = function () {
    var w = W(), h = H(), gs = Math.min(w * 0.6, 280);
    tint('rgba(30,10,60,.55)', 400, 3500, 500);
    var box = add('position:absolute;left:50%;top:50%;width:' + gs + 'px;height:' + gs + 'px;margin:' + (-gs / 2) + 'px 0 0 ' + (-gs / 2) + 'px;filter:drop-shadow(0 16px 14px rgba(0,0,0,.45))', A.gift());
    an(box, [{ transform: 'scale(0) rotate(-20deg)' }, { transform: 'scale(1) rotate(0deg)' }], 450, { easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    at(550, function () { an(box, [{ transform: 'rotate(0)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(-7deg)' }, { transform: 'rotate(7deg)' }, { transform: 'rotate(0)' }], 1000, { easing: 'linear' }); for (var i = 0; i < 5; i++) snd('tick', i * 200); vib([30, 60, 30, 60, 30]); });
    at(1650, function () {
      snd('pop'); snd('chime', 120); shake(14, 300); flash('rgba(255,255,255,.7)', 220); vib(80);
      an(box, [{ transform: 'scale(1)' }, { transform: 'scale(1.18)' }, { transform: 'scale(1)' }], 350);
      for (var i = 0; i < 46; i++) { var a = rnd(0, 6.283), d = rnd(120, Math.max(w, h) * 0.55), s = rnd(10, 26), p = add('position:absolute;left:50%;top:48%;width:' + s + 'px;height:' + s + 'px;margin:' + (-s / 2) + 'px;background:' + pick(['#ffd54f', '#ff8a65', '#4fc3f7', '#f06292', '#aed581', '#fff']) + ';clip-path:' + (i % 2 ? 'polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)' : 'circle(50%)')); an(p, [{ transform: 'translate(0,0) scale(.3) rotate(0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px) scale(1) rotate(' + rnd(-300, 300) + 'deg)', opacity: 1, offset: 0.6 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + (Math.sin(a) * d + 160) + 'px) scale(.8) rotate(' + rnd(-500, 500) + 'deg)', opacity: 0 }], rnd(1500, 2600)); }
    });
    return 4200;
  };
  E.lightning = function () {
    var w = W(), h = H();
    tint('rgba(5,8,25,.78)', 300, 3200, 600);
    var bolt = function () {
      var x = rnd(0.2, 0.8) * w, y = 0, d = 'M' + x.toFixed(0) + ' 0', br = '';
      while (y < h) { x += rnd(-60, 60); y += rnd(50, 110); d += 'L' + x.toFixed(0) + ' ' + y.toFixed(0); if (Math.random() < 0.35) { var bx = x, by = y, bd = 'M' + bx.toFixed(0) + ' ' + by.toFixed(0); for (var k = 0; k < 3; k++) { bx += rnd(-70, 70); by += rnd(40, 80); bd += 'L' + bx.toFixed(0) + ' ' + by.toFixed(0); } br += '<path d="' + bd + '" stroke-width="2"/>'; } }
      var e = add('position:absolute;inset:0;pointer-events:none;opacity:0;filter:drop-shadow(0 0 10px #9fd3ff) drop-shadow(0 0 22px #5aa9ff)', '<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 ' + w + ' ' + h + '" style="display:block"><g fill="none" stroke="#fff" stroke-linecap="round" stroke-linejoin="round"><path d="' + d + '" stroke-width="5"/>' + br + '</g></svg>');
      an(e, [{ opacity: 1 }, { opacity: 0.2, offset: 0.3 }, { opacity: 1, offset: 0.45 }, { opacity: 0 }], 520, { easing: 'linear' }); flash('rgba(230,240,255,.8)', 280); shake(16, 330); snd('thunder'); vib([60, 30, 90]);
    };
    [350, 1100, 1700, 2250].forEach(function (t) { at(t, bolt); });
    return 3800;
  };
  E.ghost = function () {
    var w = W(), h = H(), gh = Math.min(h * 0.8, w * 1.3), gw = gh * 0.8;
    var bg = add('position:absolute;inset:0;background:#000;opacity:0'); an(bg, [{ opacity: 0 }, { opacity: 0.95 }], 500); at(3100, function () { an(bg, [{ opacity: 0.95 }, { opacity: 0 }], 500); });
    var g = add('position:absolute;left:50%;top:50%;width:' + gw + 'px;height:' + gh + 'px;margin:' + (-gh / 2) + 'px 0 0 ' + (-gw / 2) + 'px;opacity:0;filter:drop-shadow(0 0 30px rgba(190,220,255,.8))', A.ghost());
    at(900, function () { snd('scream'); vib([100, 40, 150, 40, 200]); flash('#fff', 140); an(g, [{ transform: 'scale(.05) translateY(40%)', opacity: 0 }, { transform: 'scale(.6) rotate(-4deg)', opacity: 1, offset: 0.4 }, { transform: 'scale(1.05) rotate(3deg)', opacity: 1 }], 900, { easing: 'cubic-bezier(.5,0,.9,.4)' }); shake(18, 600); });
    at(1900, function () { flash('#fff', 120); an(g, [{ transform: 'scale(1.05) rotate(3deg)', opacity: 1 }, { transform: 'scale(1.08) rotate(-3deg)', opacity: 1 }, { transform: 'scale(1.05) rotate(3deg)', opacity: 1 }], 600, { iterations: 2 }); });
    at(2900, function () { an(g, [{ opacity: 1 }, { opacity: 0 }], 400); });
    return 3800;
  };
  E.bomb = function () {
    var w = W(), h = H(), bs = Math.min(w * 0.55, 260);
    var b = add('position:absolute;left:50%;top:50%;width:' + bs + 'px;height:' + bs * 1.1 + 'px;margin:' + (-bs * 0.55) + 'px 0 0 ' + (-bs / 2) + 'px;filter:drop-shadow(0 16px 12px rgba(0,0,0,.45))', A.bomb());
    an(b, [{ transform: 'scale(0) translateY(-60%)' }, { transform: 'scale(1) translateY(0)' }], 400, { easing: 'cubic-bezier(.2,.9,.3,1.3)' });
    var spark = add('position:absolute;left:calc(50% + ' + (bs * 0.16 - 9) + 'px);top:calc(50% + ' + (-bs * 0.45 - 9) + 'px);width:18px;height:18px;border-radius:50%;background:radial-gradient(circle,#fff,#ffeb3b 40%,#ff6d00);box-shadow:0 0 14px #ff9100');
    an(spark, [{ transform: 'scale(1)' }, { transform: 'scale(1.5)' }, { transform: 'scale(.8)' }, { transform: 'scale(1.4)' }], 180, { iterations: 14 });
    [500, 1000, 1500].forEach(function (t) { snd('tick', t); });
    at(2000, function () {
      b.style.display = 'none'; spark.style.display = 'none'; snd('boom'); vib([200, 60, 120]); shake(44, 700); flash('#fff', 260);
      var fb = add('position:absolute;left:50%;top:50%;width:60vmax;height:60vmax;margin:-30vmax 0 0 -30vmax;border-radius:50%;background:radial-gradient(circle,#fff 0,#ffe082 12%,#ff9800 35%,#e53935 58%,rgba(120,20,0,.7) 75%,transparent 80%)'); an(fb, [{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(1.1)', opacity: 1, offset: 0.35 }, { transform: 'scale(1.4)', opacity: 0 }], 1300);
      var ring = add('position:absolute;left:50%;top:50%;width:40vmax;height:40vmax;margin:-20vmax 0 0 -20vmax;border-radius:50%;border:10px solid rgba(255,255,255,.8)'); an(ring, [{ transform: 'scale(0)', opacity: 1 }, { transform: 'scale(2.4)', opacity: 0 }], 900);
      var sm = add('position:absolute;inset:0;background:radial-gradient(circle at 50% 55%,rgba(40,30,30,.85),rgba(10,10,10,.92));opacity:0'); an(sm, [{ opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0 }], 2200, { delay: 250 });
      for (var i = 0; i < 40; i++) { var a = rnd(0, 6.283), d = rnd(150, Math.max(w, h) * 0.8), s = rnd(6, 14), p = add('position:absolute;left:50%;top:50%;width:' + s + 'px;height:' + s + 'px;border-radius:50%;background:' + pick(['#ffeb3b', '#ff9800', '#ff5722']) + ';box-shadow:0 0 8px #ff9800'); an(p, [{ transform: 'translate(0,0)', opacity: 1 }, { transform: 'translate(' + Math.cos(a) * d + 'px,' + Math.sin(a) * d + 'px)', opacity: 0 }], rnd(800, 1500)); }
    });
    return 4800;
  };
  E.snow = function () {
    var h = H();
    tint('rgba(170,205,255,.22)', 600, 4500, 800);
    var fr = add('position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,rgba(255,255,255,0) 45%,rgba(220,240,255,.75) 100%)'); an(fr, [{ opacity: 0 }, { opacity: 1 }], 1500); at(4500, function () { an(fr, [{ opacity: 1 }, { opacity: 0 }], 800); });
    snd('wind'); vib(30);
    for (var i = 0; i < 95; i++) { var s = rnd(8, 30), p = add('position:absolute;left:' + rnd(-3, 100) + '%;top:-8%;width:' + s + 'px;height:' + s + 'px;opacity:' + rnd(0.6, 1) + ';filter:drop-shadow(0 1px 2px rgba(80,120,170,.5))', Math.random() < 0.55 ? A.snow() : '<div style="width:100%;height:100%;border-radius:50%;background:#fff"></div>'), sw = rnd(30, 90); an(p, [{ transform: 'translate(0,0) rotate(0deg)' }, { transform: 'translate(' + sw + 'px,' + h * 0.35 + 'px) rotate(120deg)', offset: 0.33 }, { transform: 'translate(' + (-sw) + 'px,' + h * 0.7 + 'px) rotate(240deg)', offset: 0.66 }, { transform: 'translate(' + sw * 0.5 + 'px,' + h * 1.15 + 'px) rotate(360deg)' }], rnd(3200, 5200), { delay: rnd(0, 1800), easing: 'linear' }); }
    return 6200;
  };
  /* ---- registry + hooks ---- */
  var LIST = [
['mlaugh', 'Laugh Rain', 'Laughing emojis everywhere', 'linear-gradient(160deg,#ffd54f,#ff8f00)', 'laugh'],
    ['mslap', 'Slap', 'Hit their screen', 'linear-gradient(160deg,#ff7a59,#c62828)', 'hand'],
    ['mkiss', 'Kiss', 'Leave a lipstick mark', 'linear-gradient(160deg,#ff6f91,#c2185b)', 'lips'],
    ['mheart', 'Heart Rain', 'Hearts all over', 'linear-gradient(160deg,#ff8fab,#e91e63)', 'heart'],
    ['mhug', 'Hug', 'A big warm hug', 'linear-gradient(160deg,#ffb74d,#ef6c00)', 'hug'],
    ['mrose', 'Rose', 'A rose for you', 'linear-gradient(160deg,#f06292,#880e4f)', 'rose'],
    ['mletter', 'Love Letter', 'Open the envelope', 'linear-gradient(160deg,#ffd54f,#ff8f00)', 'envelope'],
    ['mpillow', 'Pillow Fight', 'Feathers everywhere', 'linear-gradient(160deg,#ba68c8,#6a1b9a)', 'pillow'],
    ['mtomato', 'Tomato Splat', 'Splat on screen', 'linear-gradient(160deg,#ef5350,#b71c1c)', 'tomato'],
    ['mballoon', 'Water Balloon', 'Splash!', 'linear-gradient(160deg,#4fc3f7,#0277bd)', 'balloon'],
    ['mpoke', 'Poke', 'Poke poke poke', 'linear-gradient(160deg,#4db6ac,#00695c)', 'finger'],
    ['mtickle', 'Tickle', 'Feather tickle', 'linear-gradient(160deg,#f48fb1,#ad1457)', 'feather'],
    ['mcrack', 'Cracked Screen', 'Glass breaks', 'linear-gradient(160deg,#78909c,#263238)', 'crack'],
    ['mconfetti', 'Confetti Pop', 'Party popper', 'linear-gradient(160deg,#ffca28,#ab47bc)', 'confetti'],
    ['mfireworks', 'Fireworks', 'Night sky show', 'linear-gradient(160deg,#5c6bc0,#1a237e)', 'fire'],
    ['mgift', 'Gift Box', 'Open a surprise', 'linear-gradient(160deg,#ef5350,#6a1b9a)', 'gift'],
    ['mlightning', 'Lightning', 'Thunder strike', 'linear-gradient(160deg,#5c7cfa,#1b1f4b)', 'bolt'],
    ['mghost', 'Ghost Boo', 'Surprise scare', 'linear-gradient(160deg,#607d8b,#111)', 'ghost'],
    ['mbomb', 'Bomb', 'Tick tick boom', 'linear-gradient(160deg,#ff8a50,#bf360c)', 'bomb'],
    ['msnow', 'Snowfall', 'Winter snow', 'linear-gradient(160deg,#81d4fa,#3f6fb5)', 'snow']
  ];
  A.laugh = function () { return S('0 0 64 64', '<circle cx="32" cy="32" r="28" fill="#ffd54f"/><circle cx="23" cy="26" r="4" fill="#4a2c00"/><circle cx="41" cy="26" r="4" fill="#4a2c00"/><path d="M18 35Q32 58 46 35Z" fill="#4a2c00"/>'); };
E.laugh = function () {
  var layer = document.createElement('div');
  layer.style.cssText = 'position:fixed;inset:0;z-index:100030;pointer-events:none;overflow:hidden';
  document.body.appendChild(layer);
  var faces = [0x1F602, 0x1F923, 0x1F606, 0x1F604].map(function (c) { return String.fromCodePoint(c); });
  for (var i = 0; i < 70; i++) {
    var s = document.createElement('div');
    s.textContent = faces[i % faces.length];
    s.style.cssText = 'position:absolute;top:0;left:' + (Math.random() * 100) + '%;font-size:' + (28 + Math.random() * 26) + 'px';
    layer.appendChild(s);
    var spin = (Math.random() < 0.5 ? -1 : 1) * 360;
    s.animate([{ transform: 'translateY(-12vh) rotate(0deg)' }, { transform: 'translateY(112vh) rotate(' + spin + 'deg)' }], { duration: 2200 + Math.random() * 1400, delay: Math.random() * 2200, easing: 'linear', fill: 'both' });
  }
  try { navigator.vibrate && navigator.vibrate([30, 40, 30]); } catch (e) {}
  setTimeout(function () { layer.remove(); }, 4800);
  return 4800;
};
LIST.forEach(function (r) { REG[r[0]] = { id: r[0], t: r[1], s: r[2], bg: r[3], ic: A[r[4]], run: E[r[0].slice(1)] }; });
  var st = document.createElement('style');
  st.textContent = '.hc-fxc{position:relative;display:block;width:224px;max-width:100%;border-radius:20px;padding:12px 14px;color:#fff;cursor:pointer;box-shadow:0 4px 0 rgba(0,0,0,.2),0 9px 16px rgba(0,0,0,.25);user-select:none;-webkit-user-select:none;overflow:hidden;box-sizing:border-box}.hc-fxc .ic{width:40px;height:40px;float:left;margin-right:10px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))}.hc-fxc .tt{font:800 14px Poppins,system-ui,sans-serif;padding-top:2px}.hc-fxc .tp{font:500 12px system-ui,sans-serif;opacity:.95;margin-top:2px}.hc-fxc .x{clear:both;padding-top:8px;font:500 14px system-ui,sans-serif;word-break:break-word;filter:blur(7px);transition:filter .4s}.hc-fxc.done .x,.hc-b.me .hc-fxc .x{filter:none}.hc-fxc.done .tp{display:none}';
  document.head.appendChild(st);
  var _fp = window.fxParse; window.fxParse = function (b) { var r = _fp(b); if (r) return r; var m = /^~fx:(m[a-z]+)~([\s\S]*)$/.exec(String(b || '')); return m && REG[m[1]] ? { id: m[1], text: m[2] } : null; };
  var _pl = window.fxPlain; window.fxPlain = function (b) { var f = window.fxParse(b); return f && REG[f.id] ? 'Magic: ' + REG[f.id].t : _pl(b); };
  var _fh = window.fxHtml; window.fxHtml = function (f, mid, created) { if (f && window.RXC[f.id]) return '<div class="hc-bigrx" data-lot="' + f.id + '">' + window.RXC[f.id] + '</div>';
    var d = REG[f.id]; if (!d) return _fh(f, mid, created);
    var sid = String(mid || '').replace(/[^\w-]/g, '');
    return '<div class="hc-mg hc-fxc' + (doneL.indexOf(sid) >= 0 ? ' done' : '') + '" data-fx="' + f.id + '" data-sid="' + sid + '" style="background:' + d.bg + '"><div class="ic">' + d.ic() + '</div><div class="tt">' + d.t + '</div><div class="tp">Tap to open</div><div class="x">' + esc(f.text) + '</div></div>';
  };
  var markDone = function (sid) { if (!sid) return; if (doneL.indexOf(sid) < 0) { doneL.push(sid); if (doneL.length > 300) doneL.shift(); try { localStorage.setItem('hc-mgdone', JSON.stringify(doneL)); } catch (e) {} } document.querySelectorAll('.hc-fxc[data-sid="' + sid + '"]').forEach(function (n) { n.classList.add('done'); }); };
  var play = function (id, sid) {
    var d = REG[id]; if (!d || !d.run) return;
    var o = stage(); ac(); var t0 = Date.now(), ms = 3000;
    try { ms = d.run() || 3000; } catch (e) { close(); return; }
    var fin = function () { if (cur !== o) return; markDone(sid); an(o, [{ opacity: 1 }, { opacity: 0 }], 320); setTimeout(function () { if (cur === o) close(); }, 340); };
    o.addEventListener('click', function () { if (Date.now() - t0 > 700) fin(); });
    at(ms, fin);
  };
  document.addEventListener('click', function (e) { var b = e.target.closest ? e.target.closest('.hc-fxc') : null; if (!b) return; play(b.getAttribute('data-fx'), b.getAttribute('data-sid')); });
  window.__fxCards = function (card, send, mk) {
    LIST.forEach(function (r) { var d = REG[r[0]], w = mk('div', 'margin-top:8px;height:46px;display:flex;align-items:center'); var ic = mk('div', 'width:46px;height:46px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.35))'); ic.innerHTML = d.ic(); w.appendChild(ic); card(d.t, d.s, d.bg, function () { return send(d.id, function (t) { return t; }); }, w); });
  };
  window.__fxPlay = play;
})();

window.__buildMagic = (box, send) => {
  const mk = (tag, css, txt) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (txt) e.textContent = txt; return e; };
  const hint = mk('div', 'font:600 12px system-ui,sans-serif;color:#6b7c85;padding:0 2px 10px', 'Scratch, Fog & Capsule cards need a message. Others send directly.');
  const grid = mk('div', 'display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:12px');
  const card = (title, sub, bg, fn, extra) => {
    const b = mk('div', 'border-radius:16px;padding:14px;cursor:pointer;color:#fff;box-shadow:0 4px 0 rgba(0,0,0,.18);background:' + bg);
    b.appendChild(mk('div', 'font:800 15px Poppins,system-ui,sans-serif', title)); b.appendChild(mk('div', 'font:500 12px system-ui,sans-serif;opacity:.92;margin-top:4px', sub)); if (extra) b.appendChild(extra);
    b.onclick = (e) => { if (e.target.tagName === 'INPUT') return; const r = fn(); if (r === 0) { hint.textContent = 'Type a message first!'; hint.style.color = '#d32f2f'; } else if (r === 1) { hint.textContent = 'Sent!'; hint.style.color = '#2e7d32'; } else { hint.style.color = '#d32f2f'; } };
    grid.appendChild(b);
  };
  card('Scratch Card', 'Scratch to reveal the message', 'linear-gradient(160deg,#ffb300,#f57c00)', () => send('mscratch', (t) => t));
  card('Fog Wipe', 'Wipe the fog to read', 'linear-gradient(160deg,#42a5f5,#1565c0)', () => send('mfog', (t) => t));
if (window.__fxCards) window.__fxCards(card, send, mk);
  const pad = (n) => (n < 10 ? '0' : '') + n, fmt = (d) => d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + 'T' + pad(d.getHours()) + ':' + pad(d.getMinutes());
  const dt = mk('input', 'width:100%;box-sizing:border-box;margin-top:8px;padding:6px;border:0;border-radius:8px;color:#222;font:12px system-ui,sans-serif'); dt.type = 'datetime-local'; dt.min = fmt(new Date()); dt.value = fmt(new Date(Date.now() + 3600000));
  card('Time Capsule', 'Opens at the time you pick', 'linear-gradient(160deg,#5c6bc0,#283593)', () => send('mcap', (t) => { const ms = new Date(dt.value).getTime(); if (!(ms > Date.now() + 60000)) { hint.textContent = 'Pick a future time (at least 1 minute ahead).'; return null; } return Math.floor(ms / 1000) + '|' + t; }), dt);
  box.append(hint, grid);
};
}
{
const compose = $('hc-send').parentElement, inp = $('hc-input');
const FE = String.fromCharCode(0xFE0F);
const CATS = [
['Smileys', '\uD83D\uDE00', '\uD83D\uDE00\uD83D\uDE03\uD83D\uDE04\uD83D\uDE01\uD83D\uDE06\uD83D\uDE05\uD83D\uDE02\uD83E\uDD23\uD83E\uDD72\u263A\uFE0F\uD83D\uDE0A\uD83D\uDE07\uD83D\uDE42\uD83D\uDE43\uD83D\uDE09\uD83D\uDE0C\uD83D\uDE0D\uD83E\uDD70\uD83D\uDE18\uD83D\uDE17\uD83D\uDE19\uD83D\uDE1A\uD83D\uDE0B\uD83D\uDE1B\uD83D\uDE1D\uD83D\uDE1C\uD83E\uDD2A\uD83E\uDD28\uD83E\uDDD0\uD83E\uDD13\uD83D\uDE0E\uD83E\uDD78\uD83E\uDD29\uD83E\uDD73\uD83D\uDE0F\uD83D\uDE12\uD83D\uDE1E\uD83D\uDE14\uD83D\uDE1F\uD83D\uDE15\uD83D\uDE41\u2639\uFE0F\uD83D\uDE23\uD83D\uDE16\uD83D\uDE2B\uD83D\uDE29\uD83E\uDD7A\uD83D\uDE22\uD83D\uDE2D\uD83D\uDE24\uD83D\uDE20\uD83D\uDE21\uD83E\uDD2C\uD83E\uDD2F\uD83D\uDE33\uD83E\uDD75\uD83E\uDD76\uD83D\uDE31\uD83D\uDE28\uD83D\uDE30\uD83D\uDE25\uD83D\uDE13\uD83E\uDD17\uD83E\uDD14\uD83E\uDEE3\uD83E\uDD2D\uD83E\uDD2B\uD83E\uDD25\uD83D\uDE36\uD83D\uDE10\uD83D\uDE11\uD83D\uDE2C\uD83D\uDE44\uD83D\uDE2F\uD83D\uDE26\uD83D\uDE27\uD83D\uDE2E\uD83D\uDE32\uD83E\uDD71\uD83D\uDE34\uD83E\uDD24\uD83D\uDE2A\uD83D\uDE35\uD83E\uDD10\uD83E\uDD74\uD83E\uDD22\uD83E\uDD2E\uD83E\uDD27\uD83D\uDE37\uD83E\uDD12\uD83E\uDD15\uD83E\uDD11\uD83E\uDD20\uD83D\uDE08\uD83D\uDC7F\uD83D\uDC79\uD83D\uDC7A\uD83E\uDD21\uD83D\uDCA9\uD83D\uDC7B\uD83D\uDC80\u2620\uFE0F\uD83D\uDC7D\uD83E\uDD16\uD83C\uDF83'],
['People', '\uD83D\uDC4B', '\uD83D\uDC4B\uD83E\uDD1A\uD83D\uDD90\uFE0F\u270B\uD83D\uDD96\uD83D\uDC4C\uD83E\uDD0C\uD83E\uDD0F\u270C\uFE0F\uD83E\uDD1E\uD83E\uDD1F\uD83E\uDD18\uD83E\uDD19\uD83D\uDC48\uD83D\uDC49\uD83D\uDC46\uD83D\uDD95\uD83D\uDC47\u261D\uFE0F\uD83D\uDC4D\uD83D\uDC4E\u270A\uD83D\uDC4A\uD83E\uDD1B\uD83E\uDD1C\uD83D\uDC4F\uD83D\uDE4C\uD83D\uDC50\uD83E\uDD32\uD83E\uDD1D\uD83D\uDE4F\u270D\uFE0F\uD83D\uDC85\uD83E\uDD33\uD83D\uDCAA\uD83E\uDDBE\uD83E\uDDB5\uD83E\uDDB6\uD83D\uDC42\uD83D\uDC43\uD83E\uDDE0\uD83D\uDC40\uD83D\uDC41\uFE0F\uD83D\uDC45\uD83D\uDC44'],
['Hearts', '\u2764\uFE0F', '\u2764\uFE0F\uD83E\uDDE1\uD83D\uDC9B\uD83D\uDC9A\uD83D\uDC99\uD83D\uDC9C\uD83D\uDDA4\uD83E\uDD0D\uD83E\uDD0E\uD83D\uDC94\u2763\uFE0F\uD83D\uDC95\uD83D\uDC9E\uD83D\uDC93\uD83D\uDC97\uD83D\uDC96\uD83D\uDC98\uD83D\uDC9D\uD83D\uDC9F\uD83D\uDC8B\uD83D\uDCAF\uD83D\uDCA2\uD83D\uDCA5\uD83D\uDCAB\uD83D\uDCA6\uD83D\uDCA8\uD83D\uDD73\uFE0F\uD83D\uDCAC\uD83D\uDCAD\uD83D\uDCA4'],
['Nature', '\uD83D\uDC36', '\uD83D\uDC36\uD83D\uDC31\uD83D\uDC2D\uD83D\uDC39\uD83D\uDC30\uD83E\uDD8A\uD83D\uDC3B\uD83D\uDC3C\uD83D\uDC28\uD83D\uDC2F\uD83E\uDD81\uD83D\uDC2E\uD83D\uDC37\uD83D\uDC38\uD83D\uDC35\uD83D\uDE48\uD83D\uDE49\uD83D\uDE4A\uD83D\uDC14\uD83D\uDC27\uD83D\uDC26\uD83D\uDC24\uD83E\uDD86\uD83E\uDD85\uD83E\uDD89\uD83E\uDD87\uD83D\uDC3A\uD83D\uDC17\uD83D\uDC34\uD83E\uDD84\uD83D\uDC1D\uD83D\uDC1B\uD83E\uDD8B\uD83D\uDC0C\uD83D\uDC1E\uD83D\uDC1C\uD83D\uDC22\uD83D\uDC0D\uD83D\uDC19\uD83E\uDD91\uD83E\uDD80\uD83D\uDC20\uD83D\uDC2C\uD83D\uDC33\uD83E\uDD88\uD83D\uDC18\uD83E\uDD92\uD83D\uDC12\uD83C\uDF38\uD83D\uDCAE\uD83C\uDF39\uD83C\uDF3A\uD83C\uDF3B\uD83C\uDF3C\uD83C\uDF37\uD83C\uDF31\uD83C\uDF32\uD83C\uDF33\uD83C\uDF34\uD83C\uDF35\uD83C\uDF40\uD83C\uDF41\uD83C\uDF42\uD83C\uDF43'],
['Food', '\uD83C\uDF4E', '\uD83C\uDF4E\uD83C\uDF50\uD83C\uDF4A\uD83C\uDF4B\uD83C\uDF4C\uD83C\uDF49\uD83C\uDF47\uD83C\uDF53\uD83E\uDED0\uD83C\uDF52\uD83C\uDF51\uD83E\uDD6D\uD83C\uDF4D\uD83E\uDD65\uD83E\uDD5D\uD83C\uDF45\uD83E\uDD51\uD83C\uDF46\uD83E\uDD55\uD83C\uDF3D\uD83C\uDF36\uFE0F\uD83E\uDD54\uD83C\uDF5E\uD83E\uDDC0\uD83C\uDF57\uD83C\uDF56\uD83C\uDF2D\uD83C\uDF54\uD83C\uDF5F\uD83C\uDF55\uD83C\uDF2E\uD83C\uDF2F\uD83C\uDF5D\uD83C\uDF5C\uD83C\uDF72\uD83C\uDF5B\uD83C\uDF63\uD83C\uDF71\uD83C\uDF64\uD83C\uDF59\uD83C\uDF5A\uD83C\uDF66\uD83C\uDF67\uD83C\uDF68\uD83C\uDF69\uD83C\uDF6A\uD83C\uDF82\uD83C\uDF70\uD83E\uDDC1\uD83C\uDF6B\uD83C\uDF6C\uD83C\uDF6D\u2615\uD83C\uDF75\uD83E\uDD64\uD83C\uDF7A\uD83C\uDF77\uD83E\uDD42\uD83C\uDF7E'],
['Activity', '\u26BD', '\u26BD\uD83C\uDFC0\uD83C\uDFC8\u26BE\uD83C\uDFBE\uD83C\uDFD0\uD83C\uDFC9\uD83C\uDFB1\uD83C\uDFD3\uD83C\uDFF8\uD83E\uDD4A\uD83C\uDFAF\uD83C\uDFAE\uD83C\uDFB2\uD83C\uDFA7\uD83C\uDFA4\uD83C\uDFAC\uD83C\uDFA8\uD83C\uDFAD\uD83C\uDFB9\uD83E\uDD41\uD83C\uDFB8\uD83C\uDFBB\uD83C\uDFC6\uD83E\uDD47\uD83E\uDD48\uD83E\uDD49\uD83C\uDF89\uD83C\uDF8A\uD83C\uDF81\uD83C\uDF88\uD83C\uDF80\uD83E\uDE94\u2728\uD83D\uDD25\u2B50\uD83C\uDF1F\u26A1\uD83C\uDF08\u2600\uFE0F\uD83C\uDF19'],
['Travel', '\uD83D\uDE97', '\uD83D\uDE97\uD83D\uDE95\uD83D\uDE8C\uD83C\uDFCE\uFE0F\uD83D\uDE93\uD83D\uDE91\uD83D\uDE92\uD83D\uDE9A\uD83C\uDFCD\uFE0F\uD83D\uDEB2\u2708\uFE0F\uD83D\uDE80\uD83D\uDE81\u26F5\uD83D\uDEA2\uD83C\uDFE0\uD83C\uDFEB\uD83C\uDFE5\uD83C\uDFF0\uD83D\uDDFC\uD83D\uDDFD\u26EA\uD83D\uDD4C\uD83D\uDED5\uD83D\uDD4D\uD83C\uDF0B\uD83C\uDFD6\uFE0F\uD83C\uDFDD\uFE0F'],
['Objects', '\uD83D\uDCA1', '\uD83D\uDCF1\uD83D\uDCBB\u2328\uFE0F\uD83D\uDDA5\uFE0F\uD83D\uDCF7\uD83D\uDCF9\uD83C\uDFA5\uD83D\uDCDE\u260E\uFE0F\uD83D\uDCFA\u23F0\u231A\uD83D\uDCA1\uD83D\uDD26\uD83D\uDCDA\uD83D\uDCD6\u270F\uFE0F\uD83D\uDCDD\uD83D\uDCCC\uD83D\uDCCE\u2702\uFE0F\uD83D\uDD12\uD83D\uDD11\uD83D\uDD28\uD83D\uDCB0\uD83D\uDCB3\uD83D\uDC8E\u2699\uFE0F\uD83E\uDDF2\uD83D\uDC8A\uD83E\uDE7A\uD83E\uDDF4\uD83D\uDED2\uD83C\uDF93\uD83D\uDC51\uD83D\uDC8D\uD83D\uDC53'],
['Symbols', '\u2705', '\u2705\u274C\u2B55\u2757\u2753\u203C\uFE0F\u2049\uFE0F\uD83D\uDCAF\uD83D\uDD14\uD83D\uDD15\u2795\u2796\u2797\u2714\uFE0F\u267B\uFE0F\u26A0\uFE0F\uD83D\uDEAB\uD83C\uDD97\uD83C\uDD92\uD83C\uDD95\uD83D\uDD34\uD83D\uDFE0\uD83D\uDFE1\uD83D\uDFE2\uD83D\uDD35\uD83D\uDFE3\u26AB\u26AA']
];
const split = (s) => { const out = []; for (const ch of s) { if (ch === FE && out.length) out[out.length - 1] += ch; else out.push(ch); } return out; };
const urlOf = (e) => 'https://cdn.jsdelivr.net/npm/emoji-datasource-apple@15.1.2/img/apple/64/' + Array.from(e).map((c) => c.codePointAt(0).toString(16)).join('-') + '.png';
let recent = [];
try { recent = JSON.parse(localStorage.getItem('hc-recent-emoji') || '[]').filter((x) => typeof x === 'string').slice(0, 24); } catch (e) {}
const remember = (e) => { recent = [e].concat(recent.filter((x) => x !== e)).slice(0, 24); try { localStorage.setItem('hc-recent-emoji', JSON.stringify(recent)); } catch (er) {} };
const fire = () => inp.dispatchEvent(new Event('input', { bubbles: true }));
const insert = (e) => { const s = inp.selectionStart == null ? inp.value.length : inp.selectionStart; const en = inp.selectionEnd == null ? s : inp.selectionEnd; inp.setRangeText(e, s, en, 'end'); fire(); remember(e); };
const del = () => {
const s = inp.selectionStart == null ? inp.value.length : inp.selectionStart; const en = inp.selectionEnd == null ? s : inp.selectionEnd;
if (s !== en) { inp.setRangeText('', s, en, 'end'); fire(); return; }
if (s <= 0) return;
const before = Array.from(inp.value.slice(0, s)); const last = before.pop(); let cut = last.length;
if (last === FE && before.length) cut += before.pop().length;
inp.setRangeText('', s - cut, s, 'end'); fire();
};
const SMILE = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#1ca7e8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M8 14.2c1 1.5 2.4 2.3 4 2.3s3-.8 4-2.3"/><circle cx="9" cy="9.6" r=".9" fill="#6b7c85"/><circle cx="15" cy="9.6" r=".9" fill="#6b7c85"/></svg>';
const KEYB = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#6b7c85" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10"/></svg>';
const BACK = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#6b7c85" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h11a1.5 1.5 0 0 1 1.5 1.5v11A1.5 1.5 0 0 1 20 19H9l-6.5-7z"/><path d="M13 9.5l5 5M18 9.5l-5 5"/></svg>';
const panel = document.createElement('div');
panel.id = 'hc-emo';
panel.style.cssText = 'display:none;flex:0 0 auto;height:min(42vh,320px);background:#f3f6f9;border-top:1px solid #dde6ee;flex-direction:column;position:relative;z-index:5';
const tabs = document.createElement('div');
tabs.style.cssText = 'display:flex;align-items:center;gap:2px;padding:6px 8px;background:#fff;overflow-x:auto;flex:0 0 auto';
const body = document.createElement('div');
body.style.cssText = 'position:relative;flex:1;min-height:0;overflow-y:auto;padding:4px 8px 12px;-webkit-overflow-scrolling:touch';
const bk = document.createElement('button');
bk.type = 'button'; bk.setAttribute('aria-label', 'Delete'); bk.innerHTML = BACK;
bk.style.cssText = 'margin-left:auto;border:0;background:transparent;width:40px;height:36px;cursor:pointer;flex:0 0 auto;display:flex;align-items:center;justify-content:center;padding:0';
bk.onclick = del;
const mkEmo = (e) => {
const b = document.createElement('button');
b.type = 'button';
b.style.cssText = 'border:0;background:transparent;padding:4px;cursor:pointer;display:flex;align-items:center;justify-content:center;height:42px';
const im = new Image();
im.alt = e; im.loading = 'lazy'; im.decoding = 'async'; im.width = 28; im.height = 28; im.draggable = false;
im.onerror = () => { const sp = document.createElement('span'); sp.textContent = e; sp.style.fontSize = '26px'; im.replaceWith(sp); };
im.src = urlOf(e);
b.appendChild(im);
b.onclick = () => insert(e);
return b;
};
const sections = [];
const addSection = (name, list) => {
const h = document.createElement('div');
h.textContent = name;
h.style.cssText = 'font:600 12px system-ui,sans-serif;color:#6b7c85;padding:10px 4px 4px';
const g = document.createElement('div');
g.style.cssText = 'display:grid;grid-template-columns:repeat(auto-fill,minmax(42px,1fr))';
list.forEach((e) => g.appendChild(mkEmo(e)));
body.append(h, g);
sections.push(h);
};
let built = false;
const build = () => {
built = true;
const tabBtn = (icon, idx) => {
const t = document.createElement('button');
t.type = 'button'; t.setAttribute('aria-label', 'Category');
t.style.cssText = 'border:0;background:transparent;width:36px;height:36px;border-radius:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;flex:0 0 auto';
const im = new Image(); im.alt = icon; im.width = 22; im.height = 22; im.draggable = false;
im.onerror = () => { const sp = document.createElement('span'); sp.textContent = icon; im.replaceWith(sp); };
im.src = urlOf(icon);
t.appendChild(im);
t.onclick = () => { const h = sections[idx]; if (h) body.scrollTo({ top: h.offsetTop - 4, behavior: 'smooth' }); };
tabs.appendChild(t);
};
let idx = 0;
if (recent.length) { addSection('Recent', recent); tabBtn('\uD83D\uDD52', idx++); }
CATS.forEach((c) => { addSection(c[0], split(c[2])); tabBtn(c[1], idx++); });
tabs.appendChild(bk);
};
panel.append(tabs, body);
const seg = document.createElement('div');
seg.style.cssText = 'display:flex;gap:8px;padding:6px 10px;background:#fff;border-bottom:1px solid #e6edf3;flex:0 0 auto';
const stg = document.createElement('div');
stg.style.cssText = 'display:none;flex:1;min-height:0;overflow-y:auto;padding:12px 10px;gap:14px;flex-wrap:wrap;align-content:flex-start;justify-content:center';
let stBuilt = false;
const toastC = (m) => { const d = document.createElement('div'); d.textContent = m; d.style.cssText = 'position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);background:rgba(0,0,0,.8);color:#fff;padding:10px 20px;border-radius:22px;font:600 14px Poppins,system-ui,sans-serif;z-index:100100;pointer-events:none;transition:opacity .4s'; document.body.appendChild(d); setTimeout(() => { d.style.opacity = '0'; }, 1100); setTimeout(() => d.remove(), 1600); };
const sendStk = (id, txt) => { const keep = inp.value; inp.value = txt; window.__fx = id; sendText(); inp.value = keep; fire(); toastC('Sticker sent'); };
const mkSeg = (label) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.style.cssText = 'border:0;border-radius:16px;padding:6px 16px;font:600 13px system-ui,sans-serif;cursor:pointer'; seg.appendChild(b); return b; };
const sbE = mkSeg('Emoji'), sbS = mkSeg('Sticker'), sbM = mkSeg('Magic');
const mgp = document.createElement('div');
mgp.style.cssText = 'display:none;flex:1;min-height:0;overflow-y:auto;padding:12px 10px';
let mgBuilt = false;
const rxp = document.createElement('div');
rxp.style.cssText = 'display:none;flex:1;min-height:0;overflow-y:auto;padding:12px 10px';
const rxGrid = document.createElement('div');
rxGrid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:10px';
window.RX_LIST.forEach(function (r) {
  const c = document.createElement('button');
  c.type = 'button';
  c.style.cssText = 'border:0;border-radius:16px;padding:12px 4px;background:#fff;box-shadow:0 3px 10px rgba(0,0,0,.12);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px';
  const e = document.createElement('div'); e.textContent = window.RXC[r[0]]; e.style.cssText = 'font-size:40px;line-height:1.1';
  const t = document.createElement('div'); t.textContent = r[2]; t.style.cssText = 'font:600 11px system-ui,sans-serif;color:#51626d';
  c.appendChild(e); c.appendChild(t);
  c.onclick = function () { sendRx(r[0]); };
  rxGrid.appendChild(c);
});
rxp.appendChild(rxGrid);

const sbR = mkSeg('React');
function hlSeg(b, on) { b.style.background = on ? '#1da1e8' : '#eef3f7'; b.style.color = on ? '#fff' : '#51626d'; }
hlSeg(sbR, false);
function hcSugg() {
  const on = flag('hc-sugg') !== '0';document.getElementById('hc').classList.toggle('sg-off',!on);if(!document.getElementById('sgOffCss')){const st=document.createElement('style');st.id='sgOffCss';st.textContent='#hc.sg-off #hc-fxbar{display:none!important}';document.head.appendChild(st);}
  const inpEl = document.getElementById('hc-input');
  const sendEl = document.getElementById('hc-send');
  if (!inpEl || !sendEl) return;
  const q = inpEl.value.trim().toLowerCase();
  let box = document.getElementById('hc-sugg');
  const fire = /fire/.test(q), rib = /ribbon|gift|bow/.test(q);
  if (!on || q.length < 2 || (!fire && !rib)) { if (box) box.remove(); return; }
  if (!box) {
    box = document.createElement('div'); box.id = 'hc-sugg';
    box.style.cssText = 'display:flex;gap:10px;padding:8px 12px;overflow-x:auto;background:#fff;border-top:1px solid #e5e7eb';
    sendEl.parentElement.parentElement.insertBefore(box, sendEl.parentElement);
  }
  box.textContent = '';
  const chip = (label, mid) => {
    const b = document.createElement('button'); b.type = 'button'; b.textContent = label;
    b.style.cssText = 'flex:0 0 auto;border:0;border-radius:20px;padding:8px 14px;background:#1ca7e8;color:#fff;font-weight:600;cursor:pointer';
    b.onclick = () => { box.remove(); sendMg(mid, 'm'); };
    return b;
  };
  if (fire) box.append(chip('Fire', 'mfireworks'));
  if (rib) box.append(chip('Ribbon', 'mgift'));
}

function sendRx(id) { const keep = inp.value; inp.value = window.RXC[id]; window.__fx = id; sendText(); inp.value = keep; fire(); toastC('Reaction sent'); }
sbR.onclick = function () { [sbE, sbS, sbM].forEach(function (x) { hlSeg(x, false); }); hlSeg(sbR, true); tabs.style.display = 'none'; body.style.display = 'none'; stg.style.display = 'none'; mgp.style.display = 'none'; rxp.style.display = 'block'; };
[sbE, sbS, sbM].forEach(function (x) { x.addEventListener('click', function () { rxp.style.display = 'none'; hlSeg(sbR, false); }); });

const askMg = (id, mk) => { const o = document.createElement('div'); o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100060;display:flex;align-items:center;justify-content:center;padding:20px'; const c = document.createElement('div'); c.style.cssText = 'background:#fff;border-radius:16px;padding:16px;width:100%;max-width:340px;box-shadow:0 14px 40px rgba(0,0,0,.3);font-family:Poppins,system-ui,sans-serif;color:#111'; const h = document.createElement('div'); h.textContent = 'Type your message'; h.style.cssText = 'font-weight:700;font-size:16px;margin-bottom:10px'; const ta = document.createElement('textarea'); ta.rows = 4; ta.placeholder = 'Message...'; ta.style.cssText = 'width:100%;box-sizing:border-box;border:1px solid #cfd8dc;border-radius:10px;padding:10px;font:14px Poppins,system-ui,sans-serif;resize:none;outline:none'; const r = document.createElement('div'); r.style.cssText = 'display:flex;gap:10px;justify-content:flex-end;margin-top:12px'; const bt = (t, bg, col, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.cssText = 'border:0;border-radius:18px;padding:8px 20px;font:600 14px Poppins,system-ui,sans-serif;cursor:pointer;background:' + bg + ';color:' + col; b.onclick = fn; r.appendChild(b); }; bt('Cancel', '#eceff1', '#37474f', () => o.remove()); bt('Send', '#1ca7e8', '#fff', () => { const v = ta.value.trim(); if (!v) { ta.focus(); return; } if (dtp) { if (!dtp.value) { toastC('Set  Time  First!!! '); return; } cardDt.value = dtp.value; } o.remove(); inp.value = v; sendMg(id, mk); }); const cardDt = document.querySelector('#hc-emo input[type=datetime-local]'); let dtp = null; if (id === 'mcap' && cardDt) { const l = document.createElement('div'); l.textContent = 'Opens at'; l.style.cssText = 'font-weight:600;font-size:13px;margin:10px 0 4px'; dtp = document.createElement('input'); dtp.type = 'datetime-local'; dtp.min = cardDt.min; dtp.style.cssText = 'width:100%;box-sizing:border-box;border:1px solid #cfd8dc;border-radius:10px;padding:8px;font:14px system-ui,sans-serif'; c.append(h, ta, l, dtp, r); } else c.append(h, ta, r); o.appendChild(c); o.onclick = (e) => { if (e.target === o) o.remove(); }; document.body.appendChild(o); setTimeout(() => ta.focus(), 50); };
const sendMg = (id, mk) => { let t = inp.value.trim(); if (!t) { if (['mscratch', 'mfog', 'mcap'].indexOf(id) >= 0) { askMg(id, mk); return 3; } t = '\u200B'; } const b = mk(t); if (b == null) { toastC('Pick a future time (at least 1 minute ahead)'); return 2; } inp.value = b; window.__fx = id; sendText(); toastC('Magic sent'); return 1; };
const setMode = (m) => {
  const s = m === 's';
  tabs.style.display = m === 'e' ? 'flex' : 'none'; body.style.display = m === 'e' ? '' : 'none'; stg.style.display = s ? 'flex' : 'none'; mgp.style.display = m === 'm' ? 'block' : 'none';
  [[sbE, 'e'], [sbS, 's'], [sbM, 'm']].forEach((x) => { const on = x[1] === m; x[0].style.background = on ? '#1da1e8' : '#eef3f7'; x[0].style.color = on ? '#fff' : '#51626d'; });
  if (m === 'm' && !mgBuilt) { mgBuilt = true; window.__buildMagic(mgp, sendMg); }
  if (s && !stBuilt) {
    stBuilt = true;
    (window.__stkList || []).forEach((x) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', x[1]); b.style.cssText = 'border:0;background:transparent;padding:0;cursor:pointer;width:' + (x[0].length < 3 ? 170 : 104) + 'px'; b.innerHTML = window.fxHtml({ id: x[0], text: x[1] }, 'stk-' + x[0], null); b.onclick = () => sendStk(x[0], x[1]); stg.appendChild(b); });
  }
};
sbE.onclick = () => setMode('e'); sbS.onclick = () => setMode('s'); sbM.onclick = () => setMode('m');
panel.insertBefore(seg, tabs); panel.appendChild(stg); panel.appendChild(mgp); panel.appendChild(rxp); setMode('e');
const wrap = document.createElement('div');
wrap.style.cssText = 'position:relative;flex:1 1 auto;min-width:0;display:flex;align-items:center';
const btn = document.createElement('button');
btn.type = 'button'; btn.setAttribute('aria-label', 'Emoji'); btn.innerHTML = SMILE;
btn.style.cssText = 'position:absolute;left:6px;top:50%;transform:translateY(-50%);width:34px;height:34px;border:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0;z-index:2';
inp.parentElement.insertBefore(wrap, inp);
wrap.appendChild(inp);
inp.style.width = '100%';
inp.style.paddingLeft = '44px';
wrap.appendChild(btn);
compose.parentElement.insertBefore(panel, compose.nextSibling);
let open = false;
const openPanel = () => {
if (!built) build();
open = true;
panel.style.display = 'flex';
btn.innerHTML = KEYB; btn.setAttribute('aria-label', 'Keyboard');
inp.setAttribute('inputmode', 'none');
inp.blur();
setTimeout(() => { try { inp.focus({ preventScroll: true }); } catch (e) {} }, 40);
};
const closePanel = (toKeyboard) => {
open = false;
panel.style.display = 'none';
btn.innerHTML = SMILE; btn.setAttribute('aria-label', 'Emoji');
inp.removeAttribute('inputmode');
if (toKeyboard) { inp.blur(); setTimeout(() => { try { inp.focus(); } catch (e) {} }, 40); }
};
btn.onclick = (ev) => { ev.preventDefault(); if (open) closePanel(true); else openPanel(); };
btn.onpointerdown = (ev) => ev.preventDefault();
inp.addEventListener('pointerdown', () => { if (open) closePanel(true); });
setInterval(() => { if (open && !compose.offsetParent) closePanel(false); }, 500);
}
{
const inp2 = $('hc-input'), wrap2 = inp2.parentElement, ab = document.getElementById('hc-attach-btn'), camIn = document.getElementById('hc-cam');
const CLIP = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#1ca7e8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l9-9a3.7 3.7 0 0 1 5.2 5.2l-9 9a1.8 1.8 0 0 1-2.6-2.6l8.3-8.3"/></svg>';
const CAM = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#1ca7e8" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7.5h3l1.6-2.5h6.8L17 7.5h3a1.5 1.5 0 0 1 1.5 1.5v9A1.5 1.5 0 0 1 20 19.5H4A1.5 1.5 0 0 1 2.5 18V9A1.5 1.5 0 0 1 4 7.5z"/><circle cx="12" cy="13" r="3.8"/></svg>';
const rt = document.createElement('div');
rt.style.cssText = 'position:absolute;right:6px;top:50%;transform:translateY(-50%);display:flex;align-items:center;gap:2px;z-index:2';
const mkb = (lbl, svg, cls) => { const b = document.createElement('button'); b.type = 'button'; b.setAttribute('aria-label', lbl); if (cls) b.className = cls; b.innerHTML = svg; b.style.cssText = 'width:38px;height:38px;border:0;background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;padding:0'; b.onpointerdown = (e) => e.preventDefault(); return b; };
const clip = mkb('Attach', CLIP, 'hc-clipbtn');
const cam = mkb('Camera', CAM, 'hc-cambtn');
clip.onclick = () => { if (ab) ab.click(); };
cam.onclick = () => { if (camIn) camIn.click(); };
rt.append(clip, cam);
wrap2.appendChild(rt);
const sty2 = document.createElement('style');
sty2.textContent = '#hc-attach-btn{display:none!important}#hc #hc-compose #hc-input{padding-right:92px!important}#hc #hc-compose:not(.hc-empty) #hc-input{padding-right:48px!important}#hc #hc-compose:not(.hc-empty) .hc-cambtn{display:none!important}';
document.head.appendChild(sty2);
}
let vrec = null, vchunks = [], vcancel = false, vlock = false, vstarting = false, vtimer = null, vt0 = 0, vui = null, vhold = null, vp = null;
const micBtn = document.getElementById('hc-mic');
const vIcon = micBtn ? micBtn.innerHTML : '';
function vUiOff() {
  clearInterval(vtimer); vtimer = null;
  if (vui) { vui.remove(); vui = null; }
  if (micBtn) { micBtn.innerHTML = vIcon; micBtn.style.transform = ''; micBtn.style.color = ''; }
}
function vUiOn() {
  const comp = $('hc-send').parentElement;
  if (getComputedStyle(comp).position === 'static') comp.style.position = 'relative';
  vui = document.createElement('div');
  vui.style.cssText = 'position:absolute;left:8px;right:64px;top:4px;bottom:4px;background:#fff;border-radius:22px;display:flex;align-items:center;gap:10px;padding:0 14px;z-index:5;font:500 14px Poppins,system-ui,sans-serif;color:#111;box-shadow:0 1px 6px rgba(0,0,0,.15)';
  const dot = document.createElement('span'); dot.style.cssText = 'width:10px;height:10px;border-radius:50%;background:#e53935;flex:none;animation:hcvblink 1s infinite';
  const tm = document.createElement('span'); tm.textContent = '0:00'; tm.style.cssText = 'min-width:38px';
  const hint = document.createElement('span'); hint.id = 'hc-vhint'; hint.innerHTML = HCI('back', 14) + ' Slide to cancel'; hint.style.cssText = 'flex:1;color:#667781;text-align:center;font-size:13px';
  vui.append(dot, tm, hint);
  if (!document.getElementById('hc-vst')) { const st = document.createElement('style'); st.id = 'hc-vst'; st.textContent = '@keyframes hcvblink{50%{opacity:.2}}'; document.head.appendChild(st); }
  comp.appendChild(vui);
  vt0 = Date.now();
  vtimer = setInterval(() => { const s = Math.floor((Date.now() - vt0) / 1000); tm.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }, 250);
  micBtn.style.transform = 'scale(1.35)'; micBtn.style.transition = 'transform .15s';
}
function vLockUi() {
  vlock = true;
  const h = document.getElementById('hc-vhint'); if (!h) return;
  h.textContent = 'Cancel'; h.style.cssText = 'flex:1;color:#e53935;text-align:center;font-weight:600;cursor:pointer';
  h.onclick = () => vStop(true);
  micBtn.innerHTML = HCI('send', 22);
}
function vStop(cancel) { vcancel = !!cancel; if (vrec) { try { vrec.stop(); } catch (e) {} } }
async function vStart() {
  if (!openCid) { toast('Open a chat first'); return; }
  if (vrec || vstarting) return;
  if (!navigator.mediaDevices || !window.MediaRecorder) { toast('Recording is not supported here'); return; }
  vstarting = true;
  let vs = null;
  try {
    const gum = navigator.mediaDevices.getUserMedia({ audio: true });
    const stream = await Promise.race([gum, new Promise((_, rej) => setTimeout(() => rej(new Error('timeout')), 3000))]).catch((e) => { gum.then((x) => x.getTracks().forEach((t) => t.stop()), () => {}); throw e; });
    vs = stream;
    vstarting = false;
    if (!vp && !vlock) { stream.getTracks().forEach((t) => t.stop()); toast('Hold to record, release to send'); return; }
    vchunks = []; vcancel = false;
    const vm = ['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].find((t) => MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t)); vrec = vm ? new MediaRecorder(stream, { mimeType: vm }) : new MediaRecorder(stream);
    vrec.ondataavailable = (e) => { if (e.data && e.data.size) vchunks.push(e.data); };
    vrec.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      const vtype = (vrec && vrec.mimeType) || 'audio/webm';
      const dur = Date.now() - vt0;
      vrec = null; vlock = false; vUiOff();
      if (vcancel) { vcancel = false; return; }
      const ab = new Blob(vchunks, { type: vtype });
      if (dur < 800 || ab.size < 200) { toast('Recording too short'); return; }
      await queue({ id: crypto.randomUUID(), conversation_id: openCid, body: null, blob: ab, file_name: 'voice-' + Date.now() + (/mp4/.test(vtype) ? '.m4a' : /ogg/.test(vtype) ? '.ogg' : '.webm'), file_type: String(vtype).split(';')[0], file_size: ab.size });
    };
    vrec.start(); vUiOn();
    try { navigator.vibrate && navigator.vibrate(30); } catch (e) {}
  } catch (e) { if (vs) vs.getTracks().forEach((t) => t.stop()); vstarting = false; vrec = null; vUiOff(); toast(e && e.message === 'timeout' ? 'Microphone not responding' : 'Mic error: ' + ((e && e.name) || 'unknown')); }
}
if (micBtn) {
  micBtn.onclick = null;
  micBtn.style.touchAction = 'none'; micBtn.style.userSelect = 'none'; micBtn.style.webkitTouchCallout = 'none';
  micBtn.addEventListener('contextmenu', (e) => e.preventDefault());
  const holdBtn = document.getElementById('hc-send');
holdBtn.addEventListener('pointerdown', (e) => {
    if (!document.getElementById('hc-compose').classList.contains('hc-empty')) return;
  e.preventDefault();
    if (vrec && vlock) { vStop(false); return; }
    if (vrec || vstarting) return;
    vp = { x: e.clientX, y: e.clientY };
    try { holdBtn.setPointerCapture(e.pointerId); } catch (x) {}
    clearTimeout(vhold); vhold = setTimeout(() => { if (vp) vStart(); }, 250);
  });
  holdBtn.addEventListener('pointermove', (e) => {
    if (!vp || !vrec || vlock) return;
    const dx = e.clientX - vp.x, dy = e.clientY - vp.y;
    if (dx < -90) { vp = null; vStop(true); }
    else if (dy < -80) { vp = null; vLockUi(); }
  });
  const vEnd = () => {
    clearTimeout(vhold);
    const was = vp; vp = null;
    if (!was) return;
    if (vrec && !vlock) vStop(false);
    else if (!vrec && !vstarting) toast('Hold to record, release to send');
  };
  holdBtn.addEventListener('pointerup', vEnd);
  holdBtn.addEventListener('pointercancel', vEnd);
}
{
const ta = $('hc-input');
const fit = () => { const h = ta.scrollHeight; if (!h) { ta.style.height = ''; return; } ta.style.height = 'auto'; ta.style.height = Math.min(ta.scrollHeight + 2, 132) + 'px'; };
const d = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value');
Object.defineProperty(ta, 'value', { get() { return d.get.call(this); }, set(x) { d.set.call(this, x); fit(); }, configurable: true });
ta.addEventListener('input', fit);
const touch = matchMedia('(pointer:coarse)').matches;
ta.addEventListener('keydown', (e) => { if (e.key === 'Enter' && !e.shiftKey && !touch && !e.isComposing) { e.preventDefault(); sendText(); } });
}
{
const ms = $('hc-msgs'), chat = $('hc-chat');
const st = document.createElement('style');
st.textContent = '#hc #hc-sdown{position:fixed;z-index:20;width:44px;height:44px;border-radius:50%;border:0;padding:0;background:#fff;box-shadow:3px 3px 7px rgba(120,134,175,.35),-2px -2px 6px rgba(255,255,255,.9);display:none;align-items:center;justify-content:center;cursor:pointer}#hc #hc-sdown svg{display:block}#hc #hc-sdown b{position:absolute;top:-8px;right:-2px;min-width:20px;height:20px;border-radius:10px;background:#1ca7e8;color:#fff;font:600 11px/20px Poppins,system-ui,sans-serif;text-align:center;padding:0 5px;box-sizing:border-box}body.hc-dark #hc #hc-sdown{background:#202c33}';
document.head.appendChild(st);
const bt = document.createElement('button'); bt.type = 'button'; bt.id = 'hc-sdown'; bt.setAttribute('aria-label', 'Scroll to latest message');
bt.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#1ca7e8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>';
const bd = document.createElement('b'); bd.style.display = 'none'; bt.appendChild(bd);
chat.appendChild(bt);
let base = 0, cid0 = null;
const incoming = () => ms.querySelectorAll('.hc-b[data-mid]:not(.me)').length;
const upd = () => {
if (!ms.offsetParent) { bt.style.display = 'none'; return; }
if (cid0 !== openCid) { cid0 = openCid; base = incoming(); }
const away = ms.scrollHeight - ms.scrollTop - ms.clientHeight;
const r = ms.getBoundingClientRect();
if (away > 240) {
bt.style.display = 'flex'; bt.style.left = (r.right - 56) + 'px'; bt.style.top = (r.bottom - 56) + 'px';
const n = Math.max(0, incoming() - base);
bd.style.display = n ? '' : 'none'; bd.textContent = n > 99 ? '99+' : String(n);
} else { bt.style.display = 'none'; base = incoming(); }
};
ms.addEventListener('scroll', upd, { passive: true });
window.addEventListener('resize', upd);
setInterval(upd, 700);
bt.onclick = () => { const go = () => { ms.scrollTop = ms.scrollHeight; }; go(); ms._fixAnc = go; ms._ancUntil = Date.now() + 2500; setTimeout(go, 250); setTimeout(go, 900); };
}
let replyTo = null, editing = null;
const rxn = {};
const EMOJIS = ['\u{1f44d}', '\u{2764}\u{fe0f}', '\u{1f602}', '\u{1f62e}', '\u{1f622}'];
function renderReplyBar() {
let bar = document.getElementById('hc-replybar');
if (!bar) {
bar = document.createElement('div');
bar.id = 'hc-replybar';
$('hc-compose').before(bar);
}
bar.innerHTML = '';
const t = replyTo ? '\u{21a9} ' + (replyTo.body && replyTo.body.charAt(0) === '{' ? 'Photos' : (replyTo.body || 'Photo')) : editing ? '\u{270e} Editing message' : '';
if (!t) { bar.style.display = 'none'; return; }
bar.style.display = 'flex';
const s = document.createElement('span');
s.className = 'hc-rbt';
s.textContent = t;
const x = document.createElement('button');
x.textContent = '\u{2715}';
x.onclick = () => { replyTo = null; if (editing) { editing = null; $('hc-input').value = ''; } renderReplyBar(); };
bar.append(s, x);
}
async function sendText() {
let body = $('hc-input').value.trim();
if (!openCid || !body) return;
if (editing) {
const id = editing;
editing = null;
$('hc-input').value = '';
renderReplyBar();
const prev = await getOne('messages', id);
if (prev && prev.body) await sb.from('messages').update({ edit_history: [...(prev.edit_history || []), { body: prev.body, at: new Date().toISOString() }] }).eq('id', id);
const { error } = await sb.rpc('edit_message', { p_id: id, p_body: body });
if (error) { toast('Edit failed'); return; }
const m = await getOne('messages', id);
if (m) await put('messages', { ...m, body, edited_at: new Date().toISOString() });
if (openCid) renderMessages(openCid);
return;
}
if (window.__fx && fxParse('~fx:' + window.__fx + '~x')) body = '~fx:' + window.__fx + '~' + body; if (window.__fxReset) window.__fxReset();
const reply_to = replyTo ? replyTo.id : null;
replyTo = null;
renderReplyBar();
$('hc-input').value = '';
await queue({ id: crypto.randomUUID(), conversation_id: openCid, body, reply_to });
  { const bx = document.getElementById("hc-msgs"); if (bx) requestAnimationFrame(() => { bx.scrollTop = bx.scrollHeight; }); }
}
async function loadRxn(cid) {
  const ids = (await getByCid(cid)).map((m) => m.id).slice(-200);
  if (!ids.length) { for (const k of Object.keys(rxn)) delete rxn[k]; return; }
  const { data } = await sb.from('message_reactions').select('message_id,user_id,emoji').in('message_id', ids);
  const next = {};
  for (const r of data || []) (next[r.message_id] = next[r.message_id] || []).push(r);
  for (const k of Object.keys(rxn)) delete rxn[k];
  Object.assign(rxn, next);
}
async function toggleRx(mid, emoji) {
const mine = (rxn[mid] || []).find((r) => r.user_id === me.id);
if (mine && mine.emoji !== emoji) await sb.from('message_reactions').update({ emoji }).eq('message_id', mid).eq('user_id', me.id);
else if (mine) await sb.from('message_reactions').delete().eq('message_id', mid).eq('user_id', me.id);
else await sb.from('message_reactions').insert({ message_id: mid, user_id: me.id, emoji });
await loadRxn(openCid);
if (openCid) renderMessages(openCid);
}
const DEL_WINDOW = 48 * 60 * 60 * 1000;
const pendingDels = () => { try { return JSON.parse(localStorage.getItem('hc-pdel') || '[]'); } catch (e) { return []; } };
const savePendingDels = (a) => { try { localStorage.setItem('hc-pdel', JSON.stringify(a)); } catch (e) {} };
async function flushDeletes() {
if (!navigator.onLine) return;
let list = pendingDels();
if (!list.length) return;
const left = [];
for (const id of list) {
const { error } = await sb.rpc('delete_for_everyone', { p_id: id });
// Network error: keep for later. Window over or already deleted: drop it.
if (error && !/window|not allowed/i.test(error.message || '')) left.push(id);
}
savePendingDels(left);
}
window.addEventListener('online', () => { flushDeletes().then(() => { if (openCid) syncMessages(openCid); }); });
async function deleteMsg(id) {
const m = await getOne('messages', id);
if (!m) return;
if (Date.now() - new Date(m.created_at) > DEL_WINDOW) { toast('48 hours have passed, you can no longer delete'); return; }
await put('messages', { ...m, deleted_at: new Date().toISOString(), body: null, image_path: null });
if (openCid) renderMessages(openCid);
savePendingDels([...new Set([...pendingDels(), id])]);
await flushDeletes();
if (openCid) syncMessages(openCid);
}
function __mediaAll(cid, msgs) {
  const hid = hiddenSet();
  const ok = (m) => !m.deleted_at && !hid.has(m.id);
  const isVid = (m) => (m.file_type || '').startsWith('video/');
  const isDoc = (m) => m.file_path && !m.image_path && !isVid(m) && !(m.file_type || '').startsWith('audio/') && !(m.file_type || '').startsWith('image/');
  const byNew = (a, b) => String(b.created_at).localeCompare(String(a.created_at));
  const media = msgs.filter((m) => ok(m) && (m.image_path || isVid(m))).sort(byNew);
  const docs = msgs.filter((m) => ok(m) && isDoc(m)).sort(byNew);
  const links = [];
  msgs.filter((m) => ok(m) && m.body).sort(byNew).forEach((m) => { (String(m.body).match(/https?:\/\/[^\s<>"']+/g) || []).forEach((u) => links.push({ u, ts: m.created_at })); });
  const urls = []; let io = null;
  const F = 'Poppins,system-ui,sans-serif';
  const mkd = (css, txt) => { const e = document.createElement('div'); e.style.cssText = css; if (txt) e.textContent = txt; return e; };
  const fdate = (ts) => { const x = new Date(ts); return isNaN(x) ? '' : x.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
  const o = mkd('position:fixed;inset:0;z-index:9000;background:#fff;display:flex;flex-direction:column;font-family:' + F + ';color:#111');
  const head = mkd('display:flex;align-items:center;gap:10px;padding:12px 14px;background:#1ca7e8;color:#fff');
  const back = document.createElement('button'); back.innerHTML = HCI('back', 22); back.setAttribute('aria-label', 'Back');
  back.style.cssText = 'background:none;border:0;color:#fff;font-size:22px;cursor:pointer;padding:0 6px;font-family:inherit;width:auto;height:auto;box-shadow:none';
  head.append(back, mkd('font-weight:600;font-size:16px', 'Media, links and docs'));
  const tabs = mkd('display:flex;border-bottom:1px solid #e3e8ee;background:#fff');
  const body = mkd('flex:1;overflow-y:auto;padding:4px'); body.setAttribute('data-lenis-prevent', '');
  const close = () => { urls.forEach((u) => URL.revokeObjectURL(u)); if (io) io.disconnect(); o.remove(); };
  back.onclick = close; o.__close = close;
  const empty = (t) => body.appendChild(mkd('color:#888;font-size:14px;text-align:center;padding:40px 10px', t));
  const getFile = async (m) => { const r = await sb.storage.from('chat-files').download(m.file_path); if (r.error || !r.data) throw new Error('x'); return r.data; };
  const mineOf = (m) => typeof me !== 'undefined' && me && m.sender_id === me.id;
  const showMedia = () => {
    if (!media.length) return empty('No media');
    const grid = mkd('display:grid;grid-template-columns:repeat(3,1fr);gap:3px'); body.appendChild(grid);
    const sent = mkd('height:1px'); body.appendChild(sent); let i = 0;
    const more = () => {
      const end = Math.min(i + 30, media.length);
      for (; i < end; i++) {
        const m = media[i];
        if (isVid(m)) {
          const t = mkd('aspect-ratio:1;background:#0b141a;color:#fff;display:flex;align-items:center;justify-content:center;font-size:26px;cursor:pointer;border-radius:4px', '\u25B6');
          t.onclick = async () => { toast('Loading video...'); try { const b = await getFile(m); openVideoViewer(b, { mid: m.id, name: m.file_name || 'video.mp4', mine: mineOf(m), ts: m.created_at }); } catch (e) { toast('Could not load video'); } };
          grid.appendChild(t);
        } else {
          const t = document.createElement('img'); t.alt = '';
          t.style.cssText = 'width:100%;aspect-ratio:1;object-fit:cover;border-radius:4px;cursor:pointer;background:#eef2f6';
          getOne('blobs', m.id).then(async (b) => { if (!b && navigator.onLine && m.image_path) { try { const r = await sb.storage.from('chat-images').createSignedUrl(m.image_path, 3600); if (r.data && r.data.signedUrl) { b = await (await fetch(r.data.signedUrl)).blob(); try { await put('blobs', b, m.id); } catch (e) {} } } catch (e) {} } if (b) { const u = URL.createObjectURL(b); urls.push(u); t.src = u; } });
          t.onclick = () => { if (t.src) showPhoto(t.src, m); };
          grid.appendChild(t);
        }
      }
      if (i >= media.length) { sent.remove(); if (io) io.disconnect(); }
    };
    more();
    if (i < media.length) { io = new IntersectionObserver((es) => { if (es[0].isIntersecting) more(); }, { root: body }); io.observe(sent); }
  };
  const showDocs = () => {
    if (!docs.length) return empty('No documents');
    docs.forEach((m) => {
      const r = mkd('display:flex;align-items:center;gap:12px;padding:12px;border-bottom:1px solid #eef2f6;cursor:pointer');
      const kb = Number(m.file_size) || 0;
      const sz = kb > 1048576 ? (kb / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(kb / 1024)) + ' KB';
      const tx = mkd('flex:1;min-width:0');
      tx.append(mkd('font-size:14px;font-weight:500;overflow:hidden;text-overflow:ellipsis;white-space:nowrap', m.file_name || 'Document'), mkd('font-size:12px;color:#7a8791', sz + ' \u00B7 ' + fdate(m.created_at)));
      r.append(mkd('font-size:24px', '\uD83D\uDCC4'), tx);
      r.onclick = async () => { try { const b = await getFile(m); saveBlob(b, m.file_name || 'document'); toast('Saved'); } catch (e) { toast('Could not download'); } };
      body.appendChild(r);
    });
  };
  const showLinks = () => {
    if (!links.length) return empty('No links');
    links.forEach((l) => {
      const r = mkd('padding:12px;border-bottom:1px solid #eef2f6');
      const a = document.createElement('a'); a.textContent = l.u; a.href = l.u; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.style.cssText = 'color:#1ca7e8;font-size:14px;word-break:break-all;text-decoration:none';
      r.append(a, mkd('font-size:12px;color:#7a8791;margin-top:2px', fdate(l.ts))); body.appendChild(r);
    });
  };
  const defs = [['Media', media.length, showMedia], ['Docs', docs.length, showDocs], ['Links', links.length, showLinks]];
  const btns = defs.map((x, k) => {
    const b = document.createElement('button'); b.textContent = x[0] + ' (' + x[1] + ')';
    b.style.cssText = 'flex:1;padding:12px 4px;border:0;background:none;font:600 13px ' + F + ';cursor:pointer;border-bottom:3px solid transparent;color:#7a8791;border-radius:0;box-shadow:none;height:auto';
    b.onclick = () => { if (io) { io.disconnect(); io = null; } body.replaceChildren(); btns.forEach((y, j) => { y.style.color = j === k ? '#1ca7e8' : '#7a8791'; y.style.borderBottomColor = j === k ? '#1ca7e8' : 'transparent'; }); x[2](); };
    return b;
  });
  tabs.append(...btns); o.append(head, tabs, body); document.body.appendChild(o); btns[0].onclick();
}

const gNames = {};
const GCOL = ['#1ca7e8', '#e8731c', '#8e44ad', '#16a085', '#c0392b', '#b7950b'];
function sndHtml(uid) {
const nm = (gNames[openCid] || {})[uid] || 'Member';
let h = 0; for (const ch of String(uid)) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
return '<div class="hc-snd" data-uid="' + esc(uid) + '" style="font-size:12px;font-weight:700;color:' + GCOL[h % GCOL.length] + ';cursor:pointer;margin-bottom:2px;">' + esc(nm) + '</div>';
}
async function loadGroupNames(cid) {
try {
const ids = new Set();
const { data: mem } = await sb.from('group_members').select('user_id').eq('conversation_id', cid);
(mem || []).forEach((x) => ids.add(x.user_id));
for (const m of await getByCid(cid)) if (m.sender_id) ids.add(m.sender_id);
const { data: profs } = await sb.from('profiles').select('id,display_name,username').in('id', [...ids]);
const map = {}; (profs || []).forEach((p) => { map[p.id] = p.display_name || p.username || 'Member'; });
gNames[cid] = map;
if (openCid === cid) renderMessages(cid);
} catch (e) {}
}
{ const gm = $('hc-msgs'); if (gm) gm.addEventListener('click', (e) => { const s = e.target.closest && e.target.closest('.hc-snd'); if (s && openOther && openOther.is_group) { e.stopPropagation(); groupMemberSheet(openCid, s.dataset.uid); } }, true); }
async function groupMemberSheet(cid, uid, redraw) {
if (uid === me.id) return;
const [mm, pp] = await Promise.all([sb.from('group_members').select('user_id,role').eq('conversation_id', cid), sb.from('profiles').select('id,username,display_name,avatar_data').eq('id', uid).maybeSingle()]);
const mem = mm.data || [];
const meRow = mem.find((x) => x.user_id === me.id), x = mem.find((y) => y.user_id === uid);
const p = pp.data || { id: uid, username: '', display_name: 'Member' };
const nm = p.display_name || p.username || 'Member';
const mk = (tag, css, txt) => { const e = document.createElement(tag); e.style.cssText = css; if (txt) e.textContent = txt; return e; };
const NS = 'http://www.w3.org/2000/svg';
const ico = (d, col) => { const s = document.createElementNS(NS, 'svg'); s.setAttribute('viewBox', '0 0 24 24'); s.setAttribute('width', '22'); s.setAttribute('height', '22'); s.setAttribute('fill', 'none'); s.setAttribute('stroke', col); s.setAttribute('stroke-width', '2'); s.setAttribute('stroke-linecap', 'round'); s.setAttribute('stroke-linejoin', 'round'); d.forEach((q) => { const pa = document.createElementNS(NS, 'path'); pa.setAttribute('d', q); s.appendChild(pa); }); return s; };
const so = mk('div', 'position:fixed;inset:0;z-index:100009;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Poppins,system-ui,sans-serif;', '');
const sh = mk('div', 'background:#fff;width:100%;max-width:340px;border-radius:22px;padding:20px 16px 8px;display:flex;flex-direction:column;align-items:center;box-shadow:0 16px 40px rgba(28,167,232,.35);', '');
const av = mk('div', 'width:96px;height:96px;border-radius:50%;background:#d9f0fc;color:#1ca7e8;font-weight:700;font-size:38px;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:0 6px 16px rgba(28,167,232,.3);', '');
if (typeof p.avatar_data === 'string' && /^(data:image\/|https:)/.test(p.avatar_data)) { const im = document.createElement('img'); im.src = p.avatar_data; im.style.cssText = 'width:100%;height:100%;object-fit:cover;'; av.appendChild(im); } else av.textContent = nm.charAt(0).toUpperCase();
sh.append(av, mk('div', 'font-weight:700;font-size:18px;margin-top:10px;color:#12202b;', nm));
const bar = mk('div', 'display:flex;gap:12px;margin:14px 0 6px;', '');
const goDm = async (view) => { document.getElementById('hc-ginfo')?.remove(); const ex = convs.find((c) => !c.is_group && c.other && c.other.id === uid); let dc = ex && ex.id; if (!dc) { const r = await sb.rpc('get_or_create_dm', { other_user_id: uid }); if (r.error || !r.data) { toast('Could not open chat'); return; } dc = r.data; } window.__hcLastFocus = true; await openChat(dc, p); if (view) showProfile(); };
const CH = 'M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.8A8 8 0 1 1 21 12z', PH = 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z', VD = ['M3 7h11v10H3z', 'M14 11l7-4v10l-7-4'];
const act = (paths, label, fn) => { const b = mk('button', 'border:none;background:#eaf6fd;border-radius:16px;width:84px;padding:10px 0;display:flex;flex-direction:column;align-items:center;gap:4px;color:#1ca7e8;font:600 12px Poppins,system-ui,sans-serif;cursor:pointer;', ''); b.append(ico(paths, '#1ca7e8'), mk('span', '', label)); b.onclick = async () => { so.remove(); await fn(); }; bar.appendChild(b); };
act([CH], 'Message', () => goDm(false));
act([PH], 'Voice', () => toast('Calls coming soon'));
act(VD, 'Video', () => toast('Calls coming soon'));
sh.appendChild(bar);
const rows = mk('div', 'width:100%;display:flex;flex-direction:column;border-top:1px solid #e3eef5;margin-top:8px;', '');
const row = (paths, label, fn, red) => { const col = red ? '#c0392b' : '#12202b'; const r = mk('button', 'border:none;background:none;display:flex;align-items:center;gap:14px;padding:14px 6px;font:600 14px Poppins,system-ui,sans-serif;color:' + col + ';cursor:pointer;text-align:left;', ''); r.append(ico(paths, red ? '#c0392b' : '#1ca7e8'), mk('span', '', label)); r.onclick = async () => { so.remove(); await fn(); }; rows.appendChild(r); };
const rpc = async (q) => { const { error } = await q; if (error) { toast("Couldn't do that. Try again"); return; } if (redraw) redraw(); };
row(['M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z', 'M12 11v6', 'M12 7.5v.5'], 'Info', () => goDm(true));
if (meRow && meRow.role === 'admin' && x) {
row(['M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z'], x.role === 'admin' ? 'Dismiss as admin' : 'Make group admin', () => rpc(sb.rpc('set_group_admin', { p_cid: cid, p_uid: uid, p_admin: x.role !== 'admin' })));
row(['M15 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0z', 'M3 21a7 7 0 0 1 14 0', 'M18 9h5'], 'Remove from group', () => rpc(sb.rpc('remove_group_member', { p_cid: cid, p_uid: uid })), true);
}
sh.appendChild(rows);
so.onclick = (e) => { if (e.target === so) so.remove(); };
so.append(sh); document.body.appendChild(so);
}
// Group info data is fetched ahead of time and reused for 15s, so the screen opens instantly.
function giLoad(cid) {
window.__hcGIq = window.__hcGIq || {};
const hit = window.__hcGIq[cid];
if (hit && Date.now() - hit.t < 15000) return hit.p;
const p = (async () => {
const [g, m] = await Promise.all([sb.from('groups').select('*').eq('conversation_id', cid).maybeSingle(), sb.from('group_members').select('user_id,role').eq('conversation_id', cid)]);
const ids = [...((m && m.data) || []).map((x) => x.user_id)];
const { data: profs } = await sb.from('profiles').select('id,display_name,username').in('id', [...ids, me.id]);
return [g, m, profs];
})();
window.__hcGIq[cid] = { t: Date.now(), p };
p.catch(() => { if (window.__hcGIq[cid] && window.__hcGIq[cid].p === p) delete window.__hcGIq[cid]; });
return p;
}
async function openGroupInfo(cid) {
document.getElementById('hc-ginfo')?.remove();
const BACK = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
const mk = (tag, css, txt) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; };
const o = mk('div', 'position:fixed;inset:0;z-index:100006;background:#e9f6fd;overflow:auto;font-family:Poppins,system-ui,sans-serif;color:#1d2330;');
o.id = 'hc-ginfo';
const head = mk('div', 'display:flex;align-items:center;gap:10px;background:#1ca7e8;color:#fff;padding:12px 16px;font-weight:700;font-size:17px;box-shadow:0 4px 12px rgba(0,60,100,.25);position:sticky;top:0;z-index:2;');
const bk = mk('button', 'background:rgba(255,255,255,.22);border:none;width:36px;height:36px;border-radius:50%;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;');
bk.innerHTML = BACK; bk.onclick = () => o.remove();
head.append(bk, mk('span', '', 'Group info'));
const box = mk('div', 'padding:12px;');
o.append(head, box); document.body.appendChild(o);
const card = 'background:#fff;border-radius:16px;padding:14px;margin-bottom:12px;box-shadow:0 4px 14px rgba(0,60,100,.12);';
const btn = (t, bg, fg) => mk('button', 'border:none;border-radius:12px;padding:9px 14px;font-weight:600;font-size:13px;font-family:inherit;cursor:pointer;background:' + bg + ';color:' + fg + ';', t);
const run = async (p) => { const { error } = await p; if (error) { toast("Couldn't do that. Try again"); return false; } return true; };
const pickAdd = (inGroup, redraw) => {
const po = mk('div', 'position:fixed;inset:0;z-index:100007;background:#e9f6fd;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif;');
const ph = mk('div', 'display:flex;align-items:center;gap:10px;background:#1ca7e8;color:#fff;padding:12px 16px;font-weight:700;font-size:17px;');
const pb = mk('button', 'background:rgba(255,255,255,.22);border:none;width:36px;height:36px;border-radius:50%;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;');
pb.innerHTML = BACK; pb.onclick = () => po.remove();
ph.append(pb, mk('span', '', 'Add members'));
const pl = mk('div', 'flex:1;overflow-y:auto;padding:10px 12px;');
const sel = new Set();
const go = btn('Add', '#1ca7e8', '#fff'); go.style.cssText += 'margin:10px 12px 14px;padding:13px;font-size:15px;opacity:.5;';
const cands = (convs || []).filter((c) => !c.is_group && c.other && c.other.id && c.other.id !== me.id);
if (!cands.length) pl.append(mk('div', 'text-align:center;color:#8a8f98;padding:30px 10px;font-size:14px;', 'No contacts to add'));
for (const c of cands) {
const r = mk('div', 'display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;cursor:pointer;background:#fff;margin-bottom:6px;box-shadow:0 2px 6px rgba(0,60,100,.1);');
const dot = mk('div', 'width:22px;height:22px;border-radius:50%;border:2px solid #1ca7e8;flex:0 0 auto;display:flex;align-items:center;justify-content:center;color:#fff;font-size:14px;');
r.append(dot, mk('span', 'font-weight:600;font-size:14px;', c.other.display_name || c.other.username || 'User'));
const done = inGroup.has(c.other.id);
if (done) { r.style.opacity = '.65'; r.style.cursor = 'default'; dot.style.background = '#bfe6f8'; dot.textContent = '\u2713'; r.append(mk('span', 'margin-left:auto;font-size:12px;color:#5a6b78;font-weight:600;', 'Already added')); }
r.onclick = () => { if (done) return; if (sel.has(c.other.id)) sel.delete(c.other.id); else { if (inGroup.size + sel.size >= 200) { toast('Maximum 200 members'); return; } sel.add(c.other.id); } const on = sel.has(c.other.id); dot.style.background = on ? '#1ca7e8' : '#fff'; dot.textContent = on ? '\u2713' : ''; go.style.opacity = sel.size ? '1' : '.5'; };
pl.append(r);
}
go.onclick = async () => { if (!sel.size) return; if (await run(sb.rpc('add_group_members', { p_cid: cid, p_ids: [...sel] }))) { po.remove(); toast('Members added'); redraw(); } };
po.append(ph, pl, go); document.body.appendChild(po);
};
const draw = async () => {
const [g, m, profs] = await giLoad(cid);
const members = (m && m.data) || [];
const G = (g && g.data) || {};
const pn = {}; (profs || []).forEach((p) => { pn[p.id] = p.display_name || p.username || 'User'; });
const mine = members.find((x) => x.user_id === me.id);
if (!mine) { toast('You are no longer in this group'); o.remove(); return; }
const amAdmin = mine.role === 'admin', canEdit = amAdmin || !G.edit_info_admins_only, canAdd = amAdmin || !G.add_members_admins_only;
try { openOther.member_count = members.length; updatePeerSub(); } catch (e) {}
box.textContent = '';
const cr = (profs || []).find((p) => p.id === G.created_by); const crWho = G.created_by === me.id ? 'You' : (cr ? (cr.display_name || cr.username) + (cr.username ? ' (@' + cr.username + ')' : '') : 'unknown'); let crWhen = ''; try { crWhen = new Date(G.created_at).toLocaleString([], { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' }); } catch (e) {}
const top = mk('div', card + 'text-align:center;');
const gav = mk('div', 'width:84px;height:84px;border-radius:50%;margin:4px auto 10px;background:#d6effb;color:#1ca7e8;font-size:34px;font-weight:700;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:inset 0 2px 6px rgba(0,60,100,.15),0 6px 14px rgba(28,167,232,.3);'); const gi = (typeof G.icon_path === 'string' && /^data:image\//.test(G.icon_path)) ? G.icon_path : ''; if (gi) { const im = document.createElement('img'); im.src = gi; im.style.cssText = 'width:100%;height:100%;object-fit:cover;'; gav.append(im); } else gav.textContent = (G.name || '?')[0].toUpperCase();
top.append(gav, mk('div', 'font-size:20px;font-weight:700;word-break:break-word;', G.name), mk('div', 'font-size:13px;color:#5a6b78;margin-top:2px;', 'Group \u00b7 ' + members.length + ' members'), mk('div', 'font-size:12px;color:#5a6b78;margin-top:2px;', 'Created by ' + crWho + (crWhen ? ', ' + crWhen : '')), mk('div', 'font-size:14px;color:#334;margin-top:10px;white-space:pre-wrap;word-break:break-word;', G.description || 'No description'));
if (canEdit) {
const eb = btn('Edit name & description', '#e3f4fd', '#1ca7e8'); eb.style.marginTop = '10px';
eb.onclick = () => {
top.textContent = '';
const ni = mk('input', 'width:100%;box-sizing:border-box;padding:11px 12px;border:none;border-radius:12px;font-size:15px;font-family:inherit;box-shadow:inset 0 2px 5px rgba(0,50,90,.15);outline:none;margin-bottom:8px;'); ni.value = G.name; ni.maxLength = 100;
const di = mk('textarea', 'width:100%;box-sizing:border-box;padding:11px 12px;border:none;border-radius:12px;font-size:14px;font-family:inherit;box-shadow:inset 0 2px 5px rgba(0,50,90,.15);outline:none;min-height:80px;resize:vertical;margin-bottom:8px;'); di.value = G.description || ''; di.maxLength = 2048; di.placeholder = 'Group description';
const sv = btn('Save', '#1ca7e8', '#fff'), cx = btn('Cancel', '#eef3f6', '#334'); cx.style.marginLeft = '8px';
cx.onclick = draw;
sv.onclick = async () => { const nm = ni.value.trim(); if (!nm) { toast('Name is required'); return; } if (await run(sb.rpc('update_group_info', { p_cid: cid, p_name: nm, p_description: di.value.trim(), p_icon_path: G.icon_path }))) { openOther.display_name = nm; $('hc-peer').textContent = nm; loadConvs(); draw(); } };
top.append(ni, di, sv, cx);
};
const ib = btn('Change group icon', '#e3f4fd', '#1ca7e8'); ib.style.cssText += 'margin:10px 0 0 8px;';
const fi = document.createElement('input'); fi.type = 'file'; fi.accept = 'image/*'; fi.style.display = 'none';
const setHdr = (u) => { try { openOther.group_icon = u || null; const hv = $('hc-peer-av'); hv.textContent = ''; if (u) { const hi = document.createElement('img'); hi.src = u; hi.style.cssText = 'width:100%;height:100%;object-fit:cover;'; hv.appendChild(hi); } else hv.textContent = (openOther.display_name || '?')[0].toUpperCase(); } catch (e) {} };
const setIcon = (u) => run(sb.rpc('update_group_info', { p_cid: cid, p_name: G.name, p_description: G.description || '', p_icon_path: u }));
fi.onchange = async () => { const f = fi.files && fi.files[0]; if (!f || !/^image\//.test(f.type)) return; let u = ''; try { u = await avatarDataUrl(f); } catch (e) {} if (!/^data:image\//.test(u) || u.length > 60000) { toast('Could not use this photo'); return; } if (await setIcon(u)) { setHdr(u); loadConvs(); draw(); } };
ib.onclick = () => fi.click();
top.append(ib, fi);
if (gi) { const rb = btn('Remove icon', '#fdeaea', '#c0392b'); rb.style.cssText += 'margin:10px 0 0 8px;'; rb.onclick = async () => { if (await setIcon('')) { setHdr(''); loadConvs(); draw(); } }; top.append(rb); }
}
const ov = (title) => { const w = mk('div', 'position:fixed;inset:0;z-index:100008;background:#e9f6fd;overflow:auto;font-family:Poppins,system-ui,sans-serif;color:#1d2330;'); const h = mk('div', 'display:flex;align-items:center;gap:10px;background:#1ca7e8;color:#fff;padding:12px 16px;font-weight:700;font-size:17px;box-shadow:0 4px 12px rgba(0,60,100,.25);position:sticky;top:0;z-index:2;'); const b = mk('button', 'background:rgba(255,255,255,.22);border:none;width:36px;height:36px;border-radius:50%;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;'); b.innerHTML = BACK; b.onclick = () => w.remove(); h.append(b, mk('span', '', title)); const body = mk('div', 'padding:12px;'); w.append(h, body); document.body.appendChild(w); return { w, body }; };
const editOv = (title, val, max, multi, key) => { const { w, body } = ov(title); const inp = mk(multi ? 'textarea' : 'input', 'width:100%;box-sizing:border-box;padding:12px;border:none;border-radius:12px;font-size:15px;font-family:inherit;box-shadow:inset 0 2px 5px rgba(0,50,90,.15);outline:none;' + (multi ? 'min-height:110px;resize:vertical;' : '')); inp.value = val || ''; inp.maxLength = max; const sv = btn('Save', '#1ca7e8', '#fff'); sv.style.cssText += 'margin-top:12px;width:100%;padding:13px;font-size:15px;'; sv.onclick = async () => { const v = inp.value.trim(); if (key === 'name' && !v) { toast('Name is required'); return; } if (await run(sb.rpc('update_group_info', { p_cid: cid, p_name: key === 'name' ? v : null, p_description: key === 'desc' ? v : null, p_icon_path: null }))) { if (key === 'name') { openOther.display_name = v; $('hc-peer').textContent = v; } loadConvs(); w.remove(); draw(); } }; body.append(inp, sv); inp.focus(); };
const permsScreen = () => { const { body } = ov('Group permissions'); const S = { edit_info_admins_only: !!G.edit_info_admins_only, send_admins_only: !!G.send_admins_only, add_members_admins_only: !!G.add_members_admins_only };
const mkRow = (title, sub, fn, dis) => { const r = mk('div', 'padding:12px 6px;border-top:1px solid #eef3f6;' + (dis ? 'opacity:.55;' : 'cursor:pointer;')); r.append(mk('div', 'font-size:15px;font-weight:600;', title), mk('div', 'font-size:13px;color:#5a6b78;margin-top:2px;', sub)); if (!dis && fn) r.onclick = fn; return r; };
const choose = (title, key) => { const d = mk('div', 'position:fixed;inset:0;z-index:100010;background:rgba(0,0,0,.4);display:flex;align-items:center;justify-content:center;padding:16px;font-family:Poppins,system-ui,sans-serif;'); const bx = mk('div', 'background:#fff;border-radius:18px;padding:16px;width:100%;max-width:320px;'); bx.append(mk('div', 'font-weight:700;margin-bottom:8px;', title)); for (const [lab, val] of [['Everyone', false], ['Only admins', true]]) { const q = mk('div', 'display:flex;align-items:center;gap:10px;padding:10px 4px;cursor:pointer;font-size:15px;'); const dot = mk('div', 'width:20px;height:20px;border-radius:50%;border:2px solid #1ca7e8;display:flex;align-items:center;justify-content:center;'); if (S[key] === val) dot.append(mk('div', 'width:10px;height:10px;border-radius:50%;background:#1ca7e8;')); q.append(dot, mk('span', '', lab)); q.onclick = async () => { d.remove(); if (S[key] === val) return; const n = Object.assign({}, S, { [key]: val }); if (await run(sb.rpc('set_group_settings', { p_cid: cid, p_edit_info_admins_only: n.edit_info_admins_only, p_send_admins_only: n.send_admins_only, p_add_members_admins_only: n.add_members_admins_only }))) { S[key] = val; G[key] = val; render(); } }; bx.append(q); } d.onclick = (e) => { if (e.target === d) d.remove(); }; d.append(bx); document.body.appendChild(d); };
const sec = (t, rows) => { const c = mk('div', card); c.append(mk('div', 'font-weight:700;color:#1ca7e8;margin-bottom:4px;', t)); rows.forEach((r) => c.append(r)); return c; };
const who = (v) => (v ? 'Only admins' : 'Everyone');
const render = () => { body.textContent = ''; const adm = members.filter((x) => x.role === 'admin').map((x) => (x.user_id === me.id ? 'You' : (pn[x.user_id] || 'User'))).join(', ');
body.append(sec('Joining the group', [mkRow('Add new members', who(S.add_members_admins_only), () => choose('Add new members', 'add_members_admins_only')), mkRow('Share group invite', 'Coming soon', null, true), mkRow('Require admin approval', 'Coming soon', null, true)]), sec('Messaging', [mkRow('Send new messages', who(S.send_admins_only), () => choose('Send new messages', 'send_admins_only')), mkRow('Send message history', 'Coming soon', null, true)]), sec('Managing the group', [mkRow('Edit group settings', who(S.edit_info_admins_only), () => choose('Edit group settings', 'edit_info_admins_only')), mkRow('Group admins', adm || 'None', null, true)])); };
render(); };
const similar = () => { const { w, body } = ov('New group'); const picked = new Set(members.map((x) => x.user_id).filter((id) => id !== me.id)); const ni = mk('input', 'width:100%;box-sizing:border-box;padding:12px;border:none;border-radius:12px;font-size:15px;font-family:inherit;box-shadow:inset 0 2px 5px rgba(0,50,90,.15);outline:none;'); ni.placeholder = 'Group name'; ni.maxLength = 100; const list = mk('div', card + 'margin-top:12px;'); const cnt = mk('div', 'font-weight:700;margin-bottom:6px;'); const upd = () => { cnt.textContent = 'Members: ' + picked.size; }; upd(); list.append(cnt);
for (const x of members) { if (x.user_id === me.id) continue; const r = mk('div', 'display:flex;align-items:center;gap:12px;padding:9px 4px;border-top:1px solid #eef3f6;cursor:pointer;'); const dot = mk('div', 'width:22px;height:22px;border-radius:50%;border:2px solid #1ca7e8;background:#1ca7e8;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;', '✓'); r.append(dot, mk('span', 'font-size:14px;font-weight:600;', pn[x.user_id] || 'User')); r.onclick = () => { if (picked.has(x.user_id)) picked.delete(x.user_id); else picked.add(x.user_id); const on = picked.has(x.user_id); dot.style.background = on ? '#1ca7e8' : '#fff'; dot.textContent = on ? '✓' : ''; upd(); }; list.append(r); }
const go = btn('Create', '#1ca7e8', '#fff'); go.style.cssText += 'margin-top:4px;width:100%;padding:13px;font-size:15px;'; go.onclick = async () => { const nm = ni.value.trim(); if (!nm) { toast('Name is required'); return; } if (!picked.size) { toast('Add at least one member'); return; } if (picked.size > 199) { toast('Maximum 200 members'); return; } if (await run(sb.rpc('create_group', { p_name: nm, p_member_ids: [...picked] }))) { toast('Group created'); w.remove(); loadConvs(); } }; body.append(ni, list, go); ni.focus(); };
head.querySelectorAll('[data-gm]').forEach((e) => e.remove());
const kb = mk('button', 'margin-left:auto;background:rgba(255,255,255,.22);border:none;width:36px;height:36px;border-radius:50%;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;'); kb.setAttribute('data-gm', '1'); kb.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="#fff"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
kb.onclick = () => { const bg = mk('div', 'position:fixed;inset:0;z-index:100009;'); const mn = mk('div', 'position:fixed;top:56px;right:12px;background:#fff;border-radius:14px;box-shadow:0 8px 24px rgba(0,60,100,.3);padding:6px 0;min-width:210px;font-family:Poppins,system-ui,sans-serif;'); const it = (tx, fn) => { const e = mk('div', 'padding:12px 18px;font-size:14px;font-weight:600;cursor:pointer;color:#12202b;', tx); e.onclick = () => { bg.remove(); fn(); }; mn.append(e); };
if (canAdd) it('Add members', () => pickAdd(new Set(members.map((x) => x.user_id)), draw)); if (canEdit) { it('Edit name', () => editOv('Edit name', G.name, 100, false, 'name')); it('Edit description', () => editOv('Edit description', G.description, 2048, true, 'desc')); } if (amAdmin) it('Group permissions', permsScreen); it('Create a similar group', similar);
bg.onclick = (e) => { if (e.target === bg) bg.remove(); }; bg.append(mn); document.body.appendChild(bg); };
head.append(kb);
box.append(top);
if (amAdmin) { const pr = mk('div', card + 'cursor:pointer;font-weight:700;'); pr.textContent = 'Group permissions'; pr.onclick = permsScreen; box.append(pr); }
const mc = mk('div', card);
const mh = mk('div', 'display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;');
mh.append(mk('div', 'font-weight:700;', members.length + ' members'));
if (canAdd) { const ab = btn('Add members', '#1ca7e8', '#fff'); ab.onclick = () => pickAdd(new Set(members.map((x) => x.user_id)), draw); mh.append(ab); }
mc.append(mh);
for (const x of [...members].sort((a, b) => (a.role === 'admin' ? 0 : 1) - (b.role === 'admin' ? 0 : 1))) {
const nm = pn[x.user_id] || 'User';
const r = mk('div', 'display:flex;align-items:center;gap:10px;padding:9px 4px;border-top:1px solid #eef3f6;');
r.append(mk('div', 'width:38px;height:38px;border-radius:50%;background:#d6effb;color:#1ca7e8;font-weight:700;display:flex;align-items:center;justify-content:center;flex:0 0 auto;', nm[0].toUpperCase()), mk('div', 'flex:1;min-width:0;font-size:14px;font-weight:600;word-break:break-word;', x.user_id === me.id ? nm + ' (You)' : nm));
if (x.role === 'admin') r.append(mk('span', 'font-size:11px;font-weight:700;color:#1ca7e8;background:#e3f4fd;border-radius:8px;padding:3px 8px;', 'Admin'));
if (x.user_id !== me.id) { r.style.cursor = 'pointer'; r.onclick = () => groupMemberSheet(cid, x.user_id, draw); }
mc.append(r);
}
const lv = btn('Exit group', '#fdeaea', '#c0392b'); lv.style.cssText += 'width:100%;padding:13px;font-size:15px;';
let armed = false;
lv.onclick = async () => { if (!armed) { armed = true; lv.textContent = 'Tap again to exit group'; setTimeout(() => { armed = false; lv.textContent = 'Exit group'; }, 4000); return; } if (await run(sb.rpc('leave_group', { p_cid: cid }))) { o.remove(); await del('convs', cid); convs = convs.filter(c => c.id !== cid); toast('You left the group'); $('hc-back').click(); loadConvs(); } };
box.append(mc, lv);
};
draw();
}
function showProfile() {
if (!openOther || !openCid) return;
if (openOther.is_group) { openGroupInfo(openCid); return; }
const cid = openCid, other = openOther;
const isMuted = () => { try { return !!localStorage.getItem('hc-mute:' + cid); } catch (e) { return false; } };
const o = document.createElement('div');
o.id = 'hc-prof';
o.style.cssText = 'position:fixed;inset:0;z-index:100000;background:#f0f2f5;overflow:auto;font:15px/1.4 system-ui,-apple-system,sans-serif;color:#111';
const head = document.createElement('div');
head.style.cssText = 'display:flex;align-items:center;gap:16px;padding:12px 14px;background:#1ca7e8;color:#fff;font-weight:600;font-size:18px';
head.innerHTML = '<button type="button" class="hc-pback" aria-label="Back"></button><span>Contact info</span>';
head.firstChild.onclick = () => o.remove();
const top = document.createElement('div');
top.style.cssText = 'background:#fff;text-align:center;padding:24px 16px 16px';
const av = document.createElement('div');
av.style.cssText = 'width:120px;height:120px;border-radius:50%;background:#7aa;color:#fff;font-size:48px;display:flex;align-items:center;justify-content:center;margin:0 auto 12px;overflow:hidden';
av.textContent = (other.display_name || other.username || '?')[0].toUpperCase();
const nm = document.createElement('div');
nm.textContent = other.display_name || other.username;
nm.style.cssText = 'font-weight:700;font-size:20px';
const un = document.createElement('div');
un.textContent = '@' + other.username;
un.style.cssText = 'color:#667;margin-top:4px';
const mp = document.createElement('div'); mp.style.cssText = 'margin-top:10px';
const showMp = (pp) => { const t = moodOf(pp); mp.innerHTML = t ? '<span style="font-weight:700;color:#4a566b;margin-right:8px">Mood :-</span><span class="hc-mood" style="display:inline-block;max-width:100%;vertical-align:middle">' + moodHtml(t) + '</span>' : ''; };
showMp(other);
top.append(av, nm, un, mp);
exportBlock(other.id).then((why) => { if (why) { const eb = document.createElement('div'); eb.textContent = 'Chat export is turned off'; eb.style.cssText = 'color:#c0392b;font-size:13px;margin-top:6px'; top.appendChild(eb); } });
sb.from('profiles').select('avatar_data,mood,mood_until').eq('id', other.id).maybeSingle().then(({ data }) => {
if (data) showMp(data);
if (data && data.avatar_data) {
const im = document.createElement('img');
im.src = data.avatar_data;
im.style.cssText = 'width:100%;height:100%;object-fit:cover';
av.textContent = '';
av.appendChild(im);
av.style.cursor = 'pointer';
av.onclick = () => {
const v = document.createElement('div');
v.id = 'hc-dpv';
v.style.cssText = 'position:fixed;inset:0;z-index:100030;background:rgba(0,0,0,.92);display:flex;align-items:center;justify-content:center';
const bi = document.createElement('img');
bi.src = data.avatar_data;
bi.style.cssText = 'width:100%;height:100%;object-fit:contain';
v.appendChild(bi);
v.onclick = () => v.remove();
document.body.appendChild(v);
};
}
});
const media = document.createElement('div');
media.style.cssText = 'background:#fff;margin-top:8px;padding:12px 14px';
media.innerHTML = '<div style="font-weight:600;margin-bottom:8px">Media</div>';
const grid = document.createElement('div');
grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:4px';
media.appendChild(grid);
getByCid(cid).then(async (msgs) => {
const hid = hiddenSet();
const list2 = msgs.filter((m) => m.image_path && !m.deleted_at && !hid.has(m.id)).slice(-8).reverse();
const __tot = msgs.filter((m) => (m.image_path || (m.file_type || '').startsWith('video/')) && !m.deleted_at && !hid.has(m.id)).length;
let n = 0;
for (const m of list2) {
const blob = await getOne('blobs', m.id);
if (!blob || !(blob.type || '').startsWith('image/')) continue;
const t = document.createElement('img');
t.src = URL.createObjectURL(blob);
t.style.cssText = 'width:100%;aspect-ratio:1;object-fit:cover;border-radius:4px;cursor:pointer';
t.onclick = () => showPhoto(t.src, m);
grid.appendChild(t);
n++;
}
if (__tot > 0) { const sa = document.createElement('button'); sa.textContent = 'See all (' + __tot + ')'; sa.style.cssText = 'display:block;width:100%;margin-top:8px;padding:10px;border:0;border-radius:999px;background:#e8f6fd;color:#1ca7e8;font:600 14px Poppins,system-ui,sans-serif;cursor:pointer;box-shadow:none'; sa.onclick = () => __mediaAll(cid, msgs); media.appendChild(sa); }
if (!n && !__tot) { const e = document.createElement('div'); e.textContent = 'No media'; e.style.cssText = 'color:#888;font-size:14px'; media.appendChild(e); }
});
const list = document.createElement('div');
list.style.cssText = 'background:#fff;margin-top:8px';
const nrow = document.createElement('div');
nrow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:14px 16px';
const ntxt = document.createElement('span');
ntxt.textContent = 'Notifications';
nrow.className = 'hc-prow3d'; nrow.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:12px 16px';
{ const w = document.createElement('span'); w.style.cssText = 'display:flex;align-items:center;gap:12px'; const ic = document.createElement('span'); ic.className = 'hc-ic3d'; ic.innerHTML = HCI('bell', 20); w.append(ic, ntxt); ntxt.parentNode; var nwrap = w; }
const sw = document.createElement('input');
sw.type = 'checkbox';
sw.checked = !isMuted();
sw.style.cssText = '';
sw.onchange = () => {
try { if (sw.checked) localStorage.removeItem('hc-mute:' + cid); else localStorage.setItem('hc-mute:' + cid, '1'); } catch (x) {}
toast(sw.checked ? 'Notifications on' : 'Notifications off');
};
nrow.append(nwrap, sw);
const row = (label, fn, danger, icon) => {
const b = document.createElement('button');
b.textContent = label;
if (danger) { b.className = 'hc-pbtn-red'; b.style.cssText = 'flex:1 1 0;min-width:0;margin:0;padding:12px 4px;font-size:13px;text-align:center;white-space:nowrap'; b.innerHTML = icon ? '<span style="display:inline-flex;vertical-align:middle;margin-right:6px">' + icon + '</span>' : ''; b.appendChild(document.createTextNode(label)); }
else { b.className = 'hc-prow3d'; b.innerHTML = '<span class="hc-ic3d">' + (icon || '') + '</span><span></span>'; b.lastChild.textContent = label; }
b.onclick = fn;
return b;
};
list.append(
nrow,
row(isLocked(cid) ? 'Remove chat lock' : 'Lock chat (PIN)', async () => {
o.remove();
if (isLocked(cid)) { if (!(await askPin('To remove lock', 'hc-lock:' + cid))) return; setFlag('hc-lock:' + cid, null); unlockedSet.delete(cid); toast('Lock removed'); return; }
const hh = await askPin('Chat lock', 'hc-lock-tmp');
if (!hh) return;
const pin = flag('hc-lock-tmp'); setFlag('hc-lock-tmp', null); setFlag('hc-lock:' + cid, pin); toast('Chat locked');
}, false, HCI('lock', 20)),
row(isHid(cid) ? 'Unhide chat' : 'Hide chat', () => {
o.remove();
if (isHid(cid)) { setFlag('hc-hid:' + cid, null); toast('Chat will show again'); }
else { setFlag('hc-hid:' + cid, '1'); toast('Chat hidden. Tap "Hallo Chat" to see hidden chats'); }
}, false, HCI('eyeoff', 20)),
(() => { const dr = document.createElement('div'); dr.style.cssText = 'display:flex;gap:8px;margin:10px 16px'; dr.append(
row('Clear chat', async () => {
if (!(await askConfirm('Remove all messages in this chat?', 'Clear', true))) return;
o.remove();
const set = hiddenSet();
for (const m of await getByCid(cid)) set.add(m.id);
try { localStorage.setItem('hc-hidden', JSON.stringify([...set])); } catch (e) {}
if (openCid === cid) renderMessages(cid);
hcSrvClear([cid], false); toast('Chat cleared');
}, true, HCI('sweep', 20)),
row('Delete chat', async () => {
if (!(await askConfirm('Delete this chat from your list?', 'Delete', true))) return;
o.remove();
await deleteChatLocal(cid);
toast('Chat deleted');
$('hc-back').click();
}, true, HCI('trash', 20)),
row(isBlocked(other.id) ? 'Unblock user' : 'Block user', async () => {
const bl = isBlocked(other.id);
if (!(await askConfirm((bl ? 'Unblock ' : 'Block ') + (other.display_name || other.username) + '?', bl ? 'Unblock' : 'Block', !bl))) return;
o.remove();
setFlag('hc-block:' + other.id, bl ? null : '1');
toast(bl ? 'Unblocked' : 'Blocked');
}, true, HCI('block', 20))
); return dr; })()
);
o.append(head, top, media, list);
document.body.appendChild(o);
}
$('hc-peer').style.cursor = 'pointer';
$('hc-peer-sub').style.cursor = 'pointer';
$('hc-peer').onclick = showProfile;
$('hc-peer-sub').onclick = showProfile;
let searchQ = '', typingFor = null, onlineIds = new Set(), lastTyp = 0, peerCid = {}, trackedCid;
const starSet = () => { try { return new Set(JSON.parse(localStorage.getItem('hc-star') || '[]')); } catch (e) { return new Set(); } };
const isStarred = (id) => starSet().has(id);
function toggleStar(id) {
const set = starSet();
if (set.has(id)) set.delete(id); else set.add(id);
try { localStorage.setItem('hc-star', JSON.stringify([...set])); } catch (e) {}
if (openCid) renderMessages(openCid);
}
const pinnedId = (cid) => { try { return localStorage.getItem('hc-pin:' + cid); } catch (e) { return null; } };
function togglePin(id) {
try { if (pinnedId(openCid) === id) localStorage.removeItem('hc-pin:' + openCid); else localStorage.setItem('hc-pin:' + openCid, id); } catch (e) {}
if (openCid) renderMessages(openCid);
}
const isBlocked = (id) => { try { return !!localStorage.getItem('hc-block:' + id); } catch (e) { return false; } };
function dayLabel(iso) {
const d = new Date(iso), t = new Date(), y = new Date();
y.setDate(t.getDate() - 1);
if (d.toDateString() === t.toDateString()) return 'Today';
if (d.toDateString() === y.toDateString()) return 'Yesterday';
return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
}
{ const tb = document.createElement('div');
tb.id = 'hc-typing'; tb.style.display = 'none';
tb.innerHTML = '<i><span></span><span></span><span></span></i>';
$('hc-compose').parentElement.insertBefore(tb, $('hc-compose'));
const st = document.createElement('style');
st.textContent = '#hc-typing{flex:0 0 auto;margin:0;padding:4px 12px 6px;background:transparent;position:relative;z-index:6}#hc-typing i{position:relative;display:flex;align-items:center;gap:5px;width:max-content;padding:11px 14px;border-radius:14px 14px 14px 4px;background:#fff;box-shadow:0 1px 2px rgba(0,0,0,.18);animation:hcIn .25s ease}#hc-typing span{width:8px;height:8px;border-radius:50%;background:#8a949c;animation:hcTyp 1.2s infinite ease-in-out}#hc-typing span:nth-child(2){animation-delay:.18s}#hc-typing span:nth-child(3){animation-delay:.36s}@keyframes hcTyp{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-6px);opacity:1}}body.hc-dark #hc-typing i{background:#202c33}.hc-eyes{display:inline-block;font-size:1.3em;line-height:1;vertical-align:-2px;animation:hcBlink 2s infinite}#hc-mymood{display:none;align-items:center;margin-top:5px;background:rgba(255,255,255,.22);color:#fff;font-size:12px;font-weight:600;line-height:1;padding:4px 11px 4px 6px;border-radius:16px;cursor:pointer;max-width:100%;white-space:normal;overflow-wrap:anywhere;line-height:1.25}#hc-mymood .hc-st{width:20px !important;height:20px !important;vertical-align:middle;margin-right:5px}.hc-st{width:26px;height:26px;vertical-align:-8px;margin-right:5px}.hc-nrow{display:flex;flex-wrap:wrap;align-items:center;gap:4px 6px;min-width:0}.hc-nrow .hc-cname{flex:0 0 auto;max-width:100%;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hc-mood{flex:0 1 auto;min-width:0;max-width:100%;white-space:normal;overflow-wrap:anywhere;background:var(--hc-ac,#1ca7e8);color:#fff;font-size:13px;font-weight:600;line-height:1.25;padding:5px 11px 5px 8px;border-radius:20px}.hc-hg{display:inline-block;font-size:1.3em;line-height:1;vertical-align:-2px;animation:hcFlip 2s infinite ease-in-out}@keyframes hcFlip{0%,100%{transform:rotate(-20deg)}50%{transform:rotate(15deg)}}.hc-zz{position:relative;display:inline-block;font-size:1.3em;line-height:1;vertical-align:-2px;margin-left:3px;margin-right:14px}.hc-zz i{position:absolute;left:100%;top:-3px;font-style:normal;font-weight:700;font-size:.55em;color:#fff;opacity:0;animation:hcZ 2.4s infinite}.hc-zz i:nth-child(2){animation-delay:.8s}.hc-zz i:nth-child(3){animation-delay:1.6s}@keyframes hcZ{0%{opacity:0;transform:translate(0,4px) scale(.6)}25%{opacity:1}100%{opacity:0;transform:translate(10px,-12px) scale(1.15)}}@keyframes hcBlink{0%,88%,100%{transform:scaleY(1)}92%{transform:scaleY(.08)}}';
document.head.appendChild(st); }
setInterval(() => { try { if (!openCid && !document.hidden && me) { if (navigator.onLine) loadConvs(); else renderList(); } } catch (e) {} }, 90000);
async function refreshMoods() {
if (openCid || document.hidden || !me || !navigator.onLine || !convs || !convs.length) return;
const ids = [...new Set(convs.map((c) => c.other && c.other.id).filter((i) => i && i !== me.id && !String(i).startsWith('deleted')))];
if (!ids.length) return;
const { data } = await sb.from('profiles').select('id,mood,mood_until').in('id', ids);
let ch = false;
(data || []).forEach((p) => convs.forEach((c) => { if (c.other.id === p.id && (c.other.mood !== p.mood || c.other.mood_until !== p.mood_until)) { c.other.mood = p.mood; c.other.mood_until = p.mood_until; ch = true; } }));
if (ch) renderList();
}
setInterval(() => { try { refreshMoods().catch(() => {}); } catch (e) {} }, 15000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { try { if (stale('moods', 60000)) refreshMoods().catch(() => {}); } catch (e) {} } });
{ const lenisMark = (el) => { if (el.nodeType === 1 && el.id && el.id.indexOf('hc-') === 0) el.setAttribute('data-lenis-prevent', ''); };
document.querySelectorAll('[id^="hc-"]').forEach(lenisMark);
new MutationObserver((ms) => ms.forEach((m) => m.addedNodes.forEach(lenisMark))).observe(document.body, { childList: true }); }
const SEEN = '';
const SLEEP = ' <span class="hc-zz">\ud83d\ude34<i>z</i><i>z</i><i>z</i></span>';
function updatePeerSub() {
if (!openOther) return;
const el = $('hc-peer-sub');
{ const tb = document.getElementById('hc-typing'); if (tb && typingFor) document.getElementById('hc-msgs').appendChild(tb); if (tb) tb.style.display = typingFor ? 'flex' : 'none'; if (typingFor) { const m = $('hc-msgs'); if (m.scrollHeight - m.scrollTop - m.clientHeight < 160) m.scrollTop = m.scrollHeight; } }
if (typingFor) el.textContent = 'typing...';
else if (openOther.is_group) el.textContent = openOther.member_count + ' members'; else if (openOther.deleted) el.textContent = '';
else if (openOther.id === (me && me.id)) el.textContent = 'message yourself';
else if (onlineIds.has(openOther.id) && peerCid[openOther.id] && peerCid[openOther.id] === openCid) el.innerHTML = 'online \u00b7 viewing this chat';
else if (onlineIds.has(openOther.id)) el.textContent = 'online';
else if (openSeen) {
const d = new Date(openSeen), t = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' });
const dd = Math.floor((new Date().setHours(0, 0, 0, 0) - new Date(d).setHours(0, 0, 0, 0)) / 864e5);
el.innerHTML = 'last seen ' + (dd <= 0 ? 'today ' + t : dd === 1 ? 'yesterday ' + t : d.toLocaleDateString([], { day: 'numeric', month: 'short' }) + ' ' + t) + SEEN;
}
else el.innerHTML = 'offline' + SLEEP;
}
async function showInfo(m) {
const ov = document.createElement('div'); ov.id = 'hc-info-ov'; ov.style.cssText = 'position:fixed;inset:0;z-index:100300;background:#e8e0d8;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif';
const hd = document.createElement('div'); hd.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 12px;background:#1ca7e8;color:#fff;font-size:16px;font-weight:600;min-height:48px';
const bk = document.createElement('button'); bk.type = 'button'; bk.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round"><path d="M15 18l-6-6 6-6"/></svg>'; bk.style.cssText = 'background:none;border:0;padding:4px;cursor:pointer;display:flex'; bk.onclick = () => ov.remove(); hd.appendChild(bk); hd.appendChild(document.createTextNode('Message info')); ov.appendChild(hd);
const sc = document.createElement('div'); sc.style.cssText = 'flex:1;overflow-y:auto;padding:12px'; ov.appendChild(sc);
const pv = document.createElement('div'); pv.style.cssText = 'background:#d3eefc;border-radius:8px;padding:10px 12px;margin-bottom:14px;max-width:85%;margin-left:auto;font-size:14px;color:#111;box-shadow:0 1px 2px rgba(0,0,0,.12)';
if (m.image_path) { const im = document.createElement('img'); im.src = m.image_path; im.style.cssText = 'max-width:100%;border-radius:6px;display:block;margin-bottom:4px'; pv.appendChild(im); }
if (m.body) { const sp = document.createElement('span'); sp.textContent = m.body; pv.appendChild(sp); }
if (m.file_path && !m.image_path) { const fn = document.createElement('span'); fn.textContent = m.file_name || 'File'; fn.style.cssText = 'font-size:13px;color:#555'; pv.appendChild(fn); }
const tm = document.createElement('div'); tm.style.cssText = 'text-align:right;font-size:11px;color:#667;margin-top:4px'; tm.textContent = new Date(m.created_at).toLocaleString('en-IN', {hour:'2-digit',minute:'2-digit',hour12:true}); pv.appendChild(tm); sc.appendChild(pv);
const isGrp = !!(convs.find(c => c.id === openCid) || {}).is_group;
const blueChk = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#34b7f1" stroke-width="2.5" stroke-linecap="round"><path d="M1 13l4 4L15 7"/><path d="M9 13l4 4L23 7"/></svg>';
const greyChk = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2.5" stroke-linecap="round"><path d="M1 13l4 4L15 7"/><path d="M9 13l4 4L23 7"/></svg>';
const clockIc = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8696a0" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></svg>';
const fmtTs = (d) => d ? new Date(d).toLocaleString('en-IN', {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:true}) : '';
if (!isGrp) {
const sec = document.createElement('div'); sec.style.cssText = 'margin-top:4px';
const mkRow = (icon, label, ts) => { const r = document.createElement('div'); r.style.cssText = 'display:flex;align-items:center;gap:8px;padding:12px 4px;border-bottom:1px solid #eee'; r.innerHTML = icon; const lb = document.createElement('div'); lb.style.cssText = 'flex:1'; const t1 = document.createElement('div'); t1.style.cssText = 'font-size:14px;font-weight:600;color:#222'; t1.textContent = label; lb.appendChild(t1); if (ts) { const t2 = document.createElement('div'); t2.style.cssText = 'font-size:12px;color:#888;margin-top:2px'; t2.textContent = fmtTs(ts); lb.appendChild(t2); } r.appendChild(lb); sec.appendChild(r); };
mkRow(blueChk, 'Read', m.read_at);
mkRow(greyChk, 'Delivered', m.delivered_at);
if (!m.delivered_at) mkRow(clockIc, 'Sent', m.created_at);
sc.appendChild(sec);
} else {
const ld = document.createElement('div'); ld.style.cssText = 'text-align:center;color:#888;padding:20px;font-size:14px'; ld.textContent = 'Loading...'; sc.appendChild(ld);
document.body.appendChild(ov);
const { data, error } = await sb.rpc('get_message_info', { p_mid: m.id });
ld.remove();
if (error || !data) { const e = document.createElement('div'); e.style.cssText = 'color:#c00;padding:12px;font-size:14px'; e.textContent = 'Could not load info'; sc.appendChild(e); return; }
const draw = (data) => { const readBy = data.filter(r => r.read_at); const delivTo = data.filter(r => !r.read_at && r.delivered_at); const rem = data.filter(r => !r.delivered_at);
const addSec = (title, icon, color, list, tsKey) => { const s = document.createElement('div'); s.style.cssText = 'margin-bottom:16px'; s.setAttribute('data-sec','1'); const h = document.createElement('div'); h.style.cssText = 'display:flex;align-items:center;gap:6px;padding:8px 0;font-size:14px;font-weight:600;color:' + color; h.innerHTML = icon; const ht = document.createElement('span'); ht.textContent = title + ' ' + list.length; h.appendChild(ht); s.appendChild(h);
if (list.length === 0) { const em = document.createElement('div'); em.style.cssText = 'padding:6px 0 6px 28px;font-size:13px;color:#999'; em.textContent = 'None'; s.appendChild(em); }
list.forEach(u => { const row = document.createElement('div'); row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:8px 4px 8px 28px;border-bottom:1px solid #eee'; const nm = document.createElement('div'); nm.style.cssText = 'font-size:14px;color:#222'; nm.textContent = u.display_name || u.username || 'User'; row.appendChild(nm); if (tsKey && u[tsKey]) { const ts = document.createElement('div'); ts.style.cssText = 'font-size:12px;color:#888'; ts.textContent = fmtTs(u[tsKey]); row.appendChild(ts); } s.appendChild(row); });
sc.appendChild(s); };
addSec('Read by', blueChk, '#34b7f1', readBy, 'read_at');
addSec('Delivered to', greyChk, '#8696a0', delivTo, 'delivered_at');
addSec('Remaining', clockIc, '#8696a0', rem, null); }; draw(data); const tid = setInterval(async () => { if (!document.body.contains(ov)) { clearInterval(tid); return; } const r = await sb.rpc('get_message_info', { p_mid: m.id }); if (r.error || !r.data) return; sc.querySelectorAll('[data-sec]').forEach((x) => x.remove()); draw(r.data); }, 4000);
return; }
document.body.appendChild(ov);
}
const st2 = document.createElement('style');
st2.textContent = '.hc-day{display:block;position:relative;z-index:3;text-align:center;margin:0;padding:6px 0;font-size:12px;color:#555;pointer-events:none}.hc-day span{display:inline-block;white-space:nowrap;max-width:90%;overflow:hidden;text-overflow:ellipsis;background:#fff;border:1px solid #d7e8f2;border-radius:999px;padding:4px 12px;box-shadow:0 1px 3px rgba(0,0,0,.08)}.hc-sys{text-align:center;margin:8px auto;max-width:85%;font-size:12px;color:#4a5568;background:#fff8d6;border-radius:8px;padding:6px 10px}.hc-badge{display:inline-block;background:#1ca7e8;color:#fff;border-radius:10px;padding:1px 7px;font-size:12px;margin-left:6px}';
document.head.appendChild(st2);
const sIn = document.createElement('input');
sIn.id = 'hc-cs';
sIn.placeholder = 'Search in chat';
sIn.style.cssText = 'flex:1;min-width:0;padding:9px 12px;border:1px solid #d5dde3;border-radius:999px;font-size:14px;outline:0;background:#fff;color:#111';
const sBar = document.createElement('div');
sBar.id = 'hc-csbar';
sBar.style.cssText = 'display:none;align-items:center;gap:6px;padding:8px 10px;background:#f3f7fa;border-bottom:1px solid #e3eaef';
const sCnt = document.createElement('span');
sCnt.style.cssText = 'font-size:12px;color:#58626b;min-width:44px;text-align:center';
const mkSb = (svgp) => { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="#1ca7e8" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' + svgp + '</svg>'; b.style.cssText = 'background:#fff !important;border:1px solid #d5dde3;border-radius:50% !important;width:34px;height:34px;padding:0 !important;line-height:0;cursor:pointer'; return b; };
const sUp = mkSb('<path d="M6 15l6-6 6 6"/>'), sDn = mkSb('<path d="M6 9l6 6 6-6"/>'), sX = mkSb('<path d="M6 6l12 12M18 6L6 18"/>');
sBar.append(sIn, sCnt, sUp, sDn, sX);
$('hc-msgs').parentElement.insertBefore(sBar, $('hc-msgs'));
const pinBar = document.createElement('div');
pinBar.id = 'hc-pinbar2'; pinBar.style.display = 'none';
pinBar.innerHTML = '<span class="pi"></span><span class="pt"></span><button type="button" aria-label="Unpin">' + HCI('close', 18) + '</button>';
sBar.parentElement.insertBefore(pinBar, sBar);
{ const st = document.createElement('style');
st.textContent = '#hc-pinbar2{align-items:center;gap:10px;padding:9px 14px;background:#fff;border-bottom:1px solid #e3eaef;box-shadow:0 2px 6px rgba(0,0,0,.08);cursor:pointer;position:relative;z-index:4;border-left:4px solid #1ca7e8}#hc-pinbar2 .pi{font-size:18px;line-height:1}#hc-pinbar2 .pt{flex:1;min-width:0;font-size:14px;color:#223;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#hc-pinbar2 button{background:none !important;border:0;color:#7a858d !important;font-size:16px;padding:2px 6px !important;border-radius:50% !important}body.hc-dark #hc-pinbar2{background:#1f2c33;border-color:#2a3942}body.hc-dark #hc-pinbar2 .pt{color:#e9edef}#hc .hc-b.hc-flash{animation:hcFlash 1.4s ease}@keyframes hcFlash{0%,60%{box-shadow:0 0 0 4px rgba(255,193,7,.9)}100%{box-shadow:0 1px 1px rgba(0,0,0,.12)}}';
document.head.appendChild(st); }
let pinShownId = null;
function updatePinBar(m) {
if (!m) { pinBar.style.display = 'none'; pinShownId = null; return; }
pinShownId = m.id;
const ft = m.file_type || '';
let ic = HCI('pushpin', 20), tx;
if (m.deleted_at) tx = 'Message deleted';
else if (ft.startsWith('video/')) { ic = HCI('video', 20); tx = 'Video pinned'; }
else if (m.image_path || ft.startsWith('image/') || m._hasImg) { ic = HCI('image', 20); tx = 'Image pinned'; }
else if (m.file_name) { ic = HCI('doc', 20); tx = 'Document pinned'; }
else if (m.kind === 'live') { ic = HCI('pin', 20); tx = 'Location pinned'; }
else if (m.kind === 'checklist') { ic = HCI('check', 20); tx = 'Checklist pinned'; }
else tx = String(fxPlain(m.body) || '').split('\n')[0].slice(0, 120) || 'Pinned message';
pinBar.querySelector('\.pi').innerHTML = ic;
pinBar.querySelector('.pt').textContent = tx;
pinBar.style.display = 'flex';
}
pinBar.onclick = (e) => {
if (e.target.closest('button')) { if (openCid && pinnedId(openCid)) togglePin(pinnedId(openCid)); return; }
const el = $('hc-msgs').querySelector('.hc-b[data-mid="' + pinShownId + '"]');
if (!el) { toast('Pinned message not visible'); return; }
const box = $('hc-msgs');
box.scrollTop = Math.max(0, box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - 80);
el.classList.remove('hc-flash'); void el.offsetWidth; el.classList.add('hc-flash');
};
let srIdx = 0, srIds = [], srJump = false;
function srApply() {
const box = $('hc-msgs');
box.querySelectorAll('.hc-hit,.hc-cur').forEach((e) => e.classList.remove('hc-hit', 'hc-cur'));
sCnt.textContent = searchQ.trim() ? (srIds.length ? (srIdx + 1) + ' / ' + srIds.length : '0 results') : '';
srIds.forEach((id, k) => { const el = box.querySelector('.hc-b[data-mid="' + id + '"]'); if (el) el.classList.add(k === srIdx ? 'hc-cur' : 'hc-hit'); });
if (srJump && srIds.length) {
const el = box.querySelector('.hc-b[data-mid="' + srIds[srIdx] + '"]');
if (el) box.scrollTop = Math.max(0, box.scrollTop + el.getBoundingClientRect().top - box.getBoundingClientRect().top - 80);
}
srJump = false;
}
window.__hcSearchHook = (shown) => {
const q = searchQ.trim().toLowerCase();
srIds = q ? shown.filter((m) => (m.body || '').toLowerCase().includes(q)).map((m) => m.id) : [];
if (srIdx >= srIds.length) srIdx = Math.max(0, srIds.length - 1);
const jp = !!q && srIds.length > 0 && srJump;
srApply();
return jp;
};
const srGo = (d) => { if (!srIds.length) return; srIdx = (srIdx + d + srIds.length) % srIds.length; srJump = true; srApply(); };
sUp.onclick = () => srGo(-1); sDn.onclick = () => srGo(1);
sIn.oninput = () => { searchQ = sIn.value; srIdx = 1e9; srJump = true; if (openCid) renderMessages(openCid); };
sIn.addEventListener('keydown', (e) => { if (e.key === 'Enter') srGo(-1); });
const sBtn = document.createElement('button');
sBtn.textContent = 'Search';
sBtn.style.cssText = 'margin-left:auto;background:none;border:none;color:#fff;font-size:14px;cursor:pointer';
sBtn.onclick = () => {
const show = sBar.style.display === 'none';
sBar.style.display = show ? 'flex' : 'none';
if (show) sIn.focus(); else { sIn.value = ''; searchQ = ''; sCnt.textContent = ''; if (openCid) { lastFull = ''; renderMessages(openCid); } }
};
sX.onclick = () => sBtn.onclick();
{ const st = document.createElement('style'); st.textContent = '#hc .hc-b.hc-hit{outline:2px solid #ffd54f}#hc .hc-b.hc-cur{outline:3px solid #ff9800;background:#fff3cd}'; document.head.appendChild(st); }
const cmBtn = document.createElement('button');
cmBtn.id = 'hc-cmenu-btn';
cmBtn.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>';
cmBtn.setAttribute('aria-label', 'Chat options');
cmBtn.style.cssText = 'align-self:flex-start;margin-left:auto;width:36px;height:36px;border-radius:50%;background:transparent;border:none;color:#fff;font-size:22px;line-height:1;padding:0;cursor:pointer;box-shadow:none';
const cmEl = document.createElement('div');
cmEl.id = 'hc-cmenu';
cmEl.style.display = 'none';
document.body.appendChild(cmEl);
const st5 = document.createElement('style');
st5.textContent = '#hc-cmenu{position:fixed;top:56px;right:8px;z-index:100002;background:#fff;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.18);min-width:220px;padding:6px 0;overflow:hidden;font-family:Poppins,system-ui,sans-serif}#hc-cmenu .hc-cm-i{display:block;width:100%;text-align:left;background:none;border:0;padding:12px 18px;font-size:15px;color:#1d2330;cursor:pointer;font-family:inherit}#hc-cmenu .hc-cm-i:hover{background:#f0f6fb}#hc-cmenu .hc-cm-d{color:#d93025}';
document.head.appendChild(st5);
const wallOpts = [['Default', '#e5ddd5'], ['White', '#ffffff'], ['Dark', '#0b141a'], ['Blue', '#dcefff'], ['Pink', '#ffe4ec'], ['Green', '#dcf8c6'], ['Lavender', '#e8e0ff'], ['Peach', '#ffe8d6'], ['Grey', '#e6e6e6']];
const SVGW = { svg1: { n: 'Dots', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23dff1fc'/><circle cx='30' cy='30' r='14' fill='%231ca7e8' fill-opacity='.35'/><circle cx='90' cy='90' r='14' fill='%231ca7e8' fill-opacity='.35'/></svg>" }, svg2: { n: 'Waves', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23e3f4ff'/><path d='M0 30Q30 10 60 30T120 30M0 70Q30 50 60 70T120 70M0 110Q30 90 60 110T120 110' stroke='%231ca7e8' stroke-opacity='.45' stroke-width='6' fill='none'/></svg>" }, svg3: { n: 'Stars', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23fff4d6'/><path d='M60 20l8 24h25l-20 15 8 24-21-15-21 15 8-24-20-15h25z' fill='%23eab308' fill-opacity='.5'/></svg>" }, svg4: { n: 'Stripes', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23eef6ff'/><path d='M-10 130L130 -10M-10 90L90 -10M30 130L130 30' stroke='%231ca7e8' stroke-opacity='.35' stroke-width='10'/></svg>" }, svg5: { n: 'Bubbles', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23d9f3ff'/><circle cx='30' cy='35' r='22' fill='%23ffffff' fill-opacity='.7'/><circle cx='90' cy='80' r='16' fill='%23ffffff' fill-opacity='.55'/><circle cx='75' cy='25' r='8' fill='%23ffffff' fill-opacity='.6'/></svg>" }, svg6: { n: 'Triangles', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23f1ecff'/><path d='M60 14l34 60H26z' fill='%237c3aed' fill-opacity='.22'/><path d='M10 120l22-38 22 38z' fill='%237c3aed' fill-opacity='.15'/></svg>" }, svg7: { n: 'Grid', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23f0f7ff'/><path d='M40 0V120M80 0V120M0 40H120M0 80H120' stroke='%231ca7e8' stroke-opacity='.3' stroke-width='3'/></svg>" }, svg8: { n: 'Plus', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23eef9f2'/><path d='M60 40v40M40 60h40' stroke='%2315803d' stroke-opacity='.45' stroke-width='10' stroke-linecap='round'/><path d='M15 15v12M9 21h12' stroke='%2315803d' stroke-opacity='.35' stroke-width='3'/></svg>" }, svg9: { n: 'Zigzag', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23fff1e8'/><path d='M0 30l20-20 20 20 20-20 20 20 20-20M0 90l20-20 20 20 20-20 20 20 20-20' stroke='%23f97316' stroke-opacity='.45' stroke-width='6' fill='none'/></svg>" }, svg10: { n: 'Hearts', s: "<svg xmlns='http://www.w3.org/2000/svg' width='120' height='120'><rect width='120' height='120' fill='%23ffe8ef'/><path d='M60 88C30 66 22 52 30 40c8-10 22-6 30 6 8-12 22-16 30-6 8 12 0 26-30 48z' fill='%23e11d48' fill-opacity='.4'/></svg>" } };
const svgBg = (k) => 'url("data:image/svg+xml,' + encodeURIComponent(SVGW[k].s.split('%23').join('#')) + '") 0 0/120px 120px';
const gWall = () => { const w = getSet().wall; const bsk = flag('hc-bstyle'); if (!w && bsk && BS_BG[Number(bsk)]) return BS_BG[Number(bsk)];
if (w && SVGW[w]) return svgBg(w); if (!w) return BS_BG[6]; return (w === 'img' && flag('hc-wallimg:__g')) ? 'url(' + flag('hc-wallimg:__g') + ') center/cover no-repeat' : (w === 'img' ? '#e5ddd5' : ((getSet().theme === 'dark' || (getSet().theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches)) && ['#e5ddd5', '#dfe9f5', '#f2f2f2'].includes(w) ? '#0b141a' : w)); };
const wallOf = (cid) => flag('hc-wall:' + cid) || '';
function applyWall(cid) {
const w = cid && wallOf(cid), b = $('hc-msgs').style;
if (w === 'img' && flag('hc-wallimg:' + cid)) b.background = 'url(' + flag('hc-wallimg:' + cid) + ') center/cover no-repeat';
else b.background = (w && w !== 'img') ? w : gWall();
}
function pickWallImage(cid) {
const inp = document.createElement('input');
inp.type = 'file'; inp.accept = 'image/*'; inp.style.display = 'none';
document.body.appendChild(inp);
inp.onchange = async () => {
const f = inp.files[0]; inp.remove();
if (!f) return;
try {
const bmp = await createImageBitmap(f);
const k = Math.min(1, 1000 / Math.max(bmp.width, bmp.height));
const c = document.createElement('canvas'); c.width = Math.round(bmp.width * k); c.height = Math.round(bmp.height * k);
c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
const url = c.toDataURL('image/jpeg', 0.7);
localStorage.setItem('hc-wallimg:' + cid, url);
if (cid === '__g') { setSet('wall', 'img'); toast('Wallpaper changed'); return; }
setFlag('hc-wall:' + cid, 'img');
applyWall(cid); toast('Wallpaper changed');
} catch (e) { toast('Could not set picture (too large?)'); }
};
inp.click();
}
async function saveBlob(blob, name) {
try {
if (window.AndroidApp && AndroidApp.saveFileB64) {
const fo = blob.type.startsWith('image/') ? 'Images' : blob.type.startsWith('video/') ? 'Video' : blob.type.startsWith('audio/') ? (/^PTT|ogg|opus/i.test(name + blob.type) ? 'Voice Notes' : 'Audio') : 'Documents'; const b64 = await new Promise((r) => { const fr = new FileReader(); fr.onload = () => r(String(fr.result).split(',')[1] || ''); fr.readAsDataURL(blob); });
const ok = AndroidApp.saveMediaFile ? AndroidApp.saveMediaFile(fo, name, blob.type || 'application/octet-stream', b64) : AndroidApp.saveFileB64(name, blob.type || 'application/octet-stream', b64); if (ok) { toast('Saved in Hallo/' + fo + ': ' + name); return true; }
toast('Save failed. Allow storage access in Settings > Notifications');
try { AndroidApp.requestStorage(); } catch (e) {}
return false;
}
} catch (e) {}
const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name;
document.body.appendChild(a); a.click(); a.remove();
return true;
}
function saveHtmlFile(name, html) {
try { if (window.AndroidApp && AndroidApp.saveFile && AndroidApp.saveFile(name, 'text/html', html)) { toast('Saved in Downloads: ' + name); return; } } catch (e) {}
try { if (window.AndroidApp && AndroidApp.shareText) { AndroidApp.shareText(html); return; } } catch (e) {}
const a = document.createElement('a');
a.href = URL.createObjectURL(new Blob([html], { type: 'text/html' }));
a.download = name;
document.body.appendChild(a); a.click(); a.remove();
}
// Chat export is blocked for BOTH people when either of them has turned it off.
async function exportBlock(otherId) {
try {
const { data, error } = await sb.from('profiles').select('id,export_disabled').in('id', [me.id, otherId]);
if (error || !data) return null;
const mine = data.find((x) => x.id === me.id), theirs = data.find((x) => x.id === otherId);
if (mine && mine.export_disabled) return 'You have turned off chat export';
if (theirs && theirs.export_disabled) return 'This user has turned off chat export';
} catch (e) {}
return null;
}
function exportToggleRows(refresh) {
const t = toggleRow('Disable chat export', !!meProfile.export_disabled, async (v) => {
const { error } = await sb.rpc('set_export_disabled', { p_off: v });
if (error) { toast("Couldn't save. Update the app"); refresh(); return; }
meProfile.export_disabled = v;
});
const n = field('div', { textContent: 'When ON, nobody (you or the other person) can export or back up the chats between you and them.', style: 'color:#777;font-size:13px;line-height:1.4;margin:-4px 4px 10px' });
return [t, n];
}
async function exportOne(cid) {
if (openOther) { const why = await exportBlock(openOther.id); if (why) { toast(why); return; } }
const who = openOther ? (openOther.display_name || openOther.username) : 'Chat';
const msgs = (await getByCid(cid)).sort((a, b) => new Date(a.created_at) - new Date(b.created_at)).filter((m) => !hiddenSet().has(m.id));
const plain = (m) => {
if (m.deleted_at) return 'This message was deleted';
if (m.kind === 'live') return '📍 Live location';
if (m.kind === 'nudge') return '👋 Nudge';
if (m.kind === 'checklist') { try { const d = JSON.parse(m.body); return (d.title || 'Checklist') + '\n' + (d.items || []).map((x) => (x.done ? '[x] ' : '[ ] ') + (x.t != null ? x.t : x.text)).join('\n'); } catch (e) { return 'Checklist'; } }
return fxPlain(m.body) || (m.image_path ? '🖼 Photo' : '📎 File');
};
let rows = '', last = '';
for (const m of msgs) {
const d = new Date(m.created_at), day = d.toDateString();
if (day !== last) { last = day; rows += '<div class="d"><span>' + esc(d.toLocaleDateString([], { day: 'numeric', month: 'long', year: 'numeric' })) + '</span></div>'; }
if (m.kind === 'system') { rows += '<div class="d"><span>' + esc(m.body || '') + '</span></div>'; continue; }
const mine = m.sender_id === me.id;
rows += '<div class="r ' + (mine ? 'me' : 'th') + '"><div class="b">' + esc(plain(m)).replace(/\n/g, '<br>') + '<span class="t">' + esc(d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })) + '</span></div></div>';
}
const A = [0, BS_ACC[Number(flag('hc-bstyle') || 2)], '#dcf8c6', 0];
const css = 'body{margin:0;font-family:Poppins,system-ui,sans-serif;background:#e5ddd5}.h{position:sticky;top:0;background:' + A[1] + ';color:#fff;padding:14px 16px;font-weight:700;font-size:18px}.c{max-width:640px;margin:0 auto;padding:10px 10px 30px}.d{text-align:center;margin:12px 0}.d span{background:#fff;color:#58626b;font-size:12px;padding:4px 12px;border-radius:999px;box-shadow:0 1px 1px rgba(0,0,0,.1)}.r{display:flex;margin:4px 0}.r.me{justify-content:flex-end}.b{max-width:78%;padding:7px 10px 4px;border-radius:10px;background:#fff;box-shadow:0 1px 1px rgba(0,0,0,.12);word-wrap:break-word;font-size:15px;line-height:1.35}.me .b{background:' + (A[3] ? '#d3f0ff' : A[2]) + '}.t{display:block;text-align:right;font-size:11px;color:#7a858d;margin-top:2px}';
const html = '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Chat with ' + esc(who) + '</title><style>' + css + '</style></head><body><div class="h">' + esc(who) + '</div><div class="c">' + (rows || '<div class="d"><span>No messages</span></div>') + '</div></body></html>';
saveHtmlFile('hallo-chat-' + who.replace(/[^\w-]+/g, '_') + '.html', html);
toast('Chat exported');
}
const SV = (s) => 'url("data:image/svg+xml,' + encodeURIComponent(s) + '")';
const BS_BG = ["radial-gradient(circle at 20% 20%,#ffffff88 0 8px,transparent 9px) 0 0/40px 40px,linear-gradient(160deg,#e9eef8,#cfd9ee)","repeating-linear-gradient(0deg,#1ca7e822 0 1px,transparent 1px 22px),#ffffff","radial-gradient(circle at 30% 30%,#7ec8ff,transparent 45%),radial-gradient(circle at 70% 60%,#b388ff,transparent 45%),linear-gradient(#1e3a5f,#0b1d33)","radial-gradient(ellipse at 50% 0%,#ff00d466,transparent 60%),linear-gradient(#0b0717,#07030f)","radial-gradient(circle,#ffd166 12%,transparent 13%) 0 0/60px 60px,radial-gradient(circle,#ef476f 12%,transparent 13%) 30px 30px/60px 60px,#fff7e6","repeating-linear-gradient(45deg,#ffc2e2 0 18px,#ffffff 18px 36px)","radial-gradient(circle,#00000014 1.5px,transparent 2px) 0 0/22px 22px,#efeae2","linear-gradient(45deg,#feda75,#fa7e1e 25%,#d62976 50%,#962fbf 75%,#4f5bd5)","linear-gradient(#a9d6f5,#5aa9e6)","linear-gradient(160deg,#e3f0ff,#9cc9ff)","linear-gradient(#f2f2f7,#e5e5ea)","radial-gradient(circle,#2c6bed30 2px,transparent 3px) 0 0/28px 28px,#e8ecf3","linear-gradient(#fffc00 50%,#ffffff 50%)","radial-gradient(circle at 20% 80%,#7360f2,transparent 40%),linear-gradient(#f0ecff,#d7cdfb)","linear-gradient(#e8f8ea,#bfeccb)","radial-gradient(circle at 25% 25%,#5865f244,transparent 40%),linear-gradient(#2b2d31,#1e1f22)"];
const BS_ACC = ["#1ca7e8","#1ca7e8","#3b82f6","#d946ef","#ef476f","#ec4899","#25d366","#d62976","#2aabee","#0084ff","#007aff","#2c6bed","#e6b800","#7360f2","#06c755","#5865f2"];
const BS_DARK = [2,3,15];
function applyAccent(i) {
const bsi = Number(flag('hc-bstyle') || 2), A = BS_ACC[bsi], dk = BS_DARK.indexOf(bsi) >= 0;
let st = document.getElementById('hc-theme-css');
if (!st) { st = document.createElement('style'); st.id = 'hc-theme-css'; document.head.appendChild(st); }
st.textContent = ':root{--hc-ac:' + A + '}#hc .hc-top,#hc .hc-chathead,#hc-selbar,#hc-msgbar,#hc-settings .hc-sh{background:' + A + ' !important}' +
'#hc-tabs button.on,#hc #hc-go,#hc .hc-sbtn,#hc-act .hc-sbtn,[style*="background:#1ca7e8"]{background:' + A + ' !important}[style*="color:#1ca7e8"]{color:' + A + ' !important}#hc-pinbar2{border-left-color:' + A + ' !important}' +
'#hc .hc-tab.on,#hc #hc-compose #hc-send,#hc-sc-post,.hc-pbtn,#hc .hc-logo,#hc .hc-w-logo,#hc-lmode button.on,#hc-ldur button.on,#hc .hc-selc.on,.hc-fab-main{background:' + A + ' !important}' +
'#hc .hc-selc.on{border-color:' + A + ' !important}#hc .hc-attach,#hc #hc-compose #hc-attach-btn{color:' + A + ' !important}' +
'#hc input[type=checkbox]:checked,#hc-settings input[type=checkbox]:checked,#hc-act input[type=checkbox]:checked,#hc-prof input[type=checkbox]:checked{background:' + A + ' !important}' +
'#hc .hc-b.me{background:' + '#dcf8c6' + ' !important' + (dk ? ';color:#e9edef' : '') + '}';
}
function openWallPicker() { const L = [['img', 'Gallery']].concat(Object.keys(SVGW).map((k) => [k, SVGW[k].n])); let i = L.findIndex((x) => x[0] === getSet().wall); if (i < 0) i = 0; const ov = document.createElement('div'); ov.style.cssText = 'position:fixed;inset:0;z-index:100030;background:#fff;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif'; const head = document.createElement('div'); head.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:12px 14px;color:#fff;font-weight:700;background:#1ca7e8'; const ttl = document.createElement('span'); ttl.textContent = 'Wallpaper'; const x = document.createElement('button'); x.textContent = 'X'; x.style.cssText = 'background:none;border:0;color:#fff;font-weight:700;font-size:16px'; x.onclick = () => ov.remove(); head.append(ttl, x); const stage = document.createElement('div'); stage.style.cssText = 'flex:1;position:relative;overflow:hidden'; const bIn = document.createElement('div'); bIn.textContent = 'Hey! How are you?'; bIn.style.cssText = 'position:absolute;top:30%;left:16px;background:#fff;padding:10px 14px;border-radius:14px;box-shadow:0 3px 8px rgba(0,0,0,.15)'; const bOut = document.createElement('div'); bOut.textContent = 'Tap Apply to use it everywhere'; bOut.style.cssText = 'position:absolute;top:50%;right:16px;background:#1ca7e8;color:#fff;padding:10px 14px;border-radius:14px;box-shadow:0 3px 8px rgba(0,0,0,.15)'; stage.append(bIn, bOut); const bar = document.createElement('div'); bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 14px'; const mk = (t) => { const b = document.createElement('button'); b.textContent = t; b.style.cssText = 'width:44px;height:44px;border:0;border-radius:50%;background:#1ca7e8;color:#fff;font-size:20px;font-weight:700'; return b; }; const prev = mk('<'); const next = mk('>'); const lbl = document.createElement('span'); lbl.style.cssText = 'font-weight:700;color:#333'; bar.append(prev, lbl, next); const apply = document.createElement('button'); apply.textContent = 'Apply'; apply.style.cssText = 'margin:0 14px 14px;height:48px;border:0;border-radius:14px;background:#1ca7e8;color:#fff;font-weight:700;font-size:16px'; const show = () => { const k = L[i][0]; stage.style.background = k === 'img' ? '#e5ddd5' : (SVGW[k] ? svgBg(k) : k); lbl.textContent = L[i][1] + ' ' + (i + 1) + '/' + L.length; }; prev.onclick = () => { i = (i - 1 + L.length) % L.length; show(); }; next.onclick = () => { i = (i + 1) % L.length; show(); }; apply.onclick = () => { const k = L[i][0]; ov.remove(); if (k === 'img') { pickWallImage('__g'); return; } setSet('wall', k); toast('Wallpaper changed'); settingsChats(); }; apply.style.margin = '0'; apply.style.flex = '1'; const gal = document.createElement('button'); gal.textContent = 'Choose from gallery'; gal.style.cssText = 'flex:1;height:48px;border:0;border-radius:14px;background:#0b1d33;color:#fff;font-weight:700;font-size:14px'; gal.onclick = () => { ov.remove(); pickWallImage('__g'); }; const row = document.createElement('div'); row.style.cssText = 'display:flex;gap:10px;margin:0 14px 14px'; row.append(gal, apply); ov.append(head, stage, bar, row); show(); document.body.appendChild(ov); } function openThemePreview() {
if (document.getElementById('hc-themeprev')) return;
let bk = Number(flag('hc-bstyle') || 2);
const o = document.createElement('div');
o.id = 'hc-themeprev';
o.style.cssText = 'position:fixed;inset:0;z-index:100010;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif;background:#fff';
o.innerHTML = '<div id="tp-h" style="display:flex;align-items:center;gap:10px;padding:12px 14px;color:#fff;font-weight:700;font-size:18px"><button type="button" id="tp-x" style="background:none;border:0;color:#fff;font-size:24px;line-height:1;padding:0 6px;cursor:pointer">←</button>Chat theme</div>' +
'<div id="tp-b" style="flex:1;padding:14px;display:flex;flex-direction:column;gap:10px;justify-content:flex-start;overflow:hidden"></div>' +
'<div id="tp-in" style="margin:0 12px 10px;padding:12px 16px;border-radius:999px;background:#fff;color:#8a949c;box-shadow:0 1px 4px rgba(0,0,0,.15);font-size:14px">Type a message</div>' +
'<div style="padding:12px 14px 18px;background:#fff;box-shadow:0 -6px 18px rgba(0,0,0,.12)"><div style="display:flex;align-items:center;gap:10px;margin-bottom:12px"><button type="button" id="tp-p" style="width:46px;height:46px;border:0;border-radius:50%;font-size:22px;color:#fff;cursor:pointer">‹</button><div id="tp-n" style="flex:1;text-align:center;font-weight:700;font-size:16px;color:#223"></div><button type="button" id="tp-nx" style="width:46px;height:46px;border:0;border-radius:50%;font-size:22px;color:#fff;cursor:pointer">›</button></div>' +
'<button type="button" id="tp-ok" style="width:100%;border:0;border-radius:999px;padding:14px;font-size:16px;font-weight:700;color:#fff;cursor:pointer">Apply theme</button></div>';
const hcw = document.createElement('div'); hcw.id = 'hc'; hcw.style.zIndex = '100010'; hcw.appendChild(o); document.body.appendChild(hcw);
const q = (id) => o.querySelector(id);
function paint() {
const dark = BS_DARK.indexOf(bk) >= 0;
q('#tp-h').style.background = BS_ACC[bk];
['#tp-p', '#tp-nx', '#tp-ok'].forEach((k) => { q(k).style.background = BS_ACC[bk]; q('#tp-h').style.background = BS_ACC[bk]; });
q('#tp-b').style.background = BS_BG[bk]; applyBStyle(bk);
document.body.classList.remove('hc-dark');const __ob = new MutationObserver(() => { if (!document.getElementById('hc-themeprev')) { __ob.disconnect(); if (getSet().theme === 'dark') document.body.classList.add('hc-dark'); } }); __ob.observe(document.body, { childList: true });q('#tp-in').style.background = '#fff';
const bub = (txt, me) => '<div class="hc-b'+(me ? ' me' : '')+'" style="align-self:' + (me ? 'flex-end' : 'flex-start') + ';max-width:78%;padding:8px 12px;border-radius:12px;font-size:14px;background:' + (me ? '#dcf8c6' : (dark ? '#202c33' : '#fff')) + ';color:' + (dark ? '#e9edef' : '#111') + ';box-shadow:0 1px 1px rgba(0,0,0,.15)">' + txt + '</div>';
q('#tp-b').innerHTML = bub('Hey! How are you?', 0) + bub('I am good. Check this theme!', 1) + bub('Looks great', 0) + bub('Tap Apply to use it everywhere', 1);
q('#tp-n').textContent = BS_NAMES[bk] + ' ' + (bk + 1) + '/' + BS_NAMES.length;

}
q('#tp-p').onclick = () => { bk = (bk + BS_NAMES.length - 1) % BS_NAMES.length; paint(); };
q('#tp-nx').onclick = () => { bk = (bk + 1) % BS_NAMES.length; paint(); };
q('#tp-x').onclick = () => hcw.remove(); applyBStyle(Number(flag('hc-bstyle') || 0));
q('#tp-ok').onclick = () => { setSet('acc', bk);  setFlag('hc-bstyle', String(bk)); setFlag('hc-theme', String(bk)); applyBStyle(bk); setSet('wall', ''); hcw.remove(); applyBStyle(Number(flag('hc-bstyle') || 0)); toast('Theme applied'); settingsChats(); };
paint();
}
function renderCm() {
const cid = openCid;
if (!cid) return;
const dv = Number(flag('hc-disap:' + cid) || 0);
const muted = !!flag('hc-mute:' + cid);
const isSelf = !!(openOther && me && openOther.id === me.id);
const items = [
['Search', () => sBtn.onclick()],
...(isSelf ? [['Show in chat list: ' + (flag('hc-notes-show') ? 'On' : 'Off'), () => { const on = !flag('hc-notes-show'); setFlag('hc-notes-show', on ? '1' : null); toast(on ? 'My notes will show in your chat list' : 'My notes hidden from chat list (open it from the menu)'); renderList(); }]] : []),
['Starred messages', openStarred],
[muted ? 'Unmute notifications' : 'Mute notifications', () => { setFlag('hc-mute:' + cid, muted ? null : '1'); toast(muted ? 'Unmuted' : 'Muted'); }],
['Disappearing messages: ' + (dv ? disLabelAll(dv) : 'Off'), () => pickDisap(cid)],
['Chat theme', () => openThemePreview()],
['Chat wallpaper', async () => {
const v = await askChoice('Wallpaper for this chat', [['Choose from gallery', '__gal']].concat(wallOpts.map((w) => [w[0], w[1]])), wallOf(cid) || getSet().wall);
if (v === undefined) return;
if (v === '__gal') { pickWallImage(cid); return; }
setFlag('hc-wall:' + cid, v);
applyWall(cid);
toast('Wallpaper changed');
}],
['Clear chat', async () => {
if (!(await askConfirm('Remove all messages in this chat?', 'Clear', true))) return;
const set = hiddenSet();
for (const m of await getByCid(cid)) set.add(m.id);
try { localStorage.setItem('hc-hidden', JSON.stringify([...set])); } catch (e) {}
renderMessages(cid);
hcSrvClear([cid], false); toast('Chat cleared');
}],
['Delete chat', async () => {
if (!(await askConfirm('Delete this chat from the list?', 'Delete', true))) return;
await deleteChatLocal(cid);
openCid = null;
$('hc-chat').classList.add('hc-hide');
$('hc-tabs').classList.remove('hc-hide');
showChatsTab();
renderList();
toast('Chat deleted');
}, true],
[isBlocked(openOther && openOther.id) ? 'Unblock user' : 'Block user', async () => {
if (!openOther) return;
const bl = isBlocked(openOther.id);
if (!(await askConfirm((bl ? 'Unblock ' : 'Block ') + (openOther.display_name || openOther.username) + '?', bl ? 'Unblock' : 'Block', !bl))) return;
setFlag('hc-block:' + openOther.id, bl ? null : '1');
toast(bl ? 'Unblocked' : 'Blocked');
}, true],
['Export chat', () => exportOne(cid)],
];
const self = !!(openOther && me && openOther.id === me.id);
cmEl.innerHTML = '';
for (const [label, fn, danger] of items) {
if (self && (label === 'Block user' || label === 'Unblock user' || label === 'Delete chat')) continue;
const b = document.createElement('button');
b.type = 'button';
b.className = 'hc-cm-i' + (danger ? ' hc-cm-d' : '');
b.textContent = label;
b.onclick = (e) => { e.stopPropagation(); cmEl.style.display = 'none'; fn(); };
cmEl.appendChild(b);
}
}
cmBtn.onclick = (e) => {
e.stopPropagation();
if (cmEl.style.display === 'none') { renderCm(); cmEl.style.display = 'block'; } else cmEl.style.display = 'none';
};
document.addEventListener('click', (e) => { if (!cmEl.contains(e.target)) cmEl.style.display = 'none'; });
const dTimer = document.createElement('button');
dTimer.id = 'hc-dtimer'; dTimer.type = 'button'; dTimer.setAttribute('aria-label', 'Disappearing messages');
dTimer.style.cssText = 'display:none;margin-left:auto;align-items:center;gap:3px;background:rgba(255,255,255,.22) !important;color:#fff;border:0;border-radius:999px;padding:4px 9px;font-size:12px;font-weight:700;cursor:pointer;line-height:1';
dTimer.onclick = () => { if (openCid) pickDisap(openCid); };
window.__updDisap = () => {
const v = openCid ? Number(flag('hc-disap:' + openCid) || 0) : 0;
const d = v >= 43200 ? '30' : v >= 10080 ? '7' : v >= 4320 ? '3' : v >= 1440 ? '1' : v ? String(v) + 'm' : '';
dTimer.style.display = v ? 'inline-flex' : 'none';
cmBtn.style.marginLeft = v ? '0' : 'auto';
dTimer.innerHTML = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="13" r="8"/><path d="M12 9v4l2.5 2M9 3h6"/></svg>' + d;
};
document.querySelector('#hc-chat .hc-chathead').appendChild(dTimer);
document.querySelector('#hc-chat .hc-chathead').appendChild(cmBtn);
setTimeout(hczInit, 0);
$('hc-input').addEventListener('input', () => {
if (!channel || !openCid || Date.now() - lastTyp < 2000) return;
lastTyp = Date.now();
channel.send({ type: 'broadcast', event: 'typing', payload: { cid: openCid, uid: me.id } });
});
let openSeen = null;
const DEF_SET = { acc: 0, font: 'm', wall: '#e5ddd5', theme: 'light', icon: '01', vibrate: true, muteAll: false, preview: true, sound: true, popup: true };
const INVITE_URL = 'https://logincq.blogspot.com/2026/11/hallo-app.html';
const getSet = () => { try { return Object.assign({}, DEF_SET, JSON.parse(localStorage.getItem('hc-set') || '{}')); } catch (e) { return Object.assign({}, DEF_SET); } };
const setSet = (k, val) => { const x = getSet(); x[k] = val; try { localStorage.setItem('hc-set', JSON.stringify(x)); } catch (e) {} applySettings(); };
// Android 13+ needs one "Allow" tap. If notifications are off, show a bar until they are allowed.
function checkNotifBanner() {
try {
if (!(window.AndroidApp && AndroidApp.notifEnabled)) return;
let b = document.getElementById('hc-notifbar');
if (AndroidApp.notifEnabled()) { if (b) b.remove(); return; }
if (b) return;
b = document.createElement('div'); b.id = 'hc-notifbar';
b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:100050;background:#1ca7e8;color:#fff;padding:12px 14px;font:600 14px system-ui,sans-serif;text-align:center;box-shadow:0 2px 8px rgba(0,0,0,.3)';
b.textContent = 'Notifications are OFF. Tap here to turn them ON';
b.onclick = () => { try { AndroidApp.enableNotifications(); } catch (e) {} };
document.body.appendChild(b);
} catch (e) {}
}
// App update card: raise LATEST_APP (same number as versionCode in build.gradle.kts) when a new APK is released.
const LATEST_APP = 2, APK_URL = 'https://github.com/vaibhavmore0217/hallo-android/releases/latest';
function checkAppUpdate() {
try {
if (!window.AndroidApp) return;
const v = AndroidApp.appVersion ? Number(AndroidApp.appVersion()) : 0;
let b = document.getElementById('hc-updbar');
if (v >= LATEST_APP) { if (b) b.remove(); return; }
if (b || !me || sessionStorage.getItem('hc-updhide')) return;
b = document.createElement('div'); b.id = 'hc-updbar';
b.style.cssText = 'position:fixed;bottom:0;left:0;right:0;z-index:100050;background:#222;color:#fff;padding:12px 14px;font:600 14px system-ui,sans-serif;display:flex;gap:10px;align-items:center';
const t = document.createElement('span'); t.style.flex = '1'; t.textContent = 'New app update available';
const u = document.createElement('button'); u.textContent = 'Update'; u.style.cssText = 'border:0;border-radius:999px;background:#1ca7e8;color:#fff;font-weight:700;padding:8px 16px';
u.onclick = () => { window.location.href = APK_URL; };
const x = document.createElement('button'); x.textContent = 'Later'; x.style.cssText = 'border:0;background:none;color:#aaa;font-weight:600';
x.onclick = () => { try { sessionStorage.setItem('hc-updhide', '1'); } catch (e) {} b.remove(); };
b.append(t, u, x); document.body.appendChild(b);
} catch (e) {}
}
setInterval(checkAppUpdate, 6000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkNotifBanner(); });
window.addEventListener('focus', checkNotifBanner);
setInterval(checkNotifBanner, 4000);
function syncNative() {
checkNotifBanner();
if (!(window.AndroidApp && AndroidApp.setNotifPrefs)) return;
const s = getSet(), muted = [];
try { for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); if (k.indexOf('hc-mute:') === 0) muted.push(k.slice(8)); } } catch (e) {}
AndroidApp.setNotifPrefs(!!s.muteAll, s.preview !== false, s.sound !== false, s.vibrate !== false, s.popup !== false, muted.join(','));
}
const goneSet = () => { try { return new Set(JSON.parse(localStorage.getItem('hc-gone') || '[]')); } catch (e) { return new Set(); } };
function applySettings() {
const s = getSet();
try { applyAccent(s.acc); } catch (e) {}
try { syncNative(); } catch (e) {}
document.getElementById('hc').style.zoom = { s: '0.9', m: '1', l: '1.2' }[s.font] || '1';
const dark = s.theme === 'dark' || (s.theme === 'system' && matchMedia('(prefers-color-scheme: dark)').matches);
const lightWalls = ['#e5ddd5', '#dfe9f5', '#f2f2f2'];
$('hc-msgs').style.background = dark && lightWalls.includes(s.wall) ? '#0b141a' : gWall();
document.getElementById('hc').classList.toggle('hc-dark', dark);
document.body.classList.toggle('hc-dark', dark);
}
setInterval(() => { try { if (channel && channel.state === 'joined' && !document.hidden && (openCid || null) !== trackedCid) { trackedCid = openCid || null; channel.track({ at: Date.now(), cid: trackedCid, hide: meProfile?.show_last_seen === false }); setTimeout(updatePeerSub, 50); } } catch (e) {} }, 1500);
function startHeartbeat() {
const beat = () => { if (navigator.onLine && me && !document.hidden) sb.rpc('touch_last_seen').then(() => {}); };
if (stale('beat', 30000)) beat();
clearInterval(window.__hb);
window.__hb = setInterval(beat, 60000);
document.addEventListener('visibilitychange', () => { if (!document.hidden && stale('beat', 30000)) beat(); });
}
async function loadSeen(uid) {
const { data } = await sb.from('profiles').select('last_seen,show_last_seen').eq('id', uid).maybeSingle();
openSeen = data && data.show_last_seen ? data.last_seen : null;
updatePeerSub();
}
async function avatarDataUrl(file) {
const img = await createImageBitmap(file);
const size = 160, sc = Math.max(size / img.width, size / img.height);
const c = document.createElement('canvas');
c.width = size; c.height = size;
const w = img.width * sc, h = img.height * sc;
c.getContext('2d').drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
return c.toDataURL('image/jpeg', 0.8);
}
const crcT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = (u) => { let c = 0xFFFFFFFF; for (let i = 0; i < u.length; i++) c = crcT[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function makeZip(files) {
const enc = new TextEncoder(), parts = [], cen = []; let off = 0;
const d = new Date(), dt = ((d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1)) & 0xFFFF, dd = (((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate()) & 0xFFFF;
for (const f of files) {
const nm = enc.encode(f.name), data = enc.encode(f.data), crc = crc32(data);
const h = new DataView(new ArrayBuffer(30));
h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true); h.setUint16(10, dt, true); h.setUint16(12, dd, true);
h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, nm.length, true); h.setUint16(28, 0, true);
parts.push(h.buffer, nm, data);
const c = new DataView(new ArrayBuffer(46));
c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true); c.setUint16(12, dt, true); c.setUint16(14, dd, true);
c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, nm.length, true); c.setUint32(42, off, true);
cen.push(c.buffer, nm);
off += 30 + nm.length + data.length;
}
let cs = 0; for (const x of cen) cs += x.byteLength;
const e = new DataView(new ArrayBuffer(22));
e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, cs, true); e.setUint32(16, off, true);
return new Blob(parts.concat(cen, [e.buffer]), { type: 'application/zip' });
}
function backupInfo(m) {
const cap = m.body ? String(m.body) : '', mine = m.sender_id === me.id; let d = null;
if (m.deleted_at) return { k: 'del', text: '(deleted)' };
if (m.kind === 'checklist') { try { d = JSON.parse(m.body); } catch (e) {} return { k: 'check', title: (d && d.title) || '', items: ((d && d.items) || []).map((x) => ({ t: x.t != null ? x.t : x.text, done: !!x.done })) }; }
if (m.kind === 'live') { try { d = JSON.parse(m.body); } catch (e) {} d = d || {}; return { k: 'loc', link: d.lat != null ? 'https://maps.google.com/?q=' + d.lat + ',' + d.lng : '' }; }
if (m.kind === 'nudge') return { k: 'nudge', text: mine ? 'You sent a nudge' : 'Nudge received' };
if (m.kind === 'system') return { k: 'sys', text: cap };
const sp = stParse(cap);
if (sp) return { k: 'status', snip: sp.snip || '', text: sp.text || '' };
if (m.file_name) { const ft = String(m.file_type || ''); return { k: 'file', kind: ft.indexOf('video') === 0 ? 'Video' : ft.indexOf('audio') === 0 ? 'Audio' : 'Document', name: m.file_name, text: cap }; }
if (m.image_path || m.image_expired) return { k: 'photo', text: cap };
return { k: 'text', text: cap || '(no text)' };
}
function backupText(m) {
const x = backupInfo(m);
if (x.k === 'check') return 'Checklist: ' + x.title + '\n' + x.items.map((i) => (i.done ? '[x] ' : '[ ] ') + i.t).join('\n');
if (x.k === 'loc') return 'Location shared (map location)' + (x.link ? ': ' + x.link : '');
if (x.k === 'nudge') return 'Nudge: ' + x.text;
if (x.k === 'status') return 'Reply to status "' + x.snip + '": ' + x.text;
if (x.k === 'file') return '[' + x.kind + ': ' + x.name + ']' + (x.text ? '\n' + x.text : '');
if (x.k === 'photo') return '[photo]' + (x.text ? '\n' + x.text : '');
return x.text;
}
function chatHtml(name, rows, o) {
o = o || {}; const title = o.username ? o.username + (o.display_name && o.display_name !== o.username ? ' (' + o.display_name + ')' : '') : name;
const E = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const T = (t, a, c) => '<' + t + (a ? ' ' + a : '') + '>' + c + '<' + '/' + t + '>';
const IC = { loc: '\uD83D\uDCCD', check: '\u2705', status: '\u21A9', file: '\uD83D\uDCC4', photo: '\uD83D\uDDBC', nudge: '\uD83D\uDC4B' };
const card = (k, label, inner) => T('div', 'class="sp ' + k + '"', T('div', 'class="sh"', '<span class="si">' + IC[k] + '<' + '/span> ' + E(label)) + inner);
let day = '', out = '';
for (const r of rows) {
const d = new Date(r.time), dl = d.toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
if (dl !== day) { day = dl; out += T('div', 'class="day"', T('span', '', E(dl))); }
const tm = d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' }), x = r.x || { k: 'text', text: r.body };
if (x.k === 'nudge' || x.k === 'sys') { out += T('div', 'class="day"', T('span', 'class="nd"', (x.k === 'nudge' ? IC.nudge + ' ' : '') + E(x.text) + ' &middot; ' + E(tm))); continue; }
let inner = '';
if (x.k === 'loc') inner = card('loc', 'Location', T('div', 'class="ss"', 'Map location shared') + (x.link ? T('a', 'href="' + E(x.link) + '" target="_blank" rel="noopener"', 'Open on map') : ''));
else if (x.k === 'check') inner = card('check', 'Checklist' + (x.title ? ': ' + x.title : ''), x.items.map((i) => T('div', 'class="ci' + (i.done ? ' dn' : '') + '"', (i.done ? '\u2611 ' : '\u2610 ') + E(i.t))).join(''));
else if (x.k === 'status') inner = card('status', 'Replied to a status', T('div', 'class="q"', E(x.snip || 'Status')) ) + T('div', 'class="t"', E(x.text).replace(/\n/g, '<br>'));
else if (x.k === 'file') inner = card('file', x.kind, T('div', 'class="ss"', E(x.name))) + (x.text ? T('div', 'class="t"', E(x.text)) : '');
else if (x.k === 'photo') inner = card('photo', 'Photo', T('div', 'class="ss"', 'Photo (not included in backup)')) + (x.text ? T('div', 'class="t"', E(x.text)) : '');
else inner = T('div', 'class="t' + (x.k === 'del' ? ' x' : '') + '"', E(x.text).replace(/\n/g, '<br>'));
out += T('div', 'class="b ' + (r.me ? 'me' : 'ot') + '"', T('div', 'class="n"', E(r.me ? 'You' : r.from)) + inner + T('div', 'class="m"', E(tm)));
}
const css = 'body{margin:0;background:#e5ddd5;font-family:Poppins,system-ui,sans-serif}.w{max-width:760px;margin:0 auto;padding:0 12px 24px}h1{position:sticky;top:0;margin:0 -12px 12px;padding:14px 16px;background:#1ca7e8;color:#fff;font-size:18px}.day{text-align:center;margin:14px 0 8px}.day span{background:#fff;color:#54656f;font-size:12px;padding:4px 12px;border-radius:10px;box-shadow:0 1px 1px rgba(0,0,0,.1)}.day .nd{background:#fff3c4;color:#6b5400}.b{max-width:78%;margin:4px 0;padding:6px 10px 4px;border-radius:10px;box-shadow:0 1px 1px rgba(0,0,0,.13);clear:both}.me{background:#d9fdd3;margin-left:auto;border-top-right-radius:2px}.ot{background:#fff;margin-right:auto;border-top-left-radius:2px}.n{font-size:12px;font-weight:700;color:#1ca7e8}.me .n{color:#2e7d32}.t{font-size:15px;color:#111;word-wrap:break-word;white-space:pre-wrap;margin-top:3px}.t.x{font-style:italic;color:#888}.m{font-size:11px;color:#667781;text-align:right;margin-top:2px}.sp{margin:4px 0;padding:8px 10px;border-radius:8px;border-left:4px solid #999;background:rgba(0,0,0,.05)}.sh{font-size:12px;font-weight:700;letter-spacing:.3px;text-transform:uppercase;color:#444}.si{font-size:15px}.ss{font-size:14px;color:#222;margin-top:2px;word-break:break-all}.sp a{display:inline-block;margin-top:6px;background:#1ca7e8;color:#fff;text-decoration:none;font-size:13px;font-weight:700;padding:5px 12px;border-radius:999px}.sp.loc{border-color:#e53935;background:#ffebee}.sp.check{border-color:#43a047;background:#e8f5e9}.sp.status{border-color:#8e24aa;background:#f3e5f5}.sp.file{border-color:#fb8c00;background:#fff3e0}.sp.photo{border-color:#039be5;background:#e1f5fe}.q{font-size:13px;color:#555;font-style:italic;margin-top:2px}.ci{font-size:14px;color:#222;margin-top:3px}.ci.dn{text-decoration:line-through;color:#777}';
return '<!doctype html>' + T('html', '', T('head', '', '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' + T('title', '', E(title)) + T('style', '', css)) + T('body', '', T('div', 'class="w"', T('h1', '', E(title) + ' ' + String.fromCharCode(183) + ' ' + rows.length + ' messages') + out)));
}
async function backupChats() {
const fmt = await askChoice('Backup format', [['HTML (chat bubbles, best)', 'html'], ['Text files (.txt)', 'txt'], ['JSON files (.json)', 'json']], 'html');
if (!fmt) return;
if (window.__bkBusy) return;
window.__bkBusy = true;
if (!document.getElementById('hc-bkcss')) { const ks = document.createElement('style'); ks.id = 'hc-bkcss'; ks.textContent = '@keyframes hcbk{from{background-position:0 0}to{background-position:28px 0}}'; document.head.appendChild(ks); }
const pg = document.createElement('div');
pg.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.5);z-index:100040;display:flex;align-items:center;justify-content:center;padding:20px';
const pc = document.createElement('div');
pc.style.cssText = 'background:#fff;border-radius:16px;padding:20px;max-width:320px;width:100%;text-align:center;font-family:Poppins,system-ui,sans-serif;color:#111;box-shadow:0 12px 36px rgba(0,0,0,.3)';
const pt = document.createElement('div'); pt.textContent = 'Creating backup...'; pt.style.cssText = 'font-size:17px;font-weight:700;margin-bottom:12px';
const pbw = document.createElement('div'); pbw.style.cssText = 'height:12px;border-radius:99px;background:#e3e9ee;overflow:hidden';
const pb = document.createElement('div'); pb.style.cssText = 'height:100%;width:3%;border-radius:99px;transition:width .25s ease;background:repeating-linear-gradient(45deg,#1ca7e8,#1ca7e8 10px,#5cc4f2 10px,#5cc4f2 20px);background-size:28px 28px;animation:hcbk .6s linear infinite';
pbw.appendChild(pb);
const pi = document.createElement('div'); pi.style.cssText = 'font-size:13px;color:#667781;margin-top:10px;word-break:break-all'; pi.textContent = 'Starting...';
const pn = document.createElement('div'); pn.style.cssText = 'font-size:12px;color:#8a97a3;margin-top:6px'; pn.textContent = 'Please wait, do not tap again';
pc.append(pt, pbw, pi, pn); pg.appendChild(pc); document.body.appendChild(pg);
const files = [], used = {}; let ci = 0, skipped = 0; let blockedIds = new Set(), myOff = false;
try {
const ids = convs.map((c) => c.other.id).concat([me.id]);
const { data: fl, error: fe } = await sb.from('profiles').select('id,export_disabled').in('id', ids);
if (!fe && fl) { fl.forEach((x) => { if (x.export_disabled) { if (x.id === me.id) myOff = true; else blockedIds.add(x.id); } }); }
} catch (e) {}
try {
await new Promise((r) => setTimeout(r, 60));
for (const c of convs) {
if (myOff || blockedIds.has(c.other.id)) { skipped++; ci++; continue; }
ci++; pb.style.width = Math.max(3, Math.round(((ci - 1) / convs.length) * 100)) + '%'; pi.textContent = 'Chat ' + ci + ' of ' + convs.length + ': ' + (c.other.username || c.other.display_name || ''); await new Promise((r) => setTimeout(r, 30));
const name = c.other.display_name || c.other.username || 'chat';
const msgs = (await getByCid(c.id)).sort((x, y) => new Date(x.created_at) - new Date(y.created_at));
const rows = msgs.map((m) => ({ time: m.created_at, me: m.sender_id === me.id, del: !!m.deleted_at, from: m.sender_id === me.id ? 'me' : name, body: backupText(m), x: backupInfo(m) }));
let base = [...String(name)].map((ch) => '\\/:*?"<>|'.indexOf(ch) >= 0 ? '_' : ch).join('').trim() || 'chat';
if (used[base]) base += '_' + (++used[base]); else used[base] = 1;
const data = fmt === 'html' ? chatHtml(name, rows, c.other) : fmt === 'json' ? JSON.stringify({ chat: name, messages: rows }, null, 2) : rows.map((x) => '[' + new Date(x.time).toLocaleString() + '] ' + x.from + ': ' + x.body).join('\n');
files.push({ name: base + '.' + fmt, data });
}
pb.style.width = '100%'; pi.textContent = 'Packing zip...'; await new Promise((r) => setTimeout(r, 200));
} catch (e) { window.__bkBusy = false; pg.remove(); toast('Backup failed'); return; }
window.__bkBusy = false; pg.remove();
if (!files.length) { toast(skipped ? 'Chat export is turned off for these chats' : 'No chats to back up'); return; }
if (skipped) toast(skipped + ' chat(s) skipped: export is turned off');
const zname = 'hallo-backup-' + fmt + '.zip', zblob = makeZip(files), zurl = URL.createObjectURL(zblob);
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100030;display:flex;align-items:center;justify-content:center;padding:20px';
const c = document.createElement('div');
c.style.cssText = 'background:#fff;border-radius:16px;padding:20px;max-width:320px;width:100%;text-align:center;font-family:Poppins,system-ui,sans-serif;color:#111;box-shadow:0 12px 36px rgba(0,0,0,.25)';
const t = document.createElement('div'); t.textContent = 'Backup ready'; t.style.cssText = 'font-size:18px;font-weight:700;margin-bottom:6px';
const i = document.createElement('div'); i.textContent = files.length + ' chats, ' + Math.max(1, Math.round(zblob.size / 1024)) + ' KB (' + zname + ')'; i.style.cssText = 'font-size:13px;color:#667781;margin-bottom:14px;word-break:break-all';
const dl = document.createElement('a'); dl.href = zurl; dl.download = zname; dl.textContent = 'Download zip';
dl.style.cssText = 'display:block;background:#1ca7e8;color:#fff;text-decoration:none;font-weight:700;border-radius:999px;padding:12px;margin-bottom:8px';
dl.onclick = (ev) => { if (window.AndroidApp && AndroidApp.saveFileB64) { ev.preventDefault(); saveBlob(zblob, zname); } setTimeout(() => { o.remove(); toast('Download started'); }, 400); };
const cl = document.createElement('button'); cl.textContent = 'Close'; cl.style.cssText = 'border:0;background:none;color:#667781;font-size:14px;padding:8px;cursor:pointer'; cl.onclick = () => o.remove();
c.append(t, i, dl, cl); o.appendChild(c); document.body.appendChild(o);
}
const st3 = document.createElement('style');
st3.textContent = '#hc-settings{position:fixed;inset:0;z-index:100003;background:#f4f6f8;overflow:auto}.hc-sh{background:#1ca7e8;color:#fff;padding:14px 12px;display:flex;align-items:center;gap:12px;font-weight:700}.hc-sh button{background:none;border:none;color:#fff;font-size:20px;cursor:pointer}.hc-srow{background:#fff;padding:14px 16px;border-bottom:1px solid #eee;cursor:pointer;font-weight:600}.hc-srow small{display:block;color:#777;font-weight:400;margin-top:2px}.hc-sbody{padding:14px;display:flex;flex-direction:column;gap:10px}.hc-sbody textarea,.hc-sbody input,.hc-sbody select{padding:10px;border:1px solid #ddd;border-radius:8px;font-size:15px}.hc-tg{display:flex;justify-content:space-between;align-items:center;background:#fff;padding:12px;border-radius:8px}.hc-dark #hc-chat{background:#1e1e1e!important;color:#eee}.hc-dark .hc-conv{background:#1e1e1e;color:#eee}.hc-dark #hc-list{color:#eee}';
document.head.appendChild(st3);
const sPanel = document.createElement('div');
sPanel.id = 'hc-settings';
sPanel.style.display = 'none';
document.body.appendChild(sPanel);
const field = (tag, props) => Object.assign(document.createElement(tag), props);
const btn = (text, fn, cls = 'hc-sbtn') => { const b = field('button', { textContent: text, className: cls }); b.onclick = fn; return b; };
const sBody = () => field('div', { className: 'hc-sbody' });
const sHead = (title, back) => {
const h = field('div', { className: 'hc-sh' });
const b = field('button', { textContent: '\u2190' });
b.onclick = back;
h.append(b, field('span', { textContent: title }));
return h;
};
const toggleRow = (label, value, onChange) => {
const row = field('div', { className: 'hc-tg' });
const cb = field('input', { type: 'checkbox', checked: !!value });
cb.onchange = () => onChange(cb.checked);
row.append(field('span', { textContent: label }), cb);
return row;
};
async function hcCheckUpdate() { try { if (window.AndroidApp && AndroidApp.appVersion && Number(AndroidApp.appVersion()) < LATEST_APP) { window.location.href = APK_URL; return; } } catch (e) {} if (!window.__hcUpdRun) { toast('Update not available here'); return; } toast('Checking update...'); try { const st = await window.__hcUpdRun(); if (st === 'none') toast('App is up to date'); else if (st === 'offline') toast('No internet'); } catch (e) { toast('Update failed. Check internet.'); } }
  function shareInvite() {
const text = 'Join me on Hallo Chat! Download here: ' + INVITE_URL;
try { if (window.AndroidApp && AndroidApp.shareText) { AndroidApp.shareText(text); return; } } catch (e) {}
if (navigator.share) { navigator.share({ title: 'Hallo Chat', text: text }).catch(() => {}); return; }
try { navigator.clipboard.writeText(text).then(() => toast('Invite link copied')).catch(() => toast(INVITE_URL)); } catch (e) { toast(INVITE_URL); }
}
function closeSettings() { sPanel.style.display = 'none'; }
function openSettings() { sPanel.style.display = 'block'; settingsMain(); }
const srow = (icon, title, sub, fn, danger) => {
const r = field('div', { className: 'hc-srow hc-srow3d' + (danger ? ' hc-sdanger' : '') });
const ICONS = {"key":"M21 2l-9.6 9.6M15.5 7.5l3 3M7.5 11a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z","lock":"M6 11h12a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2zM8 11V7a4 4 0 0 1 8 0v4","chat":"M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z","palette":"M12 3a9 9 0 1 0 0 18c1.1 0 2-.9 2-2 0-.5-.2-1-.5-1.3-.3-.4-.5-.8-.5-1.3 0-1.1.9-2 2-2h2.3A3.7 3.7 0 0 0 21 10.7C21 6.4 17 3 12 3z","bell":"M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0","db":"M3 5c0-1.7 4-3 9-3s9 1.3 9 3-4 3-9 3-9-1.3-9-3zM3 5v14c0 1.7 4 3 9 3s9-1.3 9-3V5M3 12c0 1.7 4 3 9 3s9-1.3 9-3","help":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01","mail":"M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM22 7l-10 6L2 7","refresh":"M23 4v6h-6M1 20v-6h6M3.5 9a9 9 0 0 1 14.9-3.4L23 10M1 14l4.6 4.4A9 9 0 0 0 20.5 15"};
const svgIc = (d) => { const NS = 'http://www.w3.org/2000/svg'; const s = document.createElementNS(NS, 'svg'); for (const [k, x] of Object.entries({ viewBox: '0 0 24 24', width: '22', height: '22', fill: 'none', stroke: '#1ca7e8', 'stroke-width': '2', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' })) s.setAttribute(k, x); const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); s.appendChild(p); return s; };
const ic = field('span', { className: 'hc-ic3d' }); const ICON_T = { 'Password': 'key', 'Email address': 'mail', 'Security notifications': 'bell', 'Logged in devices': 'phone', 'Change phone number': 'phone', 'Log out': 'logout', 'Saved media': 'folder', 'Messages on this device': 'chat', 'Send feedback': 'info', 'App info': 'info', 'Notification tone': 'music' };
const ICONX = {"phone":"M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z","logout":"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9","folder":"M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z","music":"M9 18V5l12-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM21 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z","info":"M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zM12 16v-4M12 8h.01"};
const ik = ICON_T[title]; if (ik && !ICONS[ik]) ICONS[ik] = ICONX[ik]; const ik2 = ik || icon; if (ICONS[ik2]) ic.appendChild(svgIc(ICONS[ik2])); else ic.textContent = icon;
const tx = field('div', { textContent: title });
if (sub) tx.appendChild(field('small', { textContent: sub }));
r.append(ic, tx);
if (fn) r.onclick = fn; else r.style.cursor = 'default';
return r;
};
const ssec = (t) => field('div', { className: 'hc-ssec', textContent: t });
function settingsMain() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Settings', closeSettings));
const nm = meProfile.display_name || meProfile.username || '?';
const top = field('div', { className: 'hc-sprof' });
const av = field('div', { className: 'hc-sav' });
if (meProfile.avatar_data) { const im = field('img', { src: meProfile.avatar_data }); av.appendChild(im); } else av.textContent = nm[0].toUpperCase();
const tx = field('div', {});
tx.append(field('b', { textContent: nm }), field('span', { textContent: '@' + (meProfile.username || '') }));
if (meProfile.about) tx.appendChild(field('small', { textContent: meProfile.about }));
tx.style.flex = '1';
const eb = field('button', { type: 'button', className: 'hc-sedit', textContent: 'Edit' });
top.append(av, tx, eb);
top.onclick = settingsProfile;
sPanel.appendChild(top);
const items = [
['key', 'Security', 'Password, email, two-step, devices, log out', settingsAccount],
['lock', 'Privacy', 'Last seen, read receipts, blocked contacts', settingsPrivacy],
['chat', 'Chats', 'Font, wallpaper, backup, clear, delete', settingsChats],
['palette', 'Appearance', 'Theme, app icon', settingsAppearance],
['bell', 'Notifications', 'Mute, vibrate', settingsNotif],
['db', 'Storage and data', 'Saved media, messages on this device', settingsStorage],
['help', 'Help and feedback', 'Send feedback, app info. Page v' + (window.__hcBuild || '?'), settingsHelp],
['mail', 'Invite a friend', 'Share to installed chat apps', shareInvite], ['refresh', 'Check update', 'Download latest page and restart', hcCheckUpdate]
];
const sIn = field('input', { placeholder: 'theme' }); sIn.style.cssText = 'width:100%;box-sizing:border-box;padding:9px 14px;margin:10px 0;border:0;border-radius:20px;background:#fff;color:#111;outline:none;font:600 14px Poppins,system-ui,sans-serif;box-shadow:4px 4px 10px rgba(120,134,175,.3),-3px -3px 8px rgba(255,255,255,.9);'; const sLbl = field('div', { textContent: 'Search' }); sLbl.style.cssText = 'font-size:16px;font-weight:600;color:#58647a;margin:0 0 0 4px;text-align:left;align-self:center'; const sRow = field('div', {}); sRow.style.cssText = 'display:flex;align-items:center;gap:10px;margin:8px 12px'; sRow.appendChild(sLbl); sPanel.appendChild(sRow); const sWords = ['theme', 'notification', 'font']; let sWi = 0; const sTmr = setInterval(() => { if (!sIn.isConnected) return clearInterval(sTmr); sIn.placeholder = sWords[sWi = (sWi + 1) % sWords.length]; }, 2000); const sWrap = field('div', {}); sWrap.style.cssText = 'position:relative;margin:8px 0'; sIn.style.margin = '0'; sIn.style.paddingRight = '46px'; const sIco = field('span', {}); sIco.style.cssText = 'position:absolute;right:16px;top:50%;transform:translateY(-50%);font-size:18px;pointer-events:none'; const NS = 'http://www.w3.org/2000/svg'; const sSvg = document.createElementNS(NS, 'svg'); sSvg.setAttribute('viewBox', '0 0 24 24'); sSvg.setAttribute('width', '18'); sSvg.setAttribute('height', '18'); sSvg.setAttribute('fill', 'none'); sSvg.setAttribute('stroke', '#58647a'); sSvg.setAttribute('stroke-width', '2.4'); sSvg.setAttribute('stroke-linecap', 'round'); const sC = document.createElementNS(NS, 'circle'); sC.setAttribute('cx', '11'); sC.setAttribute('cy', '11'); sC.setAttribute('r', '7'); const sP = document.createElementNS(NS, 'path'); sP.setAttribute('d', 'M20 20l-4-4'); sSvg.append(sC, sP); sIco.appendChild(sSvg); sWrap.style.flex = '1'; sWrap.style.minWidth = '0'; sWrap.append(sIn, sIco); sRow.appendChild(sWrap); const sBox = field('div', {}); for (const [i, t, sub, fn] of items) { const r = srow(i, t, sub, fn); r.dataset.q = (t + ' ' + sub).toLowerCase(); sBox.appendChild(r); } sPanel.appendChild(sBox); sIn.oninput = () => { const q = sIn.value.trim().toLowerCase(); for (const r of sBox.children) r.style.display = (!q || r.dataset.q.includes(q)) ? '' : 'none'; };
}
function watchApprovals() {
if (window.__apprTimer) return;
window.__apprTimer = setInterval(async () => {
try {
if (!me) return;
const { data: isP } = await sb.rpc('my_is_primary');
if (!isP) return;
const since = new Date(Date.now() - 120000).toISOString();
const { data } = await sb.from('device_approvals').select('id,device_label,created_at').eq('status', 'pending').gt('created_at', since).order('created_at', { ascending: false }).limit(1);
if (!data || !data.length || window.__apprShown === data[0].id) return;
window.__apprShown = data[0].id;
showApprovalPopup(data[0]);
} catch (e) {}
}, 5000);
}
function showApprovalPopup(ap) {
const ov = document.createElement('div');
ov.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);display:flex;align-items:center;justify-content:center;z-index:99999;padding:16px';
const box = document.createElement('div');
box.style.cssText = 'background:#fff;color:#111;border-radius:14px;padding:20px;max-width:340px;width:100%;font-family:Poppins,system-ui,sans-serif';
const msg = document.createElement('p');
msg.style.cssText = 'margin:0 0 16px;font-size:15px;line-height:1.4';
msg.textContent = 'Login request from a new device: ' + (ap.device_label || 'Unknown device') + '. Allow it?';
const row = document.createElement('div');
row.style.cssText = 'display:flex;gap:10px;justify-content:flex-end';
const mk = (t, ok) => {
const b = document.createElement('button');
b.textContent = t;
b.style.cssText = 'padding:9px 16px;border-radius:999px;border:0;font-weight:600;cursor:pointer;' + (ok ? 'background:#1ca7e8;color:#fff' : 'background:#eee;color:#111');
b.onclick = async () => {
const { error } = await sb.rpc('decide_device_approval', { p_id: ap.id, p_approve: ok });
ov.remove();
if (error) showPop('Could not update: ' + error.message, false);
};
return b;
};
row.append(mk('Deny', false), mk('Allow', true));
box.append(msg, row);
ov.append(box);
document.body.append(ov);
}
function apvStat(btn, msg, wait) {
  var el = document.getElementById('hc-apv');
  if (!el) { el = document.createElement('div'); el.id = 'hc-apv'; btn.insertAdjacentElement('afterend', el); }
  el.textContent = '';
  if (msg) { var p = document.createElement('div'); p.textContent = msg; el.appendChild(p); }
  if (wait) { var w = document.createElement('div'); w.className = 'hc-apv-w'; var sp = document.createElement('span'); sp.className = 'hc-spin'; w.appendChild(sp); w.appendChild(document.createTextNode(wait)); el.appendChild(w); }
}
async function waitForApproval() {
  const { data: { session } } = await sb.auth.getSession();
  if (!session) return false;
  const { data, error } = await sb.functions.invoke('secondary_login_approve', { body: { action: 'create', device: navigator.userAgent.slice(0, 200), details: { platform: navigator.platform, screen: screen.width + 'x' + screen.height, language: navigator.language, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone } } });
  if (error || !data || !data.id) { toast('Approval request failed, please try again'); return false; }
  toast('Request sent to your primary device and email. Check your inbox or spam folder.');
  const deadline = new Date(data.expires_at).getTime();
  const cd = setInterval(function () { const w = document.querySelector('#hc-apv .hc-apv-w'); if (!w) { clearInterval(cd); return; } const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000)); w.lastChild.textContent = ' Waiting for approval... ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'); }, 1000);
  while (Date.now() < deadline) {
    await new Promise((r) => setTimeout(r, 3000));
    const { data: s } = await sb.functions.invoke('secondary_login_approve', { body: { action: 'status', id: data.id, poll: data.poll } });
    if (s && s.status === 'approved') return true;
    if (s && (s.status === 'denied' || s.status === 'expired')) return false;
  }
  return false;
}

async function waitApproval(uname, pw, id, er, btn) {
er.style.whiteSpace = 'pre-line'; er.textContent = 'Waiting for approval from your primary device...\nOr check your mail inbox / spam folder for approve device request.';
const t0 = Date.now();
while (Date.now() - t0 < 600000) {
await new Promise((res) => setTimeout(res, 3000));
let r2 = null;
try {
r2 = await fetch(SB_URL + '/functions/v1/login', { method: 'POST', headers: { 'content-type': 'application/json', apikey: SB_ANON, Authorization: 'Bearer ' + SB_ANON }, body: JSON.stringify({ username: uname, password: pw, device_id: deviceId(), label: devLabel(navigator.userAgent).name, approval_id: id }) });
} catch (e) { continue; }
if (r2.status === 200) return r2.json();
if (r2.status === 202) continue;
btn.disabled = false;
er.textContent = r2.status === 403 ? 'Your primary device denied this login.' : 'Approval expired. Please try again.';
return null;
}
btn.disabled = false;
er.textContent = 'Approval timed out. Please try again.';
return null;
}
function devLabel(ua) {
ua = ua || '';
const app = /\bwv\b/.test(ua) && /Android/.test(ua);
const br = /Edg\//.test(ua) ? 'Edge' : /OPR\/|Opera/.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Browser';
const os = /Android/.test(ua) ? 'Android' : /iPhone|iPad|iOS/.test(ua) ? 'iPhone' : /Windows/.test(ua) ? 'Windows' : /Mac OS/.test(ua) ? 'Mac' : /Linux/.test(ua) ? 'Linux' : '';
const mm = /Android [\d.]+; ([^;)]+)/.exec(ua);
const model = mm && mm[1].trim().length > 1 ? mm[1].trim() : '';
  let name = app ? "Hallo app" : br + ((/Chrome\/(\d+)/.exec(ua) || [])[1] ? " " + /Chrome\/(\d+)/.exec(ua)[1] : "");
if (os) name += ' on ' + os;
if (model) name += ' (' + model + ')';
return { name, mobile: os === 'Android' || os === 'iPhone', platform: os };
}
async function secLog(type) {
try {
const { error } = await sb.rpc('add_alert', { p_type: type, p_label: devLabel(navigator.userAgent).name });
if (!error) return;
const old = (me && me.user_metadata && me.user_metadata.sec_log) || [];
const ent = { t: type, at: new Date().toISOString(), d: devLabel(navigator.userAgent).name };
const { data } = await sb.auth.updateUser({ data: { sec_log: [ent].concat(Array.isArray(old) ? old : []).slice(0, 20) } });
if (data && data.user) me = data.user;
} catch (e) {}
}
const whenText = (t) => { try { return new Date(t).toLocaleString([], { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; } };
const ALERT_TITLE = { new_device: 'New device login', blocked: 'Blocked device tried to log in', email: 'Email address changed', password: 'Password changed' };
async function settingsSecAlerts() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Security notifications', settingsAccount));
const body = sBody();
sPanel.appendChild(body);
body.appendChild(pnote('Loading...'));
const { data, error } = await sb.rpc('my_alerts');
body.innerHTML = '';
if (error || !Array.isArray(data)) { body.appendChild(pnote('Alerts are not available right now.')); return; }
if (!data.length) { body.appendChild(pnote('No security alerts yet.')); return; }
body.appendChild(pnote('Alerts are also sent to your email. If something looks wrong, open Logged in devices and log that device out, then change your password.'));
for (const e of data) {
const warn = e.type === 'new_device' || e.type === 'blocked';
body.appendChild(srow(warn ? '\u26a0\ufe0f' : '\u2705', ALERT_TITLE[e.type] || e.type, whenText(e.created_at) + (e.label ? ' \u00b7 ' + e.label : '') + (e.ip ? ' \u00b7 ' + String(e.ip).replace(/\/\d+$/, '') : ''), null));
}
body.appendChild(btn('Open Logged in devices', () => { _pBack = settingsAccount; settingsDevices(); }));
sb.rpc('mark_alerts_seen').then(() => {});
}
async function secBanner() {
try {
if (!me) return;
const { data } = await sb.rpc('my_alerts');
const old = document.getElementById('hc-secban'); if (old) old.remove();
if (!Array.isArray(data) || !data.some((d) => !d.seen && (d.type === 'new_device' || d.type === 'blocked'))) return;
const b = field('div', { id: 'hc-secban', textContent: 'New device logged in, check now' });
b.style.cssText = 'position:fixed;top:0;left:0;right:0;z-index:99999;background:#e53935;color:#fff;font-weight:700;font-size:15px;text-align:center;padding:14px 44px 14px 14px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)';
const x = field('span', { textContent: '\u2715' });
x.style.cssText = 'position:absolute;right:0;top:0;bottom:0;width:44px;display:flex;align-items:center;justify-content:center';
x.onclick = (ev) => { ev.stopPropagation(); sb.rpc('mark_alerts_seen').then(() => {}); b.remove(); };
b.onclick = () => { sb.rpc('mark_alerts_seen').then(() => {}); b.remove(); openSettings(); _pBack = settingsAccount; settingsDevices(); };
b.appendChild(x);
document.body.appendChild(b);
} catch (e) {}
}
function deviceId() {
try { const a = window.AndroidApp && window.AndroidApp.deviceId ? String(window.AndroidApp.deviceId()) : ''; if (a.length >= 16) return a; } catch (e) {}
try {
let v = localStorage.getItem('hallo-device-id');
if (!v) { v = (crypto.randomUUID ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2)); localStorage.setItem('hallo-device-id', v); }
return v;
} catch (e) { return 'unknown'; }
}
function tzText(tz) { const names = { "Asia/Kolkata": "Chennai, Kolkata, Mumbai, New Delhi", "Asia/Calcutta": "Chennai, Kolkata, Mumbai, New Delhi" }; let off = ""; try { const p = new Intl.DateTimeFormat("en-US", { timeZone: tz, timeZoneName: "shortOffset" }).formatToParts(new Date()).find((x) => x.type === "timeZoneName"); const m = /GMT([+-])(\d{1,2})(?::(\d{2}))?/.exec(p ? p.value : ""); if (m) off = " (UTC" + m[1] + m[2].padStart(2, "0") + ":" + (m[3] || "00") + ")"; } catch (e) {} return (names[tz] || tz) + off; }
async function geoInfo() {
  try {
    const c = sessionStorage.getItem("hc-geo");
    if (c) return JSON.parse(c);
    const j = await (await fetch("https://ipapi.co/json/", { cache: "no-store" })).json();
    const o = j.org || "";
    const isp = /jio/i.test(o) ? "Jio" : /airtel/i.test(o) ? "Airtel" : /vodafone|idea|\bvi\b/i.test(o) ? "Vi" : o.split(" ").slice(0, 2).join(" ");
    const g = { isp };
    sessionStorage.setItem("hc-geo", JSON.stringify(g));
    return g;
  } catch (e) { return { isp: "" }; }
}
// Tells the server which device this session belongs to; also tells us if this device is blocked.
async function registerDevice() { let sk = 'dev'; try { const tk = (await sb.auth.getSession()).data.session.access_token; sk = 'dev:' + JSON.parse(atob(tk.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).session_id; } catch (e) {} if (!stale(sk, 300000)) return;
try {
const lb = devLabel(navigator.userAgent);
  try { const hv = await navigator.userAgentData.getHighEntropyValues(["fullVersionList", "bitness"]); const b = hv.fullVersionList.find((x) => x.brand === "Google Chrome"); if (b) lb.name = lb.name.replace(/Chrome \d+/, "Chrome " + b.version + (hv.bitness ? " (" + hv.bitness + "-bit)" : "")); } catch (e) {}
try { const ss = (await sb.auth.getSession()).data.session; const sid = ss && JSON.parse(atob(ss.access_token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'))).session_id; if (sid && localStorage.getItem('hallo-web-sid') === sid) lb.name = 'Hallo Web - ' + lb.name;
else if (sid && !window.AndroidApp) lb.name = 'Web - ' + lb.name; } catch (e) {}
  { const gi = await geoInfo(); const tz = Intl.DateTimeFormat().resolvedOptions().timeZone; const ex = [gi.isp, tz].filter(Boolean).join(" | "); if (ex) lb.name += " | " + ex; }
const { data, error } = await sb.rpc('touch_device', { p_device: deviceId(), p_label: lb.name, p_platform: lb.platform, p_ua: navigator.userAgent });
watchApprovals();
if (!error && data && data.must_change && !data.blocked) {
setTimeout(() => { try { settingsMain(); _pBack = settingsMain; editPassword(); showPop('Your account was secured after a suspicious login alert. Please set a new password now.', true); } catch (e) {} }, 400);
}
if (!error && data && data.blocked) {
const wasWeb = !!localStorage.getItem('hallo-web-sid'); try { await logoutCleanup(); } catch (e) {}
try { await sb.auth.signOut(); } catch (e) {}
try { await clearLocal(); } catch (e) {}
if (data.reason !== 'loggedout') alert(data.reason === 'limit' ? 'Max 3 devices are already logged in to this account. Log out from an old device, then try again.' : 'Login is blocked on this device for 24 hours because it was logged out from another device.');
if (wasWeb) location.replace('/p/hallo-web-login.html'); else location.reload();
}
} catch (e) {}
}
async function logoutThisDevice() {
if (!(await askConfirm('Warning 1 of 3: This is THIS device, the one you are using right now. Do you want to log out here?', 'Continue', true))) return;
if (!(await askConfirm('Warning 2 of 3: You will be logged out of Hallo on this device and the chats saved on it will be cleared.', 'Continue', true))) return;
if (!(await askConfirm('Final warning 3 of 3: Log out of this device now? You can log in again any time.', 'Log out', true))) return;
await logoutCleanup(); await sb.auth.signOut(); await clearLocal(); location.reload();
}
async function settingsDevices() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Logged in devices', settingsAccount));
const body = sBody();
sPanel.appendChild(body);
body.appendChild(pnote('Loading devices...'));
const { data, error } = await sb.rpc('my_sessions');
body.innerHTML = '';
if (error || !Array.isArray(data)) { body.appendChild(pnote('Device list is not available right now.')); return; }
const cur = data.find((d) => d.is_current);
const isPrimary = !!(cur && cur.is_primary);
const infoLines = hcInfoLines; const lbOf = (d) => d.label || devLabel(d.user_agent).name;
const ipOf = (d) => (d.ip ? ' - ' + String(d.ip).replace(/\/\d+$/, '') : '');
const seen = {}, dupIds = {};
const curDev = cur && cur.device_id;
for (const d of data) { if (d.is_current || (curDev && d.device_id === curDev)) continue; const k = d.device_id || d.id; (dupIds[k] = dupIds[k] || []).push(d.id); if (!seen[k] || new Date(d.last_seen) > new Date(seen[k].last_seen)) seen[k] = d; }
const others = Object.values(seen).sort((a, b) => new Date(b.last_seen) - new Date(a.last_seen));
const dsec = (t, ic, col, n) => { const h = field('div', { className: 'hc-dsec' }); h.style.setProperty('--c', col); h.append(field('span', { textContent: ic }), field('b', { textContent: t })); if (typeof n === 'number') h.appendChild(field('em', { textContent: String(n) })); body.appendChild(h); };
const isWeb = (d) => /^(Hallo Web|Web - )/.test(lbOf(d));
const all = (cur ? [cur] : []).concat(others);
const renderList = (title, ic, col, list, emptyMsg) => {
dsec(title, ic, col, list.length);
if (!list.length) { body.appendChild(pnote(emptyMsg)); return; }
list.forEach((d) => {
const row = field('div', { className: 'hc-devcur' });
const rt = field('div', { className: 'hc-devtx' });
rt.append(...(d.is_current ? [field('span', { className: 'hc-pill' + (d.is_primary ? ' hc-pg' : isWeb(d) ? '' : ' hc-py'), textContent: 'This device' })] : []), ...infoLines(d));
row.append(field('span', { className: 'hc-devok', textContent: String.fromCharCode(10003) }), rt);
if (d.is_primary) { row.style.background = '#d1fae5'; row.style.borderColor = '#34d399'; } else if (isWeb(d)) { row.style.background = '#dbeafe'; row.style.borderColor = '#60a5fa'; } else { row.style.background = '#fef08a'; row.style.borderColor = '#ca8a04'; }
if (d.is_current) {
const cb = field('button', { type: 'button', className: 'hc-devbtn', textContent: 'Log out' });
cb.onclick = logoutThisDevice;
row.appendChild(cb);
} else if (isPrimary && !d.is_primary) {
const kb = field('button', { type: 'button', className: 'hc-devbtn', textContent: 'Log out' });
kb.onclick = async () => {
if (!(await askConfirm('Log out this device?', 'Log out', true))) return;
for (const id of (dupIds[d.device_id || d.id] || [d.id])) await sb.rpc('logout_other_device', { p_id: id });
settingsDevices();
};
row.appendChild(kb);
}
body.appendChild(row);
if (d.is_current && !d.is_primary && !isWeb(d)) {
const CUT = 24 * 3600 * 1000;
const leftMs = () => new Date(cur.created_at).getTime() + CUT - Date.now();
const fmt = (ms) => Math.floor(ms / 3600000) + ' hours ' + Math.floor((ms % 3600000) / 60000) + ' minutes';
const pr = field('div', {});
const pm = field('small', { textContent: '' }); pm.style.display = 'block';
const tick = () => { if (!pm.isConnected) { clearInterval(iv); return; } const r = leftMs(); pm.textContent = r > 0 ? 'Available in ' + fmt(r) : 'Available now'; };
const iv = setInterval(tick, 60000);
const pb = field('button', { type: 'button', className: 'hc-devbtn', textContent: 'Assign this device as primary' });
pb.onclick = () => { const r = leftMs(); pm.textContent = r > 0 ? 'This option is not available yet. It will be available 24 hours after login, ' + fmt(r) + ' left.' : 'This option is available now. The OTP step is not set up yet.'; };
tick();
pr.append(pb, pm);
body.appendChild(pr);
}
});
};
const cP = all.filter((d) => !isWeb(d) && d.is_primary).length, cS = all.filter((d) => !isWeb(d) && !d.is_primary).length, cW = all.filter(isWeb).length;
const sum = field('div', { className: 'hc-dsum' });
const sl = field('div', { className: 'hc-dsl' });
sl.append(field('strong', { textContent: 'Total logged in devices' }), field('small', { textContent: 'This account is logged in on ' + all.length + (all.length === 1 ? ' device' : ' devices') }));
const sc = field('div', { className: 'hc-dsc' });
sc.append(field('span', { textContent: '\ud83d\udc51 Primary: ' + cP }), field('span', { textContent: '\ud83d\udcf1 Secondary: ' + cS }), field('span', { textContent: '\ud83c\udf10 Hallo Web: ' + cW }));
sum.append(field('b', { textContent: String(all.length) }), sl, sc);
body.appendChild(sum);
renderList('Primary device', '\ud83d\udc51', '#22c55e', all.filter((d) => !isWeb(d) && d.is_primary), 'No primary device logged in.');
renderList('Secondary devices', '\ud83d\udcf1', '#ca8a04', all.filter((d) => !isWeb(d) && !d.is_primary), 'No secondary device logged in.');
renderList('Hallo Web devices', '\ud83c\udf10', '#3b82f6', all.filter(isWeb), 'No Hallo Web device logged in.');
if (isPrimary && others.length) {
const ab = field('button', { type: 'button', className: 'hc-devbtn', textContent: 'Log out all other devices' });
ab.onclick = async () => {
if (!(await askConfirm('Log out all other devices? Only this primary device will stay logged in.', 'Log out all', true))) return;
await sb.rpc('logout_other_sessions');
settingsDevices();
};
ab.style.cssText = 'display:block;width:auto;margin:12px auto 0;padding:10px 18px;border:none;border-radius:999px;background:#dc2626;color:#fff;font-size:14px;font-weight:500;box-shadow:0 3px 0 #991b1b;cursor:pointer;';
body.appendChild(ab);
}
}
function settingsAccount() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Security', settingsMain));
const body = sBody();
const go = (f) => () => { _pBack = settingsAccount; f(); };
const info = (title, msg) => () => { sPanel.innerHTML = ''; sPanel.appendChild(sHead(title, settingsAccount)); const b = sBody(); b.appendChild(pnote(msg)); sPanel.appendChild(b); };
body.append(ssec('Login'),
srow('\ud83d\udd11', 'Password', 'Change with an email code', go(editPassword)),
srow('\u2709\ufe0f', 'Email address', 'Change your email', go(editEmail)),
srow('\ud83d\udee1\ufe0f', 'Two-step verification', 'Extra protection for your account', settingsTwoStep),
srow('\ud83d\udd14', 'Security notifications', 'Logins and account changes', settingsSecAlerts),
ssec('Devices'),
srow('\ud83d\udcf1', 'Logged in devices', 'See where you are logged in', () => { _pBack = settingsAccount; settingsDevices(); }),
ssec('Account'),
srow('\ud83d\udcde', 'Change phone number', 'Not needed in Hallo', info('Change phone number', 'Hallo does not use phone numbers. You sign in with your username, so there is nothing to change here.')),
srow('\ud83d\udeaa', 'Log out', 'Sign out of Hallo on this device', async () => {
if (!(await askConfirm('Log out of Hallo on this device?', 'Log out', true))) return;
await logoutCleanup(); await sb.auth.signOut(); await clearLocal(); location.reload();
}, true));
sPanel.appendChild(body);
}
async function settingsStorage() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Storage and data', settingsMain));
const body = sBody();
const media = srow('\ud83d\udcc1', 'Saved media', 'Calculating...', null);
const msgs = srow('\ud83d\udcac', 'Messages on this device', 'Calculating...', null);
body.append(ssec('On this device'), media, msgs, srow('\ud83d\uddc4\ufe0f', 'Database', nativeOK ? 'SQLite (on this phone)' : 'IndexedDB (browser storage)', null));
body.append(field('div', { textContent: 'Chat history' }));
sPanel.appendChild(body);
try {
const bl = await getAll('blobs'); let sz = 0; for (const x of bl) sz += (x && x.size) || 0;
media.querySelector('small').textContent = bl.length + ' files \u00b7 ' + (sz / 1048576).toFixed(1) + ' MB';
} catch (e) { media.querySelector('small').textContent = 'Not available'; }
try {
const ms = await getAll('messages');
msgs.querySelector('small').textContent = ms.length + ' messages';
} catch (e) { msgs.querySelector('small').textContent = 'Not available'; }
}
function settingsHelp() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Help and feedback', settingsMain));
const body = sBody();
body.append(
srow('\ud83d\udc1b', 'Send feedback', 'Report a problem or share an idea', settingsFeedback),
srow('\u2139\ufe0f', 'App info', 'About Hallo and the Dream Team', showAbout));
sPanel.appendChild(body);
}
const pfield = (label, input, count) => {
const w = field('div', { className: 'hc-pf' });
w.append(field('label', { textContent: label }), input);
if (count) { const c = field('div', { className: 'hc-pfc', textContent: (input.value || '').length + '/' + input.maxLength }); input.addEventListener('input', () => { c.textContent = input.value.length + '/' + input.maxLength; }); w.appendChild(c); }
return w;
};
const pnote = (t) => field('div', { className: 'hc-pnote', textContent: t });
let _pBack = null;
function pageOf(title) { sPanel.innerHTML = ''; sPanel.appendChild(sHead(title, _pBack)); const bd = sBody(); sPanel.appendChild(bd); return bd; }
function editName() {
const bd = pageOf('Name');
const ni = field('input', { value: meProfile.display_name || '', maxLength: 30, autocomplete: 'off' });
bd.append(pfield('Your name', ni, true), pnote('People will see this name when you chat with them.'), btn('Save', async () => {
const name = ni.value.trim();
if (!name) { showPop('Name cannot be empty.', false); return; }
const { error } = await sb.rpc('update_profile', { p_display: name, p_about: null, p_avatar: null, p_show_seen: null, p_receipts: null });
if (error) { showPop('Name not saved: ' + error.message, false); return; }
meProfile.display_name = name;
_pBack();
showPop('Name saved.', true);
}, 'hc-pbtn hc-psave'));
}
const meLinks = () => { try { const l = (me && me.user_metadata && me.user_metadata.links) || []; return Array.isArray(l) ? l : []; } catch (e) { return []; } };
function editLinks() {
const bd = pageOf('Links');
let links = meLinks().slice();
const save = async (arr) => {
const { data, error } = await sb.auth.updateUser({ data: { links: arr } });
if (error) { showPop('Link not saved: ' + error.message, false); return false; }
if (data && data.user) me = data.user;
return true;
};
const li = field('input', { maxLength: 40, placeholder: 'Label (e.g. Instagram)', autocomplete: 'off' });
const ui = field('input', { maxLength: 300, placeholder: 'https://...', autocomplete: 'off', type: 'url' });
const list = field('div', {});
const draw = () => {
list.innerHTML = '';
for (let i = 0; i < links.length; i++) {
const r = field('div', { className: 'hc-tg' });
const t = field('span', { textContent: links[i].label + ' \u00b7 ' + links[i].url });
t.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
r.append(t, btn('Remove', async () => { const n = links.filter((_, k) => k !== i); if (await save(n)) { links = n; draw(); } }));
list.appendChild(r);
}
};
draw();
bd.append(list, pfield('Label', li, true), pfield('Link', ui, false), btn('Add link', async () => {
const label = li.value.trim(); let url = ui.value.trim();
if (!label || !url) { showPop('Enter both a label and a link.', false); return; }
if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
try { new URL(url); } catch (e) { showPop('This link is not valid.', false); return; }
if (links.length >= 5) { showPop('You can add up to 5 links.', false); return; }
const n = links.concat([{ label, url }]);
if (await save(n)) { links = n; li.value = ''; ui.value = ''; draw(); toast('Link added'); }
}, 'hc-pbtn hc-psave'));
}
function editAbout() {
const bd = pageOf('About');
const ai = field('input', { value: meProfile.about || '', maxLength: 120, placeholder: "Share what you're up to...", autocomplete: 'off' });
const sg = field('div', { className: 'hc-psug' });
sg.appendChild(field('div', { className: 'hc-ssec', textContent: 'Suggestions' }));
for (const [e, t] of [['\ud83c\udf19', 'Away, leave a message'], ['\ud83d\ude34', 'Sleeping'], ['\ud83d\udcbc', 'At work'], ['\u2708\ufe0f', 'Travelling'], ['\ud83d\udcaa', 'At the gym']]) {
const r = field('div', { className: 'hc-psugr', textContent: e + '  ' + t });
r.onclick = () => { ai.value = t; ai.dispatchEvent(new Event('input')); };
sg.appendChild(r);
}
bd.append(pfield('About', ai, true), btn('Save', async () => {
const { error } = await sb.rpc('update_profile', { p_display: null, p_about: ai.value.trim(), p_avatar: null, p_show_seen: null, p_receipts: null });
if (error) { showPop('About not saved: ' + error.message, false); return; }
meProfile.about = ai.value.trim();
_pBack();
showPop('About saved.', true);
}, 'hc-pbtn hc-psave'), sg);
}
function editMood() {
const bd = pageOf('Mood');
const cur = moodOf(meProfile);
let mins = 60;
const mi = field('input', { value: cur, maxLength: 45, placeholder: 'What is your mood?', autocomplete: 'off' });
const chips = field('div', { style: 'display:flex;flex-wrap:wrap;gap:8px;margin:6px 0 14px' });
const draw = () => { chips.innerHTML = ''; for (const [m, t] of [[30, '30 min'], [60, '1 hour'], [180, '3 hours'], [360, '6 hours'], [540, '9 hours']]) { const c = field('button', { type: 'button', textContent: t, style: 'border:0;border-radius:999px;padding:9px 14px;font-size:14px;font-weight:600;cursor:pointer;background:' + (m === mins ? 'var(--hc-ac,#1ca7e8);color:#fff' : '#eef3fa;color:#334') }); c.onclick = () => { mins = m; draw(); }; chips.appendChild(c); } };
draw();
const sg = field('div', { className: 'hc-psug' });
sg.appendChild(field('div', { className: 'hc-ssec', textContent: 'Suggestions' }));
for (const [e, t] of [['\ud83d\ude0a', 'Feeling happy'], ['\ud83d\udcbb', 'Busy coding'], ['\ud83d\ude34', 'Sleepy'], ['\ud83c\udfa7', 'Listening to music'], ['\ud83c\udf54', 'Eating'], ['\ud83d\udcda', 'Studying'], ['\ud83d\ude97', 'On the way'], ['\ud83c\udfae', 'Gaming']]) {
const r = field('div', { className: 'hc-psugr', textContent: e + '  ' + t });
r.onclick = () => { mi.value = (e + ' ' + t).slice(0, 45); mi.dispatchEvent(new Event('input')); };
sg.appendChild(r);
}
const save = async (txt, m) => {
const { error } = await sb.rpc('set_mood', { p_mood: txt, p_minutes: m });
if (error) { showPop('Mood not saved: ' + error.message, false); return; }
meProfile.mood = txt || null; meProfile.mood_until = txt ? new Date(Date.now() + m * 60000).toISOString() : null;
try { drawMyMood(); } catch (e) {}
_pBack();
showPop(txt ? 'Mood set.' : 'Mood cleared.', true);
};
const tpl = field('div', { style: 'margin:4px 0 12px' });
const grid = field('div', { style: 'display:flex;flex-wrap:wrap;gap:8px' });
for (const [e, t, code] of MOODS) {
const c = field('button', { type: 'button', style: 'border:0;border-radius:20px;background:#fff;box-shadow:0 2px 8px rgba(120,134,175,.22);padding:8px 10px 5px;min-width:60px;flex:0 0 auto;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:3px;font-family:inherit' });
c.innerHTML = stImg(e, code, 12) + '<div style="font-size:10px;font-weight:700;color:#334;white-space:nowrap">' + t + '</div>';
c.onclick = () => {
mi.value = (e + ' ' + t).slice(0, 45); mi.dispatchEvent(new Event('input'));
let sp = mi.parentElement; while (sp && sp.scrollHeight <= sp.clientHeight + 1) sp = sp.parentElement;
if (sp) sp.scrollTo({ top: 0, behavior: 'smooth' }); else mi.scrollIntoView({ behavior: 'smooth', block: 'center' });
const hb = mi.parentElement || mi;
const on = { boxShadow: '0 0 0 4px #1ca7e8, 0 0 26px rgba(28,167,232,.85)', backgroundColor: '#d6f0ff', transform: 'scale(1.04)' }, off = { boxShadow: '0 0 0 0 rgba(28,167,232,0)', backgroundColor: 'rgba(214,240,255,0)', transform: 'scale(1)' };
hb.animate([off, on, off, on, off, on, off], { duration: 3000, easing: 'ease-in-out' });
pv.animate([off, on, off, on, off, on, off], { duration: 3000, easing: 'ease-in-out' });
};
grid.appendChild(c);
}
tpl.append(grid, field('div', { style: 'font-size:11px;color:#8a95a8;margin-top:6px', textContent: 'Animated emoji: Google Noto Emoji (CC BY 4.0)' }));
const pn = meProfile.display_name || meProfile.username || '?';
const pv = field('div', { style: 'background:#fff;border-radius:20px;padding:12px 14px;margin:4px 0 12px;box-shadow:0 2px 8px rgba(120,134,175,.18)' });
const pvRow = field('div', { style: 'display:flex;align-items:center;gap:10px' });
const pvAv = field('div', { textContent: pn[0].toUpperCase(), style: 'flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#d6ecfb;color:#1ca7e8;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px' });
const pvMid = field('div', { style: 'min-width:0;flex:1' });
const pvName = field('div', { className: 'hc-nrow' });
const pvPill = field('span', { className: 'hc-mood' });
pvName.append(field('div', { className: 'hc-cname', textContent: pn }), pvPill);
pvMid.append(pvName);
pvRow.append(pvAv, pvMid);
const pvNote = field('div', { style: 'font-size:12px;color:#7a869a;margin-top:8px', textContent: 'Preview: how your friends see it in their chat list' });
const dm = field('div', { style: 'display:flex;align-items:center;gap:10px;margin-top:10px;padding-top:10px;border-top:1px solid #e3e8f0' });
const dmMid = field('div', { style: 'min-width:0;flex:1' });
dmMid.append(field('div', { className: 'hc-cname', textContent: 'Aarav' }), field('div', { className: 'hc-cprev', textContent: 'Hey, what is up?' }));
dm.append(field('div', { textContent: 'A', style: 'flex:0 0 44px;width:44px;height:44px;border-radius:50%;background:#d6ecfb;color:#1ca7e8;display:flex;align-items:center;justify-content:center;font-weight:700;font-size:18px' }), dmMid);
pv.append(pvRow, pvNote);
const cr = field('div', { style: 'display:flex;align-items:center;gap:10px;background:#fff;border-radius:20px;padding:12px 14px;margin:0 0 12px;box-shadow:0 2px 8px rgba(120,134,175,.18)' });
const crT = field('div', { style: 'min-width:0;flex:1;font-size:13px;color:#4a566b;line-height:1.5' });
crT.innerHTML = '<b>Current mood</b><br>' + (cur ? '<span style="font-weight:600;overflow-wrap:anywhere">' + esc(cur) + '</span><br><span class="hc-cd" style="font-size:12px;font-weight:600;color:#d93025;font-variant-numeric:tabular-nums"></span>' : '<span style="color:#7a869a">Not set</span>');
cr.append(crT);
const cdEl = crT.querySelector('.hc-cd');
if (cdEl) {
const tick = () => {
const sec = Math.max(0, Math.floor((new Date(meProfile.mood_until).getTime() - Date.now()) / 1000));
const h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), x = sec % 60, z = (n) => (n < 10 ? '0' : '') + n;
cdEl.textContent = 'Auto Deleting after : ' + (h ? h + ':' + z(m) : m) + ':' + z(x) + ' left';
};
const cdT = setInterval(() => { if (!cdEl.isConnected) { clearInterval(cdT); return; } tick(); }, 1000); tick();
}
if (cur) cr.append(field('button', { type: 'button', textContent: 'Delete', style: 'border:0;border-radius:999px;background:#fdecec;color:#d93025;font-weight:700;font-size:13px;padding:8px 16px;cursor:pointer', onclick: () => save('', 0) }));
const pvDraw = () => { const t = mi.value.trim(); pvPill.innerHTML = t ? moodHtml(t) : 'Your mood'; pvPill.style.opacity = t ? '1' : '.45'; };
mi.addEventListener('input', pvDraw); pvDraw();
const how = field('div', { style: 'font-size:13px;line-height:1.6;color:#4a566b;margin:0 4px 14px' });
how.innerHTML = '<b>How it works</b><br>1. Your mood shows next to your name in your friends\' chat list.<br>2. It disappears by itself when the timer ends.<br>3. Up to 45 characters. Change or clear it anytime.';
bd.append(pfield('Mood', mi, true), field('div', { className: 'hc-pnote', textContent: 'You can type your mood here', style: 'margin:-34px 20px 0;font-size:11px;line-height:1.3;position:relative;pointer-events:none' }), pv, cr, tpl, how, field('div', { className: 'hc-ssec', textContent: 'Show for' }), chips, btn('Set Mood', () => { const t = mi.value.trim(); if (!t) { showPop('Type your mood first.', false); return; } save(t, mins); }, 'hc-pbtn hc-psave'));
[...bd.children].forEach((el, i) => { if (i < 2) return; el.style.marginTop = '0'; el.style.marginBottom = '0'; });
{ const ss = [...bd.children].find((el) => el.className === 'hc-ssec'); if (ss) ss.style.marginBottom = '-4px'; }
}
async function guardPrimary() {
try { const { data } = await sb.rpc('my_is_primary'); if (data) return true; } catch (e) {}
showPop('This option is only available on the primary device', false);
return false;
}
async function editUsername() {
if (!(await guardPrimary())) return;
const bd = pageOf('Username');
const unIn = field('input', { value: meProfile.username || '', maxLength: 40, autocomplete: 'off', autocapitalize: 'off', spellcheck: false });
bd.append(pfield('Username', unIn, true), pnote('Use a-z, 0-9 and _. You can change your username once every 7 days. A notice will show in your chats.'), btn('Save', async () => {
const nu = unIn.value.trim().toLowerCase();
if (!nu) { showPop('Enter a new username.', false); return; }
const { error } = await sb.rpc('change_username', { p_username: nu });
if (error) { showPop(error.message.includes('taken') ? 'This username is already taken.' : error.message.includes('7 days') ? 'You can change your username only once every 7 days.' : 'Username not changed: ' + error.message, false); return; }
meProfile.username = nu;
_pBack();
showPop('Username changed to @' + nu + '. A notice was posted in chats.', true);
}, 'hc-pbtn hc-psave'));
}
async function verifyMyPassword() {
  return new Promise((resolve) => {
    const ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;background:rgba(15,23,42,.45);display:flex;align-items:center;justify-content:center;z-index:2147483000;padding:16px;box-sizing:border-box;";
    const box = document.createElement("div");
    box.style.cssText = "background:#ffffff;border-radius:16px;padding:20px;width:100%;max-width:380px;box-sizing:border-box;";
    const t = document.createElement("div");
    t.textContent = "Confirm your password";
    t.style.cssText = "font-size:17px;font-weight:600;color:#0f172a;margin-bottom:12px;";
    const inp = document.createElement("input");
    inp.type = "password"; inp.autocomplete = "current-password"; inp.placeholder = "Current password";
    inp.style.cssText = "width:100%;box-sizing:border-box;padding:12px 14px;border:1px solid #c7d2e0;border-radius:12px;font-size:15px;";
    const err = document.createElement("div");
    err.style.cssText = "color:#dc2626;font-size:13px;min-height:18px;margin-top:8px;";
    const row = document.createElement("div");
    row.style.cssText = "display:flex;gap:10px;margin-top:14px;";
    const mk = (label, primary) => { const b = document.createElement("button"); b.type = "button"; b.textContent = label; b.style.cssText = "flex:1;padding:12px;border-radius:999px;font-size:15px;font-weight:600;cursor:pointer;border:1px solid " + (primary ? "#2563eb" : "#c7d2e0") + ";background:" + (primary ? "#2563eb" : "#ffffff") + ";color:" + (primary ? "#ffffff" : "#0f172a") + ";"; return b; };
    const cancel = mk("Cancel", false), ok = mk("Continue", true);
    const done = (v) => { ov.remove(); resolve(v); };
    cancel.onclick = () => done(false);
    ok.onclick = async () => {
      ok.disabled = true;
      let good = false;
      try { const r = await sb.rpc("verify_my_password", { p: inp.value }); good = !r.error && r.data === true; } catch (e) { good = false; }
      ok.disabled = false;
      if (good) done(inp.value); else { err.textContent = "Wrong password or too many attempts. Try again later."; inp.value = ""; inp.focus(); }
    };
    inp.onkeydown = (e) => { if (e.key === "Enter") ok.click(); };
    row.append(cancel, ok); box.append(t, inp, err, row); ov.append(box); document.body.append(ov); inp.focus();
  });
}
async function checkCurPw(pwIn) {
  let good = false;
  try { const r = await sb.rpc("verify_my_password", { p: pwIn.value }); good = !r.error && r.data === true; } catch (x) { good = false; }
  if (!good) showPop("Wrong password or too many attempts. Try later.", false);
  return good;
}
async function editEmail() {
if (!(await guardPrimary())) return;
  const pwIn = document.createElement("input"); pwIn.type = "password"; pwIn.autocomplete = "current-password"; pwIn.placeholder = "Current password";
const bd = pageOf('Email');
const emIn = field('input', { type: 'email', autocomplete: 'off', maxLength: 100 });
sb.auth.getUser().then(({ data }) => { if (data && data.user && data.user.email) { const p = data.user.email.split('@'); emIn.placeholder = p[0].slice(0, 2) + '***@' + p[1]; } }).catch(() => {});
const note = pnote('We will email a code to the new address. Enter it here to confirm. Until then, the old email stays active. The mail may be in your spam folder.');
const codeIn = field('input', { maxLength: 8, inputMode: 'numeric', autocomplete: 'one-time-code' });
const codeWrap = field('div', { style: 'display:none' });
let newEmail = '', oldEmail = '';
codeWrap.append(pfield('Code from email', codeIn, false), btn('Confirm', async () => {
const tk = codeIn.value.trim();
if (!/^\d{6,8}$/.test(tk)) { showPop('Enter the code from your email (inbox ya spam folder).', false); return; }
let r = await sb.auth.verifyOtp({ email: newEmail, token: tk, type: 'email_change' });
if (r.error && oldEmail) r = await sb.auth.verifyOtp({ email: oldEmail, token: tk, type: 'email_change' });
if (r.error) { showPop('Code not accepted: ' + r.error.message, false); return; }
let cur = '';
try { cur = (await sb.auth.getUser()).data.user.email || ''; } catch (e) {}
if (cur && cur.toLowerCase() === newEmail.toLowerCase()) {
secLog('email');
showPop('Email changed successfully.\n\nOld email: ' + oldEmail + '\nNew email: ' + newEmail, true);
_pBack();
} else {
codeIn.value = '';
note.textContent = 'First code accepted. For your safety, one more code was sent to your old email ' + oldEmail + ' (and to ' + newEmail + ' if not used yet). Enter it here to finish. The mail may be in your spam folder.';
showPop('First code accepted. Enter the second code to finish.', true);
}
}, 'hc-pbtn hc-psave'));
bd.append(pfield('Current password', pwIn, false), pfield('Email address', emIn, false), note, btn('Send code', async () => {
      if (emIn.dataset.busy === "1") return;
      emIn.dataset.busy = "1";
      const sendEl = [...document.querySelectorAll("button")].find((x) => x.textContent.trim() === "Send code");
      const relBusy = () => { emIn.dataset.busy = ""; if (sendEl) { sendEl.disabled = false; sendEl.textContent = "Send code"; } };
      if (sendEl) { sendEl.disabled = true; sendEl.textContent = "Verifying password..."; }
      setTimeout(relBusy, 20000);
      if (!(await checkCurPw(pwIn))) { relBusy(); return; }
      if (sendEl) sendEl.textContent = "Sending code...";
const ne = emIn.value.trim();
if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ne)) { showPop('Enter a valid email.', false); return; }
let curEm = '';
try { curEm = (await sb.auth.getUser()).data.user.email || ''; } catch (e) {}
if (curEm && curEm.toLowerCase() === ne.toLowerCase()) { showPop('This is already your email address.', false); return; }
const { error } = await sb.auth.updateUser({ email: ne });
if (error) { showPop('Email not changed: ' + error.message, false); return; }
newEmail = ne;
try { oldEmail = (await sb.auth.getUser()).data.user.email || ''; } catch (e) {}
codeWrap.style.display = 'block';
note.textContent = 'Code sent to ' + ne + '. Enter it below. The mail may be in your spam folder.';
showPop('Code sent to the new email. Check your spam folder too.', true);
}, 'hc-pbtn hc-psave'), codeWrap);
}
async function editPassword() {
if (!(await guardPrimary())) return;
const bd = pageOf('Password');
const card = 'background:#ffffff;border:1px solid #dbe2ef;border-radius:16px;padding:20px;margin:12px 0;max-width:460px;box-sizing:border-box;';
const slim = (b) => { b.style.setProperty('width', 'auto', 'important'); b.style.setProperty('padding', '10px 18px', 'important'); return b; };
const eye = (inp) => { const b = field('button', { type: 'button', textContent: 'Show', style: 'background:none;border:none;color:var(--text-accent);font-size:13px;cursor:pointer;padding:0 0 12px;' }); b.onclick = () => { const h = inp.type === 'password'; inp.type = h ? 'text' : 'password'; b.textContent = h ? 'Hide' : 'Show'; }; return b; };
const maskEmail = (e) => { const i = e.indexOf('@'); return i > 1 ? e.slice(0, 2) + '***' + e.slice(i) : '***' + e.slice(i); };
const info = field('div', { textContent: 'We will send a 6-digit code to your email. Enter it with your new password to confirm the change. Check your spam folder too.', style: 'font-size:14px;color:var(--text-secondary);margin:8px 0 0;max-width:460px;line-height:1.6;' });
const step1 = field('div', { style: card });
const emailTxt = field('div', { textContent: 'Code will be sent to your account email.', style: 'font-size:14px;color:var(--text-secondary);margin-bottom:14px;' });
sb.auth.getUser().then(({ data }) => { const em = data && data.user && data.user.email; if (em) emailTxt.textContent = 'Code will be sent to ' + maskEmail(em); }).catch(() => {});
const step2 = field('div', { style: card + 'display:none;' });
let sendBtn;
sendBtn = slim(btn('Send verification code', async () => {
const { error } = await sb.auth.reauthenticate();
if (error) { showPop('Code not sent: ' + error.message, false); return; }
step2.style.display = 'block';
info.textContent = 'Code sent. Enter it below with your new password. Check your spam folder too.';
showPop('Verification code sent to your email.', true);
let left = 60;
sendBtn.disabled = true;
sendBtn.textContent = 'Resend in 60s';
const t = setInterval(() => { left--; if (left <= 0) { clearInterval(t); sendBtn.disabled = false; sendBtn.textContent = 'Resend code'; } else { sendBtn.textContent = 'Resend in ' + left + 's'; } }, 1000);
}, 'hc-pbtn hc-psave'));
step1.append(emailTxt, sendBtn);
const codeIn = field('input', { maxLength: 6, inputMode: 'numeric', autocomplete: 'one-time-code' });
const newPw = field('input', { type: 'password', maxLength: 30, autocomplete: 'new-password' });
const newPw2 = field('input', { type: 'password', maxLength: 30, autocomplete: 'new-password' });
const hint = field('div', { textContent: 'At least 6 characters.', style: 'font-size:12px;color:var(--text-muted);margin:-4px 0 14px;' });
const match = field('div', { textContent: '', style: 'font-size:12px;margin:-4px 0 14px;min-height:16px;' });
const prog = field('div', { textContent: '', style: 'font-size:13px;color:var(--text-secondary);margin-top:10px;min-height:18px;' });
newPw.addEventListener('input', () => { const ok = newPw.value.length >= 6; hint.textContent = ok ? 'Looks good.' : 'At least 6 characters.'; hint.style.color = !newPw.value ? 'var(--text-muted)' : ok ? 'var(--text-success)' : 'var(--text-danger)'; });
const chk = () => { if (!newPw2.value) { match.textContent = ''; return; } const ok = newPw.value === newPw2.value; match.textContent = ok ? 'Passwords match.' : 'Passwords do not match.'; match.style.color = ok ? 'var(--text-success)' : 'var(--text-danger)'; };
newPw.addEventListener('input', chk);
newPw2.addEventListener('input', chk);
const updateBtn = slim(btn('Update password', async () => {
const code = codeIn.value.trim(), p1 = newPw.value, p2 = newPw2.value;
if (!/^\d{6}$/.test(code)) { showPop('Enter the 6-digit code from your email (inbox ya spam folder).', false); return; }
if (p1.length < 6) { showPop('Password must be at least 6 characters.', false); return; }
if (p1 !== p2) { showPop('Passwords do not match.', false); return; }
updateBtn.disabled = true;
cancelBtn.disabled = true;
updateBtn.textContent = 'Updating...';
prog.style.color = 'var(--text-secondary)';
prog.textContent = 'Verifying code and saving your new password...';
const curPw_ = await verifyMyPassword(); if (!curPw_) return;
const { error } = await sb.auth.updateUser({ password: p1, nonce: code, current_password: curPw_ });
if (error) {
prog.textContent = 'Not changed: ' + error.message;
prog.style.color = 'var(--text-danger)';
updateBtn.disabled = false;
cancelBtn.disabled = false;
updateBtn.textContent = 'Update password';
return;
}
try { sb.rpc('clear_must_change').then(() => {}); } catch (e) {}
secLog('password');
prog.textContent = 'Done. Your password is changed.';
prog.style.color = 'var(--text-success)';
updateBtn.textContent = 'Updated';
showPop('Password changed successfully.', true);
setTimeout(() => _pBack(), 1200);
}, 'hc-pbtn hc-psave'));
const cancelBtn = slim((() => { const b = btn('Cancel', () => _pBack(), 'hc-pbtn'); b.style.cssText = 'width:auto!important;height:auto!important;min-width:0;padding:10px 18px!important;border-radius:999px!important;background:#ffffff!important;color:#1f2937!important;border:1px solid #c7d2e0!important;box-shadow:none!important;font-size:14px;cursor:pointer;'; return b; })());
cancelBtn.style.setProperty('background', '#dc2626', 'important');
cancelBtn.style.setProperty('color', '#ffffff', 'important');
cancelBtn.style.setProperty('border', 'none', 'important');
const row = field('div', { style: 'display:flex;gap:8px;justify-content:flex-end;margin-top:8px;' });
row.append(cancelBtn, updateBtn);
step2.append(pfield('6-digit code', codeIn, false), pfield('New password', newPw, false), eye(newPw), hint, pfield('Re-enter new password', newPw2, false), eye(newPw2), match, row, prog);
bd.append(info, step1, step2);
}
function settingsProfile() {
_pBack = settingsProfile;
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Profile', settingsMain));
const body = sBody();
const nm = meProfile.display_name || meProfile.username || '?';
const avw = field('div', { className: 'hc-pavw' });
const av = field('div', { className: 'hc-pav' });
if (meProfile.avatar_data) { const im = field('img', { src: meProfile.avatar_data }); av.appendChild(im); } else av.textContent = nm[0].toUpperCase();
const cam = field('button', { type: 'button', className: 'hc-pcam', innerHTML: '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.4"/></svg>' });
cam.setAttribute('aria-label', 'Change photo');
avw.append(av, cam);
const fileIn = field('input', { type: 'file', accept: 'image/*' });
fileIn.style.display = 'none';
fileIn.onchange = async () => {
const f = fileIn.files[0];
if (!f) return;
const url = await avatarDataUrl(f);
const { error } = await sb.rpc('update_profile', { p_display: null, p_about: null, p_avatar: url, p_show_seen: null, p_receipts: null });
if (error) { showPop('Photo not saved: ' + error.message, false); return; }
meProfile.avatar_data = url;
settingsProfile();
showPop('Profile photo saved.', true);
};
const removePhoto = async () => {
const { error } = await sb.rpc('update_profile', { p_display: null, p_about: null, p_avatar: '', p_show_seen: null, p_receipts: null });
if (error) { showPop('Photo remove failed: ' + error.message, false); return; }
meProfile.avatar_data = null;
settingsProfile();
showPop('Profile photo removed.', true);
};
cam.onclick = async () => {
if (!meProfile.avatar_data) { fileIn.click(); return; }
const v = await askChoice('Profile photo', [['Choose new photo', 'pick'], ['Remove photo', 'rm']], '');
if (v === 'pick') fileIn.click(); else if (v === 'rm') removePhoto();
};
body.append(avw, fileIn);
const about = meProfile.about || '';
const prow = (icon, title, sub, fn, hint) => { const r = srow(icon, title, sub, fn); if (hint) r.querySelector('small').classList.add('hc-phint'); return r; };
body.append(
prow('\ud83d\udc64', 'Name', nm, editName),
prow('\u2139\ufe0f', 'About', about || 'Set About', editAbout, !about),
prow('\ud83d\ude0a', 'Mood', moodOf(meProfile) ? moodOf(meProfile) + ' \u00b7 ' + moodLeft(meProfile.mood_until) : 'Set Mood', editMood, !moodOf(meProfile)),
prow('@', 'Username', meProfile.username || '', editUsername),
prow('\ud83d\udd17', 'Links', ((meLinks().length) ? meLinks().length + ' link' + (meLinks().length > 1 ? 's' : '') : 'Add a link'), editLinks));
sPanel.appendChild(body);
}
// ---------- Two-step verification (authenticator app, TOTP) ----------
function mfaOverlay(id, html) {
const o = document.createElement('div');
o.id = id;
o.style.cssText = 'position:fixed;inset:0;z-index:100050;background:#e9eefb;display:flex;flex-direction:column;align-items:center;padding:20px;font-family:Poppins,system-ui,sans-serif;overflow:auto';
o.innerHTML = '<div style="background:#fff;border-radius:26px;padding:24px 20px;width:100%;max-width:380px;margin:auto;box-sizing:border-box;box-shadow:8px 10px 24px rgba(120,134,175,.35),-5px -5px 12px rgba(255,255,255,.9);text-align:center;color:#1d2433">' + html + '</div>';
document.body.appendChild(o);
return o;
}
const mfaInputCss = 'width:100%;box-sizing:border-box;border:0;border-radius:999px;padding:13px 16px;font-size:20px;letter-spacing:6px;text-align:center;background:#f4f6fd;outline:0;box-shadow:inset 4px 4px 9px rgba(120,134,175,.3),inset -4px -4px 9px rgba(255,255,255,.9);margin:14px 0 10px;color:#1d2433';
const QA_DEFAULT = ["What is your mother's first name?", "What is your father's first name?", 'In which city or town were you born?', 'What is your date of birth? (DD-MM-YYYY)', 'What was the name of your first school?'];
const QA_EXTRA = ['What is the name of your childhood best friend?', 'What was the name of your first pet?', 'What is the name of the street you grew up on?', "What is your favourite teacher's name?", 'What are the last 4 digits of your first mobile number?', 'What is your favourite movie?'];
const normAns = (a) => String(a || '').toLowerCase().split('').filter((c) => { const k = c.charCodeAt(0); return (k >= 97 && k <= 122) || (k >= 48 && k <= 57) || k >= 2304; }).join('');
async function hashAns(uid, q, a) {
const d = new TextEncoder().encode(uid + '|' + q + '|' + normAns(a));
const h = await crypto.subtle.digest('SHA-256', d);
return [...new Uint8Array(h)].map((b) => b.toString(16).padStart(2, '0')).join('');
}
async function getTS() {
const { data } = await sb.auth.getUser();
const u = data && data.user;
return { u, ts: Object.assign({ qa: [] }, (u && u.user_metadata && u.user_metadata.twostep) || {}) };
}
async function saveTS(ts) { const { error } = await sb.auth.updateUser({ data: { twostep: ts } }); return error; }
async function totpFactor() {
try { const { data: f } = await sb.auth.mfa.listFactors(); return (f && f.totp && f.totp.find((x) => x.status === 'verified')) || null; } catch (e) { return null; }
}
function maskEmail(e) { const [a, b] = String(e || '').split('@'); return (a || '').slice(0, 2) + '***@' + (b || ''); }
function askSecondStep(ctx) {
return new Promise((res) => {
const methods = [];
if (ctx.fac) methods.push('totp');
methods.push('email');
if ((ctx.qa || []).length >= 3) methods.push('qa');
const names = { totp: 'Authenticator app', email: 'Email code', qa: 'Security questions' };
const o = mfaOverlay('hc-mfagate', '<div id="g-body"></div>');
const body = o.querySelector('#g-body');
const fails = () => { try { return JSON.parse(flag('hc-2fa-fail') || '{}'); } catch (e) { return {}; } };
const lockMsg = () => { const f = fails(); return f.until && f.until > Date.now() ? 'Too many wrong attempts. Try again in ' + Math.ceil((f.until - Date.now()) / 60000) + ' min.' : ''; };
const bad = () => { const f = fails(); const n = (f.n || 0) + 1; setFlag('hc-2fa-fail', JSON.stringify(n >= 5 ? { n: 0, until: Date.now() + 15 * 60000 } : { n })); };
const finish = () => { setFlag('hc-2fa-fail', null); o.remove(); res(true); };
const btnCss = 'display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:11px;border:0;border-radius:999px;background:#fff !important;color:#1d2433 !important;font-weight:600;font-size:14px;box-shadow:5px 5px 12px rgba(120,134,175,.32),-4px -4px 10px rgba(255,255,255,.9);cursor:pointer';
const inCss = mfaInputCss;
function show(m) {
const others = methods.filter((x) => x !== m).map((x) => '<button type="button" data-m="' + x + '" style="' + btnCss + '">Use ' + names[x] + ' instead</button>').join('');
let inner = '<div style="font-size:38px">🔐</div><div style="font-weight:700;font-size:19px;margin:8px 0 4px">Two-step verification</div>';
if (m === 'totp') inner += '<div style="font-size:14px;color:#58647a">Enter the 6-digit code from your authenticator app.</div><input id="g-c" inputmode="numeric" maxlength="6" autocomplete="one-time-code" placeholder="000000" style="' + inCss + '">';
else if (m === 'email') inner += '<div style="font-size:14px;color:#58647a">We will send a code to <b>' + esc(maskEmail(ctx.email)) + '</b></div><button type="button" id="g-send" class="hc-pbtn" style="width:100%;margin-top:12px">Send code</button><div id="g-codewrap" style="display:none"><input id="g-c" inputmode="numeric" maxlength="8" autocomplete="one-time-code" placeholder="Enter code" style="' + inCss + '"></div>';
else {
const pool = ctx.qa.map((x, i) => i);
for (let i = pool.length - 1; i > 0; i--) { const k = Math.floor(Math.random() * (i + 1)); [pool[i], pool[k]] = [pool[k], pool[i]]; }
show.picked = pool.slice(0, 3);
inner += '<div style="font-size:14px;color:#58647a;margin-bottom:6px">Answer these questions.</div>' + show.picked.map((idx, n) => '<div style="text-align:left;font-size:13px;font-weight:600;margin:10px 4px 6px">' + esc(ctx.qa[idx].q) + '</div><input class="g-a" data-i="' + idx + '" autocomplete="off" style="' + inCss.replace('letter-spacing:6px;', '').replace('font-size:20px', 'font-size:16px').replace('margin:14px 0 10px', 'margin:0') + '">').join('');
}
inner += '<div id="g-e" style="color:#e53935;font-size:13px;min-height:18px;margin-top:8px"></div>';
if (m !== 'email') inner += '<button type="button" id="g-ok" class="hc-pbtn" style="width:100%">Verify</button>';
else inner += '<button type="button" id="g-ok" class="hc-pbtn" style="width:100%;display:none">Verify</button>';
inner += others + '<button type="button" id="g-out" style="background:none !important;border:0;color:#58647a !important;margin-top:10px;padding:8px !important;box-shadow:none !important">Log out</button>';
body.innerHTML = inner;
const q = (i) => body.querySelector(i);
const err = (t) => { q('#g-e').textContent = t; };
body.querySelectorAll('.hc-fx[data-m]').forEach((b) => { b.onclick = () => show(b.dataset.m); });
q('#g-out').onclick = async () => { o.remove(); await logoutCleanup(); await sb.auth.signOut(); setFlag('hc-2fa-ok', null); show_login(); res(false); };
if (m === 'email') {
q('#g-send').onclick = async () => {
err('');
const { error } = await sb.auth.signInWithOtp({ email: ctx.email, options: { shouldCreateUser: false } });
if (error) { err('Code not sent: ' + error.message); return; }
q('#g-send').textContent = 'Resend code'; q('#g-codewrap').style.display = 'block'; q('#g-ok').style.display = 'block';
toast('Code sent to your email. Check your spam folder too.');
};
}
q('#g-ok').onclick = async () => {
const lk = lockMsg(); if (lk) { err(lk); return; }
err('');
if (m === 'totp') {
const code = q('#g-c').value.trim();
if (!/^\d{6}$/.test(code)) { err('Enter the 6-digit code'); return; }
const { data: ch, error: e1 } = await sb.auth.mfa.challenge({ factorId: ctx.fac.id });
if (e1) { err(e1.message); return; }
const { error: e2 } = await sb.auth.mfa.verify({ factorId: ctx.fac.id, challengeId: ch.id, code });
if (e2) { bad(); err('Wrong code. Try again.'); return; }
finish();
} else if (m === 'email') {
const code = q('#g-c').value.trim();
if (!/^\d{6,8}$/.test(code)) { err('Enter the code from your email (inbox ya spam folder)'); return; }
const { error } = await sb.auth.verifyOtp({ email: ctx.email, token: code, type: 'email' });
if (error) { bad(); err('Wrong or expired code.'); return; }
finish();
} else {
let okAll = true;
for (const inp of body.querySelectorAll('.g-a')) {
const it = ctx.qa[Number(inp.dataset.i)];
if (!normAns(inp.value) || (await hashAns(ctx.uid, it.q, inp.value)) !== it.h) okAll = false;
}
if (!okAll) { bad(); err('One or more answers are wrong.'); return; }
finish();
}
};
setTimeout(() => { const f = body.querySelector('#g-c,.g-a'); if (f && m !== 'email') f.focus(); }, 50);
}
show(methods[0]);
});
}
function show_login() { show('hc-login'); }
async function twoStepGate(session) {
try {
try { const u0 = session.user; if (u0 && flag('hc-2fa-ok') === u0.id + '|' + u0.last_sign_in_at) return true; } catch (e) {}
const { data: gu } = await sb.auth.getUser();
const u = (gu && gu.user) || session.user;
const mk = u.id + '|' + u.last_sign_in_at;
if (flag('hc-2fa-ok') === mk) return true;
const ts = (u.user_metadata && u.user_metadata.twostep) || {};
const fac = await totpFactor();
const on = ts.on === undefined ? !!fac : !!ts.on;
if (!on) { setFlag('hc-2fa-ok', u.id + '|' + u.last_sign_in_at); return true; }
const ok = await askSecondStep({ uid: u.id, email: u.email, fac, qa: ts.qa || [] });
if (!ok) return false;
const { data: s2 } = await sb.auth.getSession();
const u2 = s2 && s2.session && s2.session.user;
if (u2) setFlag('hc-2fa-ok', u2.id + '|' + u2.last_sign_in_at);
return true;
} catch (e) { return true; }
}
async function qaSetup(ts) {
const { u } = await getTS();
return new Promise((res) => {
const ex = QA_EXTRA.map((q) => '<option>' + esc(q) + '</option>').join('');
const ic = mfaInputCss.replace('letter-spacing:6px;', '').replace('font-size:20px', 'font-size:15px').replace('text-align:center', 'text-align:left').replace('margin:14px 0 10px', 'margin:0');
const o = mfaOverlay('hc-qaset', '<div style="font-weight:700;font-size:19px;margin-bottom:4px">Security questions</div><div style="font-size:13px;color:#58647a;margin-bottom:6px">Answer all questions. At login you will be asked 3 of them. Answers are not case-sensitive.</div>' +
QA_DEFAULT.map((q, i) => '<div style="text-align:left;font-size:13px;font-weight:600;margin:12px 4px 6px">' + (i + 1) + '. ' + esc(q) + '</div><input class="qa-i" data-q="' + esc(q) + '" autocomplete="off" style="' + ic + '">').join('') +
'<div style="text-align:left;font-size:13px;font-weight:600;margin:14px 4px 6px">6. Your choice of question</div><select id="qa-x" style="' + ic + '">' + ex + '</select><input id="qa-xa" autocomplete="off" placeholder="Answer" style="' + ic + ';margin-top:8px">' +
'<div id="qa-e" style="color:#e53935;font-size:13px;min-height:18px;margin-top:8px"></div><button type="button" id="qa-ok" class="hc-pbtn" style="width:100%">Save</button><button type="button" id="qa-x2" style="background:none !important;border:0;color:#58647a !important;margin-top:10px;padding:8px !important;box-shadow:none !important">Cancel</button>');
const q = (i) => o.querySelector(i);
q('#qa-x2').onclick = () => { o.remove(); res(false); };
q('#qa-ok').onclick = async () => {
const list = [...o.querySelectorAll('.qa-i')].map((i) => ({ q: i.dataset.q, a: i.value }));
const xa = q('#qa-xa').value;
if (xa.trim()) list.push({ q: q('#qa-x').value, a: xa });
if (list.slice(0, 5).some((x) => normAns(x.a).length < 2)) { q('#qa-e').textContent = 'Please answer all 5 questions (at least 2 characters).'; return; }
try {
const qa = [];
for (const x of list) qa.push({ q: x.q, h: await hashAns(u.id, x.q, x.a) });
const err = await saveTS(Object.assign({}, ts, { qa, on: true }));
if (err) { q('#qa-e').textContent = 'Not saved: ' + err.message; return; }
} catch (e) { q('#qa-e').textContent = 'Not supported on this device.'; return; }
o.remove(); showPop('Security questions saved.', true); res(true);
};
});
}
async function settingsTwoStep() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Two-step verification', settingsAccount));
const body = sBody(); sPanel.appendChild(body);
body.appendChild(field('div', { textContent: 'Loading...' }));
const { u, ts } = await getTS();
const fac = await totpFactor();
body.innerHTML = '';
const onNow = ts.on === undefined ? !!fac : !!ts.on;
const master = toggleRow('Ask for verification at login', onNow, async (v) => {
const err = await saveTS(Object.assign({}, ts, { on: v }));
if (err) { showPop('Not saved: ' + err.message, false); master.querySelector('input').checked = !v; return; }
ts.on = v; toast(v ? 'Two-step is on' : 'Two-step is off');
});
body.appendChild(master);
const opt = (icon, title, sub, label, fn) => {
const r = field('div', { className: 'hc-tg' });
const l = field('div', {});
l.append(field('div', { textContent: icon + '  ' + title, style: 'font-weight:600' }), field('small', { textContent: sub, style: 'display:block;opacity:.7;font-size:12px;margin-top:2px' }));
r.appendChild(l);
if (label) r.appendChild(btn(label, fn));
return r;
};
body.appendChild(opt('\ud83d\udd10', 'Authenticator app', fac ? 'On' : 'Not set up', fac ? 'Remove' : 'Set up', async () => {
if (fac) {
if (!(await askConfirm('Remove authenticator app?', 'Remove', true))) return;
const { error } = await sb.auth.mfa.unenroll({ factorId: fac.id });
if (error) { showPop('Could not remove: ' + error.message, false); return; }
settingsTwoStep(); return;
}
if (await mfaEnroll()) { await saveTS(Object.assign({}, ts, { on: true })); }
settingsTwoStep();
}));
body.appendChild(opt('\u2709\ufe0f', 'Email code', 'Always available as backup: ' + maskEmail(u && u.email), '', null));
body.appendChild(opt('\u2753', 'Security questions', (ts.qa || []).length ? (ts.qa.length + ' questions saved') : 'Not set up', (ts.qa || []).length ? 'Change' : 'Set up', async () => { if (await qaSetup(ts)) settingsTwoStep(); }));
body.appendChild(field('div', { textContent: 'At login you can pick any method you have set up. If your authenticator app is not working, use the email code or security questions.', style: 'font-size:13px;opacity:.7;font-weight:400' }));
}
async function mfaEnroll() {
try {
const { data: l } = await sb.auth.mfa.listFactors();
for (const f of ((l && l.all) || [])) if (f.status !== 'verified') await sb.auth.mfa.unenroll({ factorId: f.id });
} catch (e) {}
const { data, error } = await sb.auth.mfa.enroll({ factorType: 'totp', friendlyName: 'Hallo ' + Date.now() });
if (error) { showPop('Two-step could not start: ' + error.message, false); return false; }
return new Promise((res) => {
const o = mfaOverlay('hc-mfaset', '<div style="font-weight:700;font-size:19px;margin-bottom:6px">Set up two-step verification</div><div style="font-size:13px;color:#58647a;margin-bottom:10px">Scan this QR in Google Authenticator (or any authenticator app), then enter the 6-digit code.</div><img id="mf-qr" alt="QR" style="width:190px;height:190px;border-radius:14px;background:#fff"><div style="font-size:12px;color:#58647a;margin-top:8px;word-break:break-all">Or enter key: <b id="mf-key"></b></div><div id="mf-help" style="margin-top:10px"></div><input id="mf-c" inputmode="numeric" maxlength="6" placeholder="000000" style="' + mfaInputCss + '"><div id="mf-e" style="color:#e53935;font-size:13px;min-height:18px"></div><button type="button" id="mf-ok" class="hc-pbtn" style="width:100%">Turn on</button><button type="button" id="mf-x" style="background:none !important;border:0;color:#58647a !important;margin-top:10px;padding:8px !important;box-shadow:none !important">Cancel</button>');
const q = (i) => o.querySelector(i);
q('#mf-qr').src = data.totp.qr_code;
q('#mf-key').textContent = data.totp.secret;
{ const help = q('#mf-help'); const pill = 'display:block;width:100%;box-sizing:border-box;margin:8px 0 0;padding:11px;border:0;border-radius:999px;background:#fff !important;color:#1d2433 !important;font-weight:600;font-size:14px;text-decoration:none;box-shadow:5px 5px 12px rgba(120,134,175,.32),-4px -4px 10px rgba(255,255,255,.9);cursor:pointer';
const cp = document.createElement('button'); cp.type = 'button'; cp.style.cssText = pill; cp.textContent = 'Copy key';
cp.onclick = async () => { try { await navigator.clipboard.writeText(data.totp.secret); toast('Key copied'); } catch (e) { toast('Copy the key shown above'); } };
help.appendChild(cp);
if (!window.AndroidApp) { const a = document.createElement('a'); a.href = data.totp.uri; a.style.cssText = pill; a.textContent = 'Open in authenticator app (this device)'; help.appendChild(a); }
const tip = document.createElement('div'); tip.style.cssText = 'font-size:12px;color:#58647a;margin-top:10px;text-align:left'; tip.textContent = 'On this phone: open Google Authenticator > + > Enter a setup key > paste the key, then type the 6-digit code here.'; help.appendChild(tip); }
q('#mf-x').onclick = async () => { o.remove(); try { await sb.auth.mfa.unenroll({ factorId: data.id }); } catch (e) {} res(false); };
q('#mf-ok').onclick = async () => {
const code = q('#mf-c').value.trim();
if (!/^\d{6}$/.test(code)) { q('#mf-e').textContent = 'Enter the 6-digit code'; return; }
const { error: e2 } = await sb.auth.mfa.challengeAndVerify({ factorId: data.id, code });
if (e2) { q('#mf-e').textContent = 'Wrong code. Try again.'; return; }
o.remove(); showPop('Two-step verification is on.', true); res(true);
};
});
}
function settingsPrivacy() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Privacy', settingsMain));
const body = sBody();
exportToggleRows(settingsPrivacy).forEach((x) => body.appendChild(x));
body.appendChild(toggleRow('Show last seen', meProfile.show_last_seen, async (v) => {
const { error } = await sb.rpc('update_profile', { p_display: null, p_about: null, p_avatar: null, p_show_seen: v, p_receipts: null });
if (error) { toast('Not saved'); return; }
meProfile.show_last_seen = v;
}));
body.appendChild(toggleRow('Read receipts (blue tick)', meProfile.read_receipts !== false, async (v) => {
const { error } = await sb.rpc('update_profile', { p_display: null, p_about: null, p_avatar: null, p_show_seen: null, p_receipts: v });
if (error) { toast('Not saved'); return; }
meProfile.read_receipts = v;
}));
body.appendChild(toggleRow('Allow nudges (double tap)', flag('hc-nudge') !== '0', async (v) => {
setFlag('hc-nudge', v ? null : '0');
const { error } = await sb.from('profiles').update({ allow_nudge: v }).eq('id', me.id);
if (error) showPop('Saved on this phone only. Ask admin to add the allow_nudge column so senders can see it.', false);
}));
body.appendChild(field('div', { textContent: 'Blocked contacts', style: 'font-weight:600;margin-top:8px;color:#e53935 !important' }));
const blocked = Object.keys(localStorage).filter((k) => k.startsWith('hc-block:'));
if (!blocked.length) body.appendChild(field('div', { textContent: 'No blocked contacts' }));
for (const k of blocked) {
const row = field('div', { className: 'hc-tg' });
const nameEl = field('span', { textContent: 'User' });
row.append(nameEl, btn('Unblock', () => { localStorage.removeItem(k); settingsPrivacy(); }));
body.appendChild(row);
// Naam hamesha current profile se lo, taaki naam badalne par bhi sahi dikhe.
sb.from('profiles').select('display_name,username').eq('id', k.slice('hc-block:'.length)).maybeSingle()
.then(({ data }) => { if (data) nameEl.textContent = data.display_name || data.username; });
}
sPanel.appendChild(body);
}
function settingsChats() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Chats', settingsMain));
const body = sBody();
const s = getSet();
const tile = (txt, on, fn) => { const b = document.createElement('button'); b.className = 'hc-sbtn'; b.textContent = txt; b.style.cssText = 'flex:1 1 30%;margin:0;' + (on ? 'outline:2px solid #1ca7e8;outline-offset:2px;' : ''); b.onclick = fn; return b; };
const dmWrap = document.createElement('div'); dmWrap.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin:6px 4px 14px';
[['system', 'System default'], ['light', 'Light'], ['dark', 'Dark']].forEach(([val, txt]) => { const b = tile(txt, s.theme === val, () => { setSet('theme', val); [...dmWrap.children].forEach((c) => { c.style.outline = ''; }); b.style.outline = '2px solid #1ca7e8'; b.style.outlineOffset = '2px'; }); dmWrap.appendChild(b); });
const ICON_COLORS = ['#1ca7e8', '#0ea5b7', '#f97316', '#15803d', '#e11d48', '#7c3aed', '#10b981', '#eab308', '#1e293b', '#fb7185'];
const icWrap = document.createElement('div'); icWrap.style.cssText = 'display:flex;gap:12px;flex-wrap:wrap;margin:6px 4px 14px';
ICON_COLORS.forEach((col, i) => { const id = String(i + 1).padStart(2, '0'); const b = document.createElement('button'); b.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path d="M4 4h16a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H9l-5 4v-4H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z" fill="#fff"/></svg>'; b.setAttribute('aria-label', 'App icon ' + (i + 1)); b.style.cssText = 'width:48px;height:48px;border-radius:50%;border:' + (s.icon === id ? '3px solid #fff' : 'none') + ';background:linear-gradient(145deg,' + col + ',rgba(0,0,0,.25)),' + col + ';display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:inset 0 2px 2px rgba(255,255,255,.5),inset 0 -3px 5px rgba(0,0,0,.25),0 4px 0 rgba(0,0,0,.3),0 8px 14px rgba(0,0,0,.3)'; b.onclick = () => { setSet('icon', id); [...icWrap.children].forEach((x) => { x.style.border = 'none'; }); b.style.border = '3px solid #fff'; try { AndroidApp.setIcon(id); toast('Icon changed'); } catch (e) { toast('Icon can only be changed in the Android app'); } }; icWrap.appendChild(b); });

const font = field('select', { innerHTML: '<option value="s">Small</option><option value="m">Normal</option><option value="l">Big</option>', value: s.font });
font.onchange = () => setSet('font', font.value);
body.append(field('div', { textContent: 'Font size' }), font);
const sgOn = flag('hc-sugg') !== '0';
const sgRow = document.createElement('div'); sgRow.style.cssText = 'display:flex;gap:10px;flex-wrap:wrap;margin:6px 4px 14px';
sgRow.append(tile(sgOn ? 'On' : 'Off', sgOn, () => { setFlag('hc-sugg', sgOn ? '0' : '1'); settingsChats(); }), tile('Fire', false, () => {}), tile('Ribbon', false, () => {}));
const sgPv=(k)=>{const s=document.createElement('span');const f=k==='fire';s.textContent='welcome';s.style.cssText='display:inline-block;padding:8px 18px;border-radius:999px;font-size:14px;font-weight:700;color:#fff;background:'+(f?'linear-gradient(#ffb347,#ff5a1f)':'linear-gradient(#ff9ac1,#e0457b)')+';box-shadow:inset 0 2px 2px rgba(255,255,255,.55),inset 0 -4px 6px rgba(0,0,0,.28),0 4px 0 '+(f?'#8a2a00':'#9e2a58')+',0 9px 14px rgba(0,0,0,.35);text-shadow:0 1px 1px rgba(0,0,0,.35);animation:sgG 1.2s ease-in-out infinite;';s.className='sgG';if(!document.getElementById('sgCss')){const st=document.createElement('style');st.id='sgCss';st.textContent='@keyframes sgG{0%,100%{transform:translateY(0) scale(1);filter:brightness(1);box-shadow:none}50%{transform:translateY(-4px) scale(1.08);filter:brightness(1.25)}@media (prefers-reduced-motion:reduce){.sgG{animation:none!important}}';document.head.appendChild(st);}const fl=document.createElement('span');fl.textContent=String.fromCodePoint(f?0x1F525:0x1F380);fl.style.cssText='position:absolute;left:50%;top:-18px;font-size:20px;animation:sgFl .9s ease-in-out infinite;';s.style.position='relative';s.append(fl);if(!document.getElementById('sgFlCss')){const st2=document.createElement('style');st2.id='sgFlCss';st2.textContent='@keyframes sgFl{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) translateY(-3px) scale(1.15)}}';document.head.appendChild(st2);}return s;};const pvRow=document.createElement('div');pvRow.style.cssText='display:flex;gap:8px;margin-top:10px;';const pf=sgRow.children[1],pr=sgRow.children[2];pvRow.append(pf,pr);pf.replaceChildren(sgPv('fire'));pr.replaceChildren(sgPv('ribbon'));[pf,pr].forEach(t=>{t.style.background='none';t.style.boxShadow='none';t.style.border='0';});const sw=document.createElement('button');sw.type='button';sw.setAttribute('aria-label','Sticker suggestions');sw.setAttribute('aria-pressed',String(sgOn));sw.style.cssText='position:relative;width:64px;height:36px;border:0;border-radius:999px;cursor:pointer;padding:0;background:'+(sgOn?'linear-gradient(#5fd38a,#2fb36b)':'linear-gradient(#cfd6e4,#aab4c6)')+';box-shadow:inset 0 2px 4px rgba(0,0,0,.25),0 2px 0 rgba(0,0,0,.15);';const kn=document.createElement('span');kn.style.cssText='position:absolute;top:3px;left:'+(sgOn?'31px':'3px')+';width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 3px 6px rgba(0,0,0,.35);transition:left .2s;';sw.append(kn);sw.onclick=()=>{setFlag('hc-sugg',sgOn?'0':'1');const bx=document.getElementById('hc-sugg');if(bx)bx.remove();document.getElementById('hc').classList.toggle('sg-off',sgOn);settingsChats();};const lb=field('div',{textContent:'Sticker suggestions'});const hd=document.createElement('div');hd.style.cssText='display:flex;justify-content:space-between;align-items:center;';hd.append(lb,sw);body.append(hd,pvRow);setTimeout(()=>{if(!sgOn)return;const t0=[...document.querySelectorAll('#hc *')].find(d=>d.children.length===0&&d.textContent.trim()==='Chats');let el0=t0,bg0='';while(el0&&!bg0){const bb=getComputedStyle(el0).backgroundColor;if(bb&&bb!=='rgba(0, 0, 0, 0)')bg0=bb;el0=el0.parentElement;}if(bg0)sw.style.background=bg0;},0);const kaOn = flag('hc-keeparch') === '1';const kaRow = document.createElement('div');kaRow.style.cssText='display:flex;justify-content:space-between;align-items:center;margin-top:18px;';const kaLb = field('div', { textContent: 'Keep chats archived' });const kaSw = document.createElement('button');kaSw.type='button';kaSw.setAttribute('aria-label','Keep chats archived');kaSw.setAttribute('aria-pressed', String(kaOn));kaSw.style.cssText='position:relative;width:64px;height:36px;border:0;border-radius:999px;cursor:pointer;padding:0;background:'+(kaOn?'#2c6bed':'linear-gradient(#cfd6e4,#aab4c6)')+';box-shadow:inset 0 2px 4px rgba(0,0,0,.25),0 2px 0 rgba(0,0,0,.15);';const kaKn=document.createElement('span');kaKn.style.cssText='position:absolute;top:3px;left:'+(kaOn?'31px':'3px')+';width:30px;height:30px;border-radius:50%;background:#fff;box-shadow:0 3px 6px rgba(0,0,0,.35);transition:left .2s;';kaSw.append(kaKn);kaSw.onclick=()=>{setFlag('hc-keeparch', kaOn ? null : '1');settingsChats();};kaRow.append(kaLb, kaSw);body.append(kaRow);
body.append(btn('Clear all chats (keep in list)', () => delDlg('clear'), 'hc-sbtn danger'));
body.append(btn('Delete all chats (remove from list too)', () => delDlg('delete'), 'hc-sbtn danger'));
body.append(btn('Chat backup', () => backupChats()));

sPanel.appendChild(body);
}
function delDlg(mode) {
const old = document.getElementById('hc-deldlg'); if (old) old.remove();
const isDel = mode === 'delete'; let inc = false, pc = 0, pm = 0, gc = 0, gm = 0, ready = false;
const o = document.createElement('div'); o.id = 'hc-deldlg';
o.style.cssText = 'position:fixed;inset:0;z-index:100700;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;padding:16px';
const bx = document.createElement('div');
bx.style.cssText = 'background:#fff;color:#111;border-radius:18px;padding:20px;width:100%;max-width:380px;font-family:Poppins,system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)';
const ttl = document.createElement('div'); ttl.textContent = isDel ? 'Delete all chats' : 'Clear all chats'; ttl.style.cssText = 'font-size:18px;font-weight:700;margin-bottom:6px';
const sub = document.createElement('div'); sub.textContent = isDel ? 'Messages are removed and chats leave the list on this device.' : 'Messages are removed but chats stay in the list on this device.'; sub.style.cssText = 'font-size:13px;color:#58647a;margin-bottom:10px';
const row = (a) => { const r = document.createElement('div'); r.style.cssText = 'display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid #eef1f5;font-size:14px'; const x = document.createElement('span'); x.textContent = a; const y = document.createElement('b'); y.textContent = 'Counting...'; r.append(x, y); return { r, y }; };
const pr = row('Personal chats'), gr = row('Group chats');
const tg = document.createElement('div'); tg.style.cssText = 'display:flex;justify-content:space-between;align-items:center;margin:14px 0;font-size:14px;font-weight:600';
const tl = document.createElement('span'); tl.textContent = 'Include group chats';
const sw = document.createElement('button'); sw.type = 'button'; sw.setAttribute('role', 'switch');
sw.style.cssText = 'position:relative;width:52px;height:30px;border:0;border-radius:15px;cursor:pointer;transition:background .2s';
const kn = document.createElement('span'); kn.style.cssText = 'position:absolute;top:3px;width:24px;height:24px;border-radius:50%;background:#fff;box-shadow:0 2px 5px rgba(0,0,0,.3);transition:left .2s'; sw.appendChild(kn); tg.append(tl, sw);
const bt = document.createElement('div'); bt.style.cssText = 'display:flex;gap:10px;justify-content:flex-end';
const cn = document.createElement('button'); cn.type = 'button'; cn.textContent = 'Cancel'; cn.style.cssText = 'padding:10px 16px;border:0;border-radius:999px;background:#eee;color:#111;font-weight:600;cursor:pointer';
const ok = document.createElement('button'); ok.type = 'button'; ok.style.cssText = 'padding:10px 16px;border:0;border-radius:999px;background:#d93025;color:#fff;font-weight:600;cursor:pointer';
const paint = () => { sw.style.background = inc ? '#3b82f6' : '#b8c0cc'; kn.style.left = inc ? '25px' : '3px'; sw.setAttribute('aria-checked', String(inc)); const n = pm + (inc ? gm : 0); ok.disabled = !ready; ok.style.opacity = ready ? '1' : '.5'; ok.textContent = ready ? ((isDel ? 'Delete ' : 'Clear ') + n + ' messages') : 'Please wait'; };
sw.onclick = () => { inc = !inc; paint(); };
cn.onclick = () => o.remove(); o.onclick = (e) => { if (e.target === o) o.remove(); };
const run = async () => { ok.disabled = true; const set = hiddenSet(), gone = goneSet(), ids = []; for (const c of convs.filter((x) => !goneSet().has(x.id) && (inc || !x.is_group))) { ids.push(c.id); if (isDel) gone.add(c.id); for (const m of await getByCid(c.id)) set.add(m.id); } try { localStorage.setItem('hc-hidden', JSON.stringify([...set])); if (isDel) localStorage.setItem('hc-gone', JSON.stringify([...gone])); } catch (e) {} for (let i = 0; i < ids.length; i += 200) await hcSrvClear(ids.slice(i, i + 200), isDel); o.remove(); if (openCid) renderMessages(openCid); renderList(); toast(isDel ? 'Chats deleted' : 'Chats cleared'); }; ok.onclick = () => { if (!ready) return; const n = pm + (inc ? gm : 0), ch = pc + (inc ? gc : 0), vb = isDel ? 'delete' : 'clear';
const o2 = document.createElement('div'); o2.style.cssText = 'position:fixed;inset:0;z-index:100800;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center;padding:16px';
const b2 = document.createElement('div'); b2.style.cssText = 'background:#fff;color:#111;border-radius:18px;padding:20px;width:100%;max-width:380px;font-family:Poppins,system-ui,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.4);border-top:6px solid #d93025';
const t2 = document.createElement('div'); t2.textContent = 'Final warning'; t2.style.cssText = 'font-size:18px;font-weight:700;color:#d93025;margin-bottom:8px';
const m2 = document.createElement('div'); m2.textContent = 'You are about to ' + vb + ' ' + n + ' messages in ' + ch + ' chats (' + (inc ? 'personal + groups' : 'personal only') + ').'; m2.style.cssText = 'font-size:14px;margin-bottom:8px';
const d2 = document.createElement('div'); d2.textContent = 'Personal: ' + pc + ' chats, ' + pm + ' messages.\nGroups: ' + (inc ? gc + ' groups, ' + gm + ' messages' : 'not included') + '.'; d2.style.cssText = 'white-space:pre-line;line-height:1.6;font-size:13px;color:#58647a;margin-bottom:10px';
const w2 = document.createElement('div'); w2.textContent = 'This cannot be recovered after ' + (isDel ? 'deleting' : 'clearing') + '.'; w2.style.cssText = 'font-size:14px;font-weight:700;color:#d93025;margin-bottom:14px';
const r2 = document.createElement('div'); r2.style.cssText = 'display:flex;gap:10px;justify-content:flex-end';
const c2 = document.createElement('button'); c2.type = 'button'; c2.textContent = 'Cancel'; c2.style.cssText = 'padding:10px 16px;border:0;border-radius:999px;background:#eee;color:#111;font-weight:600;cursor:pointer';
const y2 = document.createElement('button'); y2.type = 'button'; y2.textContent = 'Yes, ' + vb + ' ' + n + ' messages'; y2.style.cssText = 'padding:10px 16px;border:0;border-radius:999px;background:#d93025;color:#fff;font-weight:600;cursor:pointer';
c2.onclick = () => o2.remove(); o2.onclick = (e) => { if (e.target === o2) o2.remove(); }; y2.onclick = () => { o2.remove(); run(); };
r2.append(c2, y2); b2.append(t2, m2, d2, w2, r2); o2.appendChild(b2); document.body.appendChild(o2); };
bt.append(cn, ok); bx.append(ttl, sub, pr.r, gr.r, tg, bt); o.appendChild(bx); document.body.appendChild(o); paint();
(async () => { try { const hs = hiddenSet(); for (const c of convs.filter((x) => !goneSet().has(x.id))) { const ms = (await getByCid(c.id)).filter((m) => !hs.has(m.id)); if (c.is_group) { gc++; gm += ms.length; } else { pc++; pm += ms.length; } } pr.y.textContent = pc + ' chats, ' + pm + ' messages'; gr.y.textContent = gc + ' groups, ' + gm + ' messages'; ready = true; paint(); } catch (e) { pr.y.textContent = 'Failed'; gr.y.textContent = 'Failed'; } })();
}
function settingsAppearance() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Appearance', settingsMain));
const body = sBody();
const s = getSet();
const th = field('select', { innerHTML: '<option value="light">Light</option><option value="dark">Dark</option>', value: s.theme });
th.onchange = () => setSet('theme', th.value);
const ic = field('select', { innerHTML: '<option value="01">1. Classic Blue</option><option value="02">2. Ocean</option><option value="03">3. Sunset</option><option value="04">4. Forest</option><option value="05">5. Rose</option><option value="06">6. Violet</option><option value="07">7. Mint</option><option value="08">8. Sunny</option><option value="09">9. Night</option><option value="10">10. Coral</option>', value: s.icon });
ic.onchange = () => { setSet('icon', ic.value); try { AndroidApp.setIcon(ic.value); toast('Icon changed'); } catch (e) { toast('Icon can only be changed in the Android app'); } };
const wall = document.createElement('button'); wall.className = 'hc-sbtn'; const wcur = getSet().wall; const wpv = document.createElement('span'); wpv.style.cssText = 'display:inline-block;width:26px;height:26px;border-radius:8px;vertical-align:middle;margin-right:10px;box-shadow:0 2px 6px rgba(0,0,0,.2);background:' + (SVGW[wcur] ? svgBg(wcur) : (wcur === 'img' && flag('hc-wallimg:__g') ? 'url(' + flag('hc-wallimg:__g') + ') center/cover' : '#e5ddd5')); wall.textContent = 'Wallpaper'; wpv.style.cssText = 'display:block;width:120px;height:70px;border-radius:14px;box-shadow:0 3px 8px rgba(0,0,0,.18);margin-bottom:8px;background:' + (SVGW[wcur] ? svgBg(wcur) : (wcur === 'img' && flag('hc-wallimg:__g') ? 'url(' + flag('hc-wallimg:__g') + ') center/contain no-repeat' : '#e5ddd5')); const wwrap = document.createElement('div'); wwrap.append(wpv, wall); wwrap.style.flex = '1'; const rowW = document.createElement('div'); rowW.style.cssText = 'display:flex;gap:10px;align-items:flex-start'; rowW.append(wwrap); wall.onclick = () => openWallPicker();
const tcur = getSet().wall; const tpv = document.createElement('div'); tpv.style.cssText = 'display:block;width:120px;height:70px;border-radius:14px;box-shadow:0 3px 8px rgba(0,0,0,.18);margin-bottom:8px;background:' + (BS_BG[Number(flag('hc-bstyle') || 0)] || '#e5ddd5'); const twrap = document.createElement('div'); twrap.style.flex = '1'; twrap.append(tpv, btn('Chat theme', () => openThemePreview())); rowW.append(twrap);
body.append(field('div', { textContent: 'Theme' }), th, field('div', { textContent: 'App icon' }), ic);
body.append(field('div', { textContent: 'Wallpaper' }), rowW);
sPanel.appendChild(body);
}
const TONE_NAMES = ['Default', 'Ding', 'Chime', 'Rise', 'Bubble', 'Marimba', 'Bell', 'Knock', 'Harp', 'Xylophone', 'Sparkle'];
function openTonePicker() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Notification tone', settingsNotif));
const bd = sBody();
let cur = 0; try { cur = AndroidApp.getNotifTone(); } catch (e) {}
TONE_NAMES.forEach((nm, i) => {
bd.appendChild(srow(i === cur ? '\u2705' : '\ud83c\udfb5', nm, i === 0 ? 'Phone default' : 'Tap to hear and select', () => {
try { AndroidApp.previewTone(i); AndroidApp.setNotifTone(i); } catch (e) {}
setSet('tone', i); openTonePicker();
}));
});
sPanel.appendChild(bd);
}
function settingsNotif() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Notifications', settingsMain));
const body = sBody();
const s = getSet();
body.appendChild(toggleRow('Mute all notifications', s.muteAll, (v) => setSet('muteAll', v)));
body.appendChild(toggleRow('Pop-up alerts', s.popup !== false, (v) => setSet('popup', v)));
body.appendChild(toggleRow('Show message preview', s.preview !== false, (v) => setSet('preview', v)));
body.appendChild(toggleRow('Notification sound', s.sound !== false, (v) => setSet('sound', v)));
body.appendChild(toggleRow('Vibrate', s.vibrate, (v) => { setSet('vibrate', v); try { AndroidApp.setVibrate(v); } catch (e) {} }));
if (window.AndroidApp && typeof AndroidApp.setNotifTone === 'function') {
let tn = 0; try { tn = AndroidApp.getNotifTone(); } catch (e) {}
body.appendChild(srow('\ud83c\udfb5', 'Notification tone', TONE_NAMES[tn] || 'Default', openTonePicker));
}
if (window.AndroidApp) {
let nt = true; try { nt = AndroidApp.notifEnabled(); } catch (e) {}
body.appendChild(btn('Phone notifications: ' + (nt ? 'ON' : 'OFF (tap to allow)'), () => { try { AndroidApp.enableNotifications(); } catch (e) {} setTimeout(settingsNotif, 2500); }));
let bat = false, sto = false; try { bat = AndroidApp.batteryUnrestricted(); sto = AndroidApp.hasStorage(); } catch (e) {}
body.appendChild(btn('Keep app running in background: ' + (bat ? 'ON' : 'OFF (tap to allow)'), () => { try { AndroidApp.requestBatteryExemption(); } catch (e) {} setTimeout(settingsNotif, 1500); }));
body.appendChild(btn('Autostart / background (phone brand settings)', () => { try { AndroidApp.openAutostart(); } catch (e) {} }));
body.appendChild(field('div', { textContent: 'For messages to arrive when the app is closed: set Battery to Unrestricted/No restrictions, turn Autostart ON for Hallo, and lock Hallo in Recent apps (long-press the app card, then Lock).', style: 'color:#777;font-size:13px;line-height:1.4' }));
body.appendChild(btn('Storage access (photos & files): ' + (sto ? 'ON' : 'OFF (tap to allow)'), () => { try { AndroidApp.requestStorage(); } catch (e) {} setTimeout(settingsNotif, 2500); }));
body.appendChild(btn('Phone notification settings', () => { try { AndroidApp.openNotifSettings(); } catch (e) {} }));
}
if (!window.AndroidApp && 'Notification' in window) {
const np = Notification.permission;
body.appendChild(toggleRow('Desktop alerts', getSet().desk !== false && np === 'granted', (v) => { if (np !== 'granted') { try { Notification.requestPermission().then(() => settingsNotif()); } catch (e) {} return; } setSet('desk', v); }));
}
body.appendChild(field('div', { textContent: 'To mute a chat, tap the name in the header and choose Mute notifications.', style: 'color:#777;font-size:13px' }));
sPanel.appendChild(body);
}
function ensureAboutCss() {
if (!document.getElementById('hc-abcss')) {
const st = document.createElement('style'); st.id = 'hc-abcss';
st.textContent = '.hc-abc{background:#fff;border-radius:16px;padding:16px;margin:12px 0;box-shadow:0 1px 4px rgba(0,0,0,.12);color:#111}.hc-abc h3{margin:0 0 4px;font-size:16px}.hc-abc p{margin:4px 0;font-size:13px;line-height:1.5;color:#54656f}.hc-abl{text-align:center;padding:22px 16px}.hc-abl img{width:84px;height:84px;border-radius:20px;box-shadow:0 6px 18px rgba(28,167,232,.35)}.hc-abl .n{font-size:22px;font-weight:800;margin-top:10px}.hc-abl .s{font-size:13px;color:#667781;margin-top:2px}.hc-abl .v{display:inline-block;margin-top:8px;font-size:12px;background:#e8f6fd;color:#1ca7e8;border-radius:999px;padding:3px 12px;font-weight:700}.hc-abt{display:flex;gap:12px;align-items:center;padding:12px 0;border-top:1px solid #eceff1}.hc-abt:first-of-type{border-top:0}.hc-abt .av{width:46px;height:46px;border-radius:50%;background:linear-gradient(135deg,#1ca7e8,#7b3ff2);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:18px;flex:none}.hc-abt .nm{font-weight:700;font-size:15px}.hc-abt .rl{font-size:12px;color:#1ca7e8;font-weight:700;text-transform:uppercase;letter-spacing:.4px;margin-top:1px}.hc-abt .ds{font-size:12px;color:#667781;margin-top:2px}.hc-abg{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:12px}.hc-abg>div{background:#f4f7fd;border-radius:14px;padding:12px;box-shadow:inset 0 -2px 5px rgba(120,134,175,.12)}.hc-abg .ic{font-size:22px;line-height:1}.hc-abg .t{font-size:13px;font-weight:700;margin-top:6px;color:#14202b}.hc-abg .d{font-size:11.5px;color:#667781;margin-top:2px;line-height:1.4}.hc-abk{display:flex;gap:10px;align-items:flex-start;font-size:13px;color:#3b4a54;line-height:1.45;padding:7px 0}.hc-abk i{flex:none;width:20px;height:20px;border-radius:50%;background:#22b866;color:#fff;font-style:normal;font-size:12px;font-weight:800;display:flex;align-items:center;justify-content:center;margin-top:1px}body.hc-dark .hc-abg>div{background:#2a3942}body.hc-dark .hc-abg .t{color:#e9edef}body.hc-dark .hc-abk{color:#d1d7db}.hc-abx{text-align:center;font-size:12px;color:#8a97a3;margin:14px 0 24px}body.hc-dark .hc-abc{background:#1f2c33;color:#e9edef;border:1px solid #2f3f48}body.hc-dark .hc-abc p,body.hc-dark .hc-abt .ds,body.hc-dark .hc-abl .s{color:#9fb0ba}body.hc-dark .hc-abt{border-color:#2f3f48}body.hc-dark .hc-abl .v{background:#16384a}body.hc-dark #hc-settings .hc-abt .rl,body.hc-dark #hc-settings .hc-abl .v{color:#4cc2f5 !important}';
document.head.appendChild(st);
}
}
function buildAbout() {
// ---- About (below)
let ver = '';
try { if (window.AndroidApp && AndroidApp.appVersion) ver = 'App version ' + AndroidApp.appVersion(); } catch (e) {}
const H = (t, a, c) => '<' + t + (a ? ' ' + a : '') + '>' + c + '<' + '/' + t + '>';
const about = field('div', {});
const team = [['Dream Vaibhav', 'Product Manager', 'Research, theory and planning: idea, features and roadmap'], ['Dream Megha', 'Lead Developer', 'Coding: app code, chat engine and Android app'], ['Dream Ragini', 'UI/UX Designer', 'Design: app look, colours, icons and chat screens']];
about.innerHTML =
H('div', 'class="hc-abc hc-abl"', '<img alt="Hallo" src="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAGAAAABgCAYAAADimHc4AAAH+UlEQVR42u1d32tcxxX+ztyZu3dlJYqCg2xLspo8BAkcQR9iamiI89C3ENI2FrHiUkxNQ2zyUOpA2r8gJTaGBDu0uDgFWw5KaMH0oX1KQyhp/VJwBTKGxlg/HKdWSFWvvFf3zpzTh43sKrajvXe1d9erOWIehO5ods83850z55w7Q8gpQ6cuR8ul7h0B3FOgYKeI20GQQZDqgTA6UkgBwosCmiUKpiDuvEPwcWm5MnVl/6Nxrn+ZtcO2s3ODCqUXWexLEIwoY0KAIOwA4VrL/m/vE5EaCKRAKgAg4DRNQJhWpM8wlt+7undgtikADEzO9LOLDpHwAQqjR+BSiLOACDa0EIECDQQGksTXhdRJFcTH58a2z68bAFtPXxtXit6gsDQoaQw4By93kSAAmQiSLM8yy+uf7dsy0RAAA0dnytJnjpAODkIE4tIOppf1oykKDEAEse4EfZ4envv59mpmALac/nRIUXRKmegZSaqeavJQU1gGp/GHLPH+a/seu1I3AFtOXx0iyDkVlkclXvLKbASHaBM4qV4Q0HPX9m27AwR1B9+fm+8i5neViUYlrngNNkpIcQXKRKPE/O7Wc/NdX/+7vqPHF+6IKnftvj3zPfU0DsISVKlrN39x8wiAg/ekoK2/vbxXlaKJmrH1il9nMgIFBrwcj3/2k0fP3gHA4MnpbdZ0n1dK9YuzXl/NgCDQYOZ5nVZ2zh4YubqKglJVejUIS/0c3/SaahYV2RQq6upPXfoqgF/cWgH9v7k04Ez4D1JqM9hvspoqKoAwLwRp8u35nz4+pwCAAz2uwmgznKtRv2/Na85BhdFmDvQ4ANDA0Zmyfcj+TWkzKjb1M7QIW6AN2KYX9H/0d7Tr5RFiDNeU7z2fomwBCYZdL49occnTykShn/0Fx4u0CTmNn9YQ2iUCiI/1FJ5agNAuDcKwsPP0U7T+2QGEYQ2R7WDn9V+0sANEtmsQdW4Ot62XgABEPRrsld9KELSnntaKFo9AawHwqcaWA1C8A2y5PqeLAGiFBgoBMoxFgCZqAQAFI0AAHusx0MHaX9ayYO5GCs6xSgU1hX6r10DVodfECuYqaWdTEAuwyShMPDuIoQfDNZ+fr6T43uSnWFzmupT4/+JY0PeAwR+/P4SeUrDm8/+8HuPZ31+G49pqKM4IS7GuLwQIA4KpQ6NhQIDU+kkeNxv1j2UCqo0jHU5BAqn7S9YULznDJAKRbGO1IhxQrBckyDbFVp7P8xkz98u51BoU5R3BjbQPyLoC8vbJswJurbaNAIA0k0pWGZDm92k8FFGw/nP2kQLH8hR0h2EswghvJApCURTkvaB1RM57Qeu4AqQNV0CrKKjw2VWUacxrhov2ggqOBeXdCOfxKFGQve9YIywAUsdIHUNlDFFaFljmHHsOT0G3xCjC4w9HuJHYzAA4FvR1m4xhbOnwjFjGsfo2GfxpfDj3RyRCXaHoVu7E2joUQV/F6Ys1Uh1cFSFYie+3405j5afTKaid91QbhoLauVzQe0EbK+ThKajRuHcnx4IEgHX5DWNmL8p7Qavl80qCve9Po7LsQDk2Ylu6Q5wdG8GDddQFtcpLa2sKSllwaaGKxTjNFYqoLLtsVXXeCN+FQlRtN5sVgNt1pe1toHxGrPUpyTb2sxvxTIrK/t9fFFRkrUJRyDWckCnQC5Js9Zqr+uQcq9l9On8jVnRG0lNQqxBojREo2AtaMcKSIVGLgr0g8XVB2FCvqbbACOcy3J1rhNu4LqXI6mjxFORf0Oi8FVDQuwgeAO8FIWu9zno+1y5j3TdeUGIFiVv7mJwklYa8IBZBYrm+sRy3xAuinl/+WYqd/YTtD0V1pQotC2a+jHMfVWAUYbC3jHqyksuWMbsYtyIUgYIrPwT/Wliq/7COQOXOB1sWXPp3pe6JoRVtjONqMn3RBj+fKXAsf17QfSh+I7aRYkFe7mWEV8528VJsaoQIWpgXSakebwuK340K86ImyAxAT/jDW4u/GJQgM1ogF4noCX92cQtWAOSiBuMTUbLH678F7yIwPtFKmY/Y2gSE0NuBAqOR1iZKmY/0or0x/QBFF6GCUYi/vqqg+6wAdhcX7Y1phWNjVYGcIRXcTmD41sQmIBVAIGdwbKyqAMBpOyFJvABSXkPNbqQgSbzgtJ0AgAAA7F8n/1vatedh6Oi78LfoNXnrWwI4eWvp6A//sCocbXXwdpDEP4IK+sHWX9zcjK2v0kASzzsTvI2vB+Oqbz5/VcS+dvdSPd8abyvep32t+ubzV1d+X/XyVPr396fMkz/oU6b8pKeidXZ8TARJ43eW3trzq2/MiC31lg53fxmPwJR2I409Fa0H9ZgIksR/WeotHa7rSvPo4AdD2qhz0OFoDQQvucVEgE0u2JSfi0+8cKUuAGognB7SunwKOnxG0mX4WFGOC5xNCbDJh9ZW98cn9l25V+763vKzyXKXVUdIBQcBQc0ueEpak3ICDYAg7E7c1HwYx8aq31Q8sKZsOvTBOBTegA4HYRP40PW9Q8zQIWCTWTBeXzr+wkQ91Rt1SfnlyX5l6JAIDpAJH4GzgDhs+AAeUS22E2hImlwnwklO5Xj112Pz9ZbPZJLolbODKjAvkvBLEB5BYMKvLkdszbGDLVE41WY7ALg0AalpIXWGXfpe/M7e2az1S/nkx6eicnf3DiX8lEDtBHgHwINEHZzeJIIILwJqFlBTBD7PpD6uVipT+N3+XO7i/wBnlBP/QnMmrwAAAABJRU5ErkJggg==">' + H('div', 'class="n"', 'Hallo') + H('div', 'class="s"', 'Every story starts with Hallo.\u263A\uFE0F') + (ver ? H('span', 'class="v"', ver) : '')) +
H('div', 'class="hc-abc"', H('h3', '', 'About Hallo') + H('p', '', 'Hallo is a private messenger that works like the chat apps you already use: one-to-one chats, photos, videos and files, status, replies, reactions, live location, hidden and archived chats, backups and strong privacy controls.') + H('p', '', 'Your chats stay between you and the people you talk to. You control last seen, read receipts, two-step verification and who can export a chat.') + H('div', 'class="hc-abg"', [['&#128172;', 'Private chats', 'One-to-one, replies and reactions'], ['&#128247;', 'Photos &amp; files', 'Share photos, videos and documents'], ['&#9201;&#65039;', 'Status', 'Stories that vanish in 24 hours'], ['&#128205;', 'Live location', 'Share where you are, for a set time'], ['&#128584;', 'Hidden chats', 'Keep chats behind a passkey'], ['&#9729;&#65039;', 'Backup', 'Export and keep your chats safe']].map((f) => H('div', '', H('div', 'class="ic"', f[0]) + H('div', 'class="t"', f[1]) + H('div', 'class="d"', f[2]))).join(''))) +
H('div', 'class="hc-abc"', H('h3', '', 'Privacy &amp; security') + ['Password-protected account with a secure login', 'Optional PIN lock for any chat', 'Hidden chats behind your own passkey', 'You decide last seen, read receipts and chat export', 'Disappearing messages after a time you choose'].map((c) => H('div', 'class="hc-abk"', H('i', '', '&#10003;') + H('div', '', c))).join('')) +
H('div', 'class="hc-abc"', H('h3', '', 'Help &amp; feedback') + H('p', '', 'Found a bug or have an idea? Open Settings, then Feedback, and tell the Dream Team. Your feedback helps improve Hallo.')) +
H('div', 'class="hc-abc"', H('h3', '', 'Made by Dream Team') + H('p', '', 'Hallo was designed and built by the Dream Team.') + team.map((m) => H('div', 'class="hc-abt"', H('div', 'class="av"', m[0].split(' ')[1][0]) + H('div', '', H('div', 'class="nm"', m[0]) + H('div', 'class="rl"', m[1]) + H('div', 'class="ds"', m[2])))).join('')) +
H('div', 'class="hc-abx"', 'Made in India <svg viewBox="0 0 24 16" width="20" height="14" style="vertical-align:-2px;margin-left:3px"><rect width="24" height="16" rx="2.5" fill="#fff"/><rect width="24" height="5.4" fill="#ff9933"/><rect y="10.6" width="24" height="5.4" fill="#138808"/><circle cx="12" cy="8" r="2.1" fill="none" stroke="#000080" stroke-width=".7"/><circle cx="12" cy="8" r=".5" fill="#000080"/></svg><br>Made by Dream Team <svg viewBox="0 0 24 24" width="14" height="14" style="vertical-align:-2px;margin-left:3px"><path fill="#e53935" d="M12 21s-8-5.2-8-11a4.6 4.6 0 0 1 8-3.1A4.6 4.6 0 0 1 20 10c0 5.8-8 11-8 11z"/></svg><br>\u00A9 2026 Dream Team. All rights reserved.');
return about;
}
function showAbout() {
ensureAboutCss();
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;z-index:100020;background:rgba(0,0,0,.5);overflow:auto;padding:16px;box-sizing:border-box';
const c = document.createElement('div');
c.style.cssText = 'max-width:440px;margin:0 auto;background:#f0f2f5;border-radius:20px;padding:10px 14px 4px;position:relative';
const x = document.createElement('button'); x.type = 'button'; x.textContent = '\u2715'; x.setAttribute('aria-label', 'Close');
x.style.cssText = 'position:absolute;top:8px;right:8px;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:#1ca7e8 !important;color:#fff !important;font-size:16px;cursor:pointer;z-index:2';
x.onclick = () => o.remove();
o.onclick = (e) => { if (e.target === o) o.remove(); };
c.append(x, buildAbout()); o.appendChild(c); document.body.appendChild(o);
}
{ const ib = document.getElementById('hc-info'); if (ib) ib.onclick = showAbout; }
function settingsFeedback() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Feedback', settingsMain));
ensureAboutCss();
const body = sBody();
// ---- Feedback form (top)
const card = field('div', { className: 'hc-abc' });
card.appendChild(field('h3', { textContent: 'Send feedback' }));
card.appendChild(field('p', { textContent: 'Tell us what you like, what is broken, or what you want next.' }));
const ta = field('textarea', { rows: 5, maxLength: 2000, placeholder: 'Write your app feedback' });
card.append(ta, btn('Send', async () => {
const msg = ta.value.trim();
if (!msg) { toast('Type something first'); return; }
const { error } = await sb.from('feedback').insert({ user_id: me.id, message: msg });
if (error) { toast('Feedback not sent'); return; }
ta.value = '';
toast('Thanks! Feedback sent');
}));
body.appendChild(card);
body.appendChild(buildAbout());
sPanel.appendChild(body);
}
// ---------- Linked devices (WhatsApp Web style) ----------
const hcInfoLines = (d) => {
const ua = String(d.user_agent || '');
const br = /Edg\//.test(ua) ? 'Edge' : /OPR\//.test(ua) ? 'Opera' : /Firefox\//.test(ua) ? 'Firefox' : /Chrome\//.test(ua) ? 'Chrome' : /Safari\//.test(ua) ? 'Safari' : 'Unknown browser';
const os = /Windows/.test(ua) ? 'Windows' : /Android/.test(ua) ? 'Android' : /iPhone|iPad/.test(ua) ? 'iOS' : /Mac OS X|Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'Unknown OS';
 const dt = (v) => { if (!v) return "-"; const x = new Date(v); const p = (n) => String(n).padStart(2, "0"); const m = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"][x.getMonth()]; return p(x.getDate()) + "-" + m + "-" + x.getFullYear() + " " + x.toLocaleTimeString(); };
return [
field('small', { textContent: 'Browser: ' + br + ' on ' + os }),
      field("small", { textContent: (() => { const m = /Chrome ([\d.]+)(?: \((\d+)-bit\))?/.exec(d.label || ""); if (m) return "Version " + m[1] + " (Official Build)" + (m[2] ? " (" + m[2] + "-bit)" : ""); const u = /Chrome\/(\d+)/.exec(ua); return u ? "Version " + u[1] : "Version -"; })() }),
      ...(d.label || "").split(" | ").slice(1).map((v, k) => field("small", { textContent: k === 0 ? "ISP: " + v : "Timezone: " + tzText(v) })),
field('small', { textContent: 'IP: ' + (d.ip ? String(d.ip).replace(/\/\d+$/, '') : '-') }),
field('small', { textContent: 'Logged in: ' + dt(d.created_at) }),
field('small', { textContent: 'Last seen: ' + dt(d.last_seen) })
];
};
const isWebDev = (d) => /^Hallo Web/.test(d.label || '');
async function settingsLinked() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Linked devices', () => { sPanel.style.display = 'none'; }));
const body = sBody();
sPanel.appendChild(body);
body.appendChild(field('div', { style: 'text-align:center;font-size:42px;margin:18px 0 6px', textContent: '\ud83d\udcbb' }));
body.appendChild(field('div', { style: 'text-align:center;font-size:16px;color:#1d2330;margin-bottom:14px', textContent: 'Use Hallo on other devices. Link a computer or browser to this account.' }));
body.appendChild(btn('Link a device', linkEnter, 'hc-pbtn hc-psave'));
body.appendChild(ssec('Device status'));
const note = pnote('Loading...');
body.appendChild(note);
const { data, error } = await sb.rpc('my_sessions');
note.remove();
if (error || !Array.isArray(data)) { body.appendChild(pnote('Device list is not available right now.')); return; }
const web = data.filter(isWebDev);
if (!web.length) { body.appendChild(pnote('No web or desktop device is logged in. Tap Link a device to add one.')); return; }
body.appendChild(pnote('Tap a device to log it out.'));
for (const d of web) {
const lb = d.label || devLabel(d.user_agent).name; const r = field('div', { className: 'hc-devcur' }); r.style.background = '#dbeafe'; r.style.borderColor = '#60a5fa'; const tx = field('div', { className: 'hc-devtx' }); tx.append(field('b', { textContent: lb }), ...(d.is_current ? [field('span', { className: 'hc-pill', textContent: 'This device' })] : []), ...hcInfoLines(d));
const bt = field('button', { type: 'button', className: 'hc-devbtn', textContent: 'Log out' });
bt.onclick = async () => {
if (d.is_current) { logoutThisDevice(); return; }
if (!(await askConfirm('Log out ' + lb + '?', 'Log out', true))) return;
const { data: ok, error: er } = await sb.rpc('logout_other_device', { p_id: d.id });
if (er || ok !== true) { showPop('Could not log out that device.', false); return; }
showPop('Device logged out.', true);
settingsLinked();
};
r.append(field('span', { className: 'hc-devok', textContent: String.fromCharCode(10003) }), tx, bt);
body.appendChild(r);
}
}
const loadJs = (u) => new Promise((res, rej) => { const e = document.createElement('script'); e.src = u; e.onload = res; e.onerror = rej; document.head.appendChild(e); });
async function linkApprove(code, say) {
const call = async (action) => {
const s = (await sb.auth.getSession()).data.session;
const r = await fetch(SB_URL + '/functions/v1/link-approve', { method: 'POST', headers: { 'content-type': 'application/json', apikey: SB_ANON, Authorization: 'Bearer ' + (s ? s.access_token : '') }, body: JSON.stringify({ code, action }) });
return { ok: r.ok, d: await r.json().catch(() => ({})) };
};
try {
say('Checking...');
const i = await call('info');
if (!i.ok) { say(i.d.error || 'Invalid code'); return false; }
if (!(await askConfirm('Link ' + (i.d.label || 'this device') + ' to your account? It will see all your chats. Only link a device you are using.', 'Link', false))) { say(''); return false; }
const a = await call('approve');
if (!a.ok) { say(a.d.error || 'Could not link'); return false; }
showPop('Device linked.', true);
settingsLinked();
return true;
} catch (x) { say('Could not link. Check your internet.'); return false; }
}
function linkEnter() {
if (!document.getElementById('hc-scst')) {
const st = document.createElement('style'); st.id = 'hc-scst';
st.textContent = '@keyframes hcscan{0%{top:6%}50%{top:90%}100%{top:6%}}#hc-scan .cn{position:absolute;width:34px;height:34px;border:4px solid #4fc8ff}#hc-scan .ln{position:absolute;left:8%;right:8%;height:3px;border-radius:3px;background:#4fc8ff;box-shadow:0 0 16px #4fc8ff;animation:hcscan 2.4s ease-in-out infinite}';
document.head.appendChild(st);
}
const ov = field('div', { id: 'hc-scan', style: 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:100200;background:#0b1a24;display:flex;flex-direction:column;color:#fff;font-family:inherit' });
const top = field('div', { style: 'display:flex;align-items:center;gap:14px;padding:14px 16px;font-size:20px;font-weight:500' });
const back = field('button', { type: 'button', style: 'background:none;border:0;color:#fff;font-size:26px;line-height:1;padding:4px 8px;cursor:pointer' });
back.innerHTML = '&larr;'; back.setAttribute('aria-label', 'Back');
top.append(back, field('span', { textContent: 'Scan QR code' }));
const sub = field('div', { style: 'padding:6px 22px 16px;text-align:center;font-size:16px;line-height:1.5;color:#b8cddb' });
sub.innerHTML = 'On your computer open<br><b style="color:#4fc8ff;font-size:19px">hallo.dreamsuhani.xyz</b><br>and scan the QR code shown there.';
const cam = field('div', { style: 'position:relative;flex:1;overflow:hidden;background:#000' });
const vid = field('video', { style: 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover' });
vid.setAttribute('playsinline', ''); vid.muted = true;
const fr = field('div', { style: 'position:absolute;left:50%;top:50%;width:min(72vw,300px);height:min(72vw,300px);transform:translate(-50%,-50%);border-radius:24px;box-shadow:0 0 0 100vmax rgba(5,15,22,.62)' });
fr.innerHTML = '<i class="cn" style="left:0;top:0;border-right:0;border-bottom:0;border-radius:24px 0 0 0"></i><i class="cn" style="right:0;top:0;border-left:0;border-bottom:0;border-radius:0 24px 0 0"></i><i class="cn" style="left:0;bottom:0;border-right:0;border-top:0;border-radius:0 0 0 24px"></i><i class="cn" style="right:0;bottom:0;border-left:0;border-top:0;border-radius:0 0 24px 0"></i><i class="ln"></i>';
const msg = field('div', { style: 'position:absolute;left:0;right:0;bottom:18px;text-align:center;font-size:15px;padding:0 20px;color:#fff;text-shadow:0 1px 4px #000', textContent: 'Point the camera at the QR code' });
cam.append(vid, fr, msg);
const bot = field('button', { type: 'button', textContent: 'Link with code instead', style: 'background:#0b1a24;border:0;border-top:1px solid #1c3445;color:#fff;font-size:17px;padding:20px;cursor:pointer' });
ov.append(top, sub, cam, bot);
document.body.appendChild(ov);
let stream = null, stop = false;
const close = () => { stop = true; try { stream && stream.getTracks().forEach((t) => t.stop()); } catch (x) {} ov.remove(); };
back.onclick = close;
bot.onclick = () => { close(); linkManual(); };
(async () => {
try {
if (!window.jsQR) await loadJs('https://cdn.jsdelivr.net/npm/jsqr@1.4.0/dist/jsQR.js');
stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
if (stop) { stream.getTracks().forEach((t) => t.stop()); return; }
vid.srcObject = stream; await vid.play();
} catch (x) { msg.textContent = 'Camera is not available. Allow camera access, or link with a code.'; return; }
const cv = document.createElement('canvas'), cx = cv.getContext('2d', { willReadFrequently: true });
let busy = false;
const tick = async () => {
if (stop) return;
if (!busy && vid.videoWidth) {
cv.width = vid.videoWidth; cv.height = vid.videoHeight;
cx.drawImage(vid, 0, 0);
const q = window.jsQR(cx.getImageData(0, 0, cv.width, cv.height).data, cv.width, cv.height);
const m = q && /^HALLO:([A-Z2-9]{8})$/.exec(q.data);
if (m) {
busy = true;
const ok = await linkApprove(m[1], (t) => { msg.textContent = t; });
if (ok) { close(); return; }
setTimeout(() => { busy = false; if (!stop) msg.textContent = 'Point the camera at the QR code'; }, 2500);
}
}
setTimeout(tick, 150);
};
tick();
})();
}
function linkManual() {
sPanel.innerHTML = '';
sPanel.appendChild(sHead('Link with code', settingsLinked));
const body = sBody();
sPanel.appendChild(body);
const ins = pnote('');
ins.innerHTML = 'On your computer open<br><b style="color:#1ca7e8;font-size:17px;word-break:break-all">hallo.dreamsuhani.xyz</b><br>then type the 8-letter code shown under the QR code.';
body.appendChild(ins);
const inp = field('input', { type: 'text', maxLength: 8, placeholder: 'XXXXXXXX', autocapitalize: 'characters', style: 'width:100%;box-sizing:border-box;font-size:26px;letter-spacing:6px;text-align:center;padding:14px;border:1px solid #cfd8e3;border-radius:12px;margin:14px 0;text-transform:uppercase' });
body.appendChild(inp);
const er = pnote('');
body.appendChild(btn('Link', async () => {
const code = inp.value.trim().toUpperCase();
if (code.length !== 8) { er.textContent = 'Enter the 8-letter code'; return; }
await linkApprove(code, (t) => { er.textContent = t; });
}, 'hc-pbtn hc-psave'));
body.appendChild(btn('Scan QR code instead', linkEnter, 'hc-pbtn'));
body.appendChild(er);
}
// ---------- 3-dot menu (WhatsApp jaisa) ----------
const menuEl = $('hc-menu');
const openFrom = (fn) => () => { menuEl.classList.add('hc-hide'); sPanel.style.display = 'block'; fn(); };
async function openStarred() {
document.getElementById('hc-starlist')?.remove();
const o = document.createElement('div');
o.id = 'hc-starlist';
o.style.cssText = 'position:fixed;inset:0;z-index:100005;background:#e9f6fd;display:flex;flex-direction:column;';
const h = document.createElement('div');
h.style.cssText = 'display:flex;align-items:center;gap:10px;background:#1ca7e8;color:#fff;padding:12px 16px;font-weight:700;font-size:17px;';
const bk = document.createElement('button');
bk.textContent = '\u2190';
bk.style.cssText = 'background:rgba(255,255,255,.22);border:none;color:#fff;width:36px;height:36px;border-radius:50%;font-size:18px;cursor:pointer;padding:0;flex:0 0 auto;';
bk.onclick = () => o.remove();
const ttl = document.createElement('span');
ttl.textContent = 'Starred messages';
h.append(bk, ttl);
const body = document.createElement('div');
body.style.cssText = 'flex:1;overflow-y:auto;padding:10px;';
o.append(h, body);
document.body.appendChild(o);
let all = [];
try { all = await getAll('messages'); } catch (e) {}
const ids = starSet();
const list = (all || []).filter((m) => ids.has(m.id) && !m.deleted_at).sort((a, b) => new Date(b.created_at) - new Date(a.created_at));
if (!list.length) {
const e = document.createElement('div');
e.style.cssText = 'text-align:center;color:#8a8f98;padding:40px 16px;';
e.textContent = 'No starred messages yet. Long-press a message and tap Star.';
body.appendChild(e);
return;
}
for (const m of list) {
const card = document.createElement('div');
card.style.cssText = 'background:#fff;border-radius:10px;padding:10px 12px;margin:0 0 8px;box-shadow:0 1px 1px rgba(0,0,0,.12);cursor:pointer;';
const b = document.createElement('div');
b.style.cssText = 'font-size:14px;color:#111;word-wrap:break-word;';
b.textContent = m.body ? String(m.body).slice(0, 200) : (m.image_path ? '\ud83d\udcf7 Photo' : (m.file_path ? '\ud83d\udcce File' : ''));
const t = document.createElement('small');
t.style.cssText = 'display:block;color:#9aa3ad;margin-top:4px;font-size:11px;';
t.textContent = new Date(m.created_at).toLocaleString();
card.append(b, t);
card.onclick = () => { o.remove(); const el = document.querySelector('#hc-msgs [data-mid="' + m.id + '"]'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' }); else toast('Open that chat to see this message'); };
body.appendChild(card);
}
}
function openNewGroup() {
document.getElementById('hc-newgrp')?.remove();
const MAXM = 199, picked = new Set();
const mk = (tag, css, txt) => { const e = document.createElement(tag); if (css) e.style.cssText = css; if (txt != null) e.textContent = txt; return e; };
const o = mk('div', 'position:fixed;inset:0;z-index:100005;background:#e9f6fd;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif;');
o.id = 'hc-newgrp';
const h = mk('div', 'display:flex;align-items:center;gap:10px;background:#1ca7e8;color:#fff;padding:12px 16px;font-weight:700;font-size:17px;box-shadow:0 4px 12px rgba(0,60,100,.25);');
const bk = mk('button', 'background:rgba(255,255,255,.22);border:none;color:#fff;width:36px;height:36px;border-radius:50%;cursor:pointer;padding:0;display:flex;align-items:center;justify-content:center;flex:0 0 auto;');
bk.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>';
bk.onclick = () => o.remove();
const ttl = mk('span', '', 'New group');
h.append(bk, ttl);
const nm = mk('input', 'margin:12px 12px 6px;padding:12px 14px;border:none;border-radius:14px;font-size:15px;font-family:inherit;box-shadow:inset 0 2px 5px rgba(0,50,90,.15);outline:none;');
nm.placeholder = 'Group name'; nm.maxLength = 100;
const q = mk('input', 'margin:6px 12px;padding:10px 14px;border:none;border-radius:14px;font-size:14px;font-family:inherit;box-shadow:inset 0 2px 5px rgba(0,50,90,.15);outline:none;');
q.placeholder = 'Search contacts';
const cnt = mk('div', 'padding:2px 16px;font-size:12px;color:#5a6b78;', 'Members: 0 / ' + MAXM);
const list = mk('div', 'flex:1;overflow-y:auto;padding:6px 12px;');
const go = mk('button', 'margin:10px 12px 14px;padding:13px;border:none;border-radius:14px;background:#1ca7e8;color:#fff;font-size:15px;font-weight:700;font-family:inherit;cursor:pointer;box-shadow:0 6px 14px rgba(28,167,232,.4),inset 0 1px 2px rgba(255,255,255,.5);', 'Create group');
const contacts = (convs || []).filter((c) => !c.is_group && c.other && c.other.id && c.other.id !== me.id);
const upd = () => { cnt.textContent = 'Members: ' + picked.size + ' / ' + MAXM; const ok = nm.value.trim().length > 0 && picked.size > 0; go.disabled = !ok; go.style.opacity = ok ? '1' : '.5'; };
const draw = () => {
list.textContent = '';
const f = q.value.trim().toLowerCase();
const rows = contacts.filter((c) => !f || (c.other.display_name || '').toLowerCase().includes(f) || (c.other.username || '').toLowerCase().includes(f));
if (!rows.length) { list.append(mk('div', 'text-align:center;color:#8a8f98;padding:30px 10px;font-size:14px;', 'No contacts found')); return; }
for (const c of rows) {
const r = mk('div', 'display:flex;align-items:center;gap:12px;padding:10px;border-radius:12px;cursor:pointer;background:#fff;margin-bottom:6px;box-shadow:0 2px 6px rgba(0,60,100,.1);');
const dot = mk('div', 'width:22px;height:22px;border-radius:50%;border:2px solid #1ca7e8;flex:0 0 auto;display:flex;align-items:center;justify-content:center;');
const paint = () => { const on = picked.has(c.other.id); dot.style.background = on ? '#1ca7e8' : '#fff'; dot.textContent = on ? '\u2713' : ''; dot.style.color = '#fff'; dot.style.fontSize = '14px'; };
paint();
r.append(dot, mk('span', 'font-weight:600;font-size:14px;color:#1d2330;', c.other.display_name || c.other.username || 'User'));
r.onclick = () => { if (picked.has(c.other.id)) picked.delete(c.other.id); else { if (picked.size >= MAXM) { toast('Maximum ' + MAXM + ' members'); return; } picked.add(c.other.id); } paint(); upd(); };
list.append(r);
}
};
q.oninput = draw; nm.oninput = upd;
go.onclick = async () => {
const name = nm.value.trim();
if (!name || !picked.size || go.dataset.busy) return;
go.dataset.busy = '1'; go.style.opacity = '.5';
const { data, error } = await sb.rpc('create_group', { p_name: name, p_member_ids: [...picked] });
delete go.dataset.busy;
if (error) { toast('Could not create group'); upd(); return; }
o.remove(); toast('Group created');
try { await loadConvs(); } catch (e) {}
};
o.append(h, nm, q, cnt, list, go);
document.body.appendChild(o);
draw(); upd();
}
const menuItems = [
['New group', openNewGroup], ['Starred messages', openStarred],
['My notes', openMyNotes], ['Linked devices', settingsLinked], ['Settings', settingsMain]
];
menuEl.innerHTML = '';
for (const [t, fn] of menuItems) {
const it = document.createElement('div');
it.className = 'hc-mi';
it.textContent = t;
it.onclick = (e) => { e.stopPropagation(); if (t === 'New group' || t === 'Invite a friend' || t === 'Logout' || t === 'My notes') { menuEl.classList.add('hc-hide'); fn(); } else openFrom(fn)(); };
menuEl.appendChild(it);
}
$('hc-menu-btn').onclick = (e) => { e.stopPropagation(); menuEl.classList.toggle('hc-hide'); };
document.addEventListener('click', (e) => { if (!menuEl.contains(e.target)) menuEl.classList.add('hc-hide'); });
const st4 = document.createElement('style');
st4.textContent = '#hc #hc-menu{position:fixed;top:56px;right:8px;z-index:99995;background:#fff;border-radius:10px;box-shadow:0 6px 20px rgba(0,0,0,.18);min-width:190px;padding:6px 0;overflow:hidden}#hc #hc-menu.hc-hide{display:none}.hc-mi{padding:12px 18px;font-size:15px;color:#1d2330;cursor:pointer}.hc-mi:hover{background:#f0f6fb}';
document.head.appendChild(st4);
applySettings();
function closeActions() { document.getElementById('hc-act')?.remove(); }
function hiddenSet() { try { return new Set(JSON.parse(localStorage.getItem('hc-hidden') || '[]')); } catch (e) { return new Set(); } }
function copyText(t) {
const ta = document.createElement('textarea');
ta.value = t; document.body.appendChild(ta); ta.select();
try { document.execCommand('copy'); } catch (e) {}
ta.remove();
toast('Copied');
}
async function __fwd(m) {
if (!m || m.deleted_at || m.view_once) { toast('This message cannot be forwarded'); return; }
closeActions();
const old = document.getElementById('hc-fwd'); if (old) old.remove();
const list = (convs && convs.length) ? convs : await getAll('convs');
const sel = new Set();
const nm = (c) => (c.other && (c.other.display_name || c.other.username)) || 'Chat';
const o = document.createElement('div'); o.id = 'hc-fwd';
o.style.cssText = 'position:fixed;inset:0;z-index:100300;background:#fff;color:#111;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif';
const head = document.createElement('div'); head.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px;background:#1ca7e8;color:#fff';
const bk = document.createElement('button'); bk.type = 'button'; bk.setAttribute('aria-label', 'Back');
bk.style.cssText = 'background:none;border:0;padding:4px;display:flex';
bk.innerHTML = '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>';
const tt = document.createElement('div'); tt.style.cssText = 'display:flex;flex-direction:column;line-height:1.2';
const t1 = document.createElement('b'); t1.textContent = 'Forward to...'; t1.style.fontSize = '17px';
const t2 = document.createElement('span'); t2.style.cssText = 'font-size:12px;opacity:.85'; t2.textContent = 'Select up to 5 chats';
tt.append(t1, t2); head.append(bk, tt);
const q = document.createElement('input'); q.type = 'search'; q.placeholder = 'Search'; q.autocomplete = 'off';
q.style.cssText = 'margin:8px 12px;padding:10px 14px;border:0;border-radius:20px;background:#eef6fb;font-size:15px;outline:none';
const box = document.createElement('div'); box.style.cssText = 'flex:1;min-height:0;overflow:auto';
const foot = document.createElement('div'); foot.style.cssText = 'display:none;align-items:center;gap:10px;padding:10px 12px;background:#eef6fb';
const names = document.createElement('div'); names.style.cssText = 'flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:14px';
const go = document.createElement('button'); go.type = 'button'; go.setAttribute('aria-label', 'Send');
go.style.cssText = 'flex:0 0 48px;width:48px;height:48px;border-radius:50%;border:0;background:#1ca7e8;box-shadow:0 3px 8px rgba(28,167,232,.45);display:flex;align-items:center;justify-content:center';
go.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>';
foot.append(names, go);
const draw = () => {
box.textContent = '';
const term = q.value.trim().toLowerCase();
let n = 0;
for (const c of list) {
const name = nm(c);
if (term && !name.toLowerCase().includes(term)) continue;
n++;
const r = document.createElement('div'); r.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer';
const av = document.createElement('div'); av.style.cssText = 'flex:0 0 42px;width:42px;height:42px;border-radius:50%;background:#d6ecf9;display:flex;align-items:center;justify-content:center;font-weight:600;color:#0d6fa3';
av.textContent = name.charAt(0).toUpperCase();
const lb = document.createElement('div'); lb.style.cssText = 'flex:1;min-width:0;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis'; lb.textContent = name;
const ck = document.createElement('div'); const on = sel.has(c.id);
ck.style.cssText = 'flex:0 0 22px;width:22px;height:22px;border-radius:50%;border:2px solid ' + (on ? '#1ca7e8' : '#b0bec5') + ';background:' + (on ? '#1ca7e8' : 'transparent') + ';display:flex;align-items:center;justify-content:center';
if (on) ck.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5 9-10"/></svg>';
r.append(av, lb, ck);
r.onclick = () => {
if (sel.has(c.id)) sel.delete(c.id);
else { if (sel.size >= 5) { toast('You can forward to up to 5 chats'); return; } sel.add(c.id); }
draw();
};
box.appendChild(r);
}
if (!n) { const e = document.createElement('div'); e.style.cssText = 'padding:24px;text-align:center;opacity:.6'; e.textContent = 'No chats found'; box.appendChild(e); }
foot.style.display = sel.size ? 'flex' : 'none';
names.textContent = list.filter((c) => sel.has(c.id)).map(nm).join(', ');
};
q.oninput = draw; bk.onclick = () => o.remove();
let busy = false;
go.onclick = async () => {
if (busy || !sel.size) return;
busy = true; go.style.opacity = '.5';
try {
let blob = null;
if (m.image_path || m.file_path) {
const { data, error } = await sb.storage.from(m.file_path ? 'chat-files' : 'chat-images').download(m.file_path || m.image_path);
if (error || !data) throw new Error('download');
blob = data;
}
for (const cid of sel) {
const base = { id: crypto.randomUUID(), conversation_id: cid, body: m.body || null };
if (m.file_path) await queue({ ...base, blob, file_name: m.file_name || 'file', file_type: m.file_type || blob.type || 'application/octet-stream', file_size: m.file_size || blob.size });
else if (m.image_path) await queue({ ...base, blob });
else await queue(base);
}
toast('Forwarded');
o.remove();
} catch (e) { toast('Forward failed, please try again'); busy = false; go.style.opacity = '1'; }
};
o.append(head, q, box, foot);
document.body.appendChild(o);
draw();
}
async function pickForward(m) { return __fwd(m); }

const MAX_FILE = 50 * 1024 * 1024;
const attachSheet = $('hc-attach-sheet');
document.body.appendChild(attachSheet);
$('hc-attach-btn').onclick = () => attachSheet.classList.remove('hc-hide');
$('hc-at-cancel').onclick = () => attachSheet.classList.add('hc-hide');
attachSheet.onclick = (e) => { if (e.target === attachSheet) attachSheet.classList.add('hc-hide'); };
$('hc-at-cam').onclick = () => { attachSheet.classList.add('hc-hide'); $('hc-cam').click(); };
$('hc-at-gal').onclick = () => { attachSheet.classList.add('hc-hide'); $('hc-gal').click(); };
$('hc-at-doc').onclick = () => { attachSheet.classList.add('hc-hide'); $('hc-doc').click(); };
$('hc-at-loc').onclick = () => { attachSheet.classList.add('hc-hide'); sendLocation(); };
$('hc-at-ck').onclick = () => {
attachSheet.classList.add('hc-hide');
if (!openCid || document.getElementById('hc-ckcomp')) return;
const MAXI = 10;
const o = document.createElement('div');
o.id = 'hc-ckcomp';
o.innerHTML = '<div class="ckh"><button type="button" class="hc-pback" id="ck-x" aria-label="Back"></button><span>New checklist</span></div>' +
'<div class="ckb"><label>Checklist title</label><input id="ck-title" maxlength="60" placeholder="e.g. Shopping list" autocomplete="off">' +
'<label style="margin-top:16px">Points <span id="ck-n"></span></label><div id="ck-list"></div>' +
'<button type="button" id="ck-add" class="ckadd">+ Add point</button></div>' +
'<div class="ckf"><button type="button" id="ck-send" class="hc-pbtn" style="width:100%">Send checklist</button></div>';
document.body.appendChild(o);
const list = o.querySelector('#ck-list');
const count = () => list.children.length;
function sync() { o.querySelector('#ck-n').textContent = '(' + count() + '/' + MAXI + ')'; o.querySelector('#ck-add').style.display = count() >= MAXI ? 'none' : 'block'; }
function addRow(v) {
if (count() >= MAXI) return;
const r = document.createElement('div'); r.className = 'ckrow';
r.innerHTML = '<span class="ckbox"></span><input maxlength="120" placeholder="Point name" autocomplete="off"><button type="button" aria-label="Remove">✕</button>';
r.querySelector('input').value = v || '';
r.querySelector('button').onclick = () => { if (count() > 1) { r.remove(); sync(); } else r.querySelector('input').value = ''; };
list.appendChild(r); sync();
}
addRow(); addRow(); addRow();
o.querySelector('#ck-add').onclick = () => { addRow(); const ins = list.querySelectorAll('input'); ins[ins.length - 1].focus(); };
o.querySelector('#ck-x').onclick = () => o.remove();
o.querySelector('#ck-send').onclick = () => {
const title = o.querySelector('#ck-title').value.trim();
const items = [...list.querySelectorAll('input')].map((x) => x.value.trim()).filter(Boolean).slice(0, MAXI);
if (!title) return toast('Enter checklist title');
if (!items.length) return toast('Add at least one point');
queue({ id: crypto.randomUUID(), conversation_id: openCid, kind: 'checklist', body: JSON.stringify({ title: title.slice(0, 60), items: items.map((t) => ({ t, done: false })) }) });
o.remove();
};
setTimeout(() => o.querySelector('#ck-title').focus(), 50);
};
for (const id of ['hc-cam', 'hc-gal', 'hc-doc']) {
$(id).onchange = async (e) => { try { const fs = [...e.target.files]; e.target.value = ''; if (fs.length > 1) showMultiPreview(fs); else if (fs[0]) await handleFile(fs[0]); } catch (err) { toast('Select failed: ' + ((err && err.message) || err)); } };
if (id !== 'hc-doc') $(id).multiple = true;
}
async function handleFile(f) {
if (!openCid) return;
if (f.size > MAX_FILE) { toast('Files larger than 50 MB cannot be sent'); return; }
if (f.type.startsWith('image/') || f.type.startsWith('video/')) { showMediaPreview(f); return; }
const id = crypto.randomUUID();
await queue({ id, conversation_id: openCid, body: null, blob: f, file_name: f.name, file_type: f.type || 'application/octet-stream', file_size: f.size });
}

async function queueAlbum(fs, cap) {
if (!openCid || !fs.length) return;
if (fs.length > 40) { toast("You can send up to 40 items at once"); return; }
if (fs.some((f) => f.size > MAX_FILE)) { toast("Files larger than 50 MB cannot be sent"); return; }
const album = [];
for (const f of fs) {
if (f.type.startsWith("image/")) { album.push({ t: "i", blob: f, raw: true }); }
else album.push({ t: f.type.startsWith("video/") ? "v" : "f", blob: f, file_name: f.name, file_type: f.type || "application/octet-stream" });
}
await queue({ id: crypto.randomUUID(), conversation_id: openCid, kind: "album", body: cap || null, album });
}
async function retryOutbox(id) {
const all = await getAll("outbox");
const it = all.find((x) => x.id === id);
if (!it) return;
await put("outbox", { ...it, failed: false });
if (openCid) renderMessages(openCid);
flushOutbox();
}
document.addEventListener("click", (e) => { const b = e.target.closest && e.target.closest(".hc-retry"); if (b) retryOutbox(b.dataset.rid); });
async function openAlbum(mid, meta) { meta = meta || {};
const m = await getOne("messages", mid); if (!m) return;
let d = {}; try { d = JSON.parse(m.body || "{}") || {}; } catch (e) { d = {}; }
const items = Array.isArray(d.m) ? d.m : [];
const old = document.getElementById("hc-aview"); if (old) old.remove();
const ov = document.createElement("div"); ov.id = "hc-aview";
ov.style.cssText = "position:fixed;inset:0;z-index:100300;background:#000;display:flex;flex-direction:column";
const track = document.createElement("div"); track.style.cssText = "flex:1;min-height:0;display:flex;overflow-x:auto;scroll-snap-type:x mandatory";
const cnt = document.createElement("div"); cnt.style.cssText = "color:#fff;font-weight:700;font-size:14px;flex:0 0 auto";
const cap = document.createElement("div"); cap.style.cssText = "padding:10px 14px;color:#fff"; cap.textContent = d.c || "";
const close = document.createElement("button"); close.type = "button"; close.textContent = "X"; close.setAttribute("aria-label", "Close"); close.style.cssText = "position:absolute;top:8px;right:8px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.2);color:#fff;font-weight:700;z-index:2";
close.onclick = () => history.back();
items.forEach((t, k) => {
const slide = document.createElement("div"); slide.style.cssText = "flex:0 0 100%;scroll-snap-align:center;display:flex;align-items:center;justify-content:center";
const isImg = t === "i"; const isVid = t.charAt(0) === "v"; const name = t.split("|")[1] || "file";
const el = document.createElement(isImg ? "img" : isVid ? "video" : "div");
if (isImg) { el.alt = "photo"; el.style.cssText = "max-width:100%;max-height:100%;object-fit:contain"; }
else if (isVid) { el.controls = true; el.style.cssText = "max-width:100%;max-height:100%"; }
else { el.textContent = name; el.style.cssText = "color:#fff"; }
slide.appendChild(el); track.appendChild(slide);
(async () => {
const blob = isImg ? await getOne("blobs", m.id + "_" + k) : null;
if (blob) { el.src = URL.createObjectURL(blob); return; }
if (el.tagName === "DIV" || !navigator.onLine) return;
const path = isImg ? m.sender_id + "/" + m.id + "_" + k + ".jpg" : m.conversation_id + "/" + m.sender_id + "/" + m.id + "_" + k + "-" + name.replace(/[^\w.\-]+/g, "_");
const { data } = await sb.storage.from(isImg ? "chat-images" : "chat-files").createSignedUrl(path, 3600);
if (data && data.signedUrl) el.src = data.signedUrl;
})();
});
const upd = () => { cnt.textContent = (Math.round(track.scrollLeft / Math.max(1, track.clientWidth)) + 1) + " / " + items.length; };
track.addEventListener("scroll", upd); upd();
const top = document.createElement("div"); top.style.cssText = "position:absolute;top:0;left:0;right:0;height:60px;display:flex;align-items:center;gap:10px;padding:0 12px;background:linear-gradient(180deg,rgba(0,0,0,.65),rgba(0,0,0,0));z-index:3;box-sizing:border-box"; const bk = document.createElement("button"); bk.type = "button"; bk.setAttribute("aria-label", "Back"); bk.style.cssText = "width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.2);flex:0 0 auto;display:flex;align-items:center;justify-content:center;cursor:pointer"; bk.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg>'; bk.onclick = () => history.back(); const tt = document.createElement("div"); tt.style.cssText = "min-width:0;flex:1;line-height:1.25"; const t1 = document.createElement("div"); t1.style.cssText = "font-weight:700;font-size:16px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"; t1.textContent = meta.n || ""; const t2 = document.createElement("div"); t2.style.cssText = "font-size:12px;opacity:.85"; t2.textContent = meta.t || ""; tt.append(t1, t2); const dl = document.createElement("button"); dl.type = "button"; dl.setAttribute("aria-label", "Download"); dl.style.cssText = "width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.2);flex:0 0 auto;display:flex;align-items:center;justify-content:center;cursor:pointer"; dl.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v11M7 10l5 5 5-5M5 20h14"/></svg>'; dl.onclick = async () => { const k = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); const b = await getOne("blobs", mid + "_" + k); if (b) saveBlob(b, "photo-" + (k + 1) + ".jpg"); else toast("Open again after it loads to download"); }; const mb = document.createElement("button"); mb.type = "button"; mb.setAttribute("aria-label", "More"); mb.style.cssText = "width:40px;height:40px;border-radius:50%;border:0;background:rgba(255,255,255,.2);flex:0 0 auto;display:flex;align-items:center;justify-content:center;cursor:pointer"; mb.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="#fff"><circle cx="12" cy="5" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="12" cy="19" r="2"/></svg>'; const menu = document.createElement("div"); menu.style.cssText = "display:none;position:absolute;top:58px;right:12px;background:#fff;border-radius:12px;box-shadow:0 6px 18px rgba(0,0,0,.25);overflow:hidden;z-index:4"; const del = document.createElement("button"); del.type = "button"; del.textContent = "Delete for me"; del.style.cssText = "display:block;padding:12px 18px;border:0;background:#fff;color:#d32f2f;font:600 15px Poppins,system-ui,sans-serif;cursor:pointer;white-space:nowrap"; mb.onclick = () => { menu.style.display = menu.style.display === "none" ? "block" : "none"; }; del.onclick = () => { const set = hiddenSet(); set.add(mid); try { localStorage.setItem("hc-hidden", JSON.stringify([...set])); } catch (e) {} ov.remove(); if (openCid) renderMessages(openCid); toast("Deleted for you"); }; menu.append(del); top.append(bk, tt, cnt, dl, mb, menu); const bot = document.createElement("div"); bot.style.cssText = "position:absolute;left:0;right:0;bottom:0;display:flex;align-items:flex-end;gap:10px;padding:10px 14px;background:linear-gradient(0deg,rgba(0,0,0,.65),rgba(0,0,0,0));z-index:3;box-sizing:border-box"; cap.style.cssText = "flex:1;min-width:0;color:#fff;padding:0;word-break:break-word"; const fw = document.createElement("button"); fw.type = "button"; fw.setAttribute("aria-label", "Forward"); fw.style.cssText = "width:44px;height:44px;border-radius:50%;border:0;background:rgba(255,255,255,.2);flex:0 0 auto;display:flex;align-items:center;justify-content:center;cursor:pointer"; fw.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 6l6 6-6 6M21 12H9a5 5 0 0 0-5 5v1"/></svg>'; fw.onclick = () => getOne("messages", mid).then((mm) => { if (mm) pickForward(mm); }); bot.append(cap, fw); ov.append(track, top, bot); document.body.appendChild(ov);
}
document.addEventListener("click", (e) => { const a = e.target.closest && e.target.closest(".hc-album"); if (!a) return; e.preventDefault(); e.stopPropagation(); const b = a.closest(".hc-b"); if (b && b.dataset.mid) openAlbum(b.dataset.mid, { n: (b.querySelector(".hc-snd") || {}).textContent, t: (b.querySelector(".hc-t") || {}).textContent }); }, true);
function showMultiPreview(files) {
const cid = openCid; if (!cid) return;
const old = document.getElementById("hc-mprev"); if (old) old.remove();
let items = files.slice(); let sel = 0; const urls = new Map();
const urlOf = (f) => { if (!urls.has(f)) urls.set(f, URL.createObjectURL(f)); return urls.get(f); };
const wrap = document.createElement("div"); wrap.id = "hc-mprev";
wrap.style.cssText = "position:fixed;inset:0;z-index:100200;background:#000;display:flex;flex-direction:column";
const main = document.createElement("div"); main.style.cssText = "flex:1;min-height:0;display:flex;align-items:center;justify-content:center;position:relative";
const strip = document.createElement("div"); strip.style.cssText = "display:flex;gap:6px;overflow-x:auto;padding:8px;background:#111";
const bar = document.createElement("div"); bar.style.cssText = "display:flex;gap:8px;align-items:center;padding:8px;background:#111";
const cap = document.createElement("input"); cap.type = "text"; cap.placeholder = "Add a caption..."; cap.style.cssText = "flex:1;border-radius:20px;border:0;padding:10px 14px;font:inherit";
const send = document.createElement("button"); send.type = "button"; send.style.cssText = "height:44px;padding:0 18px;border-radius:22px;border:0;background:#1ca7e8;color:#fff;font-weight:700";
const close = document.createElement("button"); close.type = "button"; close.textContent = "X"; close.setAttribute("aria-label", "Close"); close.style.cssText = "position:absolute;top:10px;left:10px;width:40px;height:40px;border-radius:50%;border:0;background:rgba(0,0,0,.5);color:#fff;font-weight:700;z-index:1";
const media = (f, cls, ctrl) => { const el = document.createElement(f.type.startsWith("video/") ? "video" : "img"); el.src = urlOf(f); if (el.tagName === "VIDEO") { el.muted = true; el.controls = ctrl; } el.style.cssText = cls; return el; };
const cleanup = () => { wrap.remove(); urls.forEach((u) => URL.revokeObjectURL(u)); };
const addBtn = document.createElement("button"); addBtn.type = "button"; addBtn.setAttribute("aria-label", "Add more"); addBtn.style.cssText = "flex:0 0 auto;width:56px;height:56px;border-radius:8px;border:2px dashed #1ca7e8;background:#1a2530;display:flex;align-items:center;justify-content:center;padding:0"; addBtn.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#1ca7e8" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
addBtn.onclick = () => { const inp = document.createElement("input"); inp.type = "file"; inp.multiple = true; inp.accept = "image/*,video/*"; inp.onchange = () => { const add = [...inp.files]; if (items.length + add.length > 40) toast("You can send up to 40 items at once"); items.push(...add.slice(0, Math.max(0, 40 - items.length))); sel = items.length - 1; render(); }; inp.click(); };
const render = () => {
if (!items.length) { cleanup(); return; }
if (sel >= items.length) sel = items.length - 1;
main.replaceChildren(media(items[sel], "max-width:100%;max-height:100%;object-fit:contain", true), close);
send.textContent = "Send (" + items.length + ")";
strip.replaceChildren(...items.map((f, i) => {
const t = document.createElement("div"); t.style.cssText = "position:relative;flex:0 0 auto;width:56px;height:56px;border-radius:8px;overflow:hidden;border:2px solid " + (i === sel ? "#1ca7e8" : "transparent");
const rm = document.createElement("button"); rm.type = "button"; rm.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>'; rm.setAttribute("aria-label", "Remove"); rm.style.cssText = "position:absolute;top:3px;right:3px;width:22px;height:22px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%;border:0;background:#e53935";
rm.onclick = (e) => { e.stopPropagation(); items.splice(i, 1); render(); };
t.onclick = () => { sel = i; render(); };
t.append(media(f, "width:100%;height:100%;object-fit:cover;pointer-events:none", false), rm); return t;
}), addBtn);
};
send.onclick = async () => { if (send.disabled) return; if (items.reduce((a, f) => a + f.size, 0) > 50 * 1024 * 1024) { toast("Album total cannot be more than 50 MB"); return; } send.disabled = true; const list = items.slice(); const text = cap.value.trim(); cleanup(); await queueAlbum(list, text); };
close.onclick = cleanup;
bar.append(cap, send); wrap.append(main, strip, bar); document.body.appendChild(wrap); render();
}
function showMediaPreview(f) {
const cid = openCid;
const isImg = f.type.startsWith('image/');
const url = URL.createObjectURL(f);
const old = document.getElementById('hc-mprev'); if (old) old.remove();
const wrap = document.createElement('div');
wrap.id = 'hc-mprev';
wrap.style.cssText = 'position:fixed;inset:0;z-index:100200;background:#000;display:flex;flex-direction:column';
const once1 = '<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="none" stroke="#fff" stroke-width="1.8" stroke-dasharray="4 3"/><text x="12" y="16.5" text-anchor="middle" font-size="11" font-weight="700" fill="#fff" font-family="sans-serif">1</text></svg>';
const thumb = isImg ? '<img src="' + url + '" style="width:100%;height:100%;object-fit:cover">' : '<video src="' + url + '" muted style="width:100%;height:100%;object-fit:cover"></video>';
wrap.innerHTML =
'<button type="button" id="hc-mx" style="position:absolute;top:10px;left:10px;width:40px;height:40px;border:0;border-radius:50%;background:rgba(0,0,0,.5);color:#fff;font-size:20px;z-index:1">✕</button>' +
'<div style="flex:1;min-height:0;display:flex;align-items:center;justify-content:center">' +
(isImg ? '<img src="' + url + '" style="max-width:100%;max-height:100%;object-fit:contain">' : '<video src="' + url + '" controls style="max-width:100%;max-height:100%"></video>') +
'</div>' +
'<div style="display:flex;gap:8px;align-items:center;padding:10px;background:#0b141a">' +
'<div style="flex:0 0 48px;width:48px;height:48px;border-radius:10px;overflow:hidden;background:#222">' + thumb + '</div>' +
'<div style="flex:1;min-width:0;display:flex;align-items:center;background:#1f2c34;border-radius:24px;padding:0 6px 0 16px">' +
'<input id="hc-mcap" placeholder="Add a caption" style="flex:1;min-width:0;border:0;background:transparent;color:#fff;padding:12px 0;font-size:16px;outline:none">' +
'<button type="button" id="hc-monce" title="View once" style="flex:0 0 36px;width:36px;height:36px;border:0;border-radius:50%;background:transparent;padding:0;display:flex;align-items:center;justify-content:center">' + once1 + '</button>' +
'</div>' +
'<button type="button" id="hc-msend" style="flex:0 0 52px;width:52px;height:52px;border-radius:50%;border:0;background:#1ca7e8;color:#fff;font-size:22px">➤</button>' +
'</div>';
document.body.appendChild(wrap);
let once = false;
const close = () => { URL.revokeObjectURL(url); wrap.remove(); };
$('hc-mx').onclick = close;
$('hc-monce').onclick = () => {
once = !once;
$('hc-monce').style.background = once ? '#1ca7e8' : 'transparent';
toast(once ? 'View once ON' : 'View once off');
};
$('hc-msend').onclick = async () => {
const cap = ($('hc-mcap').value || '').trim();
const id = crypto.randomUUID();
close();
if (isImg) {
const blob = await compress(f);
if (!blob) { toast('Photo could not be processed'); return; }
maybePhotoNotice();
await queue({ id, conversation_id: cid, body: cap || null, blob, view_once: once });
} else {
await queue({ id, conversation_id: cid, body: cap || null, blob: f, file_name: f.name, file_type: f.type || 'video/mp4', file_size: f.size, view_once: once });
}
};
}
async function compress(file) {
let img; try { img = await createImageBitmap(file); } catch (e) { try { img = await new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = URL.createObjectURL(file); }); } catch (e2) { return null; } }
const w = img.naturalWidth || img.width, h = img.naturalHeight || img.height; if (!w || !h) return null;
const isBlack = (c) => { try { const x = c.getContext('2d'); let n = 0; for (let k = 0; k < 40; k++) { const d = x.getImageData(Math.floor(Math.random() * c.width), Math.floor(Math.random() * c.height), 1, 1).data; if (d[0] + d[1] + d[2] > 12) n++; } return n === 0; } catch (e) { return false; } };
for (const lim of [1280, 800]) {
const scale = Math.min(1, lim / Math.max(w, h)); const c = document.createElement('canvas'); c.width = Math.round(w * scale); c.height = Math.round(h * scale);
const x = c.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); x.drawImage(img, 0, 0, c.width, c.height);
if (lim === 1280 && isBlack(c)) continue;
const b = await new Promise((r) => c.toBlob((bb) => r(bb), 'image/jpeg', 0.75));
if (b && b.size > 0) { if (img.close) img.close(); return b; }
}
if (img.close) img.close(); return null;
}
let flushing = false;
const __tmo = (p) => Promise.race([p, new Promise((r) => setTimeout(() => r({ error: { message: 'Network too slow, will retry' } }), 60000))]);
async function __upr(bucket, path, blob, opts) { let res; for (let n = 0; n < 3; n++) { const ms = 60000 + Math.round((blob.size || 0) / 20); res = await Promise.race([sb.storage.from(bucket).upload(path, blob, opts), new Promise((r) => setTimeout(() => r({ error: { message: 'Network too slow, will retry' } }), ms))]); if (!res.error || /exist|duplicate/i.test(res.error.message || '')) return res; await new Promise((r) => setTimeout(r, 1500 * (n + 1))); } return res; }
function hcProg(id, f) { window.__hcP = window.__hcP || {}; window.__hcP[id] = f; const c = document.querySelectorAll('[data-pid="' + id + '"] circle'); if (c.length > 1) c[c.length - 1].style.strokeDashoffset = String(113.1 * (1 - f)); }
let flushedAny = false;
async function flushOutbox() {
if (flushing || !navigator.onLine || !me) return;
flushing = true;
try {
const items = await getAll('outbox'); flushedAny = items.length > 0;
for (const it of items) {
if (it.failed) continue;
if (it.kind === "album") {
const m = [];
let okA = true;
const nA = it.album.length;
for (let k = 0; k < nA; k++) { const a = it.album[k]; if (a.raw) { const b = await compress(a.blob); if (!b) { toast("Photo could not be processed"); a.t = "x"; delete a.raw; continue; } a.blob = b; delete a.raw; } hcProg(it.id, (k + 1) / (2 * nA)); }
it.album = it.album.filter((a) => a.t !== "x");
if (!it.album.length) { await put("outbox", { ...it, failed: true }); continue; }
await put("outbox", it);
for (let k = 0; k < it.album.length; k++) { if (it.album[k].t === "i") await put("blobs", it.album[k].blob, it.id + "_" + k); }
for (let k = 0; k < it.album.length; k++) {
const a = it.album[k];
const p = a.t === "i" ? me.id + "/" + it.id + "_" + k + ".jpg" : it.conversation_id + "/" + me.id + "/" + it.id + "_" + k + "-" + (a.file_name || "file").replace(/[^\w.\-]+/g, "_");
const up = await __upr(a.t === "i" ? "chat-images" : "chat-files", p, a.blob, { contentType: a.t === "i" ? "image/jpeg" : a.file_type });
if (up.error && !/exist|duplicate/i.test(up.error.message || "")) { await put("outbox", { ...it, failed: true }); toast("Album not sent. Tap Retry in chat."); okA = false; break; }
m.push(a.t === "i" ? "i" : a.t + "|" + (a.file_name || "file"));
hcProg(it.id, (nA + k + 1) / (2 * nA));
}
if (!okA) break;
it.body = JSON.stringify({ c: it.body || "", m });
}

let imagePath = null, filePath = null;
if (it.blob && !it.file_name) {
imagePath = `${me.id}/${it.id}.jpg`;
const up = await __upr('chat-images', imagePath, it.blob, { contentType: 'image/jpeg' });
if (up.error && !/exist|duplicate/i.test(up.error.message || '')) { toast('Photo not uploaded: ' + up.error.message); break; }
}
if (it.file_name) {
filePath = `${it.conversation_id}/${me.id}/${it.id}-${it.file_name.replace(/[^\w.\-]+/g, '_')}`;
const up = await __upr('chat-files', filePath, it.blob, { contentType: it.file_type });
if (up.error && !/exist|duplicate/i.test(up.error.message || '')) { toast('File not uploaded: ' + up.error.message); break; }
}
const row = { id: it.id, conversation_id: it.conversation_id, sender_id: me.id, kind: it.kind || 'text', view_once: !!it.view_once, expires_at: it.expires_at || null, body: it.view_once ? null : (it.body || null), image_path: imagePath, reply_to: it.reply_to || null, file_path: filePath, file_name: it.file_name || null, file_type: it.file_type || null, file_size: it.file_size || null };
const { error } = await __tmo(sb.from('messages').insert(row));
if (error && error.code !== '23505' && !/duplicate/i.test(error.message || '')) { if (it.kind === 'album') await put('outbox', { ...it, failed: true }); toast('Message not sent: ' + error.message); break; }
if (it.view_once && it.body) await sb.from('once_bodies').insert({ message_id: it.id, body: it.body });
await put('messages', { ...row, created_at: it.created_at, image_expired: false, deleted_at: null });
await del('outbox', it.id);
}
} finally { flushing = false; }
if (openCid) renderMessages(openCid);
if (flushedAny) loadConvs();
}
window.addEventListener('online', () => { flushOutbox(); if (openCid) syncMessages(openCid); });
setInterval(() => { flushOutbox(); }, 15000);
// Cache-first refresh: DB hit only when data is older than ms (saves free-plan quota)
function stale(k, ms) { const key = 'hc-t:' + k; const t = +(localStorage.getItem(key) || 0); if (Date.now() - t < ms) return false; localStorage.setItem(key, String(Date.now())); return true; }
// App wapas khulne par turant sync: background me realtime band ho jata hai
document.addEventListener('visibilitychange', () => {
try { if (channel && channel.state === 'joined') { if (document.hidden) { channel.untrack(); sb.rpc('touch_last_seen').then(() => {}); } else { trackedCid = openCid || null; channel.track({ at: Date.now(), cid: trackedCid, hide: meProfile?.show_last_seen === false }); } } } catch (e) {}
if (document.hidden || !me) return;
try { if (channel && channel.state !== 'joined') { sb.removeChannel(channel); channel = null; subscribe(); } } catch (e) {}
if (stale('convs', 60000)) loadConvs();
if (openCid && stale('msgs', 15000)) syncMessages(openCid);
flushOutbox();
});
// ---------- Browser notification (tab khuli ho) ----------
const _title0 = document.title; let _unreadT = 0;
function titleBadge() { _unreadT++; try { document.title = '(' + _unreadT + ') New message'; } catch (e) {} }
document.addEventListener('visibilitychange', () => {
if (document.hidden) return;
_unreadT = 0; try { document.title = _title0; } catch (e) {}
if (openCid && meProfile && meProfile.read_receipts !== false && navigator.onLine) if (stale('read:' + openCid, 10000)) sb.rpc('mark_read', { p_cid: openCid }).then(() => {});
});
function inAppBanner(m) {
try {
if (document.hidden || localStorage.getItem('hc-mute:' + m.conversation_id) || getSet().muteAll || getSet().popup === false || isBlocked(m.sender_id)) return;
if (m.kind === 'nudge' && flag('hc-nudge') === '0') return;
const c = convs.find((x) => x.id === m.conversation_id);
const name = c ? (c.other.display_name || c.other.username) : 'New message';
const txt = m.kind === 'nudge' ? 'Nudge' : m.image_path && !m.body ? 'Photo' : String(plainBody(m.body || '')).slice(0, 80);
let b = document.getElementById('hc-banner');
if (!b) { b = document.createElement('div'); b.id = 'hc-banner'; b.style.cssText = 'position:fixed;top:10px;left:10px;right:10px;z-index:100030;background:#fff;color:#111;border-radius:14px;padding:12px 14px;box-shadow:0 8px 24px rgba(0,0,0,.25);font-family:Poppins,system-ui,sans-serif;font-size:14px;cursor:pointer;border-left:5px solid #1ca7e8;transition:transform .25s,opacity .25s'; document.body.appendChild(b); }
b.innerHTML = '<b></b><div style="color:#58626b;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis"></div>';
b.firstChild.textContent = name; b.lastChild.textContent = txt;
b.style.opacity = '1'; b.style.transform = 'none'; b.style.display = 'block';
b.onclick = () => { b.style.display = 'none'; if (c) openChat(c.id, c.other); };
clearTimeout(inAppBanner._t); inAppBanner._t = setTimeout(() => { b.style.display = 'none'; }, 3500);
if (getSet().vibrate && navigator.vibrate) navigator.vibrate(120);
} catch (e) {}
}
function playBeep() {
try {
const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
const ctx = playBeep._c || (playBeep._c = new AC());
if (ctx.state === 'suspended') ctx.resume();
[[880, 0], [1175, 0.14]].forEach(([f, t0]) => {
const o = ctx.createOscillator(), g = ctx.createGain();
o.type = 'sine'; o.frequency.value = f; o.connect(g); g.connect(ctx.destination);
const t = ctx.currentTime + t0; g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.25, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.35);
o.start(t); o.stop(t + 0.4);
});
} catch (e) {}
}
function showBrowserNotice(m) {
try {
if (!('Notification' in window) || Notification.permission !== 'granted') return;
if (localStorage.getItem('hc-mute:' + m.conversation_id) || getSet().muteAll || getSet().popup === false || getSet().desk === false) return;
const showPrev = getSet().preview !== false;
const body = !showPrev ? 'New message' : m.kind === 'nudge' ? '👋 Nudge aaya' : m.image_path && !m.body ? 'Photo' : String(plainBody(m.body || '')).slice(0, 120);
const cv = convs.find((x) => x.id === m.conversation_id);
const ttl = cv && showPrev ? (cv.other.display_name || cv.other.username || 'Hallo') : 'Hallo';
try { if (showBrowserNotice._n) showBrowserNotice._n.close(); } catch (e) {}
const n = new Notification(ttl, { body, tag: 'hc-' + m.id, renotify: false, silent: true, vibrate: getSet().vibrate ? [200, 100, 200] : [] });
n.onclick = () => { try { window.focus(); if (cv) openChat(cv.id, cv.other); n.close(); } catch (e) {} };
showBrowserNotice._n = n;
if (getSet().sound !== false) playBeep();
} catch (e) {}
}
function askNotifyOnce() {
const ask = () => {
try { if ('Notification' in window && Notification.permission === 'default') Notification.requestPermission(); } catch (e) {}
document.removeEventListener('click', ask);
};
document.addEventListener('click', ask);
}
// ---------- Realtime: naye messages ----------
window.forceLogoutHere = async () => { try { await logoutCleanup(); await sb.auth.signOut(); await clearLocal(); } catch (e) {} location.reload(); };
// ---------- Calls: 1-to-1 audio/video (WebRTC, signaling via Supabase RLS tables) ----------
const HCZ_RING = 45000;
const HCZ_ICE = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] };
const HCZ_IC = {
  phone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.25 11.4 11.4 0 003.6.57 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.2 2.45.57 3.6a1 1 0 01-.25 1z"/></svg>',
  video: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10.5V7a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-3.5l4 4v-11l-4 4z"/></svg>',
  hphone: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  hvideo: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="6" width="13" height="12" rx="2.5"/><path d="M22 8.5v7l-5-3.5z"/></svg>',
  videooff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17 10.5V7a1 1 0 00-1-1H8.2l9 9zM3.3 2.3L2 3.6 4.4 6H4a1 1 0 00-1 1v10a1 1 0 001 1h12a1 1 0 001-1v-.4l3.4 3.4 1.3-1.3zM21 6.5l-4 4v3.2l4 4z"/></svg>',
  mic: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14a3 3 0 003-3V5a3 3 0 00-6 0v6a3 3 0 003 3zm5-3a5 5 0 01-10 0H5a7 7 0 006 6.92V21h2v-3.08A7 7 0 0019 11z"/></svg>',
  micoff: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 11h-1.7a5.3 5.3 0 01-.4 2l1.3 1.3A7 7 0 0019 11zM15 11.2V5a3 3 0 00-5.9-.8zM4.3 3L3 4.3l6 6V11a3 3 0 004 2.8l1.7 1.7a5 5 0 01-7.7-4.5H5a7 7 0 006 6.9V21h2v-3.1a7 7 0 002.6-.9l4.1 4.1 1.3-1.3z"/></svg>',
  flip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6V3L8 7l4 4V8a4 4 0 014 4 4 4 0 01-.6 2.1l1.5 1.5A6 6 0 0012 6zm-4.9 1.9A6 6 0 0012 18v3l4-4-4-4v3a4 4 0 01-4-4c0-.8.2-1.5.6-2.1z"/></svg>'
};
let hczC = null, hczCh = null, hczChId = null, hczU = null, hczTone = null;
const hczBuf = new Map();
function hczEl(tag, cls, txt) { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; }
function hczIc(n) { const s = hczEl('span', 'hcz-i'); s.innerHTML = HCZ_IC[n]; return s; } // static constants only
function hczCss() {
  const st = document.createElement('style');
  st.textContent = '#hcz-call{position:fixed;inset:0;z-index:2147483000;display:none;flex-direction:column;align-items:center;background:linear-gradient(180deg,#0f3a3f 0%,#0b141a 62%);color:#fff;font-family:system-ui,-apple-system,Segoe UI,sans-serif;overflow:hidden}'
  + '#hcz-call.on{display:flex}.hcz-top{position:relative;z-index:2;margin-top:max(44px,env(safe-area-inset-top));text-align:center;text-shadow:0 1px 6px rgba(0,0,0,.5);padding:0 16px}'
  + '.hcz-name{font-size:26px;font-weight:600;max-width:80vw;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hcz-st{margin-top:6px;font-size:15px;opacity:.8}'
  + '.hcz-av{margin:auto;position:relative;z-index:1;width:150px;height:150px;border-radius:50%;background:linear-gradient(135deg,#25d366,#128c7e);display:flex;align-items:center;justify-content:center;font-size:64px;font-weight:600;animation:hczp 2s infinite}'
  + '#hcz-call.conn .hcz-av{animation:none}#hcz-call.vid.conn .hcz-av{display:none}'
  + '@keyframes hczp{0%{box-shadow:0 0 0 0 rgba(37,211,102,.45)}70%{box-shadow:0 0 0 34px rgba(37,211,102,0)}100%{box-shadow:0 0 0 0 rgba(37,211,102,0)}}'
  + '#hcz-rv{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;background:#000;display:none}#hcz-call.vid.conn #hcz-rv{display:block}'
  + '#hcz-lv{position:absolute;z-index:3;top:max(16px,env(safe-area-inset-top));right:16px;width:96px;height:144px;object-fit:cover;border-radius:14px;background:#222;box-shadow:0 4px 14px rgba(0,0,0,.45);display:none}#hcz-call.vid #hcz-lv{display:block}#hcz-lv.front{transform:scaleX(-1)}'
  + '.hcz-bar{position:relative;z-index:2;margin-bottom:max(28px,env(safe-area-inset-bottom));display:flex;gap:16px;padding:14px 20px;border-radius:40px;background:rgba(32,44,51,.92)}.hcz-bar.hcz-in{gap:64px;background:none;padding:0}'
  + '.hcz-b{width:58px;height:58px;border-radius:50%;border:0!important;padding:0;background:rgba(255,255,255,.16)!important;color:#fff!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;cursor:pointer}'
  + '.hcz-in .hcz-b{width:68px;height:68px}.hcz-b.act{background:#fff!important;color:#111!important}.hcz-end{background:#f15c6d!important}.hcz-acc{background:#25d366!important}'
  + '.hcz-i svg{width:26px;height:26px;fill:currentColor;display:block}.hcz-end .hcz-i svg{transform:rotate(135deg)}'
  + '#hcz-hb{display:none;align-items:center;align-self:flex-start;gap:6px;margin-left:auto}#hcz-hb button{width:36px;height:36px;border-radius:50%;border:0!important;padding:0;background:transparent!important;color:#fff!important;box-shadow:none!important;display:flex;align-items:center;justify-content:center;cursor:pointer}#hcz-hb .hcz-i svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}'
  + '.hcz-card{display:flex;align-items:center;gap:10px;min-width:170px;padding:4px 2px}.hcz-ci{width:42px;height:42px;border-radius:50%;background:linear-gradient(135deg,#25d366,#128c7e);color:#fff;display:flex;align-items:center;justify-content:center;flex:none}.hcz-ci.miss{background:linear-gradient(135deg,#f15c6d,#c0392b)}.hcz-ci svg{width:20px;height:20px;fill:currentColor}.hcz-ct{display:flex;flex-direction:column}.hcz-ct small{opacity:.7;font-size:12px}';
  document.head.appendChild(st);
}
function hczBuild() {
  hczCss();
  const root = hczEl('div'); root.id = 'hcz-call'; root.setAttribute('role', 'dialog'); root.setAttribute('aria-label', 'Call');
  const rv = hczEl('video'); rv.id = 'hcz-rv'; rv.autoplay = true; rv.playsInline = true;
  const lv = hczEl('video'); lv.id = 'hcz-lv'; lv.autoplay = true; lv.playsInline = true; lv.muted = true;
  const top = hczEl('div', 'hcz-top'); const name = hczEl('div', 'hcz-name'); const st = hczEl('div', 'hcz-st'); top.append(name, st);
  const av = hczEl('div', 'hcz-av'); const bar = hczEl('div', 'hcz-bar');
  root.append(rv, lv, top, av, bar); document.body.appendChild(root);
  hczU = { root, rv, lv, name, st, av, bar };
}
function hczStatus(t) { if (hczU) hczU.st.textContent = t; }
function hczTn(on) {
  if (hczTone) { clearInterval(hczTone.t); try { hczTone.c.close(); } catch (e) {} hczTone = null; }
  try { navigator.vibrate && navigator.vibrate(0); } catch (e) {}
  if (!on) return;
  try {
    const A = window.AudioContext || window.webkitAudioContext; const c = new A(); if (c.resume) c.resume().catch(() => {});
    const beep = () => { const o = c.createOscillator(), g = c.createGain(); o.frequency.value = 440; g.gain.value = 0.07; o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.4); };
    beep(); hczTone = { c, t: setInterval(beep, 2000) };
  } catch (e) {}
}
function hczMedia(kind, facing) {
  if (!navigator.mediaDevices) return Promise.reject({ name: 'NoMediaDevices' }); return navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true }, video: kind === 'video' ? { facingMode: facing, width: { ideal: 640 }, height: { ideal: 480 } } : false });
}
function hczMediaErr(e) {
  const n = e && e.name;
  if (n === 'NotAllowedError' || n === 'SecurityError') return 'Allow microphone' + '/camera access to make calls';
  if (n === 'NotFoundError') return 'No microphone or camera found on this device';
  return 'Could not access the microphone or camera (' + (n || 'error') + ')';
}
function hczNew(id, peerId, name, kind, role) { return { id, peerId, name, kind, role, pc: null, local: null, rs: null, pend: [], ice: [], seen: new Set(), accepted: role === 'caller', connected: false, done: false, front: true }; }
function hczBar(c, mode) {
  const bar = hczU.bar; bar.textContent = '';
  const add = (ic, cls, label, fn) => { const b = hczEl('button', 'hcz-b ' + cls); b.type = 'button'; b.setAttribute('aria-label', label); b.appendChild(hczIc(ic)); b.onclick = fn; bar.appendChild(b); return b; };
  if (mode === 'in') {
    bar.className = 'hcz-bar hcz-in';
    add('phone', 'hcz-end', 'Decline', () => hczFinish(c, 'rejected', true));
    add(c.kind === 'video' ? 'video' : 'phone', 'hcz-acc', 'Accept', () => hczAccept(c));
    return;
  }
  bar.className = 'hcz-bar';
  const mic = add('mic', '', 'Mute', () => { const t = c.local && c.local.getAudioTracks()[0]; if (!t) return; t.enabled = !t.enabled; mic.classList.toggle('act', !t.enabled); mic.textContent = ''; mic.appendChild(hczIc(t.enabled ? 'mic' : 'micoff')); });
  if (c.kind === 'video') {
    const cam = add('video', '', 'Camera', () => { const t = c.local && c.local.getVideoTracks()[0]; if (!t) return; t.enabled = !t.enabled; cam.classList.toggle('act', !t.enabled); cam.textContent = ''; cam.appendChild(hczIc(t.enabled ? 'video' : 'videooff')); });
    add('flip', '', 'Flip camera', () => hczFlip(c));
  }
  add('phone', 'hcz-end', 'End call', () => hczFinish(c, c.connected ? 'ended' : (c.role === 'caller' ? 'missed' : 'rejected'), true));
}
function hczShow(c) {
  hczC = c; const u = hczU;
  u.name.textContent = c.name; u.av.textContent = (c.name.trim().charAt(0) || '?').toUpperCase();
  u.root.classList.toggle('vid', c.kind === 'video'); u.root.classList.remove('conn'); u.root.classList.add('on');
  u.lv.classList.toggle('front', c.front); u.lv.srcObject = c.local || null;
  hczBar(c, c.role === 'caller' ? 'act' : 'in');
}
function hczPc(c) {
  const pc = new RTCPeerConnection(HCZ_ICE); c.pc = pc; c.rs = new MediaStream();
  c.local.getTracks().forEach((t) => pc.addTrack(t, c.local));
  pc.ontrack = (e) => {
    const add = (t) => { if (!c.rs.getTracks().includes(t)) c.rs.addTrack(t); };
    if (e.streams && e.streams[0]) e.streams[0].getTracks().forEach(add); else add(e.track);
    hczU.rv.srcObject = c.rs; const p = hczU.rv.play(); if (p && p.catch) p.catch(() => {});
  };
  pc.onicecandidate = (e) => { if (e.candidate) hczSend(c, 'ice', e.candidate.toJSON()).catch(() => {}); };
  pc.onconnectionstatechange = () => {
    const st = pc.connectionState;
    if (st === 'connected') hczConnected(c);
    else if (st === 'failed') hczFinish(c, 'ended', true, 'Connection lost');
    else if (st === 'disconnected') { clearTimeout(c.dT); c.dT = setTimeout(() => { if (hczC === c && pc.connectionState === 'disconnected') hczFinish(c, 'ended', true, 'Connection lost'); }, 8000); }
  };
}
async function hczSend(c, type, payload) {
  const { error } = await sb.from('call_signals').insert({ call_id: c.id, to_id: c.peerId, type, payload });
  if (error) throw error;
}
function hczConnected(c) {
  if (c.connected || c.done) return; c.connected = true; hczTn(false); clearTimeout(c.ringT); clearTimeout(c.dT);
  hczU.root.classList.add('conn'); c.t0 = Date.now();
  const tick = () => { const s = Math.floor((Date.now() - c.t0) / 1000); hczStatus(String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0')); };
  tick(); c.tmr = setInterval(tick, 1000);
}
async function hczFlush(c) { const q = c.ice.splice(0); for (const x of q) { try { await c.pc.addIceCandidate(x); } catch (e) {} } }
async function hczAnswer(c) {
  if (c.answered || !c.pc || !c.offer) return; c.answered = true;
  await c.pc.setRemoteDescription({ type: 'offer', sdp: String(c.offer.sdp) }); await hczFlush(c);
  const a = await c.pc.createAnswer(); await c.pc.setLocalDescription(a); await hczSend(c, 'answer', { type: a.type, sdp: a.sdp });
}
async function hczSig(c, row) {
  if (!row || c.seen.has(row.id)) return; c.seen.add(row.id);
  if (row.from_id !== c.peerId) return;
  const p = row.payload; if (!p || typeof p !== 'object') return;
  try {
    if (row.type === 'offer' && c.role === 'callee') { c.offer = p; if (c.accepted) await hczAnswer(c); }
    else if (row.type === 'answer' && c.role === 'caller' && c.pc && !c.pc.remoteDescription) { await c.pc.setRemoteDescription({ type: 'answer', sdp: String(p.sdp) }); await hczFlush(c); }
    else if (row.type === 'ice') { if (c.pc && c.pc.remoteDescription) { try { await c.pc.addIceCandidate(p); } catch (e) {} } else if (c.ice.length < 200) c.ice.push(p); }
  } catch (e) { hczFinish(c, 'ended', true, 'Call failed'); }
}
function hczSigIn(row) {
  if (!row) return; const c = hczC;
  if (c && c.id === row.call_id) { if (c.role === 'callee' && !c.accepted) c.pend.push(row); else hczSig(c, row); return; }
  let a = hczBuf.get(row.call_id); if (!a) { if (hczBuf.size >= 20) hczBuf.delete(hczBuf.keys().next().value); a = []; hczBuf.set(row.call_id, a); }
  if (a.length < 100) a.push(row);
}
async function hczStart(kind) {
  if (hczC) return; const peer = openOther;
  if (!me || !peer || peer.is_group || !peer.id) return;
  // Calls ignore presence (WhatsApp-like): ring; no answer times out.
  if (!navigator.mediaDevices || !window.RTCPeerConnection) { toast('Calls are not supported on this device'); return; }
  let stream; try { stream = await hczMedia(kind, 'user'); } catch (e) { toast(hczMediaErr(e)); return; }
  if (hczC) { stream.getTracks().forEach((t) => t.stop()); return; }
  const { data, error } = await sb.from('calls').insert({ callee_id: peer.id, kind }).select('id').single();
  if (error || !data) { stream.getTracks().forEach((t) => t.stop()); toast('Could not start the call'); return; }
  const c = hczNew(data.id, peer.id, peer.display_name || peer.username || 'Hallo user', kind, 'caller'); c.local = stream; c.cid = openCid;
  hczShow(c); hczStatus('Calling...'); hczTn(true);
  c.ringT = setTimeout(() => { if (hczC === c && !c.connected) hczFinish(c, 'missed', true, 'No answer'); }, HCZ_RING);
  try { hczPc(c); const o = await c.pc.createOffer(); await c.pc.setLocalDescription(o); await hczSend(c, 'offer', { type: o.type, sdp: o.sdp }); }
  catch (e) { hczFinish(c, 'ended', true, 'Call failed'); }
}
async function hczIncoming(r) {
  if (!r || r.status !== 'ringing' || Date.now() - new Date(r.created_at).getTime() > HCZ_RING + 15000) return;
  if (hczC) { if (hczC.id !== r.id) sb.from('calls').update({ status: 'busy', ended_at: new Date().toISOString() }).eq('id', r.id).eq('status', 'ringing').then(() => {}, () => {}); return; }
  let name = 'Hallo user';
  try { const { data } = await sb.from('profiles').select('display_name,username').eq('id', r.caller_id).maybeSingle(); if (data) name = data.display_name || data.username || name; } catch (e) {}
  if (hczC) return;
  const c = hczNew(r.id, r.caller_id, name, r.kind === 'video' ? 'video' : 'audio', 'callee');
  (hczBuf.get(r.id) || []).forEach((x) => c.pend.push(x)); hczBuf.delete(r.id);
  hczShow(c); hczStatus(c.kind === 'video' ? 'Hallo video call' : 'Hallo voice call'); hczTn(true);
  try { navigator.vibrate && navigator.vibrate([400, 200, 400]); } catch (e) {}
  c.ringT = setTimeout(() => { if (hczC === c && !c.accepted) hczFinish(c, 'missed', true); }, HCZ_RING);
}
async function hczAccept(c) {
  if (c.accepted || c.done) return; c.accepted = true; hczTn(false); hczStatus('Connecting...');
  try { c.local = await hczMedia(c.kind, 'user'); } catch (e) { toast(hczMediaErr(e)); hczFinish(c, 'rejected', true); return; }
  if (c.done) { c.local.getTracks().forEach((t) => t.stop()); return; }
  hczU.lv.srcObject = c.local; hczBar(c, 'act'); hczPc(c);
  try {
    const { data } = await sb.from('call_signals').select('id,call_id,from_id,type,payload').eq('call_id', c.id).eq('to_id', me.id).order('id');
    (data || []).forEach((r) => c.pend.push(r));
    for (const r of c.pend.splice(0)) await hczSig(c, r);
    const { error } = await sb.from('calls').update({ status: 'accepted', answered_at: new Date().toISOString() }).eq('id', c.id).eq('status', 'ringing');
    if (error) throw error;
  } catch (e) { hczFinish(c, 'ended', true, 'Call failed'); }
}
async function hczFlip(c) {
  try {
    const s = await hczMedia('video', c.front ? 'environment' : 'user'); const nt = s.getVideoTracks()[0];
    const sender = c.pc.getSenders().find((x) => x.track && x.track.kind === 'video'); if (sender) await sender.replaceTrack(nt);
    c.local.getVideoTracks().forEach((t) => { c.local.removeTrack(t); t.stop(); }); c.local.addTrack(nt);
    s.getAudioTracks().forEach((t) => t.stop()); c.front = !c.front; hczU.lv.classList.toggle('front', c.front); hczU.lv.srcObject = c.local;
  } catch (e) { toast('Could not switch the camera'); }
}
function hczFinish(c, status, notify, msg) {
  if (!c || c.done) return; c.done = true;
  clearTimeout(c.ringT); clearTimeout(c.dT); clearInterval(c.tmr); hczTn(false);
  if (notify) sb.from('calls').update({ status, ended_at: new Date().toISOString() }).eq('id', c.id).in('status', ['ringing', 'accepted']).then(() => {}, () => {});
  if (c.role === 'caller' && !c.carded) { c.carded = true; hczCard(c, c.connected ? 'ended' : status === 'rejected' ? 'declined' : 'missed', c.connected ? Math.floor((Date.now() - c.t0) / 1000) : 0); }
  try { c.pc && c.pc.close(); } catch (e) {}
  if (c.local) c.local.getTracks().forEach((t) => t.stop());
  hczU.rv.srcObject = null; hczU.lv.srcObject = null;
  hczStatus(msg || (status === 'rejected' ? 'Call declined' : status === 'busy' ? 'User is busy' : status === 'missed' ? 'No answer' : 'Call ended'));
  setTimeout(() => { if (hczC === c) { hczC = null; hczU.root.classList.remove('on', 'vid', 'conn'); } }, 1500);
}
function hczUpd(r) {
  const c = hczC; if (!c || !r || r.id !== c.id) return;
  if (r.status === 'accepted' && c.role === 'caller') { hczTn(false); clearTimeout(c.ringT); hczStatus('Connecting...'); }
  else if (['rejected', 'ended', 'missed', 'busy'].includes(r.status)) hczFinish(c, r.status, false);
}
function hczSub() {
  if (hczCh || !me) return; const id = me.id; hczChId = id;
  hczCh = sb.channel('hallo-calls-' + id)
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'calls', filter: 'callee_id=eq.' + id }, (p) => hczIncoming(p.new))
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'calls', filter: 'callee_id=eq.' + id }, (p) => hczUpd(p.new))
    .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'calls', filter: 'caller_id=eq.' + id }, (p) => hczUpd(p.new))
    .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'call_signals', filter: 'to_id=eq.' + id }, (p) => hczSigIn(p.new))
    .subscribe();
  hczPoll();
}
function hczPoll() { // also runs when the app comes back to the foreground (e.g. tapped from a call push)
  if (!me || hczC) return;
  sb.from('calls').select('*').eq('callee_id', me.id).eq('status', 'ringing').gte('created_at', new Date(Date.now() - 40000).toISOString()).limit(1).then((r) => { if (r.data && r.data[0]) hczIncoming(r.data[0]); }, () => {});
}
const HCZ_PFX = String.fromCharCode(9742) + 'C|';
function hczParse(b) {
  if (typeof b !== 'string' || b.indexOf(HCZ_PFX) !== 0) return null;
  const h = b.split('|'); const k = h[1] === 'video' ? 'video' : 'audio';
  const st = ['ended', 'missed', 'declined'].includes(h[2]) ? h[2] : 'missed';
  const sec = Math.max(0, parseInt(h[3], 10) || 0);
  const label = k === 'video' ? 'Video call' : 'Voice call';
  const sub = st === 'ended' ? String(Math.floor(sec / 60)).padStart(2, '0') + ':' + String(sec % 60).padStart(2, '0') : st === 'declined' ? 'Declined' : 'No answer';
  return { id: 'call', kind: k, status: st, label, sub, text: label + ' - ' + sub };
}
function hczCardHtml(f) { // values come from a whitelist, never raw message text
  return '<div class="hcz-card"><span class="hcz-ci' + (f.status === 'ended' ? '' : ' miss') + '">' + HCZ_IC[f.kind === 'video' ? 'video' : 'phone'] + '</span><span class="hcz-ct"><b>' + f.label + '</b><small>' + f.sub + '</small></span></div>';
}
function hczWrap() {
  const op = window.fxParse, oh = window.fxHtml;
  if (typeof op === 'function') window.fxParse = (b) => hczParse(b) || op(b);
  if (typeof oh === 'function') window.fxHtml = (f, m, c) => (f && f.id === 'call' ? hczCardHtml(f) : oh(f, m, c));
  if (openCid) renderMessages(openCid);
}
function hczCard(c, status, secs) {
  if (!c.cid || String(c.cid).indexOf('p_') === 0) return;
  queue({ id: crypto.randomUUID(), conversation_id: c.cid, body: HCZ_PFX + c.kind + '|' + status + '|' + secs }).catch(() => {});
}
function hczOffline(peer, kind) {
  const c = hczNew(null, peer.id, peer.display_name || peer.username || 'Hallo user', kind, 'caller'); c.cid = openCid; c.done = true;
  hczShow(c); hczU.bar.textContent = ''; hczStatus('User is offline'); hczCard(c, 'missed', 0);
  setTimeout(() => { if (hczC === c) { hczC = null; hczU.root.classList.remove('on', 'vid', 'conn'); } }, 2500);
}
function hczInit() {
  const head = document.querySelector('#hc-chat .hc-chathead'); const cb = document.getElementById('hc-cmenu-btn');
  if (!head || !cb || document.getElementById('hcz-hb')) return;
  hczBuild(); hczWrap();
  const wrap = hczEl('div'); wrap.id = 'hcz-hb';
  const mk = (ic, label, kind) => { const b = hczEl('button'); b.type = 'button'; b.setAttribute('aria-label', label); b.appendChild(hczIc(ic)); b.onclick = () => hczStart(kind); wrap.appendChild(b); };
  mk('hphone', 'Voice call', 'audio'); mk('hvideo', 'Video call', 'video');
  head.insertBefore(wrap, cb);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) hczPoll(); });
  setInterval(() => {
    const ok = !!(me && openOther && !openOther.is_group && openOther.id && openCid);
    wrap.style.display = ok ? 'flex' : 'none'; cb.style.marginLeft = ok ? '4px' : 'auto'; const ps = document.getElementById('hc-peer-sub'); if (ps) ps.style.marginRight = ok ? '-126px' : '0';
    if (me) { if (hczCh && hczChId !== me.id) { sb.removeChannel(hczCh); hczCh = null; } hczSub(); }
  }, 1000);
}
function subscribe() {
if (channel) return;
askNotifyOnce();
channel = sb.channel('hallo-msgs', { config: { presence: { key: me.id } } })
.on('postgres_changes', { event: '*', schema: 'public', table: 'device_blocks', filter: 'user_id=eq.' + me.id }, (p) => { if (p.new && p.new.device_id === deviceId()) window.forceLogoutHere(); })
.on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'messages' }, async (payload) => {
const m = payload.new;
await put('messages', m);
if (m.sender_id !== me.id) { const g = goneSet(); if (g.delete(m.conversation_id)) { try { localStorage.setItem('hc-gone', JSON.stringify([...g])); } catch (e) {} } }
if (m.kind === 'nudge' && m.sender_id !== me.id && flag('hc-nudge') !== '0') {
if (getSet().vibrate && navigator.vibrate) navigator.vibrate([300, 150, 300, 150, 500]);
toast('👋 Nudge aaya');
}
if (m.image_path && m.sender_id !== me.id) maybePhotoNotice();
if (m.sender_id !== me.id) {
await sb.rpc('mark_delivered', { p_cid: m.conversation_id });if (flag('hc-keeparch') !== '1' && isArch(m.conversation_id)) setFlag('hc-arch:' + m.conversation_id, null);
if (m.conversation_id === openCid && !document.hidden && meProfile.read_receipts !== false) await sb.rpc('mark_read', { p_cid: openCid });
if (m.conversation_id !== openCid || document.hidden) { showBrowserNotice(m); inAppBanner(m); if (document.hidden) titleBadge(); }
}
{ const c = convs.find((x) => x.id === m.conversation_id);
if (c) { c.last = m; if (m.sender_id !== me.id && m.conversation_id !== openCid) c.unread = (c.unread || 0) + 1; convs.sort((a, b) => new Date(b.last?.created_at || 0) - new Date(a.last?.created_at || 0)); renderList(); } }
if (m.conversation_id === openCid) renderMessages(openCid);
loadConvs();
})
.on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'messages' }, async (payload) => {
const m = payload.new;
await put('messages', m);
if (m.conversation_id === openCid) renderMessages(openCid);
})
.on('postgres_changes', { event: '*', schema: 'public', table: 'message_reactions' }, async (p) => {

if (openCid) { await loadRxn(openCid); renderMessages(openCid); }
try {
const r = p.new;
if ((p.eventType === 'INSERT' || p.eventType === 'UPDATE') && r && r.user_id !== me.id) {
const m = await getOne('messages', r.message_id);
if (m) {
const cv = convs.find((x) => x.id === m.conversation_id);
const nm = cv ? (cv.other.display_name || cv.other.username || 'Someone') : 'Someone';
const pv = m.image_path && !m.body ? '\uD83D\uDDBC Photo' : (fxPlain(m.body) || 'message');
const txt = nm.split(' ')[0] + ' reacted ' + r.emoji + ' to "' + String(pv).slice(0, 60) + '"';
const fake = { id: 'rx' + r.message_id + r.emoji, conversation_id: m.conversation_id, sender_id: r.user_id, body: txt };
inAppBanner(fake);
if (document.hidden) showBrowserNotice(fake);
}
}
} catch (e) {}
})
.on('broadcast', { event: 'typing' }, (p) => {
if (p.payload.cid !== openCid) return;
typingFor = Date.now();
updatePeerSub();
setTimeout(() => { if (typingFor && Date.now() - typingFor >= 2900) { typingFor = null; updatePeerSub(); } }, 3000);
})
.on('presence', { event: 'sync' }, () => { { const ps = channel.presenceState(); onlineIds = new Set(Object.keys(ps).filter(k => (ps[k] || []).some(x => !x.hide))); peerCid = {}; for (const k of onlineIds) { const m = (ps[k] || []).map((x) => x.cid).filter(Boolean); peerCid[k] = m.length ? m[m.length - 1] : null; } } updatePeerSub(); })
.subscribe(async (status) => { if (status === 'SUBSCRIBED') trackedCid = openCid || null; await channel.track({ at: Date.now(), cid: trackedCid, hide: meProfile?.show_last_seen === false }); });
}
const st = document.createElement('style');
st.textContent = '.hc-q{border-left:3px solid #7aa;padding:4px 8px;margin-bottom:4px;font-size:13px;opacity:.8;background:rgba(0,0,0,.05);border-radius:6px}' +
'#hc-msgs .hc-b:has(.hc-rx){position:relative;overflow:visible!important}#hc-msgs .hc-msgrow:has(.hc-rx){margin-bottom:18px}.hc-rx{position:absolute;bottom:-14px;right:10px;margin:0;z-index:2;font-size:13px;line-height:1.4;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.3);display:inline-block;padding:1px 7px;border-radius:12px}.hc-b:not(.me) .hc-rx{right:auto;left:10px}body.hc-dark .hc-rx{background:#202c33;color:#fff}' +
'#hc-replybar{display:none;align-items:center;justify-content:space-between;gap:8px;padding:6px 10px;background:#eef;font-size:13px}' +
'body.hc-dark #hc-replybar{background:#202c33;color:#e9edef}' +
'body.hc-dark #hc-replybar button{color:#e9edef}' +
'#hc-replybar button{border:none;background:none;font-size:16px;cursor:pointer}.hc-rbt{overflow:hidden;white-space:nowrap;text-overflow:ellipsis}' +
'#hc-act{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.35);display:flex;align-items:flex-end;justify-content:center}' +
'.hc-sheet{background:#fff;color:#111;width:100%;max-width:480px;border-radius:16px 16px 0 0;padding:12px;display:flex;flex-direction:column;gap:6px}' +
'.hc-erow{display:flex;justify-content:space-around;font-size:26px;padding-bottom:6px}.hc-erow button{background:none;border:none;cursor:pointer}' +
'.hc-sbtn{padding:12px;border:none;background:#f3f3f3;border-radius:10px;font-size:15px;cursor:pointer}#hc-settings .hc-sbtn.danger { color:#d32f2f }body.hc-dark #hc-settings .hc-sbtn.danger { color:#ff6b6b }';
document.head.appendChild(st);
let pressT = null;
let lastNudge = 0;
async function sendNudge() {
if (!openCid || !navigator.onLine) return;
if (Date.now() - lastNudge < 30000) { toast('Send nudge after a moment'); return; }
try {
const { data: pr, error: pe } = await sb.from('profiles').select('allow_nudge').eq('id', openOther.id).maybeSingle();
if (!pe && pr && pr.allow_nudge === false) { showPop((openOther.display_name || openOther.username) + ' has turned off nudges. Your nudge was not delivered.', false); return; }
} catch (e) {}
lastNudge = Date.now();
const { error } = await sb.from('messages').insert({ id: crypto.randomUUID(), conversation_id: openCid, sender_id: me.id, kind: 'nudge', body: null });
if (error) toast('Nudge not sent');
}
mw.addEventListener('dblclick', (e) => { if (e.target.closest('a')) return; if (e.target.closest('.hc-b[data-mid]')) sendNudge(); });
mw.addEventListener('click', (e) => { const c = e.target.closest('.hc-rx'); if (!c) return; const bb = c.closest('.hc-b[data-mid]'); if (!bb) return; const mine = (rxn[bb.dataset.mid] || []).find((r) => r.user_id === me.id); if (mine) { e.stopPropagation(); toggleRx(bb.dataset.mid, mine.emoji); } }, true);
const rxNameCache = {};
async function rxName(uid) {
  if (uid === me.id) return 'You';
  const peerEl = document.getElementById('hc-peer');
  if (peerEl && peerEl.textContent.trim()) return peerEl.textContent.trim();
  if (rxNameCache[uid]) return rxNameCache[uid];
  let n = 'User';
  try {
    const { data } = await sb.from('profiles').select('displayname,username').eq('id', uid).maybeSingle();
    if (data) n = data.displayname || data.username || n;
  } catch (e) {}
  return (rxNameCache[uid] = n);
}
async function hcRxSheet(mid) {
  document.getElementById('hc-rxsheet')?.remove();
  const list = (rxn[mid] || []).slice();
  let filter = 'all';
  const wrap = document.createElement('div');
  wrap.id = 'hc-rxsheet';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:100040;background:rgba(0,0,0,.35);display:flex;align-items:flex-end;justify-content:center';
  const sheet = document.createElement('div');
  sheet.style.cssText = 'background:#fff;width:100%;max-width:480px;border-radius:16px 16px 0 0;padding:14px 16px 20px;max-height:70vh;overflow-y:auto;color:#111;font-family:Poppins,system-ui,sans-serif';
  wrap.appendChild(sheet);
  document.body.appendChild(wrap);
  wrap.onclick = (e) => { if (e.target === wrap) wrap.remove(); };
  const box = (css, text) => { const d = document.createElement('div'); d.style.cssText = css; if (text != null) d.textContent = text; return d; };
  const chip = (label, key, n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label + ' ' + n;
    b.style.cssText = 'border:0;border-radius:20px;padding:8px 14px;font-size:15px;cursor:pointer;white-space:nowrap;background:' + (filter === key ? '#1ca7e8;color:#fff' : '#f0f2f5;color:#111');
    b.onclick = () => { filter = key; render(); };
    return b;
  };
  const render = async () => {
    sheet.textContent = '';
    sheet.appendChild(box('font-weight:600;font-size:16px;margin-bottom:10px', list.length + (list.length === 1 ? ' reaction' : ' reactions')));
    const counts = {};
    list.forEach((r) => { counts[r.emoji] = (counts[r.emoji] || 0) + 1; });
    const chips = box('display:flex;gap:8px;overflow-x:auto;margin-bottom:12px');
    chips.appendChild(chip('All', 'all', list.length));
    Object.keys(counts).forEach((em) => chips.appendChild(chip(em, em, counts[em])));
    sheet.appendChild(chips);
    for (const r of list.filter((x) => filter === 'all' || x.emoji === filter)) {
      const row = box('display:flex;align-items:center;gap:12px;padding:8px 0');
      const name = await rxName(r.user_id);
      const av = box('width:44px;height:44px;border-radius:50%;background:#1ca7e8;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:600', name.charAt(0).toUpperCase());
      const txt = box('flex:1');
      txt.appendChild(box('font-size:16px;font-weight:600', name));
      if (r.user_id === me.id) {
        txt.appendChild(box('font-size:13px;color:#6a7686', 'Tap to remove'));
        row.style.cursor = 'pointer';
        row.onclick = async () => { wrap.remove(); await toggleRx(mid, r.emoji); };
      }
      row.appendChild(av);
      row.appendChild(txt);
      row.appendChild(box('font-size:22px', r.emoji));
      sheet.appendChild(row);
    }
  };
  render();
}
if (!window.__rxSheetInit) {
  window.__rxSheetInit = true;
  document.addEventListener('click', (e) => {
    const c = e.target.closest('.hc-rx');
    if (!c) return;
    const bb = c.closest('.hc-b[data-mid]');
    if (!bb) return;
    e.stopPropagation();
    e.preventDefault();
    hcRxSheet(bb.dataset.mid);
  }, true);
}
function hcReactPop(b) {
  const mid = b.dataset.mid;
  document.getElementById('hc-rpop')?.remove();
  document.getElementById('hc-rpanel')?.remove();
  if (!msgSel.has(mid)) selectMsg(mid);
  const KEY = 'hc_quick_rx';
  let quick;
  try { quick = JSON.parse(localStorage.getItem(KEY) || 'null'); } catch (e) { quick = null; }
  if (!Array.isArray(quick) || quick.length !== 5) quick = EMOJIS.slice(0, 5);
  const FULL = Array.from({ length: 80 }, (_, i) => String.fromCodePoint(0x1F600 + i)).concat(
    [0x1F44D,0x1F44E,0x1F44F,0x1F64C,0x1F64F,0x1F44C,0x1F4AA,0x1F525,0x1F389,0x1F4AF,0x1F494,0x1F497,0x1F31F,0x2B50,0x1F680,0x1F382,0x1F381,0x1F339,0x1F436,0x1F431].map((c) => String.fromCodePoint(c)));
  const ITEM = 'border:0;background:none;font-size:22px;padding:4px;cursor:pointer';
  const o = document.createElement('div');
  o.id = 'hc-rpop';
  o.style.cssText = 'position:fixed;inset:0;z-index:100020;pointer-events:none';
  const bar = document.createElement('div');
  bar.style.cssText = 'position:absolute;display:flex;align-items:center;gap:2px;background:#fff;border-radius:28px;padding:6px 8px;box-shadow:0 4px 18px rgba(0,0,0,.25);pointer-events:auto';
  const panel = document.createElement('div');
  panel.id = 'hc-rpanel';
  panel.style.cssText = 'position:fixed;left:8px;right:8px;bottom:72px;z-index:100021;background:#fff;border-radius:18px;padding:10px;display:grid;grid-template-columns:repeat(8,1fr);gap:4px;max-height:260px;overflow-y:auto;box-shadow:0 6px 24px rgba(0,0,0,.25);pointer-events:auto';
  let mode = 'react', slot = -1, timer = null, held = false;
  const place = () => {
    const live = document.querySelector('.hc-b[data-mid="' + mid + '"]') || b;
    const r = live.getBoundingClientRect(), bw = bar.offsetWidth, bh = bar.offsetHeight;
    let top = r.top - bh - 8; if (top < 64) top = r.bottom + 8;
    bar.style.top = top + 'px';
    bar.style.left = Math.max(8, Math.min(innerWidth - bw - 8, r.left + r.width / 2 - bw / 2)) + 'px';
  };
  const closeAll = () => { o.remove(); panel.remove(); document.removeEventListener('pointerdown', onDown, true); };
  const item = (em, fn) => {
    const x = document.createElement('button');
    x.type = 'button';
    x.textContent = em;
    x.style.cssText = ITEM;
    x.onclick = (e) => { e.stopPropagation(); fn(); };
    return x;
  };
  const pick = (em) => {
    if (mode === 'replace') { quick[slot] = em; localStorage.setItem(KEY, JSON.stringify(quick)); panel.remove(); renderBar(); return; }
    closeAll(); toggleRx(mid, em);
  };
  const openPanel = (m) => {
    mode = m;
    panel.innerHTML = '';
    FULL.forEach((em) => panel.appendChild(item(em, () => pick(em))));
    if (!panel.isConnected) document.body.appendChild(panel);
  };
  const renderBar = () => {
    bar.innerHTML = '';
    quick.forEach((em, i) => {
      const x = item(em, () => { if (held) { held = false; return; } closeAll(); toggleRx(mid, em); });
      x.onpointerdown = () => { held = false; clearTimeout(timer); timer = setTimeout(() => { held = true; slot = i; openPanel('replace'); }, 500); };
      x.onpointerup = () => clearTimeout(timer);
      x.onpointerleave = () => clearTimeout(timer);
      bar.appendChild(x);
    });
    const plus = document.createElement('button');
    plus.type = 'button';
    plus.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#e5e7eb"/><path d="M12 7v10M7 12h10" stroke="#111" stroke-width="2" stroke-linecap="round"/></svg>';
    plus.style.cssText = 'border:0;background:none;padding:4px;cursor:pointer;display:flex;align-items:center';
    plus.onclick = (e) => { e.stopPropagation(); openPanel('react'); };
    bar.appendChild(plus);
    place();
  };
  const onDown = (e) => { if (!bar.contains(e.target) && !panel.contains(e.target)) closeAll(); };
  o.appendChild(bar);
  document.body.appendChild(o);
  renderBar();
  setTimeout(() => document.addEventListener('pointerdown', onDown, true), 0);
}
const pressStart = (e) => {
const row = e.target.closest('.hc-msgrow'); const b = row ? row.querySelector('.hc-b[data-mid]') : null;
if (!b || msgSel.size) return;
clearTimeout(pressT); const pp = e.touches ? e.touches[0] : e; mw._px = pp.clientX; mw._py = pp.clientY;
pressT = setTimeout(() => { msgSuppress = Date.now() + 700; try { navigator.vibrate && navigator.vibrate(12); } catch (x) {} hcReactPop(b); }, 450);
};
const pressEnd = () => clearTimeout(pressT); const pressMove = (e) => { const pp = e.touches ? e.touches[0] : e; if (!pp || Math.abs(pp.clientX - (mw._px || 0)) > 10 || Math.abs(pp.clientY - (mw._py || 0)) > 10) pressEnd(); };
mw.addEventListener('touchstart', pressStart, { passive: true });
mw.addEventListener('touchend', pressEnd);
mw.addEventListener('touchmove', pressMove, { passive: true });
mw.addEventListener('mousedown', pressStart);
mw.addEventListener('mouseup', pressEnd);
mw.addEventListener('mouseleave', pressEnd); mw.addEventListener('mousemove', pressMove); mw.addEventListener('dragstart', (e) => e.preventDefault());
mw.addEventListener('contextmenu', (e) => { if (e.target.closest('.hc-b[data-mid]')) e.preventDefault(); });
// ---------- Selection mode (long press) + back handling ----------
const IC = {
x: '<path d="M6 6l12 12M18 6L6 18"/>',
block: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
del: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
bell: '<path d="M6 17h12l-1.5-2V10a4.5 4.5 0 0 0-9 0v5zM10 20h4"/><path d="M4 4l16 16"/>',
hide: '<path d="M3 12s3.5-6 9-6 9 6 9 6-3.5 6-9 6-9-6-9-6z"/><circle cx="12" cy="12" r="2.5"/><path d="M4 4l16 16"/>',
arch: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11h14V8M10 12h4"/>',
arch0: '<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11h14V8M10 12h4"/>',
dots: '<circle cx="12" cy="5" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="12" cy="19" r="1.6"/>'
};
const svg = (k) => '<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' + IC[k] + '</svg>';
IC.reply = '<path d="M9 14L4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 6 6v3"/>';
IC.fwd = '<path d="M15 14l5-5-5-5"/><path d="M20 9H10a6 6 0 0 0-6 6v3"/>';
IC.star = '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>';
const msgSel = new Set();
let msgSuppress = 0;
const msgStyle = document.createElement('style');
msgStyle.textContent = '#hc-msgbar{display:none;align-items:center;gap:2px;background:#1ca7e8;color:#fff;padding:10px 8px}#hc #hc-msgbar button{background:none;border:0;padding:8px;border-radius:50%;cursor:pointer;line-height:0}#hc-chat.hc-msel .hc-chathead{display:none !important}#hc #hc-msgs .hc-msgrow:has(.hc-msel-b){background:rgba(28,167,232,.25)}#hc-msgs .hc-b{touch-action:pan-y}#hc .hc-strep{display:flex;gap:8px;align-items:center;background:rgba(28,167,232,.16);border-left:4px solid #1ca7e8;border-radius:10px;padding:6px 8px;margin-bottom:6px;cursor:pointer}#hc .hc-strep-ic{width:34px;height:34px;border-radius:8px;background:#1ca7e8;color:#fff;display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:700;flex:0 0 34px}#hc .hc-strep-t{display:flex;flex-direction:column;min-width:0}#hc .hc-strep-t b{font-size:12px;color:#1c8fc4}#hc .hc-b.me .hc-strep-t b,body.hc-dark #hc .hc-strep-t b{color:#9fdcff}#hc .hc-strep-t span{font-size:13px;opacity:.9;overflow:hidden;white-space:nowrap;text-overflow:ellipsis;max-width:220px}#hc-delstrip{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 14px;background:#263238;color:#fff;font-size:14px;animation:hcpop .2s ease}#hc-delstrip .ds-r{display:flex;align-items:center;gap:12px;white-space:nowrap}#hc-delstrip button{background:none;border:0;color:#4fc3f7;font-weight:800;font-size:15px;cursor:pointer;padding:4px 6px}';
document.head.appendChild(msgStyle);
const msgBar = document.createElement('div');
msgBar.id = 'hc-msgbar';
const mbX = selAct('x'), mbRep = selAct('reply'), mbStar = selAct('star'), mbDel = selAct('del'), mbFwd = selAct('fwd'), mbMore = selAct('dots');
const mbCnt = document.createElement('span'); mbCnt.className = 'hc-selcnt'; mbCnt.style.cssText = 'flex:1;font-size:19px;font-weight:700;padding-left:4px';
msgBar.append(mbX, mbCnt, mbRep, mbStar, mbDel, mbFwd, mbMore);
$('hc-chat').insertBefore(msgBar, document.querySelector('#hc-chat .hc-chathead'));
function refreshMsgSel() {
const on = msgSel.size > 0;
msgBar.style.display = on ? 'flex' : 'none';
$('hc-chat').classList.toggle('hc-msel', on);
mbCnt.textContent = String(msgSel.size);
mbMore.style.display = mbRep.style.display = mbFwd.style.display = msgSel.size === 1 ? '' : 'none';
document.querySelectorAll('#hc-msgs .hc-b[data-mid]').forEach((el) => el.classList.toggle('hc-msel-b', msgSel.has(el.dataset.mid)));
}
function selectMsg(mid) {
msgSel.has(mid) ? msgSel.delete(mid) : msgSel.add(mid);
try { navigator.vibrate && navigator.vibrate(12); } catch (x) {}
refreshMsgSel();
}
new MutationObserver(() => { if (msgSel.size) refreshMsgSel(); }).observe($('hc-msgs'), { childList: true });
mw.addEventListener('click', (e) => {
if (Date.now() < msgSuppress) { e.stopPropagation(); e.preventDefault(); return; }
const b = e.target.closest('.hc-b[data-mid]');
if (msgSel.size && b) { e.stopPropagation(); e.preventDefault(); selectMsg(b.dataset.mid); }
}, true);
mbX.onclick = () => { msgSel.clear(); refreshMsgSel(); };
async function __shareMsg(m) {
try {
if (m.image_path || m.file_path) {
const { data, error } = await sb.storage.from(m.file_path ? 'chat-files' : 'chat-images').download(m.file_path || m.image_path);
if (error || !data) throw new Error('download');
const f = new File([data], m.file_name || 'photo.jpg', { type: m.file_type || data.type || 'image/jpeg' });
if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f] }); return; }
} else if (m.body && navigator.share) { await navigator.share({ text: fxPlain(m.body) }); return; }
toast('Share is not supported here');
} catch (e) { if (!e || e.name !== 'AbortError') toast('Share failed'); }
}
function __msgMenu(m) {
const old = document.getElementById('hc-dd'); if (old) old.remove();
const mine = m.sender_id === me.id;
const o = document.createElement('div'); o.id = 'hc-dd';
o.style.cssText = 'position:fixed;inset:0;z-index:100250';
const menu = document.createElement('div');
menu.style.cssText = 'position:absolute;top:56px;right:8px;min-width:230px;max-width:calc(100vw - 16px);background:#fff;color:#111;border-radius:14px;padding:6px 0;box-shadow:0 6px 22px rgba(0,0,0,.3);font-family:Poppins,system-ui,sans-serif;animation:hcpop .15s ease';
menu.onclick = (e) => e.stopPropagation();
const close = () => o.remove();
const item = (t, fn) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = t; b.style.cssText = 'display:block;width:100%;text-align:left;background:none;border:0;padding:12px 16px;font-size:15px;color:#111;font-family:inherit;cursor:pointer'; b.onclick = (e) => { e.stopPropagation(); close(); fn(); }; menu.appendChild(b); };
if (!m.deleted_at) {
const row = document.createElement('div'); row.style.cssText = 'display:flex;justify-content:space-around;padding:6px 8px 8px;border-bottom:1px solid #e3eef5';
EMOJIS.forEach((em) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = em; b.style.cssText = 'background:none;border:0;font-size:22px;padding:4px;cursor:pointer'; b.onclick = (e) => { e.stopPropagation(); close(); toggleRx(m.id, em); }; row.appendChild(b); });

if (mine) item('Message info', () => showInfo(m));
if (m.body) item('Copy', () => copyText(fxPlain(m.body)));
if (m.body || m.image_path || m.file_path) item('Share', () => __shareMsg(m));
item(pinnedId(openCid) === m.id ? 'Unpin' : 'Pin', () => togglePin(m.id));
if (mine && !m.image_path && m.body) item('Edit', () => { editing = m.id; replyTo = null; $('hc-input').value = m.body; renderReplyBar(); $('hc-input').focus(); });
if ((m.edit_history || []).length) item('Edit history', () => alert(m.edit_history.map((h) => new Date(h.at).toLocaleString('en-IN') + ': ' + h.body).join('\n') + '\nNow: ' + (m.body || '')));
}
o.onclick = close; o.appendChild(menu); document.body.appendChild(o);
}
mbMore.onclick = async () => { const id = [...msgSel][0]; msgSel.clear(); refreshMsgSel(); const m = await getOne('messages', id); if (m) __msgMenu(m); };
mbRep.onclick = async () => { const id = [...msgSel][0]; msgSel.clear(); refreshMsgSel(); const m = await getOne('messages', id); if (!m || m.deleted_at) return; replyTo = { id: m.id, body: fxPlain(m.body) }; editing = null; renderReplyBar(); $('hc-input').focus(); };
mbFwd.onclick = async () => { const id = [...msgSel][0]; msgSel.clear(); refreshMsgSel(); const m = await getOne('messages', id); if (m) pickForward(m); };
mbStar.onclick = () => {
const ids = [...msgSel]; const target = !ids.every((i) => isStarred(i));
ids.forEach((i) => { if (isStarred(i) !== target) toggleStar(i); });
msgSel.clear(); refreshMsgSel(); toast(target ? 'Starred' : 'Unstarred');
};
function askDeleteHow(n, canAll, expTxt) {
return new Promise((res) => {
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,.45);z-index:100030;display:flex;align-items:center;justify-content:center;padding:20px';
const c = document.createElement('div');
c.style.cssText = 'background:#fff;border-radius:16px;padding:20px 16px 14px;max-width:320px;width:100%;box-shadow:0 14px 40px rgba(0,0,0,.3);font-family:Poppins,system-ui,sans-serif;color:#111;animation:hcpop .2s ease';
const t = document.createElement('div'); t.textContent = 'Delete ' + (n > 1 ? n + ' messages?' : 'message?'); t.style.cssText = 'font-size:17px;font-weight:700;text-align:center;margin-bottom:14px';
c.appendChild(t);
const mk = (l, v, bg, col) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = l; b.style.cssText = 'display:block;width:100%;border:0;border-radius:999px;padding:13px;margin-bottom:8px;font-size:15px;font-weight:700;cursor:pointer;background:' + bg + ';color:' + col; b.onclick = () => { o.remove(); res(v); }; c.appendChild(b); };
mk('Delete for me', 'me', '#fdecea', '#d32f2f');
if (canAll) { mk('Delete for everyone', 'all', '#fdecea', '#d32f2f'); if (expTxt) { const bt = c.lastChild; bt.textContent = ''; bt.style.padding = '9px 13px 5px'; const l1 = document.createElement('div'); l1.textContent = 'Delete for everyone'; const l2 = document.createElement('div'); l2.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:4px;font-size:11px;font-weight:500;margin-top:2px;opacity:.9'; const sv = document.createElementNS('http://www.w3.org/2000/svg','svg'); sv.setAttribute('viewBox','0 0 24 24'); sv.setAttribute('width','12'); sv.setAttribute('height','12'); sv.setAttribute('fill','none'); sv.setAttribute('stroke','#d32f2f'); sv.setAttribute('stroke-width','2.4'); sv.setAttribute('stroke-linecap','round'); const ci = document.createElementNS('http://www.w3.org/2000/svg','circle'); ci.setAttribute('cx','12'); ci.setAttribute('cy','12'); ci.setAttribute('r','9'); const pl = document.createElementNS('http://www.w3.org/2000/svg','path'); pl.setAttribute('d','M12 7v5l3 2'); sv.append(ci, pl); const tx = document.createElement('span'); tx.textContent = 'till ' + expTxt; l2.append(sv, tx); bt.append(l1, l2); } }
mk('Cancel', null, '#eef3f6', '#334');
o.onclick = (e) => { if (e.target === o) { o.remove(); res(null); } };
o.appendChild(c); document.body.appendChild(o);
});
}
let delJob = null;
function commitDel() {
if (!delJob) return;
const j = delJob; delJob = null; clearInterval(j.t);
const st = document.getElementById('hc-delstrip'); if (st) st.remove();
(async () => {
if (j.how === 'me') {
const set = hiddenSet(); j.ids.forEach((i) => set.add(i));
try { localStorage.setItem('hc-hidden', JSON.stringify([...set])); } catch (x) {}
} else { for (const id of j.ids) await deleteMsg(id); }
j.ids.forEach((i) => pendHide.delete(i));
if (openCid) renderMessages(openCid);
})();
}
function startDel(ids, how) {
commitDel();
ids.forEach((i) => pendHide.add(i));
if (openCid) renderMessages(openCid);
const st = document.createElement('div'); st.id = 'hc-delstrip';
const l = document.createElement('span'); l.textContent = ids.length + ' message' + (ids.length > 1 ? 's' : '') + ' will be deleted';
const r = document.createElement('div'); r.className = 'ds-r';
const cap = document.createElement('span'); let n = 5;
const setCap = () => { cap.textContent = 'Deleting message in ' + n + 's'; };
setCap();
const u = document.createElement('button'); u.type = 'button'; u.textContent = 'UNDO';
r.append(cap, u); st.append(l, r);
const rb = document.getElementById('hc-replybar');
(rb || $('hc-compose')).before(st);
const job = { ids, how, t: null };
job.t = setInterval(() => { n--; if (n <= 0) { commitDel(); } else setCap(); }, 1000);
delJob = job;
u.onclick = () => {
if (delJob !== job) return;
clearInterval(job.t); delJob = null; st.remove();
ids.forEach((i) => pendHide.delete(i));
if (openCid) renderMessages(openCid);
toast('Restored');
};
}
mbDel.onclick = async () => {
const ids = [...msgSel];
const ms = await Promise.all(ids.map((i) => getOne('messages', i)));
const canAll = ms.every((m) => m && m.sender_id === me.id && !m.deleted_at && Date.now() - new Date(m.created_at) <= DEL_WINDOW);
const how = await askDeleteHow(ids.length, canAll, canAll ? new Date(Math.min(...ms.map((m) => new Date(m.created_at).getTime())) + DEL_WINDOW).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }) : '');
if (!how) return;
msgSel.clear(); refreshMsgSel();
startDel(ids, how);
};
{ let sx = 0, sy = 0, el = null, dx = 0, dir = null;
const start = (x, y, t) => { const b = t.closest && t.closest('.hc-b[data-mid]'); if (!b || msgSel.size) { el = null; return; } el = b; sx = x; sy = y; dx = 0; dir = null; };
const move = (x, y) => {
if (!el) return;
const ddx = x - sx, ddy = y - sy;
if (dir === null && (Math.abs(ddx) > 8 || Math.abs(ddy) > 8)) dir = Math.abs(ddx) > Math.abs(ddy) ? 'h' : 'v';
if (dir !== 'h') return;
clearTimeout(pressT);
try { window.getSelection().removeAllRanges(); } catch (x2) {}
dx = Math.max(0, Math.min(ddx, 90));
el.style.transition = 'none'; el.style.transform = 'translateX(' + dx + 'px)';
};
const end = async () => {
if (!el) return;
const b = el, fire = dir === 'h' && dx >= 60;
b.style.transition = 'transform .2s ease'; b.style.transform = '';
el = null; dir = null;
if (fire) {
msgSuppress = Date.now() + 400;
const m = await getOne('messages', b.dataset.mid);
if (m && !m.deleted_at) { replyTo = { id: m.id, body: fxPlain(m.body) }; editing = null; renderReplyBar(); $('hc-input').focus(); try { navigator.vibrate && navigator.vibrate(10); } catch (x3) {} }
}
};
mw.addEventListener('touchstart', (e) => start(e.touches[0].clientX, e.touches[0].clientY, e.target), { passive: true });
mw.addEventListener('touchmove', (e) => move(e.touches[0].clientX, e.touches[0].clientY), { passive: true });
mw.addEventListener('touchend', end); mw.addEventListener('touchcancel', end);
mw.addEventListener('mousedown', (e) => { if (e.button === 0) start(e.clientX, e.clientY, e.target); });
window.addEventListener('mousemove', (e) => { if (el) move(e.clientX, e.clientY); });
window.addEventListener('mouseup', end);
}
async function openStatusFor(sid, owner, snip, mine) {
if (!owner) owner = mine ? (openOther && openOther.id) : me.id;
await loadStatuses();
const list = allStatuses.filter((x) => x.user_id === owner);
let st = sid ? list.find((x) => x.id === sid) : null;
if (!st && !sid) st = list.find((x) => (x.body || '').indexOf(snip) === 0) || list.find((x) => (snip === 'Photo' && x.kind === 'image') || (snip === 'Video' && x.kind === 'video'));
if (!st) { toast('This status is no longer available'); return; }
openViewer(owner, st.id);
}
mw.addEventListener('click', (e) => {
const c = e.target.closest('.hc-strep');
if (!c || msgSel.size || Date.now() < msgSuppress) return;
e.stopPropagation();
openStatusFor(c.dataset.sid, c.dataset.sown, c.dataset.ssn, c.dataset.mine === '1');
});
const BS_NAMES = ["Clay (default)","Outline","Glass","Neon","Sticker","Candy","WhatsApp","Instagram","Telegram","Messenger","iMessage","Signal","Snapchat","Viber","LINE","Discord"];
function applyBStyle(n) {
for (let i = 0; i < BS_NAMES.length; i++) document.body.classList.remove('hc-bs' + i);
if (n > 0) document.body.classList.add('hc-bs' + n);
}
{ const R = [];
const B = (n) => 'html body.hc-bs' + n + ' #hc .hc-b:not(.hc-ckb)';
const add = (n, x, css) => R.push(B(n) + x + '{' + css + '}');
const noTail = (n) => R.push(B(n) + '::after{display:none !important}');
const AC = 'var(--hc-ac,#1ca7e8)';
add(1, '', 'background:transparent !important;box-shadow:none !important;border-radius:16px !important;color:#16222b !important'); add(1, '.me', 'border:2px solid ' + AC + ' !important'); add(1, ':not(.me)', 'border:2px solid #8a97a3 !important'); noTail(1);
R.push('html body.hc-dark.hc-bs5 #hc .hc-b:not(.hc-ckb){color:#e9edef !important}');
add(2, '', 'background:rgba(255,255,255,.14) !important;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,.7) !important;border-radius:20px !important;color:#f5f9ff !important;box-shadow:0 4px 14px rgba(0,0,0,.12) !important'); add(2, '.me', 'background:rgba(28,167,232,.38) !important'); noTail(2);
R.push('html body.hc-dark.hc-bs6 #hc .hc-b:not(.hc-ckb){color:#e9edef !important;background:rgba(255,255,255,.12) !important}');
add(3, '', 'background:rgba(8,12,20,.85) !important;color:#fff !important;border-radius:14px !important'); add(3, '.me', 'border:2px solid ' + AC + ' !important;box-shadow:0 0 12px ' + AC + ' !important'); add(3, ':not(.me)', 'border:2px solid #ff4ecd !important;box-shadow:0 0 12px #ff4ecd !important'); noTail(3);
add(4, '', 'background:#fff !important;color:#111 !important;border:2px solid #111 !important;border-radius:14px !important;box-shadow:3px 3px 0 #111 !important'); add(4, '.me', 'background:#ffe066 !important'); noTail(4);
add(5, '', 'border-radius:24px !important;box-shadow:0 3px 8px rgba(0,0,0,.1) !important'); add(5, '.me', 'background:#ffd1e8 !important;color:#5a1a3c !important'); add(5, ':not(.me)', 'background:#d4f1ff !important;color:#0f3a52 !important');
const D = (n) => 'html body.hc-dark.hc-bs' + n + ' #hc .hc-b:not(.hc-ckb)';
const app = (n, me, other, rad, meR, otR, tail, darkOther, dkOtherTxt) => {
add(n, '', 'box-shadow:0 1px 1px rgba(0,0,0,.13) !important;border-radius:' + rad + ' !important');
add(n, '.me', 'background:' + me[0] + ' !important;color:' + me[1] + ' !important' + (meR ? ';border-bottom-right-radius:' + meR + ' !important' : ''));
add(n, ':not(.me)', 'background:' + other[0] + ' !important;color:' + other[1] + ' !important' + (otR ? ';border-bottom-left-radius:' + otR + ' !important' : ''));
if (!tail) noTail(n);
if (darkOther) R.push(D(n) + ':not(.me){background:' + darkOther + ' !important;color:' + (dkOtherTxt || '#e9edef') + ' !important}');
};
app(6, ['#d9fdd3', '#111b21'], ['#ffffff', '#111b21'], '8px', '', '', true, '#202c33');
R.push(D(6) + '.me{background:#005c4b !important;color:#e9edef !important}');
app(7, ['linear-gradient(135deg,#7b3ff2,#c13584 60%,#f56040)', '#fff'], ['#efefef', '#111'], '22px', '4px', '4px', false, '#262626', '#f5f5f5');
app(8, ['#effdde', '#0b1e12'], ['#ffffff', '#111'], '12px', '4px', '4px', true, '#182533', '#f1f5f9');
R.push(D(8) + '.me{background:#2b5278 !important;color:#fff !important}');
app(9, ['linear-gradient(180deg,#0099ff,#0066ff)', '#fff'], ['#e4e6eb', '#050505'], '20px', '4px', '4px', false, '#3a3b3c', '#e4e6eb');
app(10, ['#0b84fe', '#fff'], ['#e9e9eb', '#000'], '19px', '4px', '4px', true, '#26262a', '#fff');
app(11, ['#3a76f0', '#fff'], ['#e9e9e9', '#1b1b1b'], '18px', '5px', '5px', false, '#2c2c2c', '#eee');
add(12, '', 'background:#fff !important;color:#111 !important;border-radius:6px !important;box-shadow:none !important'); add(12, '.me', 'border-left:4px solid #0eadff !important'); add(12, ':not(.me)', 'border-left:4px solid #ff4b5c !important'); noTail(12);
R.push(D(16) + '{background:#1f1f1f !important;color:#f2f2f2 !important}');
app(17, ['#7360f2', '#fff'], ['#ffffff', '#222'], '16px', '', '', true, '#2a2640', '#eee');
app(18, ['#8de055', '#103005'], ['#ffffff', '#222'], '18px', '', '', true, '#2f3338', '#eee');
add(15, '', 'background:transparent !important;box-shadow:none !important;border-radius:4px !important;color:#e6e8eb !important;border-left:3px solid #5865f2 !important'); add(15, '.me', 'border-left-color:#3ba55d !important;background:rgba(59,165,93,.12) !important'); add(15, ':not(.me)', 'background:rgba(88,101,242,.10) !important'); noTail(15);
R.push(D(19) + '{color:#dbdee1 !important}');
R.push('body.hc-dark #hc-bsprev{background:#0b141a !important}#hc-bsprev .bs-b{border:0;border-radius:999px;padding:12px 22px;font-size:15px;font-weight:700;cursor:pointer;background:#fff;color:#14202b;box-shadow:0 3px 8px rgba(0,0,0,.2)}#hc-bsprev .bs-b.p{background:' + AC + ';color:#fff}');
const st = document.createElement('style'); st.id = 'hc-bstyle-css'; st.textContent = R.join('\n'); document.head.appendChild(st);
applyBStyle(Number(flag('hc-bstyle') || 0));
}
const selStyle = document.createElement('style');
selStyle.textContent = '#hc-selbar{display:none;align-items:center;gap:2px;background:#1ca7e8;color:#fff;padding:10px 8px}#hc-selbar.on{display:flex}#hc #hc-selbar button{background:none;border:0;padding:8px 6px;border-radius:50%;cursor:pointer;line-height:0;width:auto;height:auto;min-width:0;box-shadow:none}#hc-selbar button:active{background:rgba(255,255,255,.25)}#hc-selbar .hc-selcnt{flex:1;font-size:19px;font-weight:700;padding-left:4px}#hc .hc-selc{display:none;width:20px;height:20px;border-radius:50%;border:2px solid #9aa7b0;margin-right:8px;vertical-align:-4px;box-sizing:border-box;position:relative}#hc.hc-selmode .hc-selc{display:inline-block}#hc .hc-selc.on{background:#1ca7e8;border-color:#1ca7e8}#hc .hc-selc.on:after{content:"";position:absolute;left:5px;top:1px;width:4px;height:9px;border:solid #fff;border-width:0 2px 2px 0;transform:rotate(45deg)}#hc .hc-conv.hc-sel{background:rgba(28,167,232,.14)}.hc-conv{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}';
document.head.appendChild(selStyle);
const selBar = document.createElement('div');
selBar.id = 'hc-selbar';
$('hc-app').insertBefore(selBar, document.querySelector('#hc-app .hc-top').nextSibling);
function selAct(k) { const b = document.createElement('button'); b.type = 'button'; b.innerHTML = svg(k); b.setAttribute('aria-label', k); return b; }
const bX = selAct('x'), bBl = selAct('block'), bDel = selAct('del'), bMu = selAct('bell'), bAr = selAct('arch'), bHi = selAct('hide'), bMore = selAct('dots');
const selCnt = document.createElement('span'); selCnt.className = 'hc-selcnt';
selBar.append(bX, selCnt, bBl, bDel, bMu, bAr, bHi, bMore);
function refreshSel() {
const on = selSet.size > 0;
selBar.classList.toggle('on', on);
document.querySelector('#hc-app .hc-top').style.display = on ? 'none' : '';
$('hc').classList.toggle('hc-selmode', on);
selCnt.textContent = String(selSet.size);
renderList();
}
function toggleSel(cid) { selSet.has(cid) ? selSet.delete(cid) : selSet.add(cid); refreshSel(); syncNav(); }
function clearSel() { selSet.clear(); refreshSel(); syncNav(); }
bX.onclick = clearSel;
bMore.onclick = (e) => {
e.stopPropagation();
const old = document.getElementById('hc-selmenu'); if (old) { old.remove(); return; }
const m = document.createElement('div'); m.id = 'hc-selmenu';
m.style.cssText = 'position:fixed;top:58px;right:10px;background:#fff;color:#111;border-radius:14px;box-shadow:0 10px 30px rgba(0,0,0,.3);z-index:100040;overflow:hidden;min-width:200px;font-family:Poppins,system-ui,sans-serif';
const item = (l, fn) => { const b = document.createElement('div'); b.textContent = l; b.style.cssText = 'padding:14px 18px;font-size:15px;cursor:pointer;border-bottom:1px solid #eef1f4'; b.onclick = (ev) => { ev.stopPropagation(); m.remove(); fn(); }; m.appendChild(b); };
item('Select all', () => { document.querySelectorAll('#hc-convs .hc-conv[data-cid]').forEach((el) => selSet.add(el.dataset.cid)); refreshSel(); syncNav(); });
item(selConvs().length && selConvs().every((c) => favSet().has(c.id)) ? 'Remove from favourites' : 'Add to favourites', () => { const l = selConvs(); if (!l.length) return; const f = favSet(); const add = !l.every((c) => f.has(c.id)); l.forEach((c) => { if (add) f.add(c.id); else f.delete(c.id); }); favSave(f); clearSel(); renderList(); toast(add ? 'Added to favourites' : 'Removed from favourites'); });
item('Mark as read', async () => {
const l = selConvs(); if (!l.length) return;
let ok = 0;
for (const c of l) {
if (navigator.onLine && meProfile.read_receipts !== false) { const { error } = await sb.rpc('mark_read', { p_cid: c.id }); if (!error) ok++; }
try { await markSeen(c.id); } catch (x) {}
c.unread = 0;
}
clearSel(); toast(meProfile.read_receipts === false ? 'Marked as read on this device (read receipts are off)' : (navigator.onLine ? 'Marked as read (' + ok + '/' + l.length + ')' : 'Offline: try again online'));
});
item('Clear chats', async () => {
const l = selConvs(); if (!l.length) return;
if (!(await askConfirm('Remove all messages in ' + l.length + ' chat(s)?', 'Clear', true))) return;
const set = hiddenSet();
for (const c of l) for (const x of await getByCid(c.id)) set.add(x.id);
try { localStorage.setItem('hc-hidden', JSON.stringify([...set])); } catch (x) {}
clearSel(); toast('Chats cleared');
});
document.body.appendChild(m);
setTimeout(() => { const cl = () => { m.remove(); document.removeEventListener('click', cl); }; document.addEventListener('click', cl); }, 0);
};
const selConvs = () => [...selSet].map((id) => convs.find((c) => c.id === id)).filter(Boolean);
bBl.onclick = async () => {
const l = selConvs().filter((c) => c.other.id !== me.id);
if (!l.length) { toast('Cannot block yourself'); return; }
if (!(await askConfirm('Block ' + l.length + ' user(s)?', 'Block', true))) return;
l.forEach((c) => setFlag('hc-block:' + c.other.id, '1'));
clearSel(); toast('Blocked');
};
bDel.onclick = async () => {
const l = selConvs();
if (!l.length) return;
if (!(await askConfirm('Delete ' + l.length + ' chat(s) from the list?', 'Delete', true))) return;
for (const c of l) await deleteChatLocal(c.id);
clearSel(); toast('Deleted');
};
bMu.onclick = () => {
const l = selConvs(); if (!l.length) return;
const allMuted = l.every((c) => !!flag('hc-mute:' + c.id));
l.forEach((c) => setFlag('hc-mute:' + c.id, allMuted ? null : '1'));
clearSel(); toast(allMuted ? 'Notifications on' : 'Notifications off');
};
bAr.onclick = () => {
const l = selConvs(); if (!l.length) return;
const allArch = l.every((c) => isArch(c.id));
l.forEach((c) => setFlag('hc-arch:' + c.id, allArch ? null : '1'));
clearSel(); toast(allArch ? 'Unarchived' : 'Archived');
};
bHi.onclick = () => {
const l = selConvs(); if (!l.length) return;
const allHid = l.every((c) => isHid(c.id));
l.forEach((c) => setFlag('hc-hid:' + c.id, allHid ? null : '1'));
if (allHid && !convs.some((c) => isHid(c.id))) hidView = false;
clearSel(); toast(allHid ? 'Chats unhidden' : 'Chats hidden. Tap "Hallo Chat" to see them');
};
// long press detection
{ let t = null, sx = 0, sy = 0;
const box = $('hc-convs');
const cancel = () => { clearTimeout(t); t = null; };
box.addEventListener('touchstart', (e) => {
const el = e.target.closest('.hc-conv[data-cid]'); if (!el) return;
const p = e.touches[0]; sx = p.clientX; sy = p.clientY;
t = setTimeout(() => { t = null; lpBlock = Date.now() + 600; if (!selSet.has(el.dataset.cid)) toggleSel(el.dataset.cid); try { navigator.vibrate && navigator.vibrate(15); } catch (x) {} }, 480);
}, { passive: true });
box.addEventListener('touchmove', (e) => { const p = e.touches[0]; if (Math.abs(p.clientX - sx) > 8 || Math.abs(p.clientY - sy) > 8) cancel(); }, { passive: true });
box.addEventListener('touchend', cancel); box.addEventListener('touchcancel', cancel);
box.addEventListener('mousedown', (e) => {
if (e.button !== 0) return;
const el = e.target.closest('.hc-conv[data-cid]'); if (!el) return;
sx = e.clientX; sy = e.clientY; cancel();
t = setTimeout(() => { t = null; lpBlock = Date.now() + 600; if (!selSet.has(el.dataset.cid)) toggleSel(el.dataset.cid); }, 480);
});
box.addEventListener('mousemove', (e) => { if (t && (Math.abs(e.clientX - sx) > 8 || Math.abs(e.clientY - sy) > 8)) cancel(); });
box.addEventListener('mouseup', cancel); box.addEventListener('mouseleave', cancel);
box.addEventListener('contextmenu', (e) => { const el = e.target.closest('.hc-conv[data-cid]'); if (!el) return; e.preventDefault(); lpBlock = Date.now() + 600; if (!selSet.has(el.dataset.cid)) toggleSel(el.dataset.cid); });
}
// back button via History API
let navDepth = 0, silent = 0;
const chatEl = $('hc-chat');
const overlayEl = () => document.querySelector('#hc-dpv,#hc-ckcomp,#hc-themeprev,#hc-locsheet,#hc-act,#hc-photo,#hc-prof,#hc-mprev,#hc-aview');
const settingsOpen = () => sPanel.style.display === 'block';
const cmOpen = () => cmEl.style.display !== 'none';
const wantDepth = () => (selSet.size ? 1 : 0) + (!chatEl.classList.contains('hc-hide') ? 1 : 0) + (settingsOpen() ? 1 : 0) + (overlayEl() ? 1 : 0) + (cmOpen() ? 1 : 0);
function syncNav() {
const want = wantDepth();
while (navDepth < want) { history.pushState({ hc: 1 }, ''); navDepth++; }
while (navDepth > want) { silent++; history.back(); navDepth--; }
}
function handleBack() {
const dpv = document.getElementById('hc-dpv');
if (dpv) { dpv.remove(); return; }
const ov = overlayEl();
if (ov) { ov.remove(); return; }
if (cmOpen()) { cmEl.style.display = 'none'; return; }
if (settingsOpen()) {
const t = sPanel.querySelector('.hc-sh span');
if (t && t.textContent !== 'Settings') { const bb = sPanel.querySelector('.hc-sh button'); if (bb) bb.click(); else settingsMain(); } else closeSettings();
return;
}
if (!chatEl.classList.contains('hc-hide')) { $('hc-back').click(); return; }
if (selSet.size) clearSel();
}
setTimeout(() => { try { const tb = document.getElementById('lg-top-btn'); if (tb) tb.title = 'Back to top'; } catch (e) {} }, 1500);
(function () {
  const NAMES = { x: 'Cancel selection', block: 'Block', del: 'Delete', bell: 'Mute', arch: 'Archive', hide: 'Hide', dots: 'More options', reply: 'Reply', star: 'Star', fwd: 'Forward' };
  let tip = null, timer = 0, autoT = 0, fired = false;
  const label = (b) => { const l = (b.getAttribute('data-tip') || b.getAttribute('aria-label') || b.title || '').trim(); return l ? (NAMES[l] || l) : ''; };
  const iconOnly = (b) => { const t = (b.textContent || '').trim(); return t.length <= 2 || !!b.querySelector('svg,i,img'); };
  const hide = () => { clearTimeout(timer); clearTimeout(autoT); if (tip) { tip.remove(); tip = null; } };
  const show = (b, txt) => {
    hide();
    tip = document.createElement('div'); tip.textContent = txt; tip.setAttribute('role', 'tooltip');
    tip.style.cssText = 'position:fixed;z-index:100500;background:rgba(32,44,51,.92);color:#fff;font:500 12px Poppins,system-ui,sans-serif;padding:6px 10px;border-radius:10px;pointer-events:none;white-space:nowrap;max-width:80vw;left:-999px;top:0';
    document.body.appendChild(tip);
    const r = b.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
    let x = r.left + r.width / 2 - w / 2; x = Math.max(6, Math.min(innerWidth - w - 6, x));
    let y = r.top - h - 8; if (y < 6) y = r.bottom + 8;
    tip.style.left = x + 'px'; tip.style.top = y + 'px';
    clearTimeout(autoT); autoT = setTimeout(() => { hide(); }, 1800);
  };
  document.addEventListener('pointerdown', (e) => {
    fired = false; hide();
    const b = e.target && e.target.closest ? e.target.closest('button') : null;
    if (!b || b.id === 'hc-mic' || b.id === 'hc-send' || b.classList.contains('hc-vbtn')) return;
    const txt = label(b); if (!txt || !iconOnly(b)) return;
    timer = setTimeout(() => { fired = true; show(b, txt); }, 450);
  }, true);
  ['pointerup', 'pointercancel'].forEach((t) => document.addEventListener(t, () => clearTimeout(timer), true));
  document.addEventListener('click', (e) => { if (fired) { fired = false; e.stopPropagation(); e.preventDefault(); } }, true);
  document.addEventListener('contextmenu', (e) => { if (fired || tip) e.preventDefault(); }, true);
})();
window.hcBack = () => {
try {
const __ovd = [...document.body.children].reverse().find((e) => e.style && e.style.position === 'fixed' && /^1000[3-9]\d$/.test(e.style.zIndex || '') && e.id !== 'hc-selmenu' && (e.__close || [...e.querySelectorAll('button')].some((b) => /^(cancel|close|no|ok|got it|not now|later|back)$/i.test(b.textContent.trim()))));
if (__ovd) { const __cb = [...__ovd.querySelectorAll('button')].find((b) => /^(cancel|close|no|ok|got it|not now|later|back)$/i.test(b.textContent.trim())); if (__cb) __cb.click(); else __ovd.__close(); return true; }
const dlg = [...document.body.children].reverse().find((e) => e.style && e.style.zIndex === '100020');
if (dlg) { const bt = dlg.querySelector('button'); if (bt) bt.click(); else dlg.remove(); return true; }
const __f = document.getElementById('hc-fwd'); if (__f) { __f.remove(); return true; }
const __dd = document.getElementById('hc-dd'); if (__dd) { __dd.remove(); return true; }
const __ac = document.getElementById('hc-act'); if (__ac) { __ac.remove(); return true; }
const ov = [...document.body.children].reverse().find((e) => e.__close); if (ov) { ov.__close(); return true; }
if (msgSel.size > 0) { msgSel.clear(); refreshMsgSel(); return true; }
const pk = document.querySelector('#hc-mpick,#hc-bsprev,#hc-hidmenu,#hc-selmenu');
if (pk) { pk.remove(); return true; }
const sv = $('hc-sviewer');
if (sv && !sv.classList.contains('hc-hide')) { const vp = sv.querySelector('.hc-vpanel'); if (vp) { const vb = vp.querySelector('button'); if (vb) vb.click(); else vp.remove(); } else closeViewer(); return true; }
const sc = $('hc-scomp');
if (sc && !sc.classList.contains('hc-hide') && sc.innerHTML) { const x = $('hc-sc-x'); if (x) x.click(); else sc.classList.add('hc-hide'); return true; }
if (wantDepth() > 0) { handleBack(); setTimeout(syncNav, 0); return true; }
const ts = $('hc-tab-status');
if (ts && ts.classList.contains('on')) { $('hc-tab-chats').click(); return true; }
} catch (e) {}
return false;
};
// ---------- Email-change alert links (from the security email) + forced logout check ----------
(function alertLinks() {
let q;
try { q = new URLSearchParams(location.search); } catch (e) { return; }
const a = q.get('hallo_alert');
if (a !== 'me' && a !== 'notme' && a !== 'login_notme') return;
const h = q.get('h') || q.get('t') || '';
try { history.replaceState(null, '', location.pathname); } catch (e) {}
const o = document.createElement('div');
o.style.cssText = 'position:fixed;inset:0;z-index:100030;background:#eaf3fb;display:flex;align-items:center;justify-content:center;padding:20px;font-family:Poppins,system-ui,sans-serif';
const c = document.createElement('div');
c.style.cssText = 'background:#fff;border-radius:20px;padding:28px 22px;max-width:380px;width:100%;text-align:center;box-shadow:0 14px 40px rgba(40,70,120,.22)';
const ic = document.createElement('div');
const t = document.createElement('div'); t.style.cssText = 'font-size:20px;font-weight:700;color:#14202b;margin-bottom:10px';
const m = document.createElement('div'); m.style.cssText = 'font-size:15px;line-height:1.55;color:#4a5866;margin-bottom:20px';
const b = document.createElement('button'); b.textContent = 'Open Hallo';
b.style.cssText = 'border:0;border-radius:999px;padding:14px 28px;font-size:16px;font-weight:700;color:#fff;background:linear-gradient(160deg,#6fd2ff,#1ca7e8 60%,#0a7fbf);cursor:pointer;width:100%';
b.onclick = () => { o.remove(); };
const setIcon = (good) => { ic.textContent = good ? String.fromCharCode(0x2713) : '!'; ic.style.cssText = 'width:56px;height:56px;border-radius:50%;margin:0 auto 14px;display:flex;align-items:center;justify-content:center;font-size:28px;font-weight:700;color:#fff;background:' + (good ? '#1ca7e8' : '#e53935'); };
c.append(ic, t, m, b); o.appendChild(c); document.body.appendChild(o);
if (a === 'me') {
setIcon(true); t.textContent = 'Thanks for confirming';
m.textContent = 'Go back to Hallo and enter the code from your email to finish changing your email address. Check your spam folder too.';
return;
}
setIcon(false); t.textContent = 'Securing your account...'; m.textContent = 'Please wait.'; b.style.display = 'none';
sb.rpc(a === 'login_notme' ? 'report_login_not_me' : 'report_not_me', a === 'login_notme' ? { p_token: h } : { p_hash: h }).then(({ data, error }) => {
b.style.display = 'block';
if (!error && data === true) {
t.textContent = 'Your account is secured';
m.textContent = a === 'login_notme' ? 'Every device signed in to this account has been logged out and the new device is blocked for 24 hours. When you log in again, you will be asked to set a new password.' : 'The email change was cancelled and every device signed in to this account has been logged out. Log in again and change your password right away.';
} else {
t.textContent = 'Link expired';
m.textContent = 'This link is no longer valid. If you did not request an email change, log in and change your password.';
}
}).catch(() => { b.style.display = 'block'; t.textContent = 'Something went wrong'; m.textContent = 'Please check your internet and open the link again.'; });
})();
// When the app is opened (or comes back to the front), check this login is still valid; if it was logged out from another device, log out here too.
let sessChecking = false;
async function checkSession() {
if (sessChecking || !meProfile || window.__hcOut) return; if (!stale('sess', 300000)) return;
sessChecking = true;
try {
const { error } = await sb.auth.getUser();
if (error && (error.status === 401 || error.status === 403 || /session|jwt/i.test(error.code || ''))) {
window.__hcOut = true;
try { showPop('You were logged out from another device. Please log in again.', false); } catch (e) {}
try { await logoutCleanup(); } catch (e) {}
try { await sb.auth.signOut(); } catch (e) {}
try { await clearLocal(); } catch (e) {}
setTimeout(() => location.reload(), 2200);
}
} catch (e) {} finally { sessChecking = false; }
}
document.addEventListener('visibilitychange', () => { if (!document.hidden) checkSession(); });
setInterval(() => { if (!document.hidden && navigator.onLine) checkSession(); }, 10000);
const navObs = new MutationObserver(() => setTimeout(syncNav, 0));
navObs.observe(chatEl, { attributes: true, attributeFilter: ['class'] });
navObs.observe(sPanel, { attributes: true, attributeFilter: ['style'] });
navObs.observe(cmEl, { attributes: true, attributeFilter: ['style'] });
navObs.observe(document.body, { childList: true });
window.addEventListener('popstate', () => {
if (silent > 0) { silent--; return; }
navDepth = Math.max(0, navDepth - 1);
handleBack();
setTimeout(syncNav, 0);
});
// ---------- Claymorphism look ----------
{ const st = document.createElement('style'); st.id = 'hc-clay';
st.textContent = `
@keyframes hcSlide{from{opacity:0;transform:translateX(26px) scale(.985)}to{opacity:1;transform:none}}
@keyframes hcRise{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:none}}
#hc-prof,#hc-ckcomp,#hc-locsheet,#hc-themeprev{animation:hcSlide .3s cubic-bezier(.2,.8,.2,1)}
#hc-settings[style*="block"]{animation:hcSlide .3s cubic-bezier(.2,.8,.2,1)}
body:not(.hc-dark) #hc-app,body:not(.hc-dark) #hc-list,body:not(.hc-dark) #hc-statusview,body:not(.hc-dark) #hc-settings,body:not(.hc-dark) #hc-prof{background:#e9eefb !important}
#hc .hc-top,#hc .hc-chathead,#hc-selbar{border-radius:0 0 26px 26px;box-shadow:0 10px 22px rgba(0,0,0,.2),inset 0 -5px 10px rgba(0,0,0,.14),inset 0 5px 10px rgba(255,255,255,.3) !important}
#hc-tabs{background:transparent !important;border:0 !important;border-radius:0;padding:2px 4px;box-shadow:none !important}#hc-tabs button:not(.on){opacity:1;background:#fff !important;color:var(--hc-ac,#1ca7e8) !important;font-weight:600}#hc-tabs button.on{color:#fff !important;transform:scale(1.02);box-shadow:0 8px 16px rgba(0,0,0,.28),inset 0 -4px 8px rgba(0,0,0,.2),inset 0 4px 8px rgba(255,255,255,.4) !important}body.hc-dark #hc-tabs button:not(.on){background:#202c33 !important}
#hc-tabs button{border-radius:999px !important;margin:6px 8px;box-shadow:0 5px 10px rgba(0,0,0,.18),inset 0 -3px 6px rgba(0,0,0,.15),inset 0 3px 6px rgba(255,255,255,.35)}
#hc .hc-conv{margin:9px 12px;border-radius:20px;background:#fff;border:0 !important;box-shadow:6px 6px 14px rgba(120,134,175,.28),-5px -5px 12px rgba(255,255,255,.9),inset 0 -3px 6px rgba(120,134,175,.1);transition:transform .18s ease,box-shadow .18s ease}
#hc .hc-conv{position:relative}#hc .hc-conv:not(:last-child)::after{content:'';position:absolute;left:78px;right:14px;bottom:0;height:1px;background:#cfd4da}body.hc-dark #hc .hc-conv:not(:last-child)::after{background:#3a464e}
#hc .hc-conv:active{transform:scale(.985);box-shadow:2px 2px 6px rgba(120,134,175,.3),inset 3px 3px 8px rgba(120,134,175,.2)}
#hc .hc-conv.hc-sel{background:#d8ecfb}
#hc .hc-av{box-shadow:4px 4px 9px rgba(120,134,175,.35),-3px -3px 7px rgba(255,255,255,.9),inset 0 -3px 5px rgba(0,0,0,.08)}
#hc .hc-b{border-radius:20px;box-shadow:4px 4px 10px rgba(0,0,0,.13),-2px -2px 6px rgba(255,255,255,.55),inset 0 -2px 5px rgba(0,0,0,.06)}
#hc .hc-b.me{border-bottom-right-radius:7px}#hc .hc-b:not(.me){border-bottom-left-radius:7px}
#hc .hc-b{position:relative}#hc .hc-b::after{content:'';position:absolute;bottom:0;width:10px;height:13px;background:inherit}#hc .hc-b.me::after{right:-7px;clip-path:polygon(0 0,100% 100%,0 100%)}#hc .hc-b:not(.me)::after{left:-7px;clip-path:polygon(100% 0,100% 100%,0 100%)}
#hc #hc-compose{background:transparent !important;padding:8px 10px 10px}
#hc #hc-compose input[type=text],#hc #hc-compose input:not([type]),#hc #hc-compose textarea,#hc-search,#hc #hc-search{border-radius:999px !important;border:0 !important;background:#f4f6fd !important;box-shadow:inset 4px 4px 9px rgba(120,134,175,.3),inset -4px -4px 9px rgba(255,255,255,.9) !important}
#hc #hc-compose #hc-send,.hc-pbtn,#hc #hc-go,#hc .hc-sbtn,#hc-act .hc-sbtn{box-shadow:0 8px 16px rgba(0,0,0,.22),inset 0 -4px 8px rgba(0,0,0,.18),inset 0 4px 8px rgba(255,255,255,.4) !important;white-space:nowrap}
.hc-pbtn-red{box-shadow:0 8px 16px rgba(229,57,53,.35),inset 0 -4px 8px rgba(0,0,0,.18),inset 0 4px 8px rgba(255,255,255,.35)}
.hc-srow3d,.hc-prow3d{display:flex !important;align-items:center;gap:14px;margin:10px 14px !important;padding:12px 14px !important;border-radius:20px !important;background:#fff !important;border:0 !important;width:calc(100% - 28px);box-sizing:border-box;text-align:left;color:#1d2433;font-size:16px;box-shadow:6px 6px 14px rgba(120,134,175,.28),-5px -5px 12px rgba(255,255,255,.9),inset 0 -3px 6px rgba(120,134,175,.1);transition:transform .18s ease,box-shadow .18s ease;cursor:pointer;animation:hcRise .35s ease both}
.hc-srow3d small{display:block;color:#7a8499;font-size:12px;margin-top:1px}
.hc-srow3d:active,.hc-prow3d:active{transform:scale(.98);box-shadow:2px 2px 6px rgba(120,134,175,.3),inset 3px 3px 8px rgba(120,134,175,.2)}
.hc-ic3d{flex:0 0 40px;width:40px;height:40px;border-radius:14px;display:inline-flex;align-items:center;justify-content:center;font-size:20px;background:linear-gradient(145deg,#ffffff,#dfe7fb);box-shadow:4px 4px 9px rgba(120,134,175,.4),-3px -3px 7px rgba(255,255,255,.95),inset 0 -3px 5px rgba(120,134,175,.18)}
#hc-prof > div:not(:first-child){border-radius:20px}
body.hc-dark #hc-prof{background:#111b21 !important;color:#e9edef !important}
body.hc-dark #hc #hc-compose #hc-input,body.hc-dark #hc #hc-compose input{color:#111 !important;-webkit-text-fill-color:#111}body.hc-dark #hc #hc-compose textarea::placeholder,body.hc-dark #hc #hc-compose input::placeholder{color:#6b7780 !important;-webkit-text-fill-color:#6b7780}
body.hc-dark #hc #hc-convs .hc-conv,body.hc-dark #hc #hc-convs .hc-conv.hc-viewrow{border:0 !important;border-radius:20px !important;background:#202c33 !important}body.hc-dark #hc-tabs button:not(.on){border:2px solid #7a8791 !important}
body.hc-dark #hc-prof > div:nth-child(2),body.hc-dark #hc-prof > div:nth-child(3){border:2px solid #7a8791 !important;margin-left:10px !important;margin-right:10px !important;width:auto !important;box-sizing:border-box}
body.hc-dark .hc-srow3d,body.hc-dark .hc-prow3d,body.hc-dark #hc-prof .hc-prow3d,body.hc-dark #hc-settings .hc-srow3d{border:2px solid #7a8791 !important}
body.hc-dark #hc-prof > div:first-child{background:#1f2c33 !important}
body.hc-dark #hc-prof > div:not(:first-child):not(.hc-prow3d){background:#202c33 !important;color:#e9edef !important}
body.hc-dark #hc-prof [style*="color:#667"],body.hc-dark #hc-prof [style*="color:#555"],body.hc-dark #hc-prof [style*="color:#666"]{color:#8696a0 !important}
#hc-attach-sheet .hc-attach-box,#hc-act .hc-sheet,#hc-cmenu,#hc-menu{border-radius:24px !important;box-shadow:10px 14px 30px rgba(60,72,110,.32),-4px -4px 12px rgba(255,255,255,.7),inset 0 -4px 8px rgba(120,134,175,.12) !important}
body.hc-dark #hc .hc-srow b,body.hc-dark #hc .hc-srow>div>b{color:#e9edef !important}
body.hc-dark .hc-srow3d,body.hc-dark .hc-prow3d,body.hc-dark #hc .hc-conv{background:#202c33 !important;color:#e9edef;box-shadow:6px 6px 14px rgba(0,0,0,.45),-3px -3px 10px rgba(255,255,255,.04)}
body.hc-dark .hc-ic3d{background:linear-gradient(145deg,#2a3942,#1a252b);box-shadow:4px 4px 9px rgba(0,0,0,.5),-2px -2px 6px rgba(255,255,255,.05)}
/* checklist card */
#hc .hc-b.hc-ckb{width:60%;min-width:240px;max-width:100%;padding:0;overflow:visible;background:#fff !important;border-radius:20px 20px 20px 20px;color:#1d2433;box-shadow:6px 8px 18px rgba(120,134,175,.3),-4px -4px 10px rgba(255,255,255,.9)}
#hc .hc-hidhead{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;padding:10px 12px;background:var(--hc-ac,#1ca7e8);color:#fff;font-weight:700;font-size:17px;box-shadow:0 4px 10px rgba(0,60,100,.25)}#hc .hc-hidhead span{flex:1;text-align:center}#hc .hc-hidhead button{width:38px;height:38px;border:0;border-radius:50%;background:rgba(255,255,255,.22);color:#fff;font-size:20px;cursor:pointer}
#hc .hc-b.hc-ckb.me{border-bottom-right-radius:7px}#hc .hc-b.hc-ckb:not(.me){border-bottom-left-radius:7px}
.hc-ckt{padding:15px 18px;font-weight:700;font-size:17px;color:#1d2433}
.hc-ck{display:flex;align-items:center;gap:14px;padding:14px 18px;border-top:1px solid #e5e8ee;cursor:pointer;font-size:16px;color:#26323f;transition:background .2s}
.hc-ck:active{background:#f1f5fb}
.hc-ckx{flex:0 0 24px;width:24px;height:24px;border:2.5px solid var(--hc-ac,#1ca7e8);border-radius:7px;box-sizing:border-box;position:relative;transition:all .2s ease}
.hc-ck.done .hc-ckx{background:var(--hc-ac,#1ca7e8)}
.hc-ck.done .hc-ckx:after{content:"";position:absolute;left:6px;top:1px;width:5px;height:11px;border:solid #fff;border-width:0 2.5px 2.5px 0;transform:rotate(45deg)}
.hc-ck.done .hc-ckl{text-decoration:line-through;text-decoration-color:var(--hc-ac,#1ca7e8);text-decoration-thickness:2px;color:#8a95a5}
.hc-ckb .hc-t{padding:6px 18px 10px;text-align:right;border-top:1px solid #e5e8ee}
/* checklist composer */
#hc-ckcomp{position:fixed;inset:0;z-index:100010;background:#e9eefb;display:flex;flex-direction:column;font-family:Poppins,system-ui,sans-serif}
#hc-ckcomp .ckh{display:flex;align-items:center;gap:12px;padding:12px 14px;color:#fff;font-weight:700;font-size:18px;background:var(--hc-ac,#1ca7e8);border-radius:0 0 26px 26px;box-shadow:0 10px 22px rgba(0,0,0,.2),inset 0 -5px 10px rgba(0,0,0,.14),inset 0 5px 10px rgba(255,255,255,.3)}
#hc-ckcomp .ckb{flex:1;overflow:auto;padding:18px 16px}
#hc-ckcomp label{display:block;font-size:13px;font-weight:600;color:#58647a;margin:0 4px 8px}
#hc-ckcomp input{width:100%;box-sizing:border-box;border:0;border-radius:999px;padding:13px 16px;font-size:16px;background:#f4f6fd;color:#1d2433;outline:0;box-shadow:inset 4px 4px 9px rgba(120,134,175,.3),inset -4px -4px 9px rgba(255,255,255,.9)}
#hc-ckcomp .ckrow{display:flex;align-items:center;gap:10px;margin-bottom:10px;animation:hcRise .25s ease}
#hc-ckcomp .ckbox{flex:0 0 22px;width:22px;height:22px;border:2.5px solid var(--hc-ac,#1ca7e8);border-radius:7px;box-sizing:border-box}
#hc-ckcomp .ckrow button{flex:0 0 34px;width:34px;height:34px;border:0;border-radius:50%;background:#fff !important;color:#7a8499 !important;padding:0 !important;box-shadow:3px 3px 7px rgba(120,134,175,.35),-2px -2px 6px rgba(255,255,255,.9)}
#hc-ckcomp .ckadd{display:block;width:100%;margin-top:6px;padding:13px;border:0;border-radius:999px;background:#fff !important;color:var(--hc-ac,#1ca7e8) !important;font-weight:700;font-size:15px;box-shadow:5px 5px 12px rgba(120,134,175,.32),-4px -4px 10px rgba(255,255,255,.9)}
#hc-ckcomp .ckf{padding:12px 16px 20px}
#hc-settings .hc-sbody{padding:6px 14px 20px}
#hc-settings .hc-tg{display:flex;align-items:center;justify-content:space-between;gap:12px;margin:12px 0;padding:14px 16px;border-radius:20px;background:#fff;color:#1d2433;box-shadow:6px 6px 14px rgba(120,134,175,.28),-5px -5px 12px rgba(255,255,255,.9),inset 0 -3px 6px rgba(120,134,175,.1);transition:transform .18s ease}
#hc-settings .hc-tg:active{transform:scale(.985)}
#hc-settings select,#hc-settings input:not([type=checkbox]),#hc-settings textarea{border:0 !important;border-radius:16px !important;padding:12px 14px;background:#f4f6fd !important;color:#1d2433;width:100%;box-sizing:border-box;box-shadow:inset 4px 4px 9px rgba(120,134,175,.3),inset -4px -4px 9px rgba(255,255,255,.9)}
#hc-settings .hc-sbody > div:not(.hc-tg){margin:14px 4px 6px;font-weight:600;color:#44506a}
#hc-settings .hc-sbtn{display:block;margin:12px 0;border-radius:999px;padding:13px 18px;background:#fff;color:#1d2433;font-weight:600;box-shadow:6px 6px 14px rgba(120,134,175,.28),-5px -5px 12px rgba(255,255,255,.9)}
body.hc-dark #hc-settings .hc-tg,body.hc-dark #hc-settings .hc-sbtn{background:#202c33;color:#e9edef;box-shadow:6px 6px 14px rgba(0,0,0,.45),-3px -3px 10px rgba(255,255,255,.04)}
body.hc-dark #hc-settings .hc-sbody > div:not(.hc-tg){color:#a9b8c4}
body.hc-dark #hc .hc-b:not(.me):not(.hc-ckb){background:#202c33 !important;color:#e9edef !important}
body.hc-dark #hc .hc-b.me{background:#0b4a6f !important;background:color-mix(in srgb,var(--hc-ac,#1ca7e8) 45%,#0b141a) !important;color:#e9edef !important}
body.hc-dark #hc .hc-b.hc-ckb{background:#202c33 !important;color:#e9edef !important}
body.hc-dark .hc-ckt,body.hc-dark .hc-ck{color:#e9edef;border-color:#2a3942}
body.hc-dark .hc-ck.done .hc-ckl{color:#7a8a96}
body.hc-dark .hc-ckb .hc-t{border-color:#2a3942}
body.hc-dark #hc-settings select,body.hc-dark #hc-settings input:not([type=checkbox]){background:#1a252b !important;color:#e9edef;box-shadow:inset 4px 4px 9px rgba(0,0,0,.5),inset -3px -3px 8px rgba(255,255,255,.04)}
input[type=file][hidden],.hc-fab input[type=file],#hc-scomp input[type=file]{display:none !important}
.hc-sc-actions{align-items:center}.hc-sc-actions .hc-sbtn{display:flex;align-items:center;justify-content:center;height:48px;min-height:0;padding:0 14px;color:#fff !important;font-weight:700}
/* attach sheet v2 */
#hc-attach-sheet{background:rgba(10,20,30,.25) !important;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px)}
#hc-attach-sheet .hc-attach-box{left:12px !important;right:auto !important;margin:0 !important;bottom:68px !important;width:310px !important;max-width:calc(100% - 24px) !important;border-radius:26px !important;padding:18px 16px 16px !important;gap:18px 6px !important;background:linear-gradient(180deg,#ffffff,#f1f4fc) !important;box-shadow:10px 14px 30px rgba(20,30,60,.32),inset 0 4px 8px rgba(255,255,255,.95) !important;transform-origin:0% 100% !important;transition:transform .36s cubic-bezier(.2,.9,.25,1),opacity .26s ease !important}
#hc-attach-sheet.hc-hide .hc-attach-box{transform:scale(.2) !important;opacity:0 !important}
#hc-attach-sheet .hc-attach-box::before{content:none !important;display:none !important}
#hc-attach-sheet .hc-attach-box button{font-size:13px !important;font-weight:600;gap:10px !important;transition:transform .15s ease}
#hc-attach-sheet .hc-attach-box button:active{transform:scale(.94)}
#hc-attach-sheet .hc-attach-box button::before{width:58px !important;height:58px !important;border-radius:20px !important;font-size:26px !important}
#hc-attach-sheet #hc-at-cancel{margin-top:2px;background:#1ca7e8 !important;color:#fff !important;padding:14px !important;box-shadow:6px 6px 14px rgba(120,134,175,.3),-5px -5px 12px rgba(255,255,255,.95),inset 0 -3px 6px rgba(120,134,175,.12) !important}
#hc-attach-sheet #hc-at-cancel:active{transform:scale(.98);box-shadow:inset 3px 3px 8px rgba(120,134,175,.3) !important;opacity:1}
#hc-attach-sheet #hc-at-cam::before{background:linear-gradient(145deg,#ffffff,#dfe7fb) !important;box-shadow:4px 4px 9px rgba(120,134,175,.4),-3px -3px 8px rgba(255,255,255,.9) !important}
#hc-attach-sheet #hc-at-gal::before{background:linear-gradient(145deg,#ffffff,#dfe7fb) !important;box-shadow:4px 4px 9px rgba(120,134,175,.4),-3px -3px 8px rgba(255,255,255,.9) !important}
#hc-attach-sheet #hc-at-doc::before{background:linear-gradient(145deg,#ffffff,#dfe7fb) !important;box-shadow:4px 4px 9px rgba(120,134,175,.4),-3px -3px 8px rgba(255,255,255,.9) !important}
#hc-attach-sheet #hc-at-loc::before{background:linear-gradient(145deg,#ffffff,#dfe7fb) !important;box-shadow:4px 4px 9px rgba(120,134,175,.4),-3px -3px 8px rgba(255,255,255,.9) !important}
#hc-attach-sheet #hc-at-ck::before{background:linear-gradient(145deg,#ffffff,#dfe7fb) !important;box-shadow:4px 4px 9px rgba(120,134,175,.4),-3px -3px 8px rgba(255,255,255,.9) !important}
body.hc-dark #hc-attach-sheet .hc-attach-box{background:linear-gradient(180deg,#26343c,#1c272d) !important;--ink:#e9edef}body.hc-dark #hc-attach-sheet #hc-at-cancel{background:#1ca7e8 !important;color:#fff !important}
/* settings v2 */
.hc-sprof{display:flex;align-items:center;gap:16px;margin:14px 14px 6px;padding:16px;border-radius:24px;background:#fff;color:#14202b;cursor:pointer;box-shadow:6px 6px 14px rgba(120,134,175,.28),-5px -5px 12px rgba(255,255,255,.9),inset 0 -3px 6px rgba(120,134,175,.1);transition:transform .15s ease}.hc-sprof:active{transform:scale(.985)}
.hc-sprof .hc-sav{flex:0 0 68px;width:68px;height:68px;border-radius:50%;background:linear-gradient(135deg,#1ca7e8,#7b3ff2);color:#fff;font-size:28px;font-weight:700;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:4px 4px 10px rgba(120,134,175,.4),-3px -3px 7px rgba(255,255,255,.9)}.hc-sprof .hc-sav img{width:100%;height:100%;object-fit:cover}
.hc-sedit{flex:0 0 auto;border:0;border-radius:999px;padding:8px 18px;background:var(--hc-ac,#1ca7e8);color:#fff;font-size:14px;font-weight:700;cursor:pointer}
.hc-sprof b{display:block;font-size:19px;font-weight:700}.hc-sprof span{display:block;color:#6a7686;font-size:14px;margin-top:2px}.hc-sprof small{display:block;color:#8a97a3;font-size:12.5px;margin-top:3px}
.hc-ssec{margin:16px 20px 2px;font-size:13px;font-weight:700;color:#6a7686}
.hc-dsec{display:flex;align-items:center;gap:10px;margin:22px 16px 10px;padding:11px 14px;border-radius:14px;background:#fff;border-left:6px solid var(--c,#3b82f6);box-shadow:0 6px 14px rgba(15,23,42,.08);font-size:16px;color:#0f172a}.hc-dsec span{font-size:20px;line-height:1}.hc-dsec b{font-weight:800;flex:1}.hc-dsec em{font-style:normal;min-width:24px;text-align:center;padding:2px 9px;border-radius:999px;background:var(--c,#3b82f6);color:#fff;font-size:13px;font-weight:700}
.hc-dsum{display:flex;align-items:center;flex-wrap:wrap;gap:12px 16px;margin:14px 16px 4px;padding:16px;border-radius:18px;background:linear-gradient(135deg,#2563eb,#38bdf8);color:#fff;box-shadow:0 12px 24px rgba(37,99,235,.28)}.hc-dsum>b{font-size:38px!important;line-height:1;min-width:64px;padding:12px 10px;border-radius:16px;background:rgba(255,255,255,.22);box-shadow:0 6px 0 rgba(0,0,0,.14),inset 0 1px 0 rgba(255,255,255,.4);color:#fff!important;text-align:center;text-shadow:0 2px 0 rgba(0,0,0,.2)}.hc-dsl{flex:1;min-width:150px}.hc-dsl strong{display:block;font-size:18px!important;font-weight:800;color:#fff!important}.hc-dsl small{display:block;margin-top:2px;font-size:13px!important;color:#e0f2fe!important}.hc-dsc{display:flex;gap:8px;flex-wrap:wrap;width:100%}.hc-dsc span{display:inline-block;padding:6px 12px;border-radius:999px;background:#fff!important;font-size:13px!important;font-weight:700;color:#0f172a!important;box-shadow:0 3px 0 rgba(0,0,0,.12)}
.hc-sdanger{color:#e53935 !important}.hc-sdanger .hc-ic3d{background:linear-gradient(145deg,#ffe3e1,#ffc4c0)}
body.hc-dark .hc-sprof{background:#202c33;color:#e9edef;box-shadow:6px 6px 14px rgba(0,0,0,.45);border:2px solid #7a8791}body.hc-dark .hc-sprof span,body.hc-dark .hc-ssec{color:#8696a0}
/* profile v2 */
.hc-pavw{align-self:center;flex:none;position:relative;width:150px;height:150px;margin:22px auto 14px}.hc-pav{width:150px;height:150px;border-radius:50%;background:linear-gradient(135deg,#1ca7e8,#7b3ff2);color:#fff;font-size:60px;font-weight:700;display:flex;align-items:center;justify-content:center;overflow:hidden;box-shadow:8px 10px 22px rgba(120,134,175,.4),-5px -5px 12px rgba(255,255,255,.9)}.hc-pav img{width:100%;height:100%;object-fit:cover}
.hc-pcam{position:absolute;right:2px;bottom:6px;width:46px;height:46px;border-radius:50%;border:0;padding:0;background:radial-gradient(circle at 30% 20%,rgba(255,255,255,.6),rgba(255,255,255,0) 40%),linear-gradient(160deg,#7fdcff,var(--hc-ac,#1ca7e8) 60%,#0a7fbf);display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:0 8px 14px rgba(10,127,191,.4),inset 0 -4px 7px rgba(0,60,100,.3),inset 0 3px 6px rgba(255,255,255,.5)}.hc-pcam:active{transform:scale(.92)}
.hc-phint{color:var(--hc-ac,#1ca7e8) !important;font-weight:600}
.hc-pf{position:relative;margin:26px 16px 4px}.hc-pf label{position:absolute;top:-10px;left:16px;padding:0 6px;background:var(--lbg,#e9eefb);font-size:13px;font-weight:600;color:var(--hc-ac,#1ca7e8);z-index:1}.hc-pf input{width:100%;box-sizing:border-box;border:2px solid var(--hc-ac,#1ca7e8) !important;border-radius:16px;padding:16px 16px;font-size:17px;background:#fff !important;color:#14202b;outline:0;box-shadow:0 6px 14px rgba(28,167,232,.18)}.hc-pfc{text-align:right;font-size:13px;color:#6a7686;margin:6px 6px 0}
.hc-pnote{margin:12px 20px;font-size:13.5px;line-height:1.5;color:#6a7686}.hc-psave{display:block;width:calc(100% - 32px);margin:18px 16px}
.hc-psug{margin-top:10px}.hc-psugr{margin:8px 14px;padding:14px 16px;border-radius:16px;background:#fff;color:#14202b;font-size:16px;cursor:pointer;box-shadow:5px 5px 11px rgba(120,134,175,.25),-4px -4px 9px rgba(255,255,255,.9);transition:transform .15s ease}.hc-psugr:active{transform:scale(.98)}
body.hc-dark .hc-pf label{background:#111b21}body.hc-dark .hc-pf input,body.hc-dark .hc-psugr{background:#202c33;color:#e9edef}body.hc-dark .hc-pfc,body.hc-dark .hc-pnote{color:#8696a0}
/* devices */
.hc-dev,.hc-devcur{display:flex;align-items:center;gap:10px;margin:8px 14px;padding:14px;border-radius:20px;background:#fff;box-shadow:6px 6px 14px rgba(120,134,175,.28),-5px -5px 11px rgba(255,255,255,.9)}
.hc-devcur{background:linear-gradient(160deg,#dcfbe8,#b7f0cd);border:2px solid #22b866}.hc-devok{flex:none;width:34px;height:34px;border-radius:50%;background:linear-gradient(160deg,#6fe3a2,#22b866);color:#fff;font-weight:700;font-size:18px;display:flex;align-items:center;justify-content:center;box-shadow:0 5px 10px rgba(18,138,72,.35)}
.hc-devtx{flex:1;min-width:0}.hc-devtx b{display:block;font-size:15.5px;color:#14202b}.hc-devtx small{display:block;margin-top:3px;font-size:12.5px;line-height:1.4;color:#4a5866}
.hc-devbtn{flex:none;border:0;border-radius:999px;padding:9px 16px;font-size:13.5px;font-weight:700;color:#fff;cursor:pointer;background:linear-gradient(160deg,#ff8a85,#e53935 60%,#b71c1c);box-shadow:0 6px 12px rgba(183,28,28,.35),inset 0 2px 4px rgba(255,255,255,.4)}.hc-devbtn:active{transform:scale(.94)}
.hc-pg{background:linear-gradient(160deg,#4ade80,#16a34a)!important;box-shadow:0 3px 0 rgba(21,128,61,.45),inset 0 1px 0 rgba(255,255,255,.4)!important}.hc-py{background:linear-gradient(160deg,#fde047,#eab308)!important;color:#422006!important;box-shadow:0 3px 0 rgba(161,98,7,.45),inset 0 1px 0 rgba(255,255,255,.5)!important}
.hc-pill{display:inline-block;margin:4px 0 2px;padding:3px 12px;border-radius:999px;background:linear-gradient(160deg,#38bdf8,#2563eb);color:#fff!important;font-size:12px!important;font-weight:700;box-shadow:0 3px 0 rgba(30,64,175,.35),inset 0 1px 0 rgba(255,255,255,.4)}
@media(max-width:600px){.hc-devcur{flex-wrap:wrap}.hc-devtx{flex:1 1 calc(100% - 50px)}.hc-devcur>.hc-devbtn{margin:4px 0 0 44px}}
body.hc-dark .hc-dev{background:#202c33}body.hc-dark .hc-devtx b{color:#e9edef}body.hc-dark .hc-devtx small{color:#8696a0}body.hc-dark .hc-devcur{background:#16382a}
/* clay buttons everywhere */
#hc-photo > div > button{background:linear-gradient(145deg,#ffffff,#d9e3f8) !important;color:var(--hc-ac,#1ca7e8) !important;font-weight:700;box-shadow:5px 5px 12px rgba(0,0,0,.45),-3px -3px 8px rgba(255,255,255,.18),inset 0 -4px 7px rgba(120,134,175,.3),inset 0 3px 6px rgba(255,255,255,.95) !important;transition:transform .15s ease}
#hc-photo > div > button:active{transform:scale(.92);box-shadow:2px 2px 5px rgba(0,0,0,.4),inset 3px 3px 7px rgba(120,134,175,.35) !important}
#hc-photo > div:last-child{border-radius:20px;overflow:hidden;background:#e9eefb !important;padding:6px;box-shadow:10px 14px 30px rgba(0,0,0,.5),inset 0 -4px 8px rgba(120,134,175,.15)}
#hc-photo > div:last-child button{border-radius:14px;margin:4px 0;background:#fff !important;box-shadow:4px 4px 9px rgba(120,134,175,.28),-3px -3px 7px rgba(255,255,255,.9),inset 0 -2px 5px rgba(120,134,175,.12) !important;width:100%}
#hc-photo > div:last-child button:active{transform:scale(.97);box-shadow:inset 3px 3px 7px rgba(120,134,175,.3) !important}
body button[style*="border-radius:999px"]:not(.hc-pbtn-red):not([class*="hc-s"]){box-shadow:0 7px 14px rgba(0,0,0,.2),inset 0 -4px 7px rgba(0,0,0,.16),inset 0 4px 7px rgba(255,255,255,.35);transition:transform .15s ease}
body button[style*="border-radius:999px"]:active{transform:scale(.96)}
body button[style*="border-radius:12px"][style*="padding:12px"]{border-radius:16px !important;box-shadow:4px 4px 9px rgba(120,134,175,.28),-3px -3px 7px rgba(255,255,255,.9),inset 0 -3px 5px rgba(120,134,175,.12)}
#hc-selbar button,#hc .hc-chathead button,#hc .hc-top button{transition:transform .15s ease}#hc-selbar button:active,#hc .hc-chathead button:active,#hc .hc-top button:active{transform:scale(.9)}
`;
document.head.appendChild(st); }
document.body.appendChild(document.getElementById("hc"));
start().catch(async (e) => {
let ok = false;
try { if (localStorage.getItem('hc-apv-pending')) { localStorage.removeItem('hc-apv-pending'); await sb.auth.signOut(); } const r = await sb.auth.getSession(); if (r.data.session) { me = r.data.session.user; if (!idb) idb = await openIDB(); convs = await getAll('convs'); show('hc-app'); renderList(); ok = true; } } catch (x) {}
if (!ok) show('hc-login');
});
// ---------- Chats / Status tabs ----------
function showChatsTab() {
$('hc-list').classList.remove('hc-hide');
$('hc-statusview').classList.add('hc-hide');
$('hc-tab-chats').classList.add('on');
$('hc-tab-status').classList.remove('on');
$('hc-tabs').classList.remove('st');
}
$('hc-tab-chats').onclick = showChatsTab;
$('hc-tab-status').onclick = () => {
$('hc-list').classList.add('hc-hide');
$('hc-statusview').classList.remove('hc-hide');
$('hc-tab-chats').classList.remove('on');
$('hc-tab-status').classList.add('on');
$('hc-tabs').classList.add('st');
renderStatusList();
};
// ---------- Status ----------
{ const st = document.createElement('style'); st.textContent = '.hc-fabs{position:fixed;right:18px;bottom:26px;display:flex;flex-direction:column;align-items:center;gap:14px;z-index:5}.hc-fab{display:flex;align-items:center;justify-content:center;width:48px;height:48px;border-radius:50%;border:0;padding:0;background:#eef3f6;box-shadow:0 4px 12px rgba(0,0,0,.25);cursor:pointer}.hc-fab-main{width:58px;height:58px;background:#1ca7e8}'; document.head.appendChild(st); }
const SBG = ['#1ca7e8', '#7c4dff', '#e91e63', '#ff7043', '#2e7d32', '#37474f'];
const STATUS_HOURS_MS = 24 * 60 * 60 * 1000;
let allStatuses = [], viewerList = null, sItems = [], sIdx = 0, sVideo = null, sOwnerId = null;
const signedCache = {};
async function signedUrl(bucket, path) {
const k = bucket + '/' + path;
if (signedCache[k]) return signedCache[k];
const { data } = await sb.storage.from(bucket).createSignedUrl(path, 3600);
if (data) signedCache[k] = data.signedUrl;
return data ? data.signedUrl : null;
}
async function loadStatuses() {
if (!navigator.onLine) return;
const { data } = await sb.from('statuses').select('*').gt('expires_at', new Date().toISOString()).order('created_at', { ascending: true });
allStatuses = data || [];
const ids = [...new Set(allStatuses.map((s) => s.user_id))].filter((id) => id !== me.id);
if (ids.length) {
const { data: ps } = await sb.from('profiles').select('id,display_name,username,avatar_data').in('id', ids);
(ps || []).forEach((p) => { profCache[p.id] = p; });
}
}
const profCache = {};
function nameOf(id) {
if (id === me.id) return 'You';
const p = profCache[id] || (convs.find((c) => c.other.id === id) || {}).other || {};
return p.display_name || p.username || 'User';
}
async function renderStatusList() {
await loadStatuses();
const mine = allStatuses.filter((s) => s.user_id === me.id);
const groups = {};
allStatuses.filter((s) => s.user_id !== me.id && !isBlocked(s.user_id)).forEach((s) => { (groups[s.user_id] = groups[s.user_id] || []).push(s); });
const row = (id, title, sub, onclick, letter, av, ring) => `<div class="hc-srow" data-k="${id}"><div class="hc-av${ring ? ' hc-ring' : ''}">${av ? '<img src="' + esc(av) + '" style="width:100%;height:100%;object-fit:cover" alt="">' : esc(letter)}</div><div style="flex:1;min-width:0"><b>${esc(title)}</b><div class="hc-ssub">${esc(sub)}</div></div></div>`;
let html = '<div class="hc-stories">';
html += mine.length
? row('mine', 'My status', `${mine.length} update${mine.length > 1 ? 's' : ''} \u00b7 for 24 hours`, null, 'M', meProfile && meProfile.avatar_data, mine.length > 0)
: row('add', 'Add status', 'Text, photo or video', null, '+', meProfile && meProfile.avatar_data, false);

const ids = Object.keys(groups);
html += ids.length ? ids.map((id) => row('u:' + id, nameOf(id), `${groups[id].length} update`, null, (nameOf(id) || '?')[0].toUpperCase(), (profCache[id] || {}).avatar_data, true)).join('') : '<div class="hc-sempty">No updates yet</div>';
html += '</div><div class="hc-fabs"><button type="button" class="hc-fab" id="hc-fab-t" aria-label="Text status"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="#334" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20l1-4L16 5l3 3L8 19z"/><path d="M14 7l3 3"/></svg></button><label class="hc-fab hc-fab-main" aria-label="Photo or video status"><svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg><input type="file" id="hc-fab-f" accept=".jpg,.jpeg,.png,.gif,.webp,.heic,.heif,.bmp,.mp4,.mov,.m4v,.webm,.3gp,.mkv" multiple hidden></label></div>';
$('hc-statusview').innerHTML = html;
$('hc-fab-t').onclick = () => openTextEditor();
$('hc-fab-f').onchange = (e) => { const fs = Array.from(e.target.files || []); const f = fs[0]; e.target.value = ''; if (f) openMulti(fs); };
$('hc-statusview').querySelectorAll('.hc-srow').forEach((el) => {
el.onclick = () => {
const k = el.dataset.k;
if (k === 'add') return $('hc-fab-f').click();
if (k === 'mine') return openViewer(me.id);
openViewer(k.slice(2));
};
});
}
function openTextEditor() {
  window.hcPickTags = [];
  const old = document.getElementById('hc-tse');
  if (old) old.remove();
  const BGS = ['#6d2a7c', '#1ca7e8', '#e53935', '#ff9800', '#2e7d32', '#37474f', '#00897b', '#8e24aa'];
  const F = [
    ['system-ui,sans-serif', 500, 'normal', 'Default'],
    ['Georgia,serif', 500, 'normal', 'Serif'],
    ['Georgia,serif', 500, 'italic', 'Italic'],
    ['Arial,sans-serif', 700, 'normal', 'Bold'],
    ['Impact,sans-serif', 400, 'normal', 'Impact'],
    ["'Courier New',monospace", 700, 'normal', 'Mono'],
    ["'Comic Sans MS',cursive", 500, 'normal', 'Comic'],
    ["'Trebuchet MS',sans-serif", 700, 'normal', 'Trebuchet'],
    ["'Palatino Linotype',serif", 700, 'normal', 'Palatino'],
    ["'Brush Script MT',cursive", 400, 'normal', 'Script']
  ];
  const EMO = [];
  [[0x1F600, 0x1F64F], [0x1F44A, 0x1F450], [0x1F918, 0x1F91F], [0x1F490, 0x1F49F], [0x1F400, 0x1F43E], [0x1F345, 0x1F37F], [0x1F389, 0x1F38F], [0x1F9E1, 0x1F9E1], [0x2764, 0x2764]].forEach(([a, b]) => { for (let c = a; c <= b; c++) EMO.push(String.fromCodePoint(c)); });
  let bi = 0, fi = 0, mode = '';
  const wrap = document.createElement('div');
  wrap.id = 'hc-tse';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;background:' + BGS[bi] + ';color:#fff;';
  const mk = (txt, css) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = txt; b.style.cssText = 'width:48px;height:48px;border:0;border-radius:50%;background:rgba(0,0,0,.35);color:#fff;font:600 18px sans-serif;cursor:pointer;' + (css || ''); return b; };
  const top = document.createElement('div');
  top.style.cssText = 'display:flex;justify-content:space-between;align-items:center;padding:14px;';
  const x = mk(String.fromCharCode(215), 'font-size:26px;');
  const rt = document.createElement('div');
  rt.style.cssText = 'display:flex;gap:10px;';
  const emo = mk(String.fromCodePoint(0x1F600));
  const aa = mk('Aa');
  const pal = mk(String.fromCharCode(9679));
  rt.append(emo, aa, pal);
  top.append(x, rt);
  const ta = document.createElement('textarea');
  ta.placeholder = 'Type a status';
  ta.maxLength = 700;
  ta.style.cssText = 'flex:1;width:100%;padding:24px;border:0;background:transparent;color:#fff;font:500 28px sans-serif;text-align:center;outline:none;resize:none;box-sizing:border-box;';
  const insert = (e) => { const s = ta.selectionStart; ta.value = ta.value.slice(0, s) + e + ta.value.slice(ta.selectionEnd); ta.setSelectionRange(s + e.length, s + e.length); ta.dispatchEvent(new Event('input')); ta.focus(); };
  const ep = document.createElement('div');
  ep.style.cssText = 'display:none;flex-wrap:wrap;justify-content:center;gap:4px;padding:10px;max-height:34vh;overflow-y:auto;background:rgba(0,0,0,.3);';
  EMO.forEach((e) => { const b = mk(e, 'width:40px;height:40px;font-size:22px;background:none;'); b.onclick = () => insert(e); ep.appendChild(b); });
  const fr = document.createElement('div');
  fr.style.cssText = 'display:none;gap:12px;overflow-x:auto;padding:12px 14px;';
  const applyFont = () => { ta.style.fontFamily = F[fi][0]; ta.style.fontWeight = F[fi][1]; ta.style.fontStyle = F[fi][2]; fr.querySelectorAll('button').forEach((b, j) => { b.style.background = j === fi ? '#fff' : 'rgba(0,0,0,.35)'; b.style.color = j === fi ? '#111' : '#fff'; }); };
  F.forEach((f, k) => { const b = mk('Aa', 'flex:0 0 52px;width:52px;height:52px;font-family:' + f[0] + ';font-weight:' + f[1] + ';font-style:' + f[2] + ';'); b.title = f[3]; b.onclick = () => { fi = k; applyFont(); }; fr.appendChild(b); });
  const cr = document.createElement('div');
  cr.style.cssText = 'display:none;gap:12px;overflow-x:auto;padding:12px 14px;justify-content:center;';
  const markColor = () => cr.querySelectorAll('button').forEach((b, j) => { b.style.outline = j === bi ? '3px solid #fff' : 'none'; b.style.outlineOffset = '2px'; });
  BGS.forEach((c, k) => { const d = mk('', 'flex:0 0 40px;width:40px;height:40px;background:' + c + ';border:2px solid #fff;'); d.onclick = () => { bi = k; wrap.style.background = BGS[k]; markColor(); }; cr.appendChild(d); });
  const setMode = (m) => {
    mode = m;
    const on = !!m;
    x.textContent = on ? 'Done' : String.fromCharCode(215);
    x.style.cssText = on ? 'height:48px;width:auto;padding:0 24px;border:0;border-radius:999px;background:#fff;color:#111;font:600 18px sans-serif;cursor:pointer;' : 'width:48px;height:48px;border:0;border-radius:50%;background:rgba(0,0,0,.35);color:#fff;font:600 18px sans-serif;cursor:pointer;font-size:26px;';
    emo.style.display = on ? 'none' : '';
    aa.style.display = m === 'color' ? 'none' : '';
    pal.style.display = m === 'font' ? 'none' : '';
    ep.style.display = 'none';
    fr.style.display = m === 'font' ? 'flex' : 'none';
    cr.style.display = m === 'color' ? 'flex' : 'none';
  };
  x.onclick = () => (mode ? setMode('') : wrap.remove());
  emo.onclick = () => { const show = ep.style.display === 'none'; ep.style.display = show ? 'flex' : 'none'; fr.style.display = 'none'; cr.style.display = 'none'; };
  aa.onclick = () => setMode(mode === 'font' ? '' : 'font');
  pal.onclick = () => setMode(mode === 'color' ? '' : 'color');
  const send = mk('', ''); send.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><path d="M2 21l21-9L2 3v7l15 2-15 2z"/></svg>';
  send.style.cssText += 'position:absolute;right:18px;bottom:96px;width:56px;height:56px;background:var(--hc-ac,#1ca7e8);display:flex;align-items:center;justify-content:center;';
  send.onclick = () => {
    const t = ta.value.trim();
    if (!t) return;
    const bgc = BGS[bi]; const tags = (window.hcPickTags || []).slice();
    wrap.remove();
    setTimeout(() => {
      openComposer();
      window.hcPickTags = tags; const el = document.getElementById('hc-sc-text');
      if (el) { el.value = t; }
      document.getElementById('hc-scomp').classList.add('hc-hide');
      postStatus(bgc);
    }, 0);
  };
  const bar = document.createElement('div');
  bar.style.cssText = 'display:flex;justify-content:space-around;align-items:center;padding:12px 8px;background:rgba(0,0,0,.3);';
  const tabs = ['Video', 'Photo', 'Text', 'Voice'].map((n) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = n;
    b.style.cssText = 'border:0;background:' + (n === 'Text' ? 'rgba(255,255,255,.2)' : 'none') + ';color:#fff;font:600 16px sans-serif;padding:10px 16px;border-radius:999px;cursor:pointer;';
    b.onclick = () => {
      if (n === 'Video' || n === 'Photo') { wrap.remove(); document.getElementById('hc-gal').click(); }
      else if (n === 'Voice') toast('Voice status is not available yet');
    };
    return b;
  });
  bar.append(...tabs);
    const tagb = mk('@', 'position:absolute;right:18px;bottom:164px;width:56px;height:56px;background:var(--hc-ac,#1ca7e8);font:700 24px sans-serif;');
  const tagl = document.createElement('div');
  tagl.style.cssText = 'position:absolute;left:14px;right:90px;bottom:166px;color:#fff;font:600 14px sans-serif;line-height:20px;text-shadow:0 1px 2px rgba(0,0,0,.5);pointer-events:none;';
  const showTags = () => { const n = window.hcPickTags || []; tagl.textContent = n.length ? 'Tagged: ' + n.map((u) => '@' + u).join(', ') : ''; };
  tagb.onclick = () => { const keep = (window.hcPickTags || []).slice(); openComposer(); document.getElementById('hc-scomp').classList.add('hc-hide'); window.hcPickTags = keep; if (window.hcOpenPick) window.hcOpenPick(); };
  window.hcOnTags = showTags;
  wrap.append(top, ta, ep, fr, cr, bar, send, tagb, tagl);
  document.body.appendChild(wrap);
  applyFont();
  markColor();
  ta.focus();
}
window.hcRenderTags = () => {
  const t = window.hcPickTags || [];
  const capEl = document.getElementById('hc-cap');
  const show = !!(capEl && capEl.offsetParent) && t.length > 0;
  const txt = t.map((u) => '@' + u).join(', ');
  const mk = (id, css) => { let e = document.getElementById(id); if (!e) { e = document.createElement('div'); e.id = id; e.style.cssText = css; document.body.appendChild(e); } return e; };
  const tl = mk('hc-tagtop', 'position:fixed;left:70px;top:24px;z-index:100000;font-size:14px;color:#fff;max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;');
  const bl = mk('hc-tagbot', 'position:fixed;left:14px;bottom:64px;line-height:16px;z-index:100000;font-size:12px;color:#fff;max-width:55%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;');
  tl.textContent = 'Tagged: ' + txt;
  bl.textContent = 'Tagged users: ' + txt;
  tl.style.display = 'none';
  bl.style.display = show ? 'block' : 'none';
};
setInterval(() => window.hcRenderTags(), 400);
const hcx = document.createElement('style');
hcx.textContent = '#hc-sprm{display:none!important}';
document.head.appendChild(hcx);
function openMulti(fs) {
  const news = fs.filter((f) => f && /^(image|video)\//.test(f.type) && f.size <= MAX_FILE).map((f) => ({ file: f, caption: '', tags: [], url: null }));
  if (!news.length) { toast('Only photos and videos up to 50 MB can be added'); return; }
  const q = window.hcQ;
  const open = !document.getElementById('hc-scomp').classList.contains('hc-hide');
  if (q && open && q.items.length) {
    const c = document.getElementById('hc-cap');
    q.items[q.idx].caption = c ? c.value : '';
    q.items[q.idx].tags = (window.hcPickTags || []).slice();
    q.items.push(...news);
    showQ(q.items.length - news.length);
    return;
  }
  openComposer(news[0].file);
  window.hcQ = { items: news, idx: 0 };
  window.hcQRender();
}
function showQ(i) {
  const q = window.hcQ;
  openComposer(q.items[i].file);
  window.hcQ = q;
  q.idx = i;
  window.hcPickTags = (q.items[i].tags || []).slice();
  const c = document.getElementById('hc-cap');
  if (c) { c.value = q.items[i].caption || ''; c.dispatchEvent(new Event('input')); }
  window.hcQRender();
}
window.hcQSwitch = (i) => {
  const q = window.hcQ;
  if (!q || i === q.idx) return;
  const c = document.getElementById('hc-cap');
  q.items[q.idx].caption = c ? c.value : '';
  q.items[q.idx].tags = (window.hcPickTags || []).slice();
  showQ(i);
};
window.hcAdvanceQ = () => {
  const q = window.hcQ;
  if (!q) return;
  q.items.splice(q.idx, 1);
  if (!q.items.length) { window.hcQ = null; const s = document.getElementById('hc-qstrip'); if (s) s.remove(); return; }
  showQ(Math.min(q.idx, q.items.length - 1));
};
window.hcLayout = () => {
  const box = document.querySelector('#hc-scomp .hc-mbar');
  const sc = document.getElementById('hc-scomp');
  const cap = document.getElementById('hc-cap');
  const row = box ? box.querySelector('.hc-mrow') : null;
  const send = document.getElementById('hc-msend');
  const at = document.getElementById('hc-cap-at');
  const ic = box ? box.querySelector('.hc-cap svg') : null;
  const old = box ? box.querySelector('.hc-cap') : null;
  if (!sc || !cap || !row || !send || !at || !ic) return;
  const bar = document.createElement('div');
  bar.id = 'hc-tsbar';
  bar.style.cssText = 'position:fixed;top:0;left:0;right:0;height:64px;z-index:99990;display:flex;align-items:center;gap:10px;padding:0 14px;background:#111b21;box-sizing:border-box;';
  const lbl = document.createElement('span');
  lbl.textContent = 'Your Status :';
  lbl.style.cssText = 'color:#fff;font:600 15px sans-serif;white-space:nowrap;';
  cap.style.cssText = 'flex:1;min-width:0;background:transparent;border:0;outline:none;color:#fff;font:15px sans-serif;padding:0;';
  bar.append(lbl);
  const xb = document.elementFromPoint(34, 34);
  const xbtn = xb && xb.closest ? xb.closest('button') : null;
  if (xbtn && xbtn.getBoundingClientRect().left < 20 && xbtn.getBoundingClientRect().width < 60) {
    xbtn.style.cssText = 'position:static;width:38px;height:38px;border-radius:50%;border:0;background:var(--hc-ac,#1ca7e8);color:#fff;display:flex;align-items:center;justify-content:center;font:600 18px sans-serif;cursor:pointer;flex:none;margin:0;';
    bar.prepend(xbtn);
  }
  sc.appendChild(bar);
  row.style.cssText = 'position:fixed;left:0;right:0;bottom:0;z-index:99990;display:flex;align-items:center;gap:10px;padding:10px 14px;background:#111b21;box-sizing:border-box;';
  row.prepend(ic);
  row.insertBefore(at, send);
  row.insertBefore(cap, at);
  at.textContent = '@';
  at.style.cssText = 'width:40px;height:40px;border:0;border-radius:50%;background:rgba(255,255,255,.12);color:#fff;font:600 18px sans-serif;cursor:pointer;flex:none;';
  send.textContent = 'Send';
  send.style.cssText = 'margin-left:auto;padding:10px 22px;border:0;border-radius:999px;background:var(--hc-ac,#1ca7e8);color:#fff;font:600 15px sans-serif;cursor:pointer;white-space:nowrap;width:auto !important;height:auto !important;min-width:0;flex:none;';
  if (old) old.style.display = 'none';
  const who = row.querySelector('.hc-mwho');
  if (who) who.remove();
  const bl = document.getElementById('hc-tagbot');
  if (bl) bl.style.cssText = 'position:fixed;left:14px;bottom:70px;z-index:99991;line-height:16px;font-size:12px;color:#fff;max-width:60%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:rgba(255,255,255,.14);padding:4px 12px;border-radius:999px;display:' + (bl.style.display || 'none') + ';';
};
window.hcQRemove = (i) => {
  const q = window.hcQ;
  if (!q) return;
  if (i === q.idx) {
    q.items.splice(i, 1);
    if (!q.items.length) { window.hcQ = null; const s = document.getElementById('hc-qstrip'); if (s) s.remove(); document.getElementById('hc-scomp').classList.add('hc-hide'); return; }
    showQ(Math.min(i, q.items.length - 1));
    return;
  }
  const c = document.getElementById('hc-cap');
  q.items[q.idx].caption = c ? c.value : '';
  q.items[q.idx].tags = (window.hcPickTags || []).slice();
  q.items.splice(i, 1);
  if (i < q.idx) q.idx--;
  showQ(q.idx);
};
window.hcQRender = () => {
  const q = window.hcQ;
  const box = document.querySelector('#hc-scomp .hc-mbar');
  let s = document.getElementById('hc-qstrip');
  if (!q || !box) { if (s) s.remove(); return; }
  if (!s) { s = document.createElement('div'); s.id = 'hc-qstrip'; s.style.cssText = 'display:flex !important;flex-direction:row !important;flex-wrap:nowrap !important;align-items:center;gap:8px;overflow-x:auto !important;overflow-y:hidden !important;height:auto !important;min-height:72px;max-height:none !important;position:fixed !important;left:0 !important;right:0 !important;bottom:112px !important;z-index:99989;box-sizing:border-box;padding:8px 10px;background:rgba(0,0,0,.6);'; box.parentElement.insertBefore(s, box); }
  s.textContent = '';
  q.items.forEach((it, i) => {
    if (!it.url) it.url = URL.createObjectURL(it.file);
    const b = document.createElement('button');
    b.type = 'button';
    b.style.cssText = 'display:block;flex:0 0 56px !important;width:56px !important;height:56px !important;padding:0;border-radius:8px;overflow:hidden;cursor:pointer;background:#222;border:' + (i === q.idx ? '2px solid #1ca7e8' : '2px solid transparent') + ';';
    const isV = it.file.type.startsWith('video/');
    const el = document.createElement(isV ? 'video' : 'img');
    el.src = it.url;
    el.style.cssText = 'width:100%;height:100%;object-fit:cover;';
    if (isV) el.muted = true;
    b.appendChild(el);
    b.onclick = () => window.hcQSwitch(i);
    const w = document.createElement('div');
    w.style.cssText = 'position:relative;flex:0 0 56px;width:56px;height:56px;';
    w.appendChild(b);
    const x = document.createElement('button');
    x.type = 'button';
    x.textContent = String.fromCharCode(215);
    x.setAttribute('aria-label', 'Remove');
    x.style.cssText = 'position:absolute;top:-6px;right:-6px;width:22px;height:22px;border-radius:50%;border:2px solid #fff;background:#e53935;color:#fff;font:700 13px sans-serif;line-height:18px;padding:0;cursor:pointer;z-index:2;';
    x.onclick = (e) => { e.stopPropagation(); window.hcQRemove(i); };
    w.appendChild(x);
    s.appendChild(w);
  });
};
document.addEventListener('click', (e) => {
  const t = e.target;
  if (t && t.closest && t.closest('#hc-scomp .hc-mrow svg')) { const fi = document.getElementById('hc-sc-file'); if (fi) fi.click(); }
});
function openComposer(f0) {
  window.hcQ = null;
  $('hc-scomp').classList.remove('hc-hasf');
  window.hcPickTags = [];
pendingFile = null;
const bgs = SBG.map((c, i) => `<button type="button" class="hc-sbgb" data-c="${c}" style="background:${c}"></button>`).join('');
$('hc-scomp').innerHTML = `<div class="hc-scbox">
<div class="hc-sctop"><button type="button" id="hc-sc-x">✕</button><span id="hc-sc-title">Status</span><span id="hc-sc-meta"></span></div>
<div class="hc-sprev hc-hide" id="hc-sprev"></div>
<textarea id="hc-sc-text" maxlength="700" placeholder="Type something…"></textarea>
<div class="hc-sbgs">${bgs}</div>
<div class="hc-sc-actions">
<label class="hc-sbtn">Photo / Video<input type="file" id="hc-sc-file" multiple accept="image/*,video/*" hidden></label>
<button type="button" class="hc-sbtn" id="hc-sc-post">Post</button>
</div>
<div class="hc-mbar"><div class="hc-cap"><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#cfd8dc" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="15" height="15" rx="2"/><path d="M3 16l4-4 4 4 3-3 4 4M21 3v6M18 6h6"/></svg><input id="hc-cap" maxlength="700" placeholder="Add a caption..." autocomplete="off"><button type="button" id="hc-cap-at" aria-label="Tag a friend">@</button></div>
<div class="hc-mrow"><span class="hc-mwho">Status</span><button type="button" id="hc-msend" aria-label="Post"><svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><path d="M3 20l18-8L3 4v6l12 2-12 2z"/></svg></button></div></div>
<div class="hc-sc-note">Video/photo max 50 MB · removed after 24 hours</div>
</div>`;
let bg = SBG[0];
const ta = $('hc-sc-text');
const paint = () => { ta.style.background = bg; };
$('hc-scomp').querySelectorAll('.hc-sbgb').forEach((b) => { b.onclick = () => { bg = b.dataset.c; paint(); }; });
paint();
$('hc-sc-x').onclick = () => $('hc-scomp').classList.add('hc-hide');
$('hc-sc-post').onclick = () => postStatus(bg);
$('hc-scomp').classList.remove('hc-hide');
window.hcLayout();
const cap = $('hc-cap');
$('hc-msend').onclick = () => postStatus(bg);
const closePick = () => { const o = $('hc-mpick'); if (o) o.remove(); };
const openPick = window.hcOpenPick = () => {
  closePick();
  const MAX = 5;
  const ARW = String.fromCharCode(8592), TICK = String.fromCharCode(10003), XX = String.fromCharCode(215);
  const ACC = 'var(--hc-ac,#1ca7e8)', INK = 'var(--link,#14202b)', MUT = 'var(--lmut,#6a7686)', LINE = 'var(--lbg,#e9eefb)', CARD = 'var(--lcard,#fff)';
  const pick = new Map();
  const all = [];
  const seen = new Set();
  const add = (u) => { if (!u || !u.id || u.id === me.id || seen.has(u.id)) return; seen.add(u.id); all.push({ id: u.id, name: u.display_name || u.username, user: u.username }); };
  const typed = [...(window.hcPickTags || []), ...(cap.value.match(/@[A-Za-z0-9_.]+/g) || []).map((t) => t.slice(1))].map((t) => t.toLowerCase());
  convs.map((c) => c.other).filter((o) => o && !o.is_group).forEach(add);
  all.forEach((u) => { if (typed.includes((u.user || '').toLowerCase())) pick.set(u.id, u); });
  const wrap = document.createElement('div');
  wrap.id = 'hc-mpk2';
  wrap.style.cssText = 'position:fixed;inset:0;z-index:100001;display:flex;flex-direction:column;background:' + CARD + ';color:' + INK + ';transform:translateX(100%);transition:transform .25s ease;';
  const top = document.createElement('div');
  top.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 14px;background:' + ACC + ';color:#fff;';
  const back = document.createElement('button');
  back.type = 'button';
  back.textContent = ARW;
  back.style.cssText = 'background:none;border:0;color:inherit;font-size:22px;cursor:pointer;';
  back.onclick = () => wrap.remove();
  const ttl = document.createElement('div');
  ttl.style.cssText = 'flex:1;';
  const h = document.createElement('div');
  h.textContent = 'Add mentions';
  h.style.cssText = 'font-weight:600;font-size:17px;';
  const cnt = document.createElement('div');
  cnt.style.cssText = 'font-size:12px;opacity:.9;';
  ttl.append(h, cnt);
  top.append(back, ttl);
  const sbar = document.createElement('div');
  sbar.style.cssText = 'padding:10px 14px;border-bottom:0.5px solid ' + LINE + ';';
  const sw = document.createElement('div');
  sw.style.cssText = 'position:relative;';
  const inp = document.createElement('input');
  inp.type = 'text';
  inp.placeholder = 'Search friend';
  inp.style.cssText = 'width:100%;padding:10px 40px 10px 12px;border:1px solid ' + MUT + ';border-radius:10px;font:inherit;color:' + INK + ';background:' + CARD + ';box-sizing:border-box;outline:none;';
  const clr = document.createElement('button');
  clr.type = 'button';
  clr.textContent = XX;
  clr.style.cssText = 'position:absolute;right:6px;top:50%;transform:translateY(-50%);width:30px;height:30px;border:0;border-radius:50%;background:none;color:' + ACC + ';font-size:22px;font-weight:600;cursor:pointer;';
  clr.onclick = () => { inp.value = ''; inp.focus(); draw(); };
  sw.append(inp, clr);
  sbar.appendChild(sw);
  const chips = document.createElement('div');
  chips.style.cssText = 'display:flex;flex-wrap:wrap;gap:6px;padding:8px 14px;border-bottom:0.5px solid ' + LINE + ';empty';
  const list = document.createElement('div');
  list.style.cssText = 'flex:1;overflow:auto;padding-bottom:90px;';
  const ok = document.createElement('button');
  ok.type = 'button';
  ok.textContent = TICK;
  ok.style.cssText = 'position:absolute;right:18px;bottom:18px;width:56px;height:56px;border:0;border-radius:50%;background:' + ACC + ';color:#fff;font-size:24px;cursor:pointer;box-shadow:0 6px 14px rgba(0,0,0,.3);';
  wrap.append(top, sbar, chips, list, ok);
  const draw = () => {
    const q = inp.value.trim().toLowerCase();
    cnt.textContent = pick.size + ' selected (max ' + MAX + ')';
    chips.textContent = '';
    pick.forEach((u) => {
      const c = document.createElement('span');
      c.style.cssText = 'display:inline-flex;align-items:center;gap:6px;padding:4px 6px 4px 10px;border-radius:999px;background:' + LINE + ';font-size:13px;';
      const t = document.createElement('span');
      t.textContent = u.name;
      const x = document.createElement('button');
      x.type = 'button';
      x.textContent = XX;
      x.style.cssText = 'border:0;background:none;cursor:pointer;font-size:16px;color:' + MUT + ';';
      x.onclick = () => { pick.delete(u.id); draw(); };
      c.append(t, x);
      chips.appendChild(c);
    });
    list.textContent = '';
    all.filter((u) => !q || u.user.toLowerCase().includes(q) || u.name.toLowerCase().includes(q)).forEach((u) => {
      const row = document.createElement('div');
      row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:12px 16px;cursor:pointer;border-bottom:0.5px solid ' + LINE + ';';
      const txt = document.createElement('div');
      const nm = document.createElement('div');
      nm.textContent = u.name;
      nm.style.fontWeight = '500';
      const un = document.createElement('div');
      un.textContent = '@' + u.user;
      un.style.cssText = 'font-size:12px;color:' + MUT + ';';
      txt.append(nm, un);
      const on = pick.has(u.id);
      const rd = document.createElement('span');
      rd.style.cssText = 'width:22px;height:22px;border-radius:50%;border:2px solid ' + (on ? ACC : MUT) + ';background:' + (on ? ACC : 'none') + ';color:#fff;display:flex;align-items:center;justify-content:center;font-size:13px;flex:none;';
      rd.textContent = on ? TICK : '';
      row.append(txt, rd);
      row.onclick = () => {
        if (pick.has(u.id)) pick.delete(u.id);
        else if (pick.size >= MAX) { toast('You can tag up to 5 people'); return; }
        else pick.set(u.id, u);
        draw();
      };
      list.appendChild(row);
    });
  };
  let st = null;
  inp.oninput = () => {
    clearTimeout(st);
    st = setTimeout(async () => {
      const s = inp.value.trim().replace(/[%,()]/g, '');
      if (s) {
        const { data } = await sb.from('profiles').select('id,username,display_name').or('username.ilike.%' + s + '%,display_name.ilike.%' + s + '%').limit(20);
        (data || []).forEach(add);
      }
      draw();
    }, 300);
  };
  ok.onclick = () => {
    cap.value = cap.value.replace(/@[A-Za-z0-9_.]*/g, '').replace(/[ \t]+/g, ' ').trim();
    window.hcPickTags = [...pick.values()].map((u) => u.user); if (window.hcOnTags) window.hcOnTags();
    window.hcRenderTags();
    cap.dispatchEvent(new Event('input'));
    wrap.remove();
    cap.focus();
  };
  document.body.appendChild(wrap);
  draw();
  requestAnimationFrame(() => { wrap.style.transform = 'translateX(0)'; });
};
$('hc-cap-at').onclick = openPick;
cap.oninput = () => { if (cap.value.endsWith('@')) openPick(); };
let pUrl = null;
const setFile = (f) => {
pendingFile = f;
const pv = $('hc-sprev'), box = $('hc-scomp');
if (pUrl) { URL.revokeObjectURL(pUrl); pUrl = null; }
if (!f) { $('hc-sc-meta').textContent = ''; pv.innerHTML = ''; pv.classList.add('hc-hide'); box.classList.remove('hc-hasf'); $('hc-sc-post').textContent = 'Post'; $('hc-sc-text').placeholder = 'Type something...'; $('hc-sc-file').value = ''; paint(); return; }
const vid = f.type.startsWith('video/');
pUrl = URL.createObjectURL(f);
pv.innerHTML = (vid ? '<video src="' + pUrl + '" controls playsinline muted></video>' : '<img src="' + pUrl + '" alt="">') + '<button type="button" id="hc-sprm"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
pv.classList.remove('hc-hide'); box.classList.add('hc-hasf');
$('hc-sprm').onclick = () => setFile(null);
$('hc-sc-meta').textContent = '';
if (vid) { const pvv = pv.querySelector('video'); pvv.onloadedmetadata = () => { const d = Math.round(pvv.duration || 0); $('hc-sc-meta').textContent = Math.floor(d / 60) + ':' + String(d % 60).padStart(2, '0') + ' \u2022 ' + (f.size / 1048576).toFixed(1) + ' MB'; }; }
$('hc-sc-post').textContent = 'Post ' + (vid ? '(video)' : '(photo)');
$('hc-sc-text').placeholder = 'Add a caption...';
ta.style.background = '';
};
if (f0) { if (f0.size > MAX_FILE) toast('Files larger than 50 MB not allowed'); else setFile(f0); }
$('hc-sc-file').onchange = (e) => {
const f = e.target.files[0];
if (!f) return;
if (f.size > MAX_FILE) { toast('Files larger than 50 MB not allowed'); e.target.value = ''; return; }
e.target.dataset.picked = '1';
openMulti(Array.from(e.target.files || []));
};
}
let pendingFile = null;
async function postStatus(bg) {
let text = ((pendingFile ? $('hc-cap').value : $('hc-sc-text').value) || '').trim();
  if (window.hcPickTags && window.hcPickTags.length) text = [String(text || ''), ...window.hcPickTags.map((u) => '@' + u)].join(' ').trim();
  window.hcPickTags = [];
if (!pendingFile && !text) { toast('Type something or choose a photo/video'); return; }
if (!navigator.onLine) { toast('No internet'); return; }
const btn = $('hc-sc-post');
btn.disabled = true; btn.textContent = 'Posting…'; if ($('hc-msend')) $('hc-msend').disabled = true;
try {
const id = crypto.randomUUID();
let kind = 'text', file_path = null, file_type = null;
if (pendingFile) {
const isImg = pendingFile.type.startsWith('image/');
const body = isImg ? await compress(pendingFile) : pendingFile;
kind = isImg ? 'image' : 'video';
file_path = `${me.id}/${id}`;
file_type = isImg ? 'image/jpeg' : (pendingFile.type || 'video/mp4');
const { error: upErr } = await __tmo(sb.storage.from('status-media').upload(file_path, body, { contentType: file_type, upsert: false }));
if (upErr) throw upErr;
}
const tagIds = [...new Set([...String(text || '').matchAll(/@([A-Za-z0-9_.]+)/g)].map((m) => { const c = convs.find((x) => x.other && !x.other.is_group && x.other.id !== me.id && String(x.other.username || '').toLowerCase() === m[1].toLowerCase()); return c && c.other.id; }).filter(Boolean))].slice(0,5);
const { error } = await sb.from('statuses').insert({ id, user_id: me.id, kind, body: text || null, tagged_user_ids: tagIds.length ? tagIds : null, bg, file_path, file_type, expires_at: new Date(Date.now() + STATUS_HOURS_MS).toISOString() });
if (error) throw error;
pendingFile = null;
$('hc-scomp').classList.add('hc-hide');
try {
const snip = (kind === 'image' ? 'Photo' : kind === 'video' ? 'Video' : String(text || 'Status').slice(0, 40)).replace(/[|\n]/g, ' ');
const seen = {};
for (const mt of String(text || '').matchAll(/@([A-Za-z0-9_.]+)/g)) {
const un = mt[1].toLowerCase(); if (seen[un]) continue; seen[un] = 1;
const cv = convs.find((c) => c.other && !c.other.is_group && c.other.id !== me.id && String(c.other.username || '').toLowerCase() === un);
if (cv) await queue({ id: crypto.randomUUID(), conversation_id: cv.id, body: '\u21A9TG|' + id + '|' + me.id + '|' + kind + '|' + snip + '\nYou were tagged in my status' });
}
} catch (e2) {}
toast('Status posted'); if (window.hcQ) window.hcAdvanceQ();
renderStatusList();
} catch (e) {
toast('Status not posted: ' + (e.message || 'error'));
btn.disabled = false; btn.textContent = 'Post'; if ($('hc-msend')) $('hc-msend').disabled = false;
}
}
async function openMiniProfile(uid) { if (uid === me.id) return; const { data } = await sb.from('profiles').select('*').eq('id', uid).maybeSingle(); if (!data) return toast('Profile not found'); const c = convs.find((x) => x.other && x.other.id === uid); closeViewer(); openCid = (c && c.id) || ('p_' + uid); openOther = { ...data, id: uid, is_group: false }; showProfile(); }
async function reshareStatus(s) {
if (!navigator.onLine) { toast('No internet'); return; }
const cap = (s.body || '').replace(/@[A-Za-z0-9_.]+/g, '').replace(/\s+/g, ' ').trim();
try {
let f = null;
if (s.kind === 'image' || s.kind === 'video') {
const url = await signedUrl('status-media', s.file_path);
if (!url) throw new Error('media');
const rs = await fetch(url);
if (!rs.ok) throw new Error('media');
f = new File([await rs.blob()], 'status', { type: s.file_type || (s.kind === 'image' ? 'image/jpeg' : 'video/mp4') });
}
closeViewer();
openComposer(f);
if (f) { $('hc-cap').value = cap; }
else { $('hc-sc-text').value = cap; const b = [...document.querySelectorAll('#hc-scomp .hc-sbgb')].find((x) => x.dataset.c === s.bg); if (b) b.click(); }
} catch (e) { toast('Reshare failed'); }
}
async function openViewer(ownerId, startId) {
  { const sc = document.getElementById('hc-scomp'); if (sc) sc.style.display = 'none'; }
await loadStatuses();
sItems = allStatuses.filter((s) => s.user_id === ownerId);
if (!sItems.length) { toast('No status'); return startId ? undefined : renderStatusList(); }
sOwnerId = ownerId; sIdx = 0;
const v = $('hc-sviewer');
v.innerHTML = `<div class="hc-vwrap">
<div class="hc-vbars" id="hc-vbars"></div>
<div class="hc-vhead"><button type="button" id="hc-vback" aria-label="Back"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 12H5M12 19l-7-7 7-7"/></svg></button><div class="hc-vwho"><span id="hc-vname"></span></div><span class="hc-vsp"></span><button type="button" id="hc-vdel" class="hc-hide"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14M10 11v6M14 11v6"/></svg></button><button type="button" id="hc-vclose">✕</button></div>
<div class="hc-vstage" id="hc-vstage"></div>
<div class="hc-vtap"><div id="hc-vprev"></div><div id="hc-vnext"></div></div>
<div class="hc-vfoot" id="hc-vfoot"></div>
</div>`;
v.classList.remove('hc-hide');
$('hc-vclose').onclick = closeViewer; $('hc-vback').onclick = closeViewer;
$('hc-vprev').onclick = () => { if (!sSupp) showStatus(sIdx - 1); };
$('hc-vnext').onclick = () => { if (!sSupp) showStatus(sIdx + 1); };
{ const tp = v.querySelector('.hc-vtap'); let ht = null, held = false;
const rel = () => { clearTimeout(ht); if (held) { held = false; resumeS('h'); sSupp = true; setTimeout(() => { sSupp = false; }, 80); } };
tp.addEventListener('pointerdown', () => { held = false; clearTimeout(ht); ht = setTimeout(() => { held = true; pauseS('h'); }, 180); });
['pointerup', 'pointercancel', 'pointerleave'].forEach((e) => tp.addEventListener(e, rel)); }
$('hc-vfoot').onclick = () => { if (sOwnerId === me.id) expandPeek(); };
{ let y0 = null;
v.onpointerdown = (e) => { y0 = e.clientY; };
v.onpointerup = (e) => { if (y0 === null) return; const dy = e.clientY - y0; y0 = null; if (dy < -50 && sOwnerId === me.id && !v.querySelector('.hc-vpanel')) { sSupp = true; setTimeout(() => { sSupp = false; }, 300); expandPeek(); } }; }
showStatus(startId ? Math.max(0, sItems.findIndex((x) => x.id === startId)) : 0);
}
let sPT = null, sEl = 0, sLast = 0, sSupp = false;
const sPauses = new Set(), S_DUR = 15000;
function pauseS(r) { sPauses.add(r); if (sVideo) sVideo.pause(); }
function resumeS(r) { sPauses.delete(r); if (!sPauses.size && sVideo) { const p = sVideo.play(); if (p && p.catch) p.catch(() => {}); } }
function sTick() {
const bar = $('hc-vbars') && $('hc-vbars').children[sIdx];
if (!bar) return;
const n = performance.now();
let p;
if (sVideo) { p = sVideo.duration ? sVideo.currentTime / sVideo.duration : 0; }
else { if (!sPauses.size) sEl += n - sLast; p = sEl / S_DUR; }
sLast = n;
if (p >= 1 && !sVideo) { showStatus(sIdx + 1); return; }
bar.firstChild.style.width = Math.min(100, p * 100) + '%';
}
function closeViewer() {
clearInterval(sPT); sPT = null; sPauses.clear();
if (sVideo) { sVideo.pause(); sVideo = null; }
$('hc-sviewer').classList.add('hc-hide');
$('hc-sviewer').innerHTML = '';
}
async function showStatus(i) {
clearInterval(sPT); sPT = null; sPauses.clear();
if (i < 0) return closeViewer();
if (i >= sItems.length) { const owners = [...new Set(allStatuses.map((x) => x.user_id))]; const nx = owners[owners.indexOf(sOwnerId) + 1]; if (nx) return openViewer(nx); return closeViewer(); }
sIdx = i;
const s = sItems[i];
$('hc-vname').textContent = nameOf(s.user_id);
{ const old = document.querySelector('.hc-vwho .hc-vtime'); if (old) old.remove(); if (s.created_at) $('hc-vname').insertAdjacentHTML('afterend', '<span class="hc-vtime">' + new Date(s.created_at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '</span>'); }
const tg = s.tagged_user_ids || [];
document.getElementById('hc-vtaglist')?.remove();
document.querySelectorAll('.hc-vtags, .hc-vtaglist, .hc-vlist').forEach((x) => x.remove());
if (tg.length && (s.user_id === me.id || tg.includes(me.id))) { const tl = document.createElement('button'); tl.type = 'button'; tl.className = 'hc-vtags'; tl.textContent = (tg.includes(me.id) ? 'Tagged you' : 'Tagged: ' + nameOf(tg[0])) + (tg.length > 1 ? ' + ' + (tg.length - 1) : '') + ' \u25BE'; const ls = document.createElement('div'); ls.className = 'hc-vtaglist'; ls.style.cssText = 'display:none;position:absolute;left:14px;z-index:20;min-width:170px;max-height:240px;overflow:auto;background:#fff;color:#111;border-radius:12px;box-shadow:0 8px 24px rgba(0,0,0,.35);padding:6px 0;'; tg.forEach((id) => { const b = document.createElement('button'); b.type = 'button'; b.style.cssText = 'display:block;width:100%;padding:8px 14px;border:0;background:none;text-align:left;font:inherit;color:inherit;cursor:pointer;'; b.textContent = nameOf(id); b.onclick = (e) => { e.stopPropagation(); openMiniProfile(id); }; ls.appendChild(b); }); tl.onclick = (e) => { e.stopPropagation(); ls.style.top = (tl.offsetTop + tl.offsetHeight + 6) + 'px'; ls.style.display = ls.style.display === 'none' ? 'block' : 'none'; ls.style.display === 'block' ? pauseS('tag') : resumeS('tag'); }; const hd = document.querySelector('.hc-vhead'); if (hd) { hd.after(tl); tl.after(ls); } }
document.getElementById('hc-vmenu')?.remove(); document.getElementById('hc-vmbd')?.remove();

$('hc-vbars').innerHTML = sItems.map((_, k) => `<div class="hc-vbar"><div style="width:${k < i ? 100 : 0}%"></div></div>`).join('');
$('hc-vdel').classList.toggle('hc-hide', s.user_id !== me.id);
$('hc-vdel').onclick = () => deleteStatus(s);
const stage = $('hc-vstage');
sVideo = null;
if (s.kind === 'text' || !s.kind) {
stage.innerHTML = `<div class="hc-vtext" style="background:${s.bg || SBG[0]}">${esc((s.body || '').replace(/@[A-Za-z0-9_.]+/g, '').trim())}</div>`;
} else if (s.kind === 'image') {
const url = await signedUrl('status-media', s.file_path);
stage.innerHTML = url ? `<img src="${url}" alt="">` : '<div class="hc-sempty">Failed to load</div>';
} else {
const url = await signedUrl('status-media', s.file_path);
stage.innerHTML = url ? `<video src="${url}" playsinline autoplay></video>` : '<div class="hc-sempty">Failed to load</div>';
sVideo = stage.querySelector('video');
if (sVideo) sVideo.onended = () => showStatus(sIdx + 1);
}
if (s.body && s.kind !== 'text' && s.kind) stage.insertAdjacentHTML('beforeend', `<div class="hc-vcap">${esc((s.body || '').replace(/@[A-Za-z0-9_.]+/g, '').trim())}</div>`);
if (s.user_id !== me.id && navigator.onLine) {
sb.from('status_views').upsert({ status_id: s.id, viewer_id: me.id }, { onConflict: 'status_id,viewer_id', ignoreDuplicates: true }).then(() => {});
}
const vf = $('hc-vfoot');
vf.className = 'hc-vfoot'; vf.onpointerup = null; if (s.user_id === me.id) { let r = await sb.from('status_views').select('viewer_id, viewed_at').eq('status_id', s.id); if (r.error) r = await sb.from('status_views').select('viewer_id').eq('status_id', s.id); const vw = r.data || []; const vids = [...new Set(vw.map((x) => x.viewer_id))]; if (vids.length) { const { data: pr } = await sb.from('profiles').select('id,display_name,username').in('id', vids); (pr || []).forEach((p) => { profCache[p.id] = p; }); } window.hcPeekRows = vw; renderPeek(vw, false);  }
else {
vf.innerHTML = '<form class="hc-vrep"><input type="text" placeholder="Reply" autocomplete="off"><button type="submit" aria-label="Send"><svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 20l18-8L3 4v6l11 2-11 2z"/></svg></button></form>';
const fm = vf.querySelector('form'), inp = fm.querySelector('input');
if (s.tagged_user_ids && s.tagged_user_ids.includes(me.id)) { const rb = document.createElement('button'); rb.type = 'button'; rb.className = 'hc-vreshare'; rb.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 1l4 4-4 4"/><path d="M3 11V9a4 4 0 014-4h14"/><path d="M7 23l-4-4 4-4"/><path d="M21 13v2a4 4 0 01-4 4H3"/></svg>'; rb.setAttribute('aria-label', 'Reshare'); rb.onclick = () => reshareStatus(s); fm.insertBefore(rb, fm.querySelector('button')); }
inp.onfocus = () => pauseS('in');
inp.onblur = () => resumeS('in');
fm.onsubmit = async (e) => {
e.preventDefault();
const t = inp.value.trim(); if (!t) return;
const cv = convs.find((c) => c.other && c.other.id === s.user_id);
if (!cv) { toast('Open a chat with this user first'); return; }
const snip = s.kind === 'image' ? 'Photo' : s.kind === 'video' ? 'Video' : String(s.body || 'Status').slice(0, 40);
await queue({ id: crypto.randomUUID(), conversation_id: cv.id, body: '\u21A9ST|' + s.id + '|' + s.user_id + '|' + (s.kind || 'text') + '|' + snip.replace(/[|\n]/g, ' ') + '\n' + t });
inp.value = ''; inp.blur(); toast('Reply sent');
};
}
sEl = 0; sLast = performance.now(); sPauses.clear(); clearInterval(sPT); sPT = setInterval(sTick, 50);
const bars = $('hc-vbars').children;
if (bars[i]) bars[i].firstChild.style.transition = 'none';
}
function vTime(t) { const d = new Date(t), n = new Date(), tm = d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); if (d.toDateString() === n.toDateString()) return tm; const y = new Date(n); y.setDate(n.getDate() - 1); return (d.toDateString() === y.toDateString() ? 'Yesterday' : d.toLocaleDateString([], { day: 'numeric', month: 'short' })) + ', ' + tm; }

function renderPeek(rows, expanded) {
const vf = $('hc-vfoot'); vf.className = 'hc-vfoot hc-vpeek' + (expanded ? ' hc-vexp' : ''); vf.style.display = ''; vf.textContent = '';
const ic = (svg) => { const s = document.createElement('span'); s.className = 'hc-vico'; s.innerHTML = svg; return s; };
const SV = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">';
const EYE = SV + '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
const X = SV + '<path d="M18 6L6 18M6 6l12 12"/></svg>';
const USER = SV + '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>';
{ const head = document.createElement('div'); head.className = 'hc-vpeekh'; const pt = document.createElement('span'); pt.textContent = 'Viewers (' + rows.length + ')'; const px = document.createElement('button'); px.type = 'button'; px.setAttribute('aria-label', 'Close'); px.innerHTML = X; px.onclick = (e) => { e.stopPropagation(); renderPeek(rows, false); resumeS('v'); }; head.append(ic(EYE), pt, px); vf.appendChild(head); }
if (!rows.length) { const e = document.createElement('div'); e.className = 'hc-vrow'; const nt = document.createElement('span'); nt.className = 'hc-vn'; nt.textContent = 'No one viewed your story'; e.append(ic(USER), nt); vf.appendChild(e); }
(expanded ? rows : rows.slice(0, 1)).forEach((x) => { const r = document.createElement('div'); r.className = 'hc-vrow'; const nm = document.createElement('span'); nm.className = 'hc-vn'; nm.textContent = nameOf(x.viewer_id); const tm = document.createElement('span'); tm.className = 'hc-vt'; tm.textContent = x.viewed_at ? vTime(x.viewed_at) : ''; r.append(ic(USER), nm, tm); vf.appendChild(r); });
}
function expandPeek() { const vf = $('hc-vfoot'); if (vf.classList.contains('hc-vexp')) return; renderPeek(window.hcPeekRows || [], true); pauseS('v'); }
async function deleteStatus(s) {
if (!(await askConfirm('Delete this status?', 'Delete', true))) return;
await sb.from('statuses').delete().eq('id', s.id);
if (s.file_path) await sb.storage.from('status-media').remove([s.file_path]);
toast('Status deleted');
const di = allStatuses.findIndex((x) => x.id === s.id); if (di >= 0) allStatuses.splice(di, 1);
sItems = sItems.filter((x) => x.id !== s.id);
if (sItems.length) showStatus(Math.min(sIdx, sItems.length - 1)); else closeViewer();
renderStatusList();
}
const stStatus = document.createElement('style');
stStatus.textContent = '.hc-sgroup{padding:10px 16px;font-size:13px;color:#667;font-weight:600}.hc-ssub{font-size:13px;color:#888}.hc-sempty{padding:16px;color:#888;text-align:center}' +
'#hc-tabs{display:flex;background:#1ca7e8;}#hc-tabs button{flex:1;background:none;border:none;color:#dff3fc;padding:12px;font-size:15px;font-weight:600;border-bottom:3px solid transparent}#hc-tabs button.on{color:#fff;border-bottom-color:#fff}' +
'#hc-statusview{background:#fff;min-height:60vh}#hc-statusview .hc-srow{display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #eee;cursor:pointer}#hc-statusview .hc-srow b{display:block;font-size:16px;color:#111}#hc-statusview .hc-av{flex:0 0 52px;width:52px;height:52px;font-size:20px}#hc-scomp,#hc-sviewer{position:fixed;inset:0;z-index:99980;background:#000}' +
'#hc-scomp{background:#fff;color:#111;overflow:auto}.hc-scbox{display:flex;flex-direction:column;gap:12px;padding:12px;min-height:100%}.hc-sctop{display:flex;justify-content:space-between;align-items:center;font-weight:700;padding-bottom:8px}.hc-sctop button{background:none;border:none;font-size:20px;cursor:pointer}' +
'#hc-sc-text{flex:1;min-height:180px;border:none;border-radius:12px;padding:16px;font-size:22px;color:#fff;text-align:center;resize:none}' +
'.hc-sbgs{display:flex;gap:10px;justify-content:center}.hc-sbgb{width:30px;height:30px;border-radius:50%;border:2px solid #fff;cursor:pointer}' +
'.hc-sc-actions{display:flex;gap:10px}.hc-sc-actions .hc-sbtn{flex:1;text-align:center}#hc-sc-post{background:#1ca7e8;color:#fff}#hc-sc-post:disabled{opacity:.5}.hc-sc-note{font-size:12px;color:#888;text-align:center}' +
'.hc-vwrap{position:relative;width:100%;height:100%;color:#fff;display:flex;flex-direction:column}.hc-vbars{position:absolute;top:8px;left:8px;right:8px;display:flex;gap:4px;z-index:3}.hc-vbar{flex:1;height:3px;background:rgba(255,255,255,.35);border-radius:2px;overflow:hidden}.hc-vbar div{height:100%;background:#fff;transition:none}' +
'.hc-vhead{position:relative;margin-top:14px;padding:8px 12px;display:flex;align-items:center;gap:10px;z-index:3;font-weight:700;background:var(--hc-ac,#1ca7e8);box-shadow:0 4px 14px rgba(0,0,0,.35)}.hc-vsp{flex:1}.hc-vhead button{background:none;border:none;color:#fff;font-size:18px;cursor:pointer}' +
'.hc-vtime{display:block;font-size:12px;font-weight:500;opacity:.85}.hc-vcar{font-size:11px}.hc-vprof{position:fixed;inset:0;z-index:100001;background:rgba(0,0,0,.6);display:flex;align-items:center;justify-content:center}.hc-vpcard{background:#fff;color:#111;border-radius:18px;padding:24px;text-align:center;min-width:220px}.hc-vpcard b{display:block;font-size:18px;margin-top:10px}.hc-vpcard span{color:#667;font-size:14px}.hc-vpav{width:84px;height:84px;border-radius:50%;background:#1ca7e8;color:#fff;font-size:34px;font-weight:700;display:flex;align-items:center;justify-content:center;margin:0 auto;overflow:hidden}.hc-vpav img{width:100%;height:100%;object-fit:cover}' + '.hc-vreshare{display:flex;align-items:center;justify-content:center;padding:0;flex:0 0 44px;width:44px;height:44px;border:0;border-radius:50%;background:rgba(255,255,255,.18);color:#fff;font-size:22px;cursor:pointer}#hc-vmore{background:none;border:0;color:#fff;width:48px;height:48px;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}.hc-vmbd{position:absolute;inset:0;z-index:4}.hc-vmenu{position:absolute;top:72px;right:12px;z-index:5;min-width:220px;padding:8px 0;border-radius:16px;background:#111b21;box-shadow:0 8px 24px rgba(0,0,0,.5)}.hc-vmenu div{padding:14px 22px;font-size:17px;font-weight:500;color:#fff;cursor:pointer}.hc-vtaglist{margin:4px 0 0;padding:8px 12px;border-radius:12px;background:rgba(0,0,0,.65);color:#fff;font-size:13px;line-height:1.7;font-weight:500}.hc-vwho{display:flex;flex-direction:column;align-items:flex-start;min-width:0}.hc-vviews{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.hc-vpeekh{display:flex;align-items:center;justify-content:space-between;font-weight:700;font-size:15px;margin-bottom:4px}.hc-vpeekh button{width:30px;height:30px;border-radius:50%;border:0;background:#3b82f6;color:#fff;cursor:pointer}.hc-vfoot.hc-vpeek{display:block;background:#fff;color:#111;border-radius:16px 16px 0 0;padding:8px 16px 10px;max-height:30%;overflow:hidden;box-sizing:border-box;text-align:left}.hc-vfoot.hc-vpeek .hc-vrow{padding:8px 0}.hc-vfoot.hc-vexp{position:absolute;left:0;right:0;bottom:0;max-height:70%;height:70%;overflow-y:auto;border-radius:16px 16px 0 0;z-index:5}.hc-vpeekh{display:flex;align-items:center;gap:10px;font-weight:800;color:#12202b}.hc-vpeekh>span:nth-child(2){flex:1}.hc-vpeekh button{width:38px;height:38px;flex:none;border:0;border-radius:50%;background:linear-gradient(145deg,#5b9cff,#2563eb);color:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 4px 0 #1d4fbf,0 8px 14px rgba(37,99,235,.35)}.hc-vpeekh button svg{width:16px!important;height:16px!important;flex:none}.hc-vico{width:36px;height:36px;flex:none;border-radius:13px;display:flex;align-items:center;justify-content:center;color:#1d4fbf;background:linear-gradient(145deg,#e4eeff,#c4d8fb);box-shadow:inset 0 2px 0 #fff,0 4px 0 #a9c3f2,0 8px 12px rgba(37,99,235,.2)}.hc-vico svg{width:18px;height:18px}.hc-vfoot.hc-vpeek{background:linear-gradient(180deg,#f5f9ff,#e7effc)!important;border-radius:28px 28px 0 0!important;box-shadow:inset 0 2px 0 #fff,0 -8px 22px rgba(30,64,175,.2)!important}.hc-vfoot.hc-vpeek .hc-vrow{display:flex;align-items:center;gap:12px;background:#fff;border:0!important;border-radius:20px;margin:8px 4px;padding:10px 14px!important;box-shadow:inset 0 2px 0 #fff,0 5px 0 #d6e2f7,0 10px 16px rgba(30,64,175,.14)}.hc-vfoot.hc-vpeek .hc-vrow .hc-vn{flex:1}.hc-fab{background:#fff!important;color:#1d4fbf!important;border:0!important;border-radius:50%!important;box-shadow:inset 0 2px 0 #fff,inset 0 -3px 5px rgba(30,64,175,.12),0 5px 0 #c9d9f5,0 12px 18px rgba(30,64,175,.25)!important}.hc-vpeekh button{background:#fff!important;color:#1d4fbf!important;border:2px solid #38bdf8!important;border-radius:50%!important;box-shadow:0 0 14px rgba(56,189,248,.75),inset 0 2px 0 #fff,0 6px 14px rgba(30,64,175,.18)!important}.hc-fab svg,.hc-vpeekh button svg{stroke:#1d4fbf!important}#hc-vback,#hc-sviewer #hc-vdel{width:36px!important;height:36px!important;min-width:36px!important;padding:0!important;border:0!important;border-radius:50%!important;display:flex!important;align-items:center!important;justify-content:center!important;box-shadow:0 2px 6px rgba(0,0,0,.18)!important}#hc-vback{background:#fff!important;color:#1d4fbf!important}#hc-sviewer #hc-vdel{background:#e53935!important;color:#fff!important}#hc-vback svg,#hc-sviewer #hc-vdel svg{width:18px!important;height:18px!important;margin:0!important}#hc-sviewer #hc-vdel svg{stroke:#fff!important}#hc .hc-srow{background:transparent!important;border:0!important;box-shadow:none!important}.hc-vfoot,.hc-vfoot *{text-shadow:none!important}.hc-vhead{border-radius:0 0 26px 26px!important;background:linear-gradient(180deg,#5b9cff,#3b82f6 70%)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),inset 0 -4px 6px rgba(30,64,175,.25),0 8px 16px rgba(30,64,175,.35)!important}.hc-vtags{background:linear-gradient(180deg,#5b9cff,#2563eb)!important;border:0!important;border-radius:999px!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.4),0 6px 14px rgba(30,64,175,.3)!important}.hc-vtags{position:absolute;top:110px;left:14px;z-index:5;margin:0;padding:1px 7px;font-size:10px;font-weight:600;color:#fff;background:rgba(0,0,0,.45);border-radius:999px;cursor:pointer}.hc-vstage{position:relative;min-height:0;flex:1;display:flex;align-items:center;justify-content:center;overflow:hidden}.hc-vstage img,.hc-vstage video{max-width:100%;max-height:100%;object-fit:contain}.hc-vtext{width:100%;height:100%;display:flex;align-items:center;justify-content:center;padding:32px;font-size:26px;text-align:center;white-space:pre-wrap;word-break:break-word}' +
'.hc-vrep{display:flex;gap:8px;align-items:center;text-shadow:none}.hc-vrep input{flex:1;min-width:0;border:0;border-radius:999px;padding:12px 16px;font-size:15px;background:#1f2c34;color:#fff;outline:none}.hc-vrep input::placeholder{color:#8696a0;opacity:1}.hc-vrep button{width:44px;height:44px;border:0;border-radius:50%;background:#1ca7e8;color:#fff;font-size:18px;cursor:pointer}.hc-vtap{touch-action:none;position:absolute;inset:0;display:flex;z-index:2}.hc-vtap>div{flex:1}.hc-vfoot{position:relative;background:#000;padding:14px;text-align:center;font-size:14px;z-index:3;text-shadow:0 1px 3px #000}.hc-vcap{position:absolute;bottom:0;left:0;right:0;text-align:center;padding:8px;background:rgba(0,0,0,.45)}' +
'#hc-sviewer #hc-vdel{display:flex;align-items:center;gap:6px;height:40px;padding:0;width:40px;justify-content:center;border-radius:50%;background:#e53935 !important;border:0;color:#fff !important;font-size:14px;font-weight:700;box-shadow:0 2px 10px rgba(0,0,0,.4)}#hc-sviewer #hc-vdel *{color:#fff !important}#hc-sviewer #hc-vdel:active{transform:scale(.95);background:#c62828 !important}#hc-sviewer #hc-vdel.hc-hide{display:none}#hc-sviewer #hc-vclose{display:none;width:40px;height:40px;padding:0;border-radius:50%;background:rgba(255,255,255,.16);border:1px solid rgba(255,255,255,.3);color:#fff;backdrop-filter:blur(6px);box-shadow:0 2px 10px rgba(0,0,0,.35)}' +
'.hc-vrow{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:12px 4px;border-bottom:1px solid #eee;font-size:15px;flex:none;width:100%;background:none;border-radius:0}.hc-vrow .hc-vn{font-weight:600;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.hc-vrow .hc-vt{flex:0 0 auto;font-size:13px;color:#777;font-weight:500}' +
'#hc-scomp.hc-hasf{background:#000 !important}.hc-hasf .hc-scbox{height:100%;min-height:0;box-sizing:border-box;gap:10px}.hc-hasf .hc-sctop{color:#fff;position:relative;justify-content:space-between}.hc-hasf #hc-sc-title{display:none}.hc-hasf #hc-sc-meta{position:absolute;left:0;right:0;text-align:center;pointer-events:none;font-size:15px}.hc-hasf #hc-sc-x{width:44px;height:44px;border-radius:50%;background:rgba(255,255,255,.14) !important;color:#fff !important;border:0;padding:0;font-size:20px}.hc-hasf #hc-sc-text,.hc-hasf .hc-sbgs,.hc-hasf .hc-sc-actions,.hc-hasf .hc-sc-note{display:none !important}' +
'.hc-sprev{position:relative;flex:1 1 auto;min-height:0;display:flex;align-items:center;justify-content:center;overflow:hidden}.hc-sprev.hc-hide{display:none}.hc-sprev img,.hc-sprev video{max-width:100%;max-height:100%;object-fit:contain}#hc-sprm{position:absolute;top:6px;right:6px;width:34px;height:34px;padding:0;border:0;border-radius:50%;background:rgba(0,0,0,.6) !important;color:#fff !important;font-size:16px;cursor:pointer}' +
'.hc-mbar{display:none;flex-direction:column;gap:10px}.hc-hasf .hc-mbar{display:flex}.hc-cap{display:flex;align-items:center;gap:12px;background:#121b22;border-radius:999px;padding:8px 10px 8px 14px}.hc-cap input{flex:1;min-width:0;border:0 !important;outline:0;background:transparent !important;color:#fff !important;font-size:17px;padding:8px 0;box-shadow:none !important}.hc-cap input::placeholder{color:#9aa7b0}#hc-cap-at{width:40px;height:40px;padding:0;border:0;border-radius:50%;background:transparent !important;color:#fff !important;font-size:24px;box-shadow:none !important}.hc-mrow{display:flex;align-items:center;justify-content:space-between}.hc-mwho{background:#121b22;color:#e9edef;border-radius:999px;padding:10px 16px;font-size:15px}#hc-msend{width:56px;height:56px;padding:0;border:0;border-radius:50%;background:#1ca7e8 !important;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,.45)}#hc-msend:disabled{opacity:.5}' +
'#hc-mpick{position:fixed;left:0;right:0;bottom:0;max-height:60%;overflow:auto;background:#fff;color:#111;border-radius:16px 16px 0 0;padding:8px 14px 14px;z-index:6}.hc-mph{display:flex;justify-content:space-between;align-items:center;font-weight:700;padding:8px 0}#hc-mpx{width:36px;height:36px;padding:0;border-radius:50%}.hc-mpi{display:flex;justify-content:space-between;gap:10px;padding:12px 4px;border-bottom:1px solid #eee;cursor:pointer}.hc-mpi span{color:#777}.hc-men{color:#7fd4ff}.hc-vcap .hc-men{color:#7fd4ff}' +
'.hc-vpanel{position:absolute;left:0;right:0;bottom:0;height:70%;box-sizing:border-box;overflow:auto;background:#fff;color:#111;border-radius:16px 16px 0 0;padding:12px;z-index:5}' +
'.hc-once:hover{opacity:.8}.hc-ck:hover{opacity:.8}.hc-lp-card{display:block;text-decoration:none;color:#111;background:rgba(0,0,0,.05);border-radius:8px;overflow:hidden;margin-top:4px;border-left:3px solid #1ca7e8}.hc-lp-card img{width:100%;max-height:160px;object-fit:cover;display:block}.hc-lp-t{font-weight:600;padding:6px 8px 0;font-size:14px}.hc-lp-d{font-size:12px;color:#555;padding:2px 8px}.hc-lp-s{font-size:11px;color:#1a73e8;padding:2px 8px 6px}.hc-link{color:#1a73e8;text-decoration:underline;word-break:break-all}.hc-viewrow{cursor:pointer;color:#1a73e8;font-weight:600}.hc-doc,.hc-vid{display:block}';
document.head.appendChild(stStatus);
})();
