// ==========================================
// BOTANIA RESERVATION & WHATSAPP RESCHEDULE MODULE
// ==========================================

import { store } from './store.js';
import { CONFIG, RESERVATION_TYPES, formatIDR, formatUSD } from './data.js';
import { openQrisModal } from './cart.js';

let selectedPackageId = 'table';

export function initReservationModule() {
  renderPackageSelector();
  setupReservationFormEvents();
  setupTimeSlotOptions();
}

// Render Package Cards
export function renderPackageSelector() {
  const container = document.getElementById('reservation-packages-container');
  if (!container) return;

  container.innerHTML = RESERVATION_TYPES.map(pkg => {
    const isSelected = pkg.id === selectedPackageId;

    return `
      <div 
        class="reservation-package-card rounded-2xl p-5 border-2 transition-all cursor-pointer flex flex-col justify-between ${
          isSelected 
            ? 'border-emerald-800 bg-emerald-900/5 shadow-md shadow-emerald-900/10' 
            : 'border-stone-200 bg-white hover:border-emerald-600/50'
        }"
        data-package-id="${pkg.id}"
      >
        <div>
          <div class="flex items-center justify-between mb-3">
            <span class="badge-gold">${pkg.tag}</span>
            <div class="w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              isSelected ? 'border-emerald-800 bg-emerald-800 text-white' : 'border-stone-300'
            }">
              ${isSelected ? '<i data-lucide="check" class="w-3.5 h-3.5"></i>' : ''}
            </div>
          </div>

          <h3 class="font-serif font-bold text-lg text-stone-900">${pkg.name}</h3>
          <p class="text-xs text-stone-500 mt-1 leading-relaxed">${pkg.desc}</p>

          <div class="mt-4 pt-3 border-t border-stone-100">
            <div class="text-xs text-stone-400 font-semibold uppercase tracking-wider">Investasi / Tarif:</div>
            <div class="text-sm font-bold text-emerald-950 mt-0.5">${pkg.badge}</div>
            ${pkg.depositRequired ? `
              <div class="text-xs text-amber-700 font-medium mt-1 flex items-center gap-1">
                <i data-lucide="alert-circle" class="w-3.5 h-3.5"></i>
                Wajib DP 50% via QRIS ShopeePay
              </div>
            ` : `
              <div class="text-xs text-emerald-700 font-medium mt-1 flex items-center gap-1">
                <i data-lucide="check-circle-2" class="w-3.5 h-3.5"></i>
                Tanpa DP, konfirmasi langsung
              </div>
            `}
          </div>

          <!-- Feature Bullets -->
          <ul class="mt-4 space-y-1.5 text-xs text-stone-600">
            ${pkg.features.slice(0, 3).map(feat => `
              <li class="flex items-start gap-1.5">
                <span class="text-emerald-700 font-bold">✓</span>
                <span>${feat}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <button 
          type="button" 
          class="mt-5 w-full py-2.5 rounded-xl text-xs font-bold transition ${
            isSelected 
              ? 'bg-botania text-white' 
              : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
          }"
        >
          ${isSelected ? '✓ Paket Terpilih' : 'Pilih Paket Ini'}
        </button>
      </div>
    `;
  }).join('');

  // Add click handlers
  container.querySelectorAll('.reservation-package-card').forEach(card => {
    card.addEventListener('click', () => {
      selectedPackageId = card.dataset.packageId;
      renderPackageSelector();
      updateFormForSelectedPackage();
    });
  });

  if (window.lucide) window.lucide.createIcons();
}

// Generate Time Slots (10:00 - 22:00 WIB strictly)
function setupTimeSlotOptions() {
  const timeSelect = document.getElementById('res-time');
  if (!timeSelect) return;

  const slots = [];
  for (let hour = CONFIG.openingHourStart; hour < CONFIG.openingHourEnd; hour++) {
    const hh = String(hour).padStart(2, '0');
    slots.push(`${hh}:00`);
    slots.push(`${hh}:30`);
  }
  slots.push('21:30'); // Last order / seating slot

  timeSelect.innerHTML = `
    <option value="" disabled selected>Pilih Jam Kunjungan (10.00 – 22.00)</option>
    ${slots.map(t => `<option value="${t}">${t} WIB</option>`).join('')}
  `;

  // Set min date to today
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;
  }
}

// Update form calculations when package or pax changes
function updateFormForSelectedPackage() {
  const pkg = RESERVATION_TYPES.find(p => p.id === selectedPackageId);
  if (!pkg) return;

  const paxInput = document.getElementById('res-pax');
  const paxHelp = document.getElementById('res-pax-help');
  const dpNoticeCard = document.getElementById('res-dp-notice-card');
  const totalSummaryEl = document.getElementById('res-total-estimate');
  const dpSummaryEl = document.getElementById('res-dp-estimate');

  if (paxInput) {
    paxInput.min = pkg.minPax;
    paxInput.max = pkg.maxPax;
    if (pkg.id === 'candlelight-dinner') {
      paxInput.value = 2;
      paxInput.disabled = true;
    } else {
      paxInput.disabled = false;
      if (parseInt(paxInput.value) < pkg.minPax) {
        paxInput.value = pkg.minPax;
      }
    }
  }

  if (paxHelp) {
    paxHelp.textContent = `Kapasitas: ${pkg.minPax} - ${pkg.maxPax} ${pkg.unitName}`;
  }

  // Calculate pricing
  const currentPax = parseInt(paxInput?.value || pkg.minPax);
  let totalAmount = 0;
  let depositAmount = 0;

  if (pkg.id === 'table') {
    totalAmount = 0;
    depositAmount = 0;
  } else if (pkg.id === 'meeting-room') {
    totalAmount = currentPax * pkg.pricePerUnit; // Rp 217.200 per pax
    depositAmount = Math.round(totalAmount * 0.50); // 50% DP
  } else if (pkg.id === 'candlelight-dinner') {
    totalAmount = pkg.pricePerUnit; // Rp 905.000 for 2 pax
    depositAmount = Math.round(totalAmount * 0.50); // Rp 452.500
  } else if (pkg.id === 'glass-house-exclusive') {
    totalAmount = pkg.pricePerUnit;
    depositAmount = pkg.depositAmount;
  }

  if (dpNoticeCard) {
    if (pkg.depositRequired) {
      dpNoticeCard.classList.remove('hidden');
      if (totalSummaryEl) totalSummaryEl.textContent = store.formatPrice(totalAmount);
      if (dpSummaryEl) dpSummaryEl.textContent = store.formatPrice(depositAmount);
    } else {
      dpNoticeCard.classList.add('hidden');
    }
  }
}

// Setup form submit & inputs
function setupReservationFormEvents() {
  const paxInput = document.getElementById('res-pax');
  if (paxInput) {
    paxInput.addEventListener('input', updateFormForSelectedPackage);
  }

  const form = document.getElementById('botania-reservation-form');
  if (form) {
    form.addEventListener('submit', handleReservationSubmit);
  }
}

// Handle Reservation Form Submit
function handleReservationSubmit(e) {
  e.preventDefault();

  const pkg = RESERVATION_TYPES.find(p => p.id === selectedPackageId);
  if (!pkg) return;

  const name = document.getElementById('res-name')?.value.trim();
  const phone = document.getElementById('res-phone')?.value.trim();
  const email = document.getElementById('res-email')?.value.trim() || 'customer@botaniacoffee.com';
  const date = document.getElementById('res-date')?.value;
  const time = document.getElementById('res-time')?.value;
  const pax = parseInt(document.getElementById('res-pax')?.value || pkg.minPax);
  const areaPreference = document.getElementById('res-area')?.value || 'Area Glass House (Paling Favorit)';
  const specialNotes = document.getElementById('res-notes')?.value.trim() || '';

  if (!name || !phone || !date || !time) {
    if (window.showToast) window.showToast('Mohon lengkapi semua data wajib pada formulir.', 'error');
    return;
  }

  // Calculate pricing & DP
  let totalAmount = 0;
  let depositAmount = 0;

  if (pkg.id === 'meeting-room') {
    totalAmount = pax * pkg.pricePerUnit;
    depositAmount = Math.round(totalAmount * 0.50);
  } else if (pkg.id === 'candlelight-dinner') {
    totalAmount = pkg.pricePerUnit;
    depositAmount = Math.round(totalAmount * 0.50);
  } else if (pkg.id === 'glass-house-exclusive') {
    totalAmount = pkg.pricePerUnit;
    depositAmount = pkg.depositAmount;
  }

  const reservationPayload = {
    customerName: name,
    customerPhone: phone,
    customerEmail: email,
    typeId: pkg.id,
    typeName: pkg.name,
    date,
    time,
    pax,
    areaPreference,
    specialNotes,
    totalAmount,
    depositAmount,
    paymentStatus: pkg.depositRequired ? "DP Lunas (QRIS ShopeePay)" : "Tanpa DP (Reguler)"
  };

  // If DP is required -> Show QRIS modal first
  if (pkg.depositRequired && depositAmount > 0) {
    openQrisModal({
      title: `Uang Muka (DP 50%) - ${pkg.name}`,
      amount: depositAmount,
      amountUSD: depositAmount / CONFIG.usdRate,
      merchant: CONFIG.qrisMerchant,
      description: `DP Reservasi ${pkg.name} atas nama ${name} (${date} jam ${time} WIB)`,
      onSuccess: () => {
        const createdRes = store.createReservation(reservationPayload);
        showReservationSuccessModal(createdRes);
      }
    });
  } else {
    // Free table reservation -> Instant confirmation
    const createdRes = store.createReservation(reservationPayload);
    showReservationSuccessModal(createdRes);
  }
}

// Show Official Reservation Confirmation Modal with direct WhatsApp Reschedule button
export function showReservationSuccessModal(reservation) {
  const modal = document.getElementById('reservation-voucher-modal');
  const content = document.getElementById('reservation-voucher-content');
  if (!modal || !content) return;

  const waUrl = store.getWhatsAppRescheduleUrl(reservation);

  content.innerHTML = `
    <div class="p-6 md:p-8">
      <div class="text-center">
        <div class="w-16 h-16 bg-emerald-100 text-emerald-800 rounded-full mx-auto flex items-center justify-center mb-3">
          <i data-lucide="check-circle" class="w-8 h-8"></i>
        </div>
        <span class="badge-gold">Reservasi Berhasil Dikonfirmasi</span>
        <h3 class="font-serif text-2xl md:text-3xl font-bold text-stone-900 mt-2">Voucher Reservasi Resmi</h3>
        <p class="text-xs text-stone-500 mt-1">Botania Coffee & Eatery • Jl. Slamet Riyadi No. 128, Sukoharjo</p>
      </div>

      <!-- Voucher Ticket Box -->
      <div class="mt-6 border-2 border-dashed border-stone-300 bg-stone-50 rounded-2xl p-5 relative overflow-hidden">
        <div class="flex items-center justify-between border-b border-stone-200 pb-3">
          <div>
            <div class="text-xs text-stone-400 font-semibold uppercase">Kode Reservasi</div>
            <div class="text-lg font-bold text-emerald-950 font-mono tracking-wider">${reservation.id}</div>
          </div>
          <div class="text-right">
            <span class="px-3 py-1 bg-emerald-800 text-white text-xs font-bold rounded-full">
              ${reservation.status}
            </span>
          </div>
        </div>

        <div class="grid grid-cols-2 gap-4 mt-3 text-xs">
          <div>
            <span class="text-stone-400 font-medium block">Nama Pemesan:</span>
            <span class="font-bold text-stone-800 text-sm">${reservation.customerName}</span>
          </div>
          <div>
            <span class="text-stone-400 font-medium block">WhatsApp:</span>
            <span class="font-bold text-stone-800">${reservation.customerPhone}</span>
          </div>
          <div>
            <span class="text-stone-400 font-medium block">Tanggal:</span>
            <span class="font-bold text-stone-800 text-sm">${reservation.date}</span>
          </div>
          <div>
            <span class="text-stone-400 font-medium block">Jam:</span>
            <span class="font-bold text-stone-800 text-sm">${reservation.time} WIB</span>
          </div>
          <div>
            <span class="text-stone-400 font-medium block">Paket / Meja:</span>
            <span class="font-bold text-emerald-900">${reservation.typeName}</span>
          </div>
          <div>
            <span class="text-stone-400 font-medium block">Jumlah Tamu:</span>
            <span class="font-bold text-stone-800">${reservation.pax} Orang</span>
          </div>
          <div class="col-span-2">
            <span class="text-stone-400 font-medium block">Preferensi Area:</span>
            <span class="font-bold text-stone-800">${reservation.areaPreference || 'Glass House'}</span>
          </div>
          ${reservation.specialNotes ? `
            <div class="col-span-2 bg-white p-2.5 rounded-xl border border-stone-200">
              <span class="text-stone-400 font-medium block">Catatan Khusus:</span>
              <span class="italic text-stone-700">${reservation.specialNotes}</span>
            </div>
          ` : ''}
          <div class="col-span-2 border-t border-stone-200 pt-2 flex justify-between font-bold text-xs">
            <span class="text-stone-600">Status Pembayaran / DP:</span>
            <span class="text-emerald-900">${reservation.paymentStatus} ${reservation.depositAmount > 0 ? `(${store.formatPrice(reservation.depositAmount)})` : ''}</span>
          </div>
        </div>
      </div>

      <!-- WhatsApp Policy Callout Box -->
      <div class="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-3">
        <i data-lucide="message-circle" class="w-5 h-5 text-emerald-700 shrink-0 mt-0.5"></i>
        <div>
          <strong class="font-bold text-emerald-900 block mb-1">Perubahan Jadwal atau Pembatalan:</strong>
          Ingin mengubah tanggal atau jam kedatangan? Klik tombol hijau di bawah untuk menghubungi admin Botania di WhatsApp (<strong class="font-mono">0851-5620-4526</strong>). Pesan konfirmasi sudah terisi otomatis dengan rincian reservasi Anda.
        </div>
      </div>

      <!-- Action Buttons -->
      <div class="mt-6 flex flex-col sm:flex-row gap-3">
        <a 
          href="${waUrl}" 
          target="_blank" 
          rel="noopener noreferrer" 
          class="btn-whatsapp flex-1 py-3 text-xs font-bold text-center"
        >
          <i data-lucide="message-square" class="w-4 h-4"></i>
          Ubah Jadwal via WhatsApp (0851-5620-4526)
        </a>

        <button 
          type="button" 
          class="px-6 py-3 bg-stone-200 hover:bg-stone-300 text-stone-800 text-xs font-semibold rounded-full transition"
          onclick="window.closeReservationVoucherModal()"
        >
          Selesai
        </button>
      </div>
    </div>
  `;

  window.closeReservationVoucherModal = () => {
    modal.classList.add('hidden');
  };

  modal.classList.remove('hidden');
  if (window.lucide) window.lucide.createIcons();
}
