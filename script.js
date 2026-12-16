// ============================================================
//  Fitline — script.js  |  Kenya's Premier Fashion & Style Store
// ============================================================

// ===== SUPPORT CONTACT — change the number here and it updates the chatbot and every page footer =====
var SUPPORT_WHATSAPP = '254700000000'; // international format, digits only (no "+" or spaces). PLACEHOLDER: replace with your real support number
var SUPPORT_EMAIL = 'support@fitline.co.ke';
function formatSupportPhone() {
  var n = SUPPORT_WHATSAPP;
  return '+' + n.slice(0, 3) + ' ' + n.slice(3, 6) + ' ' + n.slice(6, 9) + ' ' + n.slice(9);
}
function supportWhatsAppLink(message) {
  return 'https://wa.me/' + SUPPORT_WHATSAPP + '?text=' + encodeURIComponent(message || 'Hi Fitline, I need some help.');
}

// ===== CENTRAL PRODUCT CATALOG (SHOP + OUTFIT-BUILDER PRODUCTS) =====
var PRODUCTS_DATA = [
  {
    id: 'mens-chinos', outfitOnly: true, name: "Men's Chinos", price: 2200, originalPrice: 2200, discount: '',
    category: "Men's Fashion", categorySlug: 'mens-fashion', rating: 4.5, reviews: 0, stockCount: 10,
    express: false, flashSale: false,
    image: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27400%27%20height%3D%27400%27%3E%3Crect%20width%3D%27400%27%20height%3D%27400%27%20fill%3D%27%23333%27/%3E%3Ctext%20x%3D%27200%27%20y%3D%27210%27%20fill%3D%27%23e0c080%27%20font-size%3D%2740%27%20text-anchor%3D%27middle%27%3EChinos%3C/text%3E%3C/svg%3E", imageLarge: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27400%27%20height%3D%27400%27%3E%3Crect%20width%3D%27400%27%20height%3D%27400%27%20fill%3D%27%23333%27/%3E%3Ctext%20x%3D%27200%27%20y%3D%27210%27%20fill%3D%27%23e0c080%27%20font-size%3D%2740%27%20text-anchor%3D%27middle%27%3EChinos%3C/text%3E%3C/svg%3E",
    vibes: ['weekend-chill'], personas: ['minimalist'], colors: ['#2c3e50'],
    sizes: ['S', 'M', 'L', 'XL'], description: "Men's Chinos for everyday wear.",
    features: ['Comfortable fit'], outfitRole: 'bottom'
  },
  {
    id: 'mens-jeans', outfitOnly: true, name: "Men's Straight Jeans", price: 2600, originalPrice: 2600, discount: '',
    category: "Men's Fashion", categorySlug: 'mens-fashion', rating: 4.5, reviews: 0, stockCount: 10,
    express: false, flashSale: false,
    image: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27400%27%20height%3D%27400%27%3E%3Crect%20width%3D%27400%27%20height%3D%27400%27%20fill%3D%27%23333%27/%3E%3Ctext%20x%3D%27200%27%20y%3D%27210%27%20fill%3D%27%23e0c080%27%20font-size%3D%2740%27%20text-anchor%3D%27middle%27%3EJeans%3C/text%3E%3C/svg%3E", imageLarge: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27400%27%20height%3D%27400%27%3E%3Crect%20width%3D%27400%27%20height%3D%27400%27%20fill%3D%27%23333%27/%3E%3Ctext%20x%3D%27200%27%20y%3D%27210%27%20fill%3D%27%23e0c080%27%20font-size%3D%2740%27%20text-anchor%3D%27middle%27%3EJeans%3C/text%3E%3C/svg%3E",
    vibes: ['weekend-chill'], personas: ['minimalist'], colors: ['#2c3e50'],
    sizes: ['S', 'M', 'L', 'XL'], description: "Men's Straight Jeans for everyday wear.",
    features: ['Comfortable fit'], outfitRole: 'bottom'
  },
  {
    id: 'womens-blouse', outfitOnly: true, name: "Women's Blouse", price: 1800, originalPrice: 1800, discount: '',
    category: "Women's Fashion", categorySlug: 'womens-fashion', rating: 4.5, reviews: 0, stockCount: 10,
    express: false, flashSale: false,
    image: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27400%27%20height%3D%27400%27%3E%3Crect%20width%3D%27400%27%20height%3D%27400%27%20fill%3D%27%23333%27/%3E%3Ctext%20x%3D%27200%27%20y%3D%27210%27%20fill%3D%27%23e0c080%27%20font-size%3D%2740%27%20text-anchor%3D%27middle%27%3EBlouse%3C/text%3E%3C/svg%3E", imageLarge: "data:image/svg+xml,%3Csvg%20xmlns%3D%27http%3A//www.w3.org/2000/svg%27%20width%3D%27400%27%20height%3D%27400%27%3E%3Crect%20width%3D%27400%27%20height%3D%27400%27%20fill%3D%27%23333%27/%3E%3Ctext%20x%3D%27200%27%20y%3D%27210%27%20fill%3D%27%23e0c080%27%20font-size%3D%2740%27%20text-anchor%3D%27middle%27%3EBlouse%3C/text%3E%3C/svg%3E",
    vibes: ['weekend-chill'], personas: ['minimalist'], colors: ['#2c3e50'],
    sizes: ['S', 'M', 'L', 'XL'], description: "Women's Blouse for everyday wear.",
    features: ['Comfortable fit'], outfitRole: 'top'
  },
  // --- MEN'S FASHION ---
  {
    id: 'classic-suit',
    name: "Men's Executive Suit",
    price: 8200,
    originalPrice: 11500,
    discount: '-28%',
    category: "Men's Fashion",
    categorySlug: 'mens-fashion',
    rating: 4.9,
    reviews: 184,
    stockCount: 5,
    express: true,
    flashSale: true,
    image: 'https://images.unsplash.com/photo-1586232902955-df204f34b36e?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1586232902955-df204f34b36e?w=600',
    vibes: ['office-power', 'night-out'],
    personas: ['classic-sophisticate', 'bold-statement'],
    colors: ['#1a1a1a', '#2c3e50', '#4a4a4a'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'Command the room with our Executive Suit. Tailored for the modern professional who values precision and style. Includes lined jacket and slim-fit trousers.',
    features: ['Premium wool blend fabric', 'Tailored slim fit', 'Wrinkle-resistant coating', 'Includes jacket and trousers'],
    outfitRole: 'top'
  },
  {
    id: 'slim-blazer',
    name: "Men's Slim Fit Blazer",
    price: 5400,
    originalPrice: 5400,
    discount: '',
    category: "Men's Fashion",
    categorySlug: 'mens-fashion',
    rating: 4.7,
    reviews: 92,
    stockCount: 12,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=600',
    vibes: ['office-power', 'weekend-chill'],
    personas: ['minimalist', 'classic-sophisticate'],
    colors: ['#2c3e50', '#1a1a1a', '#7f8c8d'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'A modern lightweight blazer designed for smart casual wear. Perfect for office meetings, weekend events, and casual outings.',
    features: ['Lightweight breathable cotton', 'Single breasted closure', 'Dual inner utility pockets', 'Easy dry-clean fabric'],
    outfitRole: 'top'
  },
  {
    id: 'casual-tshirt',
    name: 'Premium Cotton T-Shirt',
    price: 1500,
    originalPrice: 2200,
    discount: '-31%',
    category: "Men's Fashion",
    categorySlug: 'mens-fashion',
    rating: 4.8,
    reviews: 240,
    stockCount: 25,
    express: false,
    flashSale: true,
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600',
    vibes: ['weekend-chill', 'street-ready'],
    personas: ['street-icon', 'minimalist'],
    colors: ['#ffffff', '#1a1a1a', '#3498db'],
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    description: 'The ultimate essential t-shirt. Crafted from 100% combed ring-spun cotton for unmatched softness, durability, and a clean silhouette.',
    features: ['100% heavy cotton', 'Pre-shrunk finish', 'Reinforced neck collar', 'Unisex fit'],
    outfitRole: 'top'
  },
  {
    id: 'oxford-shirt',
    name: "Men's Denim Oxford Shirt",
    price: 2800,
    originalPrice: 2800,
    discount: '',
    category: "Men's Fashion",
    categorySlug: 'mens-fashion',
    rating: 4.6,
    reviews: 76,
    stockCount: 15,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600',
    vibes: ['office-power', 'weekend-chill'],
    personas: ['street-icon', 'minimalist'],
    colors: ['#2980b9', '#34495e', '#ecf0f1'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Versatile denim Oxford shirt for layered looks or direct casual wear. Durable stitching with button-down collar.',
    features: ['100% soft washed denim', 'Button-down collar', 'Chest pocket detail', 'Double-stitched seams'],
    outfitRole: 'top'
  },

  // --- WOMEN'S FASHION ---
  {
    id: 'summer-dress',
    name: "Women's Summer Floral Dress",
    price: 3800,
    originalPrice: 5000,
    discount: '-24%',
    category: "Women's Fashion",
    categorySlug: 'womens-fashion',
    rating: 4.9,
    reviews: 310,
    stockCount: 3,
    express: true,
    flashSale: true,
    image: 'https://images.unsplash.com/photo-1589136371962-abcdf83feb57?fm=jpg&fit=crop&w=400',
    imageLarge: 'https://images.unsplash.com/photo-1589136371962-abcdf83feb57?fm=jpg&fit=crop&w=600',
    vibes: ['weekend-chill', 'night-out'],
    personas: ['bold-statement', 'minimalist'],
    colors: ['#e8d5b7', '#f4a261', '#e76f51'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    description: 'Effortlessly chic and airy floral dress. Light, breathable fabric tailored for sunny Nairobi days or evening gatherings.',
    features: ['Lightweight rayon fabric', 'A-line flattering silhouette', 'Adjustable tie waist', 'Machine washable'],
    outfitRole: 'top'
  },
  {
    id: 'evening-gown',
    name: 'Velvet Evening Gown',
    price: 9500,
    originalPrice: 9500,
    discount: '',
    category: "Women's Fashion",
    categorySlug: 'womens-fashion',
    rating: 5.0,
    reviews: 64,
    stockCount: 2,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1566174053879-31528523f8ae?w=600',
    vibes: ['night-out'],
    personas: ['classic-sophisticate', 'bold-statement'],
    colors: ['#4a0e17', '#0f2027', '#1a1a1a'],
    sizes: ['S', 'M', 'L'],
    description: 'Turn heads with this luxurious floor-length velvet gown. Designed with a subtle side slit and elegant neck drape.',
    features: ['Rich plush velvet', 'Hidden back zip closure', 'Side slit detail', 'Fully lined interior'],
    outfitRole: 'top'
  },
  {
    id: 'denim-jeans',
    name: 'High-Waist Skinny Jeans',
    price: 2900,
    originalPrice: 2900,
    discount: '',
    category: "Women's Fashion",
    categorySlug: 'womens-fashion',
    rating: 4.7,
    reviews: 158,
    stockCount: 18,
    express: false,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=600',
    vibes: ['weekend-chill', 'street-ready'],
    personas: ['street-icon', 'minimalist'],
    colors: ['#2c3e50', '#1a1a1a', '#7f8c8d'],
    sizes: ['26', '28', '30', '32', '34'],
    description: 'High-rise stretch denim designed to hug your curves while offering maximum flexible comfort all day long.',
    features: ['Super stretch denim blend', 'High rise contour waistband', '5-pocket design', 'Fade-resistant wash'],
    outfitRole: 'bottom'
  },
  {
    id: 'crop-hoodie',
    name: 'Crop Hoodie & Jogger Set',
    price: 3500,
    originalPrice: 3500,
    discount: '',
    category: "Women's Fashion",
    categorySlug: 'womens-fashion',
    rating: 4.8,
    reviews: 115,
    stockCount: 10,
    express: true,
    flashSale: false,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
    imageLarge: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400",
    vibes: ['street-ready', 'weekend-chill'],
    personas: ['street-icon', 'bold-statement'],
    colors: ['#e74c3c', '#2c3e50', '#ecf0f1'],
    sizes: ['S', 'M', 'L', 'XL'],
    description: 'Matching crop hoodie and relaxed joggers set. Cozy fleece interior built for athletic street style.',
    features: ['Soft cotton fleece blend', 'Elastic waistband with drawstring', 'Ribbed cuffs', 'Coordinated 2-piece set'],
    outfitRole: 'top'
  },

  // --- FOOTWEAR ---
  {
    id: 'classic-sneakers',
    name: 'Leather Urban Sneakers',
    price: 4500,
    originalPrice: 4500,
    discount: '',
    category: 'Footwear',
    categorySlug: 'footwear',
    rating: 4.8,
    reviews: 420,
    stockCount: 20,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=600',
    vibes: ['weekend-chill', 'street-ready'],
    personas: ['street-icon', 'minimalist'],
    colors: ['#ffffff', '#1a1a1a', '#e0c080'],
    sizes: [39, 40, 41, 42, 43, 44],
    description: 'Iconic street sneakers crafted with genuine leather uppers, cushioned insoles, and non-slip rubber outsoles.',
    features: ['Genuine leather exterior', 'Cushioned foam midsole', 'Breathable inner lining', 'Anti-slip rubber grip'],
    outfitRole: 'footwear'
  },
  {
    id: 'italian-shoes',
    name: 'Italian Leather Oxfords',
    price: 7800,
    originalPrice: 7800,
    discount: '',
    category: 'Footwear',
    categorySlug: 'footwear',
    rating: 4.9,
    reviews: 88,
    stockCount: 4,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1614252235316-8c857d38b5f4?w=600',
    vibes: ['office-power', 'night-out'],
    personas: ['classic-sophisticate'],
    colors: ['#4a2c11', '#1a1a1a'],
    sizes: [40, 41, 42, 43, 44, 45],
    description: 'Polished calfskin leather Oxford shoes with brogue perforations. Designed for black-tie affairs and boardrooms.',
    features: ['Full-grain calfskin leather', 'Hand-stitched leather sole', 'Classic lace-up closure', 'Ergonomic footbed'],
    outfitRole: 'footwear'
  },
  {
    id: 'stiletto-heels',
    name: 'Ankle-Strap Pumps',
    price: 4200,
    originalPrice: 4200,
    discount: '',
    category: 'Footwear',
    categorySlug: 'footwear',
    rating: 4.7,
    reviews: 102,
    stockCount: 8,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600',
    vibes: ['night-out', 'office-power'],
    personas: ['bold-statement', 'classic-sophisticate'],
    colors: ['#e74c3c', '#1a1a1a', '#e0c080'],
    sizes: [36, 37, 38, 39, 40],
    description: 'Sleek 3.5-inch stiletto pumps with delicate ankle straps and padded ball-of-foot support.',
    features: ['3.5 inch stiletto heel', 'Adjustable buckle ankle strap', 'Padded leather footbed', 'Pointed toe design'],
    outfitRole: 'footwear'
  },

  // --- BAGS & ACCESSORIES ---
  {
    id: 'designer-handbag',
    name: 'Luxury Leather Tote',
    price: 12000,
    originalPrice: 16500,
    discount: '-27%',
    category: 'Bags & Accessories',
    categorySlug: 'bags-accessories',
    rating: 4.9,
    reviews: 215,
    stockCount: 2,
    express: true,
    flashSale: true,
    image: 'https://plus.unsplash.com/premium_photo-1723826753083-2309f7203ab1?w=400',
    imageLarge: 'https://plus.unsplash.com/premium_photo-1723826753083-2309f7203ab1?w=600',
    vibes: ['office-power', 'night-out'],
    personas: ['classic-sophisticate', 'bold-statement'],
    colors: ['#8B6914', '#1a1a1a', '#c8a951'],
    sizes: ['One Size'],
    description: 'Spacious leather tote with gold-tone hardware and zipped internal organizer. Perfect for laptops and daily essentials.',
    features: ['Genuine textured leather', 'Laptop divider compartment', 'Gold-plated metallic zip', 'Includes detachable strap'],
    outfitRole: 'accessory'
  },
  {
    id: 'canvas-backpack',
    name: 'Vintage Urban Backpack',
    price: 3200,
    originalPrice: 3200,
    discount: '',
    category: 'Bags & Accessories',
    categorySlug: 'bags-accessories',
    rating: 4.6,
    reviews: 89,
    stockCount: 14,
    express: false,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600',
    vibes: ['street-ready', 'weekend-chill'],
    personas: ['street-icon', 'minimalist'],
    colors: ['#34495e', '#7f8c8d', '#8e44ad'],
    sizes: ['25L'],
    description: 'Heavyweight canvas backpack with leather straps and dedicated 15-inch laptop sleeve.',
    features: ['Water-resistant canvas', 'Padded 15-inch laptop slot', 'Magnetic strap buckles', 'Side water bottle pocket'],
    outfitRole: 'accessory'
  },
  {
    id: 'trendy-sunglasses',
    name: 'UV400 Polarized Sunglasses',
    price: 2200,
    originalPrice: 3200,
    discount: '-31%',
    category: 'Bags & Accessories',
    categorySlug: 'bags-accessories',
    rating: 4.7,
    reviews: 178,
    stockCount: 30,
    express: true,
    flashSale: true,
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=600',
    vibes: ['weekend-chill', 'street-ready', 'night-out'],
    personas: ['street-icon', 'bold-statement'],
    colors: ['#1a1a1a', '#8B4513', '#D4AF37'],
    sizes: ['One Size'],
    description: 'Bold square frame sunglasses with UV400 glare reduction. Includes leather case and micro-fiber wipe.',
    features: ['100% UV400 protection', 'Shatterproof polycarbonate lens', 'Lightweight alloy frame', 'Includes hard case'],
    outfitRole: 'accessory'
  },

  // --- WATCHES & JEWELRY ---
  {
    id: 'chronograph-watch',
    name: 'Gold Chronograph Watch',
    price: 8900,
    originalPrice: 8900,
    discount: '',
    category: 'Watches & Jewelry',
    categorySlug: 'watches-jewelry',
    rating: 4.9,
    reviews: 134,
    stockCount: 3,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600',
    vibes: ['office-power', 'night-out'],
    personas: ['classic-sophisticate', 'bold-statement'],
    colors: ['#D4AF37', '#1a1a1a', '#c0c0c0'],
    sizes: ['42mm'],
    description: 'Precision Japanese movement watch in brushed gold stainless steel casing. Water resistant up to 50M.',
    features: ['Japanese Quartz Chronograph', '5ATM water resistance', 'Scratch-resistant sapphire glass', 'Stainless steel link strap'],
    outfitRole: 'accessory'
  },
  {
    id: 'gold-pendant',
    name: '18K Gold Plated Pendant',
    price: 3100,
    originalPrice: 3100,
    discount: '',
    category: 'Watches & Jewelry',
    categorySlug: 'watches-jewelry',
    rating: 4.8,
    reviews: 97,
    stockCount: 16,
    express: true,
    flashSale: false,
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400',
    imageLarge: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600',
    vibes: ['night-out', 'weekend-chill'],
    personas: ['bold-statement', 'minimalist'],
    colors: ['#D4AF37'],
    sizes: ['18 inch chain'],
    description: 'Elegant geometric pendant plated in 18K gold. Tarnish-free coating ensures long-lasting shine.',
    features: ['18K gold vacuum plating', 'Hypoallergenic stainless steel base', 'Lobster claw clasp', 'Anti-tarnish seal'],
    outfitRole: 'accessory'
  }
];

// Products shoppers browse in the shop. The outfit-builder basics (chinos, jeans, blouse) are not listed as shop cards.
function getShopProducts() { return PRODUCTS_DATA.filter(function(p) { return !p.outfitOnly; }); }
var PRODUCT_COUNT = getShopProducts().length;
// Biggest discount actually shown on a product label (e.g. "-31%"). Every "up to X% off" message uses this one number.
var MAX_DISCOUNT = getShopProducts().reduce(function(max, p) {
  var n = parseInt(String(p.discount).replace(/\D/g, ''), 10) || 0;
  return Math.max(max, n);
}, 0);

function getProductById(id) {
  return PRODUCTS_DATA.find(function(p) { return p.id === id; }) || null;
}

// ============================================================
//  HEADER SEARCH
// ============================================================
var headerSearch = document.getElementById('header-search');
var searchDropdown = document.getElementById('search-dropdown');
var searchSubmit = document.querySelector('.search-submit');
var productCards = document.querySelectorAll('.product-card');

function showDropdown() { if (searchDropdown) searchDropdown.classList.add('active'); }
function hideDropdown() { if (searchDropdown) searchDropdown.classList.remove('active'); }

if (headerSearch) {
  headerSearch.addEventListener('focus', showDropdown);
  headerSearch.addEventListener('blur', function() { setTimeout(hideDropdown, 150); });
  headerSearch.addEventListener('input', function() {
    var searchText = this.value.toLowerCase().trim();
    document.querySelectorAll('.product-card').forEach(function(card) {
      var nameEl = card.querySelector('h3');
      var name = nameEl ? nameEl.textContent.toLowerCase() : '';
      card.style.display = (searchText === '' || name.includes(searchText)) ? '' : 'none';
    });
  });
}

if (searchSubmit && headerSearch) {
  searchSubmit.addEventListener('click', function() {
    var searchText = headerSearch.value.toLowerCase().trim();
    var firstMatch = null;
    document.querySelectorAll('.product-card').forEach(function(card) {
      var nameEl = card.querySelector('h3');
      var name = nameEl ? nameEl.textContent.toLowerCase() : '';
      if (name.includes(searchText)) { card.style.display = ''; if (!firstMatch) firstMatch = card; }
      else card.style.display = 'none';
    });
    if (firstMatch) firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
    hideDropdown(); headerSearch.blur();
  });
}

if (headerSearch) {
  headerSearch.addEventListener('keydown', function(e) { if (e.key === 'Enter' && searchSubmit) searchSubmit.click(); });
}
if (searchDropdown) {
  searchDropdown.addEventListener('mousedown', function(e) { e.preventDefault(); });
}

// ============================================================
//  HAMBURGER MOBILE MENU
// ============================================================
var hamburgerBtn = document.getElementById('hamburger-btn');
var mobileNavOverlay = document.getElementById('mobile-nav-overlay');
var siteNav = document.querySelector('header nav');

function openMobileMenu() {
  if (siteNav) siteNav.classList.add('open');
  if (mobileNavOverlay) mobileNavOverlay.classList.add('active');
  if (hamburgerBtn) { hamburgerBtn.querySelector('i').className = 'fas fa-times'; }
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  if (siteNav) siteNav.classList.remove('open');
  if (mobileNavOverlay) mobileNavOverlay.classList.remove('active');
  if (hamburgerBtn) { hamburgerBtn.querySelector('i').className = 'fas fa-bars'; }
  document.body.style.overflow = '';
}

if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', function() {
    if (siteNav && siteNav.classList.contains('open')) closeMobileMenu();
    else openMobileMenu();
  });
}
if (mobileNavOverlay) mobileNavOverlay.addEventListener('click', closeMobileMenu);
if (siteNav) {
  siteNav.querySelectorAll('a').forEach(function(link) {
    link.addEventListener('click', closeMobileMenu);
  });
}

// ============================================================
//  GLASSMORPHISM HEADER ON SCROLL
// ============================================================
var siteHeader = document.querySelector('header');
window.addEventListener('scroll', function() {
  if (!siteHeader) return;
  siteHeader.classList.toggle('scrolled', window.scrollY > 50);
}, { passive: true });

// ============================================================
//  SHOPPING CART STATE
// ============================================================
var cart = [];

function loadCart() {
  try { var s = localStorage.getItem('fitline-cart'); if (s) cart = JSON.parse(s); } catch (e) { cart = []; }
}
// Save the cart, then redraw the count and the cart list
function refreshCart() { saveCart(); updateCartCount(); renderCart(); }
function saveCart() { try { localStorage.setItem('fitline-cart', JSON.stringify(cart)); } catch (e) {} }
function getCartCount() { return cart.reduce(function(s, i) { return s + i.quantity; }, 0); }
function getCartSubtotal() { return cart.reduce(function(s, i) { return s + (i.price * i.quantity); }, 0); }
function findCartItem(id) { return cart.find(function(i) { return i.id === id; }); }

function addToCartItem(product) {
  var ex = findCartItem(product.id);
  if (ex) { ex.quantity += 1; }
  else { cart.push({ id: product.id, name: product.name, price: product.price, image: product.image, quantity: 1 }); }
  refreshCart();
}

function removeFromCart(id) {
  cart = cart.filter(function(i) { return i.id !== id; });
  refreshCart();
}

function updateCartItemQuantity(id, delta) {
  var item = findCartItem(id);
  if (!item) return;
  item.quantity += delta;
  if (item.quantity <= 0) { removeFromCart(id); return; }
  refreshCart();
}

function clearCart() { cart = []; refreshCart(); }
function updateCartCount() {
  document.querySelectorAll('#cart-count').forEach(function(b) { b.textContent = getCartCount(); });
}
function formatPrice(amount) { return 'KSh ' + amount.toLocaleString(); }

// ============================================================
//  CART UI
// ============================================================
var cartDrawer = document.getElementById('cart-drawer');
var cartOverlay = document.getElementById('cart-overlay');
var cartItemsContainer = document.getElementById('cart-items');
var cartEmpty = document.getElementById('cart-empty');
var cartFooter = document.getElementById('cart-footer');
var cartSubtotalEl = document.getElementById('cart-subtotal');
var cartClose = document.getElementById('cart-close');
var cartContinue = document.getElementById('cart-continue');
var cartCheckout = document.getElementById('cart-checkout');

function openCart() {
  if (cartDrawer) { cartDrawer.classList.add('active'); if (cartOverlay) cartOverlay.classList.add('active'); document.body.style.overflow = 'hidden'; renderCart(); }
}
function closeCart() {
  if (cartDrawer) { cartDrawer.classList.remove('active'); if (cartOverlay) cartOverlay.classList.remove('active'); document.body.style.overflow = ''; }
}

function renderCart() {
  if (!cartItemsContainer) return;
  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.style.display = 'flex';
    if (cartFooter) cartFooter.style.display = 'none';
    cartItemsContainer.innerHTML = '';
    if (cartEmpty) cartItemsContainer.appendChild(cartEmpty);
    return;
  }
  if (cartEmpty) cartEmpty.style.display = 'none';
  if (cartFooter) cartFooter.style.display = 'block';
  if (cartSubtotalEl) cartSubtotalEl.textContent = formatPrice(getCartSubtotal());
  cartItemsContainer.innerHTML = cart.map(function(item) {
    return '<div class="cart-item" data-id="' + item.id + '">' +
      '<img src="' + item.image + '" alt="' + item.name + '" class="cart-item-img">' +
      '<div class="cart-item-info">' +
        '<h4 class="cart-item-name">' + item.name + '</h4>' +
        '<p class="cart-item-price">' + formatPrice(item.price) + '</p>' +
        '<div class="cart-item-controls">' +
          '<button class="qty-btn qty-minus" data-id="' + item.id + '"><i class="fas fa-minus"></i></button>' +
          '<span class="qty-value">' + item.quantity + '</span>' +
          '<button class="qty-btn qty-plus" data-id="' + item.id + '"><i class="fas fa-plus"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="cart-item-actions">' +
        '<p class="cart-item-total">' + formatPrice(item.price * item.quantity) + '</p>' +
        '<button class="cart-item-remove" data-id="' + item.id + '"><i class="fas fa-trash-alt"></i></button>' +
      '</div>' +
    '</div>';
  }).join('');
}

document.querySelectorAll('.cart-trigger').forEach(function(t) {
  t.addEventListener('click', function(e) { e.preventDefault(); openCart(); });
});
if (cartClose) cartClose.addEventListener('click', closeCart);
if (cartContinue) cartContinue.addEventListener('click', closeCart);
if (cartOverlay) cartOverlay.addEventListener('click', function() { closeCart(); closeCheckout(); closeWishlist(); });
if (cartItemsContainer) {
  cartItemsContainer.addEventListener('click', function(e) {
    var m = e.target.closest('.qty-minus'), p = e.target.closest('.qty-plus'), r = e.target.closest('.cart-item-remove');
    if (m) updateCartItemQuantity(m.getAttribute('data-id'), -1);
    if (p) updateCartItemQuantity(p.getAttribute('data-id'), 1);
    if (r) removeFromCart(r.getAttribute('data-id'));
  });
}

// ============================================================
//  CHECKOUT — 2-STEP WIZARD
// ============================================================
var checkoutOverlay = document.getElementById('checkout-overlay');
var checkoutClose = document.getElementById('checkout-close');
var currentCheckoutStep = 1;

var KENYAN_COUNTIES = ['Baringo','Bomet','Bungoma','Busia','Elgeyo-Marakwet','Embu','Garissa','Homa Bay',
  'Isiolo','Kajiado','Kakamega','Kericho','Kiambu','Kilifi','Kirinyaga','Kisii','Kisumu','Kitui','Kwale',
  'Laikipia','Lamu','Machakos','Makueni','Mandera','Marsabit','Meru','Migori','Mombasa','Murang\'a',
  'Nairobi','Nakuru','Nandi','Narok','Nyamira','Nyandarua','Nyeri','Samburu','Siaya','Taita-Taveta',
  'Tana River','Tharaka-Nithi','Trans-Nzoia','Turkana','Uasin Gishu','Vihiga','Wajir','West Pokot'];

function openCheckout() {
  if (cart.length === 0) return;
  if (!currentUser) {
    pendingCheckout = true;
    openAuthModal('Please sign in or create an account to complete your order.');
    return;
  }
  closeCart();
  populateCountyDropdown();
  prefillCheckoutFromAccount();
  currentCheckoutStep = 1;
  renderCheckoutSummary();
  showCheckoutStep(1);
  if (checkoutOverlay) { checkoutOverlay.classList.add('active'); document.body.style.overflow = 'hidden'; }
}

function closeCheckout() {
  if (checkoutOverlay) { checkoutOverlay.classList.remove('active'); document.body.style.overflow = ''; }
}

function showCheckoutStep(step) {
  currentCheckoutStep = step;
  var panel1 = document.getElementById('checkout-panel-1');
  var panel2 = document.getElementById('checkout-panel-2');
  var dot1 = document.getElementById('cdot-1');
  var dot2 = document.getElementById('cdot-2');
  if (panel1) panel1.style.display = step === 1 ? 'block' : 'none';
  if (panel2) panel2.style.display = step === 2 ? 'block' : 'none';
  if (dot1) { dot1.classList.toggle('active', step >= 1); dot1.classList.toggle('done', step > 1); }
  if (dot2) { dot2.classList.toggle('active', step >= 2); }
}

function populateCountyDropdown() {
  var sel = document.getElementById('checkout-county');
  if (!sel || sel.options.length > 1) return;
  KENYAN_COUNTIES.forEach(function(county) {
    var opt = document.createElement('option');
    opt.value = county.toLowerCase().replace(/[\s']/g, '-');
    opt.textContent = county;
    sel.appendChild(opt);
  });
}

function renderCheckoutSummary() {
  var itemsEl = document.getElementById('checkout-items');
  var totalEl = document.getElementById('checkout-total');
  if (!itemsEl) return;
  var deliveryEl = document.getElementById('checkout-delivery');
  var deliveryMethod = deliveryEl ? deliveryEl.value : 'standard';
  var deliveryCost = deliveryMethod === 'standard' ? 300 : deliveryMethod === 'express' ? 600 : 0;
  itemsEl.innerHTML = cart.map(function(item) {
    return '<div class="checkout-summary-item">' +
      '<span class="checkout-summary-name">' + item.name + ' x' + item.quantity + '</span>' +
      '<span class="checkout-summary-price">' + formatPrice(item.price * item.quantity) + '</span>' +
    '</div>';
  }).join('') +
  '<div class="checkout-summary-item checkout-delivery-row">' +
    '<span>Delivery</span>' +
    '<span>' + (deliveryCost === 0 ? 'FREE' : formatPrice(deliveryCost)) + '</span>' +
  '</div>';
  if (totalEl) totalEl.textContent = formatPrice(getCartSubtotal() + deliveryCost);
}

function validateCheckoutStep1() {
  var name = document.getElementById('checkout-name');
  var email = document.getElementById('checkout-email');
  var phone = document.getElementById('checkout-phone');
  var county = document.getElementById('checkout-county');
  var area = document.getElementById('checkout-area');
  var address = document.getElementById('checkout-address');
  var errors = [];
  if (!name || !name.value.trim()) errors.push('Full name is required');
  if (!email || !email.value.trim()) errors.push('Email address is required');
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) errors.push('Valid email is required');
  if (!phone || !phone.value.trim()) errors.push('Phone number is required');
  if (!county || !county.value) errors.push('County is required');
  if (!area || !area.value.trim()) errors.push('Town / Area is required');
  if (!address || !address.value.trim()) errors.push('Street address is required');
  return errors;
}

function validateCheckoutStep2() {
  var method = document.querySelector('input[name="payment-method"]:checked');
  if (!method) return ['Please select a payment method'];
  var val = method.value;
  if (val === 'mpesa') {
    var ph = document.getElementById('mpesa-phone');
    if (!ph || !ph.value.trim()) return ['M-Pesa phone number is required'];
    if (!/^(07\d{8}|2547\d{8})$/.test(ph.value.replace(/\s/g,''))) return ['Enter a valid Safaricom number (07xx xxx xxx)'];
  }
  if (val === 'airtel') {
    var ph = document.getElementById('airtel-phone');
    if (!ph || !ph.value.trim()) return ['Airtel phone number is required'];
    if (!/^(07[3367]\d{7}|2547[3367]\d{7})$/.test(ph.value.replace(/\s/g,''))) return ['Enter a valid Airtel number (073x / 0733 / 0736 / 0737)'];
  }
  if (val === 'credit-card' || val === 'debit-card') {
    var cn = document.getElementById('card-number');
    var ce = document.getElementById('card-expiry');
    var cv = document.getElementById('card-cvv');
    var cname = document.getElementById('card-name');
    if (!cname || !cname.value.trim()) return ['Cardholder name is required'];
    if (!cn || cn.value.replace(/\s/g,'').length < 16) return ['Valid 16-digit card number is required'];
    if (!ce || !/^\d{2}\/\d{2}$/.test(ce.value)) return ['Valid expiry date (MM/YY) is required'];
    if (!cv || cv.value.length < 3) return ['Valid 3-digit CVV is required'];
  }
  return [];
}

function renderPaymentFields(method) {
  var container = document.getElementById('payment-dynamic-fields');
  if (!container) return;
  if (method === 'pay-on-delivery') {
    container.innerHTML = '<div class="payment-info-box"><i class="fas fa-circle-info"></i> Pay cash when your order is delivered to your door. No upfront payment required.</div>';
  } else if (method === 'mpesa') {
    container.innerHTML = '<div class="payment-info-box mpesa-box"><i class="fas fa-mobile-screen"></i><div><strong>M-Pesa Payment (Safaricom)</strong><p>Enter your number below. You will receive an STK push to complete payment.</p></div></div>' +
      '<div class="form-group"><label for="mpesa-phone">M-Pesa Phone Number <span class="req">*</span></label><input type="tel" id="mpesa-phone" placeholder="07xx xxx xxx"></div>';
  } else if (method === 'airtel') {
    container.innerHTML = '<div class="payment-info-box airtel-box"><i class="fas fa-mobile-screen"></i><div><strong>Airtel Money Payment</strong><p>Enter your Airtel number. You will receive a payment prompt.</p></div></div>' +
      '<div class="form-group"><label for="airtel-phone">Airtel Phone Number <span class="req">*</span></label><input type="tel" id="airtel-phone" placeholder="073x xxx xxx"></div>';
  } else if (method === 'credit-card' || method === 'debit-card') {
    var lbl = method === 'credit-card' ? 'Credit' : 'Debit';
    container.innerHTML =
      '<div class="payment-info-box card-box"><i class="fas fa-shield-halved"></i><div><strong>Secure ' + lbl + ' Card Payment</strong><div class="card-brand-icons"><i class="fab fa-cc-visa"></i><i class="fab fa-cc-mastercard"></i></div></div></div>' +
      '<div class="form-group"><label for="card-name">Cardholder Name <span class="req">*</span></label><input type="text" id="card-name" placeholder="Name as on card"></div>' +
      '<div class="form-group"><label for="card-number">Card Number <span class="req">*</span></label><input type="text" id="card-number" placeholder="0000 0000 0000 0000" maxlength="19" inputmode="numeric"></div>' +
      '<div class="form-row"><div class="form-group"><label for="card-expiry">Expiry <span class="req">*</span></label><input type="text" id="card-expiry" placeholder="MM/YY" maxlength="5" inputmode="numeric"></div>' +
      '<div class="form-group"><label for="card-cvv">CVV <span class="req">*</span></label><input type="text" id="card-cvv" placeholder="123" maxlength="3" inputmode="numeric"></div></div>';
    var cardNum = document.getElementById('card-number');
    if (cardNum) cardNum.addEventListener('input', function() {
      var v = this.value.replace(/\D/g,'').substring(0,16);
      this.value = v.replace(/(.{4})/g,'$1 ').trim();
    });
    var cardExp = document.getElementById('card-expiry');
    if (cardExp) cardExp.addEventListener('input', function() {
      var v = this.value.replace(/\D/g,'');
      if (v.length >= 2) v = v.substring(0,2) + '/' + v.substring(2,4);
      this.value = v;
    });
  }
}

// ============================================================
//  ORDERS & SHIPMENT TRACKING STATE
// ============================================================
var orders = [];

var SAMPLE_ORDERS = [
  {
    id: 'FIT-928410',
    date: 'Today, 2:15 PM',
    status: 'Out for Delivery',
    statusStep: 3, // 1: Placed, 2: Processing, 3: Out for Delivery, 4: Delivered
    deliveryEst: 'Delivering Today by 5:30 PM EAT',
    customerName: 'Amina Mohamed',
    email: 'amina@example.com',
    phone: '0712 345 678',
    county: 'Nairobi',
    area: 'Westlands',
    address: 'Ring Road, Parklands Villa Apt 4B',
    paymentMethod: 'M-Pesa',
    deliveryMethod: 'Express Delivery (KSh 600)',
    total: 13300,
    items: [
      { id: 'classic-suit', name: "Men's Executive Suit", price: 8200, quantity: 1, image: 'https://images.unsplash.com/photo-1586232902955-df204f34b36e?w=400' },
      { id: 'classic-sneakers', name: 'Leather Urban Sneakers', price: 4500, quantity: 1, image: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=400' }
    ]
  },
  {
    id: 'FIT-481902',
    date: '27 Jul 2026, 11:30 AM',
    status: 'Delivered',
    statusStep: 4,
    deliveryEst: 'Delivered on 28 Jul 2026',
    customerName: 'Amina Mohamed',
    email: 'amina@example.com',
    phone: '0712 345 678',
    county: 'Mombasa',
    area: 'Nyali',
    address: 'Beach Road, Palms Estate',
    paymentMethod: 'Pay on Delivery',
    deliveryMethod: 'Standard Delivery (KSh 300)',
    total: 13000,
    items: [
      { id: 'summer-dress', name: "Women's Summer Floral Dress", price: 3800, quantity: 1, image: 'https://images.unsplash.com/photo-1589136371962-abcdf83feb57?fm=jpg&fit=crop&w=400' },
      { id: 'chronograph-watch', name: 'Gold Chronograph Watch', price: 8900, quantity: 1, image: 'https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=400' }
    ]
  }
];

function loadOrders() {
  try {
    var s = localStorage.getItem('fitline-orders');
    if (s) {
      orders = JSON.parse(s);
      orders.forEach(function(o) { if (o.id && o.id.indexOf('PARAM-') === 0) o.id = 'FIT-' + o.id.slice(6); });
    }
    else { orders = SAMPLE_ORDERS.slice(); saveOrders(); }
  } catch (e) { orders = SAMPLE_ORDERS.slice(); }
  updateOrdersCount();
}

function saveOrders() {
  try { localStorage.setItem('fitline-orders', JSON.stringify(orders)); } catch (e) {}
  updateOrdersCount();
}

function getActiveOrders() {
  return orders.filter(function(o) { return o.status !== 'Delivered' && o.status !== 'Cancelled'; });
}

function getCompletedOrders() {
  return orders.filter(function(o) { return o.status === 'Delivered'; });
}

function updateOrdersCount() {
  var count = getActiveOrders().length;
  document.querySelectorAll('#orders-count').forEach(function(b) {
    b.textContent = count;
    b.style.display = count > 0 ? 'inline' : 'none';
  });
}

function renderOrdersDrawer(filterTab, searchQuery) {
  var container = document.getElementById('orders-list-container');
  if (!container) return;
  tab = filterTab || 'active';

  var listToRender = [];
  if (searchQuery && searchQuery.trim()) {
    var q = searchQuery.toLowerCase().trim();
    listToRender = orders.filter(function(o) {
      return o.id.toLowerCase().includes(q) || (o.phone && o.phone.includes(q)) || (o.email && o.email.toLowerCase().includes(q));
    });
  } else if (tab === 'active') {
    listToRender = getActiveOrders();
  } else if (tab === 'completed') {
    listToRender = getCompletedOrders();
  } else {
    listToRender = orders;
  }

  if (listToRender.length === 0) {
    container.innerHTML = '<div class="orders-empty"><i class="fas fa-box-open"></i><p>' +
      (tab === 'active' ? 'No active orders right now.' : tab === 'completed' ? 'No completed orders yet.' : 'No orders found.') +
      '</p></div>';
    return;
  }

  container.innerHTML = listToRender.map(function(order) {
    var isDelivered = order.status === 'Delivered';
    var statusClass = isDelivered ? 'status-delivered' : (order.status === 'Out for Delivery' ? 'status-delivery' : 'status-processing');
    var statusIcon = isDelivered ? 'fa-circle-check' : (order.status === 'Out for Delivery' ? 'fa-truck-fast' : 'fa-gear');

    // Visual Timeline Bar
    var step = order.statusStep || (isDelivered ? 4 : 2);
    var timelineHtml = '<div class="order-timeline">' +
      '<div class="timeline-step ' + (step >= 1 ? 'completed' : '') + '"><div class="step-icon"><i class="fas fa-file-invoice"></i></div><span>Placed</span></div>' +
      '<div class="timeline-line ' + (step >= 2 ? 'completed' : '') + '"></div>' +
      '<div class="timeline-step ' + (step >= 2 ? 'completed' : '') + '"><div class="step-icon"><i class="fas fa-boxes-packing"></i></div><span>Processing</span></div>' +
      '<div class="timeline-line ' + (step >= 3 ? 'completed' : '') + '"></div>' +
      '<div class="timeline-step ' + (step >= 3 ? 'completed' : '') + '"><div class="step-icon"><i class="fas fa-truck-fast"></i></div><span>On Delivery</span></div>' +
      '<div class="timeline-line ' + (step >= 4 ? 'completed' : '') + '"></div>' +
      '<div class="timeline-step ' + (step >= 4 ? 'completed' : '') + '"><div class="step-icon"><i class="fas fa-house-chimney-check"></i></div><span>Delivered</span></div>' +
    '</div>';

    var itemsHtml = order.items.map(function(item) {
      return '<div class="order-item-row">' +
        '<img src="' + item.image + '" alt="' + item.name + '" class="order-item-img">' +
        '<div class="order-item-details"><strong>' + item.name + '</strong><span>Qty: ' + item.quantity + ' &bull; ' + formatPrice(item.price) + '</span></div>' +
      '</div>';
    }).join('');

    return '<div class="order-card-box" data-order-id="' + order.id + '">' +
      '<div class="order-card-header">' +
        '<div><span class="order-ref-code">' + order.id + '</span><span class="order-date-text">' + order.date + '</span></div>' +
        '<span class="order-status-badge ' + statusClass + '"><i class="fas ' + statusIcon + '"></i> ' + order.status + '</span>' +
      '</div>' +
      '<div class="order-card-est"><i class="fas fa-clock"></i> ' + order.deliveryEst + '</div>' +
      timelineHtml +
      '<div class="order-card-items">' + itemsHtml + '</div>' +
      '<div class="order-card-meta">' +
        '<span><i class="fas fa-location-dot"></i> ' + (order.area || '') + ', ' + (order.county || 'Nairobi') + '</span>' +
        '<span><i class="fas fa-credit-card"></i> ' + order.paymentMethod + '</span>' +
      '</div>' +
      '<div class="order-card-footer">' +
        '<strong>Total: ' + formatPrice(order.total) + '</strong>' +
        '<button class="order-reorder-btn" data-order-id="' + order.id + '"><i class="fas fa-rotate-right"></i> Reorder All</button>' +
      '</div>' +
    '</div>';
  }).join('');

  container.querySelectorAll('.order-reorder-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var oid = this.getAttribute('data-order-id');
      var ord = orders.find(function(o) { return o.id === oid; });
      if (!ord) return;
      ord.items.forEach(function(item) { addToCartItem(item); });
      showToast('All items from ' + oid + ' added to cart!');
      closeOrdersDrawer();
      openCart();
    });
  });
}

var ordersDrawer = document.getElementById('orders-drawer');
var ordersClose = document.getElementById('orders-close');
var activeOrdersTab = 'active';

function openOrdersDrawer(tab) {
  if (ordersDrawer) {
    ordersDrawer.classList.add('active');
    if (cartOverlay) cartOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
    activeOrdersTab = tab || 'active';
    updateOrdersTabUI(activeOrdersTab);
    renderOrdersDrawer(activeOrdersTab);
  }
}

// ============================================================
//  USER REGISTRATION & LOGIN SYSTEM WITH CHECKOUT GUARD
// ============================================================
var currentUser = null;
var usersList = [];
var pendingCheckout = false;

var DEFAULT_SEED_USER = {
  name: 'Amina Mohamed',
  email: 'amina@example.com',
  phone: '0712 345 678',
  county: 'nairobi',
  password: 'password123'
};

function loadAuth() {
  try {
    var u = localStorage.getItem('fitline-users');
    if (u) { usersList = JSON.parse(u); }
    else { usersList = [DEFAULT_SEED_USER]; localStorage.setItem('fitline-users', JSON.stringify(usersList)); }

    var cu = localStorage.getItem('fitline-current-user');
    if (cu) { currentUser = JSON.parse(cu); }
  } catch (e) {
    usersList = [DEFAULT_SEED_USER];
    currentUser = null;
  }
  updateAuthUI();
}

function saveAuth() {
  try {
    localStorage.setItem('fitline-users', JSON.stringify(usersList));
    if (currentUser) localStorage.setItem('fitline-current-user', JSON.stringify(currentUser));
    else localStorage.removeItem('fitline-current-user');
  } catch (e) {}
  updateAuthUI();
}

function registerUser(name, email, phone, county, password) {
  var existing = usersList.find(function(u) { return u.email.toLowerCase() === email.toLowerCase(); });
  if (existing) return { success: false, message: 'An account with this email already exists. Please log in.' };

  var newUser = { name: name, email: email, phone: phone, county: county, password: password };
  usersList.push(newUser);
  currentUser = newUser;
  saveAuth();
  return { success: true, message: 'Account created successfully! Welcome to Fitline.' };
}

function loginUser(email, password) {
  var found = usersList.find(function(u) {
    return u.email.toLowerCase() === email.toLowerCase() && u.password === password;
  });
  if (!found) return { success: false, message: 'Invalid email or password. Please try again.' };

  currentUser = found;
  saveAuth();
  return { success: true, message: 'Welcome back, ' + found.name + '!' };
}

function logoutUser() {
  currentUser = null;
  saveAuth();
  showToast('You have logged out.');
}

function updateAuthUI() {
  document.querySelectorAll('.auth-trigger-wrap').forEach(function(wrap) {
    if (currentUser) {
      wrap.innerHTML = '<div class="user-profile-pill" title="Logged in as ' + currentUser.name + '">' +
        '<i class="fas fa-user-circle"></i>' +
        '<span class="user-display-name">' + currentUser.name.split(' ')[0] + '</span>' +
        '<button id="logout-btn" class="logout-btn" aria-label="Logout"><i class="fas fa-right-from-bracket"></i></button>' +
      '</div>';
      var lBtn = wrap.querySelector('#logout-btn');
      if (lBtn) lBtn.addEventListener('click', logoutUser);
    } else {
      wrap.innerHTML = '<button class="auth-trigger" id="auth-trigger" aria-label="Login or Register"><i class="fas fa-user"></i> Account</button>';
      var aBtn = wrap.querySelector('#auth-trigger');
      if (aBtn) aBtn.addEventListener('click', function(e) { e.preventDefault(); openAuthModal(); });
    }
  });
}

var authModal = document.getElementById('auth-modal');
var authOverlay = document.getElementById('auth-overlay');
var authClose = document.getElementById('auth-close');

function openAuthModal(noticeMessage) {
  var modal = document.getElementById('auth-modal');
  if (modal) {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
    var noticeEl = document.getElementById('auth-notice');
    if (noticeEl) {
      if (noticeMessage) {
        noticeEl.innerHTML = '<i class="fas fa-lock"></i> ' + noticeMessage;
        noticeEl.style.display = 'flex';
      } else {
        noticeEl.style.display = 'none';
      }
    }
  }
}

function closeAuthModal() {
  var modal = document.getElementById('auth-modal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function prefillCheckoutFromAccount() {
  if (!currentUser) return;
  var nameInp = document.getElementById('checkout-name');
  var emailInp = document.getElementById('checkout-email');
  var phoneInp = document.getElementById('checkout-phone');
  var countySel = document.getElementById('checkout-county');

  if (nameInp && !nameInp.value) nameInp.value = currentUser.name;
  if (emailInp && !emailInp.value) emailInp.value = currentUser.email;
  if (phoneInp && !phoneInp.value) phoneInp.value = currentUser.phone || '';
  if (countySel && currentUser.county) {
    countySel.value = currentUser.county.toLowerCase().replace(/[\s']/g, '-');
  }
}

function closeOrdersDrawer() {
  if (ordersDrawer) {
    ordersDrawer.classList.remove('active');
    if (cartOverlay) cartOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

function updateOrdersTabUI(tab) {
  document.querySelectorAll('.orders-tab-btn').forEach(function(b) {
    b.classList.toggle('active', b.getAttribute('data-tab') === tab);
  });
}

document.querySelectorAll('.orders-trigger').forEach(function(t) {
  t.addEventListener('click', function(e) { e.preventDefault(); openOrdersDrawer('active'); });
});
if (ordersClose) ordersClose.addEventListener('click', closeOrdersDrawer);

document.addEventListener('DOMContentLoaded', function() {
  loadOrders();

  document.querySelectorAll('.orders-tab-btn').forEach(function(b) {
    b.addEventListener('click', function() {
      activeOrdersTab = this.getAttribute('data-tab');
      updateOrdersTabUI(activeOrdersTab);
      var searchInput = document.getElementById('orders-search-input');
      if (searchInput) searchInput.value = '';
      renderOrdersDrawer(activeOrdersTab);
    });
  });

  var searchInput = document.getElementById('orders-search-input');
  var searchBtn = document.getElementById('orders-search-btn');
  if (searchInput) {
    searchInput.addEventListener('input', function() {
      renderOrdersDrawer(activeOrdersTab, this.value);
    });
  }
  if (searchBtn && searchInput) {
    searchBtn.addEventListener('click', function() {
      renderOrdersDrawer(activeOrdersTab, searchInput.value);
    });
  }

  // Bind checkout place order to create real order
  populateCountyDropdown();

  var nextBtn = document.getElementById('checkout-next');
  if (nextBtn) nextBtn.addEventListener('click', function() {
    var errors = validateCheckoutStep1();
    if (errors.length) { showToast(errors[0]); return; }
    renderCheckoutSummary();
    showCheckoutStep(2);
    var defaultPay = document.querySelector('input[name="payment-method"]');
    if (defaultPay && !document.querySelector('input[name="payment-method"]:checked')) {
      defaultPay.checked = true; renderPaymentFields(defaultPay.value);
    }
  });

  var backBtn = document.getElementById('checkout-back');
  if (backBtn) backBtn.addEventListener('click', function() { showCheckoutStep(1); });

  var placeBtn = document.getElementById('checkout-place-order');
  if (placeBtn) placeBtn.addEventListener('click', function() {
    var errors = validateCheckoutStep2();
    if (errors.length) { showToast(errors[0]); return; }
    var methodRadio = document.querySelector('input[name="payment-method"]:checked');
    var methodName = methodRadio ? methodRadio.value.replace(/-/g,' ') : 'pay on delivery';
    var orderRef = 'FIT-' + Date.now().toString().slice(-6);

    // Create order record
    var name = (document.getElementById('checkout-name') || {}).value || 'Customer';
    var email = (document.getElementById('checkout-email') || {}).value || '';
    var phone = (document.getElementById('checkout-phone') || {}).value || '';
    var countySel = document.getElementById('checkout-county');
    var countyName = countySel ? countySel.options[countySel.selectedIndex].text : 'Nairobi';
    var area = (document.getElementById('checkout-area') || {}).value || '';
    var address = (document.getElementById('checkout-address') || {}).value || '';
    var delivSel = document.getElementById('checkout-delivery');
    var delivVal = delivSel ? delivSel.value : 'standard';
    var delivCost = delivVal === 'standard' ? 300 : delivVal === 'express' ? 600 : 0;
    var total = getCartSubtotal() + delivCost;

    var newOrder = {
      id: orderRef,
      date: 'Just now',
      status: 'Processing',
      statusStep: 2,
      deliveryEst: delivVal === 'express' ? 'Delivering Tomorrow' : 'Delivering in 2–3 Days',
      customerName: name,
      email: email,
      phone: phone,
      county: countyName,
      area: area,
      address: address,
      paymentMethod: methodName.toUpperCase(),
      deliveryMethod: delivVal.toUpperCase(),
      total: total,
      items: cart.slice()
    };

    orders.unshift(newOrder);
    saveOrders();
    clearCart();
    closeCheckout();
    showToast('Order ' + orderRef + ' placed via ' + methodName + '!');
    setTimeout(function() { openOrdersDrawer('active'); }, 1200);
  });
});

// ============================================================
//  FLASH SALE SLIDER & SPECIAL OFFERS INTERACTIVITY
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  // Flash Sale Slider scroll controls
  var flashSlider = document.getElementById('flash-slider');
  var prevBtn = document.getElementById('flash-prev');
  var nextBtn = document.getElementById('flash-next');

  if (flashSlider) {
    if (prevBtn) {
      prevBtn.addEventListener('click', function() {
        flashSlider.scrollBy({ left: -300, behavior: 'smooth' });
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener('click', function() {
        flashSlider.scrollBy({ left: 300, behavior: 'smooth' });
      });
    }

    // Flash card Quick View & Image click
    flashSlider.querySelectorAll('.flash-product-title, .flash-card-img-wrap img').forEach(function(el) {
      el.addEventListener('click', function() {
        var card = this.closest('.flash-card');
        if (!card) return;
        var pid = card.getAttribute('data-product-id');
        if (pid) openQuickView(pid);
      });
    });

    // Flash card Cart button
    flashSlider.querySelectorAll('.flash-cart-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var pid = this.getAttribute('data-product-id');
        if (pid) {
          addToCart(pid);
          openCart();
        }
      });
    });

    // Flash card "Order Now" / "Buy Now" button
    flashSlider.querySelectorAll('.flash-buy-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        var pid = this.getAttribute('data-product-id');
        if (pid) {
          addToCart(pid);
          openCheckout();
        }
      });
    });
  }

  // Special Offer Cards Interactivity
  document.querySelectorAll('.offer-card').forEach(function(card) {
    card.addEventListener('click', function() {
      var offerId = this.getAttribute('data-offer-id');
      if (offerId === 'flash') {
        var fs = document.querySelector('.flash-sale-container');
        if (fs) {
          fs.scrollIntoView({ behavior: 'smooth' });
          showToast('Flash Sale Deals: Up to ' + MAX_DISCOUNT + '% OFF!');
        }
      } else if (offerId === 'arrivals') {
        var prodSec = document.getElementById('products');
        if (prodSec) {
          prodSec.scrollIntoView({ behavior: 'smooth' });
          // Reset category to All
          var allTab = document.querySelector('.category-tab[data-category="all"]');
          if (allTab) allTab.click();
          showToast('🔥 Showing ' + PRODUCT_COUNT + ' New Fashion Arrivals!');
        }
      } else if (offerId === 'member') {
        var footer = document.querySelector('footer');
        var newsInput = document.querySelector('.newsletter-form input');
        if (footer) {
          footer.scrollIntoView({ behavior: 'smooth' });
          if (newsInput) {
            setTimeout(function() { newsInput.focus(); }, 600);
          }
          showToast('🎁 Use code WELCOME20 for 20% OFF your 1st order!');
        }
      }
    });
  });
});

if (cartCheckout) cartCheckout.addEventListener('click', openCheckout);
if (checkoutClose) checkoutClose.addEventListener('click', closeCheckout);

// ============================================================
//  TOAST
// ============================================================
var toast = document.getElementById('toast');
var toastMessage = document.getElementById('toast-message');
var toastTimeout;

function showToast(message, type) {
  if (!toast || !toastMessage) return;
  toastMessage.textContent = message;
  toast.className = 'toast show' + (type ? ' toast-' + type : '');
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(function() { toast.classList.remove('show'); }, 3500);
}

// ============================================================
//  ADD TO CART BUTTONS
// ============================================================
function extractProductFromCard(card) {
  var id = card.getAttribute('data-product-id') || card.id || ('p-' + Math.random().toString(36).slice(2,7));
  var catalogProduct = getProductById(id);
  if (catalogProduct) return catalogProduct;
  var nameEl = card.querySelector('h3, h1');
  var name = nameEl ? nameEl.textContent.trim() : 'Product';
  var priceEl = card.querySelector('.price, .product-price');
  var price = parseInt((priceEl ? priceEl.textContent : 'KSh 0').replace(/[^0-9]/g,'')) || 0;
  var imgEl = card.querySelector('img');
  var image = imgEl ? imgEl.getAttribute('src') : '';
  return { id: id, name: name, price: price, image: image };
}

document.querySelectorAll('.product-card button:not(.wishlist-btn):not(.quick-view-btn), .btn-cart').forEach(function(btn) {
  btn.addEventListener('click', function() {
    var card = this.closest('.product-card') || this.closest('.product-detail-info');
    if (!card) return;
    var product = extractProductFromCard(card);
    addToCartItem(product);
    var b = this, orig = b.innerHTML;
    b.innerHTML = '<i class="fas fa-check"></i> Added!'; b.disabled = true;
    setTimeout(function() { b.innerHTML = orig; b.disabled = false; }, 1200);
    showToast(product.name + ' added to cart!');
  });
});

// ============================================================
//  PRODUCT PAGE: size & color + buy now
// ============================================================
document.querySelectorAll('.size-options span').forEach(function(sz) {
  sz.addEventListener('click', function() {
    document.querySelectorAll('.size-options span').forEach(function(x) { x.classList.remove('active'); });
    this.classList.add('active');
  });
});
document.querySelectorAll('.color-options span').forEach(function(cl) {
  cl.addEventListener('click', function() {
    document.querySelectorAll('.color-options span').forEach(function(x) { x.classList.remove('active'); });
    this.classList.add('active');
  });
});
var buyBtn = document.querySelector('.btn-buy');
if (buyBtn) {
  buyBtn.addEventListener('click', function() {
    var card = document.querySelector('.product-detail-info');
    if (card) { addToCartItem(extractProductFromCard(card)); }
    openCheckout();
  });
}

// ============================================================
//  CONTACT FORM
// ============================================================
var contactBtn = document.querySelector('.contact-btn');
var contactFormEl = document.querySelector('.contact-form');

if (contactBtn && contactFormEl) {
  contactBtn.addEventListener('click', function(e) {
    e.preventDefault();
    contactFormEl.querySelectorAll('.form-error').forEach(function(el) { el.textContent = ''; });
    contactFormEl.querySelectorAll('.form-group').forEach(function(el) { el.classList.remove('has-error'); });
    var nameInput = document.getElementById('contact-name');
    var emailInput = document.getElementById('contact-email');
    var messageInput = document.getElementById('contact-message');
    var hasError = false;

    function fieldError(el, msg) {
      var g = el ? el.closest('.form-group') : null;
      if (g) { g.classList.add('has-error'); var err = g.querySelector('.form-error'); if (err) err.textContent = msg; }
      hasError = true;
    }

    if (!nameInput || !nameInput.value.trim()) fieldError(nameInput, 'Please enter your full name.');
    if (!emailInput || !emailInput.value.trim()) fieldError(emailInput, 'Please enter your email.');
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) fieldError(emailInput, 'Please enter a valid email.');
    if (!messageInput || !messageInput.value.trim()) fieldError(messageInput, 'Please enter your message.');
    if (hasError) return;

    var successEl = document.createElement('div');
    successEl.className = 'contact-success';
    successEl.innerHTML = '<i class="fas fa-check-circle"></i> Thanks ' + nameInput.value.trim() + ', your message has been sent!';
    contactFormEl.insertBefore(successEl, contactFormEl.firstChild);
    [nameInput, emailInput, messageInput].forEach(function(el) { if (el) el.value = ''; });
    setTimeout(function() { if (successEl.parentNode) successEl.remove(); }, 5000);
  });
}

// ============================================================
//  STAT COUNTERS
// ============================================================
var statNumbers = document.querySelectorAll('.stat-card h2[data-target]');
if (statNumbers.length) {
  var statObserver = new IntersectionObserver(function(entries) {
    entries.forEach(function(e) { if (e.isIntersecting) { animateCount(e.target); statObserver.unobserve(e.target); } });
  }, { threshold: 0.5 });
  statNumbers.forEach(function(s) { statObserver.observe(s); });
}
function animateCount(el) {
  var target = parseInt(el.getAttribute('data-target'));
  var suffix = el.hasAttribute('data-suffix') ? el.getAttribute('data-suffix') : '+';
  var count = 0, inc = target / 60;
  var timer = setInterval(function() {
    count += inc;
    if (count >= target) { el.textContent = target.toLocaleString() + suffix; clearInterval(timer); }
    else el.textContent = Math.floor(count).toLocaleString() + suffix;
  }, 16);
}

// ============================================================
//  SCROLL REVEAL
// ============================================================
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.product-card, .offer-card, .reveal-on-scroll').forEach(function(el) {
    el.classList.add('visible');
  });
  if (typeof IntersectionObserver !== 'undefined') {
    var revealObserver = new IntersectionObserver(function(entries) {
      entries.forEach(function(e) { if (e.isIntersecting) { e.target.classList.add('visible'); revealObserver.unobserve(e.target); } });
    }, { threshold: 0.05 });
    document.querySelectorAll('.product-card, .offer-card, .reveal-on-scroll').forEach(function(el) { revealObserver.observe(el); });
  }
});

// ============================================================
//  STYLE DNA QUIZ
// ============================================================
var QUIZ_QUESTIONS = [
  { id: 1, question: 'Your ideal Saturday in Nairobi looks like...', options: [
    { icon: 'fa-mug-hot', text: 'Coffee & reading at home', value: 'minimalist' },
    { icon: 'fa-dumbbell', text: 'Gym then running errands', value: 'street-icon' },
    { icon: 'fa-utensils', text: 'Brunch then gallery hopping', value: 'classic-sophisticate' },
    { icon: 'fa-music', text: 'Out all day, vibing with friends', value: 'bold-statement' }
  ]},
  { id: 2, question: 'Pick the color palette that speaks to you:', options: [
    { icon: 'fa-circle-half-stroke', text: 'Neutrals — White, Beige, Grey', value: 'minimalist' },
    { icon: 'fa-earth-africa', text: 'Earth tones — Brown, Olive, Rust', value: 'street-icon' },
    { icon: 'fa-circle', text: 'Classic — Black, Navy, Cream', value: 'classic-sophisticate' },
    { icon: 'fa-palette', text: 'Bold — anything that pops!', value: 'bold-statement' }
  ]},
  { id: 3, question: 'Important meeting in an hour. You reach for...', options: [
    { icon: 'fa-shirt', text: 'Something that makes a statement', value: 'bold-statement' },
    { icon: 'fa-user-tie', text: 'A crisp, well-fitted suit', value: 'classic-sophisticate' },
    { icon: 'fa-shirt', text: 'Smart casual — clean and sharp', value: 'minimalist' },
    { icon: 'fa-shoe-prints', text: 'Fresh sneakers and a good tee', value: 'street-icon' }
  ]},
  { id: 4, question: 'Your go-to bag for the day:', options: [
    { icon: 'fa-bag-shopping', text: 'Small designer clutch or tote', value: 'classic-sophisticate' },
    { icon: 'fa-bag-shopping', text: 'Stylish backpack or crossbody', value: 'street-icon' },
    { icon: 'fa-briefcase', text: 'Structured minimalist bag', value: 'minimalist' },
    { icon: 'fa-star', text: 'Whatever matches the bold outfit', value: 'bold-statement' }
  ]},
  { id: 5, question: 'People would describe your style as...', options: [
    { icon: 'fa-spa', text: 'Clean, minimal, effortless', value: 'minimalist' },
    { icon: 'fa-fire', text: 'Unique, fearless, expressive', value: 'bold-statement' },
    { icon: 'fa-gem', text: 'Polished, elegant, timeless', value: 'classic-sophisticate' },
    { icon: 'fa-city', text: 'Urban, edgy, culturally aware', value: 'street-icon' }
  ]}
];

var PERSONAS = {
  'minimalist': {
    name: 'The Minimalist', tagline: 'Clean lines. Quiet luxury. Effortless style.',
    icon: 'fa-feather', accentColor: '#9ca3af',
    description: 'You believe less is more. Your wardrobe is intentional — every piece earns its place.',
    products: ['casual-tshirt', 'classic-sneakers', 'classic-suit', 'slim-blazer']
  },
  'bold-statement': {
    name: 'The Bold Statement', tagline: 'Loud. Proud. Unapologetically you.',
    icon: 'fa-fire', accentColor: '#c2457a',
    description: 'Fashion is your canvas and you paint boldly. Color, texture, silhouette — all yours to own.',
    products: ['summer-dress', 'stiletto-heels', 'designer-handbag', 'chronograph-watch']
  },
  'classic-sophisticate': {
    name: 'The Classic Sophisticate', tagline: 'Timeless. Polished. Perpetually elegant.',
    icon: 'fa-gem', accentColor: '#e0c080',
    description: 'Trends come and go — your style is forever. You invest in quality that tells a story.',
    products: ['classic-suit', 'italian-shoes', 'designer-handbag', 'evening-gown']
  },
  'street-icon': {
    name: 'The Street Icon', tagline: 'Urban edge. Cultural fusion. Real.',
    icon: 'fa-city', accentColor: '#6366f1',
    description: "The streets of Nairobi are your runway. You blend global trends with local culture.",
    products: ['classic-sneakers', 'crop-hoodie', 'trendy-sunglasses', 'canvas-backpack']
  }
};

var quizAnswers = {}, currentQuestion = 0;
var quizModal = document.getElementById('quiz-modal');
var quizContainer = document.getElementById('quiz-container');
var quizResult = document.getElementById('quiz-result');

function openQuiz() {
  quizAnswers = {}; currentQuestion = 0;
  if (quizModal) { quizModal.classList.add('active'); document.body.style.overflow = 'hidden'; renderQuizQuestion(); }
}
function closeQuiz() {
  if (quizModal) { quizModal.classList.remove('active'); document.body.style.overflow = ''; }
}

function renderQuizQuestion() {
  if (!quizContainer) return;
  var q = QUIZ_QUESTIONS[currentQuestion];
  var progress = (currentQuestion / QUIZ_QUESTIONS.length) * 100;
  quizContainer.innerHTML =
    '<div class="quiz-progress-bar"><div class="quiz-progress-fill" style="width:' + progress + '%"></div></div>' +
    '<p class="quiz-step">Question ' + (currentQuestion + 1) + ' of ' + QUIZ_QUESTIONS.length + '</p>' +
    '<h3 class="quiz-question">' + q.question + '</h3>' +
    '<div class="quiz-options">' + q.options.map(function(opt) {
      return '<button class="quiz-option" data-value="' + opt.value + '">' +
        '<span class="quiz-icon"><i class="fas ' + opt.icon + '"></i></span>' +
        '<span class="quiz-opt-text">' + opt.text + '</span>' +
      '</button>';
    }).join('') + '</div>';

  quizContainer.querySelectorAll('.quiz-option').forEach(function(btn) {
    btn.addEventListener('click', function() {
      quizAnswers[currentQuestion] = this.getAttribute('data-value');
      this.classList.add('selected');
      setTimeout(function() {
        currentQuestion++;
        if (currentQuestion < QUIZ_QUESTIONS.length) renderQuizQuestion();
        else showQuizResult();
      }, 350);
    });
  });
}

function showQuizResult() {
  var counts = { minimalist: 0, 'bold-statement': 0, 'classic-sophisticate': 0, 'street-icon': 0 };
  Object.values(quizAnswers).forEach(function(v) { if (counts[v] !== undefined) counts[v]++; });
  var top = Object.keys(counts).reduce(function(a, b) { return counts[a] >= counts[b] ? a : b; });
  var persona = PERSONAS[top];
  try { localStorage.setItem('fitline-persona', top); } catch(e) {}
  if (!quizContainer || !quizResult) return;
  quizContainer.style.display = 'none';
  quizResult.style.display = 'block';
  quizResult.innerHTML =
    '<div class="quiz-result-icon"><i class="fas ' + persona.icon + '"></i></div>' +
    '<h3 class="quiz-result-name">' + persona.name + '</h3>' +
    '<p class="quiz-result-tagline">' + persona.tagline + '</p>' +
    '<p class="quiz-result-desc">' + persona.description + '</p>' +
    '<p class="quiz-picks-label">Your curated picks:</p>' +
    '<div class="quiz-product-chips">' + persona.products.map(function(pid) {
      var p = getProductById(pid);
      return p ? '<a href="product.html?id=' + p.id + '" class="quiz-product-chip"><img src="' + p.image + '" alt="' + p.name + '"><span>' + p.name + '</span></a>' : '';
    }).join('') + '</div>' +
    '<div class="quiz-result-actions">' +
      '<button class="quiz-shop-btn" onclick="closeQuiz()">Shop My Picks</button>' +
      '<button class="quiz-retake-btn" onclick="retakeQuiz()">Retake Quiz</button>' +
    '</div>';
  applyPersonaBanner(top);
}

function retakeQuiz() {
  quizAnswers = {}; currentQuestion = 0;
  if (quizResult) { quizResult.style.display = 'none'; quizResult.innerHTML = ''; }
  if (quizContainer) { quizContainer.style.display = 'block'; }
  renderQuizQuestion();
}

function applyPersonaBanner(key) {
  var banner = document.getElementById('persona-banner');
  if (!banner) return;
  var p = PERSONAS[key];
  banner.style.display = 'flex';
  banner.innerHTML =
    '<span class="persona-banner-icon"><i class="fas ' + p.icon + '"></i></span>' +
    '<div class="persona-banner-text"><strong>Your Style: ' + p.name + '</strong><span>' + p.tagline + '</span></div>' +
    '<button class="persona-banner-retake" onclick="openQuiz()"><i class="fas fa-rotate-right"></i> Retake</button>';
}

function loadSavedPersona() {
  try { var s = localStorage.getItem('fitline-persona'); if (s && PERSONAS[s]) applyPersonaBanner(s); } catch(e) {}
}

var quizTrigger = document.getElementById('quiz-trigger');
if (quizTrigger) quizTrigger.addEventListener('click', openQuiz);
var quizCloseBtn = document.getElementById('quiz-close');
if (quizCloseBtn) quizCloseBtn.addEventListener('click', closeQuiz);
var quizOverlay = document.getElementById('quiz-overlay');
if (quizOverlay) quizOverlay.addEventListener('click', closeQuiz);

// ============================================================
//  CATEGORY & VIBE FILTERS
// ============================================================
var activeCategory = 'all';
var activeVibe = 'all';

function filterProducts() {
  document.querySelectorAll('.product-card[data-category-slug]').forEach(function(card) {
    var catMatch = activeCategory === 'all' || card.getAttribute('data-category-slug') === activeCategory;
    var vibeMatch = activeVibe === 'all' || (card.getAttribute('data-vibes') || '').includes(activeVibe);
    if (catMatch && vibeMatch) {
      card.style.display = '';
      setTimeout(function() { card.classList.add('vibe-visible'); card.classList.remove('vibe-hidden'); }, 10);
    } else {
      card.classList.add('vibe-hidden');
      card.classList.remove('vibe-visible');
      setTimeout(function() { card.style.display = 'none'; }, 300);
    }
  });
}

document.querySelectorAll('.category-tab').forEach(function(tab) {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.category-tab').forEach(function(t) { t.classList.remove('active'); });
    this.classList.add('active');
    activeCategory = this.getAttribute('data-category');
    filterProducts();
  });
});

document.querySelectorAll('.vibe-chip').forEach(function(chip) {
  chip.addEventListener('click', function() {
    document.querySelectorAll('.vibe-chip').forEach(function(c) { c.classList.remove('active'); });
    this.classList.add('active');
    activeVibe = this.getAttribute('data-vibe');
    filterProducts();
  });
});

// ============================================================
//  OUTFIT BUILDER
// ============================================================
var outfitSelections = { top: null, bottom: null, footwear: null, accessory: null };

// Who each builder item is for. "full" items cover both top and bottom.
var LOOK_ITEMS = {
  men:   { full: ['classic-suit'], top: ['slim-blazer', 'casual-tshirt', 'oxford-shirt'], bottom: ['mens-chinos', 'mens-jeans'],
           footwear: ['classic-sneakers', 'italian-shoes'], accessory: ['chronograph-watch', 'trendy-sunglasses'] },
  women: { full: ['summer-dress', 'crop-hoodie'], top: ['womens-blouse'], bottom: ['denim-jeans'],
           footwear: ['classic-sneakers', 'stiletto-heels'], accessory: ['designer-handbag', 'chronograph-watch', 'trendy-sunglasses'] }
};
var lookGender = 'men';
var lookMatches = [];
var lookIndex = 0;
var emptySlots = {};

function isFullPiece(p) {
  return LOOK_ITEMS.men.full.concat(LOOK_ITEMS.women.full).indexOf(p.id) !== -1;
}

function renderOutfit() {
  var total = 0;
  Object.keys(outfitSelections).forEach(function(role) {
    var p = outfitSelections[role];
    var slot = document.getElementById('outfit-slot-' + role);
    slot.classList.toggle('filled', !!p);
    slot.innerHTML = p ? '<img src="' + p.image + '" alt="' + p.name + '"><div class="outfit-slot-info"><span class="outfit-slot-name">' + p.name + '</span><span class="outfit-slot-price">' + formatPrice(p.price) + '</span></div>' : emptySlots[role];
    if (p) total += p.price;
    document.querySelectorAll('.outfit-item-btn[data-role="' + role + '"]').forEach(function(b) {
      b.classList.toggle('selected', !!p && b.getAttribute('data-product-id') === p.id);
    });
  });
  document.getElementById('outfit-total').textContent = total ? 'Total Look: ' + formatPrice(total) : '';
}

// Every look within budget. Clothes come first, then shoes, then an accessory.
function findLooks(gender, budget) {
  var set = LOOK_ITEMS[gender];
  var get = function(ids) { return ids.map(getProductById).filter(Boolean); };
  var clothes = get(set.full).map(function(p) { return { top: p, bottom: null }; });
  get(set.top).forEach(function(t) {
    get(set.bottom).forEach(function(b) { clothes.push({ top: t, bottom: b }); });
  });
  var looks = [];
  clothes.forEach(function(c) {
    [null].concat(get(set.footwear)).forEach(function(f) {
      (f ? [null].concat(get(set.accessory)) : [null]).forEach(function(a) {
        var total = c.top.price + (c.bottom ? c.bottom.price : 0) + (f ? f.price : 0) + (a ? a.price : 0);
        if (total <= budget) {
          looks.push({ items: { top: c.top, bottom: c.bottom, footwear: f, accessory: a }, level: (f ? 1 : 0) + (a ? 1 : 0), total: total });
        }
      });
    });
  });
  if (!looks.length) return [];
  var best = Math.max.apply(null, looks.map(function(l) { return l.level; }));
  return looks.filter(function(l) { return l.level === best; }).sort(function(x, y) { return y.total - x.total; });
}

function showLook(budget) {
  var look = lookMatches[lookIndex];
  outfitSelections = Object.assign({}, look.items);
  renderOutfit();
  var note = ['Clothes only. Raise your budget to add shoes.', 'Clothes and shoes. Raise your budget to add an accessory.', 'A complete look.'][look.level];
  document.getElementById('dressme-msg').textContent = note + ' You keep ' + formatPrice(budget - look.total) + '. Option ' + (lookIndex + 1) + ' of ' + lookMatches.length + '.';
}

function setLookGender(gender) {
  lookGender = gender;
  var set = LOOK_ITEMS[gender];
  var allowed = set.full.concat(set.top, set.bottom, set.footwear, set.accessory);
  document.querySelectorAll('.outfit-item-btn').forEach(function(b) {
    b.hidden = allowed.indexOf(b.getAttribute('data-product-id')) === -1;
  });
  outfitSelections = { top: null, bottom: null, footwear: null, accessory: null };
  lookMatches = [];
  document.getElementById('dressme-msg').textContent = '';
  renderOutfit();
}

function initOutfitBuilder() {
  if (!document.getElementById('dressme-form')) return;
  Object.keys(outfitSelections).forEach(function(role) {
    emptySlots[role] = document.getElementById('outfit-slot-' + role).innerHTML;
  });
  document.querySelectorAll('.outfit-item-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var product = getProductById(this.getAttribute('data-product-id'));
      if (!product) return;
      var role = this.getAttribute('data-role');
      outfitSelections[role] = product;
      if (isFullPiece(product)) outfitSelections.bottom = null;
      else if (role === 'bottom' && outfitSelections.top && isFullPiece(outfitSelections.top)) outfitSelections.top = null;
      renderOutfit();
    });
  });
  document.querySelectorAll('input[name="look-gender"]').forEach(function(r) {
    r.addEventListener('change', function() { setLookGender(this.value); });
  });
  var lastKey = '';
  document.getElementById('dressme-form').addEventListener('submit', function(e) {
    e.preventDefault();
    var budget = Number(document.getElementById('dressme-budget').value);
    var key = lookGender + budget;
    if (key === lastKey && lookMatches.length) lookIndex = (lookIndex + 1) % lookMatches.length;
    else { lookMatches = findLooks(lookGender, budget); lookIndex = 0; lastKey = key; }
    if (lookMatches.length) { showLook(budget); return; }
    outfitSelections = { top: null, bottom: null, footwear: null, accessory: null };
    renderOutfit();
    var cheapest = findLooks(lookGender, Infinity).reduce(function(min, l) { return Math.min(min, l.total - (l.items.footwear ? l.items.footwear.price : 0) - (l.items.accessory ? l.items.accessory.price : 0)); }, Infinity);
    document.getElementById('dressme-msg').textContent = 'Looks start at ' + formatPrice(cheapest) + '. Try a higher budget.';
  });
  setLookGender('men');
  var addAll = document.getElementById('outfit-add-all');
  if (addAll) {
    addAll.addEventListener('click', function() {
      var added = 0;
      Object.values(outfitSelections).forEach(function(p) { if (p) { addToCartItem(p); added++; } });
      if (!added) showToast('Select at least one item to build your look!');
      else { showToast('Complete look added to cart!'); openCart(); }
    });
  }
}

// ============================================================
//  QUICK VIEW MODAL
// ============================================================
var quickViewModal = document.getElementById('quickview-modal');
var quickViewOverlay = document.getElementById('quickview-overlay');
var quickViewClose = document.getElementById('quickview-close');

function openQuickView(pid) {
  var product = getProductById(pid);
  if (!product || !quickViewModal) return;
  var content = quickViewModal.querySelector('.quickview-content');
  if (!content) return;
  content.innerHTML =
    '<div class="quickview-img"><img src="' + product.imageLarge + '" alt="' + product.name + '"></div>' +
    '<div class="quickview-info">' +
      '<p class="quickview-category">' + product.category + '</p>' +
      '<h2 class="quickview-name">' + product.name + '</h2>' +
      '<div class="qv-rating-row"><span class="stars"><i class="fas fa-star"></i> ' + product.rating + '</span> <span class="qv-reviews">(' + product.reviews + ' reviews)</span></div>' +
      '<p class="quickview-price">' + formatPrice(product.price) + (product.originalPrice > product.price ? ' <span class="old-price">' + formatPrice(product.originalPrice) + '</span> <span class="discount-pill">' + product.discount + '</span>' : '') + '</p>' +
      '<p class="quickview-desc">' + product.description + '</p>' +
      '<div class="quickview-sizes"><h4>Select Size</h4><div class="qv-size-options">' + product.sizes.map(function(s) { return '<span class="qv-size">' + s + '</span>'; }).join('') + '</div></div>' +
      '<div class="quickview-colors"><h4>Select Color</h4><div class="qv-color-options">' + product.colors.map(function(c) { return '<span class="qv-color" style="background:' + c + '"></span>'; }).join('') + '</div></div>' +
      '<div class="quickview-actions"><button class="qv-add-btn" data-product-id="' + product.id + '">Add to Cart</button><a href="product.html?id=' + product.id + '" class="qv-details-link">Full Details <i class="fas fa-arrow-right"></i></a></div>' +
    '</div>';
  content.querySelectorAll('.qv-size').forEach(function(s) { s.addEventListener('click', function() { content.querySelectorAll('.qv-size').forEach(function(x) { x.classList.remove('active'); }); this.classList.add('active'); }); });
  content.querySelectorAll('.qv-color').forEach(function(c) { c.addEventListener('click', function() { content.querySelectorAll('.qv-color').forEach(function(x) { x.classList.remove('active'); }); this.classList.add('active'); }); });
  var addBtn = content.querySelector('.qv-add-btn');
  if (addBtn) addBtn.addEventListener('click', function() {
    addToCartItem(product);
    showToast(product.name + ' added to cart!');
    this.innerHTML = '<i class="fas fa-check"></i> Added!';
    setTimeout(function() { addBtn.innerHTML = 'Add to Cart'; }, 1200);
  });
  quickViewModal.classList.add('active');
  if (quickViewOverlay) quickViewOverlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeQuickView() {
  if (quickViewModal) quickViewModal.classList.remove('active');
  if (quickViewOverlay) quickViewOverlay.classList.remove('active');
  document.body.style.overflow = '';
}

if (quickViewClose) quickViewClose.addEventListener('click', closeQuickView);
if (quickViewOverlay) quickViewOverlay.addEventListener('click', closeQuickView);
document.querySelectorAll('.quick-view-btn').forEach(function(btn) {
  btn.addEventListener('click', function(e) { e.stopPropagation(); openQuickView(this.getAttribute('data-product-id')); });
});

// ============================================================
//  WISHLIST
// ============================================================
var wishlist = [];

function loadWishlist() { try { var s = localStorage.getItem('fitline-wishlist'); if (s) wishlist = JSON.parse(s); } catch(e) { wishlist = []; } }
function saveWishlist() { try { localStorage.setItem('fitline-wishlist', JSON.stringify(wishlist)); } catch(e) {} }
function isWishlisted(id) { return wishlist.some(function(i) { return i.id === id; }); }

function toggleWishlist(pid) {
  var p = getProductById(pid);
  if (!p) return;
  if (isWishlisted(pid)) {
    wishlist = wishlist.filter(function(i) { return i.id !== pid; });
    showToast('Removed from wishlist');
  } else {
    wishlist.push({ id: p.id, name: p.name, price: p.price, image: p.image });
    showToast(p.name + ' saved to wishlist!');
  }
  saveWishlist(); updateWishlistCount(); updateWishlistHearts(); renderWishlistDrawer();
}

function updateWishlistCount() {
  document.querySelectorAll('#wishlist-count').forEach(function(b) {
    b.textContent = wishlist.length;
    b.style.display = wishlist.length > 0 ? 'inline' : 'none';
  });
}

function updateWishlistHearts() {
  document.querySelectorAll('.wishlist-btn').forEach(function(btn) {
    var pid = btn.getAttribute('data-product-id');
    var heart = btn.querySelector('i');
    if (isWishlisted(pid)) { btn.classList.add('wishlisted'); if (heart) heart.className = 'fas fa-heart'; }
    else { btn.classList.remove('wishlisted'); if (heart) heart.className = 'far fa-heart'; }
  });
}

function renderWishlistDrawer() {
  var container = document.getElementById('wishlist-items');
  var emptyEl = document.getElementById('wishlist-empty');
  var footerEl = document.getElementById('wishlist-footer');
  if (!container) return;
  if (wishlist.length === 0) {
    if (emptyEl) emptyEl.style.display = 'flex';
    if (footerEl) footerEl.style.display = 'none';
    container.innerHTML = ''; if (emptyEl) container.appendChild(emptyEl); return;
  }
  if (emptyEl) emptyEl.style.display = 'none';
  if (footerEl) footerEl.style.display = 'block';
  container.innerHTML = wishlist.map(function(item) {
    return '<div class="wishlist-item" data-id="' + item.id + '">' +
      '<img src="' + item.image + '" alt="' + item.name + '" class="wishlist-item-img">' +
      '<div class="wishlist-item-info"><h4>' + item.name + '</h4><p>' + formatPrice(item.price) + '</p>' +
      '<button class="wishlist-move-to-cart" data-id="' + item.id + '">Move to Cart</button></div>' +
      '<button class="wishlist-remove" data-id="' + item.id + '"><i class="fas fa-times"></i></button>' +
    '</div>';
  }).join('');
}

var wishlistDrawer = document.getElementById('wishlist-drawer');
var wishlistClose = document.getElementById('wishlist-close');

function openWishlist() {
  if (wishlistDrawer) { wishlistDrawer.classList.add('active'); if (cartOverlay) cartOverlay.classList.add('active'); document.body.style.overflow = 'hidden'; renderWishlistDrawer(); }
}
function closeWishlist() {
  if (wishlistDrawer) { wishlistDrawer.classList.remove('active'); if (cartOverlay) cartOverlay.classList.remove('active'); document.body.style.overflow = ''; }
}

if (wishlistClose) wishlistClose.addEventListener('click', closeWishlist);
document.querySelectorAll('.wishlist-trigger').forEach(function(t) { t.addEventListener('click', function(e) { e.preventDefault(); openWishlist(); }); });
document.querySelectorAll('.wishlist-btn').forEach(function(btn) {
  btn.addEventListener('click', function(e) { e.stopPropagation(); toggleWishlist(this.getAttribute('data-product-id')); });
});
if (wishlistDrawer) {
  wishlistDrawer.addEventListener('click', function(e) {
    var move = e.target.closest('.wishlist-move-to-cart');
    var rem = e.target.closest('.wishlist-remove');
    if (move) {
      var id = move.getAttribute('data-id'), p = getProductById(id);
      if (p) { addToCartItem(p); wishlist = wishlist.filter(function(i) { return i.id !== id; }); saveWishlist(); updateWishlistCount(); updateWishlistHearts(); renderWishlistDrawer(); showToast(p.name + ' moved to cart!'); }
    }
    if (rem) {
      var id = rem.getAttribute('data-id');
      wishlist = wishlist.filter(function(i) { return i.id !== id; });
      saveWishlist(); updateWishlistCount(); updateWishlistHearts(); renderWishlistDrawer();
    }
  });
}

// ============================================================
//  NOTIFICATION BELL
// ============================================================
var DEFAULT_NOTIFICATIONS = [
  { id: 1, icon: 'fa-tag', text: 'Flash Sale is live — up to ' + MAX_DISCOUNT + '% off across top brands!', time: '2h ago' },
  { id: 2, icon: 'fa-box-open', text: PRODUCT_COUNT + ' New Arrivals added in Men, Women & Footwear', time: '1d ago' },
  { id: 3, icon: 'fa-gift', text: 'New Member Deal: Get 20% off your first Fitline order', time: '2d ago' }
];
var notifRead = [];
try { var nr = localStorage.getItem('fitline-notif-read'); if (nr) notifRead = JSON.parse(nr); } catch(e) {}

var notifTrigger = document.getElementById('notif-trigger');
var notifDropdown = document.getElementById('notif-dropdown');
var notifBadge = document.getElementById('notif-badge');

function getUnreadCount() { return DEFAULT_NOTIFICATIONS.filter(function(n) { return notifRead.indexOf(n.id) === -1; }).length; }
function updateNotifBadge() {
  var count = getUnreadCount();
  if (notifBadge) { notifBadge.textContent = count; notifBadge.style.display = count > 0 ? 'inline' : 'none'; }
}
function renderNotifications() {
  var list = document.getElementById('notif-list');
  if (!list) return;
  list.innerHTML = DEFAULT_NOTIFICATIONS.map(function(n) {
    var isRead = notifRead.indexOf(n.id) !== -1;
    return '<div class="notif-item' + (isRead ? ' read' : '') + '" data-id="' + n.id + '">' +
      '<div class="notif-item-icon"><i class="fas ' + n.icon + '"></i></div>' +
      '<div class="notif-item-content"><p>' + n.text + '</p><span>' + n.time + '</span></div>' +
      (!isRead ? '<div class="notif-dot"></div>' : '') +
    '</div>';
  }).join('');
  list.querySelectorAll('.notif-item').forEach(function(item) {
    item.addEventListener('click', function() {
      var id = parseInt(this.getAttribute('data-id'));
      if (notifRead.indexOf(id) === -1) {
        notifRead.push(id);
        try { localStorage.setItem('fitline-notif-read', JSON.stringify(notifRead)); } catch(e) {}
        this.classList.add('read');
        this.querySelector('.notif-dot') && this.querySelector('.notif-dot').remove();
        updateNotifBadge();
      }
    });
  });
}

if (notifTrigger) {
  notifTrigger.addEventListener('click', function(e) {
    e.stopPropagation();
    if (notifDropdown) {
      var open = notifDropdown.classList.toggle('active');
      if (open) renderNotifications();
    }
  });
}

var markAllRead = document.getElementById('notif-mark-read');
if (markAllRead) {
  markAllRead.addEventListener('click', function() {
    notifRead = DEFAULT_NOTIFICATIONS.map(function(n) { return n.id; });
    try { localStorage.setItem('fitline-notif-read', JSON.stringify(notifRead)); } catch(e) {}
    updateNotifBadge(); renderNotifications();
  });
}

document.addEventListener('click', function(e) {
  if (notifDropdown && !notifDropdown.contains(e.target) && e.target !== notifTrigger) {
    notifDropdown.classList.remove('active');
  }
});

// ============================================================
//  CHATBOT — ASTRA
// ============================================================
var chatbotWindow = document.getElementById('chatbot-window');
var chatbotToggle = document.getElementById('chatbot-toggle');
var chatbotClose = document.getElementById('chatbot-close');
var chatbotInput = document.getElementById('chatbot-input');
var chatbotSend = document.getElementById('chatbot-send');
var chatbotMsgs = document.getElementById('chatbot-messages');
var chatbotQuickEl = document.getElementById('chatbot-quick');
var chatbotOpen = false;
var chatbotInitialized = false;

function toggleChatbot() {
  chatbotOpen = !chatbotOpen;
  if (chatbotWindow) chatbotWindow.classList.toggle('active', chatbotOpen);
  if (chatbotOpen && !chatbotInitialized) {
    chatbotInitialized = true;
    setTimeout(function() {
      addBotMessage("Hi! I'm <strong>Astra</strong>, your Fitline Assistant. I can help with product info, prices, delivery, payments and order tracking, or connect you to a real person. What would you like to know?",
        CHAT_MAIN_ACTIONS);
    }, 400);
  }
}

if (chatbotToggle) chatbotToggle.addEventListener('click', toggleChatbot);
if (chatbotClose) chatbotClose.addEventListener('click', function() { chatbotOpen = false; if (chatbotWindow) chatbotWindow.classList.remove('active'); });

function addBotMessage(text, quickActions) {
  if (!chatbotMsgs) return;
  var typing = document.createElement('div');
  typing.className = 'chat-msg bot typing';
  typing.innerHTML = '<div class="chat-avatar"><i class="fas fa-robot"></i></div><div class="chat-bubble"><span class="typing-dots"><span></span><span></span><span></span></span></div>';
  chatbotMsgs.appendChild(typing);
  chatbotMsgs.scrollTop = chatbotMsgs.scrollHeight;
  setTimeout(function() {
    typing.remove();
    var msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    msg.innerHTML = '<div class="chat-avatar"><i class="fas fa-robot"></i></div><div class="chat-bubble">' + text + '</div>';
    chatbotMsgs.appendChild(msg);
    if (quickActions && quickActions.length && chatbotQuickEl) {
      chatbotQuickEl.innerHTML = quickActions.map(function(a) {
        return '<button class="chat-quick-btn" data-action="' + a + '">' + a + '</button>';
      }).join('');
      chatbotQuickEl.querySelectorAll('.chat-quick-btn').forEach(function(btn) {
        btn.addEventListener('click', function() { handleQuickAction(this.getAttribute('data-action')); });
      });
    }
    chatbotMsgs.scrollTop = chatbotMsgs.scrollHeight;
  }, 600);
}

function addUserMessage(text) {
  if (!chatbotMsgs) return;
  if (chatbotQuickEl) chatbotQuickEl.innerHTML = '';
  var msg = document.createElement('div');
  msg.className = 'chat-msg user';
  msg.innerHTML = '<div class="chat-bubble">' + escapeHtml(text) + '</div>';
  chatbotMsgs.appendChild(msg);
  chatbotMsgs.scrollTop = chatbotMsgs.scrollHeight;
}

function handleChatInput() {
  if (!chatbotInput) return;
  var text = chatbotInput.value.trim();
  if (!text) return;
  chatbotInput.value = '';
  addUserMessage(text);
  var response = getBotResponse(text);
  addBotMessage(response.text, response.quickActions);
}

// Maps each quick-action button label to the question it stands for
var CHAT_ACTION_QUERIES = {
  'Browse Categories': 'categories',
  'Check Prices': 'prices',
  'Delivery Info': 'delivery',
  'Payment Methods': 'payment methods',
  'Contact Us': 'contact',
  'Talk to a Person': 'talk to a person',
  'Track My Order': 'track my order'
};
var CHAT_MAIN_ACTIONS = ['Browse Categories', 'Check Prices', 'Track My Order', 'Delivery Info', 'Payment Methods', 'Talk to a Person'];

function handleQuickAction(action) {
  addUserMessage(action);
  if (action === 'Open My Orders') {
    chatbotOpen = false;
    if (chatbotWindow) chatbotWindow.classList.remove('active');
    openOrdersDrawer('active');
    return;
  }
  var r = getBotResponse(CHAT_ACTION_QUERIES[action] || action);
  addBotMessage(r.text, r.quickActions);
}

// ---- Astra helpers: every product name and price below is read from PRODUCTS_DATA ----
function escapeHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function(c) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
  });
}

var CHAT_CATEGORY_INFO = {
  'watches-jewelry':  { emoji: '⌚', pattern: /watch|jewel|necklace|pendant/ },
  'bags-accessories': { emoji: '👜', pattern: /\bbags?\b|tote|backpack|sunglass|accessor/ },
  'footwear':         { emoji: '👟', pattern: /sneaker|shoe|footwear|oxfords?(?! shirt)|heel|pump|kick/ },
  'womens-fashion':   { emoji: '👗', pattern: /women|woman|ladies|\bdress|gown|blouse|hoodie|skinny/ },
  'mens-fashion':     { emoji: '👔', pattern: /\bmen\b|\bmens\b|men's|suit|blazer|t-?shirt|oxford shirt|chino/ }
};

function chatProductLine(p) {
  var line = '<li><strong>' + escapeHtml(p.name) + ':</strong> ' + formatPrice(p.price);
  if (p.originalPrice > p.price) {
    line += ' <span style="text-decoration:line-through;color:#888">' + formatPrice(p.originalPrice) + '</span> (' + escapeHtml(p.discount) + ')';
  }
  return line + '</li>';
}

function chatMaxDiscount() { return MAX_DISCOUNT; }

function chatCatalogCategories() {
  var cats = [], seen = {};
  getShopProducts().forEach(function(p) {
    if (!seen[p.categorySlug]) { seen[p.categorySlug] = true; cats.push({ slug: p.categorySlug, name: p.category }); }
  });
  return cats;
}

function chatPersonResponse() {
  return {
    text: 'Our customer support team is happy to help. Tap below to chat with a real person on WhatsApp.<br><br>' +
      '<a class="chat-wa-btn" href="' + supportWhatsAppLink('Hi Fitline, I need some help.') + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Chat on WhatsApp</a><br><br>' +
      'Prefer email? <strong>' + SUPPORT_EMAIL + '</strong>',
    quickActions: ['Track My Order', 'Delivery Info']
  };
}

function chatOrderResponse(ref) {
  var list = (typeof orders !== 'undefined' && orders) ? orders : [];
  var order = list.find(function(o) { return String(o.id).toUpperCase() === ref; });
  if (!order) {
    return {
      text: "I couldn't find an order with reference <strong>" + escapeHtml(ref) + "</strong> on this device. Please check the reference (it looks like FIT-928410), or reach our support team and they will look it up for you.",
      quickActions: ['Open My Orders', 'Talk to a Person']
    };
  }
  var items = (order.items || []).map(function(i) { return escapeHtml(i.name) + ' x' + i.quantity; }).join(', ');
  var where = [order.area, order.county].filter(Boolean).map(escapeHtml).join(', ');
  return {
    text: '<strong>Order ' + escapeHtml(order.id) + '</strong><br>' +
      'Status: <strong>' + escapeHtml(order.status) + '</strong><br>' +
      escapeHtml(order.deliveryEst) + '<br>' +
      'Items: ' + items + '<br>' +
      'Total: ' + formatPrice(order.total) + (where ? '<br>Delivering to: ' + where : ''),
    quickActions: ['Open My Orders', 'Talk to a Person']
  };
}

function getBotResponse(userMsg) {
  var msg = userMsg.toLowerCase().trim();
  function has(words) { return words.some(function(w) { return msg.includes(w); }); }

  // 1. An order reference such as FIT-928410
  var refMatch = msg.match(/fit[-\s]?(\d{6})/);
  if (refMatch) return chatOrderResponse('FIT-' + refMatch[1]);

  // 2. Greeting
  if (/^(hello|hi|hey|hallo|jambo|habari)\b/.test(msg)) {
    var cats = chatCatalogCategories();
    return { text: "Hi there! I'm <strong>Astra</strong>, your Fitline Assistant. I can help you explore our " + PRODUCT_COUNT + " products across " + cats.length + " categories, check an order, or connect you to a real person. What can I do for you?",
      quickActions: CHAT_MAIN_ACTIONS };
  }

  // 3. Wants a real person
  if (has(['person', 'human', 'agent', 'whatsapp', 'representative', 'speak to', 'talk to', 'customer care', 'customer service', 'complain'])) {
    return chatPersonResponse();
  }

  // 4. Order tracking without a reference
  if (has(['track', 'where is my', 'order status', 'my order', 'order ref', 'parcel'])) {
    return { text: 'I can check an order for you. Type your order reference (it looks like <strong>FIT-928410</strong>), or open your full orders list.',
      quickActions: ['Open My Orders', 'Talk to a Person'] };
  }

  // 5. Category overview
  if (has(['categories', 'category', 'browse', 'departments'])) {
    var catList = chatCatalogCategories();
    var html = 'Explore our ' + catList.length + ' departments:<br><ul style="margin:8px 0;padding-left:16px">' +
      catList.map(function(c) {
        var info = CHAT_CATEGORY_INFO[c.slug] || { emoji: '🛍️' };
        var names = getShopProducts().filter(function(p) { return p.categorySlug === c.slug; })
          .map(function(p) { return escapeHtml(p.name); }).join(', ');
        return '<li>' + info.emoji + ' <strong>' + escapeHtml(c.name) + ':</strong> ' + names + '</li>';
      }).join('') + '</ul>';
    return { text: html, quickActions: ['Check Prices', 'Delivery Info'] };
  }

  // 6. A specific category, e.g. "sneakers" or "women's dresses"
  var slugs = Object.keys(CHAT_CATEGORY_INFO);
  for (var i = 0; i < slugs.length; i++) {
    var slug = slugs[i];
    if (!CHAT_CATEGORY_INFO[slug].pattern.test(msg)) continue;
    var inCat = getShopProducts().filter(function(p) { return p.categorySlug === slug; });
    if (!inCat.length) continue;
    return { text: '<strong>' + escapeHtml(inCat[0].category) + '</strong><ul style="margin:8px 0;padding-left:16px">' +
      inCat.map(chatProductLine).join('') + '</ul>',
      quickActions: ['Browse Categories', 'Delivery Info', 'Payment Methods'] };
  }

  // 7. Prices
  if (has(['price', 'prices', 'how much', 'cost', 'deals', 'cheap'])) {
    var sorted = getShopProducts().sort(function(a, b) { return a.price - b.price; });
    var low = sorted[0], high = sorted[sorted.length - 1];
    var maxOff = chatMaxDiscount();
    return { text: 'Prices start from <strong>' + formatPrice(low.price) + '</strong> (' + escapeHtml(low.name) + ') up to <strong>' + formatPrice(high.price) + '</strong> (' + escapeHtml(high.name) + ').' +
      (maxOff ? ' Selected items are discounted by up to <strong>' + maxOff + '%</strong>.' : '') +
      ' Ask me about any category, like sneakers or dresses, to see its prices.',
      quickActions: ['Browse Categories', 'Delivery Info'] };
  }

  // 8. Delivery
  if (has(['delivery', 'shipping', 'deliver', 'how long', 'counties'])) {
    return { text: 'We deliver to all <strong>47 Kenyan Counties</strong>:<br><br>🚚 <strong>Standard Delivery:</strong> KSh 300 (2–3 days)<br>⚡ <strong>Express Delivery:</strong> KSh 600 (Next day)<br>🏪 <strong>Store Pickup:</strong> FREE (Ready in 2 hours)',
      quickActions: ['Payment Methods', 'Track My Order'] };
  }

  // 9. Payment
  if (has(['payment', 'pay', 'mpesa', 'm-pesa', 'airtel', 'card', 'cash'])) {
    return { text: '5 Secure Payment Methods:<br><br>1. <strong>Pay on Delivery</strong> (Cash)<br>2. <strong>M-Pesa</strong> (STK Push)<br>3. <strong>Airtel Money</strong><br>4. <strong>Credit Card</strong> (Visa/Mastercard)<br>5. <strong>Debit Card</strong>',
      quickActions: ['Delivery Info', 'Talk to a Person'] };
  }

  // 10. Contact details
  if (has(['contact', 'phone', 'email', 'support', 'call'])) {
    var person = chatPersonResponse();
    return { text: 'Reach out to Fitline:<br><br>📞 <strong>Phone / WhatsApp:</strong> ' + formatSupportPhone() + '<br>✉️ <strong>Email:</strong> ' + SUPPORT_EMAIL + '<br>📸 <strong>Instagram &amp; TikTok:</strong> @fitline.ke<br><br>' +
      '<a class="chat-wa-btn" href="' + supportWhatsAppLink('Hi Fitline, I need some help.') + '" target="_blank" rel="noopener"><i class="fab fa-whatsapp"></i> Chat on WhatsApp</a>',
      quickActions: ['Delivery Info', 'Browse Categories'] };
  }

  return { text: 'I can help with products, prices, delivery, payments and order tracking. For anything else I can connect you to a real person.',
    quickActions: CHAT_MAIN_ACTIONS };
}

if (chatbotSend) chatbotSend.addEventListener('click', handleChatInput);
if (chatbotInput) chatbotInput.addEventListener('keydown', function(e) { if (e.key === 'Enter') handleChatInput(); });

// ============================================================
//  NEWSLETTER
// ============================================================
document.querySelectorAll('.newsletter-form').forEach(function(form) {
  form.addEventListener('submit', function(e) {
    e.preventDefault();
    var emailInput = this.querySelector('input[type="email"]');
    if (!emailInput || !emailInput.value.trim()) return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value.trim())) {
      showToast('Please enter a valid email address'); return;
    }
    var btn = this.querySelector('button');
    emailInput.value = '';
    if (btn) { btn.innerHTML = '<i class="fas fa-check"></i> Subscribed!'; btn.disabled = true; }
    showToast('Subscribed! Welcome to the Fitline family!');
    setTimeout(function() { if (btn) { btn.innerHTML = 'Subscribe'; btn.disabled = false; } }, 4000);
  });
});

// ============================================================
//  DYNAMIC PRODUCT PAGE
// ============================================================
function loadProductDetailFromURL() {
  var detail = document.querySelector('.product-detail');
  if (!detail) return;
  var params = new URLSearchParams(window.location.search);
  var pid = params.get('id');
  if (!pid) return;
  var product = getProductById(pid);
  if (!product) return;
  document.title = product.name + ' — Fitline';
  var imgEl = detail.querySelector('.product-detail-img img');
  if (imgEl) { imgEl.src = product.imageLarge; imgEl.alt = product.name; }
  var catEl = detail.querySelector('.product-category');
  if (catEl) catEl.textContent = product.category;
  var nameEl = detail.querySelector('.product-detail-info h1');
  if (nameEl) nameEl.textContent = product.name;
  var priceEl = detail.querySelector('.product-price');
  if (priceEl) priceEl.innerHTML = formatPrice(product.price) + (product.originalPrice > product.price ? ' <span class="old-price">' + formatPrice(product.originalPrice) + '</span> <span class="discount-pill">' + product.discount + '</span>' : '');
  var descEl = detail.querySelector('.product-description');
  if (descEl) descEl.textContent = product.description;
  var sizeOpts = detail.querySelector('.size-options');
  if (sizeOpts) {
    sizeOpts.innerHTML = product.sizes.map(function(s, i) { return '<span' + (i===0?' class="active"':'') + '>' + s + '</span>'; }).join('');
    sizeOpts.querySelectorAll('span').forEach(function(sp) {
      sp.addEventListener('click', function() { sizeOpts.querySelectorAll('span').forEach(function(x) { x.classList.remove('active'); }); this.classList.add('active'); });
    });
  }
  var colorOpts = detail.querySelector('.color-options');
  if (colorOpts) {
    colorOpts.innerHTML = product.colors.map(function(c, i) { return '<span style="background-color:' + c + '"' + (i===0?' class="active"':'') + '></span>'; }).join('');
    colorOpts.querySelectorAll('span').forEach(function(cl) {
      cl.addEventListener('click', function() { colorOpts.querySelectorAll('span').forEach(function(x) { x.classList.remove('active'); }); this.classList.add('active'); });
    });
  }
  var featEl = detail.querySelector('.product-features ul');
  if (featEl) { featEl.innerHTML = product.features.map(function(f) { return '<li><i class="fas fa-check"></i> ' + f + '</li>'; }).join(''); }
  var infoEl = detail.querySelector('.product-detail-info');
  if (infoEl) { infoEl.id = product.id; infoEl.setAttribute('data-product-id', product.id); }
}

// ============================================================
//  INITIALIZATION & AUTH EVENT LISTENERS
// ============================================================
loadAuth();
loadCart();
loadWishlist();
updateCartCount();
updateWishlistCount();
updateWishlistHearts();
renderCart();

document.addEventListener('DOMContentLoaded', function() {
  // Populate registration county dropdown
  var regCountySel = document.getElementById('reg-county');
  if (regCountySel && regCountySel.options.length <= 1) {
    KENYAN_COUNTIES.forEach(function(county) {
      var opt = document.createElement('option');
      opt.value = county.toLowerCase().replace(/[\s']/g, '-');
      opt.textContent = county;
      regCountySel.appendChild(opt);
    });
  }

  // Auth Modal Tab Toggles
  document.querySelectorAll('.auth-tab-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      var tab = this.getAttribute('data-tab');
      document.querySelectorAll('.auth-tab-btn').forEach(function(b) { b.classList.toggle('active', b.getAttribute('data-tab') === tab); });
      var loginForm = document.getElementById('auth-form-login');
      var regForm = document.getElementById('auth-form-register');
      if (loginForm) loginForm.style.display = tab === 'login' ? 'block' : 'none';
      if (regForm) regForm.style.display = tab === 'register' ? 'block' : 'none';
    });
  });

  // Switch to Register link
  var toRegLink = document.getElementById('auth-to-register');
  if (toRegLink) {
    toRegLink.addEventListener('click', function(e) {
      e.preventDefault();
      var regTab = document.querySelector('.auth-tab-btn[data-tab="register"]');
      if (regTab) regTab.click();
    });
  }

  // Switch to Login link
  var toLoginLink = document.getElementById('auth-to-login');
  if (toLoginLink) {
    toLoginLink.addEventListener('click', function(e) {
      e.preventDefault();
      var loginTab = document.querySelector('.auth-tab-btn[data-tab="login"]');
      if (loginTab) loginTab.click();
    });
  }

  // Auth Close
  var aClose = document.getElementById('auth-close');
  var aOverlay = document.getElementById('auth-overlay');
  if (aClose) aClose.addEventListener('click', closeAuthModal);
  if (aOverlay) aOverlay.addEventListener('click', closeAuthModal);

  // Login Form Submission
  var loginForm = document.getElementById('auth-form-login');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var email = (document.getElementById('login-email') || {}).value || '';
      var pass = (document.getElementById('login-password') || {}).value || '';

      if (!email.trim() || !pass.trim()) { showToast('Please enter your email and password'); return; }

      var res = loginUser(email.trim(), pass.trim());
      if (res.success) {
        showToast(res.message);
        closeAuthModal();
        if (pendingCheckout) {
          pendingCheckout = false;
          openCheckout();
        }
      } else {
        showToast(res.message);
      }
    });
  }

  // Register Form Submission
  var regForm = document.getElementById('auth-form-register');
  if (regForm) {
    regForm.addEventListener('submit', function(e) {
      e.preventDefault();
      var name = (document.getElementById('reg-name') || {}).value || '';
      var email = (document.getElementById('reg-email') || {}).value || '';
      var phone = (document.getElementById('reg-phone') || {}).value || '';
      var county = (document.getElementById('reg-county') || {}).value || '';
      var pass = (document.getElementById('reg-password') || {}).value || '';
      var confirmPass = (document.getElementById('reg-confirm') || {}).value || '';

      if (!name.trim()) { showToast('Full name is required'); return; }
      if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) { showToast('Valid email address is required'); return; }
      if (!phone.trim()) { showToast('Phone number is required'); return; }
      if (!pass || pass.length < 6) { showToast('Password must be at least 6 characters'); return; }
      if (pass !== confirmPass) { showToast('Passwords do not match'); return; }

      var res = registerUser(name.trim(), email.trim(), phone.trim(), county, pass);
      if (res.success) {
        showToast(res.message);
        closeAuthModal();
        if (pendingCheckout) {
          pendingCheckout = false;
          openCheckout();
        }
      } else {
        showToast(res.message);
      }
    });
  }

  renderWishlistDrawer();
  loadSavedPersona();
  updateNotifBadge();
  initOutfitBuilder();
  loadProductDetailFromURL();
  document.querySelectorAll('[data-max-discount]').forEach(function(el) { el.textContent = MAX_DISCOUNT; });
  document.querySelectorAll('[data-product-count]').forEach(function(el) { el.textContent = PRODUCT_COUNT; });
  document.querySelectorAll('[data-support-phone]').forEach(function(el) { el.textContent = formatSupportPhone(); });
});

// Add a catalog product to the cart by its id (used by the Flash Sale buttons)
function addToCart(id) {
  var product = getProductById(id);
  if (product) addToCartItem(product);
}

// Show the matching input boxes when the shopper picks a payment method
document.addEventListener('change', function(e) {
  if (e.target.name !== 'payment-method') return;
  renderPaymentFields(e.target.value);
  var fields = document.getElementById('payment-dynamic-fields');
  if (fields) fields.scrollIntoView({ block: 'nearest' });
});
