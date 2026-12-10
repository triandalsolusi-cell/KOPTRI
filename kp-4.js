// === [START REDESIGN: KP-4 PART 1] CSS, TOAST & RENDERER ===
(function () {
  if (window.__KP4_V2_LOADED__) return;
  window.__KP4_V2_LOADED__ = true;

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

window.KOPTRI_BUILD_HTML = function (d) {
  var rows = new Array(
    '<div class="koptri-sim-box">',
    '<div class="koptri-sim-row"><span>Nominal Pengajuan</span><span>Rp ' + d.pokok.toLocaleString('id-ID') + '</span></div>',
    '<div class="koptri-sim-row"><span>Biaya Administrasi (1%)</span><span>- Rp ' + d.admin.toLocaleString('id-ID') + '</span></div>'
  );
  if (d.pot > 0) rows.push('<div class="koptri-sim-row"><span>' + d.lblPot + '</span><span>- Rp ' + d.pot.toLocaleString('id-ID') + '</span></div>');
  rows.push(
    '<div class="koptri-sim-row sim-highlight"><span>Dana Diterima Bersih</span><span>Rp ' + d.cair.toLocaleString('id-ID') + '</span></div>',
    '<div class="sim-divider"></div>',
    '<div class="koptri-sim-row"><span>Cicilan Pinjaman (' + d.tenor + ' Bulan)</span><span>Rp ' + d.cicil.toLocaleString('id-ID') + ' / bulan</span></div>',
    '<div class="koptri-sim-row"><span>Simpanan Wajib per Bulan</span><span>+ Rp ' + d.wajib.toLocaleString('id-ID') + '</span></div>'
  );
  if (d.lain > 0) rows.push('<div class="koptri-sim-row"><span>' + d.lblLain + '</span><span>+ Rp ' + d.lain.toLocaleString('id-ID') + '</span></div>');
  rows.push('<div class="koptri-sim-row"><span>Estimasi Total Tagihan Bulan Depan</span><span>Rp ' + d.totalDepan.toLocaleString('id-ID') + '</span></div></div>');
  return rows.join('');
};
// === [END REDESIGN: KP-4 PART 1] ===
// === [START REDESIGN: KP-4 PART 2] REFRESH, RINGKASAN & DROPDOWN ===
window.koptriMobileRefresh = function (btnEl) {
  var uid = (window.STATE && STATE.user && STATE.user.id) ? STATE.user.id : sessionStorage.getItem('KOPTRI_DEV_LOGIN_ID');
  if (btnEl) btnEl.style.opacity = '0.5';
  window.koptriShowToast('Memperbarui aplikasi & data...');
  var ghHost = 'triandalsolusi-cell.github.io';
  var sc = document.createElement('script');
  sc.src = 'https://' + ghHost + '/KOPTRI/kp-perbaikan.js?v=' + Date.now();
  sc.async = false;
  sc.onload = sc.onerror = function () {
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
      window.KOPTRI_RUN(true);
      window.koptriShowToast('Berhasil diperbarui');
    }).portalApi_login(uid);
  };
  document.body.appendChild(sc);
};

window.KOPTRI_PREPARE_UI = function () {
  if (window.pasangKontrolBantu) window.pasangKontrolBantu();
  var logoutBtn = document.querySelector('.btn-logout');
  if (logoutBtn && !document.getElementById('btnRefreshMobile')) {
    var b = document.createElement('button');
    b.id = 'btnRefreshMobile'; b.type = 'button';
    b.style.cssText = 'background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.35);color:#fff;padding:6px 10px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;';
    b.innerHTML = '&#8635;'; b.onclick = function () { window.koptriMobileRefresh(this); };
    logoutBtn.parentElement.insertBefore(b, logoutBtn);
  }

  var cfg = window.KOPTRI_CFG, sb = window.KOPTRI_SANDBOX;
  if (!cfg || !sb) return null;

  var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n, wCard = null, pCard = null;
  while ((n = w.nextNode())) {
    var raw = (n.nodeValue || '').trim(), low = raw.toLowerCase();
    if (/^koperasi\b/i.test(raw) && raw.length < 60 && !/simpan|pinjam|syarat|anda/i.test(raw) && raw !== 'Koperasi Tridaya Andal Solusi') n.nodeValue = 'Koperasi Tridaya Andal Solusi';
    if (low === 'simpanan pokok' || low === 'simpanan sukarela') { var bx = n.parentElement && n.parentElement.parentElement; if (bx && (bx.textContent || '').length < 180) bx.classList.add('portal-hidden-box'); }
    if (low === 'simpanan wajib') { var wb = n.parentElement && n.parentElement.parentElement; if (wb && !wb.closest('#koptri-sim-box') && (wb.textContent || '').length < 220) { wb.classList.add('portal-card-wajib'); wCard = wb; } }
    if (low === 'total simpanan pokok + wajib' || low === 'total simpanan' || (low === 'sisa pinjaman' && n.parentElement && n.parentElement.parentElement && n.parentElement.parentElement.dataset.pinj)) {
      if (low.indexOf('total simpanan') === 0) n.nodeValue = 'Sisa Pinjaman';
      var pb = n.parentElement && n.parentElement.parentElement;
      if (pb) { pb.dataset.pinj = '1'; pb.classList.add('portal-card-pinjaman'); pCard = pb; }
    }
    if (low === 'total bayar bulanan' || low.indexOf('potongan simpanan wajib / bln') === 0) { var ob = n.parentElement && n.parentElement.parentElement && n.parentElement.parentElement.parentElement; if (ob && ob.id !== 'koptri-sim-box') ob.classList.add('koptri-hide-legacy'); }
    if (low.indexOf('syarat:') === 0 && n.parentElement && n.parentElement.id !== 'koptri-dynamic-note') n.parentElement.classList.add('koptri-hide-legacy');
  }
  if (wCard && pCard && wCard.parentElement === pCard.parentElement) wCard.parentElement.classList.add('portal-equal-grid');

  var valTot = document.getElementById('valTotalSimpanan');
  if (pCard && !pCard.querySelector('.tenor-progress-wrap')) {
    var pr = document.createElement('div'); pr.className = 'tenor-progress-wrap';
    pr.innerHTML = '<div class="tenor-progress-meta"><span>Progres Tenor</span><span>-/-</span></div><div class="tenor-bar-bg"><div class="tenor-bar-fill" style="width:0%"></div></div>';
    pCard.appendChild(pr);
  }
  if (sb.aktif && pCard) {
    var totSisa = (sb.punyaReguler ? sb.sisaPokok : 0) + (sb.punyaInstan ? sb.nominalInstan : 0);
    if (valTot) valTot.textContent = 'Rp ' + totSisa.toLocaleString('id-ID');
    var prog = pCard.querySelector('.tenor-progress-wrap');
    if (prog) {
      var ada = sb.punyaReguler && sb.sisaPokok > 0 && sb.tenorTotal > 0;
      var pct = ada ? Math.min(100, Math.round((sb.tenorJalan / sb.tenorTotal) * 100)) : 0;
      prog.innerHTML = '<div class="tenor-progress-meta"><span>Progres Tenor</span><span>' + (ada ? sb.tenorJalan + ' / ' + sb.tenorTotal + ' Bulan' : '-/-') + '</span></div><div class="tenor-bar-bg"><div class="tenor-bar-fill" style="width:' + pct + '%"></div></div>';
    }
  }

  var selJ = document.getElementById('jenisPinjaman'), selN = document.getElementById('nominalPinjaman'), selT = document.getElementById('tenorPinjaman');
  if (!selJ || !selN || !selT) return null;

  var sisaReg = sb.aktif ? (sb.punyaReguler ? sb.sisaPokok : 0) : (valTot ? (Number((valTot.textContent || '').replace(/[^\d]/g, '')) || 0) : 0);
  var adaIns = sb.aktif ? sb.punyaInstan : false;
  var tagIns = adaIns ? (sb.nominalInstan + Math.round(sb.nominalInstan * 0.02)) : 0;
  var wajibLunasTopUp = sisaReg + tagIns;

  if (selJ.options.length !== 3 || selJ.options[0].value !== 'Reguler') {
    selJ.innerHTML = '<option value="Reguler">Reguler</option><option value="Top Up">Top Up</option><option value="Instan">Instan</option>';
    selJ.value = (sisaReg > 0) ? 'Top Up' : 'Reguler';
  }
  selJ.options[0].disabled = (sisaReg > 0); selJ.options[0].textContent = (sisaReg > 0) ? 'Reguler (Nonaktif - Ada Pinjaman Aktif)' : 'Reguler';
  selJ.options[1].disabled = (sisaReg <= 0); selJ.options[1].textContent = (sisaReg <= 0) ? 'Top Up (Khusus Pinjaman Aktif)' : 'Top Up';
  selJ.options[2].disabled = adaIns; selJ.options[2].textContent = adaIns ? 'Instan (Nonaktif - Ada Instan Aktif)' : 'Instan';
  if (selJ.options[selJ.selectedIndex] && selJ.options[selJ.selectedIndex].disabled) {
    for (var x = 0; x < 3; x++) if (!selJ.options[x].disabled) { selJ.selectedIndex = x; break; }
  }

  var jenis = selJ.value || 'Reguler';
  var list = (jenis === 'Instan') ? cfg.NOM_INSTAN : (jenis === 'Top Up' ? cfg.NOM_REG.filter(function (v) { return (v - Math.round(v * 0.01) - wajibLunasTopUp) > 0; }) : cfg.NOM_REG);
  if (!list || list.length === 0) list = new Array(0);

  if (selN.options.length !== list.length || Number(selN.options[0].value) !== list[0]) {
    var pv = Number(selN.value) || 0; selN.innerHTML = '';
    for (var k = 0; k < list.length; k++) {
      var o = document.createElement('option'); o.value = String(list[k]);
      o.textContent = list[k] > 0 ? ('Rp ' + list[k].toLocaleString('id-ID')) : 'Plafon Maksimal Tercapai';
      selN.appendChild(o);
    }
    selN.value = (list.indexOf(pv) !== -1) ? String(pv) : String(list[0]);
  }

  var divDisp = document.getElementById('koptri-tenor-div');
  if (!divDisp) {
    divDisp = document.createElement('div'); divDisp.id = 'koptri-tenor-div';
    selT.style.display = 'none'; selT.parentElement.insertBefore(divDisp, selT);
  }
  var nom = Number(selN.value) || (list[0] || 0);
  var tenor = cfg.hitungTenor(jenis, nom);
  var teksTenor = tenor + ' Bulan';
  if (divDisp.textContent !== teksTenor) divDisp.textContent = teksTenor;
  if (selT.options.length !== 1 || Number(selT.value) !== tenor) {
    selT.innerHTML = '<option value="' + tenor + '">' + teksTenor + '</option>';
    selT.value = String(tenor);
  }

  var nb = document.getElementById('koptri-dynamic-note');
  if (!nb && selJ.parentElement) { nb = document.createElement('div'); nb.id = 'koptri-dynamic-note'; nb.className = 'koptri-note-box'; selJ.parentElement.appendChild(nb); }
  if (nb && nb.dataset.j !== jenis) { nb.innerHTML = cfg.NOTE[jenis]; nb.dataset.j = jenis; }

  return { selJ: selJ, selN: selN, selT: selT, jenis: jenis, nom: nom, tenor: tenor, sisaReg: sisaReg, tagIns: tagIns };
};
// === [END REDESIGN: KP-4 PART 2] ===
// === [START REDESIGN: KP-4 PART 3] SIMULASI, SUBMIT, PTR & EVENT ===
window.KOPTRI_RUN = function (force) {
  var st = window.KOPTRI_PREPARE_UI ? window.KOPTRI_PREPARE_UI() : null;
  if (!st) return;

  var sb = window.KOPTRI_SANDBOX;
  var simB = document.getElementById('koptri-sim-box');
  if (!simB && st.selT && st.selT.parentElement) {
    simB = document.createElement('div'); simB.id = 'koptri-sim-box'; st.selT.parentElement.appendChild(simB);
  }
  var uid = (window.STATE && STATE.user) ? STATE.user.id : '';
  var sig = ['KP4V2', sb.aktif, st.sisaReg, sb.cicilanReguler, sb.punyaInstan, sb.nominalInstan, uid, st.jenis, st.nom].join('|');

  if (simB && (force || window.KOPTRI_LAST_SIG !== sig || !simB.innerHTML) && st.nom >= 500000) {
    window.KOPTRI_LAST_SIG = sig;
    if (sb.aktif) {
      var adm = Math.round(st.nom * 0.01);
      var pot = (st.jenis === 'Top Up') ? (st.sisaReg + st.tagIns) : 0;
      var cair = Math.max(0, st.nom - adm - pot);
      var cicil = (st.jenis === 'Instan') ? (st.nom + Math.round(st.nom * 0.02)) : (Math.round(st.nom / st.tenor) + Math.round((st.nom * 0.10) / 12));
      var lain = (st.jenis === 'Instan' && st.sisaReg > 0) ? sb.cicilanReguler : 0;
      var lblPot = (st.tagIns > 0) ? 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Reguler + Instan)</small>' : 'Pelunasan Pinjaman Sebelumnya';
      simB.innerHTML = window.KOPTRI_BUILD_HTML({
        pokok: st.nom, admin: adm, pot: pot, lblPot: lblPot, cair: cair,
        tenor: st.tenor, cicil: cicil, wajib: sb.wajibBulan,
        lain: lain, lblLain: 'Cicilan Pinjaman Reguler Berjalan',
        totalDepan: sb.wajibBulan + lain + cicil
      });
    } else {
      if (window.KOPTRI_CACHE[sig]) { simB.innerHTML = window.KOPTRI_CACHE[sig]; return; }
      google.script.run.withSuccessHandler(function (r) {
        if (!r || !r.ok || !r.data) return;
        var h = r.data.hitungan, w = 100000, lain = Math.max(0, h.tagihanBulanDepan - h.cicilanPinjamanIni - w);
        var potF = h.potonganPelunasan + (st.jenis === 'Top Up' ? lain : 0), cairF = Math.max(0, h.pokok - h.biayaAdmin - potF);
        var lainF = (st.jenis === 'Top Up') ? 0 : lain, totF = w + lainF + h.cicilanPinjamanIni;
        var lblLain = (st.jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
        var lblPotR = (st.jenis === 'Top Up' && lain > 0) ? 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Reguler + Instan)</small>' : 'Pelunasan Pinjaman Sebelumnya';
        var htm = window.KOPTRI_BUILD_HTML({
          pokok: h.pokok, admin: h.biayaAdmin, pot: potF, lblPot: lblPotR, cair: cairF,
          tenor: r.data.tenorFinal, cicil: h.cicilanPinjamanIni, wajib: w,
          lain: lainF, lblLain: lblLain, totalDepan: totF
        });
        window.KOPTRI_CACHE[sig] = htm;
        if (window.KOPTRI_LAST_SIG === sig) simB.innerHTML = htm;
      }).portalHitungSimulasiKoptri(uid, st.jenis, st.nom);
    }
  }

  var btnSub = document.getElementById('btnSubmitPinjaman');
  if (btnSub && !btnSub.dataset.gformBound) {
    btnSub.dataset.gformBound = '1';
    btnSub.onclick = function (e) {
      e.preventDefault();
      var kep = document.getElementById('keperluanPinjaman'), asli = btnSub.textContent;
      btnSub.disabled = true; btnSub.textContent = 'Mengirim ke GFORM...';
      google.script.run.withSuccessHandler(function (res) {
        btnSub.disabled = false; btnSub.textContent = asli; alert(res.message);
        if (res.ok && kep) kep.value = '';
      }).portalKirimKeSheetGform({ noFinger: uid, jenisPinjaman: st.selJ.value, nominal: Number(st.selN.value), keperluan: kep ? kep.value : '-' });
    };
  }
};

(function () {
  var startY = 0;
  document.addEventListener('touchstart', function (e) {
    if (window.scrollY <= 2 && e.touches.length === 1) startY = e.touches[0].clientY;
  }, { passive: true });
  document.addEventListener('touchend', function (e) {
    if (startY > 0 && window.scrollY <= 2 && e.changedTouches.length === 1 && (e.changedTouches[0].clientY - startY > 110)) {
      window.koptriMobileRefresh(document.getElementById('btnRefreshMobile'));
    }
    startY = 0;
  }, { passive: true });

  document.addEventListener('change', function (e) {
    if (e.target && (e.target.id === 'jenisPinjaman' || e.target.id === 'nominalPinjaman')) {
      e.target.blur();
      window.KOPTRI_RUN(true);
      setTimeout(function () { window.KOPTRI_RUN(true); }, 30);
    }
  }, true);

  setInterval(function () { window.KOPTRI_RUN(false); }, 200);
})();
// === [END REDESIGN: KP-4 PART 3] ===
