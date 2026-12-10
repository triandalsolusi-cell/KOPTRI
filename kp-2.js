// === [START PATCH-ID: KP2-BASE-CSS] STYLING & TOAST ===
(function () {
  if (window.__KP2_CSS_LOADED__) return;
  window.__KP2_CSS_LOADED__ = true;

  var s = document.createElement('style');
  s.textContent = [
    '.koptri-note-box{margin-top:8px;padding:10px 12px;border-radius:10px;background:#f0fdf4;border:1px solid #86efac;color:#14532d;font-size:12px;line-height:1.5}',
    '.koptri-note-box ul{margin:4px 0 0 16px;padding:0}',
    '.koptri-sim-box{margin-top:10px;padding:14px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:12px;color:#1e293b}',
    '.koptri-readonly{background:#e2e8f0!important;color:#334155!important;font-weight:700!important;pointer-events:none}',
    '.btn-refresh-mobile{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);color:#fff;padding:6px 10px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer}',
    '#koptri-toast{position:fixed;top:-55px;left:50%;transform:translateX(-50%);background:#0f766e;color:#fff;padding:9px 18px;border-radius:999px;font-size:12px;font-weight:700;z-index:10001;box-shadow:0 6px 18px rgba(0,0,0,.25);transition:top .3s ease;white-space:nowrap}',
    '#koptri-toast.show{top:16px}',
    '#koptri-sim-fab{position:fixed;right:14px;bottom:72px;z-index:9999;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:8px 14px;font-size:11px;font-weight:700;cursor:pointer}',
    '#koptri-sim-fab.active-mode{background:#d97706;border-color:#fbbf24;color:#fff}',
    '#koptri-sim-drawer{position:fixed;left:12px;right:12px;bottom:116px;z-index:9999;background:#fff;border:1px solid #cbd5e1;border-radius:16px;padding:14px;box-shadow:0 10px 25px rgba(0,0,0,.2);font-size:12px;color:#1e293b;display:none;max-width:440px;margin:0 auto}',
    '.sim-ctrl-row{margin-bottom:8px}.sim-ctrl-row label{display:block;font-size:11px;font-weight:600;color:#475569;margin-bottom:3px}',
    '.sim-ctrl-row select,.sim-ctrl-row input{width:100%;padding:6px 8px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;box-sizing:border-box}',
    '.sim-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sim-btn-apply{width:100%;padding:8px;border:none;border-radius:8px;background:#0d9488;color:#fff;font-weight:700;cursor:pointer}'
  ].join('\n');
  document.head.appendChild(s);
})();

window.koptriShowToast = function (pesan) {
  var t = document.getElementById('koptri-toast');
  if (!t) {
    t = document.createElement('div');
    t.id = 'koptri-toast';
    document.body.appendChild(t);
  }
  t.textContent = pesan;
  t.classList.add('show');
  setTimeout(function () { t.classList.remove('show'); }, 2200);
};
// === [END PATCH-ID: KP2-BASE-CSS] ===
