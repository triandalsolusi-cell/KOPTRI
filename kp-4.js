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
