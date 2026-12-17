// ==========================================
// BOTANIA MAIN APPLICATION CONTROLLER
// ==========================================

import { store } from './store.js';
import { CONFIG, SPACES_FACILITIES, PROMOS_EVENTS, REVIEWS, formatIDR, formatUSD } from './data.js';
import { initMenuModule, closeItemDetailModal } from './menu.js';
import { initCartModule, openCartDrawer, closeCartDrawer, closeQrisModal } from './cart.js';
import { initReservationModule, showReservationSuccessModal } from './reservation.js';
import { initAdminModule } from './admin.js';

document.addEventListener('DOMContentLoaded', () => {
  initApp();
});

function initApp() {
  setupRouting();
  setupNavbar();
  setupCurrencyToggle();
  setupAuthModal();
  setupToastSystem();

  // Initialize feature modules
  initMenuModule();
  initCartModule();
  initReservationModule();
  initAdminModule();

  // Render static/dynamic sections
  renderLandingHighlights();
  renderFacilitiesGallery();
  renderPromosSection();
  renderTestimonials();

  // Initialize icons
  if (window.lucide) window.lucide.createIcons();
}

// ==========================================
// ROUTING / VIEW SWITCHER
// ==========================================
function setupRouting() {
  const views = document.querySelectorAll('.page-view');
  const navLinks = document.querySelectorAll('.nav-link-btn');

  function showView(viewId) {
    views.forEach(v => {
      if (v.id === `view-${viewId}`) {
        v.classList.remove('hidden');
      } else {
        v.classList.add('hidden');
      }
    });

    // Update active state in nav
    navLinks.forEach(link => {
      if (link.dataset.view === viewId) {
        link.classList.add('active', 'text-botania');
      } else {
        link.classList.remove('active', 'text-botania');
      }
    });

    // Special logic for History or Admin views
    if (viewId === 'riwayat') {
      renderCustomerHistory();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Close mobile nav if open
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileMenu) mobileMenu.classList.add('hidden');

    if (window.lucide) window.lucide.createIcons();
  }

  // Handle Hash Change
  window.addEventListener('hashchange', () => {
    const hash = window.location.hash.replace('#', '') || 'home';
    showView(hash);
  });

  // Attach click to nav link buttons
  document.querySelectorAll('[data-view]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const targetView = btn.dataset.view;
      window.location.hash = targetView;
    });
  });

  // Initial load
  const initialHash = window.location.hash.replace('#', '') || 'home';
  showView(initialHash);

  window.botaniaViewHistoryTab = () => {
    window.location.hash = 'riwayat';
  };
}

// ==========================================
// NAVBAR & MOBILE MENU
// ==========================================
function setupNavbar() {
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Role toggle: Switch between Customer View and Admin View
  const roleToggleBtns = document.querySelectorAll('.role-toggle-btn');
  roleToggleBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const newRole = store.activeRole === 'customer' ? 'admin' : 'customer';
      store.setActiveRole(newRole);
      updateRoleUI();
      if (newRole === 'admin') {
        window.location.hash = 'admin';
        window.showToast('Beralih ke Mode Admin Botania', 'info');
      } else {
        window.location.hash = 'home';
        window.showToast('Beralih ke Mode Tamu / Pelanggan', 'info');
      }
    });
  });

  updateRoleUI();
  store.subscribe((event) => {
    if (event === 'role_changed') updateRoleUI();
  });
}

function updateRoleUI() {
  const rolePills = document.querySelectorAll('.active-role-pill');
  rolePills.forEach(pill => {
    if (store.activeRole === 'admin') {
      pill.textContent = 'Mode: Admin Botania';
      pill.className = 'active-role-pill px-3 py-1 bg-amber-500 text-stone-900 rounded-full text-xs font-bold shadow-sm';
    } else {
      pill.textContent = 'Mode: Tamu / Pelanggan';
      pill.className = 'active-role-pill px-3 py-1 bg-stone-100 text-stone-700 hover:bg-stone-200 rounded-full text-xs font-semibold border border-stone-300';
    }
  });

  const adminNavLinks = document.querySelectorAll('.admin-nav-item-link, .admin-only-link');
  adminNavLinks.forEach(item => {
    if (store.activeRole === 'admin') {
      item.classList.remove('hidden');
    } else {
      item.classList.add('hidden');
    }
  });
}

// ==========================================
// CURRENCY TOGGLE (IDR <-> USD at Rp 18.100)
// ==========================================
function setupCurrencyToggle() {
  const currencyBtns = document.querySelectorAll('.currency-toggle-btn');

  function updateCurrencyButtons() {
    currencyBtns.forEach(btn => {
      const isUSD = store.currency === 'USD';
      btn.innerHTML = `
        <i data-lucide="coins" class="w-4 h-4"></i>
        <span>${isUSD ? 'USD ($)' : 'IDR (Rp)'}</span>
      `;
    });
    if (window.lucide) window.lucide.createIcons();
  }

  currencyBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const nextCurr = store.currency === 'IDR' ? 'USD' : 'IDR';
      store.setCurrency(nextCurr);
      updateCurrencyButtons();
      window.showToast(`Mata uang diubah ke ${nextCurr}`, 'info');
    });
  });

  updateCurrencyButtons();
}

// ==========================================
// AUTHENTICATION MODAL (LOGIN / REGISTER)
// ==========================================
function setupAuthModal() {
  const modal = document.getElementById('auth-modal');
  const openBtns = document.querySelectorAll('.open-auth-btn');
  const closeBtn = document.getElementById('close-auth-modal');
  const userDisplayEls = document.querySelectorAll('.user-name-display');

  function updateUserDisplay() {
    userDisplayEls.forEach(el => {
      if (store.user && store.user.isLoggedIn) {
        el.textContent = store.user.name.split(' ')[0];
      } else {
        el.textContent = 'Masuk';
      }
    });
  }

  openBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      if (store.user.isLoggedIn) {
        // If logged in, ask to logout or view history
        if (confirm(`Halo ${store.user.name}, ingin keluar dari akun Anda?`)) {
          store.logout();
          window.showToast('Anda telah keluar akun', 'info');
          updateUserDisplay();
        }
      } else {
        if (modal) modal.classList.remove('hidden');
      }
    });
  });

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => modal.classList.add('hidden'));
  }

  // Handle Login / Quick Account
  const loginForm = document.getElementById('auth-login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('auth-name')?.value.trim() || 'Tamu Botania';
      const phone = document.getElementById('auth-phone')?.value.trim() || '085156204526';
      const email = document.getElementById('auth-email')?.value.trim() || 'pelanggan@botania.id';

      store.login(name, phone, email);
      if (modal) modal.classList.add('hidden');
      updateUserDisplay();
      window.showToast(`Selamat datang, ${name}!`, 'success');
    });
  }

  updateUserDisplay();
  store.subscribe((event) => {
    if (event === 'user_changed') updateUserDisplay();
  });
}

// ==========================================
// TOAST NOTIFICATION SYSTEM
// ==========================================
function setupToastSystem() {
  window.showToast = (message, type = 'info') => {
    const container = document.getElementById('toast-container');
    if (!container) return;

    const toast = document.createElement('div');
    const bgClass = type === 'success' 
      ? 'bg-emerald-900 text-white border-emerald-700' 
      : type === 'error'
      ? 'bg-red-800 text-white border-red-700'
      : 'bg-stone-900 text-white border-stone-700';

    const iconName = type === 'success' ? 'check-circle' : type === 'error' ? 'alert-triangle' : 'info';

    toast.className = `flex items-center gap-2.5 px-4 py-3 rounded-2xl shadow-xl text-xs font-semibold border ${bgClass} transform transition-all duration-300 translate-y-3 opacity-0`;
    toast.innerHTML = `
      <i data-lucide="${iconName}" class="w-4 h-4 shrink-0"></i>
      <span>${message}</span>
    `;

    container.appendChild(toast);
    if (window.lucide) window.lucide.createIcons();

    // Animate in
    setTimeout(() => {
      toast.classList.remove('translate-y-3', 'opacity-0');
    }, 10);

    // Auto dismiss
    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  };
}

// ==========================================
// RENDER LANDING PAGE HIGHLIGHTS
// ==========================================
function renderLandingHighlights() {
  const container = document.getElementById('landing-special-packages');
  if (!container) return;

  container.innerHTML = `
    <!-- Meeting Room Package Highlight -->
    <div class="glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between card-hover border border-stone-200/80">
      <div>
        <div class="flex items-center justify-between mb-4">
          <span class="badge-gold">Ruang Privat & Rapat</span>
          <span class="text-xs font-bold text-stone-500">$12.00 / Pax</span>
        </div>
        <h3 class="font-serif text-2xl font-bold text-stone-900">Executive Botanical Meeting Suite</h3>
        <p class="text-xs text-stone-600 mt-2 leading-relaxed">
          Dirancang untuk eksekutif, pebisnis, dan institusi di Sukoharjo & Solo Raya. Dilengkapi Smart 4K TV, proyektor nirkabel, AC sejuk terpisah, coffee break pastry hangat, dan internet 100 Mbps.
        </p>
        <div class="mt-4 p-3 bg-stone-100/70 rounded-xl text-xs text-stone-800 font-medium">
          Tarif: <strong class="text-emerald-950">${formatIDR(217200)} ($12.00)</strong> per orang (DP 50% via QRIS)
        </div>
      </div>
      <div class="mt-6 flex items-center justify-between">
        <a href="#reservasi" class="btn-primary text-xs py-2.5 px-5">
          Reservasi Meeting Room
        </a>
        <span class="text-xs text-stone-400">Min. 4 orang</span>
      </div>
    </div>

    <!-- Romantic Candlelight Dinner Highlight -->
    <div class="glass-panel rounded-3xl p-6 md:p-8 flex flex-col justify-between card-hover border border-amber-300/40 relative overflow-hidden bg-gradient-to-br from-amber-50/40 via-white to-stone-50">
      <div>
        <div class="flex items-center justify-between mb-4">
          <span class="badge-gold">Eksklusif Pasangan</span>
          <span class="text-xs font-bold text-amber-800">$50.00 / 2 Pax</span>
        </div>
        <h3 class="font-serif text-2xl font-bold text-stone-900">Glass House Romantic Candlelight Dinner</h3>
        <p class="text-xs text-stone-600 mt-2 leading-relaxed">
          Makan malam romantis bertabur lilin dan bunga segar di tengah Glass House. Termasuk 4-Course Set Menu premium (Appetizer, Soup, Main Course, Dessert) & personalized greeting card.
        </p>
        <div class="mt-4 p-3 bg-amber-100/60 rounded-xl text-xs text-stone-800 font-medium">
          Paket Pasangan: <strong class="text-emerald-950">${formatIDR(905000)} ($50.00)</strong> untuk 2 orang (DP 50%)
        </div>
      </div>
      <div class="mt-6 flex items-center justify-between">
        <a href="#reservasi" class="btn-gold text-xs py-2.5 px-5">
          Booking Candlelight
        </a>
        <span class="text-xs text-amber-800 font-semibold">Tersedia 2 meja / malam</span>
      </div>
    </div>
  `;
}

// ==========================================
// RENDER FACILITIES & AMBIENCE GALLERY
// ==========================================
function renderFacilitiesGallery() {
  const container = document.getElementById('facilities-gallery-grid');
  if (!container) return;

  container.innerHTML = SPACES_FACILITIES.map(space => `
    <div class="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm card-hover flex flex-col justify-between">
      <div>
        <div class="relative h-56 w-full overflow-hidden">
          <img 
            src="${space.image}" 
            alt="${space.name}" 
            class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" 
            loading="lazy"
          />
          <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
          <div class="absolute bottom-4 left-4 right-4 text-white">
            <span class="badge-gold text-[10px] py-0.5 px-2.5 bg-black/40 text-amber-300 border-amber-300/30">
              ${space.tagline}
            </span>
            <h4 class="font-serif font-bold text-xl text-white mt-1.5">${space.name}</h4>
          </div>
        </div>

        <div class="p-6">
          <p class="text-xs text-stone-600 leading-relaxed">${space.desc}</p>
          <div class="mt-4 pt-3 border-t border-stone-100 flex flex-wrap gap-1.5">
            ${space.features.map(f => `
              <span class="text-[11px] bg-stone-100 text-stone-700 px-2.5 py-1 rounded-full border border-stone-200">
                • ${f}
              </span>
            `).join('')}
          </div>
        </div>
      </div>

      <div class="p-6 pt-0">
        <a href="#reservasi" class="w-full py-2.5 rounded-full border border-stone-300 hover:border-emerald-800 text-stone-700 hover:text-emerald-900 text-xs font-semibold flex items-center justify-center gap-2 transition">
          <span>Pilih Area Ini Saat Reservasi</span>
          <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
        </a>
      </div>
    </div>
  `).join('');
}

// ==========================================
// RENDER PROMOS SECTION
// ==========================================
function renderPromosSection() {
  const container = document.getElementById('promos-events-grid');
  if (!container) return;

  container.innerHTML = PROMOS_EVENTS.map(item => `
    <div class="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm card-hover flex flex-col justify-between">
      <div>
        <div class="relative h-48 w-full overflow-hidden">
          <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover" />
          <span class="absolute top-4 left-4 badge-gold shadow">${item.badge}</span>
        </div>
        <div class="p-6">
          <div class="text-xs font-bold text-emerald-800 flex items-center gap-1.5 mb-1.5">
            <i data-lucide="calendar" class="w-3.5 h-3.5"></i>
            <span>${item.date}</span>
          </div>
          <h3 class="font-serif font-bold text-xl text-stone-900">${item.title}</h3>
          <p class="text-xs text-stone-600 mt-2 leading-relaxed">${item.desc}</p>
        </div>
      </div>
      <div class="p-6 pt-0">
        <a 
          href="${item.targetType === 'order' ? '#menu' : '#reservasi'}" 
          class="btn-primary w-full text-xs py-2.5 text-center font-semibold"
        >
          ${item.actionText} →
        </a>
      </div>
    </div>
  `).join('');
}

// ==========================================
// RENDER TESTIMONIALS
// ==========================================
function renderTestimonials() {
  const container = document.getElementById('testimonials-grid');
  if (!container) return;

  container.innerHTML = REVIEWS.map(r => `
    <div class="glass-panel rounded-3xl p-6 border border-stone-200/80 shadow-sm card-hover flex flex-col justify-between">
      <div>
        <div class="flex items-center gap-1 text-amber-500 mb-3">
          ${Array(r.rating).fill('★').join('')}
        </div>
        <p class="text-xs text-stone-700 leading-relaxed italic">"${r.comment}"</p>
      </div>
      <div class="mt-5 pt-4 border-t border-stone-100 flex items-center justify-between">
        <div>
          <h5 class="font-bold text-xs text-stone-900">${r.name}</h5>
          <span class="text-[11px] text-stone-500">${r.role}</span>
        </div>
        <span class="text-[10px] text-stone-400">${r.date}</span>
      </div>
    </div>
  `).join('');
}

// ==========================================
// CUSTOMER HISTORY & RESERVATION VOUCHERS
// (Features the prominent "Ubah Jadwal via WhatsApp" button)
// ==========================================
export function renderCustomerHistory() {
  const resContainer = document.getElementById('history-reservations-list');
  const ordContainer = document.getElementById('history-orders-list');
  if (!resContainer || !ordContainer) return;

  const reservations = store.reservations;
  const orders = store.orders;

  // Render Reservations History
  if (reservations.length === 0) {
    resContainer.innerHTML = `
      <div class="p-8 text-center text-stone-400 bg-white rounded-2xl border border-stone-200">
        Belum ada riwayat reservasi.
      </div>
    `;
  } else {
    resContainer.innerHTML = reservations.map(res => {
      const waUrl = store.getWhatsAppRescheduleUrl(res);

      return `
        <div class="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-stone-100 pb-3">
            <div>
              <span class="text-xs font-mono font-bold text-emerald-950">${res.id}</span>
              <h4 class="font-serif font-bold text-stone-900 text-base mt-0.5">${res.typeName}</h4>
            </div>
            <div class="flex items-center gap-2">
              <span class="px-3 py-1 rounded-full text-xs font-bold ${
                res.status.includes('Diubah') 
                  ? 'bg-amber-100 text-amber-800' 
                  : 'bg-emerald-100 text-emerald-800'
              }">
                ${res.status}
              </span>
            </div>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
            <div>
              <span class="text-stone-400 block font-medium">Tanggal Kunjungan:</span>
              <span class="font-bold text-stone-800">${res.date}</span>
            </div>
            <div>
              <span class="text-stone-400 block font-medium">Jam Kedatangan:</span>
              <span class="font-bold text-stone-800">${res.time} WIB</span>
            </div>
            <div>
              <span class="text-stone-400 block font-medium">Jumlah Tamu:</span>
              <span class="font-bold text-stone-800">${res.pax} Orang</span>
            </div>
            <div>
              <span class="text-stone-400 block font-medium">Status DP / Bayar:</span>
              <span class="font-bold text-emerald-900">${res.paymentStatus}</span>
            </div>
          </div>

          ${res.specialNotes ? `
            <div class="text-xs bg-stone-50 p-2.5 rounded-xl border border-stone-200 text-stone-600">
              <strong>Catatan:</strong> ${res.specialNotes}
            </div>
          ` : ''}

          ${res.adminNotes ? `
            <div class="text-xs bg-amber-50 p-2.5 rounded-xl border border-amber-200 text-amber-900">
              <strong>Konfirmasi Admin via WhatsApp:</strong> ${res.adminNotes}
            </div>
          ` : ''}

          <!-- Bottom Action Buttons: WhatsApp Reschedule Button Required By Prompt -->
          <div class="pt-3 border-t border-stone-100 flex flex-wrap items-center justify-between gap-3">
            <button 
              type="button" 
              class="text-xs font-bold text-emerald-900 hover:underline flex items-center gap-1.5"
              onclick="window.botaniaViewVoucherModal('${res.id}')"
            >
              <i data-lucide="ticket" class="w-4 h-4"></i>
              Lihat Voucher Reservasi
            </button>

            <!-- Prominent WhatsApp Reschedule Button (0851-5620-4526) -->
            <a 
              href="${waUrl}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="btn-whatsapp text-xs py-2 px-4 font-bold flex items-center gap-2"
              title="Hubungi admin via WhatsApp untuk mengubah jadwal atau pembatalan"
            >
              <i data-lucide="message-circle" class="w-4 h-4"></i>
              <span>Ubah Jadwal via WhatsApp (0851-5620-4526)</span>
            </a>
          </div>
        </div>
      `;
    }).join('');
  }

  // Render Orders History
  if (orders.length === 0) {
    ordContainer.innerHTML = `
      <div class="p-8 text-center text-stone-400 bg-white rounded-2xl border border-stone-200">
        Belum ada riwayat pesanan menu F&B.
      </div>
    `;
  } else {
    ordContainer.innerHTML = orders.map(ord => {
      const orderWaUrl = store.getWhatsAppOrderUrl ? store.getWhatsAppOrderUrl(ord) : `https://wa.me/6285156204526`;
      return `
      <div class="bg-white rounded-2xl border border-stone-200/80 p-5 shadow-sm space-y-3">
        <div class="flex items-center justify-between border-b border-stone-100 pb-2.5">
          <div>
            <span class="text-xs font-mono font-bold text-emerald-950">${ord.id}</span>
            <div class="text-xs text-stone-400">${ord.createdAt}</div>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 text-blue-800">
            ${ord.orderStatus}
          </span>
        </div>

        <div class="text-xs space-y-1">
          <div class="font-bold text-stone-800">${ord.orderType === 'dine-in' ? `🏛 ${ord.tableNo}` : `🛍 Takeaway: ${ord.pickupTime}`}</div>
          <div class="text-stone-600">
            ${ord.items.map(it => `${it.qty}x ${it.name}`).join(', ')}
          </div>
        </div>

        <div class="pt-2 border-t border-stone-100 flex items-center justify-between text-xs">
          <span class="text-stone-500">Metode: ${ord.paymentMethod}</span>
          <span class="font-bold text-emerald-950 text-sm">${store.formatPrice(ord.total)}</span>
        </div>

        <div class="pt-1 flex justify-end">
          <a 
            href="${orderWaUrl}" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="text-xs text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1.5"
          >
            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
            Chat WA Pesanan Ini
          </a>
        </div>
      </div>
    `;
    }).join('');
  }

  window.botaniaViewVoucherModal = (resId) => {
    const res = store.reservations.find(r => r.id === resId);
    if (res) showReservationSuccessModal(res);
  };

  if (window.lucide) window.lucide.createIcons();
}
