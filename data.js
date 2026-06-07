/* ===========================
   data.js
   Sumber data terpusat & shared state.
   Digunakan oleh publik.js dan admin.js
   =========================== */

const AppData = {

  kategori: [
    { id: 1, nama: 'Menu Utama',  desc: 'Nasi dan menu utama warung' },
    { id: 2, nama: 'Lauk Pauk',   desc: 'Aneka pilihan lauk tambahan' },
    { id: 3, nama: 'Minuman',     desc: 'Minuman segar dan hangat' },
    { id: 4, nama: 'Gorengan',    desc: 'Aneka gorengan pelengkap' },
  ],

  menu: [
    { id:1, katId:1, nama:'Nasi Pecel Komplit', harga:15000, img:'img/nasi-pecel-komplit.jpg', desc:'Nasi pecel dengan bumbu kacang spesial, sayuran segar, dan lauk pilihan', status:'tersedia' },
    { id:2, katId:1, nama:'Nasi Pecel Biasa', harga:10000, img:'img/nasi-pecel-biasa.jpg', desc:'Nasi pecel dengan bumbu kacang dan sayuran segar', status:'tersedia' },
    { id:3, katId:1, nama:'Nasi Putih', harga:5000, img:'img/nasi-putih.jpg', desc:'Nasi putih pulen porsi pas', status:'tersedia' },

    { id:4, katId:2, nama:'Tempe Goreng', harga:3000, img:'img/tempe.jpg', desc:'Tempe goreng renyah, bumbu bawang', status:'tersedia' },
    { id:5, katId:2, nama:'Tahu Goreng', harga:3000, img:'img/tahu.jpg', desc:'Tahu goreng gurih keemasan', status:'tersedia' },
    { id:6, katId:2, nama:'Ayam Goreng', harga:12000, img:'img/ayam.jpg', desc:'Ayam goreng rempah pilihan', status:'tersedia' },
    { id:7, katId:2, nama:'Telur Dadar', harga:5000, img:'img/telur.jpg', desc:'Telur dadar khas warung', status:'tersedia' },
    { id:8, katId:2, nama:'Ikan Asin', harga:4000, img:'img/ikan.jpg', desc:'Ikan asin crispy', status:'habis' },

    { id:9, katId:3, nama:'Es Teh Manis', harga:5000, img:'img/es-teh.jpg', desc:'Teh manis segar dengan es batu', status:'tersedia' },
    { id:10, katId:3, nama:'Teh Hangat', harga:4000, img:'img/teh.jpg', desc:'Teh hangat manis', status:'tersedia' },
    { id:11, katId:3, nama:'Es Jeruk', harga:6000, img:'img/es-jeruk.jpg', desc:'Perasan jeruk segar', status:'tersedia' },

    { id:12, katId:4, nama:'Mendoan', harga:2000, img:'img/mendoan.jpg', desc:'Tempe mendoan tipis gurih', status:'tersedia' },
    { id:13, katId:4, nama:'Bakwan', harga:2000, img:'img/bakwan.jpg', desc:'Bakwan sayur renyah', status:'tersedia' },
  ],

  pengaturan: {
    nama:   'Warung Nasi Pecel Ibu Rinasari',
    alamat: 'Jl. Raya Malang, Kota Malang',
    telp:   '0812-XXXX-XXXX',
    buka:   '07.00',
    tutup:  '14.00',
  },

  nextMenuId: 14,
  nextKatId:  5,

  getKategori(id) {
    return this.kategori.find(k => k.id === id);
  },

  getMenuByKategori(katId) {
    if (katId === 'semua') return [...this.menu];
    return this.menu.filter(m => m.katId === Number(katId));
  },

  countMenuByKategori(katId) {
    return this.menu.filter(m => m.katId === katId).length;
  },

  tambahMenu(obj) {
    this.menu.push({ id: this.nextMenuId++, ...obj });
  },

  updateMenu(id, obj) {
    const idx = this.menu.findIndex(m => m.id === id);
    if (idx !== -1) this.menu[idx] = { ...this.menu[idx], ...obj };
  },

  hapusMenu(id) {
    this.menu = this.menu.filter(m => m.id !== id);
  },

  tambahKategori(obj) {
    this.kategori.push({ id: this.nextKatId++, ...obj });
  },

  updateKategori(id, obj) {
    const idx = this.kategori.findIndex(k => k.id === id);
    if (idx !== -1) this.kategori[idx] = { id, ...obj };
  },

  hapusKategori(id) {
    if (this.countMenuByKategori(id) > 0) return false;
    this.kategori = this.kategori.filter(k => k.id !== id);
    return true;
  },

  simpanPengaturan(obj) {
    this.pengaturan = { ...this.pengaturan, ...obj };
  },
};