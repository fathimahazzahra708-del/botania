// ==========================================
// BOTANIA ADMIN DASHBOARD MODULE
// ==========================================

import { store } from './store.js';
import { CONFIG, CATEGORIES, formatIDR, formatUSD } from './data.js';

let activeAdminTab = 'reservations'; // 'overview', 'reservations', 'orders', 'menu', 'promos', 'reports'

export function initAdminModule() {
  setupAdminNavigation();
  renderAdminContent();

  store.subscribe((event) => {
    if (['reservations_updated', 'orders_updated', 'menu_updated', 'currency_changed'].includes(event)) {
      renderAdminContent();
    }
  });
}

// Setup Admin Sidebar / Subnav
function setupAdminNavigation() {
  const tabs = document.querySelectorAll('.admin-tab-btn');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      activeAdminTab = tab.dataset.adminTab;
      tabs.forEach(t => t.classList.remove('active', 'bg-emerald-900/10', 'text-emerald-950', 'font-bold'));
      tab.classList.add('active', 'bg-emerald-900/10', 'text-emerald-950', 'font-bold');
      renderAdminContent();
    });
  });
}

// Render dynamic content based on active tab
export function renderAdminContent() {
  const contentArea = document.getElementById('admin-tab-content');
  if (!contentArea) return;

  switch (activeAdminTab) {
    case 'overview':
      renderOverviewTab(contentArea);
      break;
    case 'reservations':
      renderReservationsTab(contentArea);
      break;
    case 'orders':
      renderOrdersTab(contentArea);
      break;
    case 'menu':
      renderMenuTab(contentArea);
      break;
    case 'promos':
      renderPromosTab(contentArea);
      break;
    case 'reports':
      renderReportsTab(contentArea);
      break;
    default:
      renderReservationsTab(contentArea);
  }

  if (window.lucide) window.lucide.createIcons();
}

// ==========================================
// 1. OVERVIEW TAB
// ==========================================
function renderOverviewTab(container) {
  const reservations = store.reservations;
  const orders = store.orders;

  // Calculate statistics
  const totalOrderRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalDepositRevenue = reservations.reduce((sum, r) => sum + (r.depositAmount || 0), 0);
  const totalGrossRevenue = totalOrderRevenue + totalDepositRevenue;

  container.innerHTML = `
    <div class="space-y-6">
      <!-- Welcome Header -->
      <div class="bg-gradient-to-r from-emerald-950 to-emerald-900 text-white rounded-3xl p-6 md:p-8 shadow-lg relative overflow-hidden">
        <div class="relative z-10">
          <span class="badge-gold bg-amber-500/20 text-amber-200 border-amber-400/30">Dashboard Operasional Botania</span>
          <h2 class="font-serif text-2xl md:text-3xl font-bold mt-2">Selamat Datang di Portal Manajemen Botania</h2>
          <p class="text-emerald-200/80 text-xs md:text-sm mt-1 max-w-xl">
            Kelola reservasi meja & meeting room, pantau pesanan dapur, perbarui menu, dan respon jadwal pelanggan via WhatsApp.
          </p>
        </div>
      </div>

      <!-- KPI Cards Grid -->
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div class="stat-card">
          <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
            <i data-lucide="wallet" class="w-6 h-6"></i>
          </div>
          <div>
            <div class="text-xs text-stone-500 font-medium">Total Akumulasi Omzet</div>
            <div class="text-lg font-bold text-stone-900">${store.formatPrice(totalGrossRevenue)}</div>
            <div class="text-[11px] text-emerald-700 mt-0.5">Pesanan + DP Reservasi</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
            <i data-lucide="calendar" class="w-6 h-6"></i>
          </div>
          <div>
            <div class="text-xs text-stone-500 font-medium">Total Reservasi Masuk</div>
            <div class="text-xl font-bold text-stone-900">${reservations.length} Reservasi</div>
            <div class="text-[11px] text-amber-700 mt-0.5">${reservations.filter(r => r.depositAmount > 0).length} Paket VIP Ber-DP</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
            <i data-lucide="shopping-bag" class="w-6 h-6"></i>
          </div>
          <div>
            <div class="text-xs text-stone-500 font-medium">Pesanan F&B Dapur</div>
            <div class="text-xl font-bold text-stone-900">${orders.length} Transaksi</div>
            <div class="text-[11px] text-blue-700 mt-0.5">QRIS ShopeePay Sukses</div>
          </div>
        </div>

        <div class="stat-card">
          <div class="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
            <i data-lucide="building-2" class="w-6 h-6"></i>
          </div>
          <div>
            <div class="text-xs text-stone-500 font-medium">Okupansi Glass House & Meeting</div>
            <div class="text-xl font-bold text-stone-900">82% Rata-rata</div>
            <div class="text-[11px] text-purple-700 mt-0.5">Jam Sibuk 12.00 & 19.00</div>
          </div>
        </div>
      </div>

      <!-- Quick Action Panels -->
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
        <!-- Recent Reservations Snippet -->
        <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <i data-lucide="calendar-clock" class="w-5 h-5 text-emerald-800"></i>
              Reservasi Terkini
            </h3>
            <button 
              type="button" 
              class="text-xs font-bold text-emerald-900 hover:underline"
              onclick="window.botaniaAdminGoTab('reservations')"
            >
              Lihat Semua →
            </button>
          </div>

          <div class="space-y-3">
            ${reservations.slice(0, 3).map(res => `
              <div class="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between text-xs">
                <div>
                  <div class="font-bold text-stone-900">${res.customerName} (${res.pax} Pax)</div>
                  <div class="text-stone-500 mt-0.5">${res.typeName} • ${res.date} @ ${res.time} WIB</div>
                </div>
                <span class="px-2.5 py-1 rounded-full font-bold ${
                  res.status.includes('Diubah') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                }">
                  ${res.status}
                </span>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Recent Kitchen Orders Snippet -->
        <div class="bg-white rounded-2xl p-6 border border-stone-200 shadow-sm">
          <div class="flex items-center justify-between mb-4">
            <h3 class="font-serif font-bold text-stone-900 text-lg flex items-center gap-2">
              <i data-lucide="chef-hat" class="w-5 h-5 text-emerald-800"></i>
              Pesanan Dapur Terkini
            </h3>
            <button 
              type="button" 
              class="text-xs font-bold text-emerald-900 hover:underline"
              onclick="window.botaniaAdminGoTab('orders')"
            >
              Lihat Semua →
            </button>
          </div>

          <div class="space-y-3">
            ${orders.slice(0, 3).map(ord => `
              <div class="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center justify-between text-xs">
                <div>
                  <div class="font-bold text-stone-900">${ord.id} - ${ord.customerName}</div>
                  <div class="text-stone-500 mt-0.5">${ord.orderType === 'dine-in' ? ord.tableNo : ord.pickupTime} • ${ord.items.length} menu</div>
                </div>
                <span class="px-2.5 py-1 rounded-full font-bold bg-blue-100 text-blue-800">
                  ${ord.orderStatus}
                </span>
              </div>
            `).join('')}
          </div>
        </div>
      </div>
    </div>
  `;

  window.botaniaAdminGoTab = (tabId) => {
    activeAdminTab = tabId;
    setupAdminNavigation();
    renderAdminContent();
  };
}

// ==========================================
// 2. RESERVATIONS MANAGEMENT TAB
// (Includes Update Schedule as per prompt)
// ==========================================
function renderReservationsTab(container) {
  const reservations = store.reservations;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex flex-col md:flex-row md:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
        <div>
          <h2 class="font-serif text-xl md:text-2xl font-bold text-stone-900">Kelola Jadwal & Reservasi Meja</h2>
          <p class="text-xs text-stone-500 mt-1">
            Pantau reservasi, verifikasi DP QRIS ShopeePay, dan perbarui jadwal pelanggan setelah chat WhatsApp disepakati.
          </p>
        </div>
        <div class="flex items-center gap-2">
          <span class="text-xs bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 font-semibold flex items-center gap-1.5">
            <i data-lucide="phone-call" class="w-3.5 h-3.5 text-emerald-600"></i>
            Admin WA: ${CONFIG.adminPhone}
          </span>
        </div>
      </div>

      <!-- Reservations Table -->
      <div class="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left border-collapse text-xs">
            <thead>
              <tr class="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase font-bold tracking-wider">
                <th class="py-3.5 px-4">Kode & Tamu</th>
                <th class="py-3.5 px-4">Paket / Meja</th>
                <th class="py-3.5 px-4">Jadwal (Tanggal & Jam)</th>
                <th class="py-3.5 px-4">Tamu</th>
                <th class="py-3.5 px-4">Status & DP</th>
                <th class="py-3.5 px-4 text-right">Aksi Admin</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200">
              ${reservations.length === 0 ? `
                <tr>
                  <td colspan="6" class="py-8 text-center text-stone-400">Belum ada reservasi tercatat.</td>
                </tr>
              ` : reservations.map(res => `
                <tr class="hover:bg-stone-50/80 transition">
                  <td class="py-3.5 px-4">
                    <div class="font-bold text-emerald-950 font-mono">${res.id}</div>
                    <div class="font-semibold text-stone-800 mt-0.5">${res.customerName}</div>
                    <div class="text-stone-400">${res.customerPhone || '-'}</div>
                  </td>
                  <td class="py-3.5 px-4">
                    <div class="font-semibold text-stone-800">${res.typeName}</div>
                    <div class="text-stone-500 text-[11px]">${res.areaPreference || 'Glass House'}</div>
                    ${res.specialNotes ? `<div class="italic text-amber-700 text-[11px] truncate max-w-xs">"${res.specialNotes}"</div>` : ''}
                  </td>
                  <td class="py-3.5 px-4">
                    <div class="font-bold text-stone-900">${res.date}</div>
                    <div class="text-emerald-800 font-semibold">${res.time} WIB</div>
                    ${res.lastUpdated ? `<div class="text-[10px] text-stone-400 mt-0.5">Diupdate: ${res.lastUpdated}</div>` : ''}
                  </td>
                  <td class="py-3.5 px-4 font-bold text-stone-800">
                    ${res.pax} Pax
                  </td>
                  <td class="py-3.5 px-4">
                    <span class="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                      res.status.includes('Diubah') 
                        ? 'bg-amber-100 text-amber-800' 
                        : res.status === 'Selesai' 
                        ? 'bg-stone-200 text-stone-700' 
                        : res.status === 'Dibatalkan'
                        ? 'bg-red-100 text-red-800'
                        : 'bg-emerald-100 text-emerald-800'
                    }">
                      ${res.status}
                    </span>
                    <div class="text-[11px] text-stone-500 mt-1">
                      ${res.paymentStatus} ${res.depositAmount > 0 ? `(${store.formatPrice(res.depositAmount)})` : ''}
                    </div>
                  </td>
                  <td class="py-3.5 px-4 text-right">
                    <div class="flex items-center justify-end gap-1.5">
                      <!-- Reschedule / Edit Button -->
                      <button 
                        type="button" 
                        class="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-lg text-xs flex items-center gap-1 shadow-sm transition"
                        onclick="window.botaniaAdminEditSchedule('${res.id}')"
                        title="Perbarui Jadwal & Status"
                      >
                        <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                        <span>Ubah Jadwal</span>
                      </button>

                      <!-- WA Chat button for Admin -->
                      <a 
                        href="https://wa.me/${res.customerPhone ? res.customerPhone.replace(/\D/g, '') : CONFIG.adminPhoneIntl}?text=Halo%20${encodeURIComponent(res.customerName)},%20kami%20dari%20Admin%20Botania%20Coffee%20%26%20Eatery%20mengenai%20reservasi%20${res.id}..." 
                        target="_blank" 
                        class="p-1.5 bg-emerald-100 hover:bg-emerald-200 text-emerald-800 rounded-lg transition"
                        title="Chat WhatsApp Pelanggan"
                      >
                        <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
                      </a>

                      <!-- Delete / Cancel button -->
                      <button 
                        type="button" 
                        class="p-1.5 bg-stone-100 hover:bg-red-100 hover:text-red-700 text-stone-500 rounded-lg transition"
                        onclick="window.botaniaAdminDeleteReservation('${res.id}')"
                        title="Hapus Reservasi"
                      >
                        <i data-lucide="trash-2" class="w-3.5 h-3.5"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  // Attach global admin handlers
  window.botaniaAdminEditSchedule = (resId) => {
    openAdminEditScheduleModal(resId);
  };

  window.botaniaAdminDeleteReservation = (resId) => {
    if (confirm(`Apakah Anda yakin ingin menghapus reservasi ${resId}?`)) {
      store.deleteReservation(resId);
      if (window.showToast) window.showToast(`Reservasi ${resId} berhasil dihapus`, 'info');
    }
  };
}

// Modal for Admin to Edit Reservation Schedule & Status
export function openAdminEditScheduleModal(resId) {
  const res = store.reservations.find(r => r.id === resId);
  if (!res) return;

  const modal = document.getElementById('admin-edit-schedule-modal');
  const content = document.getElementById('admin-edit-schedule-content');
  if (!modal || !content) return;

  content.innerHTML = `
    <div class="p-6 md:p-8">
      <div class="flex items-center justify-between border-b border-stone-200 pb-4">
        <div>
          <span class="badge-gold">Formulir Admin Botania</span>
          <h3 class="font-serif text-xl font-bold text-stone-900 mt-1">Pembaruan Jadwal Reservasi</h3>
          <p class="text-xs text-stone-500">Kode: <strong class="font-mono text-emerald-950">${res.id}</strong> • Pemesan: ${res.customerName}</p>
        </div>
        <button type="button" class="text-stone-400 hover:text-stone-600" onclick="window.closeAdminEditScheduleModal()">
          ✕
        </button>
      </div>

      <form id="admin-schedule-form" class="mt-5 space-y-4 text-xs">
        <!-- Date & Time Row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block font-bold text-stone-700 uppercase mb-1">Tanggal Kunjungan Baru:</label>
            <input 
              type="date" 
              id="admin-res-date" 
              value="${res.date}" 
              required
              class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-800"
            />
          </div>

          <div>
            <label class="block font-bold text-stone-700 uppercase mb-1">Jam Kunjungan Baru (10.00 – 22.00 WIB):</label>
            <input 
              type="text" 
              id="admin-res-time" 
              value="${res.time}" 
              placeholder="Contoh: 14:00" 
              required
              class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-800"
            />
          </div>
        </div>

        <!-- Pax & Status Row -->
        <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label class="block font-bold text-stone-700 uppercase mb-1">Jumlah Tamu (Pax):</label>
            <input 
              type="number" 
              id="admin-res-pax" 
              value="${res.pax}" 
              min="1" 
              max="50"
              class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-800"
            />
          </div>

          <div>
            <label class="block font-bold text-stone-700 uppercase mb-1">Status Reservasi:</label>
            <select 
              id="admin-res-status" 
              class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-800 font-semibold"
            >
              <option value="Dikonfirmasi" ${res.status === 'Dikonfirmasi' ? 'selected' : ''}>Dikonfirmasi</option>
              <option value="Jadwal Diubah (Dikonfirmasi)" ${res.status.includes('Diubah') ? 'selected' : ''}>Jadwal Diubah (Dikonfirmasi via WA)</option>
              <option value="Selesai" ${res.status === 'Selesai' ? 'selected' : ''}>Selesai (Tamu Sudah Hadir)</option>
              <option value="Dibatalkan" ${res.status === 'Dibatalkan' ? 'selected' : ''}>Dibatalkan</option>
            </select>
          </div>
        </div>

        <!-- Admin Notes / Agreement via WA -->
        <div>
          <label class="block font-bold text-stone-700 uppercase mb-1">Catatan Kesepakatan WhatsApp:</label>
          <textarea 
            id="admin-res-notes" 
            rows="3" 
            placeholder="Contoh: Disetujui via WhatsApp pada 20 Nov jam 11:30. Tamu meminta geser jam ke 15:00 karena ada agenda meeting mendadak..." 
            class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-800"
          >${res.adminNotes || ''}</textarea>
        </div>

        <!-- Buttons -->
        <div class="pt-4 border-t border-stone-200 flex justify-end gap-3">
          <button 
            type="button" 
            class="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-full font-semibold"
            onclick="window.closeAdminEditScheduleModal()"
          >
            Batal
          </button>
          <button 
            type="submit" 
            class="btn-primary py-2 px-6 text-xs font-semibold"
          >
            Simpan Jadwal Baru
          </button>
        </div>
      </form>
    </div>
  `;

  const form = document.getElementById('admin-schedule-form');
  if (form) {
    form.onsubmit = (e) => {
      e.preventDefault();
      const newDate = document.getElementById('admin-res-date').value;
      const newTime = document.getElementById('admin-res-time').value;
      const newPax = document.getElementById('admin-res-pax').value;
      const newStatus = document.getElementById('admin-res-status').value;
      const adminNotes = document.getElementById('admin-res-notes').value;

      store.updateReservationSchedule(resId, newDate, newTime, newPax, adminNotes);
      store.updateReservationStatus(resId, newStatus);

      window.closeAdminEditScheduleModal();
      if (window.showToast) {
        window.showToast(`Jadwal reservasi ${resId} berhasil diperbarui!`, 'success');
      }
    };
  }

  window.closeAdminEditScheduleModal = () => {
    modal.classList.add('hidden');
  };

  modal.classList.remove('hidden');
}

// ==========================================
// 3. ORDERS MANAGEMENT TAB (KITCHEN & SERVICE)
// ==========================================
function renderOrdersTab(container) {
  const orders = store.orders;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="font-serif text-xl md:text-2xl font-bold text-stone-900">Pesanan Masuk (Kitchen & Barista)</h2>
          <p class="text-xs text-stone-500 mt-1">Kelola aliran pembuatan makanan & minuman untuk Dine-In dan Takeaway.</p>
        </div>
        <div class="text-xs text-stone-600 font-semibold bg-stone-100 px-3 py-1.5 rounded-xl border border-stone-200">
          Metode Bayar: QRIS ShopeePay Terintegrasi
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        ${orders.length === 0 ? `
          <div class="col-span-full py-12 text-center text-stone-400 bg-white rounded-2xl border border-stone-200">
            Belum ada pesanan aktif.
          </div>
        ` : orders.map(ord => `
          <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm flex flex-col justify-between">
            <div>
              <div class="flex items-center justify-between border-b border-stone-100 pb-3 mb-3">
                <span class="font-bold font-mono text-emerald-950 text-xs">${ord.id}</span>
                <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                  ord.orderStatus === 'Selesai' ? 'bg-stone-100 text-stone-600' : 'bg-amber-100 text-amber-800'
                }">
                  ${ord.orderStatus}
                </span>
              </div>

              <div class="text-xs space-y-1 text-stone-600 mb-3">
                <div class="font-bold text-stone-900 text-sm">${ord.customerName}</div>
                <div>${ord.orderType === 'dine-in' ? `🏛 ${ord.tableNo}` : `🛍 Ambil Jam: ${ord.pickupTime}`}</div>
                <div class="text-stone-400 text-[11px]">${ord.createdAt}</div>
              </div>

              <!-- Menu Items in this Order -->
              <div class="bg-stone-50 p-3 rounded-xl border border-stone-200/80 text-xs space-y-1 mb-3">
                ${ord.items.map(it => `
                  <div class="flex justify-between text-stone-700">
                    <span>${it.qty}x ${it.name} ${it.notes ? `<span class="italic text-amber-700">(${it.notes})</span>` : ''}</span>
                    <span class="font-semibold">${store.formatPrice(it.idrPrice * it.qty)}</span>
                  </div>
                `).join('')}
              </div>

              <div class="flex justify-between text-xs font-bold text-stone-900 pt-1">
                <span>Total:</span>
                <span class="text-emerald-900">${store.formatPrice(ord.total)}</span>
              </div>
            </div>

            <!-- Status Changer Dropdown -->
            <div class="mt-4 pt-3 border-t border-stone-100 flex items-center gap-2">
              <span class="text-[11px] font-bold text-stone-500 uppercase">Ubah:</span>
              <select 
                class="flex-1 px-2.5 py-1.5 text-xs bg-stone-100 border border-stone-300 rounded-lg font-semibold text-stone-800"
                onchange="window.botaniaAdminUpdateOrderStatus('${ord.id}', this.value)"
              >
                <option value="Menunggu Diproses" ${ord.orderStatus === 'Menunggu Diproses' ? 'selected' : ''}>Menunggu Diproses</option>
                <option value="Sedang Dimasak" ${ord.orderStatus === 'Sedang Dimasak' ? 'selected' : ''}>Sedang Dimasak / Diracik</option>
                <option value="Siap Diambil" ${ord.orderStatus.includes('Siap') ? 'selected' : ''}>Siap Disajikan / Diambil</option>
                <option value="Selesai" ${ord.orderStatus === 'Selesai' ? 'selected' : ''}>Selesai</option>
              </select>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  window.botaniaAdminUpdateOrderStatus = (orderId, newStatus) => {
    store.updateOrderStatus(orderId, newStatus);
    if (window.showToast) window.showToast(`Status pesanan ${orderId} diubah ke ${newStatus}`, 'success');
  };
}

// ==========================================
// 4. MENU MANAGEMENT TAB
// ==========================================
function renderMenuTab(container) {
  const menu = store.menu;

  container.innerHTML = `
    <div class="space-y-5">
      <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="font-serif text-xl md:text-2xl font-bold text-stone-900">Manajemen Katalog Menu</h2>
          <p class="text-xs text-stone-500 mt-1">Perbarui harga (otomatis dikonversi ke USD kurs Rp 18.100), stok ketersediaan, atau tambah menu baru.</p>
        </div>
        <button 
          type="button" 
          class="btn-primary py-2.5 px-5 text-xs font-semibold"
          onclick="window.botaniaOpenAddMenuModal()"
        >
          <i data-lucide="plus" class="w-4 h-4"></i>
          Tambah Menu Baru
        </button>
      </div>

      <div class="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
        <div class="overflow-x-auto">
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase font-bold tracking-wider">
                <th class="py-3 px-4">Menu</th>
                <th class="py-3 px-4">Kategori</th>
                <th class="py-3 px-4">Harga IDR & USD</th>
                <th class="py-3 px-4">Status Stok</th>
                <th class="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-stone-200">
              ${menu.map(item => `
                <tr class="hover:bg-stone-50/80 transition">
                  <td class="py-3 px-4 flex items-center gap-3">
                    <img src="${item.image}" alt="${item.name}" class="w-10 h-10 rounded-lg object-cover" />
                    <div>
                      <div class="font-bold text-stone-900">${item.name}</div>
                      ${item.badge ? `<span class="badge-gold text-[10px] py-0 px-2 mt-0.5">${item.badge}</span>` : ''}
                    </div>
                  </td>
                  <td class="py-3 px-4 font-semibold text-stone-700 capitalize">
                    ${item.category.replace('-', ' ')}
                  </td>
                  <td class="py-3 px-4 font-bold text-emerald-950">
                    ${store.formatPrice(item.idrPrice, item.usdPrice)}
                  </td>
                  <td class="py-3 px-4">
                    <button 
                      type="button" 
                      class="px-2.5 py-1 rounded-full text-[11px] font-bold transition ${
                        item.isAvailable !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }"
                      onclick="window.botaniaToggleMenuStock('${item.id}')"
                    >
                      ${item.isAvailable !== false ? '● Tersedia' : '✕ Habis'}
                    </button>
                  </td>
                  <td class="py-3 px-4 text-right">
                    <div class="flex items-center justify-end gap-1.5">
                      <button 
                        type="button" 
                        class="p-1.5 bg-stone-100 hover:bg-stone-200 rounded-lg"
                        onclick="window.botaniaEditMenuPrice('${item.id}')"
                        title="Edit Harga"
                      >
                        <i data-lucide="edit" class="w-3.5 h-3.5"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              `).join('')}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `;

  window.botaniaToggleMenuStock = (itemId) => {
    store.toggleMenuItemAvailability(itemId);
  };

  window.botaniaEditMenuPrice = (itemId) => {
    const item = store.menu.find(m => m.id === itemId);
    if (!item) return;
    const newPriceStr = prompt(`Masukkan harga baru (IDR) untuk "${item.name}":`, item.idrPrice);
    if (newPriceStr) {
      const newPrice = parseInt(newPriceStr.replace(/\D/g, ''));
      if (newPrice > 0) {
        store.updateMenuItem(itemId, { idrPrice: newPrice });
        if (window.showToast) window.showToast(`Harga ${item.name} berhasil diubah!`, 'success');
      }
    }
  };

  window.botaniaOpenAddMenuModal = () => {
    const name = prompt("Nama Menu Baru:");
    if (!name) return;
    const priceStr = prompt("Harga dalam IDR (misal: 75000):", "75000");
    const idrPrice = parseInt(priceStr?.replace(/\D/g, '') || "75000");
    const desc = prompt("Deskripsi singkat:", "Menu baru spesial kreasi Botania.");

    store.addMenuItem({
      name,
      category: "signature-coffee",
      idrPrice,
      desc,
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop",
      badge: "Menu Baru",
      ingredients: ["Bahan Alami", "Fresh Ingredients"]
    });

    if (window.showToast) window.showToast(`Menu "${name}" berhasil ditambahkan ke katalog!`, 'success');
  };
}

// ==========================================
// 5. PROMOS & EVENTS TAB
// ==========================================
function renderPromosTab(container) {
  container.innerHTML = `
    <div class="space-y-5">
      <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="font-serif text-xl md:text-2xl font-bold text-stone-900">Program Promo & Themed Event</h2>
          <p class="text-xs text-stone-500 mt-1">Kelola event rutin seperti "Back to 90's" dan paket harian "Mornings Sunny Side-Up".</p>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
          <span class="badge-gold">Event Musik Rutin</span>
          <h3 class="font-serif text-lg font-bold text-stone-900 mt-2">Back to 90’s Acoustic Weekend</h3>
          <p class="text-xs text-stone-500 mt-1">Setiap Sabtu malam (19.30 – 21.30 WIB) di area Glass House.</p>
          <div class="mt-4 p-3 bg-stone-50 rounded-xl text-xs text-stone-700">
            ✓ Live Acoustic Band 90's Nostalgia<br/>
            ✓ Mocktail Retro Curated<br/>
            ✓ Reservasi Meja Khusus Prioritas
          </div>
        </div>

        <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm">
          <span class="badge-gold">Daily Combo Special</span>
          <h3 class="font-serif text-lg font-bold text-stone-900 mt-2">Mornings Sunny Side-Up</h3>
          <p class="text-xs text-stone-500 mt-1">Berlaku setiap hari pukul 10.00 – 13.00 WIB.</p>
          <div class="mt-4 p-3 bg-stone-50 rounded-xl text-xs text-stone-700">
            ✓ 1 Signature Coffee + 1 Warm Artisan Croissant<br/>
            ✓ Harga Promo: Rp 108.600 ($6.00)<br/>
            ✓ Hemat 20% untuk pagi produktif
          </div>
        </div>
      </div>
    </div>
  `;
}

// ==========================================
// 6. SALES REPORT TAB
// ==========================================
function renderReportsTab(container) {
  const orders = store.orders;
  const reservations = store.reservations;

  const orderTotal = orders.reduce((acc, o) => acc + (o.total || 0), 0);
  const dpTotal = reservations.reduce((acc, r) => acc + (r.depositAmount || 0), 0);
  const grandTotal = orderTotal + dpTotal;

  container.innerHTML = `
    <div class="space-y-6">
      <div class="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 class="font-serif text-xl md:text-2xl font-bold text-stone-900">Laporan Penjualan & Reservasi</h2>
          <p class="text-xs text-stone-500 mt-1">Ringkasan transaksi F&B dan perolehan Down Payment paket acara di Botania.</p>
        </div>
        <button 
          type="button" 
          class="btn-primary py-2.5 px-5 text-xs font-semibold flex items-center gap-2"
          onclick="window.print()"
        >
          <i data-lucide="printer" class="w-4 h-4"></i>
          Cetak Ringkasan Laporan
        </button>
      </div>

      <!-- Financial Summary Cards -->
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div class="bg-white p-5 rounded-2xl border border-stone-200">
          <div class="text-xs text-stone-400 font-bold uppercase">Total Penjualan F&B</div>
          <div class="text-xl font-bold text-emerald-950 mt-1">${store.formatPrice(orderTotal)}</div>
          <div class="text-[11px] text-stone-500 mt-0.5">${orders.length} Transaksi Selesai</div>
        </div>

        <div class="bg-white p-5 rounded-2xl border border-stone-200">
          <div class="text-xs text-stone-400 font-bold uppercase">Total DP Paket Reservasi</div>
          <div class="text-xl font-bold text-emerald-950 mt-1">${store.formatPrice(dpTotal)}</div>
          <div class="text-[11px] text-stone-500 mt-0.5">Meeting Suite & Candlelight</div>
        </div>

        <div class="bg-gradient-to-br from-emerald-950 to-emerald-900 text-white p-5 rounded-2xl shadow-md">
          <div class="text-xs text-emerald-200 font-bold uppercase">Total Omzet Bersih</div>
          <div class="text-xl font-bold text-amber-300 mt-1">${store.formatPrice(grandTotal)}</div>
          <div class="text-[11px] text-emerald-300 mt-0.5">Metode: QRIS ShopeePay</div>
        </div>
      </div>

      <!-- Breakdown by category -->
      <div class="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm">
        <h3 class="font-serif font-bold text-stone-900 mb-4">Kontribusi Pendapatan Berdasarkan Layanan:</h3>
        <div class="space-y-4">
          <div>
            <div class="flex justify-between text-xs font-semibold mb-1">
              <span>Signature Coffee & Artisan Drinks</span>
              <span>35%</span>
            </div>
            <div class="w-full bg-stone-100 rounded-full h-2.5">
              <div class="bg-emerald-800 h-2.5 rounded-full" style="width: 35%"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between text-xs font-semibold mb-1">
              <span>Main Course (Beef Short Ribs Mee Sua & Wagyu)</span>
              <span>40%</span>
            </div>
            <div class="w-full bg-stone-100 rounded-full h-2.5">
              <div class="bg-amber-600 h-2.5 rounded-full" style="width: 40%"></div>
            </div>
          </div>

          <div>
            <div class="flex justify-between text-xs font-semibold mb-1">
              <span>Paket Meeting Room & Candlelight Dinner</span>
              <span>25%</span>
            </div>
            <div class="w-full bg-stone-100 rounded-full h-2.5">
              <div class="bg-purple-700 h-2.5 rounded-full" style="width: 25%"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
