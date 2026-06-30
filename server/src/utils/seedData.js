const mongoose = require('mongoose');
const Category = require('../models/Category');
const Product = require('../models/Product');
const Advertisement = require('../models/Advertisement');
const connectDB = require('../config/db');

const categories = [
  {
    name: 'Electronics',
    image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400',
    icon: '📱'
  },
  {
    name: 'Fashion',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=400',
    icon: '👕'
  },
  {
    name: 'Home & Garden',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400',
    icon: '🏠'
  },
  {
    name: 'Sports',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400',
    icon: '⚽'
  },
  {
    name: 'Books',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    icon: '📚'
  },
  {
    name: 'Health & Beauty',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=400',
    icon: '💄'
  },
  {
    name: 'Toys',
    image: 'https://images.unsplash.com/photo-1558877385-2b1a4e6c0c68?w=400',
    icon: '🧸'
  },
  {
    name: 'Automotive',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400',
    icon: '🚗'
  },
  {
    name: 'Groceries',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=400',
    icon: '🛒'
  },
  {
    name: 'Pet Supplies',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=400',
    icon: '🐕'
  }
];

const advertisements = [
  {
    companyName: 'Samsung Galaxy',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=800',
    link: 'https://samsung.com'
  },
  {
    companyName: 'Nike Sports',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
    link: 'https://nike.com'
  },
  {
    companyName: 'Apple iPhone',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800',
    link: 'https://apple.com'
  },
  {
    companyName: 'Adidas Collection',
    image: 'https://images.unsplash.com/photo-1556906781-9a412961c28c?w=800',
    link: 'https://adidas.com'
  },
  {
    companyName: 'Sony Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
    link: 'https://sony.com'
  },
  {
    companyName: 'H&M Fashion',
    image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800',
    link: 'https://hm.com'
  },
  {
    companyName: 'IKEA Home',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800',
    link: 'https://ikea.com'
  },
  {
    companyName: 'Dell Computers',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800',
    link: 'https://dell.com'
  },
  {
    companyName: 'L\'Oreal Beauty',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=800',
    link: 'https://loreal.com'
  },
  {
    companyName: 'LEGO Toys',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800',
    link: 'https://lego.com'
  },
  {
    companyName: 'Amazon Kindle',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800',
    link: 'https://amazon.com'
  },
  {
    companyName: 'Tesla Model 3',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=800',
    link: 'https://tesla.com'
  }
];

const sampleProducts = [
  {
    title: 'iPhone 15 Pro Max',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500',
    price: 1199,
    rating: 4.8,
    description: 'Latest iPhone with advanced camera system and A17 Pro chip',
    stockQuantity: 50
  },
  {
    title: 'Samsung Galaxy S24',
    image: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500',
    price: 999,
    rating: 4.6,
    description: 'Premium Android smartphone with AI features',
    stockQuantity: 40
  },
  {
    title: 'MacBook Pro 16"',
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?w=500',
    price: 2499,
    rating: 4.9,
    description: 'Powerful laptop for professionals with M3 Pro chip',
    stockQuantity: 25
  },
  {
    title: 'Nike Air Max 90',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500',
    price: 120,
    rating: 4.5,
    description: 'Classic running shoes with modern comfort',
    stockQuantity: 100
  },
  {
    title: 'Sony WH-1000XM5',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500',
    price: 299,
    rating: 4.7,
    description: 'Premium noise-canceling wireless headphones',
    stockQuantity: 75
  },
  {
    title: 'H&M Cotton T-Shirt',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500',
    price: 15,
    rating: 4.2,
    description: 'Comfortable cotton t-shirt in various colors',
    stockQuantity: 200
  },
  {
    title: 'IKEA Office Chair',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500',
    price: 149,
    rating: 4.4,
    description: 'Ergonomic office chair with lumbar support',
    stockQuantity: 60
  },
  {
    title: 'Kindle Paperwhite',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500',
    price: 139,
    rating: 4.6,
    description: 'Waterproof e-reader with adjustable warm light',
    stockQuantity: 80
  },
  {
    title: 'LEGO Architecture Set',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500',
    price: 79,
    rating: 4.8,
    description: 'Build famous landmarks with LEGO Architecture series',
    stockQuantity: 45
  },
  {
    title: 'L\'Oreal Skincare Kit',
    image: 'https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?w=500',
    price: 89,
    rating: 4.3,
    description: 'Complete skincare routine with anti-aging products',
    stockQuantity: 90
  },
  {
    title: 'Tesla Phone Charger',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=500',
    price: 45,
    rating: 4.1,
    description: 'Wireless charging pad compatible with all phones',
    stockQuantity: 120
  },
  {
    title: 'Yoga Mat Premium',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=500',
    price: 35,
    rating: 4.5,
    description: 'Non-slip yoga mat for home workouts',
    stockQuantity: 85
  },
  {
    title: 'Organic Coffee Beans',
    image: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=500',
    price: 25,
    rating: 4.7,
    description: 'Premium organic coffee beans from Colombia',
    stockQuantity: 150
  },
  {
    title: 'Dog Food Premium',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=500',
    price: 55,
    rating: 4.6,
    description: 'High-quality nutrition for adult dogs',
    stockQuantity: 70
  },
  {
    title: 'Car Dashboard Camera',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=500',
    price: 89,
    rating: 4.4,
    description: '4K dashboard camera with night vision',
    stockQuantity: 55
  }
];

const seedDatabase = async () => {
  try {
    await connectDB();
    
    console.log('🌱 Starting database seeding...');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Advertisement.deleteMany({});
    console.log('🧹 Cleared existing data');

    // Seed categories
    const createdCategories = await Category.insertMany(categories);
    console.log(`✅ Created ${createdCategories.length} categories`);

    // Seed advertisements
    const createdAds = await Advertisement.insertMany(advertisements);
    console.log(`✅ Created ${createdAds.length} advertisements`);

    // Seed products with random categories
    const productsWithCategories = sampleProducts.map(product => ({
      ...product,
      category: createdCategories[Math.floor(Math.random() * createdCategories.length)]._id
    }));

    const createdProducts = await Product.insertMany(productsWithCategories);
    console.log(`✅ Created ${createdProducts.length} products`);

    console.log('🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
};

if (require.main === module) {
  seedDatabase();
}

module.exports = { seedDatabase };