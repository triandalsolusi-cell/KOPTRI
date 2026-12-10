// === [CORE: KP-1 V5] SINGLE SOURCE OF TRUTH & RUMUS PELUNASAN BUNGA ===
window.onJenisChange = function () {};
window.hitungSimulasi = function () {};
window.initFormDropdowns = function () {};

window.KOPTRI_APP = {
  version: '5.0-root',
  hooks: new Array(),
  registerPatch: function (id, fn) {
    for (var i = 0; i < this.hooks.length; i++) {
      if (this.hooks[i].id === id) { this.hooks[i].fn = fn; return; }
    }
    this.hooks.push({ id: id, fn: fn });
  },
  runPatches: function (ctx) {
    for (var i = 0; i < this.hooks.length; i++) {
      try { this.hooks[i].fn(ctx); } catch (e) {}
    }
  }
};

window.KOPTRI_SANDBOX = {
  aktif: false, punyaReguler: false, sisaPokok: 1500000,
  cicilanReguler: 1025000, tenorJalan: 2, tenorTotal: 3,
  punyaInstan: false, nominalInstan: 500000, wajibBulan: 100000
};
window.KOPTRI_CACHE = {};
window.KOPTRI_LAST_SIG = '';

window.KOPTRI_CFG = {
  NOTE: {
    'Reguler': '<strong>Ketentuan Pinjaman Reguler:</strong><ul><li>Khusus anggota aktif tanpa pinjaman Reguler/Top Up berjalan.</li><li>Nominal Rp 1.000.000 s.d. Rp 5.000.000 (kelipatan Rp 500.000).</li><li>Tenor otomatis: 2 bulan (&le;2 jt), 3 bulan (&le;3 jt), 5 bulan (&gt;3 jt).</li></ul>',
    'Top Up': '<strong>Ketentuan Pinjaman Top Up:</strong><ul><li>Khusus anggota dengan pinjaman aktif berjalan.</li><li>Nominal wajib lebih besar dari pelunasan pinjaman sebelumnya (pokok + sisa bunga tenor).</li><li>Dana cair otomatis dipotong Biaya Administrasi 1% + pelunasan Reguler &amp; Instan aktif.</li></ul>',
    'Instan': '<strong>Ketentuan Pinjaman Instan:</strong><ul><li>Nominal Rp 500.000 s.d. Rp 900.000 (kelipatan Rp 100.000).</li><li>Tenor tetap 1 bulan &amp; dikenakan Biaya Administrasi 1%.</li></ul>'
  },
  NOM_INSTAN: new Array(500000, 600000, 700000, 800000, 900000),
  NOM_REG: new Array(1000000, 1500000, 2000000, 2500000, 3000000, 3500000, 4000000, 4500000, 5000000),
  hitungTenor: function (j, n) {
    if (j === 'Instan') return 1;
    if (n <= 2000000) return 2;
    if (n <= 3000000) return 3;
    return 5;
  },
  hitungPelunasanReguler: function (sb) {
    if (!sb || !sb.punyaReguler) return 0;
    var sisaPokok = Number(sb.sisaPokok) || 0;
    var cicilBln = Number(sb.cicilanReguler) || 0;
    var sisaTenor = Math.max(0, (Number(sb.tenorTotal) || 0) - (Number(sb.tenorJalan) || 0));
    return (sisaTenor > 0 && cicilBln > 0) ? (sisaTenor * cicilBln) : sisaPokok;
  }
};
