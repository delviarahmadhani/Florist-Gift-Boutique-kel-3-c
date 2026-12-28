// ===== KONFIGURASI TOKO =====
// PERLU DIKONFIRMASI: semua data kontak di bawah ini masih data contoh dari kode awal.
// Cukup ubah di sini, semua tombol WhatsApp/telepon di website ikut berubah.
// WA_NUMBER: format 62..., tanpa + atau 0 di depan.
const WA_NUMBER = '6282281943213';
const STORE_PHONE_DISPLAY = '0822-8194-3213';

// ===== GAMBAR CADANGAN (tanpa internet) =====
function fallbackImg(text) {
    const label = String(text || '').replace(/[<>&"']/g, '');
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fbf1e9"/><stop offset="1" stop-color="#f1d2bd"/></linearGradient></defs><rect width="400" height="300" fill="url(#g)"/><text x="200" y="150" font-size="56" text-anchor="middle">🌸</text><text x="200" y="205" font-size="20" text-anchor="middle" fill="#8a5a3c" font-family="Georgia, serif">${label}</text></svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

// ===== DATA PRODUK =====
const products = [
    {
        id: 1,
        name: "Buket Blue Dream",
        desc: "Lily, mawar biru, gerbera & baby breath dalam nuansa biru putih yang elegan",
        price: 650000,
        category: ["segar", "mix"],
        badge: "Best Seller",
        badgeType: "",
        img: "image/blue-dream.jpeg"
    },
    {
        id: 2,
        name: "Buket Pink Butterfly",
        desc: "Lily pink, mawar, hydrangea dengan dekorasi kupu-kupu yang cantik",
        price: 350000,
        category: ["segar", "mix"],
        badge: "Promo",
        badgeType: "",
        img: "image/pink-buterfly.jpeg"
    },
    {
        id: 3,
        name: "Buket Pink Elegan (Artifisial)",
        desc: "Bunga artifisial premium pink dengan lily dan mawar, tahan lama selamanya",
        price: 350000,
        category: ["artifisial", "mix"],
        badge: "Bunga Palsu",
        badgeType: "artificial",
        img: "image/pink-elegan.jpeg"
    },
    {
        id: 4,
        name: "Buket 50 Mawar Pink",
        desc: "50 tangkai mawar pink premium dengan wrapping elegan",
        price: 500000,
        category: ["segar", "mawar"],
        badge: "Popular",
        badgeType: "",
        img: "image/mawar-pink.jpeg"
    },
    {
        id: 5,
        name: "Buket Rose & Carnation",
        desc: "Mawar pink lembut dipadu carnation magenta yang cerah dan cantik",
        price: 500000,
        category: ["segar", "mawar", "mix"],
        badge: "New",
        badgeType: "",
        img: "image/rose.jpeg"
    },
    {
        id: 6,
        name: "Buket Mawar Merah Klasik",
        desc: "24 tangkai mawar merah premium untuk momen romantis",
        price: 450000,
        category: ["segar", "mawar"],
        badge: "",
        badgeType: "",
        img: "image/mawar-merah.jpeg"
    },
    {
        id: 11,
        name: "Gift Pink Romance",
        desc: "Mawar pink lembut dalam rangkaian manis untuk orang tersayang",
        price: 175000,
        category: ["gift", "mawar"],
        badge: "Gift",
        badgeType: "",
        img: "image/mawar-pink.jpeg"
    },
    {
        id: 13,
        name: "Buket Pastel Serenity",
        desc: "Lily, mawar pink & putih, krisan biru dan baby breath dengan wrapping putih glitter yang lembut",
        price: 270000,
        category: ["segar", "mix"],
        badge: "New",
        badgeType: "",
        img: "image/pastel-serenity.jpeg"
    },
    {
        id: 14,
        name: "Buket Pink Tulip Blush",
        desc: "Tulip pink manis dengan wrapping glitter pink dan pita organza yang cantik",
        price: 200000,
        category: ["artifisial"],
        badge: "Bunga Palsu",
        badgeType: "artificial",
        img: "image/pink-tulip-blush.jpeg"
    },
    {
        id: 15,
        name: "Buket Pink Garden Bloom",
        desc: "Rangkaian bunga pink penuh warna dengan lily putih, wrapping putih dan pita peach",
        price: 280000,
        category: ["artifisial", "mix"],
        badge: "Bunga Palsu",
        badgeType: "artificial",
        img: "image/pink-garden-bloom.jpeg"
    },
    {
        id: 16,
        name: "Buket Blue Moon",
        desc: "Bunga biru lembut dengan baby breath kering, wrapping biru muda dan pita navy yang elegan",
        price: 220000,
        category: ["artifisial", "mix"],
        badge: "Bunga Palsu",
        badgeType: "artificial",
        img: "image/blue-moon.jpeg"
    },
    {
        id: 17,
        name: "Buket White Tulip Pure",
        desc: "Tulip putih bersih dengan daun hijau dan wrapping glitter champagne, simpel dan elegan",
        price: 200000,
        category: ["artifisial"],
        badge: "Bunga Palsu",
        badgeType: "artificial",
        img: "image/white-tulip-pure.jpeg"
    }
];

// ===== ACARA GIFT =====
const GIFT_OCCASIONS = [
    { id: 'ulang-tahun', label: '🎂 Ulang Tahun' },
    { id: 'anniversary', label: '💞 Anniversary' },
    { id: 'wisuda', label: '🎓 Wisuda' },
    { id: 'hari-ibu', label: '💐 Hari Ibu' },
    { id: 'get-well', label: '🌼 Get Well Soon' },
    { id: 'congratulations', label: '🥂 Congratulations' }
];

// Acara tiap produk gift (id produk -> daftar acara). Produk non-gift tidak punya acara.
const PRODUCT_OCCASIONS = {
    11: ['anniversary', 'hari-ibu']
};
products.forEach(p => { p.occasion = PRODUCT_OCCASIONS[p.id] || []; });

// ===== DATA BUNGA BUILDER =====
const builderFlowers = [
    { id: 'mawar_pink', name: 'Mawar Pink', icon: '🌸', price: 12000, img: 'image/bunga-mawar_pink.png' },
    { id: 'lavender', name: 'Lavender', icon: '🪻', price: 15000, img: 'image/bunga-lavender.png' },
    { id: 'aster_ungu', name: 'Aster Ungu', icon: '💜', price: 10000, img: 'image/bunga-aster_ungu.png' },
    { id: 'baby_breath_kuning', name: 'Baby Breath Kuning', icon: '🌼', price: 6000, img: 'image/bunga-baby_breath_kuning.png' },
    { id: 'tulip_putih', name: 'Tulip Putih', icon: '🤍', price: 20000, img: 'image/bunga-tulip_putih.png' },
    { id: 'mawar_merah', name: 'Mawar Merah', icon: '🌹', price: 15000, img: 'image/bunga-mawar_merah.png' },
    { id: 'lily_pink', name: 'Lily Pink', icon: '🌺', price: 25000, img: 'image/bunga-lily_pink.png' },
    { id: 'calendula', name: 'Calendula', icon: '🏵️', price: 9000, img: 'image/bunga-calendula.png' },
    { id: 'calla_lily', name: 'Calla Lily Pink', icon: '🌷', price: 22000, img: 'image/bunga-calla_lily.png' },
    { id: 'sunflower', name: 'Matahari', icon: '🌻', price: 12000, img: 'image/bunga-sunflower.png' },
    { id: 'gerbera_merah', name: 'Gerbera Merah', icon: '❤️', price: 10000, img: 'image/bunga-gerbera_merah.png' },
    { id: 'baby_breath', name: 'Baby Breath Putih', icon: '🌿', price: 5000, img: 'image/bunga-baby_breath.png' },
    { id: 'tulip_merah', name: 'Tulip Merah', icon: '🌷', price: 20000, img: 'image/bunga-tulip_merah.png' },
];

// ===== DATA PACKAGING =====
const packagingOptions = [
    { id: 'wrap_kertas_kraft', name: 'Kertas Kraft', desc: 'Natural & rustic look', price: 15000, img: 'https://images.unsplash.com/photo-1607344645866-009c320b63e0?w=300&h=300&fit=crop' },
    { id: 'wrap_korea_style', name: 'Korean Style', desc: 'Elegan & minimalist', price: 35000, img: 'https://images.unsplash.com/photo-1561181286-d3fee7d55364?w=300&h=300&fit=crop' },
    { id: 'wrap_premium_box', name: 'Premium Box', desc: 'Box mewah dengan pita', price: 50000, img: 'https://images.unsplash.com/photo-1549488347-1941d4000484?w=300&h=300&fit=crop' },
    { id: 'wrap_glitter', name: 'Glitter Sparkle', desc: 'Berkilau untuk acara spesial', price: 40000, img: 'https://images.unsplash.com/photo-1526047932273-341f2a7631f9?w=300&h=300&fit=crop' },
    { id: 'wrap_transparan', name: 'Transparan Elegan', desc: 'Modern & clean look', price: 25000, img: 'https://images.unsplash.com/photo-1487530811176-3780de880c2d?w=300&h=300&fit=crop' },
    { id: 'wrap_luxury', name: 'Luxury Velvet', desc: 'Beludru premium eksklusif', price: 75000, img: 'https://images.unsplash.com/photo-1490750967868-88aa4f44baee?w=300&h=300&fit=crop' }
];

// ===== DATA PITA =====
const ribbonOptions = [
    { id: 'pita_silver', name: 'Silver', price: 5000, img: 'image/pita-silver.png' },
    { id: 'pita_hitam', name: 'Hitam', price: 5000, img: 'image/pita-hitam.png' },
    { id: 'pita_cokelat_tembaga', name: 'Cokelat Tembaga', price: 5000, img: 'image/pita-cokelat_tembaga.png' },
    { id: 'pita_champagne', name: 'Champagne', price: 5000, img: 'image/pita-champagne.png' },
    { id: 'pita_peach', name: 'Peach', price: 5000, img: 'image/pita-peach.png' },
    { id: 'pita_ivory', name: 'Ivory', price: 5000, img: 'image/pita-ivory.png' },
    { id: 'pita_lilac_muda', name: 'Lilac Muda', price: 5000, img: 'image/pita-lilac_muda.png' },
    { id: 'pita_abu_abu', name: 'Abu-abu', price: 5000, img: 'image/pita-abu_abu.png' },
    { id: 'pita_hijau_stabilo', name: 'Hijau Stabilo', price: 5000, img: 'image/pita-hijau_stabilo.png' },
    { id: 'pita_hijau_muda', name: 'Hijau Muda', price: 5000, img: 'image/pita-hijau_muda.png' },
    { id: 'pita_hijau', name: 'Hijau', price: 5000, img: 'image/pita-hijau.png' },
    { id: 'pita_mint', name: 'Mint', price: 5000, img: 'image/pita-mint.png' },
    { id: 'pita_hijau_army', name: 'Hijau Army', price: 5000, img: 'image/pita-hijau_army.png' },
    { id: 'pita_tosca', name: 'Tosca', price: 5000, img: 'image/pita-tosca.png' },
    { id: 'pita_oranye', name: 'Oranye', price: 5000, img: 'image/pita-oranye.png' },
    { id: 'pita_kuning_emas', name: 'Kuning Emas', price: 5000, img: 'image/pita-kuning_emas.png' },
    { id: 'pita_pink', name: 'Pink', price: 5000, img: 'image/pita-pink.png' },
    { id: 'pita_kuning', name: 'Kuning', price: 5000, img: 'image/pita-kuning.png' },
    { id: 'pita_biru_langit', name: 'Biru Langit', price: 5000, img: 'image/pita-biru_langit.png' },
    { id: 'pita_biru_muda', name: 'Biru Muda', price: 5000, img: 'image/pita-biru_muda.png' },
    { id: 'pita_biru_royal', name: 'Biru Royal', price: 5000, img: 'image/pita-biru_royal.png' },
    { id: 'pita_ungu_muda', name: 'Ungu Muda', price: 5000, img: 'image/pita-ungu_muda.png' },
    { id: 'pita_lavender', name: 'Lavender', price: 5000, img: 'image/pita-lavender.png' },
    { id: 'pita_ungu', name: 'Ungu', price: 5000, img: 'image/pita-ungu.png' },
    { id: 'pita_magenta', name: 'Magenta', price: 5000, img: 'image/pita-magenta.png' },
    { id: 'pita_fuchsia', name: 'Fuchsia', price: 5000, img: 'image/pita-fuchsia.png' },
    { id: 'pita_pink_cerah', name: 'Pink Cerah', price: 5000, img: 'image/pita-pink_cerah.png' },
];

// ===== DATA KERTAS =====
const paperOptions = [
    { id: 'kertas_gingham', name: 'Kertas Gingham', desc: 'Motif kotak-kotak manis', price: 8000, img: 'image/kertas-gingham.png', pattern: 'check',
      colors: [
        { id: 'merah', name: 'Merah', hex: '#e53935' },
        { id: 'biru', name: 'Biru', hex: '#7aa7e8' },
        { id: 'kuning', name: 'Kuning', hex: '#fdd835' },
        { id: 'pink', name: 'Pink', hex: '#f1d2bd' },
        { id: 'hijau', name: 'Hijau', hex: '#a5d66b' },
        { id: 'ungu', name: 'Ungu', hex: '#b39ddb' }
      ] },
    { id: 'kertas_doff', name: 'Kertas Doff Pastel', desc: 'Warna lembut, tampilan matte', price: 7000, img: 'image/kertas-doff.png',
      colors: [
        { id: 'peach', name: 'Peach', hex: '#f4b6a6' },
        { id: 'lilac', name: 'Lilac', hex: '#cdb4e8' },
        { id: 'hijau_muda', name: 'Hijau Muda', hex: '#cfe8b0' },
        { id: 'mint', name: 'Mint', hex: '#b8e6d8' },
        { id: 'biru_muda', name: 'Biru Muda', hex: '#9fd3e0' },
        { id: 'hijau_tua', name: 'Hijau Tua', hex: '#1f6b5a' },
        { id: 'hitam', name: 'Hitam', hex: '#222222' }
      ] },
    { id: 'kertas_border_emas', name: 'Kertas Border Emas', desc: 'Warna solid dengan tepi emas', price: 10000, img: 'image/kertas-border_emas.png',
      colors: [
        { id: 'hijau_tua', name: 'Hijau Tua', hex: '#1b6b5a' },
        { id: 'ungu', name: 'Ungu', hex: '#8e7cc3' },
        { id: 'biru_abu', name: 'Biru Abu', hex: '#7f94a8' },
        { id: 'krem', name: 'Krem', hex: '#e8e0b0' },
        { id: 'merah', name: 'Merah', hex: '#c62828' },
        { id: 'hitam', name: 'Hitam', hex: '#2b2b2b' }
      ] },
    { id: 'kertas_koran', name: 'Kertas Koran', desc: 'Gaya vintage cetak koran', price: 5000, img: 'image/kertas-koran.png',
      colors: [
        { id: 'krem', name: 'Krem Natural', hex: '#e4cfa8' },
        { id: 'cokelat_muda', name: 'Cokelat Muda', hex: '#c9a97a' }
      ] },
    { id: 'kertas_tisu', name: 'Kertas Tisu', desc: 'Tipis, lembut, tembus cahaya', price: 4000, img: 'image/kertas-tisu.png',
      colors: [
        { id: 'putih', name: 'Putih Keabuan', hex: '#e6e3ee' },
        { id: 'biru_muda', name: 'Biru Muda', hex: '#b9d6ec' },
        { id: 'hijau_sage', name: 'Hijau Sage', hex: '#8c9a6a' },
        { id: 'pink_muda', name: 'Pink Muda', hex: '#f7b9cc' },
        { id: 'pink_tua', name: 'Pink Tua', hex: '#ef6b9a' },
        { id: 'oranye', name: 'Oranye', hex: '#f6a45a' }
      ] },
    { id: 'kertas_cellophane', name: 'Kertas Cellophane Border', desc: 'Transparan dengan tepi berwarna', price: 9000, img: 'image/kertas-cellophane.png',
      colors: [
        { id: 'merah', name: 'Merah', hex: '#d32f2f' },
        { id: 'biru_muda', name: 'Biru Muda', hex: '#9fd8e8' },
        { id: 'hitam', name: 'Hitam', hex: '#333333' },
        { id: 'ungu', name: 'Ungu', hex: '#a58be0' }
      ] }
];

// ===== STATE =====
let cart = [];
let builderSelections = {};
let selectedRibbon = null;
let selectedPaper = null;
let selectedPaperColor = null;
let currentFilter = 'all';
let currentOccasion = 'all';
let searchQuery = '';

// ===== INIT =====
document.addEventListener('DOMContentLoaded', () => {
    try {
        renderProducts();
        renderBuilderFlowers();
        renderRibbons();
        renderPapers();
        renderBouquetPreview();
        initStoreInfo();
        createFloatingFlowers();
        initScrollAnimations();
        initNavbarScroll();
        initSmoothScroll();
        console.log('✅ Künstlerhaus JS loaded successfully');
    } catch (error) {
        console.error('❌ Error saat init:', error);
    }
});

// ===== RENDER PRODUCTS =====
function renderProducts() {
    const grid = document.getElementById('productGrid');
    if (!grid) return;

    const filtered = products.filter(p => {
        if (currentFilter !== 'all' && !p.category.includes(currentFilter)) return false;
        if (currentFilter === 'gift' && currentOccasion !== 'all' && !p.occasion.includes(currentOccasion)) return false;
        if (searchQuery && !p.name.toLowerCase().includes(searchQuery)) return false;
        return true;
    });

    renderOccasionTabs();
    const info = document.getElementById('catalogInfo');
    if (info) info.textContent = `${filtered.length} produk ditemukan`;

    if (filtered.length === 0) {
        grid.innerHTML = `
            <div class="catalog-empty">
                <div class="empty-icon">🔍</div>
                <p>Produk tidak ditemukan.</p>
                <button type="button" class="btn-outline" onclick="resetCatalogFilters()">Tampilkan Semua Produk</button>
            </div>`;
        return;
    }

    grid.innerHTML = filtered.map(p => `
        <div class="product-card fade-in visible" data-category="${p.category.join(',')}">
            ${p.badge ? `<div class="product-badge ${p.badgeType}">${p.badge}</div>` : ''}
            <div class="product-img-wrapper" onclick="openProductDetail(${p.id})">
                <img loading="lazy" decoding="async" src="${p.img}" alt="${p.name}" class="product-img"
                     onerror="this.onerror=null; this.src=fallbackImg(this.alt);">
                <div class="quick-view">
                    <button type="button" onclick="event.stopPropagation(); openProductDetail(${p.id})">👁️ Lihat Detail</button>
                </div>
            </div>
            <div class="product-info">
                <h3 class="product-title" onclick="openProductDetail(${p.id})">${p.name}</h3>
                <p class="product-desc">${p.desc}</p>
                <div class="product-footer">
                    <div class="product-price">
                        Rp ${formatPrice(p.price)}
                        <small>/ buket</small>
                    </div>
                    <button type="button" class="add-cart-btn" aria-label="Tambah ${p.name} ke keranjang" onclick="addToCart(${p.id})">+</button>
                </div>
            </div>
        </div>
    `).join('');
}

// ===== RENDER BUILDER FLOWERS =====
function renderBuilderFlowers() {
    const container = document.getElementById('builderFlowers');
    if (!container) return;

    container.innerHTML = builderFlowers.map(f => `
        <div class="flower-item ${builderSelections[f.id] ? 'selected' : ''}" id="flower-${f.id}">
            <div class="flower-img-wrapper">
                <img loading="lazy" decoding="async" src="${f.img}" alt="${f.name}" class="flower-img"
                     onerror="this.onerror=null; this.src=fallbackImg(this.alt);">
            </div>
            <div class="flower-icon">${f.icon}</div>
            <div class="flower-name">${f.name}</div>
            <div class="flower-price">Rp ${formatPrice(f.price)}/tgk</div>
            <div class="stem-counter">
                <button type="button" onclick="changeStem('${f.id}', -1)">−</button>
                <span class="stem-count" id="count-${f.id}">${builderSelections[f.id] || 0}</span>
                <button type="button" onclick="changeStem('${f.id}', 1)">+</button>
            </div>
        </div>
    `).join('');
}

// ===== RENDER PITA =====
function renderRibbons() {
    const container = document.getElementById('ribbonGrid');
    if (!container) return;

    container.innerHTML = ribbonOptions.map(r => `
        <div class="ribbon-item ${selectedRibbon === r.id ? 'selected' : ''}"
             id="${r.id}"
             onclick="selectRibbon('${r.id}')">
            <div class="ribbon-img-wrapper">
                <img loading="lazy" decoding="async" src="${r.img}" alt="Pita ${r.name}" class="ribbon-img">
            </div>
            <div class="ribbon-name">${r.name}</div>
            <div class="ribbon-price">Rp ${formatPrice(r.price)}</div>
        </div>
    `).join('');
}

// ===== PILIH PITA =====
function selectRibbon(ribbonId) {
    selectedRibbon = (selectedRibbon === ribbonId) ? null : ribbonId;
    renderRibbons();
    updateSummary();
}

// ===== RENDER KERTAS =====
function swatchStyle(paper, hex) {
    if (paper && paper.pattern === 'check') {
        return `background: repeating-conic-gradient(${hex} 0% 25%, #ffffff 0% 50%) 0 0 / 10px 10px;`;
    }
    return `background: ${hex};`;
}

function renderPapers() {
    const container = document.getElementById('paperGrid');
    const colorBox = document.getElementById('paperColors');
    if (!container) return;

    container.innerHTML = paperOptions.map(p => `
        <div class="paper-item ${selectedPaper === p.id ? 'selected' : ''}"
             id="${p.id}"
             onclick="selectPaper('${p.id}')">
            <div class="paper-img-wrapper">
                <img loading="lazy" decoding="async" src="${p.img}" alt="${p.name}" class="paper-img">
            </div>
            <div class="paper-name">${p.name}</div>
            <div class="paper-desc">${p.desc}</div>
            <div class="paper-price">Rp ${formatPrice(p.price)}</div>
        </div>
    `).join('');

    if (!colorBox) return;
    const paper = paperOptions.find(p => p.id === selectedPaper);
    if (!paper) {
        colorBox.innerHTML = '';
        colorBox.style.display = 'none';
        return;
    }
    const chosen = paper.colors.find(c => c.id === selectedPaperColor);
    colorBox.style.display = 'block';
    colorBox.innerHTML = `
        <div class="paper-colors-title">🎨 Pilih warna <strong>${paper.name}</strong>:
            <span class="paper-color-chosen">${chosen ? chosen.name : 'belum dipilih'}</span>
        </div>
        <div class="paper-swatches">
            ${paper.colors.map(c => `
                <button type="button" class="paper-swatch ${selectedPaperColor === c.id ? 'selected' : ''}"
                        title="${c.name}" onclick="selectPaperColor('${c.id}')">
                    <span class="swatch-dot" style="${swatchStyle(paper, c.hex)}"></span>
                    <span class="swatch-label">${c.name}</span>
                </button>
            `).join('')}
        </div>
    `;
}

// ===== PILIH KERTAS & WARNA =====
function selectPaper(paperId) {
    if (selectedPaper === paperId) {
        selectedPaper = null;
    } else {
        selectedPaper = paperId;
    }
    selectedPaperColor = null;
    renderPapers();
    updateSummary();
}

function selectPaperColor(colorId) {
    selectedPaperColor = colorId;
    renderPapers();
    updateSummary();
}

// ===== STEM COUNTER =====
function changeStem(flowerId, delta) {
    const current = builderSelections[flowerId] || 0;
    const newVal = Math.max(0, current + delta);

    if (newVal === 0) {
        delete builderSelections[flowerId];
    } else {
        builderSelections[flowerId] = newVal;
    }

    const countEl = document.getElementById(`count-${flowerId}`);
    const flowerEl = document.getElementById(`flower-${flowerId}`);

    if (countEl) countEl.textContent = newVal;
    if (flowerEl) {
        if (newVal > 0) {
            flowerEl.classList.add('selected');
        } else {
            flowerEl.classList.remove('selected');
        }
    }

    updateSummary();
}

// ===== UPDATE SUMMARY =====
function updateSummary() {
    const summaryItems = document.getElementById('summaryItems');
    const summaryRibbon = document.getElementById('summaryRibbon');
    const summaryPaper = document.getElementById('summaryPaper');
    const subtotalPaperEl = document.getElementById('subtotalPaper');
    const subtotalRibbonEl = document.getElementById('subtotalRibbon');
    const summaryBreakdown = document.getElementById('summaryBreakdown');
    const subtotalFlowersEl = document.getElementById('subtotalFlowers');
    const totalPriceEl = document.getElementById('totalPrice');

    if (!summaryItems || !totalPriceEl) return;

    const entries = Object.entries(builderSelections);
    let subtotalFlowers = 0;

    if (entries.length === 0) {
        summaryItems.innerHTML = '<p class="empty-state">Belum ada bunga dipilih</p>';
    } else {
        summaryItems.innerHTML = entries.map(([id, count]) => {
            const flower = builderFlowers.find(f => f.id === id);
            if (!flower) return '';
            const subtotal = flower.price * count;
            subtotalFlowers += subtotal;
            return `
                <div class="summary-item">
                    <span class="item-name">${flower.icon} ${flower.name}</span>
                    <div class="summary-stem">
                        <button type="button" class="summary-stem-btn" aria-label="Kurangi ${flower.name}" onclick="changeStem('${id}', -1)">−</button>
                        <span class="summary-stem-count">${count}</span>
                        <button type="button" class="summary-stem-btn" aria-label="Tambah ${flower.name}" onclick="changeStem('${id}', 1)">+</button>
                    </div>
                    <span class="item-price">Rp ${formatPrice(subtotal)}</span>
                </div>
            `;
        }).join('');
    }

    let subtotalRibbon = 0;
    if (summaryRibbon) {
        const rb = ribbonOptions.find(r => r.id === selectedRibbon);
        if (rb) {
            subtotalRibbon = rb.price;
            summaryRibbon.innerHTML = `
                <div class="summary-packaging-item">
                    <span class="pkg-name">🎀 Pita ${rb.name}</span>
                    <span class="pkg-price">Rp ${formatPrice(rb.price)}</span>
                </div>
            `;
        } else {
            summaryRibbon.innerHTML = '<p class="empty-state">Belum ada pita dipilih</p>';
        }
    }
    if (subtotalRibbonEl) subtotalRibbonEl.textContent = `Rp ${formatPrice(subtotalRibbon)}`;

    let subtotalPaper = 0;
    if (summaryPaper) {
        const pp = paperOptions.find(p => p.id === selectedPaper);
        if (pp) {
            subtotalPaper = pp.price;
            const col = pp.colors.find(c => c.id === selectedPaperColor);
            summaryPaper.innerHTML = `
                <div class="summary-packaging-item">
                    <span class="pkg-name">📜 ${pp.name} - ${col ? col.name : '<em>pilih warna</em>'}</span>
                    <span class="pkg-price">Rp ${formatPrice(pp.price)}</span>
                </div>
            `;
        } else {
            summaryPaper.innerHTML = '<p class="empty-state">Belum ada kertas dipilih</p>';
        }
    }
    if (subtotalPaperEl) subtotalPaperEl.textContent = `Rp ${formatPrice(subtotalPaper)}`;

    const total = subtotalFlowers + subtotalRibbon + subtotalPaper;
    if (entries.length > 0 || selectedRibbon || selectedPaper) {
        summaryBreakdown.style.display = 'block';
        subtotalFlowersEl.textContent = `Rp ${formatPrice(subtotalFlowers)}`;
    } else {
        summaryBreakdown.style.display = 'none';
    }

    totalPriceEl.textContent = `Rp ${formatPrice(total)}`;
    renderBouquetPreview();
}

// ===== ADD BUILDER TO CART =====
function addBuilderToCart() {
    const d0 = currentDesign();
    const r = resolveDesign(d0);
    if (!validateDesign(r)) return;

    cart.push({
        id: 'builder_' + Date.now(),
        name: 'Buket Custom',
        price: r.total,
        img: r.flowers[0].ref.img,
        qty: 1,
        selected: true,
        custom: {
            flowers: r.flowers.map(f => ({ name: f.ref.name, count: f.count, subtotal: f.subtotal })),
            ribbon: r.ribbon ? { name: r.ribbon.name, price: r.ribbon.price } : null,
            paper: r.paper ? { name: r.paper.name, color: r.color ? r.color.name : '', price: r.paper.price } : null,
            note: r.note,
            design: { flowers: d0.flowers, ribbon: d0.ribbon, paper: d0.paper, paperColor: d0.paperColor, seed: bqSeed }
        }
    });

    updateCartUI();
    showToast('✅', 'Buket custom ditambahkan ke keranjang!');
    clearBuilder();
}

// ===== CLEAR BUILDER =====
function clearBuilder() {
    builderSelections = {};
    selectedRibbon = null;
    selectedPaper = null;
    selectedPaperColor = null;
    const noteEl = document.getElementById('builderNote');
    if (noteEl) noteEl.value = '';
    renderBuilderFlowers();
    renderRibbons();
    renderPapers();
    updateSummary();
}

// ===== HELPER =====
function escapeHtml(value) {
    return String(value == null ? '' : value)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function lockScroll(lock) {
    document.body.classList.toggle('no-scroll', !!lock);
}

// ===== CART: SIMPAN & MUAT (localStorage) =====
const CART_KEY = 'kunstlerhaus_cart';
const CART_MAX_QTY = 99;

function saveCart() {
    try { localStorage.setItem(CART_KEY, JSON.stringify(cart)); } catch (e) { /* abaikan */ }
}

function loadCart() {
    try {
        const raw = localStorage.getItem(CART_KEY) || localStorage.getItem('mitrabunga_cart') || '[]';
        const saved = JSON.parse(raw);
        if (!Array.isArray(saved)) return;
        cart = saved.filter(it => it && it.id != null && it.name && Number(it.price) >= 0 && Number(it.qty) >= 1)
            .map(it => ({ ...it, price: Number(it.price), qty: Math.min(CART_MAX_QTY, Math.floor(Number(it.qty))), selected: it.selected !== false }));
    } catch (e) { cart = []; }
}

// ===== CART: DETAIL BUKET CUSTOM =====
function customLines(custom) {
    if (!custom) return [];
    const lines = (custom.flowers || []).map(f => `${f.name} ×${f.count}`);
    if (custom.ribbon) lines.push(`Pita ${custom.ribbon.name}`);
    if (custom.paper) lines.push(`${/^kertas/i.test(custom.paper.name) ? '' : 'Kertas '}${custom.paper.name}${custom.paper.color ? ' - ' + custom.paper.color : ''}`);
    if (custom.note) lines.push(`Catatan: ${custom.note}`);
    return lines;
}

// Produk yang dicentang (gaya Shopee: hanya yang dicentang yang dihitung & di-checkout)
function selectedItems() {
    return cart.filter(it => it.selected !== false);
}

// total harga produk yang dicentang
function cartTotal() {
    return selectedItems().reduce((sum, item) => sum + item.price * item.qty, 0);
}

// jumlah seluruh barang di keranjang (untuk badge di navbar)
function cartCount() {
    return cart.reduce((sum, item) => sum + item.qty, 0);
}

// ===== CART FUNCTIONS =====
function addToCart(productId, qty) {
    const product = products.find(p => p.id === productId);
    if (!product || product.available === false) return;
    const amount = Math.max(1, Math.min(CART_MAX_QTY, parseInt(qty, 10) || 1));

    const existing = cart.find(item => String(item.id) === String(productId));
    if (existing) {
        existing.qty = Math.min(CART_MAX_QTY, existing.qty + amount);
    } else {
        cart.push({ id: product.id, name: product.name, price: product.price, img: product.img, qty: amount, selected: true });
    }

    updateCartUI();
    showToast('✅', `${product.name} ditambahkan!`);
}

function changeCartQty(itemId, delta) {
    const item = cart.find(it => String(it.id) === String(itemId));
    if (!item) return;
    // seperti Shopee: menekan "−" saat jumlah 1 menawarkan hapus produk
    if (item.qty + delta < 1) {
        if (confirm(`Hapus "${item.name}" dari keranjang?`)) removeFromCart(itemId);
        return;
    }
    item.qty = Math.min(CART_MAX_QTY, item.qty + delta);
    updateCartUI();
}

function toggleSelect(itemId, checked) {
    const item = cart.find(it => String(it.id) === String(itemId));
    if (!item) return;
    item.selected = !!checked;
    updateCartUI();
}

function toggleSelectAll(checked) {
    cart.forEach(it => { it.selected = !!checked; });
    updateCartUI();
}

function removeSelected() {
    const n = selectedItems().length;
    if (n === 0) return;
    if (!confirm(`Hapus ${n} produk yang dipilih dari keranjang?`)) return;
    cart = cart.filter(it => it.selected === false);
    updateCartUI();
}

function removeFromCart(itemId) {
    cart = cart.filter(item => String(item.id) !== String(itemId));
    updateCartUI();
}

function updateCartUI() {
    const countEl = document.getElementById('cartCount');
    const container = document.getElementById('cartItems');
    const totalEl = document.getElementById('cartTotal');
    const itemsEl = document.getElementById('cartItemCount');
    const footer = document.getElementById('cartFooter');
    const headCount = document.getElementById('cartHeaderCount');
    const allBox = document.getElementById('cartSelectAll');
    const checkoutBtn = document.getElementById('cartCheckoutBtn');

    saveCart();
    if (!countEl || !container || !totalEl) return;

    // jaga fokus keyboard agar tidak hilang saat daftar digambar ulang
    const ae = document.activeElement;
    const focusKey = (ae && container.contains(ae) && ae.dataset) ? ae.dataset.fk : null;

    const picked = selectedItems();
    const allSelected = cart.length > 0 && picked.length === cart.length;

    countEl.textContent = cartCount();
    if (headCount) headCount.textContent = cart.length ? `(${cart.length})` : '';
    if (footer) footer.hidden = cart.length === 0;

    if (cart.length === 0) {
        container.innerHTML = `
            <div class="cart-empty">
                <div class="empty-icon">🌸</div>
                <p><strong>Keranjang belanjamu masih kosong</strong></p>
                <p style="font-size: 0.95rem; margin-top: 8px;">Yuk pilih bunga favoritmu!</p>
                <a href="#catalog" class="cart-empty-btn" onclick="closeCart()">Belanja Sekarang</a>
            </div>
        `;
    } else {
        const rows = cart.map(item => {
            const id = escapeHtml(item.id);
            const checked = item.selected !== false;
            const thumb = (item.custom && item.custom.design)
                ? `<div class="cart-item-img bq-thumb" role="img" aria-label="Gambar ${escapeHtml(item.name)}">${bqThumbHtml(item.custom.design, String(item.id).replace(/\W/g, ''))}</div>`
                : `<img loading="lazy" decoding="async" src="${escapeHtml(item.img)}" alt="${escapeHtml(item.name)}" class="cart-item-img"
                     onerror="this.onerror=null; this.src=fallbackImg(this.alt);">`;
            const lines = customLines(item.custom);
            const detail = lines.length
                ? `<ul class="cart-item-detail">${lines.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>`
                : '';
            return `
            <div class="cart-item${checked ? ' is-selected' : ''}">
                <label class="cb-wrap">
                    <input type="checkbox" data-fk="sel-${id}" ${checked ? 'checked' : ''} aria-label="Pilih ${escapeHtml(item.name)}" onchange="toggleSelect('${id}', this.checked)">
                    <span class="cb"></span>
                </label>
                ${thumb}
                <div class="cart-item-info">
                    <h4>${escapeHtml(item.name)}</h4>
                    ${detail}
                    <div class="cart-item-bottom">
                        <div class="cart-item-price">Rp ${formatPrice(item.price)}</div>
                        <div class="qty-control" role="group" aria-label="Jumlah ${escapeHtml(item.name)}">
                            <button type="button" class="qty-btn" data-fk="minus-${id}" aria-label="Kurangi jumlah" onclick="changeCartQty('${id}', -1)">−</button>
                            <span class="qty-value">${item.qty}</span>
                            <button type="button" class="qty-btn" data-fk="plus-${id}" aria-label="Tambah jumlah" ${item.qty >= CART_MAX_QTY ? 'disabled' : ''} onclick="changeCartQty('${id}', 1)">+</button>
                        </div>
                    </div>
                </div>
            </div>`;
        }).join('');

        container.innerHTML = `
            <div class="cart-shop">
                <div class="cart-shop-head">
                    <label class="cb-wrap">
                        <input type="checkbox" data-fk="shop" ${allSelected ? 'checked' : ''} aria-label="Pilih semua produk Künstlerhaus" onchange="toggleSelectAll(this.checked)">
                        <span class="cb"></span>
                    </label>
                    <span class="shop-badge">Florist</span>
                    <span class="shop-name">Künstlerhaus</span>
                    <button type="button" class="cart-shop-delete" data-fk="del" ${picked.length ? '' : 'disabled'} onclick="removeSelected()">🗑️ Hapus</button>
                </div>
                ${rows}
            </div>`;

        const shopBox = container.querySelector('[data-fk="shop"]');
        if (shopBox) shopBox.indeterminate = picked.length > 0 && !allSelected;
    }

    // bar bawah (pilih semua, total, checkout)
    if (allBox) {
        allBox.checked = allSelected;
        allBox.indeterminate = picked.length > 0 && !allSelected;
    }
    totalEl.textContent = `Rp ${formatPrice(cartTotal())}`;
    if (itemsEl) itemsEl.textContent = picked.length;
    if (checkoutBtn) checkoutBtn.disabled = picked.length === 0;

    if (focusKey) {
        const again = Array.from(container.querySelectorAll('[data-fk]')).find(el => el.dataset.fk === focusKey);
        if (again && !again.disabled) again.focus({ preventScroll: true });
    }
}

function toggleCart() {
    const overlay = document.getElementById('cartOverlay');
    const sidebar = document.getElementById('cartSidebar');
    if (overlay) overlay.classList.toggle('active');
    if (sidebar) sidebar.classList.toggle('active');
}

function openCart() {
    const sidebar = document.getElementById('cartSidebar');
    if (sidebar && !sidebar.classList.contains('active')) toggleCart();
}

function closeCart() {
    const sidebar = document.getElementById('cartSidebar');
    if (sidebar && sidebar.classList.contains('active')) toggleCart();
}

// ===== CHECKOUT WHATSAPP (FORM -> RINGKASAN -> WHATSAPP) =====
let checkoutData = null;
let checkoutWaUrl = '';
let checkoutIds = []; // id produk yang dicentang saat tombol Checkout ditekan

function checkoutItems() {
    return cart.filter(it => checkoutIds.includes(String(it.id)));
}
function checkoutTotal() {
    return checkoutItems().reduce((sum, it) => sum + it.price * it.qty, 0);
}
function checkoutCount() {
    return checkoutItems().reduce((sum, it) => sum + it.qty, 0);
}

function showCheckoutStep(step) {
    ['Form', 'Summary', 'Done'].forEach(name => {
        const el = document.getElementById('checkoutStep' + name);
        if (el) el.hidden = name !== step;
    });
    const modal = document.querySelector('#checkoutModal .modal');
    if (modal) modal.scrollTop = 0;
}

function openCheckout() {
    const picked = selectedItems();
    if (picked.length === 0) {
        showToast('⚠️', cart.length === 0 ? 'Keranjang masih kosong!' : 'Pilih minimal 1 produk dulu ya!');
        return;
    }
    checkoutIds = picked.map(it => String(it.id));
    closeCart();
    const dateInput = document.getElementById('coDate');
    if (dateInput) dateInput.min = todayISO();
    clearCheckoutErrors();
    updateAddressRequirement();
    showCheckoutStep('Form');
    document.getElementById('checkoutModal').classList.add('active');
    lockScroll(true);
    const nameInput = document.getElementById('coName');
    if (nameInput) setTimeout(() => nameInput.focus({ preventScroll: true }), 50);
}

function closeCheckout() {
    const modal = document.getElementById('checkoutModal');
    if (modal) modal.classList.remove('active');
    if (!document.getElementById('productModal').classList.contains('active')) lockScroll(false);
}

function todayISO() {
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

function formatDateID(iso) {
    const [y, m, d] = iso.split('-').map(Number);
    return new Date(y, m - 1, d).toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
}

function normalizePhone(value) {
    let digits = String(value || '').replace(/\D/g, '');
    if (digits.startsWith('0')) digits = '62' + digits.slice(1);
    else if (digits.startsWith('8')) digits = '62' + digits;
    return digits;
}

function updateAddressRequirement() {
    const method = document.getElementById('coMethod');
    const label = document.getElementById('coAddressLabel');
    const isPickup = method && method.value === 'pickup';
    if (label) label.innerHTML = isPickup ? 'Alamat pengiriman <small>(tidak perlu untuk ambil di toko)</small>' : 'Alamat pengiriman <span class="req">*</span>';
}

function clearCheckoutErrors() {
    document.querySelectorAll('#checkoutForm .field-error').forEach(el => { el.textContent = ''; });
    document.querySelectorAll('#checkoutForm .invalid').forEach(el => el.classList.remove('invalid'));
}

function setFieldError(inputId, message) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(inputId + 'Error');
    if (input) input.classList.add('invalid');
    if (err) err.textContent = message;
}

function submitCheckoutForm(event) {
    if (event) event.preventDefault();
    clearCheckoutErrors();

    const name = document.getElementById('coName').value.trim();
    const phoneRaw = document.getElementById('coPhone').value.trim();
    const address = document.getElementById('coAddress').value.trim();
    const date = document.getElementById('coDate').value;
    const method = document.getElementById('coMethod').value;
    const note = document.getElementById('coNote').value.trim();
    const phone = normalizePhone(phoneRaw);

    const errors = [];
    if (name.length < 2) errors.push(['coName', 'Nama wajib diisi.']);
    if (!phoneRaw) errors.push(['coPhone', 'Nomor WhatsApp wajib diisi.']);
    else if (!/^62\d{8,13}$/.test(phone)) errors.push(['coPhone', 'Nomor tidak valid. Contoh: 081234567890']);
    if (method !== 'pickup' && address.length < 10) errors.push(['coAddress', 'Alamat lengkap wajib diisi (minimal 10 karakter).']);
    if (!date) errors.push(['coDate', 'Tanggal pengiriman wajib diisi.']);
    else if (date < todayISO()) errors.push(['coDate', 'Tanggal tidak boleh sebelum hari ini.']);

    if (errors.length) {
        errors.forEach(([id, msg]) => setFieldError(id, msg));
        const first = document.getElementById(errors[0][0]);
        if (first) first.focus();
        return false;
    }

    checkoutData = { name, phone, address, date, method, note };
    renderCheckoutSummary();
    showCheckoutStep('Summary');
    return false;
}

function methodLabel(method) {
    return method === 'pickup' ? 'Ambil di toko' : 'Diantar ke alamat';
}

function renderCheckoutSummary() {
    const d = checkoutData;
    const itemsHtml = checkoutItems().map(item => {
        const lines = customLines(item.custom);
        const detail = lines.length ? `<ul class="cart-item-detail">${lines.map(l => `<li>${escapeHtml(l)}</li>`).join('')}</ul>` : '';
        return `
            <div class="sum-row">
                <div class="sum-main">
                    <strong>${escapeHtml(item.name)}</strong>
                    <small>${item.qty} × Rp ${formatPrice(item.price)}</small>
                    ${detail}
                </div>
                <span class="sum-price">Rp ${formatPrice(item.price * item.qty)}</span>
            </div>`;
    }).join('');

    document.getElementById('checkoutSummaryBody').innerHTML = `
        <div class="sum-block">
            <h4>🛍️ Pesanan (${checkoutCount()} barang)</h4>
            ${itemsHtml}
            <div class="sum-total"><span>Total</span><strong>Rp ${formatPrice(checkoutTotal())}</strong></div>
        </div>
        <div class="sum-block">
            <h4>👤 Pelanggan</h4>
            <p>${escapeHtml(d.name)}<br>+${escapeHtml(d.phone)}</p>
        </div>
        <div class="sum-block">
            <h4>🚚 Pengiriman</h4>
            <p>${methodLabel(d.method)}<br>${escapeHtml(formatDateID(d.date))}${d.address ? '<br>' + escapeHtml(d.address) : ''}</p>
            ${d.note ? `<p class="sum-note">Catatan: ${escapeHtml(d.note)}</p>` : ''}
        </div>`;
}

function buildCartMessage() {
    const d = checkoutData;
    let m = '🌸 *PESANAN BARU - Künstlerhaus*\n\n';
    m += '*Data Pelanggan*\n';
    m += `Nama: ${d.name}\nWhatsApp: +${d.phone}\n\n`;
    m += '*Pengiriman*\n';
    m += `Metode: ${methodLabel(d.method)}\nTanggal: ${formatDateID(d.date)}\n`;
    if (d.address) m += `Alamat: ${d.address}\n`;
    m += '\n*Pesanan*\n';
    checkoutItems().forEach((item, i) => {
        m += `${i + 1}. ${item.name} × ${item.qty} @ Rp ${formatPrice(item.price)} = Rp ${formatPrice(item.price * item.qty)}\n`;
        customLines(item.custom).forEach(line => { m += `   - ${line}\n`; });
    });
    m += `\n💰 *Total: Rp ${formatPrice(checkoutTotal())}*`;
    if (d.note) m += `\n\n*Catatan tambahan:* ${d.note}`;
    m += '\n\nMohon konfirmasi ketersediaan, ongkir, dan cara pembayaran. Terima kasih! 🙏';
    return m;
}

function continueToWhatsApp() {
    if (!checkoutData || checkoutItems().length === 0) return;
    checkoutWaUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(buildCartMessage())}`;
    window.open(checkoutWaUrl, '_blank', 'noopener');
    const link = document.getElementById('reopenWaLink');
    if (link) link.href = checkoutWaUrl;
    showCheckoutStep('Done');
}

function backToCheckoutForm() {
    showCheckoutStep('Form');
}

function confirmOrderSent() {
    // hanya produk yang dipesan yang dihapus; produk lain yang tidak dicentang tetap di keranjang
    const ordered = checkoutIds;
    cart = cart.filter(it => !ordered.includes(String(it.id)));
    checkoutIds = [];
    checkoutData = null;
    updateCartUI();
    closeCheckout();
    const form = document.getElementById('checkoutForm');
    if (form) form.reset();
    showToast('✅', 'Terima kasih! Produk yang dipesan sudah dihapus dari keranjang.');
}

function backToCartFromCheckout() {
    closeCheckout();
    openCart();
}

// ===== DETAIL PRODUK =====
let detailProductId = null;
let detailQty = 1;

function openProductDetail(productId) {
    const p = products.find(x => x.id === productId);
    if (!p) return;
    detailProductId = p.id;
    detailQty = 1;

    const img = document.getElementById('detailImg');
    img.src = p.img;
    img.alt = p.name;
    img.onerror = function () { this.onerror = null; this.src = fallbackImg(this.alt); };
    document.getElementById('detailName').textContent = p.name;
    document.getElementById('detailPrice').textContent = `Rp ${formatPrice(p.price)}`;
    document.getElementById('detailDesc').textContent = p.desc;
    const cats = [];
    if (p.category.includes('gift')) cats.push('Gift');
    if (p.category.includes('segar')) cats.push('Bunga Segar');
    if (p.category.includes('artifisial')) cats.push('Bunga Artifisial');
    if (p.category.includes('mawar')) cats.push('Mawar');
    if (p.category.includes('mix')) cats.push('Mix Bouquet');
    document.getElementById('detailCategory').textContent = cats.join(' • ');
    const avail = p.available !== false;
    const availEl = document.getElementById('detailAvail');
    availEl.textContent = avail ? '✔ Tersedia' : '✖ Stok habis';
    availEl.className = 'detail-avail ' + (avail ? 'ok' : 'out');
    const addBtn = document.getElementById('detailAddBtn');
    addBtn.disabled = !avail;
    renderDetailQty();

    document.getElementById('productModal').classList.add('active');
    lockScroll(true);
}

function renderDetailQty() {
    document.getElementById('detailQty').textContent = detailQty;
    document.getElementById('detailQtyMinus').disabled = detailQty <= 1;
    document.getElementById('detailQtyPlus').disabled = detailQty >= CART_MAX_QTY;
    const p = products.find(x => x.id === detailProductId);
    if (p) document.getElementById('detailSubtotal').textContent = `Rp ${formatPrice(p.price * detailQty)}`;
}

function changeDetailQty(delta) {
    detailQty = Math.max(1, Math.min(CART_MAX_QTY, detailQty + delta));
    renderDetailQty();
}

function addDetailToCart() {
    if (detailProductId == null) return;
    addToCart(detailProductId, detailQty);
    closeProductDetail();
}

function closeProductDetail() {
    document.getElementById('productModal').classList.remove('active');
    if (!document.getElementById('checkoutModal').classList.contains('active')) lockScroll(false);
}

document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    if (document.getElementById('productModal').classList.contains('active')) closeProductDetail();
    else if (document.getElementById('checkoutModal').classList.contains('active')) closeCheckout();
    else closeCart();
});

// ===== FILTER KATEGORI, ACARA GIFT & PENCARIAN =====
function syncCategoryTabs() {
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.cat === currentFilter));
}

function renderOccasionTabs() {
    const box = document.getElementById('occasionTabs');
    if (!box) return;
    if (currentFilter !== 'gift') {
        box.hidden = true;
        box.innerHTML = '';
        return;
    }
    box.hidden = false;
    const chips = [{ id: 'all', label: 'Semua Acara' }, ...GIFT_OCCASIONS];
    box.innerHTML = chips.map(o => `
        <button type="button" class="occasion-chip ${currentOccasion === o.id ? 'active' : ''}"
                onclick="filterOccasion('${o.id}')">${o.label}</button>`).join('');
}

function filterCategory(cat) {
    currentFilter = cat;
    currentOccasion = 'all';
    syncCategoryTabs();
    renderProducts();
}

function filterOccasion(occasion) {
    currentOccasion = occasion;
    renderProducts();
}

function onSearchInput(value) {
    searchQuery = String(value || '').trim().toLowerCase();
    const clearBtn = document.getElementById('searchClear');
    if (clearBtn) clearBtn.hidden = searchQuery === '';
    renderProducts();
}

function clearSearch() {
    const input = document.getElementById('productSearch');
    if (input) input.value = '';
    onSearchInput('');
    if (input) input.focus();
}

function resetCatalogFilters() {
    currentFilter = 'all';
    currentOccasion = 'all';
    const input = document.getElementById('productSearch');
    if (input) input.value = '';
    onSearchInput('');
    syncCategoryTabs();
    renderProducts();
}

function scrollToCatalog() {
    const catalog = document.getElementById('catalog');
    if (catalog) catalog.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== TOAST =====
function showToast(icon, msg) {
    const toast = document.getElementById('toast');
    const iconEl = document.querySelector('.toast-icon');
    const msgEl = document.getElementById('toastMsg');

    if (!toast) return;

    if (iconEl) iconEl.textContent = icon;
    if (msgEl) msgEl.textContent = msg;

    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 3000);
}

// ===== FORMAT PRICE =====
function formatPrice(num) {
    if (!num) return '0';
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

// ===== FLOATING FLOWERS =====
function createFloatingFlowers() {
    const container = document.getElementById('floatingFlowers');
    if (!container) return;

    const emojis = ['🌸', '🌹', '🌷', '🌺', '🌻', '💐', '🌼', '🪻'];
    for (let i = 0; i < 15; i++) {
        const span = document.createElement('span');
        span.className = 'flower-emoji';
        span.textContent = emojis[Math.floor(Math.random() * emojis.length)];
        span.style.left = Math.random() * 100 + '%';
        span.style.animationDelay = Math.random() * 15 + 's';
        span.style.animationDuration = (10 + Math.random() * 10) + 's';
        span.style.fontSize = (1.2 + Math.random() * 1.5) + 'rem';
        container.appendChild(span);
    }
}

// ===== SCROLL ANIMATIONS =====
function initScrollAnimations() {
    if (!('IntersectionObserver' in window)) {
        document.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
        return;
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));
}

// ===== NAVBAR SCROLL =====
function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ===== SMOOTH SCROLL =====
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });

                const links = document.querySelector('.nav-links');
                if (links && window.innerWidth <= 768) {
                    links.classList.remove('mobile-open');
                }
            }
        });
    });
}

// ===== MOBILE MENU =====
function toggleMobileMenu(force) {
    const links = document.getElementById('navLinks');
    const btn = document.getElementById('hamburgerBtn');
    if (!links) return;
    const open = typeof force === 'boolean' ? force : !links.classList.contains('mobile-open');
    links.classList.toggle('mobile-open', open);
    if (btn) {
        btn.classList.toggle('open', open);
        btn.setAttribute('aria-expanded', String(open));
    }
}

// ===== POLISH: NAVIGASI, KERANJANG TERSIMPAN, BAR RINGKASAN MOBILE =====
document.addEventListener('DOMContentLoaded', () => {
    try {
        // menu mobile: tutup saat klik link / klik di luar / layar melebar
        document.querySelectorAll('#navLinks a').forEach(a => a.addEventListener('click', () => toggleMobileMenu(false)));
        document.addEventListener('click', e => {
            if (!e.target.closest('#navLinks') && !e.target.closest('#hamburgerBtn')) toggleMobileMenu(false);
        });
        window.addEventListener('resize', () => { if (window.innerWidth > 768) toggleMobileMenu(false); });

        // tombol kembali ke atas + menu aktif sesuai posisi scroll
        const topBtn = document.getElementById('backToTop');
        const sections = ['home', 'features', 'catalog', 'gift', 'builder', 'location']
            .map(id => document.getElementById(id)).filter(Boolean);
        const navAnchors = document.querySelectorAll('#navLinks a');
        const onScroll = () => {
            if (topBtn) topBtn.classList.toggle('show', window.scrollY > 500);
            let current = sections[0];
            sections.forEach(s => { if (s.getBoundingClientRect().top <= 140) current = s; });
            navAnchors.forEach(a => a.classList.toggle('active', current && a.getAttribute('href') === '#' + current.id));
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // keranjang dimuat dari localStorage (penyimpanan ada di updateCartUI)
        loadCart();
        updateCartUI();

        // bar total buket di layar kecil
        const bar = document.getElementById('builderBar');
        const barTotal = document.getElementById('builderBarTotal');
        const builderSection = document.getElementById('builder');
        const summaryBox = document.querySelector('.builder-summary');
        let inBuilder = false, summaryVisible = false;
        const syncBar = () => {
            const t = document.getElementById('totalPrice');
            const text = t ? t.textContent : 'Rp 0';
            if (barTotal) barTotal.textContent = text;
            const amount = parseInt(text.replace(/\D/g, ''), 10) || 0;
            if (bar) bar.classList.toggle('show', amount > 0 && inBuilder && !summaryVisible);
        };
        const baseUpdateSummary = updateSummary;
        updateSummary = function () { baseUpdateSummary(); syncBar(); };
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(es => { inBuilder = es[0].isIntersecting; syncBar(); }).observe(builderSection);
            if (summaryBox) new IntersectionObserver(es => { summaryVisible = es[0].isIntersecting; syncBar(); }).observe(summaryBox);
        }
    } catch (err) {
        console.error('Polish init error:', err);
    }
});


// ===== GIFT / KATEGORI: FILTER KATALOG LALU SCROLL =====
function showGifts(occasion) {
    currentFilter = 'gift';
    currentOccasion = GIFT_OCCASIONS.some(o => o.id === occasion) ? occasion : 'all';
    const input = document.getElementById('productSearch');
    if (input) input.value = '';
    onSearchInput('');
    syncCategoryTabs();
    renderProducts();
    scrollToCatalog();
}

function showCategory(cat) {
    const input = document.getElementById('productSearch');
    if (input) input.value = '';
    onSearchInput('');
    filterCategory(cat);
    scrollToCatalog();
}


// =====================================================
// RANGKAI SENDIRI: SIMPAN, UNDUH GAMBAR, PESAN VIA WHATSAPP
// =====================================================
const DESIGN_KEY = 'kunstlerhaus_designs';

function currentDesign() {
    const noteEl = document.getElementById('builderNote');
    return {
        flowers: { ...builderSelections },
        ribbon: selectedRibbon,
        paper: selectedPaper,
        paperColor: selectedPaperColor,
        note: noteEl ? noteEl.value.trim() : ''
    };
}

function resolveDesign(d) {
    const flowers = Object.entries(d.flowers || {}).map(([id, count]) => {
        const f = builderFlowers.find(x => x.id === id);
        return f ? { ref: f, count, subtotal: f.price * count } : null;
    }).filter(Boolean);
    const ribbon = ribbonOptions.find(r => r.id === d.ribbon) || null;
    const paper = paperOptions.find(p => p.id === d.paper) || null;
    const color = paper ? (paper.colors.find(c => c.id === d.paperColor) || null) : null;
    const total = flowers.reduce((s, f) => s + f.subtotal, 0)
        + (ribbon ? ribbon.price : 0) + (paper ? paper.price : 0);
    return { flowers, ribbon, paper, color, total, note: d.note || '' };
}

function validateDesign(r) {
    if (r.flowers.length === 0) { showToast('⚠️', 'Pilih minimal 1 bunga dulu ya!'); return false; }
    if (r.paper && !r.color) { showToast('⚠️', 'Pilih warna kertasnya dulu ya!'); return false; }
    return true;
}

// ----- PESAN VIA WHATSAPP -----
function buildDesignMessage(r) {
    let m = '🌸 *PESANAN RANGKAIAN CUSTOM - Künstlerhaus*\n\n*Bunga:*\n';
    r.flowers.forEach((f, i) => {
        m += `${i + 1}. ${f.ref.name} ×${f.count} = Rp ${formatPrice(f.subtotal)}\n`;
    });
    if (r.ribbon) m += `\n*Pita:* ${r.ribbon.name} (Rp ${formatPrice(r.ribbon.price)})`;
    if (r.paper) m += `\n*Kertas:* ${r.paper.name} - ${r.color ? r.color.name : '-'} (Rp ${formatPrice(r.paper.price)})`;
    if (r.note) m += `\n*Catatan/Ucapan:* ${r.note}`;
    m += `\n\n💰 *Total: Rp ${formatPrice(r.total)}*`;
    m += '\n\nMohon info ketersediaan dan ongkir. Terima kasih! 🙏';
    return m;
}

function openWhatsApp(message) {
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`, '_blank');
}

function orderBuilderViaWhatsApp() {
    const r = resolveDesign(currentDesign());
    if (!validateDesign(r)) return;
    openWhatsApp(buildDesignMessage(r));
    showToast('💬', 'Mengarahkan ke WhatsApp...');
}

// ----- SIMPAN RANGKAIAN (di browser) -----
function loadDesigns() {
    try {
        const d = JSON.parse(localStorage.getItem(DESIGN_KEY) || '[]');
        return Array.isArray(d) ? d : [];
    } catch (e) { return []; }
}

function storeDesigns(list) {
    try { localStorage.setItem(DESIGN_KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
}

function saveCurrentDesign() {
    const d = currentDesign();
    if (resolveDesign(d).flowers.length === 0) {
        showToast('⚠️', 'Pilih minimal 1 bunga dulu ya!');
        return;
    }
    const now = new Date();
    const label = now.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' })
        + ', ' + now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
    const list = loadDesigns();
    list.unshift({ ...d, id: 'd' + Date.now(), name: 'Rangkaian ' + label, savedAt: Date.now() });
    if (list.length > 12) list.length = 12;
    if (storeDesigns(list)) {
        showToast('💾', 'Rangkaian berhasil disimpan!');
        renderSavedDesigns();
    } else {
        showToast('⚠️', 'Gagal menyimpan di browser ini');
    }
}

function renderSavedDesigns() {
    const wrap = document.getElementById('savedDesignsWrap');
    const box = document.getElementById('savedDesigns');
    if (!box || !wrap) return;
    const list = loadDesigns();
    wrap.style.display = list.length ? 'block' : 'none';
    box.innerHTML = list.map(d => {
        const r = resolveDesign(d);
        const thumbs = r.flowers.slice(0, 4).map(f =>
            `<img loading="lazy" src="${f.ref.img}" alt="${f.ref.name}">`).join('');
        const summary = r.flowers.map(f => `${f.ref.name} ×${f.count}`).join(', ');
        const extras = [r.ribbon && 'Pita ' + r.ribbon.name,
            r.paper && (r.paper.name + (r.color ? ' ' + r.color.name : ''))].filter(Boolean).join(' • ');
        return `
        <div class="saved-card">
            <div class="saved-thumbs">${thumbs}</div>
            <div class="saved-info">
                <h4>${d.name}</h4>
                <p>${summary}</p>
                ${extras ? `<p class="saved-extra">${extras}</p>` : ''}
                <strong>Rp ${formatPrice(r.total)}</strong>
            </div>
            <div class="saved-actions">
                <button type="button" onclick="loadDesign('${d.id}')">Muat</button>
                <button type="button" class="wa" onclick="orderSavedDesign('${d.id}')">💬 Pesan</button>
                <button type="button" class="danger" onclick="deleteDesign('${d.id}')" aria-label="Hapus rangkaian">🗑️</button>
            </div>
        </div>`;
    }).join('');
}

function loadDesign(id) {
    const d = loadDesigns().find(x => x.id === id);
    if (!d) return;
    builderSelections = {};
    Object.entries(d.flowers || {}).forEach(([fid, c]) => {
        if (builderFlowers.some(f => f.id === fid) && c > 0) builderSelections[fid] = c;
    });
    selectedRibbon = ribbonOptions.some(r => r.id === d.ribbon) ? d.ribbon : null;
    const paper = paperOptions.find(p => p.id === d.paper);
    selectedPaper = paper ? paper.id : null;
    selectedPaperColor = paper && paper.colors.some(c => c.id === d.paperColor) ? d.paperColor : null;
    const noteEl = document.getElementById('builderNote');
    if (noteEl) noteEl.value = d.note || '';
    renderBuilderFlowers(); renderRibbons(); renderPapers(); updateSummary();
    const b = document.getElementById('builder');
    if (b) b.scrollIntoView({ behavior: 'smooth', block: 'start' });
    showToast('📂', 'Rangkaian dimuat, silakan diedit');
}

function orderSavedDesign(id) {
    const d = loadDesigns().find(x => x.id === id);
    if (!d) return;
    const r = resolveDesign(d);
    if (!validateDesign(r)) return;
    openWhatsApp(buildDesignMessage(r));
    showToast('💬', 'Mengarahkan ke WhatsApp...');
}

function deleteDesign(id) {
    storeDesigns(loadDesigns().filter(x => x.id !== id));
    renderSavedDesigns();
    showToast('🗑️', 'Rangkaian dihapus');
}

// ----- UNDUH GAMBAR RANGKAIAN -----
function loadImg(src) {
    return new Promise(resolve => {
        const img = new Image();
        if (/^https?:/i.test(src)) img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = () => resolve(null);
        img.src = src;
    });
}

function roundRectPath(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
}

function wrapLines(ctx, text, maxW) {
    const words = text.split(/\s+/);
    const lines = [];
    let line = '';
    words.forEach(w => {
        const test = line ? line + ' ' + w : w;
        if (ctx.measureText(test).width > maxW && line) { lines.push(line); line = w; } else { line = test; }
    });
    if (line) lines.push(line);
    return lines;
}

async function drawDesignCard(r, useImages) {
    const W = 1080, P = 64, CW = W - P * 2, ROW = 112;
    const serif = "'Cormorant Garamond', Georgia, serif";
    const sans = "'Nunito', Arial, sans-serif";
    try { if (document.fonts && document.fonts.ready) await document.fonts.ready; } catch (e) { /* abaikan */ }

    const sections = [{ label: 'BUNGA', items: r.flowers.map(f => ({
        title: f.ref.name, sub: `Rp ${formatPrice(f.ref.price)} × ${f.count}`, price: f.subtotal, img: f.ref.img, emoji: '🌸' })) }];
    if (r.ribbon) sections.push({ label: 'PITA', items: [{ title: 'Pita ' + r.ribbon.name, sub: 'Satin 2,5 cm', price: r.ribbon.price, img: r.ribbon.img, emoji: '🎗️' }] });
    if (r.paper) sections.push({ label: 'KERTAS', items: [{ title: r.paper.name, sub: 'Warna: ' + (r.color ? r.color.name : '-'), price: r.paper.price, img: r.paper.img, emoji: '📜', swatch: r.color ? r.color.hex : null }] });

    const images = {};
    if (useImages) {
        const srcs = new Set(['image/kunstlerhaus-ilustrasi.png']);
        sections.forEach(s => s.items.forEach(i => srcs.add(i.img)));
        await Promise.all([...srcs].map(async s => { images[s] = await loadImg(s); }));
    }

    const probe = document.createElement('canvas').getContext('2d');
    probe.font = `italic 34px ${serif}`;
    const noteLines = r.note ? wrapLines(probe, r.note, CW - 80) : [];

    let H = 250;
    sections.forEach(s => { H += 64 + s.items.length * ROW + 10; });
    if (noteLines.length) H += 90 + noteLines.length * 44;
    H += 150 + 150;

    const canvas = document.createElement('canvas');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#fbf1e9'; ctx.fillRect(0, 0, W, H);
    const hg = ctx.createLinearGradient(0, 0, W, 230);
    hg.addColorStop(0, '#f6d6c0'); hg.addColorStop(1, '#eebfa1');
    ctx.fillStyle = hg; ctx.fillRect(0, 0, W, 230);

    ctx.textBaseline = 'alphabetic'; ctx.textAlign = 'left';
    ctx.fillStyle = '#2b3528'; ctx.font = `700 88px ${serif}`;
    ctx.fillText('Künstlerhaus', P, 118);
    ctx.fillStyle = '#8a6a4a'; ctx.font = `500 22px ${sans}`;
    try { ctx.letterSpacing = '6px'; } catch (e) { /* abaikan */ }
    ctx.fillText('FLORIST & GIFT', P + 4, 160);
    try { ctx.letterSpacing = '0px'; } catch (e) { /* abaikan */ }
    ctx.fillStyle = '#3d4a38'; ctx.font = `italic 600 38px ${serif}`;
    ctx.fillText('Rangkaian Custom Pilihanmu', P, 205);
    const ill = images['image/kunstlerhaus-ilustrasi.png'];
    if (ill) ctx.drawImage(ill, W - P - 215, 14, 215, 216);

    let y = 270;
    const drawThumb = (item, x, ty) => {
        ctx.save();
        roundRectPath(ctx, x, ty, 80, 80, 16); ctx.clip();
        ctx.fillStyle = '#ffffff'; ctx.fillRect(x, ty, 80, 80);
        const img = images[item.img];
        if (img) {
            const s = Math.min(80 / img.width, 80 / img.height);
            ctx.drawImage(img, x + (80 - img.width * s) / 2, ty + (80 - img.height * s) / 2, img.width * s, img.height * s);
        } else {
            ctx.fillStyle = item.swatch || '#f1d2bd'; ctx.fillRect(x, ty, 80, 80);
            ctx.font = `40px ${sans}`; ctx.textAlign = 'center'; ctx.fillStyle = '#3d4a38';
            ctx.fillText(item.emoji, x + 40, ty + 54); ctx.textAlign = 'left';
        }
        ctx.restore();
    };

    sections.forEach(s => {
        ctx.fillStyle = '#b08a64'; ctx.font = `500 22px ${sans}`;
        try { ctx.letterSpacing = '5px'; } catch (e) { /* abaikan */ }
        ctx.fillText(s.label, P + 6, y + 30);
        try { ctx.letterSpacing = '0px'; } catch (e) { /* abaikan */ }
        y += 52;
        s.items.forEach(item => {
            ctx.save();
            ctx.shadowColor = 'rgba(61,74,56,0.12)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
            ctx.fillStyle = '#ffffff'; roundRectPath(ctx, P, y, CW, 96, 22); ctx.fill();
            ctx.restore();
            drawThumb(item, P + 12, y + 8);
            ctx.fillStyle = '#2b3528'; ctx.font = `500 31px ${sans}`;
            ctx.fillText(item.title, P + 112, y + 44);
            ctx.fillStyle = '#7a7a72'; ctx.font = `300 23px ${sans}`;
            let subX = P + 112;
            if (item.swatch) {
                ctx.fillStyle = item.swatch; ctx.beginPath(); ctx.arc(subX + 11, y + 70, 11, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#d8d0c6'; ctx.lineWidth = 2; ctx.stroke();
                subX += 30; ctx.fillStyle = '#7a7a72';
            }
            ctx.fillText(item.sub, subX, y + 76);
            ctx.textAlign = 'right'; ctx.fillStyle = '#3d4a38'; ctx.font = `600 30px ${sans}`;
            ctx.fillText('Rp ' + formatPrice(item.price), P + CW - 28, y + 58);
            ctx.textAlign = 'left';
            y += ROW;
        });
        y += 10;
    });

    if (noteLines.length) {
        const bh = 50 + noteLines.length * 44;
        ctx.fillStyle = '#f7e3d5'; roundRectPath(ctx, P, y + 6, CW, bh, 22); ctx.fill();
        ctx.fillStyle = '#b08a64'; ctx.font = `500 20px ${sans}`;
        try { ctx.letterSpacing = '4px'; } catch (e) { /* abaikan */ }
        ctx.fillText('CATATAN / UCAPAN', P + 40, y + 42);
        try { ctx.letterSpacing = '0px'; } catch (e) { /* abaikan */ }
        ctx.fillStyle = '#2b3528'; ctx.font = `italic 34px ${serif}`;
        noteLines.forEach((ln, i) => ctx.fillText(ln, P + 40, y + 88 + i * 44));
        y += bh + 36;
    }

    ctx.fillStyle = '#3d4a38'; roundRectPath(ctx, P, y + 10, CW, 120, 26); ctx.fill();
    ctx.fillStyle = '#f1d2bd'; ctx.font = `500 26px ${sans}`;
    ctx.fillText('TOTAL', P + 40, y + 78);
    ctx.textAlign = 'right'; ctx.fillStyle = '#fbf1e9'; ctx.font = `700 60px ${serif}`;
    ctx.fillText('Rp ' + formatPrice(r.total), P + CW - 40, y + 86);
    ctx.textAlign = 'center'; ctx.fillStyle = '#6b6b62'; ctx.font = `300 24px ${sans}`;
    ctx.fillText('Kirim gambar ini ke WhatsApp kami untuk memesan', W / 2, y + 186);
    ctx.fillStyle = '#3d4a38'; ctx.font = `500 28px ${sans}`;
    ctx.fillText('+' + WA_NUMBER, W / 2, y + 226);
    return canvas;
}

async function downloadDesignImage() {
    const r = resolveDesign(currentDesign());
    if (r.flowers.length === 0) {
        showToast('⚠️', 'Pilih minimal 1 bunga dulu ya!');
        return;
    }
    showToast('🖼️', 'Membuat gambar...');
    const toBlob = canvas => new Promise((resolve, reject) => {
        try { canvas.toBlob(b => (b ? resolve(b) : reject(new Error('kosong'))), 'image/png'); }
        catch (err) { reject(err); }
    });
    let blob, withoutPhotos = false;
    try {
        blob = await toBlob(await drawDesignCard(r, true));
    } catch (err) {
        // dibuka langsung dari file (file://) membuat foto memblokir ekspor, jadi buat versi tanpa foto
        withoutPhotos = true;
        blob = await toBlob(await drawDesignCard(r, false));
    }
    const d = new Date();
    const pad = n => String(n).padStart(2, '0');
    const name = `Rangkaian-Kunstlerhaus-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}.png`;
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 4000);
    showToast('✅', withoutPhotos
        ? 'Gambar tersimpan (tanpa foto, buka lewat server lokal agar foto ikut)'
        : 'Gambar tersimpan! Kirim ke WhatsApp kami ya');
}

document.addEventListener('DOMContentLoaded', () => {
    try {
        renderSavedDesigns();
        const baseClear = clearBuilder;
        clearBuilder = function () {
            baseClear();
            const n = document.getElementById('builderNote');
            if (n) n.value = '';
        };
    } catch (err) {
        console.error('Init rangkaian tersimpan error:', err);
    }
});


// ===== INFO TOKO: LINK DARI SATU SUMBER DATA =====
function initStoreInfo() {
    document.querySelectorAll('[data-wa-link]').forEach(a => { a.href = `https://wa.me/${WA_NUMBER}`; });
    document.querySelectorAll('[data-tel-link]').forEach(a => { a.href = `tel:+${WA_NUMBER}`; });
    document.querySelectorAll('[data-store-phone]').forEach(el => { el.textContent = STORE_PHONE_DISPLAY; });
}

// =====================================================
// PRATINJAU BUKET VISUAL (bunga tersusun otomatis + kertas pembungkus berlapis)
// =====================================================
const RIBBON_HEX = {
    pita_silver: '#a5a4b5', pita_hitam: '#1b1a1f', pita_cokelat_tembaga: '#ba6736', pita_champagne: '#d2b59a',
    pita_peach: '#eda99c', pita_ivory: '#e2e0cb', pita_lilac_muda: '#cbb7e9', pita_abu_abu: '#888f9b',
    pita_hijau_stabilo: '#95e314', pita_hijau_muda: '#aad689', pita_hijau: '#1a9e47', pita_mint: '#a6dec6',
    pita_hijau_army: '#787f34', pita_tosca: '#2fb7ab', pita_oranye: '#f6801d', pita_kuning_emas: '#efb513',
    pita_pink: '#fbacba', pita_kuning: '#f8cc13', pita_biru_langit: '#94bce6', pita_biru_muda: '#97afec',
    pita_biru_royal: '#043ea5', pita_ungu_muda: '#c4a4f0', pita_lavender: '#b68fce', pita_ungu: '#712697',
    pita_magenta: '#b8257f', pita_fuchsia: '#c41a77', pita_pink_cerah: '#f749a0'
};
const BQ_MAX_VISIBLE = 36;   // batas tangkai yang digambar di pratinjau
let bqSeed = 1;

function bqHash(str) {
    let h = 2166136261;
    for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); }
    return (h >>> 0) / 4294967295;
}

// foto bunga tanpa latar putih (image/cut/...)
function bqCutSrc(f) { return f.img.replace('image/', 'image/cut/'); }

// campur dua warna hex (t = 0..1 menuju warna target)
function bqMix(hex, target, t) {
    const p = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
    const a = p(hex), b = p(target);
    return '#' + a.map((v, i) => Math.round(v + (b[i] - v) * t).toString(16).padStart(2, '0')).join('');
}

function shuffleBouquet() {
    bqSeed = Math.floor(Math.random() * 100000) + 1;
    renderBouquetPreview();
}

// ----- gaya kertas: isi, garis tepi, transparansi -----
function bqPaperStyle(paper, color) {
    const hex = color ? color.hex : '#e9dccb';
    const st = { hex, fill: hex, defs: '', stroke: 'rgba(0,0,0,0.16)', sw: 0.35, opacity: 1 };
    if (paper.id === 'kertas_gingham') {
        st.defs = `<pattern id="bqPat" width="9" height="9" patternUnits="userSpaceOnUse"><rect width="9" height="9" fill="#ffffff"/><rect width="4.5" height="4.5" fill="${hex}"/><rect x="4.5" y="4.5" width="4.5" height="4.5" fill="${hex}"/></pattern>`;
        st.fill = 'url(#bqPat)';
    } else if (paper.id === 'kertas_koran') {
        st.defs = `<pattern id="bqPat" width="10" height="3.4" patternUnits="userSpaceOnUse"><rect width="10" height="3.4" fill="${hex}"/><rect width="10" height="0.9" fill="rgba(60,45,30,0.3)"/></pattern>`;
        st.fill = 'url(#bqPat)';
    } else if (paper.id === 'kertas_border_emas') {
        st.stroke = '#c9a14a'; st.sw = 0.9;
    } else if (paper.id === 'kertas_tisu') {
        st.opacity = 0.9;
    } else if (paper.id === 'kertas_cellophane') {
        st.fill = 'rgba(255,255,255,0.3)'; st.stroke = hex; st.sw = 1.6; st.opacity = 0.9;
    }
    return st;
}

// lembaran kertas besar yang mengembang seperti kipas di belakang bunga
function bqBackSheets(st) {
    const specs = [[-62, 50, 18], [62, 50, 18], [-42, 66, 20], [42, 66, 20], [-20, 74, 21], [20, 74, 21], [0, 68, 19]];
    const tints = [['#ffffff', 0.22], ['#000000', 0.07], ['#ffffff', 0.3], ['#000000', 0.12], ['#ffffff', 0.12], ['#000000', 0.05], ['#ffffff', 0.2]];
    const cello = st.fill.indexOf('rgba') === 0;
    return specs.map(([a, L, w], k) => {
        const ang = a + (bqHash('sa' + k + bqSeed) - 0.5) * 7;
        const len = L + (bqHash('sl' + k + bqSeed) - 0.5) * 6;
        const skew = (k % 2 ? -1 : 1) * (5 + bqHash('sk' + k + bqSeed) * 4);
        const d = `M-7 0 L7 0 L${w} ${-len + skew} L${-w} ${-len - skew} Z`;
        const [tc, to] = tints[k];
        return `<g transform="translate(50 80) rotate(${ang.toFixed(1)})">
            <path d="${d}" fill="${st.fill}" stroke="${st.stroke}" stroke-width="${st.sw}" stroke-linejoin="round"/>
            ${cello ? '' : `<path d="${d}" fill="${tc}" fill-opacity="${to}"/>`}
            <path d="M0 -8 L0 ${-len + 6}" stroke="rgba(255,255,255,0.4)" stroke-width="0.45" fill="none"/>
        </g>`;
    }).join('');
}

// bungkus depan berbentuk kerucut meruncing + lapisan lipatan
const BQ_CONE = 'M2 54 C20 62 38 70 50 76 C62 70 80 62 98 54 C97 80 72 102 55 118 L45 118 C28 102 3 80 2 54 Z';

function bqBowSvg(rb, cx, cy, s) {
    const dk = bqMix(rb, '#000000', 0.22), lt = bqMix(rb, '#ffffff', 0.35);
    const loop = `<path d="M0 0 C-11 -13 -27 -10 -24 1 C-21 10 -8 7 0 0Z" fill="${rb}"/>
        <path d="M-3 -1 C-12 -10 -22 -8 -21 0" fill="none" stroke="${dk}" stroke-width="0.6" opacity="0.6"/>
        <path d="M-6 -4 C-14 -11 -23 -11 -24 -5" fill="none" stroke="${lt}" stroke-width="0.7" opacity="0.7"/>`;
    return `<g transform="translate(${cx} ${cy}) scale(${s})">
        <path d="M-2 2 C-7 12 -11 19 -15 25 L-9 27 C-5 20 -1 12 2 4Z" fill="${dk}"/>
        <path d="M2 2 C8 11 11 18 16 24 L10 27 C5 21 0 13 -2 4Z" fill="${dk}"/>
        ${loop}<g transform="scale(-1 1)">${loop}</g>
        <ellipse cx="0" cy="0" rx="4.3" ry="4.7" fill="${rb}"/>
        <path d="M-3 -2 C-1 -4 2 -4 3 -2" fill="none" stroke="${lt}" stroke-width="0.7"/>
    </g>`;
}

function bqFrontSvg(st, rbHex, hasPaper) {
    let body = '', defs = '';
    if (hasPaper) {
        const light = bqMix(st.hex, '#ffffff', 0.55), cello = st.fill.indexOf('rgba') === 0;
        defs = `${st.defs}
            <clipPath id="bqCone"><path d="${BQ_CONE}"/></clipPath>
            <linearGradient id="bqShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#000" stop-opacity="0.24"/><stop offset="0.2" stop-color="#000" stop-opacity="0"/></linearGradient>
            <linearGradient id="bqSide" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity="0.28"/><stop offset="0.5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity="0.18"/></linearGradient>`;
        body += `<g opacity="${st.opacity}">
            <path d="${BQ_CONE}" fill="${st.fill}" stroke="${st.stroke}" stroke-width="${st.sw}" stroke-linejoin="round"/>
            <path d="M50 76 C66 70 84 62 98 54 C97 72 84 92 64 110 C58 98 53 87 50 76Z" fill="${st.fill}" stroke="${st.stroke}" stroke-width="${st.sw}"/>
            ${cello ? '' : '<path d="M50 76 C66 70 84 62 98 54 C97 72 84 92 64 110 C58 98 53 87 50 76Z" fill="#ffffff" fill-opacity="0.22"/>'}
            <path d="${BQ_CONE}" fill="url(#bqShade)"/><path d="${BQ_CONE}" fill="url(#bqSide)"/>
            <path d="M50 79 C41 90 39 102 46 117" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="0.5"/>
            <path d="M50 79 C58 92 60 104 54 117" fill="none" stroke="rgba(0,0,0,0.12)" stroke-width="0.5"/>
            <path d="M30 70 C34 84 40 96 46 112" fill="none" stroke="rgba(255,255,255,0.25)" stroke-width="0.45"/>
            <path d="M2 54 C20 62 38 70 50 76 C62 70 80 62 98 54" fill="none" stroke="${light}" stroke-width="2.4" stroke-linecap="round" opacity="0.95"/>
            <path d="M3 56.2 C20 64 38 72 50 78 C62 72 80 64 97 56.2" fill="none" stroke="rgba(0,0,0,0.14)" stroke-width="0.6"/>
        </g>`;
    }
    if (rbHex) {
        const dk = bqMix(rbHex, '#000000', 0.2);
        if (hasPaper) {
            body += `<g clip-path="url(#bqCone)">
                <path d="M0 91 Q50 101 100 91" fill="none" stroke="${rbHex}" stroke-width="5.6"/>
                <path d="M0 93.8 Q50 103.8 100 93.8" fill="none" stroke="${dk}" stroke-width="0.7" opacity="0.5"/>
            </g>` + bqBowSvg(rbHex, 50, 94, 0.95);
        } else {
            body += `<rect x="45" y="83" width="10" height="4.6" rx="1" fill="${rbHex}"/>` + bqBowSvg(rbHex, 50, 85.2, 0.55);
        }
    }
    return `<svg class="bq-front" viewBox="0 0 100 120" aria-hidden="true"><defs>${defs}</defs>${body}</svg>`;
}

function bqLeavesSvg(total) {
    const count = Math.min(9, 4 + Math.ceil(total / 4));
    const grow = 0.62 + Math.min(total, 16) / 16 * 0.42;
    const greens = ['#3f6b3a', '#527f43', '#2f5530', '#628f4c', '#46723b'];
    let out = '';
    for (let k = 0; k < count; k++) {
        const a = -52 + (104 * k) / (count - 1) + (bqHash('lf' + k + bqSeed) - 0.5) * 8;
        const L = ((k % 2 ? 34 : 44) + bqHash('ll' + k + bqSeed) * 5) * grow;
        const w = (6.5 + bqHash('lw' + k + bqSeed) * 2.5) * grow;
        const col = greens[Math.floor(bqHash('lc' + k + bqSeed) * greens.length)];
        out += `<g transform="translate(50 74) rotate(${a.toFixed(1)})">
            <path d="M0 0 C ${w} ${-L * 0.25} ${w} ${-L * 0.72} 0 ${-L} C ${-w} ${-L * 0.72} ${-w} ${-L * 0.25} 0 0Z" fill="${col}"/>
            <path d="M0 -2 L0 ${-L * 0.9}" stroke="rgba(255,255,255,.28)" stroke-width=".6" fill="none"/></g>`;
    }
    return `<svg class="bq-leaves" viewBox="0 0 100 120" aria-hidden="true">${out}</svg>`;
}

function bqCompose(d) {

    // 1) daftar tangkai, urutan acak tapi stabil (berdasar seed)
    const stems = [];
    Object.entries(d.flowers || {}).forEach(([id, count]) => {
        const f = builderFlowers.find(x => x.id === id);
        if (!f) return;
        for (let i = 0; i < count; i++) stems.push({ f, key: bqHash(id + '#' + i + '#' + bqSeed), i });
    });
    const total = stems.length;
    stems.sort((a, b) => a.key - b.key);
    const shown = stems.slice(0, BQ_MAX_VISIBLE);
    const n = shown.length;

    // 2) susun seperti kubah: baris luar tangkainya panjang, baris tengah lebih pendek dan di depan
    const rowCount = n <= 1 ? 1 : Math.min(3, Math.ceil(n / 7));
    let sizes;
    if (rowCount === 1) sizes = [n];
    else if (rowCount === 2) { const a = Math.ceil(n * 0.58); sizes = [a, n - a]; }
    else { const a = Math.ceil(n * 0.42), b = Math.ceil(n * 0.33); sizes = [a, b, n - a - b]; }
    const maxAngle = [37, 26, 14];
    const rowDrop = [0, 13, 26];

    let flowersHtml = '';
    let idx = 0;
    sizes.forEach((m, r) => {
        const span = Math.min(maxAngle[r], 9 + m * 6.5);
        for (let k = 0; k < m; k++) {
            const s = shown[idx++];
            const base = m === 1 ? 0 : -span + (2 * span * k) / (m - 1);
            const jitter = (bqHash(s.f.id + 'j' + s.i + bqSeed) - 0.5) * 6;
            const sc = 0.98 + bqHash(s.f.id + 's' + s.i + bqSeed) * 0.14;
            const dy = rowDrop[r] + (k % 2 ? 7 : 0) + bqHash(s.f.id + 'd' + s.i + bqSeed) * 4;
            flowersHtml += `<img class="bq-flower" src="${bqCutSrc(s.f)}" alt="" draggable="false"
                style="--a:${(base + jitter).toFixed(1)}deg; --s:${sc.toFixed(3)}; --dy:${dy.toFixed(1)}%; z-index:${r + 1}"
                onerror="this.onerror=null; this.src='${s.f.img}'; this.style.mixBlendMode='multiply';">`;
        }
    });

    // 3) kertas (kipas belakang + kerucut depan), pita, tangkai
    const paper = paperOptions.find(p => p.id === d.paper);
    const color = paper ? paper.colors.find(c => c.id === d.paperColor) : null;
    const ribbon = ribbonOptions.find(r => r.id === d.ribbon);
    const rbHex = ribbon ? (RIBBON_HEX[ribbon.id] || '#c9825f') : null;

    let backHtml = '', frontHtml = '';
    if (paper) {
        const st = bqPaperStyle(paper, color);
        backHtml = `<svg class="bq-back" viewBox="0 0 100 120" aria-hidden="true"><defs>${st.defs}</defs><g opacity="${st.opacity}">${bqBackSheets(st)}</g></svg>`;
        frontHtml = bqFrontSvg(st, rbHex, true);
    } else {
        if (total > 0) frontHtml += '<div class="bq-stems"></div>';
        if (rbHex && total > 0) frontHtml += bqFrontSvg(null, rbHex, false);
    }

    const leavesHtml = total > 0 ? bqLeavesSvg(total) : '';
    const hint = (total === 0 && !paper && !ribbon)
        ? '<div class="bq-hint"><span>🌸</span>Pilih bunga di langkah 1,<br>buketmu muncul di sini</div>' : '';

    return { total, html: `${backHtml}${leavesHtml}<div class="bq-flowers">${flowersHtml}</div>${frontHtml}${hint}` };
}

function renderBouquetPreview() {
    const stage = document.getElementById('bqStage');
    if (!stage) return;
    const caption = document.getElementById('bqCaption');
    const r = bqCompose({ flowers: builderSelections, ribbon: selectedRibbon, paper: selectedPaper, paperColor: selectedPaperColor });
    stage.innerHTML = r.html;
    if (caption) {
        caption.textContent = r.total === 0 ? 'Belum ada bunga'
            : r.total > BQ_MAX_VISIBLE ? `${r.total} tangkai (pratinjau menampilkan ${BQ_MAX_VISIBLE})`
            : `${r.total} tangkai bunga`;
    }
}

// miniatur buket sesuai rangkaian yang dipesan (dipakai di keranjang)
function bqThumbHtml(design, uid) {
    const saved = bqSeed;
    bqSeed = design.seed || 1;               // susunan sama persis dengan saat dipesan
    let html = '';
    try { html = bqCompose(design).html; } finally { bqSeed = saved; }
    // id SVG dibuat unik per miniatur supaya pola/warna kertas tidak tertukar
    html = html.replace(/bq(Pat|Cone|Shade|Side)/g, 'bq$1' + uid);
    return `<div class="bq-stage bq-mini" aria-hidden="true">${html}</div>`;
}
