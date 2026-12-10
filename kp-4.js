window.KOPTRI_RUN = function (force) {
  if (window.pasangKontrolBantu) window.pasangKontrolBantu();
  var cfg = window.KOPTRI_CFG, sb = window.KOPTRI_SANDBOX;
  if (!cfg || !sb) return;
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
  if (!selJ || !selN || document.activeElement === selJ || document.activeElement === selN) return;
  var sisaReg = sb.aktif ? (sb.punyaReguler ? sb.sisaPokok : 0) : (valTot ? (Number((valTot.textContent || '').replace(/[^\d]/g, '')) || 0) : 0);
  var adaIns = sb.aktif ? sb.punyaInstan : false;
  var tagIns = adaIns ? (sb.nominalInstan + Math.round(sb.nominalInstan * 0.02)) : 0;
  var totalWajibLunasTopUp = sisaReg + tagIns;

  if (selJ.options.length !== 3 || selJ.options[0].value !== 'Reguler') {
    selJ.innerHTML = '<option value="Reguler">Reguler</option><option value="Top Up">Top Up</option><option value="Instan">Instan</option>';
    selJ.value = (sisaReg > 0) ? 'Top Up' : 'Reguler';
  }
  selJ.options[0].disabled = (sisaReg > 0); selJ.options[0].textContent = (sisaReg > 0) ? 'Reguler (Nonaktif - Ada Pinjaman Aktif)' : 'Reguler';
  selJ.options[1].disabled = (sisaReg <= 0); selJ.options[1].textContent = (sisaReg <= 0) ? 'Top Up (Khusus Pinjaman Aktif)' : 'Top Up';
  selJ.options[2].disabled = adaIns; selJ.options[2].textContent = adaIns ? 'Instan (Nonaktif - Ada Instan Aktif)' : 'Instan';
  if (selJ.options[selJ.selectedIndex] && selJ.options[selJ.selectedIndex].disabled) { for (var x = 0; x < 3; x++) if (!selJ.options[x].disabled) { selJ.selectedIndex = x; break; } }

  var jenis = selJ.value || 'Reguler';
  var list = (jenis === 'Instan') ? cfg.NOM_INSTAN : (jenis === 'Top Up' ? cfg.NOM_REG.filter(function (v) { return (v - Math.round(v * 0.01) - totalWajibLunasTopUp) > 0; }) : cfg.NOM_REG);
  if (!list || list.length === 0) list = new Array(0);
  if (selN.options.length !== list.length || Number(selN.options[0].value) !== list[0]) {
    var pv = Number(selN.value) || 0; selN.innerHTML = '';
    for (var k = 0; k < list.length; k++) { var o = document.createElement('option'); o.value = String(list[k]); o.textContent = list[k] > 0 ? ('Rp ' + list[k].toLocaleString('id-ID')) : 'Plafon Maksimal Tercapai'; selN.appendChild(o); }
    selN.value = (list.indexOf(pv) !== -1) ? String(pv) : String(list[0]);
  }
  var nom = Number(selN.value) || 0, tenor = cfg.hitungTenor(jenis, nom);
  if (selT && Number(selT.value) !== tenor) { selT.innerHTML = '<option value="' + tenor + '">' + tenor + ' Bulan</option>'; selT.value = String(tenor); selT.classList.add('koptri-readonly'); }

  var nb = document.getElementById('koptri-dynamic-note');
  if (!nb && selJ.parentElement) { nb = document.createElement('div'); nb.id = 'koptri-dynamic-note'; nb.className = 'koptri-note-box'; selJ.parentElement.appendChild(nb); }
  if (nb && nb.dataset.j !== jenis) { nb.innerHTML = cfg.NOTE[jenis]; nb.dataset.j = jenis; }
  var simB = document.getElementById('koptri-sim-box');
  if (!simB && selT && selT.parentElement) { simB = document.createElement('div'); simB.id = 'koptri-sim-box'; selT.parentElement.appendChild(simB); }
  var uid = (window.STATE && STATE.user) ? STATE.user.id : '';
  var sig = [sb.aktif, sisaReg, sb.cicilanReguler, adaIns, sb.nominalInstan, uid, jenis, nom].join('|');
  if (simB && (force || window.KOPTRI_LAST_SIG !== sig || !simB.innerHTML) && nom >= 500000) {
    window.KOPTRI_LAST_SIG = sig;
    if (sb.aktif) {
      var adm = Math.round(nom * 0.01);
      var pot = (jenis === 'Top Up') ? (sisaReg + tagIns) : 0;
      var cair = Math.max(0, nom - adm - pot);
      var cicil = (jenis === 'Instan') ? (nom + Math.round(nom * 0.02)) : (Math.round(nom / tenor) + Math.round((nom * 0.10) / 12));
      var lain = (jenis === 'Instan' && sisaReg > 0) ? sb.cicilanReguler : 0;
      var lblPot = (tagIns > 0) ? 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Reguler + Instan)</small>' : 'Pelunasan Pinjaman Sebelumnya';
      simB.innerHTML = '<div class="koptri-sim-box">' +
        '<div class="koptri-sim-row"><span>Nominal Pengajuan</span><span>Rp ' + nom.toLocaleString('id-ID') + '</span></div>' +
        '<div class="koptri-sim-row"><span>Biaya Administrasi (1%)</span><span>- Rp ' + adm.toLocaleString('id-ID') + '</span></div>' +
        (pot > 0 ? '<div class="koptri-sim-row"><span>' + lblPot + '</span><span>- Rp ' + pot.toLocaleString('id-ID') + '</span></div>' : '') +
        '<div class="koptri-sim-row sim-highlight"><span>Dana Diterima Bersih</span><span>Rp ' + cair.toLocaleString('id-ID') + '</span></div>' +
        '<div class="sim-divider"></div>' +
        '<div class="koptri-sim-row"><span>Cicilan Pinjaman (' + tenor + ' Bulan)</span><span>Rp ' + cicil.toLocaleString('id-ID') + ' / bulan</span></div>' +
        '<div class="koptri-sim-row"><span>Simpanan Wajib per Bulan</span><span>+ Rp ' + sb.wajibBulan.toLocaleString('id-ID') + '</span></div>' +
        (lain > 0 ? '<div class="koptri-sim-row"><span>Cicilan Pinjaman Reguler Berjalan</span><span>+ Rp ' + lain.toLocaleString('id-ID') + '</span></div>' : '') +
        '<div class="koptri-sim-row"><span>Estimasi Total Tagihan Bulan Depan</span><span>Rp ' + (sb.wajibBulan + lain + cicil).toLocaleString('id-ID') + '</span></div></div>';
    } else {
      if (window.KOPTRI_CACHE[sig]) { simB.innerHTML = window.KOPTRI_CACHE[sig]; return; }
      google.script.run.withSuccessHandler(function (r) {
        if (!r || !r.ok || !r.data) return;
        var h = r.data.hitungan, w = 100000, lain = Math.max(0, h.tagihanBulanDepan - h.cicilanPinjamanIni - w);
        var potFinal = h.potonganPelunasan + (jenis === 'Top Up' ? lain : 0), cairFinal = Math.max(0, h.pokok - h.biayaAdmin - potFinal);
        var lainFinal = (jenis === 'Top Up') ? 0 : lain, totFinal = w + lainFinal + h.cicilanPinjamanIni;
        var lblLain = (jenis === 'Instan') ? 'Cicilan Pinjaman Reguler Berjalan' : 'Tagihan Pinjaman Instan Berjalan';
        var lblPotR = (jenis === 'Top Up' && lain > 0) ? 'Pelunasan Pinjaman Sebelumnya<br><small style="color:#64748b">(Reguler + Instan)</small>' : 'Pelunasan Pinjaman Sebelumnya';
        var htm = '<div class="koptri-sim-box">' +
          '<div class="koptri-sim-row"><span>Nominal Pengajuan</span><span>Rp ' + h.pokok.toLocaleString('id-ID') + '</span></div>' +
          '<div class="koptri-sim-row"><span>Biaya Administrasi (1%)</span><span>- Rp ' + h.biayaAdmin.toLocaleString('id-ID') + '</span></div>' +
          (potFinal > 0 ? '<div class="koptri-sim-row"><span>' + lblPotR + '</span><span>- Rp ' + potFinal.toLocaleString('id-ID') + '</span></div>' : '') +
          '<div class="koptri-sim-row sim-highlight"><span>Dana Diterima Bersih</span><span>Rp ' + cairFinal.toLocaleString('id-ID') + '</span></div>' +
          '<div class="sim-divider"></div>' +
          '<div class="koptri-sim-row"><span>Cicilan Pinjaman (' + r.data.tenorFinal + ' Bulan)</span><span>Rp ' + h.cicilanPinjamanIni.toLocaleString('id-ID') + ' / bulan</span></div>' +
          '<div class="koptri-sim-row"><span>Simpanan Wajib per Bulan</span><span>+ Rp ' + w.toLocaleString('id-ID') + '</span></div>' +
          (lainFinal > 0 ? '<div class="koptri-sim-row"><span>' + lblLain + '</span><span>+ Rp ' + lainFinal.toLocaleString('id-ID') + '</span></div>' : '') +
          '<div class="koptri-sim-row"><span>Estimasi Total Tagihan Bulan Depan</span><span>Rp ' + totFinal.toLocaleString('id-ID') + '</span></div></div>';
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
};
document.addEventListener('change', function (e) { if (e.target && e.target.tagName === 'SELECT') window.KOPTRI_RUN(false); });
setInterval(function () { window.KOPTRI_RUN(false); }, 450);
