// === [CORE: KP-4 V4 PART A] RENDERER & RINGKASAN ===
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

window.KOPTRI_UPDATE_RINGKASAN = function () {
  var sb = window.KOPTRI_SANDBOX;
  if (!sb) return;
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
};
// === [CORE: KP-4 V4 PART B] FORM LOGIC, ANTI-BLINK & HOOK EXECUTOR ===
window.KOPTRI_RUN = function (force) {
  window.onJenisChange = function () {};
  window.hitungSimulasi = function () {};
  if (window.pasangKontrolBantu) window.pasangKontrolBantu();
  window.KOPTRI_UPDATE_RINGKASAN();

  var cfg = window.KOPTRI_CFG, sb = window.KOPTRI_SANDBOX;
  if (!cfg || !sb) return;

  var selJ = document.getElementById('jenisPinjaman'), selN = document.getElementById('nominalPinjaman'), selT = document.getElementById('tenorPinjaman');
  if (!selJ || !selN || !selT) return;

  // Lepaskan atribut onchange bawaan HTML agar tidak memanggil fungsi lama
  if (selJ.hasAttribute('onchange')) selJ.removeAttribute('onchange');
  if (selN.hasAttribute('onchange')) selN.removeAttribute('onchange');
  if (selT.hasAttribute('onchange')) selT.removeAttribute('onchange');

  var valTot = document.getElementById('valTotalSimpanan');
  var sisaReg = sb.aktif ? (sb.punyaReguler ? sb.sisaPokok : 0) : (valTot ? (Number((valTot.textContent || '').replace(/[^\d]/g, '')) || 0) : 0);
  var adaIns = sb.aktif ? sb.punyaInstan : false;
  var tagIns = adaIns ? (sb.nominalInstan + Math.round(sb.nominalInstan * 0.02)) : 0;
  var wajibLunasTopUp = sisaReg + tagIns;

  // Diff-check Jenis Pinjaman
  var stateJ = (sisaReg > 0 ? '1' : '0') + '|' + (adaIns ? '1' : '0');
  if (selJ.dataset.stateJ !== stateJ || selJ.options.length !== 3 || selJ.options[0].value !== 'Reguler') {
    selJ.dataset.stateJ = stateJ;
    selJ.innerHTML = '<option value="Reguler">Reguler</option><option value="Top Up">Top Up</option><option value="Instan">Instan</option>';
    selJ.options[0].disabled = (sisaReg > 0);
    selJ.options[0].textContent = (sisaReg > 0) ? 'Reguler (Nonaktif - Ada Pinjaman Aktif)' : 'Reguler';
    selJ.options[1].disabled = (sisaReg <= 0);
    selJ.options[1].textContent = (sisaReg <= 0) ? 'Top Up (Khusus Pinjaman Aktif)' : 'Top Up';
    selJ.options[2].disabled = adaIns;
    selJ.options[2].textContent = adaIns ? 'Instan (Nonaktif - Ada Instan Aktif)' : 'Instan';
    if (sisaReg > 0 && selJ.value === 'Reguler') selJ.value = 'Top Up';
    else if (sisaReg <= 0 && selJ.value === 'Top Up') selJ.value = 'Reguler';
    if (selJ.options[selJ.selectedIndex] && selJ.options[selJ.selectedIndex].disabled) {
      for (var x = 0; x < 3; x++) if (!selJ.options[x].disabled) { selJ.selectedIndex = x; break; }
    }
  }

  var jenis = selJ.value || 'Reguler';
  var list = (jenis === 'Instan') ? cfg.NOM_INSTAN : (jenis === 'Top Up' ? cfg.NOM_REG.filter(function (v) { return (v - Math.round(v * 0.01) - wajibLunasTopUp) > 0; }) : cfg.NOM_REG);
  if (!list || list.length === 0) list = new Array(0);

  // Diff-check Nominal Aktual (Mencegah overwrite lama bertahan)
  var optFirst = selN.options.length > 0 ? Number(selN.options[0].value) : -1;
  var optLast = selN.options.length > 0 ? Number(selN.options[selN.options.length - 1].value) : -1;
  var tgtFirst = list.length > 0 ? list[0] : 0;
  var tgtLast = list.length > 0 ? list[list.length - 1] : 0;

  if (selN.options.length !== Math.max(1, list.length) || optFirst !== tgtFirst || optLast !== tgtLast) {
    var pv = Number(selN.value) || 0;
    selN.innerHTML = '';
    if (list.length === 0) {
      var oz = document.createElement('option'); oz.value = '0'; oz.textContent = 'Plafon Maksimal Rp 5.000.000 Tercapai'; selN.appendChild(oz);
    } else {
      for (var k = 0; k < list.length; k++) {
        var o = document.createElement('option'); o.value = String(list[k]); o.textContent = 'Rp ' + list[k].toLocaleString('id-ID'); selN.appendChild(o);
      }
      selN.value = (list.indexOf(pv) !== -1) ? String(pv) : String(list[0]);
    }
  }

  // Tenor Display Read-Only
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

  // Note & Simulasi
  var nb = document.getElementById('koptri-dynamic-note');
  if (!nb && selJ.parentElement) { nb = document.createElement('div'); nb.id = 'koptri-dynamic-note'; nb.className = 'koptri-note-box'; selJ.parentElement.appendChild(nb); }
  if (nb && nb.dataset.j !== jenis) { nb.innerHTML = cfg.NOTE[jenis]; nb.dataset.j = jenis; }

  var simB = document.getElementById('koptri-sim-box');
  if (!simB && selT.parentElement) { simB = document.createElement('div'); simB.id = 'koptri-sim-box'; selT.parentElement.appendChild(simB); }
  var uid = (window.STATE && STATE.user) ? STATE.user.id : '';
  var sig = ['V4', sb.aktif, sisaReg, sb.cicilanReguler, adaIns, sb.nominalInstan, uid, jenis, nom].join('|');

  if (simB && (force || window.KOPTRI_LAST_SIG !== sig || !simB.innerHTML) && nom >= 500000) {
    window.KOPTRI_LAST_SIG = sig;
    if (sb.aktif) {
      var adm = Math.round(nom * 0.01), pot = (jenis === 'Top Up') ? (sisaReg + tagIns) : 0, cair = Math.max(0, nom - adm - pot);
      var cicil = (jenis === 'Instan') ? (nom + Math.round(nom * 0.02)) : (Math.round(nom / tenor) + Math.round((nom * 0.10) / 12));
      var lain = (jenis === 'Instan' && sisaReg > 0) ? sb.cicilanReguler : 0;
      var lblPot = (tagIns > 0) ? 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Reguler + Instan)</small>' : 'Pelunasan Pinjaman Sebelumnya';
      simB.innerHTML = window.KOPTRI_BUILD_HTML({ pokok: nom, admin: adm, pot: pot, lblPot: lblPot, cair: cair, tenor: tenor, cicil: cicil, wajib: sb.wajibBulan, lain: lain, lblLain: 'Cicilan Pinjaman Reguler Berjalan', totalDepan: sb.wajibBulan + lain + cicil });
    } else {
      if (window.KOPTRI_CACHE[sig]) { simB.innerHTML = window.KOPTRI_CACHE[sig]; return; }
      google.script.run.withSuccessHandler(function (r) {
        if (!r || !r.ok || !r.data) return;
        var h = r.data.hitungan, w = 100000, lain = Math.max(0, h.tagihanBulanDepan - h.cicilanPinjamanIni - w);
        var potF = h.potonganPelunasan + (jenis === 'Top Up' ? lain : 0), cairF = Math.max(0, h.pokok - h.biayaAdmin - potF);
        var lainF = (jenis === 'Top Up') ? 0 : lain, totF = w + lainF + h.cicilanPinjamanIni;
        var lblLain = (jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
        var lblPotR = (jenis === 'Top Up' && lain > 0) ? 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Reguler + Instan)</small>' : 'Pelunasan Pinjaman Sebelumnya';
        var htm = window.KOPTRI_BUILD_HTML({ pokok: h.pokok, admin: h.biayaAdmin, pot: potF, lblPot: lblPotR, cair: cairF, tenor: r.data.tenorFinal, cicil: h.cicilanPinjamanIni, wajib: w, lain: lainF, lblLain: lblLain, totalDepan: totF });
        window.KOPTRI_CACHE[sig] = htm; if (window.KOPTRI_LAST_SIG === sig) simB.innerHTML = htm;
      }).portalHitungSimulasiKoptri(uid, jenis, nom);
    }
  }

  var btnSub = document.getElementById('btnSubmitPinjaman');
  if (btnSub && !btnSub.dataset.gformBound) {
    btnSub.dataset.gformBound = '1';
    btnSub.onclick = function (e) {
      e.preventDefault(); var kep = document.getElementById('keperluanPinjaman'), asli = btnSub.textContent;
      btnSub.disabled = true; btnSub.textContent = 'Mengirim ke GFORM...';
      google.script.run.withSuccessHandler(function (res) { btnSub.disabled = false; btnSub.textContent = asli; alert(res.message); if (res.ok && kep) kep.value = ''; })
        .portalKirimKeSheetGform({ noFinger: uid, jenisPinjaman: selJ.value, nominal: Number(selN.value), keperluan: kep ? kep.value : '-' });
    };
  }

  if (window.KOPTRI_APP) window.KOPTRI_APP.runPatches({ force: force, selJ: selJ, selN: selN, selT: selT, divDisp: divDisp, jenis: jenis, nom: nom, tenor: tenor });
};

(function () {
  if (window.__KP4_V4_BOUND__) return;
  window.__KP4_V4_BOUND__ = true;

  document.addEventListener('change', function (e) {
    if (e.target && (e.target.id === 'jenisPinjaman' || e.target.id === 'nominalPinjaman')) {
      e.target.blur();
      window.KOPTRI_RUN(true);
    }
  }, true);

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t) return;
    if (t.id === 'sb-apply' || t.id === 'btnRefreshMobile' || t.id === 'btnLogin' || t.closest('.tab-btn')) {
      setTimeout(function () { window.KOPTRI_RUN(true); }, 60);
    }
  }, true);

  setInterval(function () {
    if (window.pasangKontrolBantu) window.pasangKontrolBantu();
    window.KOPTRI_UPDATE_RINGKASAN();
  }, 1500);

  setTimeout(function () { window.KOPTRI_RUN(true); }, 150);
  setTimeout(function () { window.KOPTRI_RUN(true); }, 700);
})();
