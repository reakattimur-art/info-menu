/* ===========================
   admin.js
   Logika untuk halaman admin.html (dashboard pengelolaan)
   Membutuhkan: data.js sudah dimuat sebelumnya
   =========================== */

/* ============================================================
   INISIALISASI HALAMAN ADMIN
   ============================================================ */
document.addEventListener('DOMContentLoaded', function () {
  // Cek sesi login
  if (sessionStorage.getItem('adminLogin') !== 'true') {
    window.location.href = 'login.html';
    return;
  }
  renderAdmin();
});

/* ============================================================
   RENDER SEMUA KOMPONEN ADMIN
   ============================================================ */
function renderAdmin() {
  renderStats();
  renderTableMenu();
  renderTableKategori();
  populateKategoriSelect();
}

/* ============================================================
   LOGOUT
   ============================================================ */
function doLogout() {
  sessionStorage.removeItem('adminLogin');
  window.location.href = 'index.html';
}

/* ============================================================
   STATISTIK RINGKASAN
   ============================================================ */
function renderStats() {
  const total     = AppData.menu.length;
  const tersedia  = AppData.menu.filter(m => m.status === 'tersedia').length;
  const habis     = AppData.menu.filter(m => m.status === 'habis').length;
  const jumlahKat = AppData.kategori.length;

  const grid = document.getElementById('stat-grid');
  if (!grid) return;

  grid.innerHTML = `
    <div class="stat-card">
      <div class="stat-val">${total}</div>
      <div class="stat-lbl">Total Menu</div>
    </div>
    <div class="stat-card">
      <div class="stat-val" style="color:#16a34a">${tersedia}</div>
      <div class="stat-lbl">Menu Tersedia</div>
    </div>
    <div class="stat-card">
      <div class="stat-val" style="color:#dc2626">${habis}</div>
      <div class="stat-lbl">Menu Habis</div>
    </div>
    <div class="stat-card">
      <div class="stat-val">${jumlahKat}</div>
      <div class="stat-lbl">Kategori</div>
    </div>`;
}

/* ============================================================
   TABS
   ============================================================ */
function switchTab(tab, el) {
  // Toggle tombol tab
  document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
  el.classList.add('active');

  // Sembunyikan semua panel
  document.querySelectorAll('.tab-panel').forEach(p => p.style.display = 'none');

  // Tampilkan panel yang dipilih
  const panel = document.getElementById('tab-' + tab);
  if (panel) panel.style.display = 'block';

  // Render konten khusus tab
  if (tab === 'laporan') renderLaporan();
}

/* ============================================================
   TABEL MENU
   ============================================================ */
function renderTableMenu() {
  const tb = document.getElementById('table-menu');
  if (!tb) return;

  if (!AppData.menu.length) {
    tb.innerHTML = `<tr><td colspan="6" style="text-align:center;color:var(--teks-abu);padding:2rem">Belum ada menu.</td></tr>`;
    return;
  }

  tb.innerHTML = AppData.menu.map(m => {
    const kat = AppData.getKategori(m.katId);
    return `
      <tr>
        <td style="font-size:1.5rem">${m.emoji}</td>
        <td><strong>${m.nama}</strong></td>
        <td>${kat ? kat.nama : '-'}</td>
        <td>Rp ${m.harga.toLocaleString('id-ID')}</td>
        <td>
          <span class="${m.status === 'tersedia' ? 'badge-aktif' : 'badge-habis'}">
            ${m.status}
          </span>
        </td>
        <td>
          <button class="action-btn btn-edit" onclick="editMenu(${m.id})">Edit</button>
          <button class="action-btn btn-del"  onclick="hapusMenu(${m.id})">Hapus</button>
        </td>
      </tr>`;
  }).join('');
}

/* ============================================================
   TABEL KATEGORI
   ============================================================ */
function renderTableKategori() {
  const tb = document.getElementById('table-kategori');
  if (!tb) return;

  if (!AppData.kategori.length) {
    tb.innerHTML = `<tr><td colspan="4" style="text-align:center;color:var(--teks-abu);padding:2rem">Belum ada kategori.</td></tr>`;
    return;
  }

  tb.innerHTML = AppData.kategori.map(k => {
    const jml = AppData.countMenuByKategori(k.id);
    return `
      <tr>
        <td><strong>${k.nama}</strong></td>
        <td>${k.desc}</td>
        <td>${jml} menu</td>
        <td>
          <button class="action-btn btn-edit" onclick="editKategori(${k.id})">Edit</button>
          <button class="action-btn btn-del"  onclick="hapusKategori(${k.id})">Hapus</button>
        </td>
      </tr>`;
  }).join('');
}

/* ============================================================
   LAPORAN MENU & HARGA
   ============================================================ */
function renderLaporan() {
  const el = document.getElementById('laporan-isi');
  if (!el) return;

  const p    = AppData.pengaturan;
  const tgl  = new Date().toLocaleDateString('id-ID', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  let html = `
    <div style="text-align:center;margin-bottom:2rem;">
      <h2 style="font-family:'Playfair Display',serif;color:var(--hijau)">${p.nama}</h2>
      <p style="color:var(--teks-abu);font-size:0.88rem">
        ${p.alamat} &nbsp;|&nbsp; ${p.telp} &nbsp;|&nbsp; Buka: ${p.buka}–${p.tutup} WIB
      </p>
      <hr style="margin:1rem 0;border-color:#d0e8d8">
      <p style="font-size:0.85rem;color:var(--teks-abu)">Dicetak: ${tgl}</p>
    </div>`;

  AppData.kategori.forEach(k => {
    const items = AppData.menu.filter(m => m.katId === k.id);
    if (!items.length) return;

    html += `
      <h4 style="color:var(--hijau);margin:1.2rem 0 0.5rem;font-family:'Playfair Display',serif">
        ${k.nama}
      </h4>
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Nama Menu</th>
            <th>Deskripsi</th>
            <th>Harga</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${items.map((m, i) => `
            <tr>
              <td>${i + 1}</td>
              <td>${m.emoji} ${m.nama}</td>
              <td style="font-size:0.83rem;color:var(--teks-abu)">${m.desc}</td>
              <td>Rp ${m.harga.toLocaleString('id-ID')}</td>
              <td>
                <span class="${m.status === 'tersedia' ? 'badge-aktif' : 'badge-habis'}">
                  ${m.status}
                </span>
              </td>
            </tr>`).join('')}
        </tbody>
      </table>`;
  });

  el.innerHTML = html;
}

/* ============================================================
   MODAL MENU — TAMBAH / EDIT
   ============================================================ */

/** Isi dropdown kategori di modal menu */
function populateKategoriSelect() {
  const sel = document.getElementById('m-kategori');
  if (!sel) return;
  sel.innerHTML = AppData.kategori
    .map(k => `<option value="${k.id}">${k.nama}</option>`)
    .join('');
}

/** Buka modal menu (mode tambah atau edit) */
function openModalMenu(id = null) {
  // Reset form
  document.getElementById('menu-edit-id').value  = '';
  document.getElementById('m-nama').value         = '';
  document.getElementById('m-harga').value        = '';
  document.getElementById('m-emoji').value        = '';
  document.getElementById('m-desc').value         = '';
  document.getElementById('m-status').value       = 'tersedia';
  document.getElementById('prev-emoji').textContent = '🍽️';
  document.getElementById('modal-menu-title').textContent = 'Tambah Menu';

  // Mode edit: isi form dengan data menu yang dipilih
  if (id) {
    const m = AppData.menu.find(x => x.id === id);
    if (m) {
      document.getElementById('menu-edit-id').value          = id;
      document.getElementById('m-nama').value                = m.nama;
      document.getElementById('m-kategori').value            = m.katId;
      document.getElementById('m-harga').value               = m.harga;
      document.getElementById('m-emoji').value               = m.emoji;
      document.getElementById('m-desc').value                = m.desc;
      document.getElementById('m-status').value              = m.status;
      document.getElementById('prev-emoji').textContent      = m.emoji;
      document.getElementById('modal-menu-title').textContent = 'Edit Menu';
    }
  }

  document.getElementById('modal-menu').classList.add('open');
}

/** Shortcut untuk mode edit */
function editMenu(id) {
  openModalMenu(id);
}

/** Preview emoji saat diketik */
function previewEmoji() {
  const val = document.getElementById('m-emoji').value;
  document.getElementById('prev-emoji').textContent = val || '🍽️';
}

/** Simpan menu (tambah baru atau update) */
function simpanMenu() {
  const editIdRaw = document.getElementById('menu-edit-id').value;
  const obj = {
    nama:   document.getElementById('m-nama').value.trim(),
    katId:  parseInt(document.getElementById('m-kategori').value),
    harga:  parseInt(document.getElementById('m-harga').value) || 0,
    emoji:  document.getElementById('m-emoji').value.trim() || '🍽️',
    desc:   document.getElementById('m-desc').value.trim(),
    status: document.getElementById('m-status').value,
  };

  if (!obj.nama) { alert('Nama menu wajib diisi!'); return; }
  if (!obj.harga) { alert('Harga menu wajib diisi dan lebih dari 0!'); return; }

  if (editIdRaw) {
    AppData.updateMenu(parseInt(editIdRaw), obj);
  } else {
    AppData.tambahMenu(obj);
  }

  closeModal('modal-menu');
  renderAdmin();
}

/** Hapus menu */
function hapusMenu(id) {
  if (!confirm('Yakin ingin menghapus menu ini?')) return;
  AppData.hapusMenu(id);
  renderAdmin();
}

/* ============================================================
   MODAL KATEGORI — TAMBAH / EDIT
   ============================================================ */

/** Buka modal kategori */
function openModalKategori(id = null) {
  document.getElementById('kat-edit-id').value           = '';
  document.getElementById('k-nama').value                = '';
  document.getElementById('k-desc').value                = '';
  document.getElementById('modal-kat-title').textContent = 'Tambah Kategori';

  if (id) {
    const k = AppData.kategori.find(x => x.id === id);
    if (k) {
      document.getElementById('kat-edit-id').value           = id;
      document.getElementById('k-nama').value                = k.nama;
      document.getElementById('k-desc').value                = k.desc;
      document.getElementById('modal-kat-title').textContent = 'Edit Kategori';
    }
  }

  document.getElementById('modal-kategori').classList.add('open');
}

/** Shortcut untuk mode edit */
function editKategori(id) {
  openModalKategori(id);
}

/** Simpan kategori */
function simpanKategori() {
  const editIdRaw = document.getElementById('kat-edit-id').value;
  const nama      = document.getElementById('k-nama').value.trim();
  const desc      = document.getElementById('k-desc').value.trim();

  if (!nama) { alert('Nama kategori wajib diisi!'); return; }

  if (editIdRaw) {
    AppData.updateKategori(parseInt(editIdRaw), { nama, desc });
  } else {
    AppData.tambahKategori({ nama, desc });
  }

  closeModal('modal-kategori');
  renderAdmin();
}

/** Hapus kategori */
function hapusKategori(id) {
  const jml = AppData.countMenuByKategori(id);
  if (jml > 0) {
    alert(`Tidak dapat menghapus! Masih ada ${jml} menu di kategori ini.\nHapus atau pindahkan menu terlebih dahulu.`);
    return;
  }
  if (!confirm('Yakin ingin menghapus kategori ini?')) return;
  AppData.hapusKategori(id);
  renderAdmin();
}

/* ============================================================
   MODAL — TUTUP
   ============================================================ */
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}

// Klik di luar modal untuk menutup
document.addEventListener('click', function (e) {
  if (e.target.classList.contains('modal-overlay')) {
    e.target.classList.remove('open');
  }
});

/* ============================================================
   PENGATURAN WARUNG
   ============================================================ */
function simpanPengaturan() {
  AppData.simpanPengaturan({
    nama:   document.getElementById('set-nama').value.trim(),
    alamat: document.getElementById('set-alamat').value.trim(),
    telp:   document.getElementById('set-telp').value.trim(),
    buka:   document.getElementById('set-buka').value.trim(),
    tutup:  document.getElementById('set-tutup').value.trim(),
  });

  const msg = document.getElementById('msg-pengaturan');
  msg.style.display = 'block';
  setTimeout(() => msg.style.display = 'none', 3000);
}
