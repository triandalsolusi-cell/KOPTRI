window.KOPTRI_SANDBOX = {
  aktif: false,
  punyaReguler: false,
  sisaPokok: 1500000,
  cicilanReguler: 1025000,
  tenorJalan: 2,
  tenorTotal: 3,
  punyaInstan: false,
  nominalInstan: 500000,
  wajibBulan: 100000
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
  hitungTenor: function (j, n) {
    if (j === 'Instan') return 1;
    if (n <= 2000000) return 2;
    if (n <= 3000000) return 3;
    return 5;
  }
};

(function () {
  var s = document.createElement('style');
  s.textContent = '.portal-hidden-box,.koptri-hide-legacy{display:none!important}' +
    '.portal-equal-grid{display:grid!important;grid-template-columns:1fr 1fr!important;gap:12px!important}' +
    '.portal-card-wajib{background:linear-gradient(135deg,#ecfdf5,#d1fae5)!important;border:1px solid #6ee7b7!important;border-radius:14px!important;padding:14px!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;min-height:112px!important}' +
    '.portal-card-wajib *{color:#065f46!important}' +
    '.portal-card-pinjaman{background:linear-gradient(135deg,#fffbeb,#fef3c7)!important;border:1px solid #fcd34d!important;border-radius:14px!important;padding:14px!important;display:flex!important;flex-direction:column!important;justify-content:space-between!important;min-height:112px!important}' +
    '.portal-card-pinjaman *{color:#92400e!important}' +
    '.tenor-progress-wrap{margin-top:8px;padding-top:6px;border-top:1px dashed rgba(146,64,14,.25)}' +
    '.tenor-progress-meta{display:flex;justify-content:space-between;font-size:11px;font-weight:600;margin-bottom:4px}' +
    '.tenor-bar-bg{width:100%;height:6px;background:rgba(146,64,14,.16);border-radius:999px;overflow:hidden}' +
    '.tenor-bar-fill{height:100%;background:#d97706;border-radius:999px}';
  document.head.appendChild(s);
})();
