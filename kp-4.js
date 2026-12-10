// === [CORE: KP-4 V5 PART 1] RENDERER & RINGKASAN ===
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
    if ((low.indexOf('syarat:') === 0 || low.indexOf('pilih jenis pinjaman untuk melihat syarat') === 0) && n.parentElement && n.parentElement.id !== 'koptri-dynamic-note') {
      n.parentElement.classList.add('koptri-hide-legacy');
    }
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
// === [CORE: KP-4 V5 PART 2] DROPDOWN & TENOR ===
window.KOPTRI_SYNC_FORM = function () {
  var cfg = window.KOPTRI_CFG, sb = window.KOPTRI_SANDBOX;
  if (!cfg || !sb) return null;

  var selJ = document.getElementById('jenisPinjaman'), selN = document.getElementById('nominalPinjaman'), selT = document.getElementById('tenorPinjaman');
  if (!selJ || !selN || !selT) return null;

  if (selJ.hasAttribute('onchange')) selJ.removeAttribute('onchange');
  if (selN.hasAttribute('onchange')) selN.removeAttribute('onchange');
  if (selT.hasAttribute('onchange')) selT.removeAttribute('onchange');

  var valTot = document.getElementById('valTotalSimpanan');
  var sisaRegPokok = sb.aktif ? (sb.punyaReguler ? sb.sisaPokok : 0) : (valTot ? (Number((valTot.textContent || '').replace(/[^\d]/g, '')) || 0) : 0);
  var lunasRegPenuh = sb.aktif ? cfg.hitungPelunasanReguler(sb) : sisaRegPokok;
  var adaIns = sb.aktif ? sb.punyaInstan : false;
  var tagIns = adaIns ? (sb.nominalInstan + Math.round(sb.nominalInstan * 0.02)) : 0;
  var wajibLunasTopUp = lunasRegPenuh + tagIns;

  var stateJ = (sisaRegPokok > 0 ? '1' : '0') + '|' + (adaIns ? '1' : '0');
  if (selJ.dataset.stateJ !== stateJ || selJ.options.length !== 3 || selJ.options[0].value !== 'Reguler') {
    selJ.dataset.stateJ = stateJ;
    selJ.innerHTML = '<option value="Reguler">Reguler</option><option value="Top Up">Top Up</option><option value="Instan">Instan</option>';
    selJ.options[0].disabled = (sisaRegPokok > 0);
    selJ.options[0].textContent = (sisaRegPokok > 0) ? 'Reguler (Nonaktif - Ada Pinjaman Aktif)' : 'Reguler';
    selJ.options[1].disabled = (sisaRegPokok <= 0);
    selJ.options[1].textContent = (sisaRegPokok <= 0) ? 'Top Up (Khusus Pinjaman Aktif)' : 'Top Up';
    selJ.options[2].disabled = adaIns;
    selJ.options[2].textContent = adaIns ? 'Instan (Nonaktif - Ada Instan Aktif)' : 'Instan';
    if (sisaRegPokok > 0 && selJ.value === 'Reguler') selJ.value = 'Top Up';
    else if (sisaRegPokok <= 0 && selJ.value === 'Top Up') selJ.value = 'Reguler';
    if (selJ.options[selJ.selectedIndex] && selJ.options[selJ.selectedIndex].disabled) {
      for (var x = 0; x < 3; x++) if (!selJ.options[x].disabled) { selJ.selectedIndex = x; break; }
    }
  }

  var jenis = selJ.value || 'Reguler';
  var list = (jenis === 'Instan') ? cfg.NOM_INSTAN : (jenis === 'Top Up' ? cfg.NOM_REG.filter(function (v) { return (v - Math.round(v * 0.01) - wajibLunasTopUp) > 0; }) : cfg.NOM_REG);
  if (!list || list.length === 0) list = new Array(0);

  var perluUpdateNom = (selN.options.length !== Math.max(1, list.length));
  if (!perluUpdateNom) {
    if (list.length === 0) { if (Number(selN.options[0].value) !== 0) perluUpdateNom = true; }
    else {
      for (var m = 0; m < list.length; m++) { if (Number(selN.options[m].value) !== list[m]) { perluUpdateNom = true; break; } }
    }
  }

  if (perluUpdateNom) {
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

  return { selJ: selJ, selN: selN, selT: selT, divDisp: divDisp, jenis: jenis, nom: nom, tenor: tenor, sisaRegPokok: sisaRegPokok, adaIns: adaIns, tagIns: tagIns, wajibLunasTopUp: wajibLunasTopUp };
};
// === [CORE: KP-4 V5 PART 3] SIMULASI, SUBMIT & EVENT LISTENERS ===
window.KOPTRI_RUN = function (force) {
  window.onJenisChange = function () {};
  window.hitungSimulasi = function () {};
  if (window.pasangKontrolBantu) window.pasangKontrolBantu();
  window.KOPTRI_UPDATE_RINGKASAN();

  var st = window.KOPTRI_SYNC_FORM();
  if (!st) return;

  var sb = window.KOPTRI_SANDBOX;
  var simB = document.getElementById('koptri-sim-box');
  if (!simB && st.selT.parentElement) { simB = document.createElement('div'); simB.id = 'koptri-sim-box'; st.selT.parentElement.appendChild(simB); }

  var uid = (window.STATE && STATE.user) ? STATE.user.id : '';
  var sig = ['V5', sb.aktif, st.wajibLunasTopUp, sb.cicilanReguler, st.adaIns, sb.nominalInstan, uid, st.jenis, st.nom].join('|');

  if (simB && (force || window.KOPTRI_LAST_SIG !== sig || !simB.innerHTML) && st.nom >= 500000) {
    window.KOPTRI_LAST_SIG = sig;
    if (sb.aktif) {
      var adm = Math.round(st.nom * 0.01);
      var pot = (st.jenis === 'Top Up') ? st.wajibLunasTopUp : 0;
      var cair = Math.max(0, st.nom - adm - pot);
      var cicil = (st.jenis === 'Instan') ? (st.nom + Math.round(st.nom * 0.02)) : (Math.round(st.nom / st.tenor) + Math.round((st.nom * 0.10) / 12));
      var lain = (st.jenis === 'Instan' && st.sisaRegPokok > 0) ? sb.cicilanReguler : ((st.jenis === 'Reguler' && st.adaIns) ? st.tagIns : 0);
      var lblLain = (st.jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
      var ketSub = (st.tagIns > 0) ? '(Pokok + Bunga Reguler &amp; Instan)' : '(Pokok + Sisa Bunga Tenor)';
      simB.innerHTML = window.KOPTRI_BUILD_HTML({
        pokok: st.nom, admin: adm, pot: pot,
        lblPot: 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">' + ketSub + '</small>',
        cair: cair, tenor: st.tenor, cicil: cicil, wajib: sb.wajibBulan,
        lain: lain, lblLain: lblLain, totalDepan: sb.wajibBulan + lain + cicil
      });
    } else {
      if (window.KOPTRI_CACHE[sig]) { simB.innerHTML = window.KOPTRI_CACHE[sig]; return; }
      google.script.run.withSuccessHandler(function (r) {
        if (!r || !r.ok || !r.data) return;
        var h = r.data.hitungan;
        var w = (r.data.anggota && r.data.anggota.wajibBulan) ? Number(r.data.anggota.wajibBulan) : 100000;
        var lain = Math.max(0, h.tagihanBulanDepan - h.cicilanPinjamanIni - w);
        var lblLain = (st.jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
        var htm = window.KOPTRI_BUILD_HTML({
          pokok: h.pokok, admin: h.biayaAdmin, pot: h.potonganPelunasan,
          lblPot: 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Pokok + Sisa Bunga Tenor)</small>',
          cair: h.danaDiterima, tenor: r.data.tenorFinal,
          cicil: h.cicilanPinjamanIni, wajib: w,
          lain: lain, lblLain: lblLain, totalDepan: h.tagihanBulanDepan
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
      e.preventDefault(); var kep = document.getElementById('keperluanPinjaman'), asli = btnSub.textContent;
      btnSub.disabled = true; btnSub.textContent = 'Mengirim ke GFORM...';
      google.script.run.withSuccessHandler(function (res) { btnSub.disabled = false; btnSub.textContent = asli; alert(res.message); if (res.ok && kep) kep.value = ''; })
        .portalKirimKeSheetGform({ noFinger: uid, jenisPinjaman: st.selJ.value, nominal: Number(st.selN.value), keperluan: kep ? kep.value : '-' });
    };
  }

  if (window.KOPTRI_APP) window.KOPTRI_APP.runPatches({ force: force, selJ: st.selJ, selN: st.selN, selT: st.selT, divDisp: st.divDisp, jenis: st.jenis, nom: st.nom, tenor: st.tenor });
};

(function () {
  if (window.__KP4_V5_BOUND__) return;
  window.__KP4_V5_BOUND__ = true;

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
