// ==========================================
// BOTANIA STATE & STORAGE MANAGEMENT
// ==========================================

import {
  CONFIG,
  MENU_ITEMS,
  RESERVATION_TYPES,
  INITIAL_RESERVATIONS,
  INITIAL_ORDERS,
  PROMOS_EVENTS,
  formatIDR,
  formatUSD
} from './data.js';

class Store {
  constructor() {
    this.STORAGE_KEYS = {
      CART: 'botania_cart',
      USER: 'botania_user',
      RESERVATIONS: 'botania_reservations',
      ORDERS: 'botania_orders',
      MENU: 'botania_menu',
      CURRENCY: 'botania_currency',
      ACTIVE_ROLE: 'botania_active_role' // 'customer' or 'admin'
    };

    this.init();
  }

  init() {
    // Initialize or load Menu
    const savedMenu = localStorage.getItem(this.STORAGE_KEYS.MENU);
    this.menu = savedMenu ? JSON.parse(savedMenu) : [...MENU_ITEMS];

    // Initialize or load Reservations
    const savedRes = localStorage.getItem(this.STORAGE_KEYS.RESERVATIONS);
    this.reservations = savedRes ? JSON.parse(savedRes) : [...INITIAL_RESERVATIONS];

    // Initialize or load Orders
    const savedOrders = localStorage.getItem(this.STORAGE_KEYS.ORDERS);
    this.orders = savedOrders ? JSON.parse(savedOrders) : [...INITIAL_ORDERS];

    // Initialize or load Cart
    const savedCart = localStorage.getItem(this.STORAGE_KEYS.CART);
    this.cart = savedCart ? JSON.parse(savedCart) : [];

    // Initialize or load User
    const savedUser = localStorage.getItem(this.STORAGE_KEYS.USER);
    this.user = savedUser
      ? JSON.parse(savedUser)
      : {
          name: "Guest Pelanggan",
          phone: "08123456789",
          email: "guest@botaniacoffee.com",
          isLoggedIn: false
        };

    // Currency mode: 'IDR' (default) or 'USD'
    this.currency = localStorage.getItem(this.STORAGE_KEYS.CURRENCY) || 'IDR';

    // Active Role: 'customer' or 'admin'
    this.activeRole = localStorage.getItem(this.STORAGE_KEYS.ACTIVE_ROLE) || 'customer';

    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter(l => l !== listener);
    };
  }

  notify(event, data) {
    this.listeners.forEach(fn => fn(event, data));
  }

  // Currency
  setCurrency(curr) {
    this.currency = curr;
    localStorage.setItem(this.STORAGE_KEYS.CURRENCY, curr);
    this.notify('currency_changed', curr);
  }

  formatPrice(idrAmount, usdAmount = null) {
    if (usdAmount === null) {
      usdAmount = idrAmount / CONFIG.usdRate;
    }
    if (this.currency === 'USD') {
      return `${formatUSD(usdAmount)} (${formatIDR(idrAmount)})`;
    }
    return `${formatIDR(idrAmount)} (${formatUSD(usdAmount)})`;
  }

  // Role
  setActiveRole(role) {
    this.activeRole = role;
    localStorage.setItem(this.STORAGE_KEYS.ACTIVE_ROLE, role);
    this.notify('role_changed', role);
  }

  // User
  login(name, phone, email) {
    this.user = {
      name: name || "Tamu Terhormat",
      phone: phone || "0821xxxxxxxx",
      email: email || "customer@botania.id",
      isLoggedIn: true
    };
    localStorage.setItem(this.STORAGE_KEYS.USER, JSON.stringify(this.user));
    this.notify('user_changed', this.user);
  }

  logout() {
    this.user = {
      name: "Guest Pelanggan",
      phone: "",
      email: "",
      isLoggedIn: false
    };
    localStorage.removeItem(this.STORAGE_KEYS.USER);
    this.notify('user_changed', this.user);
  }

  // Cart Operations
  addToCart(item, qty = 1, notes = "") {
    const existingIndex = this.cart.findIndex(
      ci => ci.id === item.id && (ci.notes || "") === (notes || "")
    );

    if (existingIndex > -1) {
      this.cart[existingIndex].qty += qty;
    } else {
      this.cart.push({
        id: item.id,
        name: item.name,
        category: item.category,
        idrPrice: item.idrPrice,
        usdPrice: item.usdPrice,
        image: item.image,
        qty: qty,
        notes: notes || ""
      });
    }

    this.saveCart();
    this.notify('cart_updated', this.cart);
  }

  updateCartQty(index, qty) {
    if (index >= 0 && index < this.cart.length) {
      if (qty <= 0) {
        this.cart.splice(index, 1);
      } else {
        this.cart[index].qty = qty;
      }
      this.saveCart();
      this.notify('cart_updated', this.cart);
    }
  }

  removeFromCart(index) {
    if (index >= 0 && index < this.cart.length) {
      this.cart.splice(index, 1);
      this.saveCart();
      this.notify('cart_updated', this.cart);
    }
  }

  clearCart() {
    this.cart = [];
    this.saveCart();
    this.notify('cart_updated', this.cart);
  }

  saveCart() {
    localStorage.setItem(this.STORAGE_KEYS.CART, JSON.stringify(this.cart));
  }

  getCartCount() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }

  getCartSubtotal() {
    return this.cart.reduce((sum, item) => sum + item.idrPrice * item.qty, 0);
  }

  getCartTotals() {
    const subtotal = this.getCartSubtotal();
    const taxAndService = Math.round(subtotal * 0.10); // 10% PB1 & service
    const total = subtotal + taxAndService;
    const totalUSD = total / CONFIG.usdRate;
    return { subtotal, taxAndService, total, totalUSD };
  }

  // Orders
  createOrder(orderData) {
    const newOrder = {
      id: `ORD-BOT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      orderStatus: "Menunggu Diproses",
      paymentStatus: "Lunas (QRIS ShopeePay)",
      ...orderData
    };

    this.orders.unshift(newOrder);
    localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(this.orders));
    this.clearCart();
    this.notify('orders_updated', this.orders);
    return newOrder;
  }

  updateOrderStatus(orderId, newStatus) {
    const order = this.orders.find(o => o.id === orderId);
    if (order) {
      order.orderStatus = newStatus;
      localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(this.orders));
      this.notify('orders_updated', this.orders);
    }
  }

  // Reservations
  createReservation(resData) {
    const newReservation = {
      id: `RES-BOT-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: "Dikonfirmasi",
      ...resData
    };

    this.reservations.unshift(newReservation);
    localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations));
    this.notify('reservations_updated', this.reservations);
    return newReservation;
  }

  updateReservationSchedule(resId, newDate, newTime, newPax = null, adminNotes = "") {
    const res = this.reservations.find(r => r.id === resId);
    if (res) {
      res.date = newDate;
      res.time = newTime;
      if (newPax) res.pax = parseInt(newPax);
      if (adminNotes) res.adminNotes = adminNotes;
      res.status = "Jadwal Diubah (Dikonfirmasi)";
      res.lastUpdated = new Date().toISOString().replace('T', ' ').substring(0, 16);
      localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations));
      this.notify('reservations_updated', this.reservations);
      return res;
    }
    return null;
  }

  updateReservationStatus(resId, newStatus) {
    const res = this.reservations.find(r => r.id === resId);
    if (res) {
      res.status = newStatus;
      res.lastUpdated = new Date().toISOString().replace('T', ' ').substring(0, 16);
      localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations));
      this.notify('reservations_updated', this.reservations);
      return res;
    }
    return null;
  }

  deleteReservation(resId) {
    this.reservations = this.reservations.filter(r => r.id !== resId);
    localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations));
    this.notify('reservations_updated', this.reservations);
  }

  // Menu Management for Admin
  addMenuItem(item) {
    const newItem = {
      id: `custom-${Date.now()}`,
      usdPrice: parseFloat((item.idrPrice / CONFIG.usdRate).toFixed(2)),
      prepTime: "10 mins",
      isAvailable: true,
      ...item
    };
    this.menu.push(newItem);
    localStorage.setItem(this.STORAGE_KEYS.MENU, JSON.stringify(this.menu));
    this.notify('menu_updated', this.menu);
    return newItem;
  }

  updateMenuItem(itemId, updatedFields) {
    const item = this.menu.find(m => m.id === itemId);
    if (item) {
      Object.assign(item, updatedFields);
      if (updatedFields.idrPrice) {
        item.usdPrice = parseFloat((item.idrPrice / CONFIG.usdRate).toFixed(2));
      }
      localStorage.setItem(this.STORAGE_KEYS.MENU, JSON.stringify(this.menu));
      this.notify('menu_updated', this.menu);
    }
  }

  toggleMenuItemAvailability(itemId) {
    const item = this.menu.find(m => m.id === itemId);
    if (item) {
      item.isAvailable = item.isAvailable === false ? true : false;
      localStorage.setItem(this.STORAGE_KEYS.MENU, JSON.stringify(this.menu));
      this.notify('menu_updated', this.menu);
    }
  }

  deleteMenuItem(itemId) {
    this.menu = this.menu.filter(m => m.id !== itemId);
    localStorage.setItem(this.STORAGE_KEYS.MENU, JSON.stringify(this.menu));
    this.notify('menu_updated', this.menu);
  }

  // Build WhatsApp Reschedule Link
  getWhatsAppRescheduleUrl(reservation) {
    const text = encodeURIComponent(
      `Halo Admin Botania Coffee & Eatery,\n\n` +
      `Saya ingin konfirmasi / meminta *Perubahan Jadwal* untuk reservasi saya dengan rincian berikut:\n\n` +
      `📋 *Kode Reservasi*: ${reservation.id}\n` +
      `👤 *Nama*: ${reservation.customerName}\n` +
      `📱 *No. Kontak*: ${reservation.customerPhone || '-'}\n` +
      `🏛 *Tipe Reservasi*: ${reservation.typeName}\n` +
      `📅 *Tanggal Saat Ini*: ${reservation.date}\n` +
      `⏰ *Jam Saat Ini*: ${reservation.time} WIB\n` +
      `👥 *Jumlah Tamu*: ${reservation.pax} Pax\n\n` +
      `🔄 *Rencana Jadwal Baru Yang Diinginkan*:\n` +
      `• Tanggal Baru: [Tulis Tanggal Baru Di Sini]\n` +
      `• Jam Baru: [Tulis Jam Baru Di Sini]\n` +
      `• Alasan / Catatan Tambahan: [Tulis Di Sini]\n\n` +
      `Mohon dibantu konfirmasi ketersediaan meja/ruangannya dan diperbarui di dashboard Botania. Terima kasih banyak!`
    );

    return `https://wa.me/${CONFIG.adminPhoneIntl}?text=${text}`;
  }

  // Build WhatsApp Direct Order Link
  getWhatsAppOrderUrl(order) {
    const itemsText = order.items.map((it, idx) => {
      const noteStr = it.notes ? ` (Catatan: "${it.notes}")` : '';
      return `${idx + 1}. *${it.qty}x ${it.name}* - ${formatIDR(it.idrPrice * it.qty)}${noteStr}`;
    }).join('\n');

    const locationText = order.orderType === 'dine-in'
      ? `🏛 *Dine-In (Di Kafe)* - Nomor Meja: *${order.tableNo}*`
      : `🛍 *Takeaway (Bungkus)* - Estimasi Jam Ambil: *${order.pickupTime}*`;

    const text = encodeURIComponent(
      `Halo Admin Botania Coffee & Eatery,\n` +
      `Saya ingin konfirmasi dan mengirimkan *Pesanan F&B* saya:\n\n` +
      `📋 *Kode Pesanan*: ${order.id}\n` +
      `👤 *Nama Pemesan*: ${order.customerName}\n` +
      `📱 *No. WhatsApp*: ${order.customerPhone || '-'}\n` +
      `${locationText}\n\n` +
      `🍽 *Rincian Menu Pesanan*:\n` +
      `${itemsText}\n\n` +
      `💵 *Subtotal*: ${formatIDR(order.subtotal)}\n` +
      `🧾 *PB1 & Layanan (10%)*: ${formatIDR(order.taxAndService)}\n` +
      `💰 *Total Pembayaran*: *${formatIDR(order.total)}* (${formatUSD(order.total / CONFIG.usdRate)})\n` +
      `💳 *Metode Pembayaran*: QRIS (ShopeePay) / Kasir\n\n` +
      `Mohon segera dikonfirmasi dan diproses oleh barista/dapur Botania. Terima kasih banyak!`
    );

    return `https://wa.me/${CONFIG.adminPhoneIntl}?text=${text}`;
  }
}

export const store = new Store();
