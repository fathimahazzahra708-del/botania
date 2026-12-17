// ==========================================
// BOTANIA COFFEE & EATERY - MASTER DATA
// ==========================================

export const CONFIG = {
  brandName: "Botania Coffee & Eatery",
  tagline: "Timeless Calm Inside",
  concept: "Kafe & Restoran Premium bernuansa Glass House & Botanical Garden di Sukoharjo / Solo Raya",
  address: "Jl. Slamet Riyadi No. 128, Sukoharjo, Jawa Tengah (Solo Raya)",
  mapCoordinates: { lat: -7.6812, lng: 110.8358 },
  adminPhone: "085156204526",
  adminPhoneIntl: "6285156204526",
  adminPhoneDisplay: "0851-5620-4526",
  openingHours: "Setiap Hari: 10.00 – 22.00 WIB",
  openingHourStart: 10,
  openingHourEnd: 22,
  usdRate: 18100, // Rp 18.100 per 1 USD
  qrisMerchant: "Botania Coffee & Eatery (ShopeePay / QRIS Nasional)",
  qrisNmid: "ID1020268840912"
};

// Formatter helpers
export const formatIDR = (amount) => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatUSD = (amount) => {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  }).format(amount);
};

export const formatPriceDual = (usdPrice, idrPrice) => {
  return `${formatIDR(idrPrice)} (${formatUSD(usdPrice)})`;
};

// Menu Categories
export const CATEGORIES = [
  { id: "all", name: "Semua Menu", icon: "utensils" },
  { id: "signature-coffee", name: "Signature Coffee", icon: "coffee" },
  { id: "tea-noncoffee", name: "Tea & Non-Coffee", icon: "cup-soda" },
  { id: "pastry-snack", name: "Pastry & Snack", icon: "croissant" },
  { id: "main-course", name: "Main Course", icon: "beef" },
  { id: "dessert", name: "Dessert", icon: "cake" },
  { id: "bundles", name: "Paket & Daily Specials", icon: "sparkles" }
];

// Product Catalog
export const MENU_ITEMS = [
  // --- Signature Coffee ($4.00 = Rp 72.400) ---
  {
    id: "sc-01",
    name: "Botania Botanical Latte",
    category: "signature-coffee",
    usdPrice: 4.00,
    idrPrice: 72400,
    badge: "Chef's Signature",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop",
    desc: "Espresso Sukoharjo Highland dengan oat milk lembut, sentuhan ekstrak pandan wangi alami dan madu hutan liar, dihiasi edible botanical petals.",
    ingredients: ["Arabica Highland Sukoharjo", "Barista Oat Milk", "Organic Forest Honey", "Natural Pandan Extract", "Edible Flowers"],
    calories: "180 kcal",
    prepTime: "5-7 mins"
  },
  {
    id: "sc-02",
    name: "Smoked Vanilla Cold Brew",
    category: "signature-coffee",
    usdPrice: 4.00,
    idrPrice: 72400,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?q=80&w=800&auto=format&fit=crop",
    desc: "Cold brew 16 jam ekstraksi lambat dengan biji kopi single origin, infused smoked vanilla pod Madagaskar, disajikan dengan kristal es murni.",
    ingredients: ["16-hr Cold Brew Arabica", "Smoked Madagascar Vanilla", "Clarified Sugar Cane", "Crystal Ice Block"],
    calories: "60 kcal",
    prepTime: "3-5 mins"
  },
  {
    id: "sc-03",
    name: "Sukoharjo Aren Macchiato",
    category: "signature-coffee",
    usdPrice: 4.00,
    idrPrice: 72400,
    badge: "Local Heritage",
    image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=800&auto=format&fit=crop",
    desc: "Double ristretto dipadukan dengan gula aren organik khas petani Sukoharjo dan microfoam susu segar yang velvety.",
    ingredients: ["Double Ristretto", "Fresh Farm Milk", "Organic Sukoharjo Palm Sugar", "Touch of Sea Salt"],
    calories: "195 kcal",
    prepTime: "5 mins"
  },
  {
    id: "sc-04",
    name: "Pandan Coconut Espresso Tonic",
    category: "signature-coffee",
    usdPrice: 4.00,
    idrPrice: 72400,
    badge: "Trending",
    image: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop",
    desc: "Kombinasi menyegarkan air kelapa muda segar, tonik botanical artisan, reduksi pandan suji, dan float double espresso.",
    ingredients: ["Pure Coconut Water", "Artisan Tonic Water", "Pandan Reduction", "Double Shot Espresso"],
    calories: "110 kcal",
    prepTime: "4 mins"
  },

  // --- Tea & Non-Coffee ($3.50 = Rp 63.350) ---
  {
    id: "tn-01",
    name: "Hibiscus Rose Glass House Tea",
    category: "tea-noncoffee",
    usdPrice: 3.50,
    idrPrice: 63350,
    badge: "Signature Tea",
    image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=800&auto=format&fit=crop",
    desc: "Infusi bunga rosella organik dan kelopak mawar merah Sukoharjo dengan aroma vanila Perancis. Kaya antioksidan dan menyegarkan.",
    ingredients: ["Organic Hibiscus", "Red Rose Petals", "French Vanilla Undertone", "Clover Honey on side"],
    calories: "45 kcal",
    prepTime: "6 mins"
  },
  {
    id: "tn-02",
    name: "Earl Grey Lavender Mist",
    category: "tea-noncoffee",
    usdPrice: 3.50,
    idrPrice: 63350,
    badge: "Calming",
    image: "https://images.unsplash.com/photo-1597481499750-3e6b22637e12?q=80&w=800&auto=format&fit=crop",
    desc: "Teh hitam imperial bergamot Italia berpadu dengan kuncup lavender Perancis kering dan steamed milk yang lembut menenangkan.",
    ingredients: ["Imperial Black Tea", "Italian Bergamot", "French Dried Lavender", "Silky Steamed Milk"],
    calories: "140 kcal",
    prepTime: "5 mins"
  },
  {
    id: "tn-03",
    name: "Matcha Blossom Cloud",
    category: "tea-noncoffee",
    usdPrice: 3.50,
    idrPrice: 63350,
    badge: "Premium Matcha",
    image: "https://images.unsplash.com/photo-1536256263959-770b48d82b0a?q=80&w=800&auto=format&fit=crop",
    desc: "Matcha ceremonial grade asal Uji Kyoto, disajikan dengan fresh milk dan topping cold-whipped jasmine cream yang selembut awan.",
    ingredients: ["Uji Ceremonial Matcha", "Fresh Dairy / Soy Milk", "Cold Whipped Jasmine Cream"],
    calories: "170 kcal",
    prepTime: "6 mins"
  },
  {
    id: "tn-04",
    name: "Yuzu Osmanthus Sparkling",
    category: "tea-noncoffee",
    usdPrice: 3.50,
    idrPrice: 63350,
    badge: "Refreshing",
    image: "https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop",
    desc: "Puree buah yuzu Jepang yang sitrus dan segar dipadukan dengan bunga osmanthus emas dan soda botanical dingin.",
    ingredients: ["Japanese Yuzu Puree", "Golden Osmanthus Tea", "Sparkling Water", "Mint Leaves"],
    calories: "85 kcal",
    prepTime: "4 mins"
  },

  // --- Pastry & Snack ($3.00 = Rp 54.300) ---
  {
    id: "ps-01",
    name: "Artisan Almond Butter Croissant",
    category: "pastry-snack",
    usdPrice: 3.00,
    idrPrice: 54300,
    badge: "Fresh Baked",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=800&auto=format&fit=crop",
    desc: "Croissant mentega Perancis dipanggang ganda, diisi krim frangipane almond manis lembut dan ditaburi irisan almond panggang renyah.",
    ingredients: ["French AOP Butter", "Almond Frangipane", "Toasted Almond Flakes", "Powdered Sugar"],
    calories: "340 kcal",
    prepTime: "Hangat dlm 3 mins"
  },
  {
    id: "ps-02",
    name: "Pistachio Pain au Chocolat",
    category: "pastry-snack",
    usdPrice: 3.00,
    idrPrice: 54300,
    badge: "Favorite",
    image: "https://images.unsplash.com/photo-1623334044303-241021148842?q=80&w=800&auto=format&fit=crop",
    desc: "Pastry renyah berlapis dengan isian 2 batang cokelat Valrhona 70% dan pasta pistachio Sicilia murni yang gurih harum.",
    ingredients: ["Valrhona 70% Dark Chocolate", "Sicilian Pistachio Paste", "Flaky Laminated Dough"],
    calories: "360 kcal",
    prepTime: "Hangat dlm 3 mins"
  },
  {
    id: "ps-03",
    name: "Truffle Wild Mushroom Danish",
    category: "pastry-snack",
    usdPrice: 3.00,
    idrPrice: 54300,
    badge: "Savory Snack",
    image: "https://images.unsplash.com/photo-1608198093002-ad4e005484ec?q=80&w=800&auto=format&fit=crop",
    desc: "Danish gurih dengan saus cream cheese bawang putih, tumisan jamur portobello & shimeji, serta semerbak minyak truffle putih.",
    ingredients: ["Portobello & Shimeji Mushrooms", "Garlic Herb Cream Cheese", "White Truffle Oil", "Crisp Puff Pastry"],
    calories: "290 kcal",
    prepTime: "Hangat dlm 4 mins"
  },
  {
    id: "ps-04",
    name: "Truffle Parmesan Hand-Cut Fries",
    category: "pastry-snack",
    usdPrice: 3.00,
    idrPrice: 54300,
    badge: "Platter Snack",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=800&auto=format&fit=crop",
    desc: "Kentang goreng renyah bumbu rosemary, parutan keju Grana Padano melimpah, dan aroma white truffle oil disajikan dengan truffle aioli.",
    ingredients: ["Russet Potato", "White Truffle Oil", "Grana Padano Cheese", "Fresh Parsley", "House Truffle Aioli"],
    calories: "320 kcal",
    prepTime: "8 mins"
  },

  // --- Dessert ($5.00 = Rp 90.500) ---
  {
    id: "ds-01",
    name: "Matcha Basque Burnt Cheesecake",
    category: "dessert",
    usdPrice: 5.00,
    idrPrice: 90500,
    badge: "Best Seller",
    image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=800&auto=format&fit=crop",
    desc: "Cheesecake Spanyol berkulit karamel bakar dengan bagian tengah yang meleleh creamy, menggunakan matcha murni Uji Kyoto dan selai raspberry asam segar.",
    ingredients: ["Philadelphia Cream Cheese", "Uji Kyoto Matcha", "Heavy Cream", "Fresh Raspberry Coulis"],
    calories: "410 kcal",
    prepTime: "Siap Saji"
  },
  {
    id: "ds-02",
    name: "Valrhona Lava Cake with Vanilla Gelato",
    category: "dessert",
    usdPrice: 5.00,
    idrPrice: 90500,
    badge: "Warm & Rich",
    image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=800&auto=format&fit=crop",
    desc: "Kue cokelat hangat dengan lelehan cokelat hitam Valrhona Prancis di bagian tengah, dipadukan dengan gelato biji vanila Madagaskar dingin.",
    ingredients: ["Valrhona 70% Chocolate", "Madagascar Vanilla Bean Gelato", "Cocoa Tuile Crisp", "Sea Salt Flakes"],
    calories: "480 kcal",
    prepTime: "10 mins"
  },
  {
    id: "ds-03",
    name: "Botanical Berry Pavlova",
    category: "dessert",
    usdPrice: 5.00,
    idrPrice: 90500,
    badge: "Aesthetic",
    image: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?q=80&w=800&auto=format&fit=crop",
    desc: "Cangkang meringue renyah lembut marshmallow di dalam, curd markisa asam segar, krim kocok chantilly, buah beri segar, dan mint liar.",
    ingredients: ["Crisp Meringue", "Passionfruit Curd", "Chantilly Cream", "Fresh Strawberries & Blackberries", "Mint"],
    calories: "280 kcal",
    prepTime: "5 mins"
  },

  // --- Main Course ($8.00 = Rp 144.800) ---
  {
    id: "mc-01",
    name: "Beef Short Ribs Mee Sua",
    category: "main-course",
    usdPrice: 8.00,
    idrPrice: 144800,
    badge: "Must Try (Signature)",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=800&auto=format&fit=crop",
    desc: "Iga sapi Australia yang di-braise perlahan selama 12 jam hingga super empuk, disajikan di atas mie sua lembut, kuah kaldu rempah herbal aromatik, bok choy renyah, dan chili oil bawang putih renyah khas Botania.",
    ingredients: ["12-hr Braised Australian Short Ribs", "Artisanal Mee Sua Noodles", "Aromatic Herbal Bone Broth", "Bok Choy", "Crispy Garlic Chili Oil"],
    calories: "620 kcal",
    prepTime: "12-15 mins"
  },
  {
    id: "mc-02",
    name: "Pan-Seared Tasmanian Salmon",
    category: "main-course",
    usdPrice: 8.00,
    idrPrice: 144800,
    badge: "Healthy & Premium",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=800&auto=format&fit=crop",
    desc: "Fillet salmon Tasmania kulit garing dengan daging juicy lembut, saus krim lemon dill segar, baby asparagus panggang, dan mashed potato ungu.",
    ingredients: ["Tasmanian Salmon Fillet", "Lemon Dill Cream Sauce", "Grilled Baby Asparagus", "Velvety Potato Mash"],
    calories: "540 kcal",
    prepTime: "15 mins"
  },
  {
    id: "mc-03",
    name: "Botania Wagyu Truffle Rice Bowl",
    category: "main-course",
    usdPrice: 8.00,
    idrPrice: 144800,
    badge: "Top Rated",
    image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
    desc: "Irisan daging sapi Wagyu Australia MB7+ ditumis dengan saus tare truffle, telur onsen lumer, jamur shimeji, dan daun bawang di atas nasi pulen hangat.",
    ingredients: ["Australian Wagyu MB7+", "Onsen Tamago Egg", "Truffle Shoyu Tare", "Shimeji Mushrooms", "Japonica Rice"],
    calories: "650 kcal",
    prepTime: "12 mins"
  },
  {
    id: "mc-04",
    name: "Nasi Campur Bebek Crispy Sukoharjo",
    category: "main-course",
    usdPrice: 8.00,
    idrPrice: 144800,
    badge: "Nusantara Heritage",
    image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=800&auto=format&fit=crop",
    desc: "Bebek rempah lokal Sukoharjo goreng renyah kering di luar lembut di dalam, urap sayur bunga kecombrang, sambal matah Bali & sambal korek khas Solo Raya.",
    ingredients: ["Crispy Heritage Spiced Duck", "Urap Kecombrang", "Sambal Matah & Sambal Korek Solo", "Nasi Pandan Wangi", "Rempeyek Kacang"],
    calories: "710 kcal",
    prepTime: "15 mins"
  },

  // --- Bundles & Daily Specials ---
  {
    id: "bd-01",
    name: "Paket Mornings Sunny Side-Up",
    category: "bundles",
    usdPrice: 6.00,
    idrPrice: 108600,
    badge: "Daily Promo (10.00 - 13.00)",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
    desc: "Paket pagi hangat di Glass House: 1 Signature Coffee pilihan Anda (Latte/Cold Brew/Aren) dipasangkan dengan 1 Pastry mentega hangat (Almond Croissant/Pain au Chocolat). Lebih hemat 20%!",
    ingredients: ["1 Signature Coffee of Choice", "1 Artisan Warm Pastry of Choice"],
    calories: "520 kcal",
    prepTime: "5 mins"
  },
  {
    id: "bd-02",
    name: "Glass House Sunset High Tea (2 Pax)",
    category: "bundles",
    usdPrice: 15.00,
    idrPrice: 271500,
    badge: "Special Afternoon",
    image: "https://images.unsplash.com/photo-1544787219-7f47ccb76574?q=80&w=800&auto=format&fit=crop",
    desc: "Set sore santai untuk 2 orang: 2 Artisan Tea pot, 2 mini Basque cheesecake, 2 almond croissant, dan 4 canapes savory di area taman glass house.",
    ingredients: ["2 Artisan Tea Pots", "2 Mini Cheesecakes", "2 Croissants", "4 Savory Canapes"],
    calories: "780 kcal (set)",
    prepTime: "10 mins"
  }
];

// Service & Reservation Packages
export const RESERVATION_TYPES = [
  {
    id: "table",
    name: "Reservasi Meja Reguler",
    tag: "Dine-In Santai",
    badge: "Free Booking",
    pricePerUnit: 0,
    usdPricePerUnit: 0,
    priceLabel: "Tanpa DP (Min order di lokasi)",
    depositRequired: false,
    depositAmount: 0,
    minPax: 1,
    maxPax: 15,
    unitName: "orang",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
    desc: "Reservasi meja bersantap di area Glass House, Indoor Garden, atau AC Smoking Lounge. Cocok untuk sarapan, makan siang, atau nongkrong sore santai.",
    features: [
      "Pilihan area: Glass House, Taman Indoor, atau AC Smoking",
      "Kenyamanan terjamin tanpa antre saat jam sibuk",
      "Waktu bersantap fleksibel (10.00 – 22.00 WIB)",
      "Wi-Fi cepat & colokan listrik di setiap meja"
    ]
  },
  {
    id: "meeting-room",
    name: "Paket Meeting Room (VIP Suite)",
    tag: "Bisnis & Eksekutif",
    badge: "$12.00 / Rp 217.200 per orang",
    pricePerUnit: 217200,
    usdPricePerUnit: 12.00,
    priceLabel: "Rp 217.200 ($12.00) / orang",
    depositRequired: true,
    depositPercent: 50,
    depositAmountPerUnit: 108600, // 50% DP per pax
    minPax: 4,
    maxPax: 20,
    unitName: "orang",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    desc: "Ruang meeting ber-AC private yang tenang dan representatif untuk presentasi bisnis, rapat dewan direksi, atau jamuan klien premium.",
    features: [
      "Smart TV 65” 4K / Proyektor Wireless & Laser pointer",
      "Papan tulis kaca & presentation kit",
      "Koneksi internet dedicated fiber optic 100 Mbps",
      "1x Coffee Break (Kopi Botania + 2 Artisan Pastries per orang)",
      "Free flow mineral water & infused fruit water",
      "Layanan pramusaji khusus meeting"
    ]
  },
  {
    id: "candlelight-dinner",
    name: "Paket Candlelight Dinner (2 Orang)",
    tag: "Romantic & Exclusive",
    badge: "$50.00 / Rp 905.000 per paket",
    pricePerUnit: 905000,
    usdPricePerUnit: 50.00,
    priceLabel: "Rp 905.000 ($50.00) / pasangan (2 orang)",
    depositRequired: true,
    depositPercent: 50,
    depositAmount: 452500, // 50% DP
    minPax: 2,
    maxPax: 2,
    unitName: "pasangan",
    image: "https://images.unsplash.com/photo-1544161515-4ab6ce6db874?q=80&w=800&auto=format&fit=crop",
    desc: "Pengalaman makan malam romantis tak terlupakan di dalam Glass House bertabur tanaman hijau dengan dekorasi bunga segar, lilin aromaterapi, dan set menu 4 hidangan curated.",
    features: [
      "Meja privat dekorasi premium dengan bunga segar & chandelier lilin",
      "Kartu ucapan personalisasi (Anniversary / Birthday / Proposal)",
      "4-Course Set Menu untuk 2 orang (Appetizer, Soup, Premium Main Course, Dessert)",
      "2x Signature Mocktail / Botanical Wine-Alternative",
      "Latar musik acoustic jazz romantis yang syahdu",
      "Free dokumentasi foto kenangan oleh staf Botania"
    ]
  },
  {
    id: "glass-house-exclusive",
    name: "Glass House Private Gathering",
    tag: "Event & Komunitas",
    badge: "Custom Event",
    pricePerUnit: 3500000,
    usdPricePerUnit: 193.37,
    priceLabel: "Mulai Rp 3.500.000 (Hubungi Admin)",
    depositRequired: true,
    depositAmount: 1000000,
    minPax: 15,
    maxPax: 50,
    unitName: "acara",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?q=80&w=800&auto=format&fit=crop",
    desc: "Sewa eksklusif seluruh area Glass House untuk acara privat seperti bridal shower, arisan keluarga mapan, peluncuran produk, atau gathering komunitas.",
    features: [
      "Akses eksklusif area Glass House selama 4 jam",
      "Sound system & mikrofon wireless",
      "Penataan meja & dekorasi botanical banquet",
      "Paket prasmanan / canape kustomisasi chef"
    ]
  }
];

// Spaces & Facilities for Gallery
export const SPACES_FACILITIES = [
  {
    id: "sp-glasshouse",
    category: "glass-house",
    name: "The Glass House Sanctuary",
    tagline: "Cahaya Alami & Ketenangan Abadi",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1000&auto=format&fit=crop",
    desc: "Struktur arsitektur kaca penuh dengan kanopi tanaman paku raksasa, monstera, dan tanaman gantung. Memberikan sensasi bersantap di tengah rumah kaca Eropa dengan pencahayaan alami yang mempesona dari pagi hingga senja.",
    features: ["Pencahayaan Alami 360°", "Pendingin Udara Sejuk Tersembunyi", "Kapasitas 60 Kursi", "Suasana Fotogenik"]
  },
  {
    id: "sp-indoor-garden",
    category: "indoor-garden",
    name: "Indoor Botanical Courtyard",
    tagline: "Oase Hijau di Tengah Ruang Makan",
    image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=1000&auto=format&fit=crop",
    desc: "Ruang makan utama yang dikelilingi pohon ficus mini, dinding hijau pakis, dan kolam air gemericik lembut yang meredam kebisingan luar. Tempat ideal untuk makan siang keluarga mapan.",
    features: ["Gemericik Air Tenang", "Sofa Beludru Nyaman", "Meja Kayu Jati Solid", "Area Non-Smoking Higienis"]
  },
  {
    id: "sp-meeting-room",
    category: "meeting-room",
    name: "Executive Botanical Meeting Suite",
    tagline: "Privasi & Produktivitas Maksimal",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1000&auto=format&fit=crop",
    desc: "Ruangan privat kedap suara berkapasitas hingga 20 orang. Didesain dengan material akustik elegan berpadu aksen kayu dan tanaman hias untuk menjaga kesegaran pikiran saat rapat intensif.",
    features: ["Kedap Suara 45 dB", "Smart 4K TV & Video Conf", "Dedicated Coffee Service", "Whiteboard Kaca Magnetik"]
  },
  {
    id: "sp-ac-smoking",
    category: "smoking-area",
    name: "Glass AC Smoking Lounge",
    tagline: "Merokok Nyaman Tanpa Gerah",
    image: "https://images.unsplash.com/photo-1559925393-8be0ec4767c8?q=80&w=1000&auto=format&fit=crop",
    desc: "Ruang khusus terpisah dengan partisi kaca ganda dan sistem sirkulasi udara bertekanan negatif + filter karbon HEPA. Dingin, ber-AC, wangi, dan tidak mencemari area makan keluarga.",
    features: ["Sistem Sirkulasi Udara HEPA", "Ber-AC Sejuk 21°C", "Sofa Kulit Klasik", "Terpisah Total Dari Area Makan"]
  },
  {
    id: "sp-parking",
    category: "parking",
    name: "Spacious Parking & VIP Valet",
    tagline: "Akses Mudah & Keamanan Terjaga",
    image: "https://images.unsplash.com/photo-1590674899484-d5640e854abe?q=80&w=1000&auto=format&fit=crop",
    desc: "Kawasan parkir luas dengan paving block ramah lingkungan, mampu menampung lebih dari 50 mobil dan 80 sepeda motor. Tersedia layanan VIP Valet gratis untuk tamu reservasi.",
    features: ["Kapasitas 50+ Mobil & 80+ Motor", "Petugas Keamanan & CCTV 24 Jam", "Layanan VIP Valet Gratis", "Akses Kursi Roda Ramah Difabel"]
  }
];

// Promos & Themed Events
export const PROMOS_EVENTS = [
  {
    id: "ev-01",
    type: "event",
    title: "Back to 90’s Nostalgic Acoustic Night",
    date: "Setiap Sabtu Malam | 19.30 – 21.30 WIB",
    badge: "Live Event Khusus",
    image: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=800&auto=format&fit=crop",
    desc: "Bernostalgia bersama alunan lagu-lagu hits era 90-an yang dibawakan secara live acoustic di tengah hangatnya Glass House. Ditemani mocktail vintage spesial dan suasana malam temaram.",
    actionText: "Reservasi Meja Malam Minggu",
    targetType: "table"
  },
  {
    id: "pr-01",
    type: "promo",
    title: "Mornings Sunny Side-Up Combo",
    date: "Berlaku Setiap Hari | 10.00 – 13.00 WIB",
    badge: "Daily Signature Promo",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800&auto=format&fit=crop",
    desc: "Mulai pagi produktif Anda dengan pairing istimewa: Secangkir Kopi Signature Botania + Warm French Croissant hanya Rp 108.600 ($6.00). Nikmati cahaya pagi yang menenangkan di Glass House.",
    actionText: "Pesan Sekarang",
    targetType: "order"
  },
  {
    id: "pr-02",
    type: "promo",
    title: "Executive Meeting Coffee Upgrade",
    date: "Senin – Jumat | 10.00 – 17.00 WIB",
    badge: "Corporate Benefit",
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800&auto=format&fit=crop",
    desc: "Booking Meeting Room untuk minimal 8 orang dan nikmati upgrade otomatis ke Botania Botanical Latte & Single Origin Cold Brew secara gratis untuk seluruh peserta.",
    actionText: "Booking Ruang Meeting",
    targetType: "meeting-room"
  },
  {
    id: "ev-02",
    type: "event",
    title: "Intimate Wine-Alternative & Jazz Pairing",
    date: "Malam Jumat Terakhir Setiap Bulan",
    badge: "Exclusive Gathering",
    image: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?q=80&w=800&auto=format&fit=crop",
    desc: "Pengalaman mencicipi fermentasi botanical tea wine non-alkohol dipadukan dengan 3 varian keju artisan dan hidangan utama pilihan chef, diiringi solo saxophone.",
    actionText: "Reservasi Candlelight / Gathering",
    targetType: "candlelight-dinner"
  }
];

// Initial Mock Reviews
export const REVIEWS = [
  {
    name: "Arya Kusuma Wardhana",
    role: "Senior Director, Solo Industrial Park",
    rating: 5,
    comment: "Meeting room di Botania sangat memuaskan. Privasi terjaga, koneksi internet stabil untuk video call dengan klien luar negeri, dan kopinya kelas satu. Sangat representatif untuk tamu bisnis.",
    date: "2 hari yang lalu"
  },
  {
    name: "dr. Jessica Nirmala & Kevin",
    role: "Pasangan Candlelight Dinner",
    rating: 5,
    comment: "Paket Candlelight Dinner di Glass House-nya luar biasa magis! Tata meja bunganya sangat elegan, pencahayaannya hangat, dan Beef Short Ribs Mee Sua-nya juara banget. Istri saya sangat terkesan.",
    date: "Minggu lalu"
  },
  {
    name: "Hj. Ratna Sulistyowati",
    role: "Keluarga Mapan Sukoharjo",
    rating: 5,
    comment: "Senang sekali ada restoran seestetik dan senyaman ini di Sukoharjo. Makan bersama cucu sangat nyaman karena banyak tanaman hijau segar, dan area AC smoking terpisah rapat sehingga bebas asap rokok.",
    date: "3 minggu yang lalu"
  }
];

// Initial Mock Reservations for Admin & History
export const INITIAL_RESERVATIONS = [
  {
    id: "RES-BOT-9021",
    customerName: "Raden Budi Santoso",
    customerPhone: "081234567890",
    customerEmail: "budi.santoso@corp.id",
    typeId: "meeting-room",
    typeName: "Paket Meeting Room (VIP Suite)",
    date: "2026-11-22",
    time: "13:00",
    pax: 8,
    areaPreference: "Executive Meeting Suite",
    specialNotes: "Persiapan proyektor HDMI untuk presentasi tahunan. Coffee break jam 14.30.",
    totalAmount: 1737600, // 8 * 217.200
    depositAmount: 868800, // 50%
    paymentStatus: "DP Lunas (QRIS)",
    status: "Dikonfirmasi",
    createdAt: "2026-11-19 14:20"
  },
  {
    id: "RES-BOT-9022",
    customerName: "Dion Prasetya",
    customerPhone: "085799112233",
    customerEmail: "dion.prasetya@gmail.com",
    typeId: "candlelight-dinner",
    typeName: "Paket Candlelight Dinner (2 Orang)",
    date: "2026-11-23",
    time: "19:00",
    pax: 2,
    areaPreference: "Glass House Center Table",
    specialNotes: "Merayakan 2nd Wedding Anniversary. Mohon kartu ucapan untuk Kirana.",
    totalAmount: 905000,
    depositAmount: 452500,
    paymentStatus: "DP Lunas (QRIS)",
    status: "Dikonfirmasi",
    createdAt: "2026-11-19 16:45"
  },
  {
    id: "RES-BOT-9023",
    customerName: "Ibu Maya Anggraini",
    customerPhone: "081388776655",
    customerEmail: "maya.anggraini@yahoo.com",
    typeId: "table",
    typeName: "Reservasi Meja Reguler",
    date: "2026-11-21",
    time: "11:30",
    pax: 5,
    areaPreference: "Indoor Botanical Courtyard",
    specialNotes: "Makan siang keluarga dengan 1 lansia, mohon posisi dekat jalan masuk kursi roda.",
    totalAmount: 0,
    depositAmount: 0,
    paymentStatus: "Tanpa DP",
    status: "Dikonfirmasi",
    createdAt: "2026-11-20 09:10"
  }
];

// Initial Mock Orders
export const INITIAL_ORDERS = [
  {
    id: "ORD-BOT-1088",
    orderType: "dine-in",
    tableNo: "Meja 12 (Glass House)",
    customerName: "Dian Anggoro",
    customerPhone: "081299887766",
    items: [
      { id: "mc-01", name: "Beef Short Ribs Mee Sua", qty: 2, price: 144800, notes: "Pedas sedang" },
      { id: "sc-01", name: "Botania Botanical Latte", qty: 2, price: 72400, notes: "Less ice" },
      { id: "ds-01", name: "Matcha Basque Burnt Cheesecake", qty: 1, price: 90500, notes: "" }
    ],
    subtotal: 524900,
    taxAndService: 52490, // 10%
    total: 577390,
    paymentMethod: "QRIS ShopeePay",
    paymentStatus: "Lunas",
    orderStatus: "Sedang Dimasak",
    createdAt: "2026-11-20 11:15"
  },
  {
    id: "ORD-BOT-1089",
    orderType: "takeaway",
    pickupTime: "12:15 WIB",
    customerName: "Hendro Saputro",
    customerPhone: "087766554433",
    items: [
      { id: "bd-01", name: "Paket Mornings Sunny Side-Up", qty: 2, price: 108600, notes: "1 Hot Latte, 1 Cold Brew" },
      { id: "ps-03", name: "Truffle Wild Mushroom Danish", qty: 1, price: 54300, notes: "Hangatkan" }
    ],
    subtotal: 271500,
    taxAndService: 27150,
    total: 298650,
    paymentMethod: "QRIS ShopeePay",
    paymentStatus: "Lunas",
    orderStatus: "Siap Diambil",
    createdAt: "2026-11-20 11:30"
  }
];
