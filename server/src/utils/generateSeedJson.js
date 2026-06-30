const fs = require('fs');
const path = require('path');

const outDir = path.join(__dirname, '../data');

const TOTAL_PRODUCTS = 200; // 100 original + 100 more
const MIN_PER_CATEGORY = 5; // keep every category represented
const RANDOM_SEED = 20251225; // deterministic randomness for repeatable seeding

function mulberry32(seed) {
  let t = seed >>> 0;
  return function rand() {
    t += 0x6d2b79f5;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x ^= x + Math.imul(x ^ (x >>> 7), 61 | x);
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

function ensureDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

function placeholder(text, w = 400, h = 400) {
  return `https://via.placeholder.com/${w}x${h}/6B7280/FFFFFF?text=${encodeURIComponent(text)}`;
}

// Curated Unsplash images already used elsewhere in the repo (stable photo IDs)
const unsplash = {
  electronics: [
    'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=900&h=600&fit=crop',
  ],
  fashion: [
    'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1542272604-787c3835535d?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=900&h=600&fit=crop',
  ],
  home: [
    'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1574540412203-0e38596d3f99?w=900&h=600&fit=crop',
  ],
  beauty: [
    'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=900&h=600&fit=crop',
  ],
  sports: [
    'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1551698618-1dfe5d97d256?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&h=600&fit=crop',
  ],
  books: [
    'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=900&h=600&fit=crop',
  ],
  auto: [
    'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1549399735-cfc2006e7d75?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=900&h=600&fit=crop',
  ],
  kids: [
    'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=900&h=600&fit=crop',
    'https://images.unsplash.com/photo-1558877385-2b1a4e6c0c68?w=900&h=600&fit=crop',
  ],
  groceries: [
    'https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&h=600&fit=crop',
  ],
  travel: [
    'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=900&h=600&fit=crop',
  ],
};

const categories = [
  { name: 'Electronics', image: unsplash.electronics[0], icon: '📱', placeholder: placeholder('Electronics', 300, 200) },
  { name: 'Fashion', image: unsplash.fashion[0], icon: '👕', placeholder: placeholder('Fashion', 300, 200) },
  { name: 'Home & Garden', image: unsplash.home[0], icon: '🏠', placeholder: placeholder('Home & Garden', 300, 200) },
  { name: 'Health & Beauty', image: unsplash.beauty[0], icon: '💄', placeholder: placeholder('Health & Beauty', 300, 200) },
  { name: 'Sports & Outdoor', image: unsplash.sports[0], icon: '⚽', placeholder: placeholder('Sports & Outdoor', 300, 200) },
  { name: 'Books & Media', image: unsplash.books[0], icon: '📚', placeholder: placeholder('Books & Media', 300, 200) },
  { name: 'Automotive', image: unsplash.auto[0], icon: '🚗', placeholder: placeholder('Automotive', 300, 200) },
  { name: 'Baby & Kids', image: unsplash.kids[0], icon: '🍼', placeholder: placeholder('Baby & Kids', 300, 200) },
  { name: 'Groceries', image: unsplash.groceries[0], icon: '🛒', placeholder: placeholder('Groceries', 300, 200) },
  { name: 'Travel & Luggage', image: unsplash.travel[0], icon: '🧳', placeholder: placeholder('Travel & Luggage', 300, 200) },
];

const catalog = {
  Electronics: {
    images: unsplash.electronics,
    titles: [
      'Wireless Earbuds Pro',
      'Smartwatch Series',
      'Gaming Laptop 15',
      '4K Smart TV 55"',
      'Bluetooth Speaker',
      'Noise Cancelling Headphones',
      'Android Phone Max',
      'Laptop Ultrabook',
      'Mechanical Keyboard',
      '1080p Webcam',
    ],
    basePrice: 4999,
  },
  Fashion: {
    images: unsplash.fashion,
    titles: [
      'Cotton T-Shirt',
      'Slim Fit Jeans',
      'Running Shoes',
      'Casual Hoodie',
      'Leather Belt',
      'Summer Dress',
      'Men\'s Jacket',
      'Women\'s Handbag',
      'Sports Cap',
      'Sneakers Classic',
    ],
    basePrice: 999,
  },
  'Home & Garden': {
    images: unsplash.home,
    titles: [
      'Non-stick Cookware Set',
      'Air Fryer XL',
      'Bedsheet Set',
      'Decorative Lamp',
      'Vacuum Cleaner',
      'Coffee Maker',
      'Office Chair',
      'Wooden Shelf',
      'Kitchen Knife Set',
      'Storage Organizer',
    ],
    basePrice: 1499,
  },
  'Health & Beauty': {
    images: unsplash.beauty,
    titles: [
      'Vitamin C Serum',
      'Gentle Face Cleanser',
      'Hair Dryer',
      'Perfume (EDP) 100ml',
      'Sunscreen SPF 50',
      'Moisturizer Cream',
      'Shampoo Herbal',
      'Makeup Brush Set',
      'Lipstick Matte',
      'Body Lotion',
    ],
    basePrice: 499,
  },
  'Sports & Outdoor': {
    images: unsplash.sports,
    titles: [
      'Yoga Mat Premium',
      'Football Size 5',
      'Tennis Racket',
      'Dumbbell Set',
      'Fitness Tracker Band',
      'Camping Backpack',
      'Water Bottle Steel',
      'Sports Gloves',
      'Badminton Racket',
      'Running Socks',
    ],
    basePrice: 799,
  },
  'Books & Media': {
    images: unsplash.books,
    titles: [
      'The Psychology of Money',
      'Atomic Habits',
      'Rich Dad Poor Dad',
      'Deep Work',
      'Think and Grow Rich',
      'The Alchemist',
      'Sapiens',
      'The Lean Startup',
      'E-book Reader Cover',
      'Notebook Journal',
    ],
    basePrice: 399,
  },
  Automotive: {
    images: unsplash.auto,
    titles: [
      'Car Phone Holder',
      'Dashboard Camera 4K',
      'Car Charger Fast',
      'Tire Inflator Pump',
      'Car Vacuum Mini',
      'Seat Cover Set',
      'Air Freshener Pack',
      'Jump Starter',
      'Steering Cover',
      'Car Cleaning Kit',
    ],
    basePrice: 899,
  },
  'Baby & Kids': {
    images: unsplash.kids,
    titles: [
      'Baby Monitor Camera',
      'Kids Building Blocks',
      'Baby Feeding Bottle',
      'Kids School Bag',
      'Stuffed Teddy Bear',
      'Kids Toy Car',
      'Baby Diapers Pack',
      'Kids Story Book',
      'Baby Shampoo',
      'Kids Puzzle Set',
    ],
    basePrice: 499,
  },
  Groceries: {
    images: unsplash.groceries,
    titles: [
      'Organic Coffee Beans',
      'Basmati Rice 5kg',
      'Olive Oil 1L',
      'Mixed Nuts 500g',
      'Green Tea Pack',
      'Honey Pure 500g',
      'Pasta 1kg',
      'Breakfast Cereal',
      'Spice Mix Box',
      'Chocolate Cookies',
    ],
    basePrice: 199,
  },
  'Travel & Luggage': {
    images: unsplash.travel,
    titles: [
      'Travel Backpack 40L',
      'Cabin Suitcase',
      'Neck Pillow',
      'Travel Organizer',
      'Luggage Tag Set',
      'Portable Toiletry Bag',
      'Universal Adapter',
      'Travel Water Bottle',
      'Packing Cubes',
      'Daypack Lightweight',
    ],
    basePrice: 999,
  },
};

function makeProduct({ categoryName, index, title, imageUrl, basePrice }) {
  const price = Math.round(basePrice * (1 + ((index % 7) * 0.22))) + (index % 5) * 99;
  const rating = Math.round((3.8 + (index % 12) * 0.1) * 10) / 10;
  const inStock = index % 9 !== 0;
  const stockQuantity = inStock ? 5 + (index % 40) : 0;

  return {
    title,
    image: imageUrl,
    placeholder: placeholder(title, 400, 400),
    price,
    category: categoryName,
    rating: Math.min(5, rating),
    description: `${title} - High quality product in ${categoryName}. Perfect for everyday use with great value and reliable performance.`,
    inStock,
    stockQuantity,
  };
}

function generateProducts() {
  const rng = mulberry32(RANDOM_SEED);
  const categoryNames = Object.keys(catalog);

  if (TOTAL_PRODUCTS < categoryNames.length * MIN_PER_CATEGORY) {
    throw new Error('TOTAL_PRODUCTS is too small for MIN_PER_CATEGORY');
  }

  // Start with a minimum count per category, then distribute the remainder randomly.
  const counts = new Map(categoryNames.map((n) => [n, MIN_PER_CATEGORY]));
  let remaining = TOTAL_PRODUCTS - categoryNames.length * MIN_PER_CATEGORY;

  while (remaining > 0) {
    const pick = categoryNames[Math.floor(rng() * categoryNames.length)];
    counts.set(pick, (counts.get(pick) || 0) + 1);
    remaining -= 1;
  }

  const products = [];
  let globalIndex = 1;

  for (const categoryName of categoryNames) {
    const { images, titles, basePrice } = catalog[categoryName];
    const n = counts.get(categoryName) || 0;

    for (let i = 0; i < n; i += 1) {
      const baseTitle = titles[i % titles.length];
      const title = `${baseTitle} (${categoryName}) #${i + 1}`;
      const imageUrl = images[i % images.length];
      products.push(makeProduct({ categoryName, index: globalIndex, title, imageUrl, basePrice }));
      globalIndex += 1;
    }
  }

  return products;
}

function main() {
  ensureDir(outDir);

  const products = generateProducts();
  if (products.length !== TOTAL_PRODUCTS) {
    throw new Error(`Expected ${TOTAL_PRODUCTS} products, got ${products.length}`);
  }

  fs.writeFileSync(path.join(outDir, 'categories.json'), JSON.stringify(categories, null, 2), 'utf-8');
  fs.writeFileSync(path.join(outDir, 'products.json'), JSON.stringify(products, null, 2), 'utf-8');

  console.log('✅ Generated seed JSON files:');
  console.log(`- ${path.join(outDir, 'categories.json')}`);
  console.log(`- ${path.join(outDir, 'products.json')}`);
  console.log(`Products: ${products.length}, Categories: ${categories.length}`);
}

main();
