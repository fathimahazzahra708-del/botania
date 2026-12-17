// ==========================================
// BOTANIA MENU MODULE
// ==========================================

import { store } from './store.js';
import { CATEGORIES, formatIDR, formatUSD } from './data.js';

let activeCategory = 'all';
let searchQuery = '';

export function initMenuModule() {
  renderCategoryTabs();
  renderMenuItems();
  setupMenuEventListeners();

  // Subscribe to store updates (currency, menu changes)
  store.subscribe((event) => {
    if (event === 'currency_changed' || event === 'menu_updated') {
      renderMenuItems();
    }
  });
}

// Render category filter tabs
export function renderCategoryTabs() {
  const container = document.getElementById('menu-category-tabs');
  if (!container) return;

  container.innerHTML = CATEGORIES.map(cat => {
    const isActive = cat.id === activeCategory;
    return `
      <button 
        type="button"
        class="category-tab-btn px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 whitespace-nowrap flex items-center gap-2 ${
          isActive 
            ? 'bg-botania text-white shadow-md shadow-emerald-950/20' 
            : 'bg-white text-stone-700 hover:bg-stone-100 border border-stone-200'
        }"
        data-category="${cat.id}"
      >
        <span>${cat.name}</span>
      </button>
    `;
  }).join('');

  // Add click events to tabs
  container.querySelectorAll('.category-tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCategory = btn.dataset.category;
      renderCategoryTabs();
      renderMenuItems();
    });
  });
}

// Render menu items grid
export function renderMenuItems() {
  const container = document.getElementById('menu-items-grid');
  if (!container) return;

  let items = store.menu;

  // Filter category
  if (activeCategory !== 'all') {
    items = items.filter(item => item.category === activeCategory);
  }

  // Filter search
  if (searchQuery.trim()) {
    const q = searchQuery.toLowerCase().trim();
    items = items.filter(item => 
      item.name.toLowerCase().includes(q) ||
      (item.desc && item.desc.toLowerCase().includes(q)) ||
      (item.ingredients && item.ingredients.some(ing => ing.toLowerCase().includes(q)))
    );
  }

  if (items.length === 0) {
    container.innerHTML = `
      <div class="col-span-full py-16 text-center">
        <div class="w-16 h-16 mx-auto mb-4 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
          <i data-lucide="utensils-crossed" class="w-8 h-8"></i>
        </div>
        <h4 class="text-xl font-serif font-bold text-stone-800">Menu Tidak Ditemukan</h4>
        <p class="text-stone-500 text-sm mt-1">Coba kata kunci lain atau pilih kategori yang berbeda.</p>
        <button id="reset-search-btn" class="mt-4 px-4 py-2 bg-stone-200 text-stone-700 text-xs font-semibold rounded-full hover:bg-stone-300">
          Reset Filter & Pencarian
        </button>
      </div>
    `;
    const resetBtn = document.getElementById('reset-search-btn');
    if (resetBtn) {
      resetBtn.addEventListener('click', () => {
        activeCategory = 'all';
        searchQuery = '';
        const searchInput = document.getElementById('menu-search-input');
        if (searchInput) searchInput.value = '';
        renderCategoryTabs();
        renderMenuItems();
      });
    }
    if (window.lucide) window.lucide.createIcons();
    return;
  }

  container.innerHTML = items.map(item => {
    const priceDisplay = store.formatPrice(item.idrPrice, item.usdPrice);
    const isAvailable = item.isAvailable !== false;

    return `
      <div class="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col card-hover group">
        <!-- Image container with badge -->
        <div class="relative h-48 w-full overflow-hidden bg-stone-100 cursor-pointer" onclick="window.botaniaOpenDetail('${item.id}')">
          <img 
            src="${item.image}" 
            alt="${item.name}" 
            class="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${!isAvailable ? 'grayscale opacity-60' : ''}"
            loading="lazy"
            onerror="this.src='https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop'"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
            <span class="text-white text-xs font-medium flex items-center gap-1.5">
              <i data-lucide="eye" class="w-3.5 h-3.5"></i> Klik untuk detail bahan
            </span>
          </div>
          ${item.badge ? `
            <span class="absolute top-3 left-3 badge-gold shadow-sm">
              ${item.badge}
            </span>
          ` : ''}
          ${!isAvailable ? `
            <span class="absolute top-3 right-3 bg-red-600 text-white text-xs px-2.5 py-1 rounded-full font-bold shadow">
              Habis Terjual
            </span>
          ` : ''}
        </div>

        <!-- Content -->
        <div class="p-5 flex-1 flex flex-col justify-between">
          <div>
            <div class="flex items-start justify-between gap-2">
              <h3 
                class="font-serif font-bold text-lg text-stone-900 group-hover:text-botania transition-colors cursor-pointer" 
                onclick="window.botaniaOpenDetail('${item.id}')"
              >
                ${item.name}
              </h3>
            </div>
            <p class="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
              ${item.desc || 'Racikan istimewa Botania dengan bahan berkualitas tinggi.'}
            </p>
          </div>

          <!-- Bottom: Price & Add to Cart -->
          <div class="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
            <div>
              <div class="text-xs text-stone-400 uppercase tracking-wider font-semibold">Harga</div>
              <div class="font-bold text-emerald-900 text-sm md:text-base">
                ${priceDisplay}
              </div>
            </div>

            <button 
              type="button" 
              class="w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isAvailable 
                  ? 'bg-botania hover:bg-emerald-900 text-white shadow-md hover:scale-105 active:scale-95' 
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
              }"
              ${isAvailable ? `onclick="window.botaniaQuickAdd('${item.id}')"` : 'disabled'}
              title="${isAvailable ? 'Tambah ke Pesanan' : 'Menu Habis'}"
            >
              <i data-lucide="plus" class="w-5 h-5"></i>
            </button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  if (window.lucide) window.lucide.createIcons();
}

// Setup search & filter listeners
function setupMenuEventListeners() {
  const searchInput = document.getElementById('menu-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderMenuItems();
    });
  }

  // Global window functions for inline onclick handlers
  window.botaniaQuickAdd = (itemId) => {
    const item = store.menu.find(m => m.id === itemId);
    if (!item) return;

    store.addToCart(item, 1, "");
    if (window.showToast) {
      window.showToast(`${item.name} berhasil ditambahkan ke keranjang`, 'success');
    }
  };

  window.botaniaOpenDetail = (itemId) => {
    openItemDetailModal(itemId);
  };
}

// Open Item Detail Modal
export function openItemDetailModal(itemId) {
  const item = store.menu.find(m => m.id === itemId);
  if (!item) return;

  const modal = document.getElementById('item-detail-modal');
  const modalContent = document.getElementById('item-detail-content');
  if (!modal || !modalContent) return;

  const priceDisplay = store.formatPrice(item.idrPrice, item.usdPrice);
  const isAvailable = item.isAvailable !== false;

  modalContent.innerHTML = `
    <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
      <!-- Left: Image -->
      <div class="relative rounded-2xl overflow-hidden bg-stone-100 min-h-[260px] md:h-full">
        <img 
          src="${item.image}" 
          alt="${item.name}" 
          class="w-full h-full object-cover"
        />
        ${item.badge ? `
          <span class="absolute top-4 left-4 badge-gold shadow">
            ${item.badge}
          </span>
        ` : ''}
      </div>

      <!-- Right: Info -->
      <div class="flex flex-col justify-between">
        <div>
          <div class="flex items-center justify-between text-xs font-semibold text-stone-500 uppercase tracking-wider">
            <span>${item.category.toUpperCase().replace('-', ' ')}</span>
            <span>Est. ${item.prepTime || '5-10 mins'}</span>
          </div>
          
          <h2 class="font-serif text-2xl md:text-3xl font-bold text-stone-900 mt-2">
            ${item.name}
          </h2>

          <div class="text-xl font-bold text-emerald-900 mt-2">
            ${priceDisplay}
          </div>

          <p class="text-sm text-stone-600 mt-4 leading-relaxed">
            ${item.desc || 'Menu istimewa racikan Botania Coffee & Eatery.'}
          </p>

          ${item.ingredients && item.ingredients.length > 0 ? `
            <div class="mt-5">
              <h4 class="text-xs font-bold text-stone-700 uppercase tracking-wider mb-2">Komposisi & Bahan Premium:</h4>
              <div class="flex flex-wrap gap-1.5">
                ${item.ingredients.map(ing => `
                  <span class="text-xs bg-stone-100 text-stone-700 px-3 py-1 rounded-full border border-stone-200">
                    🌱 ${ing}
                  </span>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${item.calories ? `
            <div class="mt-4 text-xs text-stone-500 flex items-center gap-2">
              <i data-lucide="flame" class="w-4 h-4 text-amber-500"></i>
              <span>Estimasi Kalori: <strong>${item.calories}</strong></span>
            </div>
          ` : ''}

          <!-- Special Note Input -->
          <div class="mt-5">
            <label class="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5">
              Catatan Pesanan (opsional):
            </label>
            <input 
              type="text" 
              id="modal-item-notes" 
              placeholder="Contoh: Less sugar / less ice / kuah dipisah..." 
              class="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-800 focus:outline-none"
            />
          </div>
        </div>

        <!-- Action / Add to Cart -->
        <div class="mt-6 pt-5 border-t border-stone-200 flex items-center gap-4">
          <!-- Quantity Controls -->
          <div class="flex items-center border border-stone-300 rounded-xl bg-stone-50 p-1">
            <button 
              type="button" 
              id="modal-qty-minus" 
              class="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-stone-200 text-stone-700 transition"
            >
              <i data-lucide="minus" class="w-4 h-4"></i>
            </button>
            <span id="modal-qty-val" class="w-10 text-center font-bold text-sm text-stone-800">1</span>
            <button 
              type="button" 
              id="modal-qty-plus" 
              class="w-8 h-8 rounded-lg flex items-center justify-center hover:bg-stone-200 text-stone-700 transition"
            >
              <i data-lucide="plus" class="w-4 h-4"></i>
            </button>
          </div>

          <!-- Add Button -->
          <button 
            type="button" 
            id="modal-add-btn" 
            class="flex-1 btn-primary py-3 text-sm font-semibold"
            ${!isAvailable ? 'disabled' : ''}
          >
            <i data-lucide="shopping-bag" class="w-4 h-4"></i>
            ${isAvailable ? 'Tambahkan ke Keranjang' : 'Menu Habis'}
          </button>
        </div>
      </div>
    </div>
  `;

  // Attach modal interactions
  let modalQty = 1;
  const minusBtn = document.getElementById('modal-qty-minus');
  const plusBtn = document.getElementById('modal-qty-plus');
  const qtyVal = document.getElementById('modal-qty-val');
  const addBtn = document.getElementById('modal-add-btn');
  const notesInput = document.getElementById('modal-item-notes');

  if (minusBtn && plusBtn && qtyVal) {
    minusBtn.addEventListener('click', () => {
      if (modalQty > 1) {
        modalQty--;
        qtyVal.textContent = modalQty;
      }
    });
    plusBtn.addEventListener('click', () => {
      modalQty++;
      qtyVal.textContent = modalQty;
    });
  }

  if (addBtn && isAvailable) {
    addBtn.addEventListener('click', () => {
      const notes = notesInput ? notesInput.value.trim() : '';
      store.addToCart(item, modalQty, notes);
      closeItemDetailModal();
      if (window.showToast) {
        window.showToast(`${modalQty}x ${item.name} berhasil ditambahkan`, 'success');
      }
    });
  }

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

export function closeItemDetailModal() {
  const modal = document.getElementById('item-detail-modal');
  if (modal) modal.classList.add('hidden');
}
