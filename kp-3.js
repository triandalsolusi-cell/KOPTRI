window.pasangKontrolBantu = function () {
  var logoutBtn = document.querySelector('.btn-logout');
  if (logoutBtn && !document.getElementById('btnRefreshMobile')) {
    var b = document.createElement('button');
    b.id = 'btnRefreshMobile'; b.type = 'button'; b.className = 'btn-refresh-mobile';
    b.innerHTML = '&#8635;'; b.onclick = function () { window.koptriMobileRefresh(this); };
    logoutBtn.parentElement.insertBefore(b, logoutBtn);
  }
  if (!document.getElementById('koptri-sim-fab')) {
    var fab = document.createElement('button'); fab.id = 'koptri-sim-fab'; fab.type = 'button'; fab.textContent = 'Mode Real';
    var drw = document.createElement('div'); drw.id = 'koptri-sim-drawer';
    drw.innerHTML = '<div class="sim-ctrl-row"><label>Mode Tampilan</label><select id="sb-mode"><option value="REAL">Data Real (Spreadsheet)</option><option value="SIM">Simulasi Custom (Sandbox)</option></select></div>' +
      '<div id="sb-fields" style="display:none"><div class="sim-ctrl-row"><label>Pinjaman Reguler</label><select id="sb-reg"><option value="0">Tidak Punya Pinjaman</option><option value="1">Punya Pinjaman Aktif</option></select></div>' +
      '<div class="sim-grid-2"><div class="sim-ctrl-row"><label>Sisa Pokok (Rp)</label><input id="sb-sisa" type="number" value="1500000" step="500000"></div><div class="sim-ctrl-row"><label>Cicilan/Bln</label><input id="sb-cicil" type="number" value="1025000"></div></div>' +
      '<div class="sim-grid-2"><div class="sim-ctrl-row"><label>Tenor Jalan</label><input id="sb-tjalan" type="number" value="2"></div><div class="sim-ctrl-row"><label>Total Tenor</label><input id="sb-ttotal" type="number" value="3"></div></div>' +
      '<div class="sim-ctrl-row"><label>Pinjaman Instan</label><select id="sb-instan"><option value="0">Tidak Ada Instan</option><option value="1">Ada Instan Aktif</option></select></div>' +
      '<div class="sim-ctrl-row" id="sb-ins-wrap" style="display:none"><label>Nominal Instan Aktif (Tenor 1 Bln)</label><select id="sb-instan-nom"><option value="500000">Rp 500.000</option><option value="600000">Rp 600.000</option><option value="700000">Rp 700.000</option><option value="800000">Rp 800.000</option><option value="900000">Rp 900.000</option></select></div></div>' +
      '<button type="button" class="sim-btn-apply" id="sb-apply">Terapkan ke Layar</button>';
    document.body.appendChild(fab); document.body.appendChild(drw);
    fab.onclick = function () { drw.style.display = (drw.style.display === 'block') ? 'none' : 'block'; };
    document.getElementById('sb-mode').onchange = function () { document.getElementById('sb-fields').style.display = (this.value === 'SIM') ? 'block' : 'none'; };
    document.getElementById('sb-instan').onchange = function () { document.getElementById('sb-ins-wrap').style.display = (this.value === '1') ? 'block' : 'none'; };
    document.getElementById('sb-apply').onclick = function () {
      var sb = window.KOPTRI_SANDBOX;
      sb.aktif = (document.getElementById('sb-mode').value === 'SIM');
      sb.punyaReguler = (document.getElementById('sb-reg').value === '1');
      sb.sisaPokok = Number(document.getElementById('sb-sisa').value) || 0;
      sb.cicilanReguler = Number(document.getElementById('sb-cicil').value) || 0;
      sb.tenorJalan = Number(document.getElementById('sb-tjalan').value) || 0;
      sb.tenorTotal = Number(document.getElementById('sb-ttotal').value) || 0;
      sb.punyaInstan = (document.getElementById('sb-instan').value === '1');
      sb.nominalInstan = Number(document.getElementById('sb-instan-nom').value) || 500000;
      fab.classList.toggle('active-mode', sb.aktif); fab.textContent = sb.aktif ? 'Simulasi Aktif' : 'Mode Real';
      drw.style.display = 'none'; if (window.KOPTRI_RUN) window.KOPTRI_RUN(true);
    };
  }
};
