// === [CORE: KP-1] REGISTRY, STATE & CONFIG ===
window.KOPTRI_APP = window.KOPTRI_APP || {
  version: '2.0-modular',
  hooks: new Array(),
  registerPatch: function (patchId, fn) {
    for (var i = 0; i < this.hooks.length; i++) {
      if (this.hooks[i].id === patchId) {
        this.hooks[i].fn = fn;
        return;
      }
    }
    this.hooks.push({ id: patchId, fn: fn });
  },
  runPatches: function (ctx) {
    for (var i = 0; i < this.hooks.length; i++) {
      try { this.hooks[i].fn(ctx); } catch (e) { console.error('Patch error [' + this.hooks[i].id + ']:', e); }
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
    'Reguler': '<strong>Ketentuan Pinjaman Reguler:</strong><ul><li>Khusus anggota aktif tanpa pinjaman Reguler/Top Up berjalan.</li><li>Nominal Rp 1.000.000 s.d. Rp 5.000.000 (kelipatan Rp 500.000).</li><li>Tenor otomatis: 2 bln (&le;2 jt), 3 bln (&le;3 jt), 5 bln (&gt;3 jt).</li></ul>',
    'Top Up': '<strong>Ketentuan Pinjaman Top Up:</strong><ul><li>Khusus anggota dengan pinjaman aktif berjalan.</li><li>Nominal wajib lebih besar dari sisa pokok pinjaman lama (kelipatan Rp 500.000).</li><li>Dana cair otomatis dipotong Admin 1% + pelunasan sisa pokok &amp; Instan aktif.</li></ul>',
    'Instan': '<strong>Ketentuan Pinjaman Instan:</strong><ul><li>Nominal Rp 500.000 s.d. Rp 900.000 (kelipatan Rp 100.000).</li><li>Tenor tetap 1 bulan &amp; dikenakan Biaya Admin 1%.</li></ul>'
  },
  NOM_INSTAN: new Array(500000, 600000, 700000, 800000, 900000),
  NOM_REG: new Array(1000000, 1500000, 2000000, 2500000, 3000000, 3500000, 4000000, 4500000, 5000000),
  hitungTenor: function (j, n) { return (j === 'Instan') ? 1 : (n <= 2000000 ? 2 : (n <= 3000000 ? 3 : 5)); }
};
