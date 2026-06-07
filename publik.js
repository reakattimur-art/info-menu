let activeFilter = 'semua';

document.addEventListener('DOMContentLoaded', function () {
  renderFilterBar();
  renderMenu();
});

function renderFilterBar() {
  const bar = document.getElementById('filter-bar');

  let html = `<button onclick="setFilter('semua')">Semua</button>`;

  AppData.kategori.forEach(k => {
    html += `<button onclick="setFilter(${k.id})">${k.nama}</button>`;
  });

  bar.innerHTML = html;
}

function setFilter(val) {
  activeFilter = val;
  renderMenu();
}

function renderMenu() {
  const wrap = document.getElementById('menu-list');

  const kategori = activeFilter === 'semua'
    ? AppData.kategori
    : AppData.kategori.filter(k => k.id == activeFilter);

  let html = '';

  kategori.forEach(kat => {
    let items = AppData.menu.filter(m => m.katId == kat.id);

    if (!items.length) return;

    html += `<h2>${kat.nama}</h2><div class="grid">`;

    items.forEach(m => {
      const img = m.gambar || 'img/default.jpg';

      html += `
      <div class="card">
        <img src="${img}">
        <h3>${m.nama}</h3>
        <p>${m.desc}</p>
        <b>Rp ${m.harga.toLocaleString('id-ID')}</b>
      </div>`;
    });

    html += `</div>`;
  });

  wrap.innerHTML = html;
}

/**
 * Buat HTML kartu menu untuk satu item.
 * @param {object} m - object menu
 * @returns {string}
 */
function buatKartuMenu(m) {
  const statusClass = m.status === 'habis' ? 'habis' : '';
  const statusLabel = m.status === 'habis' ? 'Habis' : 'Tersedia';
  const harga       = m.harga.toLocaleString('id-ID');

  return `
    <div class="menu-card">
      <div class="menu-card-img">
        <img src="${m.img}" alt="${m.nama}" onerror="this.src='img/default.jpg'">
      </div>
      <div class="menu-card-body">
        <div class="menu-card-nama">${m.nama}</div>
        <div class="menu-card-desc">${m.desc}</div>
        <div class="menu-card-footer">
          <span class="menu-harga">Rp ${harga}</span>
          <span class="menu-badge ${statusClass}">${statusLabel}</span>
        </div>
      </div>
    </div>`;
}