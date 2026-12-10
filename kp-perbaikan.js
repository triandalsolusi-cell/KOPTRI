// === [START PATCH-ID: KOPTRI-P01] NEUTRALIZER, CSS & TOAST ===
(function () {
  if (window.__KP_PERBAIKAN_VFINAL__) return;
  window.__KP_PERBAIKAN_VFINAL__ = true;

  window.onJenisChange = function () {};
  window.hitungSimulasi = function () {};
  window.initFormDropdowns = function () {};

  var st = document.createElement('style');
  st.textContent = [
    '.portal-hidden-box, .koptri-hide-legacy { display: none !important; visibility: hidden !important; }',
    '.portal-equal-grid { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; gap: 12px !important; align-items: stretch !important; }',
    '.portal-card-wajib { background: linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%) !important; border: 1px solid #6ee7b7 !important; border-radius: 14px !important; padding: 14px !important; display: flex !important; flex-direction: column !important; justify-content: space-between !important; min-height: 112px !important; }',
    '.portal-card-wajib * { color: #065f46 !important; }',
    '.portal-card-pinjaman { background: linear-gradient(135deg, #fffbeb 0%, #fef3c7 100%) !important; border: 1px solid #fcd34d !important; border-radius: 14px !important; padding: 14px !important; display: flex !important; flex-direction: column !important; justify-content: space-between !important; min-height: 112px !important; }',
    '.portal-card-pinjaman * { color: #92400e !important; }',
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
// === [END PATCH-ID: KOPTRI-P01] ===

// === [START PATCH-ID: KOPTRI-P02] REFRESH MANDIRI, PULL-TO-REFRESH & TOAST ===
window.koptriShowToast = function (pesan) {
  var t = document.getElementById('koptri-toast');
  if (!t) { t = document.createElement('div'); t.id = 'koptri-toast'; document.body.appendChild(t); }
  t.textContent = pesan;
  t.classList.add('show');
  setTimeout(function () { t.classList.remove('show'); }, 2400);
};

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
  };
  document.body.appendChild(sc);
};
// === [END PATCH-ID: KOPTRI-P02] ===
// === [START PATCH-ID: KOPTRI-P03] VALIDASI NOMINAL, TENOR INSTAN & TOP UP + BUNGA ===
(function () {
  var LIST_INSTAN = new Array(500000, 600000, 700000, 800000, 900000);
  var LIST_REGULER = new Array(1000000, 1500000, 2000000, 2500000, 3000000, 3500000, 4000000, 4500000, 5000000);
  var lastRealPot = 0;

  function renderHtmlSimulasi(d) {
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
  }

  function hitungTenor(j, n) {
    if (j === 'Instan') return 1;
    if (n <= 2000000) return 2;
    if (n <= 3000000) return 3;
    return 5;
  }

  function hitungPelunasanReguler(sb) {
    if (!sb || !sb.punyaReguler) return 0;
    var sisaPokok = Number(sb.sisaPokok) || 0;
    var cicilBln = Number(sb.cicilanReguler) || 0;
    var sisaTenor = Math.max(0, (Number(sb.tenorTotal) || 0) - (Number(sb.tenorJalan) || 0));
    return (sisaTenor > 0 && cicilBln > 0) ? (sisaTenor * cicilBln) : sisaPokok;
  }

  function sinkronFinal(force) {
    // Pastikan tombol Refresh header terpasang
    var logoutBtn = document.querySelector('.btn-logout');
    if (logoutBtn && !document.getElementById('btnRefreshMobile')) {
      var b = document.createElement('button');
      b.id = 'btnRefreshMobile'; b.type = 'button';
      b.style.cssText = 'background:rgba(255,255,255,0.18);border:1px solid rgba(255,255,255,0.35);color:#fff;padding:6px 10px;border-radius:8px;font-size:13px;font-weight:700;cursor:pointer;';
      b.innerHTML = '&#8635;'; b.onclick = function () { window.koptriMobileRefresh(this); };
      logoutBtn.parentElement.insertBefore(b, logoutBtn);
    }

    // Sembunyikan kotak kuning bawaan
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      var t = (n.nodeValue || '').trim().toLowerCase();
      if ((t.indexOf('pilih jenis pinjaman untuk melihat syarat') === 0 || t.indexOf('syarat:') === 0) && n.parentElement && n.parentElement.id !== 'koptri-dynamic-note') {
        n.parentElement.style.setProperty('display', 'none', 'important');
      }
    }

    var sb = window.KOPTRI_SANDBOX || {};
    var selJ = document.getElementById('jenisPinjaman');
    var selN = document.getElementById('nominalPinjaman');
    var selT = document.getElementById('tenorPinjaman');
    var simB = document.getElementById('koptri-sim-box');
    if (!selJ || !selN || !selT) return;

    var valTot = document.getElementById('valTotalSimpanan');
    var sisaPokok = sb.aktif ? (sb.punyaReguler ? (Number(sb.sisaPokok) || 0) : 0) : (valTot ? (Number((valTot.textContent || '').replace(/[^\d]/g, '')) || 0) : 0);
    var lunasReg = sb.aktif ? hitungPelunasanReguler(sb) : (lastRealPot > 0 ? lastRealPot : sisaPokok);
    var adaIns = sb.aktif ? Boolean(sb.punyaInstan) : false;
    var nomIns = Number(sb.nominalInstan) || 500000;
    var tagIns = adaIns ? (nomIns + Math.round(nomIns * 0.02)) : 0;
    var wajibLunasTopUp = sb.aktif ? (lunasReg + tagIns) : lunasReg;

    var jenis = String(selJ.value || 'Reguler').trim();
    var target = new Array();
    if (jenis === 'Instan') target = LIST_INSTAN.slice();
    else if (jenis === 'Top Up') {
      for (var i = 0; i < LIST_REGULER.length; i++) {
        var v = LIST_REGULER[i];
        if ((v - Math.round(v * 0.01) - wajibLunasTopUp) > 0) target.push(v);
      }
    } else target = LIST_REGULER.slice();

    // Diff-check daftar nominal (anti-blinking)
    var perluGanti = (selN.options.length !== Math.max(1, target.length));
    if (!perluGanti) {
      if (target.length === 0) { if (Number(selN.options[0].value) !== 0) perluGanti = true; }
      else { for (var j = 0; j < target.length; j++) if (Number(selN.options[j].value) !== target[j]) { perluGanti = true; break; } }
    }
    if (perluGanti) {
      var prev = Number(selN.value) || 0;
      selN.innerHTML = '';
      if (target.length === 0) {
        var oz = document.createElement('option'); oz.value = '0'; oz.textContent = 'Plafon Maksimal Rp 5.000.000 Tercapai'; selN.appendChild(oz);
      } else {
        for (var k = 0; k < target.length; k++) {
          var opt = document.createElement('option'); opt.value = String(target[k]); opt.textContent = 'Rp ' + target[k].toLocaleString('id-ID'); selN.appendChild(opt);
        }
        selN.value = (target.indexOf(prev) !== -1) ? String(prev) : String(target[0]);
      }
    }

    // Tenor otomatis tanpa tap + auto-repaint Android
    var divDisp = document.getElementById('koptri-tenor-div');
    if (!divDisp) {
      divDisp = document.createElement('div'); divDisp.id = 'koptri-tenor-div';
      selT.style.display = 'none'; selT.parentElement.insertBefore(divDisp, selT);
    }
    var nom = Number(selN.value) || 0;
    var tenor = hitungTenor(jenis, nom);
    var teksT = tenor + ' Bulan';
    if (divDisp.textContent !== teksT) {
      divDisp.textContent = teksT;
      divDisp.style.opacity = '0.99'; void divDisp.offsetHeight; divDisp.style.opacity = '1';
    }
    if (selT.options.length !== 1 || Number(selT.value) !== tenor) {
      selT.innerHTML = '<option value="' + tenor + '">' + teksT + '</option>';
      selT.value = String(tenor);
    }

    // Rincian Simulasi
    if (!simB) { simB = document.createElement('div'); simB.id = 'koptri-sim-box'; selT.parentElement.appendChild(simB); }
    if (nom < 500000) return;

    if (sb.aktif) {
      var adm = Math.round(nom * 0.01);
      var pot = (jenis === 'Top Up') ? wajibLunasTopUp : 0;
      var cair = Math.max(0, nom - adm - pot);
      var cicil = (jenis === 'Instan') ? (nom + Math.round(nom * 0.02)) : (Math.round(nom / tenor) + Math.round((nom * 0.10) / 12));
      var lain = (jenis === 'Instan' && sisaPokok > 0) ? (Number(sb.cicilanReguler) || 0) : ((jenis === 'Reguler' && adaIns) ? tagIns : 0);
      var wajib = Number(sb.wajibBulan) || 100000;
      var lblLain = (jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
      var ketSub = (tagIns > 0) ? '(Pokok + Bunga Reguler &amp; Instan)' : '(Pokok + Sisa Bunga Tenor)';
      simB.innerHTML = renderHtmlSimulasi({
        pokok: nom, admin: adm, pot: pot,
        lblPot: 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">' + ketSub + '</small>',
        cair: cair, tenor: tenor, cicil: cicil, wajib: wajib,
        lain: lain, lblLain: lblLain, totalDepan: wajib + lain + cicil
      });
    } else if (force) {
      var uid = (window.STATE && STATE.user) ? STATE.user.id : '';
      if (!uid) return;
      google.script.run.withSuccessHandler(function (r) {
        if (!r || !r.ok || !r.data) return;
        var h = r.data.hitungan;
        var w = (r.data.anggota && r.data.anggota.wajibBulan) ? Number(r.data.anggota.wajibBulan) : 100000;
        if (jenis === 'Top Up') lastRealPot = Number(h.potonganPelunasan) || 0;
        var lain = Math.max(0, h.tagihanBulanDepan - h.cicilanPinjamanIni - w);
        var lblLain = (jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
        simB.innerHTML = renderHtmlSimulasi({
          pokok: h.pokok, admin: h.biayaAdmin, pot: h.potonganPelunasan,
          lblPot: 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Pokok + Sisa Bunga Tenor)</small>',
          cair: h.danaDiterima, tenor: r.data.tenorFinal,
          cicil: h.cicilanPinjamanIni, wajib: w,
          lain: lain, lblLain: lblLain, totalDepan: h.tagihanBulanDepan
        });
      }).portalHitungSimulasiKoptri(uid, jenis, nom);
    }
  }

  document.addEventListener('change', function (e) {
    if (e.target && (e.target.id === 'jenisPinjaman' || e.target.id === 'nominalPinjaman')) {
      e.target.blur();
      sinkronFinal(true);
    }
  }, true);

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (t && (t.id === 'sb-apply' || t.id === 'btnRefreshMobile' || t.closest('.tab-btn'))) {
      setTimeout(function () { sinkronFinal(true); }, 50);
    }
  }, true);

  if (window.KOPTRI_APP) window.KOPTRI_APP.registerPatch('KOPTRI-P03', function () { sinkronFinal(false); });
  setTimeout(function () { sinkronFinal(true); }, 200);
})();
// === [END PATCH-ID: KOPTRI-P03] ===
// === [START PATCH-ID: KOPTRI-P05-PART1] KALKULASI SANDBOX = LOGIKA PINJAMAN ===
window.KOPTRI_SB_EVAL = function (sb, jenis, nominal) {
  function tentukanTenor(j, n) {
    if (j === 'Instan') return 1;
    if (n <= 2000000) return 2;
    if (n <= 3000000) return 3;
    return 5;
  }

  function hitungAngsuran(j, n, t) {
    if (j === 'Instan') {
      var pIns = n;
      var bIns = Math.round(n * 0.02);
      return { pokok: pIns, bunga: bIns, total: pIns + bIns };
    }
    var pReg = Math.round(n / t);
    var bReg = Math.round((n * 0.10) / 12);
    return { pokok: pReg, bunga: bReg, total: pReg + bReg };
  }

  var punyaReg = Boolean(sb.punyaReguler) && (Number(sb.sisaPokok) > 0);
  var sisaPokokReg = punyaReg ? (Number(sb.sisaPokok) || 0) : 0;
  var tenorJalan = punyaReg ? (Number(sb.tenorJalan) || 0) : 0;
  var tenorTotal = punyaReg ? (Number(sb.tenorTotal) || 0) : 0;
  var sisaTenor = Math.max(0, tenorTotal - tenorJalan);

  var cicilanRegAktif = 0;
  if (punyaReg) {
    cicilanRegAktif = Number(sb.cicilanReguler) || 0;
    if (cicilanRegAktif <= 0 && sisaTenor > 0) {
      var estPokokAwal = Math.round((sisaPokokReg / sisaTenor) * tenorTotal);
      cicilanRegAktif = hitungAngsuran('Reguler', estPokokAwal, tenorTotal).total;
    }
  }

  var totalPelunasanReguler = (punyaReg && sisaTenor > 0 && cicilanRegAktif > 0)
    ? (sisaTenor * cicilanRegAktif)
    : sisaPokokReg;

  var punyaIns = Boolean(sb.punyaInstan);
  var nomIns = punyaIns ? (Number(sb.nominalInstan) || 500000) : 0;
  var tagihanInstanAktif = punyaIns ? hitungAngsuran('Instan', nomIns, 1).total : 0;

  var totalKewajibanTopUp = totalPelunasanReguler + tagihanInstanAktif;
  var biayaAdmin = Math.round(nominal * 0.01);
  var potonganPelunasan = (jenis === 'Top Up') ? totalKewajibanTopUp : 0;
  var danaDiterima = Math.max(0, nominal - biayaAdmin - potonganPelunasan);

  var tenorFinal = tentukanTenor(jenis, nominal);
  var angsuranBaru = hitungAngsuran(jenis, nominal, tenorFinal);
  var simpananWajib = Number(sb.wajibBulan) || 100000;
  var cicilanBerjalanLain = (jenis === 'Instan') ? cicilanRegAktif : ((jenis === 'Reguler') ? tagihanInstanAktif : 0);
  var tagihanBulanDepan = simpananWajib + cicilanBerjalanLain + angsuranBaru.total;

  return {
    punyaReg: punyaReg, sisaPokokReg: sisaPokokReg,
    punyaIns: punyaIns, nomIns: nomIns,
    totalKewajibanTopUp: totalKewajibanTopUp,
    biayaAdmin: biayaAdmin, potonganPelunasan: potonganPelunasan, danaDiterima: danaDiterima,
    tenorFinal: tenorFinal, cicilanBaru: angsuranBaru.total,
    simpananWajib: simpananWajib, cicilanBerjalanLain: cicilanBerjalanLain, tagihanBulanDepan: tagihanBulanDepan
  };
};
// === [END PATCH-ID: KOPTRI-P05-PART1] ===
// === [START PATCH-ID: KOPTRI-P05-PART2] SINKRON DROPDOWN & RINCIAN SANDBOX ===
(function () {
  var LIST_INSTAN = new Array(500000, 600000, 700000, 800000, 900000);
  var LIST_REGULER = new Array(1000000, 1500000, 2000000, 2500000, 3000000, 3500000, 4000000, 4500000, 5000000);

  function renderHtmlSimulasi(d) {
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
  }

  function sinkronSandboxDenganLogika() {
    var sb = window.KOPTRI_SANDBOX;
    if (!sb || !sb.aktif || !window.KOPTRI_SB_EVAL) return;

    var selJ = document.getElementById('jenisPinjaman');
    var selN = document.getElementById('nominalPinjaman');
    var selT = document.getElementById('tenorPinjaman');
    var divDisp = document.getElementById('koptri-tenor-div');
    var simB = document.getElementById('koptri-sim-box');
    var nb = document.getElementById('koptri-dynamic-note');
    var valTot = document.getElementById('valTotalSimpanan');

    var praEval = window.KOPTRI_SB_EVAL(sb, 'Top Up', 5000000);
    if (valTot) valTot.textContent = 'Rp ' + (praEval.sisaPokokReg + praEval.nomIns).toLocaleString('id-ID');
    if (!selJ || !selN || !selT) return;

    if (selJ.options.length !== 3 || selJ.options[0].value !== 'Reguler') {
      selJ.innerHTML = '<option value="Reguler">Reguler</option><option value="Top Up">Top Up</option><option value="Instan">Instan</option>';
    }
    selJ.options[0].disabled = praEval.punyaReg;
    selJ.options[0].textContent = praEval.punyaReg ? 'Reguler (Nonaktif - Ada Pinjaman Aktif)' : 'Reguler';
    selJ.options[1].disabled = !praEval.punyaReg;
    selJ.options[1].textContent = !praEval.punyaReg ? 'Top Up (Khusus Pinjaman Aktif)' : 'Top Up';
    selJ.options[2].disabled = praEval.punyaIns;
    selJ.options[2].textContent = praEval.punyaIns ? 'Instan (Nonaktif - Ada Instan Aktif)' : 'Instan';

    if (praEval.punyaReg && selJ.value === 'Reguler') selJ.value = 'Top Up';
    if (!praEval.punyaReg && selJ.value === 'Top Up') selJ.value = 'Reguler';
    if (selJ.options[selJ.selectedIndex] && selJ.options[selJ.selectedIndex].disabled) {
      for (var x = 0; x < 3; x++) if (!selJ.options[x].disabled) { selJ.selectedIndex = x; break; }
    }

    var jenis = String(selJ.value || 'Reguler').trim();
    var list = new Array();
    if (jenis === 'Instan') list = LIST_INSTAN.slice();
    else if (jenis === 'Top Up') {
      for (var i = 0; i < LIST_REGULER.length; i++) {
        var v = LIST_REGULER[i];
        if ((v - Math.round(v * 0.01) - praEval.totalKewajibanTopUp) > 0) list.push(v);
      }
    } else list = LIST_REGULER.slice();

    var bedaNom = (selN.options.length !== Math.max(1, list.length));
    if (!bedaNom && list.length > 0) {
      for (var j = 0; j < list.length; j++) if (Number(selN.options[j].value) !== list[j]) { bedaNom = true; break; }
    }
    if (bedaNom) {
      var prev = Number(selN.value) || 0;
      selN.innerHTML = '';
      if (list.length === 0) {
        var oz = document.createElement('option'); oz.value = '0'; oz.textContent = 'Plafon Maksimal Rp 5.000.000 Tercapai'; selN.appendChild(oz);
      } else {
        for (var k = 0; k < list.length; k++) {
          var o = document.createElement('option'); o.value = String(list[k]); o.textContent = 'Rp ' + list[k].toLocaleString('id-ID'); selN.appendChild(o);
        }
        selN.value = (list.indexOf(prev) !== -1) ? String(prev) : String(list[0]);
      }
    }

    var nom = Number(selN.value) || 0;
    var hasil = window.KOPTRI_SB_EVAL(sb, jenis, nom);
    var teksT = hasil.tenorFinal + ' Bulan';

    if (divDisp) {
      divDisp.textContent = teksT;
      divDisp.style.opacity = '0.99'; void divDisp.offsetHeight; divDisp.style.opacity = '1';
    }
    if (selT) { selT.innerHTML = '<option value="' + hasil.tenorFinal + '">' + teksT + '</option>'; selT.value = String(hasil.tenorFinal); }
    if (nb && window.KOPTRI_CFG && window.KOPTRI_CFG.NOTE[jenis]) nb.innerHTML = window.KOPTRI_CFG.NOTE[jenis];

    if (!simB) { simB = document.createElement('div'); simB.id = 'koptri-sim-box'; selT.parentElement.appendChild(simB); }
    if (nom < 500000) return;

    var lblLain = (jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
    var ketSub = (hasil.punyaIns) ? '(Pokok + Bunga Reguler &amp; Instan)' : '(Pokok + Sisa Bunga Tenor)';

    simB.innerHTML = renderHtmlSimulasi({
      pokok: nom, admin: hasil.biayaAdmin, pot: hasil.potonganPelunasan,
      lblPot: 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">' + ketSub + '</small>',
      cair: hasil.danaDiterima, tenor: hasil.tenorFinal, cicil: hasil.cicilanBaru,
      wajib: hasil.simpananWajib, lain: hasil.cicilanBerjalanLain, lblLain: lblLain,
      totalDepan: hasil.tagihanBulanDepan
    });
  }

  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'sb-apply') {
      setTimeout(sinkronSandboxDenganLogika, 20);
      setTimeout(sinkronSandboxDenganLogika, 120);
    }
  }, true);

  document.addEventListener('change', function (e) {
    if (e.target && (e.target.id === 'jenisPinjaman' || e.target.id === 'nominalPinjaman')) {
      setTimeout(sinkronSandboxDenganLogika, 20);
    }
  }, true);

  if (window.KOPTRI_APP) window.KOPTRI_APP.registerPatch('KOPTRI-P05', sinkronSandboxDenganLogika);
})();
// === [END PATCH-ID: KOPTRI-P05-PART2] ===
// === [START PATCH-ID: KOPTRI-P14-PART1] CSS 4 KARTU SERAGAM & MODAL ===
(function () {
  var st14 = document.createElement('style');
  st14.textContent = [
    '.koptri-grid-4 { display: grid !important; grid-template-columns: repeat(2, minmax(0, 1fr)) !important; grid-auto-rows: 1fr !important; gap: 11px !important; align-items: stretch !important; width: 100% !important; margin-top: 8px !important; }',
    '.koptri-cbox { height: 100% !important; min-height: 152px !important; padding: 14px 13px 11px !important; border-radius: 16px !important; display: flex !important; flex-direction: column !important; justify-content: space-between !important; box-sizing: border-box !important; cursor: pointer !important; transition: transform 0.15s ease !important; }',
    '.koptri-cbox:active { transform: scale(0.98) !important; }',
    '.koptri-th-wajib { background: linear-gradient(145deg, #f0fdf4 0%, #dcfce7 100%) !important; border: 1px solid #86efac !important; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.08) !important; }',
    '.koptri-th-wajib * { color: #064e3b !important; }',
    '.koptri-th-tagihan { background: linear-gradient(145deg, #eff6ff 0%, #dbeafe 100%) !important; border: 1px solid #93c5fd !important; box-shadow: 0 4px 12px rgba(59, 130, 246, 0.08) !important; }',
    '.koptri-th-tagihan * { color: #1e3a8a !important; }',
    '.koptri-th-reguler { background: linear-gradient(145deg, #fffbeb 0%, #fef3c7 100%) !important; border: 1px solid #fcd34d !important; box-shadow: 0 4px 12px rgba(245, 158, 11, 0.08) !important; }',
    '.koptri-th-reguler * { color: #78350f !important; }',
    '.koptri-th-instan { background: linear-gradient(145deg, #faf5ff 0%, #f3e8ff 100%) !important; border: 1px solid #d8b4fe !important; box-shadow: 0 4px 12px rgba(147, 51, 234, 0.08) !important; }',
    '.koptri-th-instan * { color: #581c87 !important; }',
    '.koptri-chead { display: flex !important; align-items: center !important; gap: 7px !important; margin-bottom: 6px !important; }',
    '.koptri-cico { width: 24px !important; height: 24px !important; border-radius: 8px !important; display: flex !important; align-items: center !important; justify-content: center !important; flex-shrink: 0 !important; }',
    '.koptri-th-wajib .koptri-cico { background: rgba(16, 185, 129, 0.16) !important; color: #059669 !important; }',
    '.koptri-th-tagihan .koptri-cico { background: rgba(59, 130, 246, 0.16) !important; color: #2563eb !important; }',
    '.koptri-th-reguler .koptri-cico { background: rgba(245, 158, 11, 0.18) !important; color: #d97706 !important; }',
    '.koptri-th-instan .koptri-cico { background: rgba(147, 51, 234, 0.16) !important; color: #7c3aed !important; }',
    '.koptri-ctitle { font-size: 11px !important; font-weight: 700 !important; line-height: 1.2 !important; opacity: 0.9 !important; }',
    '.koptri-cnum { font-size: 18px !important; font-weight: 800 !important; letter-spacing: -0.3px !important; font-variant-numeric: tabular-nums !important; line-height: 1.2 !important; }',
    '.koptri-csub { margin-top: 8px !important; padding-top: 7px !important; font-size: 10.5px !important; font-weight: 600 !important; display: flex !important; justify-content: space-between !important; align-items: center !important; }',
    '.koptri-th-wajib .koptri-csub { border-top: 1px dashed rgba(6, 78, 59, 0.2) !important; }',
    '.koptri-th-tagihan .koptri-csub { border-top: 1px dashed rgba(30, 58, 138, 0.2) !important; }',
    '.koptri-th-reguler .koptri-csub { border-top: 1px dashed rgba(120, 53, 15, 0.2) !important; }',
    '.koptri-th-instan .koptri-csub { border-top: 1px dashed rgba(88, 28, 135, 0.2) !important; }',
    '.koptri-cbtn { margin-top: 8px !important; padding: 5px 8px !important; border-radius: 8px !important; font-size: 11px !important; font-weight: 700 !important; display: flex !important; justify-content: space-between !important; align-items: center !important; }',
    '.koptri-th-wajib .koptri-cbtn { background: rgba(16, 185, 129, 0.12) !important; color: #065f46 !important; }',
    '.koptri-th-tagihan .koptri-cbtn { background: rgba(59, 130, 246, 0.12) !important; color: #1d4ed8 !important; }',
    '.koptri-th-reguler .koptri-cbtn { background: rgba(245, 158, 11, 0.14) !important; color: #92400e !important; }',
    '.koptri-th-instan .koptri-cbtn { background: rgba(147, 51, 234, 0.12) !important; color: #6b21a8 !important; }',
    '#koptri-detail-modal { position: fixed; inset: 0; background: rgba(15, 23, 42, 0.58); z-index: 10010; display: none; align-items: flex-end; justify-content: center; }',
    '#koptri-detail-modal.open { display: flex; }',
    '#koptri-detail-panel { width: 100%; max-width: 480px; background: #fff; border-radius: 22px 22px 0 0; padding: 18px 16px 26px; max-height: 82vh; overflow-y: auto; box-shadow: 0 -10px 30px rgba(0,0,0,0.25); color: #1e293b; }',
    '.koptri-modal-hdr { display: flex; justify-content: space-between; align-items: center; padding-bottom: 10px; margin-bottom: 12px; border-bottom: 1px solid #e2e8f0; }',
    '.koptri-modal-hdr h3 { margin: 0; font-size: 15px; font-weight: 800; color: #0f172a; }',
    '.koptri-modal-close { background: #f1f5f9; border: none; border-radius: 999px; width: 30px; height: 30px; font-size: 16px; font-weight: 700; color: #475569; cursor: pointer; }',
    '.koptri-sched-item { display: flex; justify-content: space-between; align-items: center; padding: 10px 12px; border: 1px solid #e2e8f0; border-radius: 12px; margin-bottom: 8px; background: #f8fafc; font-size: 12px; }',
    '.koptri-sched-badge { padding: 3px 8px; border-radius: 999px; font-size: 10px; font-weight: 700; }',
    '.badge-lunas { background: #dcfce7; color: #166534; }',
    '.badge-jalan { background: #fef3c7; color: #92400e; }',
    '.badge-nanti { background: #e2e8f0; color: #475569; }'
  ].join('\n');
  document.head.appendChild(st14);
})();
// === [END PATCH-ID: KOPTRI-P14-PART1] ===
// === [START PATCH-ID: KOPTRI-P14-PART2] HELPER DATA & MODAL 4 KARTU ===
window.KOPTRI_P14 = {
  BULAN: new Array('Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'),
  fmtBulan: function (tgl, add) {
    var d = tgl ? new Date(tgl) : new Date();
    if (isNaN(d.getTime())) d = new Date();
    d.setMonth(d.getMonth() + add);
    return this.BULAN[d.getMonth()] + ' ' + d.getFullYear();
  },
  bukaModal: function (judul, html) {
    var modal = document.getElementById('koptri-detail-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'koptri-detail-modal';
      modal.innerHTML = '<div id="koptri-detail-panel"><div class="koptri-modal-hdr"><h3 id="koptri-modal-title"></h3><button type="button" class="koptri-modal-close" id="koptri-modal-x">&times;</button></div><div id="koptri-modal-body"></div></div>';
      modal.addEventListener('click', function (e) { if (e.target === modal) modal.classList.remove('open'); });
      document.body.appendChild(modal);
      document.getElementById('koptri-modal-x').onclick = function () { modal.classList.remove('open'); };
    }
    document.getElementById('koptri-modal-title').textContent = judul;
    document.getElementById('koptri-modal-body').innerHTML = html;
    modal.classList.add('open');
  },
  getData: function () {
    var sb = window.KOPTRI_SANDBOX || {};
    var user = (window.STATE && STATE.user) ? STATE.user : {};
    var riwayat = (window.STATE && Array.isArray(STATE.riwayat)) ? STATE.riwayat : new Array();
    var saldoWajib = Number(user.saldoSimpanan || user.simpananWajib || 0);
    var wajibBln = Number(user.wajibBulan || 100000);
    var sisaReg = 0, cicilReg = 0, tJalan = 0, tTotal = 0, sisaIns = 0, tagIns = 0;

    if (sb.aktif) {
      if (sb.punyaReguler && Number(sb.sisaPokok) > 0) {
        sisaReg = Number(sb.sisaPokok) || 0;
        cicilReg = Number(sb.cicilanReguler) || 0;
        tJalan = Number(sb.tenorJalan) || 0;
        tTotal = Number(sb.tenorTotal) || 3;
      }
      if (sb.punyaInstan) {
        sisaIns = Number(sb.nominalInstan) || 500000;
        tagIns = sisaIns + Math.round(sisaIns * 0.02);
      }
      wajibBln = Number(sb.wajibBulan) || 100000;
    } else {
      for (var i = 0; i < riwayat.length; i++) {
        var r = riwayat[i];
        if (String(r.status || '').trim() !== 'Aktif') continue;
        var jns = String(r.jenis || '').toLowerCase();
        var sPkk = Number(r.sisaPokok || r.nominal || 0);
        var cBln = Number(r.cicilanBulanan || r.totalCicilan || 0);
        if (jns.indexOf('instan') !== -1) {
          sisaIns += sPkk;
          tagIns += (cBln > 0) ? cBln : (sPkk + Math.round(sPkk * 0.02));
        } else {
          sisaReg += sPkk;
          cicilReg += cBln;
          tTotal = Number(r.tenor) || 0;
          var sTnr = (r.sisaTenor !== undefined) ? Number(r.sisaTenor) : tTotal;
          tJalan = Math.max(0, tTotal - sTnr);
        }
      }
    }
    return { saldoWajib: saldoWajib, wajibBln: wajibBln, sisaReg: sisaReg, cicilReg: cicilReg, tJalan: tJalan, tTotal: tTotal, sisaIns: sisaIns, tagIns: tagIns, totalTagihan: cicilReg + tagIns + wajibBln };
  },
  showWajib: function () {
    var d = this.getData(), est = d.wajibBln > 0 ? Math.floor(d.saldoWajib / d.wajibBln) : 0;
    var h = new Array('<div style="background:#ecfdf5;border:1px solid #6ee7b7;border-radius:14px;padding:14px;margin-bottom:14px;"><div style="font-size:11px;color:#065f46;font-weight:600;">Total Saldo Simpanan Wajib</div><div style="font-size:20px;font-weight:800;color:#064e3b;margin:4px 0;">Rp ' + d.saldoWajib.toLocaleString('id-ID') + '</div><div style="font-size:11px;color:#047857;">Iuran Rutin: <strong>Rp ' + d.wajibBln.toLocaleString('id-ID') + ' / bulan</strong> (' + est + ' kali setoran)</div></div>');
    var jml = Math.min(6, Math.max(1, est));
    for (var i = 0; i < jml; i++) {
      h.push('<div class="koptri-sched-item"><div><strong>Setoran ' + this.fmtBulan(new Date(), -i) + '</strong><br><span style="color:#64748b;font-size:11px;">Potongan Simpanan Wajib Bulanan</span></div><div style="text-align:right;"><div style="font-weight:700;color:#065f46;">+ Rp ' + d.wajibBln.toLocaleString('id-ID') + '</div><span class="koptri-sched-badge ' + (i === 0 ? 'badge-jalan' : 'badge-lunas') + '">' + (i === 0 ? 'Bulan Berjalan' : 'Tercatat') + '</span></div></div>');
    }
    this.bukaModal('Rincian Simpanan Wajib', h.join(''));
  },
  showTagihan: function () {
    var d = this.getData();
    var h = new Array(
      '<div style="background:#eff6ff;border:1px solid #93c5fd;border-radius:14px;padding:14px;margin-bottom:14px;"><div style="font-size:11px;color:#1e40af;font-weight:600;">Estimasi Total Tagihan (' + this.fmtBulan(new Date(), 1) + ')</div><div style="font-size:22px;font-weight:800;color:#1e3a8a;margin:4px 0;">Rp ' + d.totalTagihan.toLocaleString('id-ID') + '</div></div>',
      '<div class="koptri-sched-item"><div><strong>Cicilan Reguler / Top Up</strong><br><span style="color:#64748b;font-size:11px;">' + (d.sisaReg > 0 ? 'Sisa pokok Rp ' + d.sisaReg.toLocaleString('id-ID') : 'Tidak ada cicilan aktif') + '</span></div><div style="font-weight:700;">Rp ' + d.cicilReg.toLocaleString('id-ID') + '</div></div>',
      '<div class="koptri-sched-item"><div><strong>Tagihan Pinjaman Instan</strong><br><span style="color:#64748b;font-size:11px;">' + (d.sisaIns > 0 ? 'Pokok Rp ' + d.sisaIns.toLocaleString('id-ID') + ' + Jasa 2%' : 'Tidak ada pinjaman instan') + '</span></div><div style="font-weight:700;">Rp ' + d.tagIns.toLocaleString('id-ID') + '</div></div>',
      '<div class="koptri-sched-item"><div><strong>Simpanan Wajib Bulanan</strong><br><span style="color:#64748b;font-size:11px;">Iuran rutin keanggotaan</span></div><div style="font-weight:700;color:#065f46;">Rp ' + d.wajibBln.toLocaleString('id-ID') + '</div></div>'
    );
    this.bukaModal('Rincian Total Tagihan Terdekat', h.join(''));
  }
};
// === [END PATCH-ID: KOPTRI-P14-PART2] ===
// === [START PATCH-ID: KOPTRI-P14-PART3] MODAL PINJAMAN & MOUNT 4 KARTU ===
(function () {
  var ICO_WAJIB = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12V7H5a2 2 0 0 1 0-4h14v4"/><path d="M3 5v14a2 2 0 0 0 2 2h16v-5"/><path d="M18 12a2 2 0 0 0 0 4h4v-4Z"/></svg>';
  var ICO_TAGIHAN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';
  var ICO_REGULER = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="20" x2="12" y2="10"/><line x1="18" y1="20" x2="18" y2="4"/><line x1="6" y1="20" x2="6" y2="16"/></svg>';
  var ICO_INSTAN = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>';

  function showReguler() {
    var p14 = window.KOPTRI_P14, sb = window.KOPTRI_SANDBOX || {}, riwayat = (window.STATE && Array.isArray(STATE.riwayat)) ? STATE.riwayat : new Array(), h = new Array();
    if (sb.aktif) {
      if (!sb.punyaReguler || Number(sb.sisaPokok) <= 0) h.push('<div style="text-align:center;padding:24px 12px;color:#64748b;">Tidak ada pinjaman Reguler / Top Up aktif pada simulasi saat ini.</div>');
      else {
        var tTotal = Number(sb.tenorTotal) || 3, tJalan = Number(sb.tenorJalan) || 0, cicil = Number(sb.cicilanReguler) || 0;
        for (var k = 1; k <= tTotal; k++) {
          var sdh = k <= tJalan, nxt = k === (tJalan + 1);
          h.push('<div class="koptri-sched-item"><div><strong>Angsuran ke-' + k + ' dari ' + tTotal + '</strong><br><span style="color:#64748b;font-size:11px;">Est. ' + p14.fmtBulan(new Date(), k - tJalan) + '</span></div><div style="text-align:right;"><div style="font-weight:700;">Rp ' + cicil.toLocaleString('id-ID') + '</div><span class="koptri-sched-badge ' + (sdh ? 'badge-lunas' : (nxt ? 'badge-jalan' : 'badge-nanti')) + '">' + (sdh ? 'Terbayar' : (nxt ? 'Tagihan Berikutnya' : 'Terjadwal')) + '</span></div></div>');
        }
      }
      p14.bukaModal('Jadwal Reguler / Top Up (Simulasi)', h.join(''));
      return;
    }
    var regList = riwayat.filter(function (r) { return String(r.status || '').trim() === 'Aktif' && String(r.jenis || '').toLowerCase().indexOf('instan') === -1; });
    if (regList.length === 0) h.push('<div style="text-align:center;padding:24px 12px;color:#64748b;">Saat ini tidak ada jadwal cicilan Reguler / Top Up aktif.</div>');
    else {
      for (var i = 0; i < regList.length; i++) {
        var p = regList[i], tnr = Number(p.tenor) || 1, sT = (p.sisaTenor !== undefined) ? Number(p.sisaTenor) : tnr, sdhB = Math.max(0, tnr - sT), cB = Number(p.cicilanBulanan || p.totalCicilan || 0);
        for (var m = 1; m <= tnr; m++) {
          var lns = m <= sdhB, nx = m === (sdhB + 1);
          h.push('<div class="koptri-sched-item"><div><strong>Angsuran ke-' + m + ' dari ' + tnr + '</strong><br><span style="color:#64748b;font-size:11px;">' + p14.fmtBulan(p.tanggal, m) + '</span></div><div style="text-align:right;"><div style="font-weight:700;">Rp ' + cB.toLocaleString('id-ID') + '</div><span class="koptri-sched-badge ' + (lns ? 'badge-lunas' : (nx ? 'badge-jalan' : 'badge-nanti')) + '">' + (lns ? 'Terbayar' : (nx ? 'Tagihan Berikutnya' : 'Terjadwal')) + '</span></div></div>');
        }
      }
    }
    p14.bukaModal('Jadwal Reguler / Top Up', h.join(''));
  }

  function showInstan() {
    var p14 = window.KOPTRI_P14, d = p14.getData(), h = new Array();
    if (d.sisaIns <= 0) h.push('<div style="text-align:center;padding:24px 12px;color:#64748b;">Tidak ada sisa pinjaman Instan yang berjalan saat ini.</div>');
    else {
      var bng = d.tagIns - d.sisaIns;
      h.push('<div style="background:#faf5ff;border:1px solid #d8b4fe;border-radius:14px;padding:14px;margin-bottom:14px;"><div style="font-size:11px;color:#6b21a8;font-weight:600;">Sisa Pokok Pinjaman Instan</div><div style="font-size:20px;font-weight:800;color:#581c87;margin:4px 0;">Rp ' + d.sisaIns.toLocaleString('id-ID') + '</div><div style="font-size:11px;color:#7e22ce;">Tenor 1 Bulan &bull; Jatuh tempo bulan depan</div></div>',
        '<div class="koptri-sched-item"><div><strong>Pelunasan Pinjaman Instan</strong><br><span style="color:#64748b;font-size:11px;">Pokok Rp ' + d.sisaIns.toLocaleString('id-ID') + ' + Jasa 2% (Rp ' + bng.toLocaleString('id-ID') + ')</span></div><div style="text-align:right;"><div style="font-weight:700;">Rp ' + d.tagIns.toLocaleString('id-ID') + '</div><span class="koptri-sched-badge badge-jalan">' + p14.fmtBulan(new Date(), 1) + '</span></div></div>');
    }
    p14.bukaModal('Rincian Pinjaman Instan', h.join(''));
  }

  function kartuHtml(ico, judul, nilai, subKiri, subKanan, btn) {
    return '<div><div class="koptri-chead"><div class="koptri-cico">' + ico + '</div><div class="koptri-ctitle">' + judul + '</div></div><div class="koptri-cnum">' + nilai + '</div></div>' +
      '<div><div class="koptri-csub"><span>' + subKiri + '</span><span>' + subKanan + '</span></div><div class="koptri-cbtn"><span>' + btn + '</span><span>&#8250;</span></div></div>';
  }

  function mount4Cards() {
    var p14 = window.KOPTRI_P14;
    if (!p14) return;
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n, hostCard = null;
    while ((n = w.nextNode())) {
      if ((n.nodeValue || '').trim() === 'Saldo Simpanan Anda') {
        hostCard = n.parentElement && n.parentElement.parentElement;
        break;
      }
    }
    if (!hostCard) return;

    var grid = document.getElementById('koptri-master-grid4');
    if (!grid) {
      var kids = Array.prototype.slice.call(hostCard.children);
      for (var i = 1; i < kids.length; i++) hostCard.removeChild(kids[i]);
      grid = document.createElement('div');
      grid.id = 'koptri-master-grid4';
      grid.className = 'koptri-grid-4';
      grid.innerHTML = '<div id="kc-1"></div><div id="kc-2"></div><div id="kc-3"></div><div id="kc-4"></div>';
      hostCard.appendChild(grid);
    }

    var d = p14.getData(), adaReg = d.sisaReg > 0 && d.tTotal > 0;
    var c1 = document.getElementById('kc-1'), c2 = document.getElementById('kc-2'), c3 = document.getElementById('kc-3'), c4 = document.getElementById('kc-4');
    if (c1) { c1.className = 'koptri-cbox koptri-th-wajib'; c1.onclick = function () { p14.showWajib(); }; c1.innerHTML = kartuHtml(ICO_WAJIB, 'Simpanan Wajib', 'Rp ' + d.saldoWajib.toLocaleString('id-ID'), 'Iuran Wajib', 'Rp ' + d.wajibBln.toLocaleString('id-ID') + '/bln', 'Lihat riwayat'); }
    if (c2) { c2.className = 'koptri-cbox koptri-th-tagihan'; c2.onclick = function () { p14.showTagihan(); }; c2.innerHTML = kartuHtml(ICO_TAGIHAN, 'Tagihan Terdekat', 'Rp ' + d.totalTagihan.toLocaleString('id-ID'), 'Jatuh Tempo', 'Bulan Depan', 'Rincian tagihan'); }
    if (c3) { c3.className = 'koptri-cbox koptri-th-reguler'; c3.onclick = showReguler; c3.innerHTML = kartuHtml(ICO_REGULER, 'Sisa Reguler / Top Up', 'Rp ' + d.sisaReg.toLocaleString('id-ID'), 'Tenor', (adaReg ? d.tJalan + '/' + d.tTotal + ' Bln' : '-/-'), 'Jadwal bayar'); }
    if (c4) { c4.className = 'koptri-cbox koptri-th-instan'; c4.onclick = showInstan; c4.innerHTML = kartuHtml(ICO_INSTAN, 'Sisa Pinjaman Instan', 'Rp ' + d.sisaIns.toLocaleString('id-ID'), 'Tenor', (d.sisaIns > 0 ? '1 Bulan' : '-/-'), 'Detail instan'); }
  }

  if (window.KOPTRI_APP) window.KOPTRI_APP.registerPatch('KOPTRI-P14', mount4Cards);
  mount4Cards();
  setInterval(mount4Cards, 400);
})();
// === [END PATCH-ID: KOPTRI-P14-PART3] ===
// === [START PATCH-ID: KOPTRI-P15] ANTI-GLITCH KARTU SIMPANAN WAJIB & RINGKASAN ===
(function () {
  // 1. Netralisir KOPTRI_UPDATE_RINGKASAN milik kp-4.js agar tidak lagi menyuntikkan class lama ke kartu baru
  window.KOPTRI_UPDATE_RINGKASAN = function () {
    var w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false), n;
    while ((n = w.nextNode())) {
      var raw = (n.nodeValue || '').trim(), low = raw.toLowerCase();
      if (/^koperasi\b/i.test(raw) && raw.length < 60 && !/simpan|pinjam|syarat|anda/i.test(raw) && raw !== 'Koperasi Tridaya Andal Solusi') {
        n.nodeValue = 'Koperasi Tridaya Andal Solusi';
      }
      if ((low.indexOf('syarat:') === 0 || low.indexOf('pilih jenis pinjaman untuk melihat syarat') === 0) && n.parentElement && n.parentElement.id !== 'koptri-dynamic-note') {
        n.parentElement.classList.add('koptri-hide-legacy');
      }
    }
  };

  // 2. Pastikan CSS lama .portal-card-wajib tidak menimpa tema .koptri-th-wajib
  var stAntiGlitch = document.createElement('style');
  stAntiGlitch.textContent = [
    '#kc-1.koptri-cbox.koptri-th-wajib { background: linear-gradient(145deg, #f0fdf4 0%, #dcfce7 100%) !important; border: 1px solid #86efac !important; min-height: 152px !important; padding: 14px 13px 11px !important; }',
    '#kc-1 .koptri-c-head, #kc-1 .koptri-c-ico, #kc-1 .koptri-c-title, #kc-1 .koptri-c-num, #kc-1 .koptri-c-sub, #kc-1 .koptri-c-btn { transition: none !important; animation: none !important; }'
  ].join('\n');
  document.head.appendChild(stAntiGlitch);

  // 3. Hapus class bawaan lama jika terlanjur menempel di #kc-1 s.d. #kc-4
  function bersihkanClassLama() {
    var ids = new Array('kc-1', 'kc-2', 'kc-3', 'kc-4');
    for (var i = 0; i < ids.length; i++) {
      var el = document.getElementById(ids[i]);
      if (el && el.classList.contains('portal-card-wajib')) {
        el.classList.remove('portal-card-wajib');
      }
    }
  }

  bersihkanClassLama();
  setInterval(bersihkanClassLama, 250);
})();
// === [END PATCH-ID: KOPTRI-P15] ===

