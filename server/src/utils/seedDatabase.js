const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const fs = require('fs');

// Load environment variables
dotenv.config({ path: path.join(__dirname, '../../.env') });

// Import models
const Category = require('../models/Category');
const Product = require('../models/Product');
const Advertisement = require('../models/Advertisement');

// Connect to MongoDB
const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/daraz_db';
    await mongoose.connect(mongoURI);
    console.log('MongoDB connected successfully');
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
};

function loadJsonArray(fileName) {
  const filePath = path.join(__dirname, '../data', fileName);
  const raw = fs.readFileSync(filePath, 'utf-8');
  const data = JSON.parse(raw);
  if (!Array.isArray(data)) {
    throw new Error(`Seed file ${fileName} must be a JSON array`);
  }
  return data;
}

// Seed data (JSON)
const categories = loadJsonArray('categories.json');
const products = loadJsonArray('products.json');

if (categories.length !== 10) {
  throw new Error(`Expected 10 categories, got ${categories.length}`);
}
if (products.length !== 200) {
  throw new Error(`Expected 200 products, got ${products.length}`);
}

const advertisements = [
  {
    companyName: 'Samsung',
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&h=400&fit=crop',
    placeholder: 'https://via.placeholder.com/800x400/3B82F6/FFFFFF?text=Samsung+Ad',
    link: '/products/samsung-galaxy-s23-ultra'
  },
  {
    companyName: 'Nike',
    image: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&h=400&fit=crop',
    placeholder: 'https://via.placeholder.com/800x400/DC2626/FFFFFF?text=Nike+Ad',
    link: '/categories/fashion'
  },
  {
    companyName: 'Apple',
    image: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=800&h=400&fit=crop',
    placeholder: 'https://via.placeholder.com/800x400/1F2937/FFFFFF?text=Apple+Ad',
    link: '/products/iphone-15-pro-max'
  },
  {
    companyName: 'Adidas',
    image: 'https://brand.assets.adidas.com/image/upload/f_auto,q_auto,fl_lossy/if_w_gt_1920,w_1920/enUS/Images/dlp-seasonal-launch-fifa-22-mh-d_tcm221-749406.jpg',
    link: '/categories/fashion'
  }
];

// Seed function
const seedDatabase = async () => {
  try {
    console.log('Starting database seeding...');

    // Clear existing data
    await Category.deleteMany({});
    await Product.deleteMany({});
    await Advertisement.deleteMany({});
    console.log('Existing data cleared');

    // Insert categories first
    const createdCategories = await Category.insertMany(categories);
    console.log(`${createdCategories.length} categories inserted`);

    // Create a mapping of category names to ObjectIds
    const categoryMap = {};
    createdCategories.forEach(cat => {
      categoryMap[cat.name] = cat._id;
    });

    // Update products with correct category ObjectIds
    const productsWithIds = products.map(product => ({
      ...product,
      category: categoryMap[product.category]
    }));

    // Insert products with correct category references
    const createdProducts = await Product.insertMany(productsWithIds);
    console.log(`${createdProducts.length} products inserted`);

    // Insert advertisements
    const createdAds = await Advertisement.insertMany(advertisements);
    console.log(`${createdAds.length} advertisements inserted`);

    console.log('Database seeding completed successfully!');
    console.log('\nSummary:');
    console.log(`- Categories: ${createdCategories.length}`);
    console.log(`- Products: ${createdProducts.length}`);
    console.log(`- Advertisements: ${createdAds.length}`);

  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  } finally {
    await mongoose.connection.close();
    console.log('\nDatabase connection closed');
    process.exit(0);
  }
};

// Run seeding
const runSeed = async () => {
  await connectDB();
  await seedDatabase();
};

runSeed();