(function () {
  var s = document.createElement('style');
  s.textContent = '.koptri-note-box{margin-top:8px;padding:10px 12px;border-radius:10px;background:#f0fdf4;border:1px solid #86efac;color:#14532d;font-size:12px;line-height:1.5}' +
    '.koptri-note-box ul{margin:4px 0 0 16px;padding:0}' +
    '.koptri-sim-box{margin-top:10px;padding:14px;border-radius:12px;background:#f8fafc;border:1px solid #cbd5e1;font-size:12px;color:#1e293b}' +
    'div#koptri-sim-box .koptri-sim-row,div#koptri-sim-box .koptri-sim-row.portal-card-wajib,div#koptri-sim-box .koptri-sim-row span{background:transparent!important;border:none!important;padding:0!important;min-height:0!important;color:#334155!important;font-weight:400!important}' +
    'div#koptri-sim-box .koptri-sim-row{display:flex!important;justify-content:space-between!important;align-items:flex-start!important;gap:12px!important;padding:5px 0!important;border-bottom:1px dashed #e2e8f0!important}' +
    'div#koptri-sim-box .koptri-sim-row span:first-child{flex:1!important;line-height:1.35!important}' +
    'div#koptri-sim-box .koptri-sim-row span:last-child{white-space:nowrap!important;text-align:right!important;font-variant-numeric:tabular-nums!important}' +
    'div#koptri-sim-box .koptri-sim-row.sim-highlight span{font-weight:700!important;color:#0f766e!important}' +
    'div#koptri-sim-box .sim-divider{height:1px;background:#cbd5e1;margin:6px 0}' +
    'div#koptri-sim-box .koptri-sim-row:last-child,div#koptri-sim-box .koptri-sim-row:last-child span{border-bottom:none!important;font-weight:700!important;color:#0f172a!important;font-size:13px!important}' +
    '.koptri-readonly{background:#e2e8f0!important;color:#334155!important;font-weight:700!important;pointer-events:none}' +
    '.btn-refresh-mobile{background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.35);color:#fff;padding:6px 10px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer}' +
    '#koptri-toast{position:fixed;top:-55px;left:50%;transform:translateX(-50%);background:#0f766e;color:#fff;padding:9px 18px;border-radius:999px;font-size:12px;font-weight:700;z-index:10001;box-shadow:0 6px 18px rgba(0,0,0,.25);transition:top .3s ease;white-space:nowrap}' +
    '#koptri-toast.show{top:16px}' +
    '#koptri-sim-fab{position:fixed;right:14px;bottom:72px;z-index:9999;background:#0f172a;color:#f8fafc;border:1px solid #334155;border-radius:999px;padding:8px 14px;font-size:11px;font-weight:700;cursor:pointer}' +
    '#koptri-sim-fab.active-mode{background:#d97706;border-color:#fbbf24;color:#fff}' +
    '#koptri-sim-drawer{position:fixed;left:12px;right:12px;bottom:116px;z-index:9999;background:#fff;border:1px solid #cbd5e1;border-radius:16px;padding:14px;box-shadow:0 10px 25px rgba(0,0,0,.2);font-size:12px;color:#1e293b;display:none;max-width:440px;margin:0 auto}' +
    '.sim-ctrl-row{margin-bottom:8px}.sim-ctrl-row label{display:block;font-size:11px;font-weight:600;color:#475569;margin-bottom:3px}' +
    '.sim-ctrl-row select,.sim-ctrl-row input{width:100%;padding:6px 8px;border:1px solid #cbd5e1;border-radius:8px;font-size:12px;box-sizing:border-box}' +
    '.sim-grid-2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.sim-btn-apply{width:100%;padding:8px;border:none;border-radius:8px;background:#0d9488;color:#fff;font-weight:700;cursor:pointer}';
  document.head.appendChild(s);
})();

window.koptriShowToast = function (pesan) {
  var t = document.getElementById('koptri-toast');
  if (!t) { t = document.createElement('div'); t.id = 'koptri-toast'; document.body.appendChild(t); }
  t.textContent = pesan;
  t.classList.add('show');
  setTimeout(function () { t.classList.remove('show'); }, 2400);
};

window.koptriReloadGithubScripts = function (callback) {
  var ghHost = 'triandalsolusi-cell.github.io';
  var base = 'https://' + ghHost + '/KOPTRI/';
  var files = new Array('kp-1.js', 'kp-2.js', 'kp-3.js', 'kp-4.js');
  var loaded = 0;
  for (var i = 0; i < files.length; i++) {
    var sc = document.createElement('script');
    sc.src = base + files[i] + '?v=' + Date.now();
    sc.async = false;
    sc.onload = sc.onerror = function () {
      loaded++;
      if (loaded >= files.length && typeof callback === 'function') callback();
    };
    document.body.appendChild(sc);
  }
};

window.koptriMobileRefresh = function (btnEl) {
  var uid = (window.STATE && STATE.user && STATE.user.id) ? STATE.user.id : sessionStorage.getItem('KOPTRI_DEV_LOGIN_ID');
  if (btnEl) btnEl.style.opacity = '0.5';
  window.koptriShowToast('Memperbarui aplikasi & data...');
  window.koptriReloadGithubScripts(function () {
    if (!uid) {
      if (btnEl) btnEl.style.opacity = '1';
      window.koptriShowToast('Aplikasi berhasil diperbarui');
      return;
    }
    google.script.run.withSuccessHandler(function (res) {
      if (btnEl) btnEl.style.opacity = '1';
      if (res && res.success) {
        window.KOPTRI_CACHE = {};
        STATE.user = res.user; STATE.config = res.config;
        STATE.riwayat = res.riwayat || []; STATE.pendingKetua = res.pendingKetua || [];
        if (typeof renderApp === 'function') renderApp();
      }
      if (window.KOPTRI_RUN) window.KOPTRI_RUN(true);
      window.koptriShowToast('Berhasil diperbarui');
    }).portalApi_login(uid);
  });
};

(function () {
  var startY = 0;
  document.addEventListener('touchstart', function (e) {
    if (window.scrollY <= 2 && e.touches.length === 1) startY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (startY > 0 && window.scrollY <= 2 && e.changedTouches.length === 1) {
      if (e.changedTouches[0].clientY - startY > 110) {
        window.koptriMobileRefresh(document.getElementById('btnRefreshMobile'));
      }
    }
    startY = 0;
  }, { passive: true });
})();
// ============================================================================
// LOADER TUNGGAL UNTUK FILE PERBAIKAN (kp-perbaikan.js)
// ============================================================================
(function () {
  var ghHost = 'triandalsolusi-cell.github.io';
  var base = 'https://' + ghHost + '/KOPTRI/';
  var sc = document.createElement('script');
  sc.src = base + 'kp-perbaikan.js?v=' + Date.now();
  sc.async = false;
  document.body.appendChild(sc);
})();
// === [START PATCH-ID: KOPTRI-LOADER-GUARD] ===
(function () {
  if (window.__KP_PERBAIKAN_REQUESTED__) return;
  window.__KP_PERBAIKAN_REQUESTED__ = true;

  var ghHost = 'triandalsolusi-cell.github.io';
  var base = 'https://' + ghHost + '/KOPTRI/';
  var sc = document.createElement('script');
  sc.src = base + 'kp-perbaikan.js?v=' + Date.now();
  sc.async = false;
  document.body.appendChild(sc);
})();
// === [END PATCH-ID: KOPTRI-LOADER-GUARD] ===
