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
