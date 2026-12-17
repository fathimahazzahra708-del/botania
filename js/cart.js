// ==========================================
// BOTANIA CART & QRIS SHOPEEPAY MODULE
// ==========================================

import { store } from './store.js';
import { CONFIG, formatIDR, formatUSD } from './data.js';

let pendingCheckoutData = null;
let qrisCountdownTimer = null;

export function initCartModule() {
  updateCartBadge();
  setupCartDrawerEvents();

  store.subscribe((event) => {
    if (event === 'cart_updated') {
      updateCartBadge();
      renderCartDrawerItems();
    } else if (event === 'currency_changed') {
      renderCartDrawerItems();
    }
  });
}

// Update Cart Badge Counter in Navigation & Floating Button
export function updateCartBadge() {
  const count = store.getCartCount();
  const badges = document.querySelectorAll('.cart-count-badge');
  badges.forEach(b => {
    b.textContent = count;
    if (count > 0) {
      b.classList.remove('hidden');
    } else {
      b.classList.add('hidden');
    }
  });

  const floatingCart = document.getElementById('floating-cart-btn');
  if (floatingCart) {
    if (count > 0) {
      floatingCart.classList.remove('hidden');
    } else {
      floatingCart.classList.add('hidden');
    }
  }
}

// Open / Close Cart Drawer
export function openCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (!drawer || !overlay) return;

  renderCartDrawerItems();
  drawer.classList.remove('translate-x-full');
  overlay.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

export function closeCartDrawer() {
  const drawer = document.getElementById('cart-drawer');
  const overlay = document.getElementById('cart-drawer-overlay');
  if (!drawer || !overlay) return;

  drawer.classList.add('translate-x-full');
  overlay.classList.add('hidden');
  document.body.style.overflow = '';
}

// Setup event listeners for cart UI
function setupCartDrawerEvents() {
  const openButtons = document.querySelectorAll('.open-cart-btn');
  openButtons.forEach(btn => {
    btn.addEventListener('click', openCartDrawer);
  });

  const closeButton = document.getElementById('close-cart-btn');
  if (closeButton) {
    closeButton.addEventListener('click', closeCartDrawer);
  }

  const overlay = document.getElementById('cart-drawer-overlay');
  if (overlay) {
    overlay.addEventListener('click', closeCartDrawer);
  }

  // Setup Order Type Toggle (Dine-in vs Takeaway)
  const orderTypeRadios = document.querySelectorAll('input[name="cart-order-type"]');
  orderTypeRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
      const type = e.target.value;
      const dineInField = document.getElementById('cart-dinein-fields');
      const takeawayField = document.getElementById('cart-takeaway-fields');
      if (type === 'dine-in') {
        if (dineInField) dineInField.classList.remove('hidden');
        if (takeawayField) takeawayField.classList.add('hidden');
      } else {
        if (dineInField) dineInField.classList.add('hidden');
        if (takeawayField) takeawayField.classList.remove('hidden');
      }
    });
  });

  // Checkout button
  const checkoutBtn = document.getElementById('cart-checkout-btn');
  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', handleCartCheckout);
  }
}

// Render Cart Drawer Items
export function renderCartDrawerItems() {
  const container = document.getElementById('cart-drawer-items');
  const summaryContainer = document.getElementById('cart-summary-container');
  const emptyContainer = document.getElementById('cart-empty-state');
  if (!container) return;

  const cart = store.cart;

  if (cart.length === 0) {
    if (emptyContainer) emptyContainer.classList.remove('hidden');
    container.innerHTML = '';
    if (summaryContainer) summaryContainer.classList.add('hidden');
    return;
  }

  if (emptyContainer) emptyContainer.classList.add('hidden');
  if (summaryContainer) summaryContainer.classList.remove('hidden');

  container.innerHTML = cart.map((item, index) => {
    const itemTotalIDR = item.idrPrice * item.qty;
    const itemTotalUSD = item.usdPrice * item.qty;
    const priceDisplay = store.formatPrice(itemTotalIDR, itemTotalUSD);

    return `
      <div class="flex items-center gap-3.5 p-3.5 bg-stone-50 rounded-2xl border border-stone-200/80">
        <img 
          src="${item.image}" 
          alt="${item.name}" 
          class="w-16 h-16 rounded-xl object-cover border border-stone-200"
          onerror="this.src='https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?q=80&w=800&auto=format&fit=crop'"
        />

        <div class="flex-1 min-w-0">
          <h4 class="font-bold text-sm text-stone-900 truncate">${item.name}</h4>
          ${item.notes ? `
            <p class="text-xs text-amber-700 italic truncate mt-0.5">Note: "${item.notes}"</p>
          ` : ''}
          <div class="text-xs font-semibold text-emerald-900 mt-1">
            ${priceDisplay}
          </div>

          <!-- Qty controls -->
          <div class="flex items-center gap-2 mt-2">
            <button 
              type="button" 
              class="w-6 h-6 rounded-md bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center text-xs font-bold transition"
              onclick="window.botaniaCartQty(${index}, ${item.qty - 1})"
            >
              -
            </button>
            <span class="text-xs font-bold text-stone-800 px-1.5">${item.qty}</span>
            <button 
              type="button" 
              class="w-6 h-6 rounded-md bg-stone-200 hover:bg-stone-300 text-stone-800 flex items-center justify-center text-xs font-bold transition"
              onclick="window.botaniaCartQty(${index}, ${item.qty + 1})"
            >
              +
            </button>
          </div>
        </div>

        <!-- Remove button -->
        <button 
          type="button" 
          class="text-stone-400 hover:text-red-500 p-2 transition"
          onclick="window.botaniaCartRemove(${index})"
          title="Hapus menu"
        >
          <i data-lucide="trash-2" class="w-4 h-4"></i>
        </button>
      </div>
    `;
  }).join('');

  // Update totals
  const { subtotal, taxAndService, total, totalUSD } = store.getCartTotals();
  
  const subtotalEl = document.getElementById('cart-subtotal-val');
  const taxEl = document.getElementById('cart-tax-val');
  const totalEl = document.getElementById('cart-total-val');

  if (subtotalEl) subtotalEl.textContent = store.formatPrice(subtotal);
  if (taxEl) taxEl.textContent = store.formatPrice(taxAndService);
  if (totalEl) totalEl.textContent = store.formatPrice(total, totalUSD);

  // Expose helpers to window
  window.botaniaCartQty = (idx, qty) => store.updateCartQty(idx, qty);
  window.botaniaCartRemove = (idx) => store.removeFromCart(idx);

  if (window.lucide) window.lucide.createIcons();
}

// Handle Cart Checkout Click -> Directly Create Order and Open WhatsApp
function handleCartCheckout() {
  if (store.cart.length === 0) {
    if (window.showToast) window.showToast('Keranjang Anda masih kosong', 'error');
    return;
  }

  const orderType = document.querySelector('input[name="cart-order-type"]:checked')?.value || 'dine-in';
  const customerName = document.getElementById('cart-customer-name')?.value.trim() || store.user.name || 'Tamu Botania';
  const customerPhone = document.getElementById('cart-customer-phone')?.value.trim() || store.user.phone || CONFIG.adminPhone;
  
  let dineInTable = "";
  let pickupTime = "";

  if (orderType === 'dine-in') {
    dineInTable = document.getElementById('cart-table-select')?.value || 'Meja 08 (Glass House)';
  } else {
    pickupTime = document.getElementById('cart-pickup-time')?.value || '15 Menit Lagi (Segera)';
  }

  const { subtotal, taxAndService, total, totalUSD } = store.getCartTotals();

  // Create order in store
  const createdOrder = store.createOrder({
    orderType,
    tableNo: orderType === 'dine-in' ? dineInTable : null,
    pickupTime: orderType === 'takeaway' ? pickupTime : null,
    customerName,
    customerPhone,
    items: [...store.cart],
    subtotal,
    taxAndService,
    total,
    paymentMethod: 'WhatsApp / QRIS ShopeePay',
    orderStatus: 'Menunggu Konfirmasi WA'
  });

  // Generate direct WhatsApp link
  const waUrl = store.getWhatsAppOrderUrl(createdOrder);

  // Close cart drawer
  closeCartDrawer();

  // Directly open WhatsApp
  window.open(waUrl, '_blank');

  if (window.showToast) {
    window.showToast(`Pesanan ${createdOrder.id} berhasil dibuat & diarahkan ke WhatsApp!`, 'success');
  }

  // Show order receipt confirmation with direct WhatsApp button
  openOrderReceiptModal(createdOrder);
}

// ==========================================
// QRIS SHOPEEPAY MODAL SYSTEM
// ==========================================

export function openQrisModal({ title, amount, amountUSD, merchant, description, onSuccess }) {
  const modal = document.getElementById('qris-modal');
  if (!modal) return;

  const titleEl = document.getElementById('qris-modal-title');
  const amountEl = document.getElementById('qris-modal-amount');
  const descEl = document.getElementById('qris-modal-desc');
  const merchantEl = document.getElementById('qris-modal-merchant');
  const timerEl = document.getElementById('qris-timer-text');
  const confirmBtn = document.getElementById('qris-confirm-simulation-btn');

  if (titleEl) titleEl.textContent = title || "Pembayaran QRIS";
  if (amountEl) amountEl.textContent = store.formatPrice(amount, amountUSD);
  if (descEl) descEl.textContent = description || "Pembayaran resmi Botania Coffee & Eatery";
  if (merchantEl) merchantEl.textContent = merchant || CONFIG.qrisMerchant;

  // 15-minute countdown simulation
  let secondsRemaining = 15 * 60;
  if (qrisCountdownTimer) clearInterval(qrisCountdownTimer);

  const updateTimer = () => {
    const mins = Math.floor(secondsRemaining / 60);
    const secs = secondsRemaining % 60;
    if (timerEl) {
      timerEl.textContent = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    }
    if (secondsRemaining <= 0) {
      clearInterval(qrisCountdownTimer);
      if (timerEl) timerEl.textContent = "QRIS Kedaluwarsa";
    }
    secondsRemaining--;
  };
  updateTimer();
  qrisCountdownTimer = setInterval(updateTimer, 1000);

  // Setup Confirm Simulation Button
  if (confirmBtn) {
    confirmBtn.onclick = () => {
      confirmBtn.disabled = true;
      confirmBtn.innerHTML = `
        <span class="inline-block animate-spin mr-2">⟳</span>
        Verifikasi Pembayaran ShopeePay...
      `;

      setTimeout(() => {
        clearInterval(qrisCountdownTimer);
        closeQrisModal();
        confirmBtn.disabled = false;
        confirmBtn.innerHTML = `
          <i data-lucide="check-circle-2" class="w-4 h-4"></i>
          Simulasikan Pembayaran Berhasil
        `;
        if (onSuccess) onSuccess();
      }, 1000);
    };
  }

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}

export function closeQrisModal() {
  const modal = document.getElementById('qris-modal');
  if (modal) modal.classList.add('hidden');
  if (qrisCountdownTimer) clearInterval(qrisCountdownTimer);
}

// Order Receipt / Confirmation Modal
export function openOrderReceiptModal(order) {
  const modal = document.getElementById('order-receipt-modal');
  const content = document.getElementById('order-receipt-content');
  if (!modal || !content) return;

  const waUrl = store.getWhatsAppOrderUrl(order);

  content.innerHTML = `
    <div class="text-center p-6 md:p-8">
      <div class="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full mx-auto flex items-center justify-center mb-4">
        <i data-lucide="check-circle" class="w-8 h-8"></i>
      </div>

      <span class="badge-gold">Terkirim ke WhatsApp Admin</span>
      <h3 class="font-serif text-2xl font-bold text-stone-900 mt-2">Pesanan Berhasil Dibuat!</h3>
      <p class="text-xs text-stone-500 mt-1">Botania Coffee & Eatery • Sukoharjo</p>

      <!-- Order ID & Details Card -->
      <div class="bg-stone-50 border border-stone-200 rounded-2xl p-4 my-6 text-left text-xs space-y-2.5">
        <div class="flex justify-between border-b border-stone-200 pb-2">
          <span class="text-stone-500">Kode Pesanan:</span>
          <span class="font-bold text-emerald-950 font-mono">${order.id}</span>
        </div>
        <div class="flex justify-between border-b border-stone-200 pb-2">
          <span class="text-stone-500">Tipe Pesanan:</span>
          <span class="font-bold uppercase text-stone-800">${order.orderType === 'dine-in' ? 'Dine-In' : 'Takeaway'}</span>
        </div>
        <div class="flex justify-between border-b border-stone-200 pb-2">
          <span class="text-stone-500">${order.orderType === 'dine-in' ? 'Meja:' : 'Waktu Ambil:'}</span>
          <span class="font-bold text-stone-800">${order.tableNo || order.pickupTime}</span>
        </div>
        <div class="flex justify-between border-b border-stone-200 pb-2">
          <span class="text-stone-500">Pemesan:</span>
          <span class="font-bold text-stone-800">${order.customerName} (${order.customerPhone})</span>
        </div>

        <!-- Items list -->
        <div class="pt-1">
          <span class="font-bold text-stone-700 block mb-1">Rincian Menu:</span>
          <ul class="space-y-1 pl-2">
            ${order.items.map(it => `
              <li class="flex justify-between text-stone-600">
                <span>${it.qty}x ${it.name} ${it.notes ? `<span class="italic text-amber-700">(${it.notes})</span>` : ''}</span>
                <span class="font-semibold">${store.formatPrice(it.idrPrice * it.qty)}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="border-t border-stone-300 pt-2 flex justify-between font-bold text-sm text-stone-900">
          <span>Total Tagihan:</span>
          <span class="text-emerald-900">${store.formatPrice(order.total)}</span>
        </div>
      </div>

      <!-- WhatsApp Direct Notice -->
      <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950 text-left flex items-start gap-2 mb-5">
        <i data-lucide="message-circle" class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"></i>
        <div>
          Format pesanan telah otomatis disiapkan untuk WhatsApp admin (<strong class="font-mono">${CONFIG.adminPhone}</strong>). Jika chat WhatsApp belum terbuka otomatis, silakan klik tombol di bawah.
        </div>
      </div>

      <!-- Action buttons -->
      <div class="flex flex-col gap-2.5">
        <a 
          href="${waUrl}" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="btn-whatsapp py-3 text-xs font-bold flex items-center justify-center gap-2"
        >
          <i data-lucide="message-square" class="w-4 h-4"></i>
          Buka Chat WhatsApp Admin (0851-5620-4526)
        </a>

        <button 
          type="button" 
          class="btn-primary py-2.5 text-xs font-semibold"
          onclick="window.botaniaViewHistoryTab(); window.closeOrderReceiptModal();"
        >
          <i data-lucide="clock" class="w-4 h-4"></i>
          Lihat Riwayat & Status Pesanan
        </button>

        <button 
          type="button" 
          class="px-5 py-2 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-semibold rounded-full"
          onclick="window.closeOrderReceiptModal();"
        >
          Tutup
        </button>
      </div>
    </div>
  `;

  window.closeOrderReceiptModal = () => {
    modal.classList.add('hidden');
  };

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}
