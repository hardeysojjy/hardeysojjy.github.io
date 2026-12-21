const cfg = window.HS_CONFIG || {};
let sb = null;
if (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase) {
  sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
}
const $ = (id) => document.getElementById(id);
function showMsg(text, ok) {
  const el = $("msg"); if (!el) return;
  el.textContent = text; el.className = "msg " + (ok ? "ok" : "err");
}
function needBackend() {
  if (!sb) { showMsg("Client accounts are being switched on. Please message HARDEYSOJJY on WhatsApp for now."); return true; }
  return false;
}
async function currentUser() {
  if (!sb) return null;
  const { data } = await sb.auth.getUser();
  return data.user || null;
}
async function requireUser(next) {
  if (needBackend()) return null;
  const user = await currentUser();
  if (!user) { location.href = "account.html?next=" + encodeURIComponent(next || "dashboard.html"); return null; }
  return user;
}
const PACKAGES = {
  "Website Basic": 80, "Website Standard": 120, "Website Premium": 220,
  "Logo Basic": 45, "Logo Standard": 95, "Logo Premium": 150
};
