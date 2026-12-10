// === [CORE: KP-2] CSS, REFRESH, TOAST, PTR & LOADER PERBAIKAN ===
(function () {
  if (window.__KP2_CORE_LOADED__) return;
  window.__KP2_CORE_LOADED__ = true;

  var st = document.createElement('style');
  st.textContent = [
    '.portal-hidden-box, .koptri-hide-legacy { display: none !important; visibility: hidden !important; }',
    '.portal-equal-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 12px !important; align-items: stretch !important; }',
    '.portal-card-wajib { background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%) !important; border: 1px solid #6ee7b7 !important; border-radius: 14px !important; padding: 14px !important; display: flex !important; flex-direction: column !important; justify-content: space-between !important; min-height: 112px !important; }',
    '.portal-card-wajib * { color: #065f46 !important; }',
    '.portal-card-pinjaman { background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%) !important; border: 1px solid #fcd34d !important; border-radius: 14px !important; padding: 14px !important; display: flex !important; flex-direction: column !important; justify-content: space-between !important; min-height: 112px !important; }',
    '.portal-card-pinjaman * { color: #92400e !important; }',
    '.tenor-progress-wrap { margin-top: 8px; padding-top: 6px; border-top: 1px dashed rgba(146,64,14,0.25); }',
    '.tenor-progress-meta { display: flex; justify-content: space-between; font-size: 11px; font-weight: 600; margin-bottom: 4px; }',
    '.tenor-bar-bg { width: 100%; height: 6px; background: rgba(146,64,14,0.16); border-radius: 999px; overflow: hidden; }',
    '.tenor-bar-fill { height: 100%; background: #d97706; border-radius: 999px; }',
    '.koptri-note-box { margin-top: 8px; padding: 10px 12px; border-radius: 10px; background: #f0fdf4; border: 1px solid #86efac; color: #14532d; font-size: 12px; line-height: 1.5; }',
    '.koptri-note-box ul { margin: 4px 0 0 16px; padding: 0; }',
    '.koptri-sim-box { margin-top: 10px; padding: 14px; border-radius: 12px; background: #f8fafc; border: 1px solid #cbd5e1; font-size: 12px; color: #1e293b; }',
    'div#koptri-sim-box .koptri-sim-row, div#koptri-sim-box .koptri-sim-row.portal-card-wajib, div#koptri-sim-box .koptri-sim-row span { background: transparent !important; border: none !important; padding: 0 !important; min-height: 0 !important; color: #334155 !important; font-weight: 400 !important; }',
    'div#koptri-sim-box .koptri-sim-row { display: flex !important; justify-content: space-between !important; align-items: flex-start !important; gap: 12px !important; padding: 5px 0 !important; border-bottom: 1px dashed #e2e8f0 !important; }',
    'div#koptri-sim-box .koptri-sim-row span:first-child { flex: 1 !important; text-align: left !important; line-height: 1.35 !important; }',
    'div#koptri-sim-box .koptri-sim-row span:last-child { white-space: nowrap !important; text-align: right !important; font-variant-numeric: tabular-nums !important; }',
    'div#koptri-sim-box .koptri-sim-row.sim-highlight span { font-weight: 700 !important; color: #0f766e !important; }',
    'div#koptri-sim-box .sim-divider { height: 1px; background: #cbd5e1; margin: 6px 0; }',
    'div#koptri-sim-box .koptri-sim-row:last-child, div#koptri-sim-box .koptri-sim-row:last-child span { border-bottom: none !important; font-weight: 700 !important; color: #0f172a !important; font-size: 13px !important; }',
    '#koptri-tenor-div { width: 100%; padding: 10px 12px; border: 1px solid #cbd5e1; border-radius: 10px; font-size: 14px; background: #e2e8f0; color: #334155; font-weight: 700; user-select: none; }',
    '#koptri-toast { position: fixed; top: -55px; left: 50%; transform: translateX(-50%); background: #0f766e; color: #fff; padding: 9px 18px; border-radius: 999px; font-size: 12px; font-weight: 700; z-index: 10005; box-shadow: 0 6px 18px rgba(0,0,0,0.25); transition: top 0.3s ease; white-space: nowrap; }',
    '#koptri-toast.show { top: 16px; }'
  ].join('\n');
  document.head.appendChild(st);
})();

window.koptriShowToast = function (pesan) {
  var t = document.getElementById('koptri-toast');
  if (!t) { t = document.createElement('div'); t.id = 'koptri-toast'; document.body.appendChild(t); }
  t.textContent = pesan;
  t.classList.add('show');
  setTimeout(function () { t.classList.remove('show'); }, 2400);
};

window.koptriReloadPerbaikan = function (cb) {
  var ghHost = 'triandalsolusi-cell.github.io';
  var sc = document.createElement('script');
  sc.src = 'https://' + ghHost + '/KOPTRI/kp-perbaikan.js?v=' + Date.now();
  sc.async = false;
  sc.onload = sc.onerror = function () { if (typeof cb === 'function') cb(); };
  document.body.appendChild(sc);
};

window.koptriMobileRefresh = function (btnEl) {
  var uid = (window.STATE && STATE.user && STATE.user.id) ? STATE.user.id : sessionStorage.getItem('KOPTRI_DEV_LOGIN_ID');
  if (btnEl) btnEl.style.opacity = '0.5';
  window.koptriShowToast('Memperbarui aplikasi & data...');
  window.koptriReloadPerbaikan(function () {
    if (!uid) {
      if (btnEl) btnEl.style.opacity = '1';
      if (window.KOPTRI_RUN) window.KOPTRI_RUN(true);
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
  document.addEventListener('touchstart', function (e) { if (window.scrollY <= 2 && e.touches.length === 1) startY = e.touches[0].clientY; }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (startY > 0 && window.scrollY <= 2 && e.changedTouches.length === 1 && (e.changedTouches[0].clientY - startY > 110)) {
      window.koptriMobileRefresh(document.getElementById('btnRefreshMobile'));
    }
    startY = 0;
  }, { passive: true });

  if (!window.__KP_PERBAIKAN_BOOTED__) {
    window.__KP_PERBAIKAN_BOOTED__ = true;
    window.koptriReloadPerbaikan();
  }
})();
