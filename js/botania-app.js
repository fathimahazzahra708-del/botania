// ====================================================
// BOTANIA COFFEE & EATERY - UNIFIED PRODUCTION BUNDLE
// Concept: "Timeless Calm Inside" - Sukoharjo (Solo Raya)
// Runs flawlessly both via web server and direct file://
// ====================================================

(function() {
  'use strict';

  // ====================================================
  // 1. CONFIG & MASTER DATA
  // ====================================================
  const CONFIG = {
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

  const formatIDR = (amount) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(amount);
  };

  const formatUSD = (amount) => {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: "USD",
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const CATEGORIES = [
    {
      id: "all",
      name: "Semua Menu",
      subtitle: "Semua hidangan & minuman pilihan",
      image: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "signature-coffee",
      name: "Signature Coffee",
      subtitle: "Kopi espresso & cold brew artisan",
      image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "tea-noncoffee",
      name: "Tea & Non-Coffee",
      subtitle: "Teh botanikal, matcha & sparkling",
      image: "https://images.unsplash.com/photo-1576092768241-dec231879fc3?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "pastry-snack",
      name: "Pastry & Snack",
      subtitle: "Croissant mentega & camilan hangat",
      image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "main-course",
      name: "Main Course",
      subtitle: "Hidangan utama Western & Nusantara",
      image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "dessert",
      name: "Dessert",
      subtitle: "Cheesecake, lava cake & pavlova",
      image: "https://images.unsplash.com/photo-1533134242443-d4fd215305ad?q=80&w=400&auto=format&fit=crop"
    },
    {
      id: "bundles",
      name: "Paket & Specials",
      subtitle: "Paket sarapan & afternoon high tea",
      image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=400&auto=format&fit=crop"
    }
  ];

  const MENU_ITEMS = [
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
      desc: "Paket pagi hangat di Glass House: 1 Signature Coffee pilihan Anda dipasangkan dengan 1 Pastry mentega hangat (Almond Croissant/Pain au Chocolat). Lebih hemat 20%!",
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

  const RESERVATION_TYPES = [
    {
      id: "table",
      name: "Reservasi Meja Reguler",
      tag: "Dine-In Santai",
      badge: "Free Booking",
      pricePerUnit: 0,
      usdPricePerUnit: 0,
      depositRequired: false,
      depositAmount: 0,
      minPax: 1,
      maxPax: 15,
      unitName: "orang",
      image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop",
      desc: "Reservasi meja bersantap di area Glass House, Indoor Garden, atau AC Smoking Lounge. Waktu bersantap santai tanpa antre.",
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
      depositRequired: true,
      depositPercent: 50,
      depositAmountPerUnit: 108600,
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
        "Free flow mineral water & infused fruit water"
      ]
    },
    {
      id: "candlelight-dinner",
      name: "Paket Candlelight Dinner (2 Orang)",
      tag: "Romantic & Exclusive",
      badge: "$50.00 / Rp 905.000 per paket",
      pricePerUnit: 905000,
      usdPricePerUnit: 50.00,
      depositRequired: true,
      depositPercent: 50,
      depositAmount: 452500,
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
        "Latar musik acoustic jazz romantis yang syahdu"
      ]
    },
    {
      id: "glass-house-exclusive",
      name: "Glass House Private Gathering",
      tag: "Event & Komunitas",
      badge: "Custom Event",
      pricePerUnit: 3500000,
      usdPricePerUnit: 193.37,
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

  const SPACES_FACILITIES = [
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

  const PROMOS_EVENTS = [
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
      actionText: "Reservasi Candlelight",
      targetType: "candlelight-dinner"
    }
  ];

  const REVIEWS = [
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

  const INITIAL_RESERVATIONS = [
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
      totalAmount: 1737600,
      depositAmount: 868800,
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

  const INITIAL_ORDERS = [
    {
      id: "ORD-BOT-1088",
      orderType: "dine-in",
      tableNo: "Meja 08 (Glass House)",
      customerName: "Dian Anggoro",
      customerPhone: "081299887766",
      items: [
        { id: "mc-01", name: "Beef Short Ribs Mee Sua", qty: 2, idrPrice: 144800, usdPrice: 8.00, notes: "Pedas sedang" },
        { id: "sc-01", name: "Botania Botanical Latte", qty: 2, idrPrice: 72400, usdPrice: 4.00, notes: "Less ice" },
        { id: "ds-01", name: "Matcha Basque Burnt Cheesecake", qty: 1, idrPrice: 90500, usdPrice: 5.00, notes: "" }
      ],
      subtotal: 524900,
      taxAndService: 52490,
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
        { id: "bd-01", name: "Paket Mornings Sunny Side-Up", qty: 2, idrPrice: 108600, usdPrice: 6.00, notes: "1 Hot Latte, 1 Cold Brew" },
        { id: "ps-03", name: "Truffle Wild Mushroom Danish", qty: 1, idrPrice: 54300, usdPrice: 3.00, notes: "Hangatkan" }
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

  // ====================================================
  // 2. STORE & STATE MANAGEMENT
  // ====================================================
  class Store {
    constructor() {
      this.STORAGE_KEYS = {
        CART: 'botania_cart',
        USER: 'botania_user',
        RESERVATIONS: 'botania_reservations',
        ORDERS: 'botania_orders',
        MENU: 'botania_menu',
        SPACES: 'botania_spaces',
        PROMOS: 'botania_promos',
        HERO: 'botania_hero_image',
        MEDIA: 'botania_media_library',
        CURRENCY: 'botania_currency',
        ACTIVE_ROLE: 'botania_active_role'
      };

      this.init();
    }

    init() {
      try {
        const savedMenu = localStorage.getItem(this.STORAGE_KEYS.MENU);
        this.menu = savedMenu ? JSON.parse(savedMenu) : [...MENU_ITEMS];

        const savedSpaces = localStorage.getItem(this.STORAGE_KEYS.SPACES);
        this.spaces = savedSpaces ? JSON.parse(savedSpaces) : [...SPACES_FACILITIES];

        const savedPromos = localStorage.getItem(this.STORAGE_KEYS.PROMOS);
        this.promos = savedPromos ? JSON.parse(savedPromos) : [...PROMOS_EVENTS];

        this.heroImage = localStorage.getItem(this.STORAGE_KEYS.HERO) || "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop";

        const savedRes = localStorage.getItem(this.STORAGE_KEYS.RESERVATIONS);
        this.reservations = savedRes ? JSON.parse(savedRes) : [...INITIAL_RESERVATIONS];

        const savedOrders = localStorage.getItem(this.STORAGE_KEYS.ORDERS);
        this.orders = savedOrders ? JSON.parse(savedOrders) : [...INITIAL_ORDERS];

        const savedCart = localStorage.getItem(this.STORAGE_KEYS.CART);
        this.cart = savedCart ? JSON.parse(savedCart) : [];

        const savedUser = localStorage.getItem(this.STORAGE_KEYS.USER);
        this.user = savedUser ? JSON.parse(savedUser) : {
          name: "Guest Pelanggan",
          phone: "08123456789",
          email: "guest@botaniacoffee.com",
          isLoggedIn: false
        };

        this.currency = localStorage.getItem(this.STORAGE_KEYS.CURRENCY) || 'IDR';
        this.activeRole = localStorage.getItem(this.STORAGE_KEYS.ACTIVE_ROLE) || 'customer';
      } catch (e) {
        this.menu = [...MENU_ITEMS];
        this.spaces = [...SPACES_FACILITIES];
        this.promos = [...PROMOS_EVENTS];
        this.heroImage = "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1920&auto=format&fit=crop";
        this.reservations = [...INITIAL_RESERVATIONS];
        this.orders = [...INITIAL_ORDERS];
        this.cart = [];
        this.user = { name: "Guest Pelanggan", isLoggedIn: false };
        this.currency = 'IDR';
        this.activeRole = 'customer';
      }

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

    setCurrency(curr) {
      this.currency = curr;
      try { localStorage.setItem(this.STORAGE_KEYS.CURRENCY, curr); } catch(e){}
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

    setActiveRole(role) {
      this.activeRole = role;
      try { localStorage.setItem(this.STORAGE_KEYS.ACTIVE_ROLE, role); } catch(e){}
      this.notify('role_changed', role);
    }

    login(name, phone, email) {
      this.user = {
        name: name || "Tamu Terhormat",
        phone: phone || "0821xxxxxxxx",
        email: email || "customer@botania.id",
        isLoggedIn: true
      };
      try { localStorage.setItem(this.STORAGE_KEYS.USER, JSON.stringify(this.user)); } catch(e){}
      this.notify('user_changed', this.user);
    }

    logout() {
      this.user = { name: "Guest Pelanggan", isLoggedIn: false };
      try { localStorage.removeItem(this.STORAGE_KEYS.USER); } catch(e){}
      this.notify('user_changed', this.user);
    }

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
      try { localStorage.setItem(this.STORAGE_KEYS.CART, JSON.stringify(this.cart)); } catch(e){}
    }

    getCartCount() {
      return this.cart.reduce((sum, item) => sum + item.qty, 0);
    }

    getCartSubtotal() {
      return this.cart.reduce((sum, item) => sum + item.idrPrice * item.qty, 0);
    }

    getCartTotals() {
      const subtotal = this.getCartSubtotal();
      const taxAndService = Math.round(subtotal * 0.10);
      const total = subtotal + taxAndService;
      const totalUSD = total / CONFIG.usdRate;
      return { subtotal, taxAndService, total, totalUSD };
    }

    createOrder(orderData) {
      const newOrder = {
        id: `ORD-BOT-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        orderStatus: "Menunggu Diproses",
        paymentStatus: "Lunas (QRIS ShopeePay)",
        ...orderData
      };

      this.orders.unshift(newOrder);
      try { localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(this.orders)); } catch(e){}
      this.clearCart();
      this.notify('orders_updated', this.orders);
      return newOrder;
    }

    updateOrderStatus(orderId, newStatus) {
      const order = this.orders.find(o => o.id === orderId);
      if (order) {
        order.orderStatus = newStatus;
        try { localStorage.setItem(this.STORAGE_KEYS.ORDERS, JSON.stringify(this.orders)); } catch(e){}
        this.notify('orders_updated', this.orders);
      }
    }

    createReservation(resData) {
      const newReservation = {
        id: `RES-BOT-${Math.floor(1000 + Math.random() * 9000)}`,
        createdAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
        status: "Dikonfirmasi",
        ...resData
      };

      this.reservations.unshift(newReservation);
      try { localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations)); } catch(e){}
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
        try { localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations)); } catch(e){}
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
        try { localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations)); } catch(e){}
        this.notify('reservations_updated', this.reservations);
        return res;
      }
      return null;
    }

    deleteReservation(resId) {
      this.reservations = this.reservations.filter(r => r.id !== resId);
      try { localStorage.setItem(this.STORAGE_KEYS.RESERVATIONS, JSON.stringify(this.reservations)); } catch(e){}
      this.notify('reservations_updated', this.reservations);
    }

    addMenuItem(item) {
      const newItem = {
        id: `custom-${Date.now()}`,
        usdPrice: parseFloat((item.idrPrice / CONFIG.usdRate).toFixed(2)),
        prepTime: "10 mins",
        isAvailable: true,
        ...item
      };
      this.menu.push(newItem);
      try { localStorage.setItem(this.STORAGE_KEYS.MENU, JSON.stringify(this.menu)); } catch(e){}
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
        try { localStorage.setItem(this.STORAGE_KEYS.MENU, JSON.stringify(this.menu)); } catch(e){}
        this.notify('menu_updated', this.menu);
      }
    }

    toggleMenuItemAvailability(itemId) {
      const item = this.menu.find(m => m.id === itemId);
      if (item) {
        item.isAvailable = item.isAvailable === false ? true : false;
        try { localStorage.setItem(this.STORAGE_KEYS.MENU, JSON.stringify(this.menu)); } catch(e){}
        this.notify('menu_updated', this.menu);
      }
    }

    getWhatsAppRescheduleUrl(reservation) {
      const text = encodeURIComponent(
        `Halo Admin Botania Coffee & Eatery,\n\n` +
        `Saya ingin konfirmasi / meminta *Perubahan Jadwal* untuk reservasi saya:\n\n` +
        `📋 *Kode Reservasi*: ${reservation.id}\n` +
        `👤 *Nama*: ${reservation.customerName}\n` +
        `📱 *No. WhatsApp*: ${reservation.customerPhone || '-'}\n` +
        `🏛 *Tipe Paket*: ${reservation.typeName}\n` +
        `📅 *Tanggal Saat Ini*: ${reservation.date}\n` +
        `⏰ *Jam Saat Ini*: ${reservation.time} WIB\n` +
        `👥 *Jumlah Tamu*: ${reservation.pax} Pax\n\n` +
        `🔄 *Rencana Jadwal Baru Yang Diinginkan*:\n` +
        `• Tanggal Baru: [Tulis tanggal baru]\n` +
        `• Jam Baru: [Tulis jam baru]\n` +
        `• Alasan / Catatan: [Tulis catatan di sini]\n\n` +
        `Mohon dibantu konfirmasi ketersediaan meja/ruangannya dan diperbarui di dashboard Botania. Terima kasih banyak!`
      );

      return `https://wa.me/${CONFIG.adminPhoneIntl}?text=${text}`;
    }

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

  const store = new Store();

  // ====================================================
  // 3. TOAST SYSTEM
  // ====================================================
  function showToast(message, type = 'info') {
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

    setTimeout(() => {
      toast.classList.remove('translate-y-3', 'opacity-0');
    }, 10);

    setTimeout(() => {
      toast.classList.add('opacity-0', 'translate-y-2');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }
  window.showToast = showToast;

  // ====================================================
  // 4. MENU MODULE
  // ====================================================
  let activeCategory = 'all';
  let searchQuery = '';
  let showAllMenuItems = false;

  function renderCategoryTabs() {
    const container = document.getElementById('menu-category-tabs');
    if (!container) return;

    container.innerHTML = CATEGORIES.map(cat => {
      const isActive = cat.id === activeCategory;
      const count = cat.id === 'all'
        ? store.menu.length
        : store.menu.filter(m => m.category === cat.id).length;
      return `
        <button 
          type="button"
          class="category-tab-btn p-2 rounded-2xl text-left transition-all duration-200 flex items-center gap-2.5 border ${
            isActive 
              ? 'bg-botania text-white border-botania shadow-md shadow-emerald-950/20' 
              : 'bg-white text-stone-700 hover:bg-stone-50 border-stone-200 hover:border-botania/40'
          }"
          data-category="${cat.id}"
        >
          <img 
            src="${cat.image}" 
            alt="${cat.name}" 
            class="w-10 h-10 rounded-xl object-cover shrink-0 border ${isActive ? 'border-gold/60' : 'border-stone-200'}"
            loading="lazy"
          />
          <div class="min-w-0">
            <div class="text-xs font-bold leading-tight truncate">${cat.name}</div>
            <div class="text-[10px] ${isActive ? 'text-gold-light' : 'text-stone-400'} mt-0.5">${count} Menu</div>
          </div>
        </button>
      `;
    }).join('');

    container.querySelectorAll('.category-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeCategory = btn.dataset.category;
        showAllMenuItems = false;
        renderCategoryTabs();
        renderMenuItems();
      });
    });
  }

  function renderMenuItems() {
    const container = document.getElementById('menu-items-grid');
    const showMoreContainer = document.getElementById('menu-show-more-container');
    if (!container) return;

    let items = store.menu;

    if (activeCategory !== 'all') {
      items = items.filter(item => item.category === activeCategory);
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase().trim();
      items = items.filter(item => 
        item.name.toLowerCase().includes(q) ||
        (item.desc && item.desc.toLowerCase().includes(q)) ||
        (item.ingredients && item.ingredients.some(ing => ing.toLowerCase().includes(q)))
      );
    }

    if (items.length === 0) {
      if (showMoreContainer) showMoreContainer.innerHTML = '';
      container.innerHTML = `
        <div class="col-span-full py-16 text-center">
          <div class="w-16 h-16 mx-auto mb-4 bg-stone-100 rounded-full flex items-center justify-center text-stone-400">
            <i data-lucide="utensils-crossed" class="w-8 h-8"></i>
          </div>
          <h4 class="text-xl font-serif font-bold text-stone-800">Menu Tidak Ditemukan</h4>
          <p class="text-stone-500 text-xs sm:text-sm mt-1">Coba kata kunci lain atau pilih kategori yang berbeda.</p>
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
          showAllMenuItems = false;
          const searchInput = document.getElementById('menu-search-input');
          if (searchInput) searchInput.value = '';
          renderCategoryTabs();
          renderMenuItems();
        });
      }
      if (window.lucide) window.lucide.createIcons();
      return;
    }

    const visibleItems = showAllMenuItems ? items : items.slice(0, 3);

    container.innerHTML = visibleItems.map(item => {
      const priceDisplay = store.formatPrice(item.idrPrice, item.usdPrice);
      const isAvailable = item.isAvailable !== false;

      return `
        <div class="bg-white rounded-2xl overflow-hidden border border-stone-200/80 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col card-hover group">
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
                <i data-lucide="eye" class="w-3.5 h-3.5"></i> Klik untuk komposisi
              </span>
            </div>
            ${item.badge ? `
              <span class="absolute top-3 left-3 badge-gold shadow-sm">
                ${item.badge}
              </span>
            ` : ''}
            ${!isAvailable ? `
              <span class="absolute top-3 right-3 bg-red-600 text-white text-xs px-2.5 py-1 rounded-full font-bold shadow">
                Habis
              </span>
            ` : ''}
          </div>

          <div class="p-5 flex-1 flex flex-col justify-between">
            <div>
              <h3 
                class="font-serif font-bold text-lg text-stone-900 group-hover:text-botania transition-colors cursor-pointer" 
                onclick="window.botaniaOpenDetail('${item.id}')"
              >
                ${item.name}
              </h3>
              <p class="text-xs text-stone-500 mt-2 line-clamp-2 leading-relaxed">
                ${item.desc || 'Racikan istimewa Botania dengan bahan berkualitas tinggi.'}
              </p>
            </div>

            <div class="mt-4 pt-4 border-t border-stone-100 flex items-center justify-between">
              <div>
                <div class="text-[10px] text-stone-400 uppercase tracking-wider font-semibold">Harga</div>
                <div class="font-bold text-emerald-900 text-xs sm:text-sm">
                  ${priceDisplay}
                </div>
              </div>

              <button 
                type="button" 
                class="w-9 h-9 rounded-full flex items-center justify-center transition-all ${
                  isAvailable 
                    ? 'bg-botania hover:bg-emerald-900 text-white shadow-md hover:scale-105 active:scale-95' 
                    : 'bg-stone-200 text-stone-400 cursor-not-allowed'
                }"
                ${isAvailable ? `onclick="window.botaniaQuickAdd('${item.id}')"` : 'disabled'}
                title="${isAvailable ? 'Tambah ke Pesanan' : 'Menu Habis'}"
              >
                <i data-lucide="plus" class="w-4 h-4"></i>
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');

    if (showMoreContainer) {
      if (items.length > 3) {
        const remaining = items.length - 3;
        showMoreContainer.innerHTML = showAllMenuItems
          ? `<button type="button" id="menu-toggle-show-more-btn" class="btn-outline text-xs py-2.5 px-6 font-bold">
              <i data-lucide="chevron-up" class="w-4 h-4"></i>
              <span>Tampilkan Lebih Sedikit (3 Menu)</span>
            </button>`
          : `<button type="button" id="menu-toggle-show-more-btn" class="btn-primary text-xs py-3 px-7 font-bold">
              <span>Show More (${remaining} Menu Lainnya)</span>
              <i data-lucide="chevron-down" class="w-4 h-4"></i>
            </button>`;

        const toggleBtn = document.getElementById('menu-toggle-show-more-btn');
        if (toggleBtn) {
          toggleBtn.addEventListener('click', () => {
            showAllMenuItems = !showAllMenuItems;
            renderMenuItems();
          });
        }
      } else {
        showMoreContainer.innerHTML = '';
      }
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function setupMenuEvents() {
    const searchInput = document.getElementById('menu-search-input');
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        showAllMenuItems = false;
        renderMenuItems();
      });
    }

    window.botaniaQuickAdd = (itemId) => {
      const item = store.menu.find(m => m.id === itemId);
      if (!item) return;
      store.addToCart(item, 1, "");
      showToast(`${item.name} berhasil ditambahkan ke keranjang`, 'success');
    };

    window.botaniaOpenDetail = (itemId) => {
      openItemDetailModal(itemId);
    };
  }

  function openItemDetailModal(itemId) {
    const item = store.menu.find(m => m.id === itemId);
    if (!item) return;

    const modal = document.getElementById('item-detail-modal');
    const modalContent = document.getElementById('item-detail-content');
    if (!modal || !modalContent) return;

    const priceDisplay = store.formatPrice(item.idrPrice, item.usdPrice);
    const isAvailable = item.isAvailable !== false;

    modalContent.innerHTML = `
      <div class="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 md:p-8">
        <div class="relative rounded-2xl overflow-hidden bg-stone-100 min-h-[220px] md:h-full">
          <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
          ${item.badge ? `<span class="absolute top-4 left-4 badge-gold shadow">${item.badge}</span>` : ''}
        </div>

        <div class="flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between text-xs font-semibold text-stone-500 uppercase tracking-wider">
              <span>${item.category.toUpperCase().replace('-', ' ')}</span>
              <span>Est. ${item.prepTime || '5-10 mins'}</span>
            </div>
            
            <h2 class="font-serif text-2xl font-bold text-stone-900 mt-2">
              ${item.name}
            </h2>

            <div class="text-lg font-bold text-emerald-900 mt-1">
              ${priceDisplay}
            </div>

            <p class="text-xs text-stone-600 mt-3 leading-relaxed">
              ${item.desc || 'Menu istimewa racikan Botania Coffee & Eatery.'}
            </p>

            ${item.ingredients && item.ingredients.length > 0 ? `
              <div class="mt-4">
                <h4 class="text-[11px] font-bold text-stone-700 uppercase tracking-wider mb-1.5">Bahan Premium:</h4>
                <div class="flex flex-wrap gap-1">
                  ${item.ingredients.map(ing => `
                    <span class="text-[11px] bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full border border-stone-200">
                      🌱 ${ing}
                    </span>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="mt-4">
              <label class="block text-[11px] font-bold text-stone-700 uppercase mb-1">
                Catatan Khusus (opsional):
              </label>
              <input 
                type="text" 
                id="modal-item-notes" 
                placeholder="Contoh: Less sugar / kuah dipisah / less ice..." 
                class="w-full px-3 py-2 text-xs bg-stone-50 border border-stone-300 rounded-xl focus:ring-2 focus:ring-emerald-800 focus:outline-none"
              />
            </div>
          </div>

          <div class="mt-6 pt-4 border-t border-stone-200 flex items-center gap-3">
            <div class="flex items-center border border-stone-300 rounded-xl bg-stone-50 p-1">
              <button type="button" id="modal-qty-minus" class="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-stone-200 text-stone-700 transition">
                <i data-lucide="minus" class="w-3.5 h-3.5"></i>
              </button>
              <span id="modal-qty-val" class="w-8 text-center font-bold text-xs text-stone-800">1</span>
              <button type="button" id="modal-qty-plus" class="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-stone-200 text-stone-700 transition">
                <i data-lucide="plus" class="w-3.5 h-3.5"></i>
              </button>
            </div>

            <button 
              type="button" 
              id="modal-add-btn" 
              class="flex-1 btn-primary py-2.5 text-xs font-semibold"
              ${!isAvailable ? 'disabled' : ''}
            >
              <i data-lucide="shopping-bag" class="w-3.5 h-3.5"></i>
              ${isAvailable ? 'Tambahkan ke Pesanan' : 'Menu Habis'}
            </button>
          </div>
        </div>
      </div>
    `;

    let modalQty = 1;
    const minusBtn = document.getElementById('modal-qty-minus');
    const plusBtn = document.getElementById('modal-qty-plus');
    const qtyVal = document.getElementById('modal-qty-val');
    const addBtn = document.getElementById('modal-add-btn');
    const notesInput = document.getElementById('modal-item-notes');

    if (minusBtn && plusBtn && qtyVal) {
      minusBtn.onclick = () => {
        if (modalQty > 1) {
          modalQty--;
          qtyVal.textContent = modalQty;
        }
      };
      plusBtn.onclick = () => {
        modalQty++;
        qtyVal.textContent = modalQty;
      };
    }

    if (addBtn && isAvailable) {
      addBtn.onclick = () => {
        const notes = notesInput ? notesInput.value.trim() : '';
        store.addToCart(item, modalQty, notes);
        modal.classList.add('hidden');
        showToast(`${modalQty}x ${item.name} berhasil ditambahkan`, 'success');
      };
    }

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  // ====================================================
  // 5. CART & QRIS SHOPEEPAY MODULE
  // ====================================================
  let qrisTimer = null;
  let pendingCheckout = null;

  function updateCartBadge() {
    const count = store.getCartCount();
    document.querySelectorAll('.cart-count-badge').forEach(b => {
      b.textContent = count;
      if (count > 0) b.classList.remove('hidden');
      else b.classList.add('hidden');
    });

    const floatingBtn = document.getElementById('floating-cart-btn');
    if (floatingBtn) {
      if (count > 0) floatingBtn.classList.remove('hidden');
      else floatingBtn.classList.add('hidden');
    }
  }

  function openCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-drawer-overlay');
    if (!drawer || !overlay) return;

    renderCartItems();
    drawer.classList.remove('translate-x-full');
    overlay.classList.remove('hidden');
    document.body.style.overflow = 'hidden';
  }

  function closeCartDrawer() {
    const drawer = document.getElementById('cart-drawer');
    const overlay = document.getElementById('cart-drawer-overlay');
    if (!drawer || !overlay) return;

    drawer.classList.add('translate-x-full');
    overlay.classList.add('hidden');
    document.body.style.overflow = '';
  }

  function renderCartItems() {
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
      const priceDisplay = store.formatPrice(item.idrPrice * item.qty, item.usdPrice * item.qty);

      return `
        <div class="flex items-center gap-3 p-3 bg-stone-50 rounded-2xl border border-stone-200">
          <img src="${item.image}" alt="${item.name}" class="w-14 h-14 rounded-xl object-cover" />
          <div class="flex-1 min-w-0">
            <h4 class="font-bold text-xs text-stone-900 truncate">${item.name}</h4>
            ${item.notes ? `<p class="text-[11px] text-amber-700 italic truncate">"${item.notes}"</p>` : ''}
            <div class="text-[11px] font-semibold text-emerald-900 mt-0.5">${priceDisplay}</div>

            <div class="flex items-center gap-2 mt-1.5">
              <button type="button" class="w-5 h-5 bg-stone-200 hover:bg-stone-300 rounded text-xs font-bold" onclick="window.botaniaCartQty(${index}, ${item.qty - 1})">-</button>
              <span class="text-xs font-bold text-stone-800">${item.qty}</span>
              <button type="button" class="w-5 h-5 bg-stone-200 hover:bg-stone-300 rounded text-xs font-bold" onclick="window.botaniaCartQty(${index}, ${item.qty + 1})">+</button>
            </div>
          </div>
          <button type="button" class="text-stone-400 hover:text-red-600 p-2" onclick="window.botaniaCartRemove(${index})">
            <i data-lucide="trash-2" class="w-4 h-4"></i>
          </button>
        </div>
      `;
    }).join('');

    const { subtotal, taxAndService, total, totalUSD } = store.getCartTotals();
    const subtotalEl = document.getElementById('cart-subtotal-val');
    const taxEl = document.getElementById('cart-tax-val');
    const totalEl = document.getElementById('cart-total-val');

    if (subtotalEl) subtotalEl.textContent = store.formatPrice(subtotal);
    if (taxEl) taxEl.textContent = store.formatPrice(taxAndService);
    if (totalEl) totalEl.textContent = store.formatPrice(total, totalUSD);

    window.botaniaCartQty = (idx, qty) => store.updateCartQty(idx, qty);
    window.botaniaCartRemove = (idx) => store.removeFromCart(idx);

    if (window.lucide) window.lucide.createIcons();
  }

  function setupCartEvents() {
    document.querySelectorAll('.open-cart-btn').forEach(btn => btn.addEventListener('click', openCartDrawer));
    const closeBtn = document.getElementById('close-cart-btn');
    if (closeBtn) closeBtn.addEventListener('click', closeCartDrawer);
    const overlay = document.getElementById('cart-drawer-overlay');
    if (overlay) overlay.addEventListener('click', closeCartDrawer);

    document.querySelectorAll('input[name="cart-order-type"]').forEach(radio => {
      radio.addEventListener('change', (e) => {
        const type = e.target.value;
        const dineIn = document.getElementById('cart-dinein-fields');
        const takeaway = document.getElementById('cart-takeaway-fields');
        if (type === 'dine-in') {
          if (dineIn) dineIn.classList.remove('hidden');
          if (takeaway) takeaway.classList.add('hidden');
        } else {
          if (dineIn) dineIn.classList.add('hidden');
          if (takeaway) takeaway.classList.remove('hidden');
        }
      });
    });

    const checkoutBtn = document.getElementById('cart-checkout-btn');
    if (checkoutBtn) {
      checkoutBtn.addEventListener('click', () => {
        if (store.cart.length === 0) {
          showToast('Keranjang masih kosong', 'error');
          return;
        }

        const orderType = document.querySelector('input[name="cart-order-type"]:checked')?.value || 'dine-in';
        const customerName = document.getElementById('cart-customer-name')?.value.trim() || store.user.name || 'Tamu Botania';
        const customerPhone = document.getElementById('cart-customer-phone')?.value.trim() || store.user.phone || CONFIG.adminPhone;
        const dineInTable = orderType === 'dine-in' ? (document.getElementById('cart-table-select')?.value || 'Meja 08 (Glass House)') : null;
        const pickupTime = orderType === 'takeaway' ? (document.getElementById('cart-pickup-time')?.value || '15 Menit Lagi') : null;

        const { subtotal, taxAndService, total, totalUSD } = store.getCartTotals();

        const newOrder = store.createOrder({
          orderType,
          tableNo: dineInTable,
          pickupTime,
          customerName,
          customerPhone,
          items: [...store.cart],
          subtotal,
          taxAndService,
          total,
          paymentMethod: 'WhatsApp / QRIS ShopeePay',
          orderStatus: 'Menunggu Konfirmasi WA'
        });

        // Build direct WhatsApp link
        const waUrl = store.getWhatsAppOrderUrl(newOrder);

        // Close cart drawer
        closeCartDrawer();

        // Directly open WhatsApp
        window.open(waUrl, '_blank');

        showToast(`Pesanan ${newOrder.id} berhasil dibuat & diarahkan ke WhatsApp!`, 'success');
        showOrderReceiptModal(newOrder);
      });
    }
  }

  function openQrisModal({ title, amount, amountUSD, merchant, description, onSuccess }) {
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
    if (descEl) descEl.textContent = description || "Pembayaran resmi Botania";
    if (merchantEl) merchantEl.textContent = merchant || CONFIG.qrisMerchant;

    let seconds = 15 * 60;
    if (qrisTimer) clearInterval(qrisTimer);

    const tick = () => {
      const m = Math.floor(seconds / 60);
      const s = seconds % 60;
      if (timerEl) timerEl.textContent = `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
      if (seconds <= 0) clearInterval(qrisTimer);
      seconds--;
    };
    tick();
    qrisTimer = setInterval(tick, 1000);

    if (confirmBtn) {
      confirmBtn.onclick = () => {
        confirmBtn.disabled = true;
        confirmBtn.innerHTML = `<span>⟳ Memverifikasi Pembayaran ShopeePay...</span>`;
        setTimeout(() => {
          clearInterval(qrisTimer);
          modal.classList.add('hidden');
          confirmBtn.disabled = false;
          confirmBtn.innerHTML = `<i data-lucide="check-circle-2" class="w-4 h-4"></i> Simulasikan Pembayaran Berhasil`;
          if (onSuccess) onSuccess();
        }, 900);
      };
    }

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  function showOrderReceiptModal(order) {
    const modal = document.getElementById('order-receipt-modal');
    const content = document.getElementById('order-receipt-content');
    if (!modal || !content) return;

    const waUrl = store.getWhatsAppOrderUrl(order);

    content.innerHTML = `
      <div class="p-6 md:p-8 text-center">
        <div class="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full mx-auto flex items-center justify-center mb-3">
          <i data-lucide="check-circle" class="w-7 h-7"></i>
        </div>
        <span class="badge-gold">Terkirim ke WhatsApp Admin</span>
        <h3 class="font-serif text-2xl font-bold text-stone-900 mt-2">Pesanan Berhasil Dibuat!</h3>
        <p class="text-xs text-stone-500">Botania Coffee & Eatery • Sukoharjo</p>

        <div class="bg-stone-50 border border-stone-200 rounded-2xl p-4 my-5 text-left text-xs space-y-2">
          <div class="flex justify-between border-b border-stone-200 pb-1.5">
            <span class="text-stone-400">Kode Pesanan:</span>
            <span class="font-bold font-mono text-emerald-950">${order.id}</span>
          </div>
          <div class="flex justify-between border-b border-stone-200 pb-1.5">
            <span class="text-stone-400">Tipe Pesanan:</span>
            <span class="font-bold uppercase text-stone-800">${order.orderType === 'dine-in' ? 'Dine-In' : 'Takeaway'}</span>
          </div>
          <div class="flex justify-between border-b border-stone-200 pb-1.5">
            <span class="text-stone-400">${order.orderType === 'dine-in' ? 'Meja:' : 'Waktu Ambil:'}</span>
            <span class="font-bold text-stone-800">${order.tableNo || order.pickupTime}</span>
          </div>
          <div class="flex justify-between border-b border-stone-200 pb-1.5">
            <span class="text-stone-400">Pemesan:</span>
            <span class="font-bold text-stone-800">${order.customerName} (${order.customerPhone})</span>
          </div>
          <div class="pt-1">
            <span class="font-bold text-stone-700 block mb-1">Rincian Menu:</span>
            ${order.items.map(it => `
              <div class="flex justify-between text-stone-600 text-[11px]">
                <span>${it.qty}x ${it.name} ${it.notes ? `<span class="italic text-amber-700">(${it.notes})</span>` : ''}</span>
                <span class="font-semibold">${store.formatPrice(it.idrPrice * it.qty)}</span>
              </div>
            `).join('')}
          </div>
          <div class="border-t border-stone-200 pt-2 flex justify-between font-bold text-xs">
            <span>Total Tagihan:</span>
            <span class="text-emerald-950">${store.formatPrice(order.total)}</span>
          </div>
        </div>

        <!-- WhatsApp Info Callout -->
        <div class="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-950 text-left flex items-start gap-2 mb-4">
          <i data-lucide="message-circle" class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"></i>
          <div>
            Pesanan Anda telah diarahkan ke WhatsApp Admin (<strong class="font-mono">${CONFIG.adminPhoneDisplay || CONFIG.adminPhone}</strong>). Jika belum terbuka, klik tombol di bawah untuk membuka chat.
          </div>
        </div>

        <div class="flex flex-col gap-2">
          <a 
            href="${waUrl}" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="btn-whatsapp py-2.5 text-xs font-bold flex items-center justify-center gap-2"
          >
            <i data-lucide="message-square" class="w-4 h-4"></i>
            Buka Chat WhatsApp (0851-5620-4526)
          </a>

          <button type="button" class="btn-primary py-2.5 text-xs font-semibold" onclick="window.botaniaGoHistory(); window.closeOrderReceiptModal();">
            Lihat Riwayat & Status Pesanan
          </button>
          <button type="button" class="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-semibold rounded-full transition" onclick="window.closeOrderReceiptModal()">
            Tutup
          </button>
        </div>
      </div>
    `;

    window.closeOrderReceiptModal = () => modal.classList.add('hidden');
    window.botaniaGoHistory = () => {
      window.location.hash = 'riwayat';
      renderCustomerHistory();
    };

    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  // ====================================================
  // 6. RESERVATION MODULE & WHATSAPP RESCHEDULE
  // ====================================================
  let selectedPackageId = 'table';

  function renderPackageSelector() {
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

            <h3 class="font-serif font-bold text-base sm:text-lg text-stone-900">${pkg.name}</h3>
            <p class="text-xs text-stone-500 mt-1 leading-relaxed">${pkg.desc}</p>

            <div class="mt-4 pt-3 border-t border-stone-100">
              <div class="text-[10px] text-stone-400 font-semibold uppercase tracking-wider">Tarif:</div>
              <div class="text-xs sm:text-sm font-bold text-emerald-950 mt-0.5">${pkg.badge}</div>
              ${pkg.depositRequired ? `
                <div class="text-[11px] text-amber-700 font-medium mt-1">
                  • Wajib DP 50% via QRIS ShopeePay
                </div>
              ` : `
                <div class="text-[11px] text-emerald-700 font-medium mt-1">
                  • Konfirmasi langsung tanpa DP
                </div>
              `}
            </div>

            <ul class="mt-3 space-y-1 text-xs text-stone-600">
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
            class="mt-4 w-full py-2 rounded-xl text-xs font-bold transition ${
              isSelected ? 'bg-botania text-white' : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }"
          >
            ${isSelected ? '✓ Paket Terpilih' : 'Pilih Paket'}
          </button>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.reservation-package-card').forEach(card => {
      card.onclick = () => {
        selectedPackageId = card.dataset.packageId;
        renderPackageSelector();
        updateFormForPackage();
      };
    });

    if (window.lucide) window.lucide.createIcons();
  }

  function setupTimeSlots() {
    const timeSelect = document.getElementById('res-time');
    if (!timeSelect) return;

    const slots = [];
    for (let h = CONFIG.openingHourStart; h < CONFIG.openingHourEnd; h++) {
      const hh = String(h).padStart(2, '0');
      slots.push(`${hh}:00`);
      slots.push(`${hh}:30`);
    }
    slots.push('21:30');

    timeSelect.innerHTML = `
      <option value="" disabled selected>Pilih Jam Kunjungan (10.00 – 22.00)</option>
      ${slots.map(t => `<option value="${t}">${t} WIB</option>`).join('')}
    `;

    const dateInput = document.getElementById('res-date');
    if (dateInput) {
      const today = new Date().toISOString().split('T')[0];
      dateInput.min = today;
      dateInput.value = today;
    }
  }

  function updateFormForPackage() {
    const pkg = RESERVATION_TYPES.find(p => p.id === selectedPackageId);
    if (!pkg) return;

    const paxInput = document.getElementById('res-pax');
    const paxHelp = document.getElementById('res-pax-help');
    const dpNoticeCard = document.getElementById('res-dp-notice-card');
    const totalEst = document.getElementById('res-total-estimate');
    const dpEst = document.getElementById('res-dp-estimate');

    if (paxInput) {
      paxInput.min = pkg.minPax;
      paxInput.max = pkg.maxPax;
      if (pkg.id === 'candlelight-dinner') {
        paxInput.value = 2;
        paxInput.disabled = true;
      } else {
        paxInput.disabled = false;
        if (parseInt(paxInput.value) < pkg.minPax) paxInput.value = pkg.minPax;
      }
    }

    if (paxHelp) paxHelp.textContent = `Kapasitas: ${pkg.minPax} - ${pkg.maxPax} ${pkg.unitName}`;

    const pax = parseInt(paxInput?.value || pkg.minPax);
    let total = 0;
    let dp = 0;

    if (pkg.id === 'meeting-room') {
      total = pax * pkg.pricePerUnit;
      dp = Math.round(total * 0.50);
    } else if (pkg.id === 'candlelight-dinner') {
      total = pkg.pricePerUnit;
      dp = Math.round(total * 0.50);
    } else if (pkg.id === 'glass-house-exclusive') {
      total = pkg.pricePerUnit;
      dp = pkg.depositAmount;
    }

    if (dpNoticeCard) {
      if (pkg.depositRequired) {
        dpNoticeCard.classList.remove('hidden');
        if (totalEst) totalEst.textContent = store.formatPrice(total);
        if (dpEst) dpEst.textContent = store.formatPrice(dp);
      } else {
        dpNoticeCard.classList.add('hidden');
      }
    }
  }

  function setupReservationEvents() {
    const paxInput = document.getElementById('res-pax');
    if (paxInput) paxInput.addEventListener('input', updateFormForPackage);

    const form = document.getElementById('botania-reservation-form');
    if (form) {
      form.onsubmit = (e) => {
        e.preventDefault();
        const pkg = RESERVATION_TYPES.find(p => p.id === selectedPackageId);
        if (!pkg) return;

        const name = document.getElementById('res-name')?.value.trim();
        const phone = document.getElementById('res-phone')?.value.trim();
        const email = document.getElementById('res-email')?.value.trim() || 'customer@botania.id';
        const date = document.getElementById('res-date')?.value;
        const time = document.getElementById('res-time')?.value;
        const pax = parseInt(document.getElementById('res-pax')?.value || pkg.minPax);
        const areaPreference = document.getElementById('res-area')?.value || 'Area Glass House (Paling Favorit)';
        const specialNotes = document.getElementById('res-notes')?.value.trim() || '';

        if (!name || !phone || !date || !time) {
          showToast('Mohon lengkapi seluruh formulir wajib.', 'error');
          return;
        }

        let total = 0;
        let dp = 0;
        if (pkg.id === 'meeting-room') {
          total = pax * pkg.pricePerUnit;
          dp = Math.round(total * 0.50);
        } else if (pkg.id === 'candlelight-dinner') {
          total = pkg.pricePerUnit;
          dp = Math.round(total * 0.50);
        } else if (pkg.id === 'glass-house-exclusive') {
          total = pkg.pricePerUnit;
          dp = pkg.depositAmount;
        }

        const payload = {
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
          totalAmount: total,
          depositAmount: dp,
          paymentStatus: pkg.depositRequired ? "DP Lunas (QRIS ShopeePay)" : "Tanpa DP (Reguler)"
        };

        if (pkg.depositRequired && dp > 0) {
          openQrisModal({
            title: `DP 50% - ${pkg.name}`,
            amount: dp,
            amountUSD: dp / CONFIG.usdRate,
            merchant: CONFIG.qrisMerchant,
            description: `DP Reservasi ${pkg.name} (${date} @ ${time} WIB)`,
            onSuccess: () => {
              const res = store.createReservation(payload);
              showReservationVoucherModal(res);
            }
          });
        } else {
          const res = store.createReservation(payload);
          showReservationVoucherModal(res);
        }
      };
    }
  }

  function showReservationVoucherModal(res) {
    const modal = document.getElementById('reservation-voucher-modal');
    const content = document.getElementById('reservation-voucher-content');
    if (!modal || !content) return;

    const waUrl = store.getWhatsAppRescheduleUrl(res);

    content.innerHTML = `
      <div class="p-6 md:p-8">
        <div class="text-center">
          <div class="w-14 h-14 bg-emerald-100 text-emerald-800 rounded-full mx-auto flex items-center justify-center mb-3">
            <i data-lucide="check-circle" class="w-7 h-7"></i>
          </div>
          <span class="badge-gold">Reservasi Berhasil Dikonfirmasi</span>
          <h3 class="font-serif text-2xl font-bold text-stone-900 mt-2">Voucher Reservasi Resmi</h3>
          <p class="text-xs text-stone-500 mt-0.5">Botania Coffee & Eatery • Jl. Slamet Riyadi No. 128, Sukoharjo</p>
        </div>

        <div class="mt-5 border-2 border-dashed border-stone-300 bg-stone-50 rounded-2xl p-4 text-xs space-y-3">
          <div class="flex items-center justify-between border-b border-stone-200 pb-2">
            <div>
              <div class="text-[10px] text-stone-400 font-semibold uppercase">Kode Reservasi:</div>
              <div class="text-base font-bold text-emerald-950 font-mono">${res.id}</div>
            </div>
            <span class="px-2.5 py-1 bg-emerald-800 text-white rounded-full font-bold text-[11px]">${res.status}</span>
          </div>

          <div class="grid grid-cols-2 gap-2.5">
            <div><span class="text-stone-400 block">Nama:</span><strong>${res.customerName}</strong></div>
            <div><span class="text-stone-400 block">WhatsApp:</span><strong>${res.customerPhone}</strong></div>
            <div><span class="text-stone-400 block">Tanggal:</span><strong>${res.date}</strong></div>
            <div><span class="text-stone-400 block">Jam:</span><strong>${res.time} WIB</strong></div>
            <div><span class="text-stone-400 block">Paket:</span><strong class="text-emerald-900">${res.typeName}</strong></div>
            <div><span class="text-stone-400 block">Tamu:</span><strong>${res.pax} Orang</strong></div>
            <div class="col-span-2"><span class="text-stone-400 block">Area:</span><strong>${res.areaPreference}</strong></div>
            ${res.specialNotes ? `<div class="col-span-2 italic text-stone-600 bg-white p-2 rounded-lg border border-stone-200">"${res.specialNotes}"</div>` : ''}
            <div class="col-span-2 pt-1 border-t border-stone-200 flex justify-between font-bold">
              <span>Status Bayar/DP:</span>
              <span class="text-emerald-900">${res.paymentStatus} ${res.depositAmount > 0 ? `(${store.formatPrice(res.depositAmount)})` : ''}</span>
            </div>
          </div>
        </div>

        <!-- WhatsApp Reschedule Box As Required By Prompt -->
        <div class="mt-4 p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2.5">
          <i data-lucide="message-circle" class="w-4 h-4 text-emerald-700 shrink-0 mt-0.5"></i>
          <div>
            <strong class="block mb-0.5">Ingin Mengubah Jadwal / Pembatalan?</strong>
            Gunakan tombol hijau di bawah untuk terhubung langsung ke WhatsApp Admin (<strong class="font-mono">0851-5620-4526</strong>). Kode reservasi & jadwal Anda sudah terisi otomatis.
          </div>
        </div>

        <div class="mt-5 flex flex-col sm:flex-row gap-2.5">
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp flex-1 py-2.5 text-xs font-bold text-center">
            <i data-lucide="message-square" class="w-4 h-4"></i>
            Ubah Jadwal via WhatsApp (0851-5620-4526)
          </a>
          <button type="button" class="px-5 py-2.5 bg-stone-200 hover:bg-stone-300 text-stone-700 text-xs font-semibold rounded-full transition" onclick="window.closeReservationVoucherModal()">
            Tutup
          </button>
        </div>
      </div>
    `;

    window.closeReservationVoucherModal = () => modal.classList.add('hidden');
    modal.classList.remove('hidden');
    if (window.lucide) window.lucide.createIcons();
  }

  // ====================================================
  // 7. CUSTOMER HISTORY VIEW (ORDERS & RESERVATIONS)
  // ====================================================
  function renderCustomerHistory() {
    const resList = document.getElementById('history-reservations-list');
    const ordList = document.getElementById('history-orders-list');
    if (!resList || !ordList) return;

    const reservations = store.reservations;
    const orders = store.orders;

    if (reservations.length === 0) {
      resList.innerHTML = `<div class="p-8 text-center text-stone-400 bg-white rounded-2xl border border-stone-200">Belum ada reservasi.</div>`;
    } else {
      resList.innerHTML = reservations.map(res => {
        const waUrl = store.getWhatsAppRescheduleUrl(res);

        return `
          <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm space-y-3">
            <div class="flex items-center justify-between border-b border-stone-100 pb-2.5">
              <div>
                <span class="text-xs font-mono font-bold text-emerald-950">${res.id}</span>
                <h4 class="font-serif font-bold text-stone-900 text-base">${res.typeName}</h4>
              </div>
              <span class="px-2.5 py-1 rounded-full text-[11px] font-bold ${
                res.status.includes('Diubah') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }">${res.status}</span>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
              <div><span class="text-stone-400 block">Tanggal:</span><strong>${res.date}</strong></div>
              <div><span class="text-stone-400 block">Jam:</span><strong>${res.time} WIB</strong></div>
              <div><span class="text-stone-400 block">Tamu:</span><strong>${res.pax} Orang</strong></div>
              <div><span class="text-stone-400 block">Pembayaran:</span><strong class="text-emerald-900">${res.paymentStatus}</strong></div>
            </div>

            ${res.adminNotes ? `
              <div class="text-xs bg-amber-50 p-2 rounded-xl border border-amber-200 text-amber-900">
                <strong>Catatan Admin WhatsApp:</strong> ${res.adminNotes}
              </div>
            ` : ''}

            <div class="pt-2 border-t border-stone-100 flex flex-wrap items-center justify-between gap-2">
              <button type="button" class="text-xs font-bold text-emerald-900 hover:underline flex items-center gap-1" onclick="window.botaniaViewVoucher('${res.id}')">
                <i data-lucide="ticket" class="w-3.5 h-3.5"></i> Lihat Voucher
              </button>

              <!-- Prominent WhatsApp Reschedule Button Required in prompt -->
              <a href="${waUrl}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp text-xs py-1.5 px-3 font-bold flex items-center gap-1.5">
                <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
                <span>Ubah Jadwal via WhatsApp (0851-5620-4526)</span>
              </a>
            </div>
          </div>
        `;
      }).join('');
    }

    if (orders.length === 0) {
      ordList.innerHTML = `<div class="p-8 text-center text-stone-400 bg-white rounded-2xl border border-stone-200">Belum ada pesanan F&B.</div>`;
    } else {
      ordList.innerHTML = orders.map(ord => {
        const orderWaUrl = store.getWhatsAppOrderUrl ? store.getWhatsAppOrderUrl(ord) : `https://wa.me/6285156204526`;
        return `
        <div class="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-2 text-xs">
          <div class="flex items-center justify-between border-b border-stone-100 pb-2">
            <span class="font-mono font-bold text-emerald-950">${ord.id}</span>
            <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-blue-100 text-blue-800">${ord.orderStatus}</span>
          </div>
          <div class="font-bold text-stone-800">${ord.orderType === 'dine-in' ? `🏛 ${ord.tableNo}` : `🛍 Takeaway: ${ord.pickupTime}`}</div>
          <div class="text-stone-600">
            ${ord.items.map(it => `${it.qty}x ${it.name}`).join(', ')}
          </div>
          <div class="pt-2 border-t border-stone-100 flex justify-between font-bold">
            <span class="text-stone-500">Total Tagihan:</span>
            <span class="text-emerald-950">${store.formatPrice(ord.total)}</span>
          </div>
          <div class="pt-1 flex justify-end">
            <a 
              href="${orderWaUrl}" 
              target="_blank" 
              rel="noopener noreferrer" 
              class="text-xs text-emerald-700 hover:text-emerald-900 font-bold flex items-center gap-1"
            >
              <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
              Chat WA Pesanan Ini
            </a>
          </div>
        </div>
      `;
      }).join('');
    }

    window.botaniaViewVoucher = (resId) => {
      const res = store.reservations.find(r => r.id === resId);
      if (res) showReservationVoucherModal(res);
    };

    if (window.lucide) window.lucide.createIcons();
  }

  // ====================================================
  // 8. ADMIN DASHBOARD MODULE
  // ====================================================
  let activeAdminTab = 'reservations';

  function renderAdminContent() {
    const container = document.getElementById('admin-tab-content');
    if (!container) return;

    if (activeAdminTab === 'overview') {
      const revOrders = store.orders.reduce((sum, o) => sum + (o.total || 0), 0);
      const revDP = store.reservations.reduce((sum, r) => sum + (r.depositAmount || 0), 0);

      container.innerHTML = `
        <div class="space-y-6">
          <div class="bg-gradient-to-r from-emerald-950 to-emerald-900 text-white rounded-3xl p-6 md:p-8 shadow-lg">
            <span class="badge-gold bg-amber-500/20 text-amber-200 border-amber-400/30">Dashboard Operasional</span>
            <h2 class="font-serif text-2xl md:text-3xl font-bold mt-2">Selamat Datang di Portal Admin Botania</h2>
            <p class="text-emerald-200/80 text-xs md:text-sm mt-1 max-w-xl">
              Kelola reservasi meja & meeting room, respon kesepakatan jadwal WhatsApp (0851-5620-4526), pantau pesanan dapur, dan kelola menu.
            </p>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div class="stat-card">
              <div class="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center shrink-0">
                <i data-lucide="wallet" class="w-6 h-6"></i>
              </div>
              <div>
                <div class="text-xs text-stone-500">Total Omzet Masuk</div>
                <div class="text-lg font-bold text-stone-900">${store.formatPrice(revOrders + revDP)}</div>
                <div class="text-[11px] text-emerald-700 mt-0.5">Pesanan + DP Reservasi</div>
              </div>
            </div>

            <div class="stat-card">
              <div class="w-12 h-12 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <i data-lucide="calendar" class="w-6 h-6"></i>
              </div>
              <div>
                <div class="text-xs text-stone-500">Reservasi Masuk</div>
                <div class="text-xl font-bold text-stone-900">${store.reservations.length} Reservasi</div>
                <div class="text-[11px] text-amber-700 mt-0.5">${store.reservations.filter(r => r.depositAmount > 0).length} Paket VIP Ber-DP</div>
              </div>
            </div>

            <div class="stat-card">
              <div class="w-12 h-12 rounded-2xl bg-blue-100 text-blue-800 flex items-center justify-center shrink-0">
                <i data-lucide="shopping-bag" class="w-6 h-6"></i>
              </div>
              <div>
                <div class="text-xs text-stone-500">Pesanan F&B</div>
                <div class="text-xl font-bold text-stone-900">${store.orders.length} Transaksi</div>
                <div class="text-[11px] text-blue-700 mt-0.5">QRIS ShopeePay Sukses</div>
              </div>
            </div>

            <div class="stat-card">
              <div class="w-12 h-12 rounded-2xl bg-purple-100 text-purple-800 flex items-center justify-center shrink-0">
                <i data-lucide="building-2" class="w-6 h-6"></i>
              </div>
              <div>
                <div class="text-xs text-stone-500">Okupansi Ruang</div>
                <div class="text-xl font-bold text-stone-900">82% Rata-rata</div>
                <div class="text-[11px] text-purple-700 mt-0.5">Glass House & Meeting</div>
              </div>
            </div>
          </div>
        </div>
      `;
    } else if (activeAdminTab === 'reservations') {
      container.innerHTML = `
        <div class="space-y-5">
          <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h2 class="font-serif text-xl md:text-2xl font-bold text-stone-900">Kelola Jadwal & Reservasi</h2>
              <p class="text-xs text-stone-500 mt-1">Ubah jadwal pelanggan setelah kesepakatan chat di WhatsApp (0851-5620-4526).</p>
            </div>
            <div class="text-xs bg-emerald-50 text-emerald-800 px-3 py-1.5 rounded-xl border border-emerald-200 font-semibold">
              Admin WA: ${CONFIG.adminPhone}
            </div>
          </div>

          <div class="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            <div class="overflow-x-auto">
              <table class="w-full text-left text-xs">
                <thead>
                  <tr class="bg-stone-50 border-b border-stone-200 text-stone-600 uppercase font-bold tracking-wider">
                    <th class="py-3 px-4">Kode & Pemesan</th>
                    <th class="py-3 px-4">Paket / Ruang</th>
                    <th class="py-3 px-4">Jadwal Kunjungan</th>
                    <th class="py-3 px-4">Tamu</th>
                    <th class="py-3 px-4">Status & DP</th>
                    <th class="py-3 px-4 text-right">Aksi Admin</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-stone-200">
                  ${store.reservations.map(res => `
                    <tr class="hover:bg-stone-50 transition">
                      <td class="py-3.5 px-4">
                        <div class="font-bold text-emerald-950 font-mono">${res.id}</div>
                        <div class="font-semibold text-stone-800">${res.customerName}</div>
                        <div class="text-stone-400">${res.customerPhone}</div>
                      </td>
                      <td class="py-3.5 px-4">
                        <div class="font-semibold text-stone-800">${res.typeName}</div>
                        <div class="text-stone-500 text-[11px]">${res.areaPreference}</div>
                      </td>
                      <td class="py-3.5 px-4">
                        <div class="font-bold text-stone-900">${res.date}</div>
                        <div class="text-emerald-800 font-semibold">${res.time} WIB</div>
                        ${res.lastUpdated ? `<div class="text-[10px] text-stone-400">Diupdate: ${res.lastUpdated}</div>` : ''}
                      </td>
                      <td class="py-3.5 px-4 font-bold text-stone-800">${res.pax} Pax</td>
                      <td class="py-3.5 px-4">
                        <span class="inline-block px-2.5 py-1 rounded-full text-[11px] font-bold ${
                          res.status.includes('Diubah') ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
                        }">${res.status}</span>
                        <div class="text-[11px] text-stone-500 mt-1">${res.paymentStatus} ${res.depositAmount > 0 ? `(${store.formatPrice(res.depositAmount)})` : ''}</div>
                      </td>
                      <td class="py-3.5 px-4 text-right">
                        <div class="flex items-center justify-end gap-1.5">
                          <!-- Action to Update Schedule -->
                          <button 
                            type="button" 
                            class="px-3 py-1.5 bg-emerald-800 hover:bg-emerald-900 text-white font-semibold rounded-lg text-xs flex items-center gap-1 shadow-sm transition"
                            onclick="window.adminEditSchedule('${res.id}')"
                            title="Perbarui Jadwal Setelah Chat WA"
                          >
                            <i data-lucide="edit-3" class="w-3.5 h-3.5"></i>
                            <span>Ubah Jadwal</span>
                          </button>
                          <a 
                            href="https://wa.me/${res.customerPhone ? res.customerPhone.replace(/\D/g, '') : CONFIG.adminPhoneIntl}" 
                            target="_blank" 
                            class="p-1.5 bg-emerald-100 text-emerald-800 rounded-lg hover:bg-emerald-200"
                            title="Chat WhatsApp"
                          >
                            <i data-lucide="message-circle" class="w-3.5 h-3.5"></i>
                          </a>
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

      window.adminEditSchedule = (resId) => {
        const res = store.reservations.find(r => r.id === resId);
        if (!res) return;

        const modal = document.getElementById('admin-edit-schedule-modal');
        const content = document.getElementById('admin-edit-schedule-content');
        if (!modal || !content) return;

        content.innerHTML = `
          <div class="p-6 md:p-8">
            <div class="flex items-center justify-between border-b border-stone-200 pb-3">
              <div>
                <span class="badge-gold">Admin Update Portal</span>
                <h3 class="font-serif text-xl font-bold text-stone-900 mt-1">Perbarui Jadwal Reservasi</h3>
                <p class="text-xs text-stone-500">Kode: <strong class="font-mono text-emerald-950">${res.id}</strong> • ${res.customerName}</p>
              </div>
              <button type="button" class="text-stone-400 hover:text-stone-600" onclick="window.closeAdminEditScheduleModal()">✕</button>
            </div>

            <form id="admin-schedule-form" class="mt-4 space-y-4 text-xs">
              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block font-bold text-stone-700 uppercase mb-1">Tanggal Baru:</label>
                  <input type="date" id="admin-res-date" value="${res.date}" required class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl" />
                </div>
                <div>
                  <label class="block font-bold text-stone-700 uppercase mb-1">Jam Baru (10.00 – 22.00):</label>
                  <input type="text" id="admin-res-time" value="${res.time}" required class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl" />
                </div>
              </div>

              <div class="grid grid-cols-2 gap-3">
                <div>
                  <label class="block font-bold text-stone-700 uppercase mb-1">Jumlah Pax:</label>
                  <input type="number" id="admin-res-pax" value="${res.pax}" class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl" />
                </div>
                <div>
                  <label class="block font-bold text-stone-700 uppercase mb-1">Status Reservasi:</label>
                  <select id="admin-res-status" class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl font-semibold">
                    <option value="Dikonfirmasi" ${res.status === 'Dikonfirmasi' ? 'selected' : ''}>Dikonfirmasi</option>
                    <option value="Jadwal Diubah (Dikonfirmasi)" ${res.status.includes('Diubah') ? 'selected' : ''}>Jadwal Diubah (Dikonfirmasi via WA)</option>
                    <option value="Selesai" ${res.status === 'Selesai' ? 'selected' : ''}>Selesai</option>
                    <option value="Dibatalkan" ${res.status === 'Dibatalkan' ? 'selected' : ''}>Dibatalkan</option>
                  </select>
                </div>
              </div>

              <div>
                <label class="block font-bold text-stone-700 uppercase mb-1">Catatan Kesepakatan WhatsApp Admin:</label>
                <textarea id="admin-res-notes" rows="3" class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl" placeholder="Contoh: Disepakati pergeseran jadwal via WhatsApp pada 20 Nov 11:35 WIB...">${res.adminNotes || ''}</textarea>
              </div>

              <div class="pt-3 border-t border-stone-200 flex justify-end gap-2">
                <button type="button" class="px-4 py-2 bg-stone-200 hover:bg-stone-300 text-stone-700 rounded-full font-semibold" onclick="window.closeAdminEditScheduleModal()">Batal</button>
                <button type="submit" class="btn-primary py-2 px-5 text-xs font-semibold">Simpan Pembaruan Jadwal</button>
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
            modal.classList.add('hidden');
            showToast(`Jadwal ${resId} berhasil diperbarui di sistem!`, 'success');
          };
        }

        window.closeAdminEditScheduleModal = () => modal.classList.add('hidden');
        modal.classList.remove('hidden');
      };
    } else if (activeAdminTab === 'orders') {
      container.innerHTML = `
        <div class="space-y-5">
          <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
            <h2 class="font-serif text-xl font-bold text-stone-900">Aliran Pesanan F&B Dapur</h2>
            <span class="text-xs font-bold text-stone-500">Total: ${store.orders.length} Pesanan</span>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            ${store.orders.map(ord => `
              <div class="bg-white rounded-2xl border border-stone-200 p-4 shadow-sm space-y-3 text-xs">
                <div class="flex justify-between items-center border-b border-stone-100 pb-2">
                  <span class="font-mono font-bold text-emerald-950">${ord.id}</span>
                  <span class="px-2 py-0.5 rounded-full font-bold bg-amber-100 text-amber-800">${ord.orderStatus}</span>
                </div>
                <div>
                  <div class="font-bold text-stone-900">${ord.customerName}</div>
                  <div class="text-stone-500">${ord.orderType === 'dine-in' ? ord.tableNo : ord.pickupTime}</div>
                </div>
                <div class="bg-stone-50 p-2.5 rounded-xl border border-stone-200 space-y-1">
                  ${ord.items.map(it => `
                    <div class="flex justify-between text-stone-700">
                      <span>${it.qty}x ${it.name} ${it.notes ? `<span class="italic text-amber-700">(${it.notes})</span>` : ''}</span>
                      <span class="font-semibold">${store.formatPrice(it.idrPrice * it.qty)}</span>
                    </div>
                  `).join('')}
                </div>
                <div class="flex justify-between font-bold pt-1 border-t border-stone-100">
                  <span>Total:</span>
                  <span class="text-emerald-950">${store.formatPrice(ord.total)}</span>
                </div>
                <div class="pt-2 flex items-center gap-2">
                  <span class="text-[11px] text-stone-400 font-bold uppercase">Ubah:</span>
                  <select class="flex-1 px-2 py-1 text-xs bg-stone-100 border border-stone-300 rounded-lg font-semibold" onchange="window.adminSetOrderStatus('${ord.id}', this.value)">
                    <option value="Menunggu Diproses" ${ord.orderStatus === 'Menunggu Diproses' ? 'selected' : ''}>Menunggu</option>
                    <option value="Sedang Dimasak" ${ord.orderStatus === 'Sedang Dimasak' ? 'selected' : ''}>Sedang Dimasak</option>
                    <option value="Siap Diambil" ${ord.orderStatus.includes('Siap') ? 'selected' : ''}>Siap Disajikan / Diambil</option>
                    <option value="Selesai" ${ord.orderStatus === 'Selesai' ? 'selected' : ''}>Selesai</option>
                  </select>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;

      window.adminSetOrderStatus = (ordId, status) => {
        store.updateOrderStatus(ordId, status);
        showToast(`Pesanan ${ordId} status diubah ke ${status}`, 'success');
      };
    } else if (activeAdminTab === 'menu') {
      container.innerHTML = `
        <div class="space-y-5">
          <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
            <div>
              <h2 class="font-serif text-xl font-bold text-stone-900">Katalog Menu & Harga</h2>
              <p class="text-xs text-stone-500">Harga otomatis dikonversi ke USD kurs Rp 18.100.</p>
            </div>
            <button type="button" class="btn-primary py-2 px-4 text-xs font-semibold" onclick="window.adminAddMenu()">
              + Tambah Menu
            </button>
          </div>

          <div class="bg-white rounded-2xl border border-stone-200 shadow-sm overflow-hidden">
            <table class="w-full text-left text-xs">
              <thead class="bg-stone-50 border-b border-stone-200 font-bold text-stone-600 uppercase">
                <tr>
                  <th class="py-3 px-4">Menu</th>
                  <th class="py-3 px-4">Kategori</th>
                  <th class="py-3 px-4">Harga IDR & USD</th>
                  <th class="py-3 px-4">Status</th>
                  <th class="py-3 px-4 text-right">Edit</th>
                </tr>
              </thead>
              <tbody class="divide-y divide-stone-200">
                ${store.menu.map(it => `
                  <tr class="hover:bg-stone-50">
                    <td class="py-3 px-4 flex items-center gap-3">
                      <img src="${it.image}" alt="${it.name}" class="w-9 h-9 rounded-lg object-cover" />
                      <div>
                        <div class="font-bold text-stone-900">${it.name}</div>
                        ${it.badge ? `<span class="badge-gold text-[10px] py-0 px-2">${it.badge}</span>` : ''}
                      </div>
                    </td>
                    <td class="py-3 px-4 font-semibold text-stone-700 capitalize">${it.category}</td>
                    <td class="py-3 px-4 font-bold text-emerald-950">${store.formatPrice(it.idrPrice, it.usdPrice)}</td>
                    <td class="py-3 px-4">
                      <button type="button" class="px-2.5 py-1 rounded-full text-[11px] font-bold ${
                        it.isAvailable !== false ? 'bg-emerald-100 text-emerald-800' : 'bg-red-100 text-red-800'
                      }" onclick="window.adminToggleMenu('${it.id}')">
                        ${it.isAvailable !== false ? '● Tersedia' : '✕ Habis'}
                      </button>
                    </td>
                    <td class="py-3 px-4 text-right">
                      <button type="button" class="p-1.5 bg-stone-100 rounded-lg hover:bg-stone-200" onclick="window.adminChangePrice('${it.id}')">
                        <i data-lucide="edit" class="w-3.5 h-3.5"></i>
                      </button>
                    </td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>
      `;

      window.adminToggleMenu = (id) => store.toggleMenuItemAvailability(id);
      window.adminChangePrice = (id) => {
        const item = store.menu.find(m => m.id === id);
        if (!item) return;
        const res = prompt(`Masukkan harga baru (IDR) untuk "${item.name}":`, item.idrPrice);
        if (res) {
          const num = parseInt(res.replace(/\D/g, ''));
          if (num > 0) {
            store.updateMenuItem(id, { idrPrice: num });
            showToast(`Harga ${item.name} diperbarui!`, 'success');
          }
        }
      };
      window.adminAddMenu = () => {
        const name = prompt("Nama menu:");
        if (!name) return;
        const price = prompt("Harga IDR (misal: 65000):", "65000");
        store.addMenuItem({
          name,
          category: "signature-coffee",
          idrPrice: parseInt(price?.replace(/\D/g, '') || "65000"),
          image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop",
          desc: "Kreasi menu baru istimewa Botania.",
          badge: "Baru"
        });
        showToast(`Menu ${name} berhasil ditambahkan!`, 'success');
      };
    } else if (activeAdminTab === 'promos') {
      container.innerHTML = `
        <div class="space-y-5">
          <div class="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm">
            <h2 class="font-serif text-xl font-bold text-stone-900">Kelola Promo & Themed Event</h2>
            <p class="text-xs text-stone-500 mt-1">Acara rutin "Back to 90's" dan paket promo harian.</p>
          </div>
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm text-xs space-y-2">
              <span class="badge-gold">Event Rutin</span>
              <h3 class="font-serif font-bold text-stone-900 text-base">Back to 90’s Acoustic Weekend</h3>
              <p class="text-stone-600">Setiap Sabtu malam pukul 19.30 – 21.30 WIB di Glass House.</p>
            </div>
            <div class="bg-white rounded-2xl border border-stone-200 p-5 shadow-sm text-xs space-y-2">
              <span class="badge-gold">Daily Combo</span>
              <h3 class="font-serif font-bold text-stone-900 text-base">Paket Mornings Sunny Side-Up</h3>
              <p class="text-stone-600">Berlaku pukul 10.00 – 13.00 WIB setiap hari seharga Rp 108.600 ($6.00).</p>
            </div>
          </div>
        </div>
      `;
    } else if (activeAdminTab === 'reports') {
      const orderTotal = store.orders.reduce((acc, o) => acc + (o.total || 0), 0);
      const dpTotal = store.reservations.reduce((acc, r) => acc + (r.depositAmount || 0), 0);
      const grandTotal = orderTotal + dpTotal;

      container.innerHTML = `
        <div class="space-y-6">
          <div class="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex justify-between items-center">
            <div>
              <h2 class="font-serif text-xl font-bold text-stone-900">Laporan Penjualan & Reservasi</h2>
              <p class="text-xs text-stone-500 mt-1">Ringkasan penerimaan QRIS ShopeePay Botania.</p>
            </div>
            <button type="button" class="btn-primary py-2 px-4 text-xs font-semibold" onclick="window.print()">
              <i data-lucide="printer" class="w-3.5 h-3.5"></i> Cetak Laporan
            </button>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div class="bg-white p-5 rounded-2xl border border-stone-200">
              <div class="text-[11px] text-stone-400 font-bold uppercase">Total F&B Terjual</div>
              <div class="text-lg font-bold text-emerald-950 mt-1">${store.formatPrice(orderTotal)}</div>
            </div>
            <div class="bg-white p-5 rounded-2xl border border-stone-200">
              <div class="text-[11px] text-stone-400 font-bold uppercase">Total DP Paket Acara</div>
              <div class="text-lg font-bold text-emerald-950 mt-1">${store.formatPrice(dpTotal)}</div>
            </div>
            <div class="bg-emerald-950 text-white p-5 rounded-2xl shadow-md">
              <div class="text-[11px] text-emerald-300 font-bold uppercase">Total Omzet Bersih</div>
              <div class="text-xl font-bold text-amber-300 mt-1">${store.formatPrice(grandTotal)}</div>
            </div>
          </div>
        </div>
      `;
    } else if (activeAdminTab === 'media') {
      container.innerHTML = `
        <div class="space-y-6">
          <div class="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span class="badge-gold">Studio Foto & Media Terintegrasi</span>
              <h2 class="font-serif text-xl font-bold text-stone-900 mt-1">Kelola, Edit & Upload Foto Website</h2>
              <p class="text-xs text-stone-500 mt-0.5">Unggah foto baru untuk menu makanan, fasilitas ruangan glass house, banner promo, atau wallpaper.</p>
            </div>
            <a 
              href="./upload-foto.html" 
              target="_blank" 
              class="btn-primary py-2.5 px-5 text-xs font-semibold flex items-center gap-2"
            >
              <i data-lucide="external-link" class="w-4 h-4"></i>
              Buka Halaman Studio Foto Lengkap
            </a>
          </div>

          <!-- Quick Replace Box inside Admin Dashboard -->
          <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <!-- Quick Upload Form -->
            <div class="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4 text-xs">
              <h3 class="font-serif font-bold text-base text-stone-900">Upload & Ganti Cepat Foto Item</h3>
              
              <div>
                <label class="block font-bold text-stone-700 uppercase mb-1">Pilih Target yang Ingin Diganti:</label>
                <select id="admin-quick-target-select" class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl font-semibold">
                  <optgroup label="Menu Makanan & Minuman">
                    ${store.menu.map(m => `<option value="menu:${m.id}">🍽 ${m.name}</option>`).join('')}
                  </optgroup>
                  <optgroup label="Fasilitas & Ruangan">
                    ${(store.spaces || SPACES_FACILITIES).map(s => `<option value="facility:${s.id}">🏛 ${s.name}</option>`).join('')}
                  </optgroup>
                  <optgroup label="Promo & Event">
                    ${(store.promos || PROMOS_EVENTS).map(p => `<option value="promo:${p.id}">🎉 ${p.title}</option>`).join('')}
                  </optgroup>
                  <optgroup label="Halaman Utama">
                    <option value="hero:main">🌟 Wallpaper Utama Beranda (Hero)</option>
                  </optgroup>
                </select>
              </div>

              <div>
                <label class="block font-bold text-stone-700 uppercase mb-1">Pilih File Foto Baru dari Komputer / HP:</label>
                <input type="file" id="admin-quick-file-input" accept="image/*" class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl" />
              </div>

              <div>
                <label class="block font-bold text-stone-700 uppercase mb-1">Atau Masukkan URL Link Foto:</label>
                <input type="url" id="admin-quick-url-input" placeholder="https://..." class="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl" />
              </div>

              <div id="admin-quick-preview-box" class="p-3 bg-stone-50 rounded-xl border border-stone-200 flex items-center gap-3">
                <img id="admin-quick-preview-img" src="${store.menu[0]?.image || ''}" class="w-14 h-14 rounded-lg object-cover bg-stone-200 border" />
                <div>
                  <div class="font-bold text-stone-800" id="admin-quick-preview-name">${store.menu[0]?.name || ''}</div>
                  <div class="text-[11px] text-stone-400">Pratinjau foto yang akan diganti</div>
                </div>
              </div>

              <button type="button" id="admin-quick-save-btn" class="w-full btn-gold py-2.5 text-xs font-bold flex items-center justify-center gap-2">
                <i data-lucide="check" class="w-4 h-4"></i>
                Simpan & Pasang Foto Sekarang
              </button>
            </div>

            <!-- Library / Recent Media List -->
            <div class="bg-white p-6 rounded-2xl border border-stone-200 shadow-sm space-y-4 text-xs">
              <div class="flex justify-between items-center">
                <h3 class="font-serif font-bold text-base text-stone-900">Foto Menu & Fasilitas Aktif</h3>
                <span class="text-stone-400 font-medium">Klik untuk ganti foto</span>
              </div>
              <div class="grid grid-cols-3 gap-2.5 max-h-96 overflow-y-auto p-1">
                ${store.menu.slice(0, 9).map(m => `
                  <div class="rounded-xl overflow-hidden border border-stone-200 relative group cursor-pointer" onclick="window.adminSelectTargetPhoto('menu', '${m.id}')">
                    <img src="${m.image}" alt="${m.name}" class="w-full h-20 object-cover" />
                    <div class="p-1 bg-white text-[10px] font-bold truncate text-stone-800">${m.name}</div>
                    <div class="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center text-white text-[10px] font-bold">
                      Ganti Foto
                    </div>
                  </div>
                `).join('')}
              </div>
              <a href="./upload-foto.html" target="_blank" class="block text-center text-emerald-800 font-bold hover:underline pt-2">
                Buka Editor & Pengunggah Foto Lengkap (Rotasi, Zoom, Filter) →
              </a>
            </div>
          </div>
        </div>
      `;

      // Quick Upload handlers
      const targetSel = document.getElementById('admin-quick-target-select');
      const fileInp = document.getElementById('admin-quick-file-input');
      const urlInp = document.getElementById('admin-quick-url-input');
      const prevImg = document.getElementById('admin-quick-preview-img');
      const prevName = document.getElementById('admin-quick-preview-name');
      const saveBtn = document.getElementById('admin-quick-save-btn');

      let quickDataUrl = '';

      window.adminSelectTargetPhoto = (category, id) => {
        if (targetSel) {
          targetSel.value = `${category}:${id}`;
          targetSel.dispatchEvent(new Event('change'));
        }
      };

      if (targetSel && prevImg && prevName) {
        targetSel.onchange = () => {
          const [cat, id] = targetSel.value.split(':');
          if (cat === 'menu') {
            const m = store.menu.find(it => it.id === id);
            if (m) { prevImg.src = m.image; prevName.textContent = m.name; }
          } else if (cat === 'facility') {
            const s = (store.spaces || SPACES_FACILITIES).find(it => it.id === id);
            if (s) { prevImg.src = s.image; prevName.textContent = s.name; }
          } else if (cat === 'promo') {
            const p = (store.promos || PROMOS_EVENTS).find(it => it.id === id);
            if (p) { prevImg.src = p.image; prevName.textContent = p.title; }
          } else if (cat === 'hero') {
            prevImg.src = store.heroImage || '';
            prevName.textContent = "Wallpaper Utama Beranda";
          }
        };
      }

      if (fileInp) {
        fileInp.onchange = (e) => {
          const file = e.target.files[0];
          if (!file) return;
          const reader = new FileReader();
          reader.onload = (evt) => {
            quickDataUrl = evt.target.result;
            if (prevImg) prevImg.src = quickDataUrl;
            showToast("Foto berhasil dimuat, klik Simpan untuk menerapkan");
          };
          reader.readAsDataURL(file);
        };
      }

      if (urlInp) {
        urlInp.oninput = (e) => {
          const val = e.target.value.trim();
          if (val) {
            quickDataUrl = val;
            if (prevImg) prevImg.src = quickDataUrl;
          }
        };
      }

      if (saveBtn) {
        saveBtn.onclick = () => {
          if (!quickDataUrl) {
            showToast("Pilih file foto atau masukkan link URL terlebih dahulu", "error");
            return;
          }
          const [cat, id] = targetSel.value.split(':');
          if (cat === 'menu') {
            const item = store.menu.find(m => m.id === id);
            if (item) {
              item.image = quickDataUrl;
              try { localStorage.setItem(store.STORAGE_KEYS.MENU, JSON.stringify(store.menu)); } catch(e){}
              showToast(`Foto menu "${item.name}" berhasil diganti!`, 'success');
            }
          } else if (cat === 'facility') {
            const spaces = store.spaces || [...SPACES_FACILITIES];
            const space = spaces.find(s => s.id === id);
            if (space) {
              space.image = quickDataUrl;
              store.spaces = spaces;
              try { localStorage.setItem(store.STORAGE_KEYS.SPACES, JSON.stringify(spaces)); } catch(e){}
              showToast(`Foto fasilitas "${space.name}" berhasil diganti!`, 'success');
            }
          } else if (cat === 'promo') {
            const promos = store.promos || [...PROMOS_EVENTS];
            const promo = promos.find(p => p.id === id);
            if (promo) {
              promo.image = quickDataUrl;
              store.promos = promos;
              try { localStorage.setItem(store.STORAGE_KEYS.PROMOS, JSON.stringify(promos)); } catch(e){}
              showToast(`Banner promo "${promo.title}" berhasil diganti!`, 'success');
            }
          } else if (cat === 'hero') {
            store.heroImage = quickDataUrl;
            try { localStorage.setItem(store.STORAGE_KEYS.HERO, quickDataUrl); } catch(e){}
            const heroBg = document.getElementById('hero-main-bg');
            if (heroBg) heroBg.src = quickDataUrl;
            showToast("Wallpaper utama beranda berhasil diganti!", 'success');
          }

          renderAdminContent();
          renderMenuItems();
          renderFacilitiesGallery();
          renderPromosSection();
        };
      }
    }

    if (window.lucide) window.lucide.createIcons();
  }

  function setupAdminEvents() {
    document.querySelectorAll('.admin-tab-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        activeAdminTab = btn.dataset.adminTab;
        document.querySelectorAll('.admin-tab-btn').forEach(b => b.classList.remove('active', 'bg-emerald-900/10', 'text-emerald-950', 'font-bold'));
        btn.classList.add('active', 'bg-emerald-900/10', 'text-emerald-950', 'font-bold');
        renderAdminContent();
      });
    });
  }

  // ====================================================
  // 9. APP INITIALIZATION & ROUTING
  // ====================================================
  function initApp() {
    // Setup routing
    const views = document.querySelectorAll('.page-view');
    const navLinks = document.querySelectorAll('.nav-link-btn');

    function showView(viewId) {
      if (viewId === 'admin' && store.activeRole !== 'admin') {
        viewId = 'home';
        if (window.location.hash === '#admin') {
          history.replaceState(null, '', '#home');
        }
        showToast('Aktifkan Mode Admin untuk mengakses Dashboard Admin.', 'info');
      }

      views.forEach(v => {
        if (v.id === `view-${viewId}`) v.classList.remove('hidden');
        else v.classList.add('hidden');
      });

      navLinks.forEach(link => {
        if (link.dataset.view === viewId) link.classList.add('active', 'text-botania');
        else link.classList.remove('active', 'text-botania');
      });

      if (viewId === 'riwayat') renderCustomerHistory();
      if (viewId === 'admin') renderAdminContent();

      const activeSection = document.getElementById(`view-${viewId}`);
      if (activeSection) {
        activeSection.querySelectorAll('video[autoplay]').forEach(vid => {
          vid.muted = true;
          const playPromise = vid.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        });
      }

      window.scrollTo({ top: 0, behavior: 'smooth' });

      const mobileMenu = document.getElementById('mobile-menu');
      if (mobileMenu) mobileMenu.classList.add('hidden');

      if (window.lucide) window.lucide.createIcons();
    }

    window.addEventListener('hashchange', () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      showView(hash);
    });

    document.querySelectorAll('[data-view]').forEach(btn => {
      btn.onclick = (e) => {
        e.preventDefault();
        window.location.hash = btn.dataset.view;
      };
    });

    // Mobile nav toggle
    const mobileToggle = document.getElementById('mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileToggle && mobileMenu) {
      mobileToggle.onclick = () => mobileMenu.classList.toggle('hidden');
    }

    // Role toggle
    document.querySelectorAll('.role-toggle-btn').forEach(btn => {
      btn.onclick = () => {
        const nextRole = store.activeRole === 'customer' ? 'admin' : 'customer';
        store.setActiveRole(nextRole);
        if (nextRole === 'admin') {
          window.location.hash = 'admin';
          showToast('Beralih ke Portal Admin Botania', 'info');
        } else {
          window.location.hash = 'home';
          showToast('Beralih ke Tampilan Pelanggan', 'info');
        }
      };
    });

    function updateRolePills() {
      const isAdmin = store.activeRole === 'admin';
      document.querySelectorAll('.active-role-pill').forEach(pill => {
        if (isAdmin) {
          pill.textContent = 'Mode: Admin';
          pill.className = 'active-role-pill px-3 py-1 bg-amber-500 text-stone-900 rounded-full text-xs font-bold shadow-sm';
        } else {
          pill.textContent = 'Mode: Pelanggan';
          pill.className = 'active-role-pill px-3 py-1 bg-stone-100 text-stone-700 hover:bg-stone-200 rounded-full text-xs font-semibold border border-stone-300';
        }
      });

      document.querySelectorAll('.admin-only-link, .admin-nav-item-link').forEach(el => {
        if (isAdmin) {
          el.classList.remove('hidden');
        } else {
          el.classList.add('hidden');
        }
      });
    }
    updateRolePills();

    // Currency toggle
    function updateCurrencyButtons() {
      document.querySelectorAll('.currency-toggle-btn').forEach(btn => {
        const isUSD = store.currency === 'USD';
        btn.innerHTML = `<i data-lucide="coins" class="w-3.5 h-3.5"></i> <span>${isUSD ? 'USD ($)' : 'IDR (Rp)'}</span>`;
      });
      if (window.lucide) window.lucide.createIcons();
    }

    document.querySelectorAll('.currency-toggle-btn').forEach(btn => {
      btn.onclick = () => {
        const nextCurr = store.currency === 'IDR' ? 'USD' : 'IDR';
        store.setCurrency(nextCurr);
        updateCurrencyButtons();
        showToast(`Mata uang diubah ke ${nextCurr}`, 'info');
      };
    });
    updateCurrencyButtons();

    // Render Highlights, Facilities, Promos, Testimonials
    const heroBg = document.getElementById('hero-main-bg');
    if (heroBg && store.heroImage) heroBg.src = store.heroImage;

    renderLandingHighlights();
    renderFacilitiesGallery();
    renderPromosSection();
    renderTestimonials();

    // Init menu, cart, reservations, admin
    renderCategoryTabs();
    renderMenuItems();
    setupMenuEvents();
    setupCartEvents();
    updateCartBadge();
    renderPackageSelector();
    setupTimeSlots();
    setupReservationEvents();
    setupAdminEvents();

    // Contact WhatsApp Form handler
    const contactForm = document.getElementById('contact-whatsapp-form');
    if (contactForm) {
      contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const cName = document.getElementById('contact-name')?.value.trim() || '-';
        const cPhone = document.getElementById('contact-phone')?.value.trim() || '-';
        const cTopic = document.getElementById('contact-topic')?.value || 'Pertanyaan Umum';
        const cMsg = document.getElementById('contact-message')?.value.trim() || '-';

        const waText =
          `*PESAN PENGUNJUNG - BOTANIA COFFEE & EATERY*\n` +
          `-----------------------------------\n` +
          `👤 *Nama*: ${cName}\n` +
          `📱 *No. WhatsApp*: ${cPhone}\n` +
          `🏷️ *Topik*: ${cTopic}\n\n` +
          `💬 *Pesan*:\n${cMsg}\n` +
          `-----------------------------------\n` +
          `Dikirim melalui halaman Kontak Website Botania.`;

        const waUrl = `https://wa.me/${CONFIG.adminPhoneIntl}?text=${encodeURIComponent(waText)}`;
        window.open(waUrl, '_blank', 'noopener,noreferrer');
        showToast('Pesan Anda disiapkan & diarahkan ke WhatsApp Admin Botania!', 'success');
        contactForm.reset();
      });
    }

    // Store subscriptions
    store.subscribe((event) => {
      if (event === 'currency_changed' || event === 'menu_updated') {
        renderMenuItems();
        renderCartItems();
      } else if (event === 'cart_updated') {
        updateCartBadge();
        renderCartItems();
      } else if (event === 'reservations_updated' || event === 'orders_updated') {
        renderCustomerHistory();
        renderAdminContent();
      } else if (event === 'role_changed') {
        updateRolePills();
      }
    });

    // Initial show view based on hash
    const initialHash = window.location.hash.replace('#', '') || 'home';
    showView(initialHash);
  }

  function renderLandingHighlights() {
    const container = document.getElementById('landing-special-packages');
    if (!container) return;

    container.innerHTML = `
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

  function renderFacilitiesGallery() {
    const container = document.getElementById('facilities-gallery-grid');
    if (!container) return;

    const spaces = store.spaces && store.spaces.length > 0 ? store.spaces : SPACES_FACILITIES;

    container.innerHTML = spaces.map(space => `
      <div class="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm card-hover flex flex-col justify-between">
        <div>
          <div class="relative h-52 w-full overflow-hidden">
            <img src="${space.image}" alt="${space.name}" class="w-full h-full object-cover hover:scale-105 transition-transform duration-700" loading="lazy" />
            <div class="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
            <div class="absolute bottom-4 left-4 right-4 text-white">
              <span class="badge-gold text-[10px] py-0.5 px-2 bg-black/40 text-amber-300 border-amber-300/30">${space.tagline}</span>
              <h4 class="font-serif font-bold text-lg text-white mt-1">${space.name}</h4>
            </div>
          </div>

          <div class="p-5">
            <p class="text-xs text-stone-600 leading-relaxed">${space.desc}</p>
            <div class="mt-3 pt-2.5 border-t border-stone-100 flex flex-wrap gap-1">
              ${space.features.map(f => `
                <span class="text-[10px] bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full border border-stone-200">• ${f}</span>
              `).join('')}
            </div>
          </div>
        </div>

        <div class="p-5 pt-0">
          <a href="#reservasi" class="w-full py-2 rounded-full border border-stone-300 hover:border-emerald-800 text-stone-700 hover:text-emerald-900 text-xs font-semibold flex items-center justify-center gap-2 transition">
            <span>Pilih Area Ini Saat Reservasi</span>
            <i data-lucide="arrow-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    `).join('');
  }

  function renderPromosSection() {
    const container = document.getElementById('promos-events-grid');
    if (!container) return;

    const promos = store.promos && store.promos.length > 0 ? store.promos : PROMOS_EVENTS;

    container.innerHTML = promos.map(item => `
      <div class="bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm card-hover flex flex-col justify-between">
        <div>
          <div class="relative h-44 w-full overflow-hidden">
            <img src="${item.image}" alt="${item.title}" class="w-full h-full object-cover" />
            <span class="absolute top-3 left-3 badge-gold shadow">${item.badge}</span>
          </div>
          <div class="p-5">
            <div class="text-[11px] font-bold text-emerald-800 flex items-center gap-1 mb-1">
              <i data-lucide="calendar" class="w-3 h-3"></i>
              <span>${item.date}</span>
            </div>
            <h3 class="font-serif font-bold text-lg text-stone-900">${item.title}</h3>
            <p class="text-xs text-stone-600 mt-2 leading-relaxed">${item.desc}</p>
          </div>
        </div>
        <div class="p-5 pt-0">
          <a href="${item.targetType === 'order' ? '#menu' : '#reservasi'}" class="btn-primary w-full text-xs py-2.5 text-center font-semibold">
            ${item.actionText} →
          </a>
        </div>
      </div>
    `).join('');
  }

  function renderTestimonials() {
    const container = document.getElementById('testimonials-grid');
    if (!container) return;

    container.innerHTML = REVIEWS.map(r => `
      <div class="glass-panel rounded-3xl p-5 border border-stone-200/80 shadow-sm card-hover flex flex-col justify-between">
        <div>
          <div class="flex items-center gap-1 text-amber-500 mb-2">
            ${Array(r.rating).fill('★').join('')}
          </div>
          <p class="text-xs text-stone-700 leading-relaxed italic">"${r.comment}"</p>
        </div>
        <div class="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
          <div>
            <h5 class="font-bold text-xs text-stone-900">${r.name}</h5>
            <span class="text-[11px] text-stone-500">${r.role}</span>
          </div>
          <span class="text-[10px] text-stone-400">${r.date}</span>
        </div>
      </div>
    `).join('');
  }

  // Global exports
  window.BotaniaStore = store;

  // DOM ready trigger
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }

})();
