const mongoose = require('mongoose');
const Product = require('../models/Product');
const Category = require('../models/Category');

// Sample data with products starting with different letters
const sampleProducts = [
  // Products starting with 'A'
  { title: 'Apple iPhone 15 Pro Max', price: 85000, description: 'Latest iPhone with advanced features', category: 'Electronics' },
  { title: 'Air Conditioner 1.5 Ton Split', price: 45000, description: 'Energy efficient cooling solution', category: 'Home Appliances' },
  { title: 'Adidas Running Shoes', price: 12000, description: 'Comfortable running shoes for daily exercise', category: 'Sports' },
  { title: 'Automatic Watch Steel', price: 8500, description: 'Luxury automatic watch with steel band', category: 'Fashion' },
  { title: 'Android Tablet 10 inch', price: 25000, description: 'High performance Android tablet', category: 'Electronics' },
  
  // Products starting with 'B'
  { title: 'Bluetooth Headphones Wireless', price: 3500, description: 'Premium sound quality wireless headphones', category: 'Electronics' },
  { title: 'Book Collection Set', price: 1200, description: 'Collection of bestselling novels', category: 'Books' },
  { title: 'Backpack Laptop Bag', price: 2800, description: 'Durable laptop backpack for professionals', category: 'Bags' },
  { title: 'Basketball Sports Ball', price: 1500, description: 'Official size basketball for outdoor games', category: 'Sports' },
  { title: 'Bluetooth Speaker Portable', price: 4200, description: 'Compact speaker with powerful sound', category: 'Electronics' },
  
  // Products starting with 'C'
  { title: 'Camera DSLR Professional', price: 55000, description: 'Professional photography camera with lens kit', category: 'Electronics' },
  { title: 'Coffee Maker Automatic', price: 8900, description: 'Programmable coffee maker with timer', category: 'Kitchen' },
  { title: 'Casual T-Shirt Cotton', price: 890, description: 'Comfortable cotton t-shirt in various colors', category: 'Fashion' },
  { title: 'Computer Mouse Wireless', price: 1200, description: 'Ergonomic wireless mouse for PC and laptop', category: 'Electronics' },
  { title: 'Cricket Bat English Willow', price: 3500, description: 'Professional cricket bat for serious players', category: 'Sports' },
  
  // Products starting with 'D'
  { title: 'Dell Laptop Intel i7', price: 75000, description: 'High performance laptop for gaming and work', category: 'Electronics' },
  { title: 'Dining Table 6 Seater', price: 35000, description: 'Wooden dining table with comfortable chairs', category: 'Furniture' },
  { title: 'Digital Watch Smart', price: 12500, description: 'Smart watch with fitness tracking features', category: 'Electronics' },
  { title: 'Dress Casual Women', price: 2400, description: 'Stylish casual dress for everyday wear', category: 'Fashion' },
  { title: 'Drum Kit Electronic', price: 48000, description: 'Electronic drum set for music enthusiasts', category: 'Music' },
  
  // Products starting with 'E'
  { title: 'Electric Kettle Steel', price: 2200, description: 'Fast boiling electric kettle for tea and coffee', category: 'Kitchen' },
  { title: 'Earbuds Noise Cancelling', price: 6500, description: 'Premium earbuds with active noise cancellation', category: 'Electronics' },
  { title: 'Exercise Bike Stationary', price: 28000, description: 'Home fitness bike for cardio workouts', category: 'Fitness' },
  { title: 'Electric Iron Steam', price: 3200, description: 'Steam iron with ceramic soleplate', category: 'Home Appliances' },
  { title: 'External Hard Drive 1TB', price: 5500, description: 'Portable storage device for data backup', category: 'Electronics' },
  
  // Products starting with 'F'
  { title: 'Football Soccer Ball', price: 1800, description: 'Official size soccer ball for matches', category: 'Sports' },
  { title: 'Formal Shirt Men', price: 1650, description: 'Professional formal shirt for office wear', category: 'Fashion' },
  { title: 'Face Cream Anti-Aging', price: 2800, description: 'Premium anti-aging cream for skincare', category: 'Beauty' },
  { title: 'Fitness Tracker Band', price: 4500, description: 'Activity tracker with heart rate monitoring', category: 'Electronics' },
  { title: 'Food Processor Multi-Function', price: 15000, description: 'Versatile food processor for kitchen tasks', category: 'Kitchen' },
  
  // Products starting with 'G'
  { title: 'Gaming Chair RGB', price: 18500, description: 'Ergonomic gaming chair with LED lighting', category: 'Furniture' },
  { title: 'Guitar Acoustic Steel', price: 12000, description: 'Acoustic guitar with steel strings', category: 'Music' },
  { title: 'Glasses Sunglasses UV', price: 2200, description: 'Stylish sunglasses with UV protection', category: 'Fashion' },
  { title: 'Gym Weight Set', price: 25000, description: 'Complete weight training set for home gym', category: 'Fitness' },
  { title: 'Graphics Card Gaming', price: 45000, description: 'High-end graphics card for gaming PCs', category: 'Electronics' },
  
  // Products starting with 'H'
  { title: 'Headphones Studio Monitor', price: 8500, description: 'Professional studio headphones for audio editing', category: 'Electronics' },
  { title: 'Hair Dryer Professional', price: 3800, description: 'Salon-grade hair dryer with multiple settings', category: 'Beauty' },
  { title: 'Home Theater System', price: 32000, description: '5.1 surround sound system for entertainment', category: 'Electronics' },
  { title: 'Handbag Leather Women', price: 4200, description: 'Genuine leather handbag for professional women', category: 'Fashion' },
  { title: 'Health Supplement Protein', price: 3500, description: 'Whey protein powder for muscle building', category: 'Health' },
  
  // Products starting with 'I'
  { title: 'iPad Pro 12.9 inch', price: 95000, description: 'Apple iPad Pro with M2 chip and Retina display', category: 'Electronics' },
  { title: 'Iron Box Electric', price: 2800, description: 'Steam iron with temperature control', category: 'Home Appliances' },
  { title: 'Ice Cream Maker Electric', price: 8500, description: 'Automatic ice cream maker for homemade treats', category: 'Kitchen' },
  { title: 'Indoor Plant Decorative', price: 850, description: 'Beautiful indoor plant for home decoration', category: 'Garden' },
  { title: 'Instant Camera Polaroid', price: 12500, description: 'Instant print camera with film pack', category: 'Electronics' },
  
  // Products starting with 'J'
  { title: 'Jeans Denim Men', price: 2200, description: 'Classic blue denim jeans for casual wear', category: 'Fashion' },
  { title: 'Jewelry Set Gold Plated', price: 6500, description: 'Elegant jewelry set for special occasions', category: 'Jewelry' },
  { title: 'Juicer Electric Citrus', price: 3200, description: 'Electric juicer for fresh fruit juices', category: 'Kitchen' },
  { title: 'Jacket Winter Warm', price: 4800, description: 'Insulated winter jacket for cold weather', category: 'Fashion' },
  { title: 'Jump Rope Fitness', price: 650, description: 'Adjustable jump rope for cardio exercise', category: 'Fitness' },
  
  // Products starting with 'K'
  { title: 'Keyboard Mechanical Gaming', price: 5500, description: 'RGB mechanical keyboard for gaming', category: 'Electronics' },
  { title: 'Kitchen Knife Set Steel', price: 3800, description: 'Professional kitchen knife set with block', category: 'Kitchen' },
  { title: 'Kurta Men Traditional', price: 2800, description: 'Traditional Pakistani kurta for men', category: 'Fashion' },
  { title: 'Kettle Electric Stainless', price: 2400, description: 'Fast boiling stainless steel kettle', category: 'Kitchen' },
  { title: 'Kids Toy Educational', price: 1500, description: 'Educational toy for children development', category: 'Toys' },
  
  // Products starting with 'L'
  { title: 'Laptop Bag Waterproof', price: 2800, description: 'Waterproof laptop bag with multiple compartments', category: 'Bags' },
  { title: 'LED TV 55 inch Smart', price: 68000, description: 'Smart LED TV with 4K resolution', category: 'Electronics' },
  { title: 'Lipstick Set Matte', price: 1800, description: 'Long-lasting matte lipstick set', category: 'Beauty' },
  { title: 'Lunch Box Steel', price: 1200, description: 'Stainless steel lunch box with compartments', category: 'Kitchen' },
  { title: 'Lamp Table LED', price: 3500, description: 'Adjustable LED table lamp for reading', category: 'Home' },
  
  // Products starting with 'M'
  { title: 'Mobile Phone Samsung', price: 35000, description: 'Samsung Galaxy smartphone with advanced camera', category: 'Electronics' },
  { title: 'Microwave Oven Digital', price: 18500, description: 'Digital microwave oven with grill function', category: 'Kitchen' },
  { title: 'Makeup Kit Complete', price: 4500, description: 'Complete makeup kit with brushes and colors', category: 'Beauty' },
  { title: 'Monitor Gaming 27 inch', price: 28000, description: 'High refresh rate gaming monitor', category: 'Electronics' },
  { title: 'Mattress Memory Foam', price: 25000, description: 'Comfortable memory foam mattress for better sleep', category: 'Furniture' },
  
  // Products starting with 'N'
  { title: 'Notebook Leather Bound', price: 850, description: 'Premium leather bound notebook for professionals', category: 'Office' },
  { title: 'Nike Sports Shoes', price: 8500, description: 'Nike running shoes with air cushion technology', category: 'Sports' },
  { title: 'Necklace Pearl Elegant', price: 5200, description: 'Elegant pearl necklace for formal occasions', category: 'Jewelry' },
  { title: 'Night Lamp Touch Control', price: 1800, description: 'Touch control bedside lamp with dimmer', category: 'Home' },
  { title: 'Nail Polish Set Colors', price: 1200, description: 'Set of colorful nail polishes', category: 'Beauty' },
  
  // Products starting with 'O'
  { title: 'Office Chair Ergonomic', price: 15000, description: 'Comfortable ergonomic office chair', category: 'Furniture' },
  { title: 'Oven Microwave Convection', price: 22000, description: 'Convection microwave oven for baking', category: 'Kitchen' },
  { title: 'Optical Mouse Wireless', price: 1500, description: 'Precision wireless optical mouse', category: 'Electronics' },
  { title: 'Oil Massage Essential', price: 1800, description: 'Relaxing essential oil for massage therapy', category: 'Health' },
  { title: 'Outdoor Camping Tent', price: 8500, description: 'Waterproof camping tent for outdoor adventures', category: 'Sports' },
  
  // Products starting with 'P'
  { title: 'Phone Case iPhone Clear', price: 850, description: 'Transparent protective case for iPhone', category: 'Electronics' },
  { title: 'Printer Wireless Inkjet', price: 12000, description: 'Wireless inkjet printer with scanner', category: 'Electronics' },
  { title: 'Perfume Men Luxury', price: 3500, description: 'Premium luxury perfume for men', category: 'Beauty' },
  { title: 'Power Bank 20000mAh', price: 3200, description: 'High capacity power bank for smartphones', category: 'Electronics' },
  { title: 'Pillow Memory Foam', price: 2800, description: 'Comfortable memory foam pillow for neck support', category: 'Home' },
  
  // Products starting with 'Q'
  { title: 'Quartz Watch Elegant', price: 4500, description: 'Elegant quartz watch with leather strap', category: 'Fashion' },
  { title: 'Queen Size Bedsheet', price: 3200, description: 'Soft cotton bedsheet set for queen size bed', category: 'Home' },
  { title: 'Quick Charger USB-C', price: 1800, description: 'Fast charging USB-C adapter for smartphones', category: 'Electronics' },
  { title: 'Quiet Fan Ceiling', price: 8500, description: 'Silent ceiling fan with remote control', category: 'Home Appliances' },
  { title: 'Quality Pen Set', price: 1200, description: 'Premium quality pen set for writing', category: 'Office' },
  
  // Products starting with 'R'
  { title: 'Router WiFi Dual Band', price: 4500, description: 'High-speed dual band WiFi router', category: 'Electronics' },
  { title: 'Rice Cooker Electric', price: 6500, description: 'Automatic electric rice cooker with steamer', category: 'Kitchen' },
  { title: 'Running Shoes Lightweight', price: 6800, description: 'Lightweight running shoes for marathon training', category: 'Sports' },
  { title: 'Ring Gold Plated', price: 3800, description: 'Beautiful gold plated ring with stone', category: 'Jewelry' },
  { title: 'Reading Glasses Adjustable', price: 1500, description: 'Adjustable reading glasses for seniors', category: 'Health' },
  
  // Products starting with 'S'
  { title: 'Smartphone Android Latest', price: 28000, description: 'Latest Android smartphone with 5G connectivity', category: 'Electronics' },
  { title: 'Sofa Set 3 Piece', price: 45000, description: '3 piece sofa set for living room', category: 'Furniture' },
  { title: 'Skincare Set Complete', price: 5500, description: 'Complete skincare routine set for all skin types', category: 'Beauty' },
  { title: 'Steamer Food Electric', price: 4200, description: 'Healthy electric food steamer for vegetables', category: 'Kitchen' },
  { title: 'Shoes Formal Men', price: 3800, description: 'Formal leather shoes for business meetings', category: 'Fashion' },
  
  // Products starting with 'T'
  { title: 'Television 43 inch LED', price: 42000, description: 'Smart LED television with streaming apps', category: 'Electronics' },
  { title: 'Table Computer Desk', price: 12000, description: 'Spacious computer desk for home office', category: 'Furniture' },
  { title: 'Trimmer Hair Electric', price: 2800, description: 'Cordless hair trimmer with multiple attachments', category: 'Beauty' },
  { title: 'Tablet Drawing Digital', price: 18500, description: 'Digital drawing tablet for graphic designers', category: 'Electronics' },
  { title: 'Tea Set Ceramic', price: 2200, description: 'Beautiful ceramic tea set for 6 people', category: 'Kitchen' },
  
  // Products starting with 'U'
  { title: 'USB Drive 64GB', price: 1500, description: 'High-speed USB flash drive for data storage', category: 'Electronics' },
  { title: 'Umbrella Automatic Open', price: 1200, description: 'Automatic open umbrella with wind resistance', category: 'Fashion' },
  { title: 'Unisex Backpack Travel', price: 3500, description: 'Durable travel backpack for men and women', category: 'Bags' },
  { title: 'Underwear Cotton Set', price: 1800, description: 'Comfortable cotton underwear set', category: 'Fashion' },
  { title: 'UV Sanitizer Phone', price: 2800, description: 'UV-C sanitizer box for phones and accessories', category: 'Electronics' },
  
  // Products starting with 'V'
  { title: 'Vacuum Cleaner Cordless', price: 15000, description: 'Powerful cordless vacuum cleaner for home', category: 'Home Appliances' },
  { title: 'Vitamins Multivitamin Pack', price: 2200, description: 'Complete multivitamin pack for daily health', category: 'Health' },
  { title: 'Vase Decorative Glass', price: 1800, description: 'Beautiful decorative glass vase for flowers', category: 'Home' },
  { title: 'Video Camera 4K', price: 35000, description: 'Professional 4K video camera for content creation', category: 'Electronics' },
  { title: 'Vest Winter Warm', price: 2800, description: 'Warm winter vest for outdoor activities', category: 'Fashion' },
  
  // Products starting with 'W'
  { title: 'Washing Machine Automatic', price: 55000, description: 'Fully automatic washing machine with dryer', category: 'Home Appliances' },
  { title: 'Watch Smart Fitness', price: 12500, description: 'Smart fitness watch with health monitoring', category: 'Electronics' },
  { title: 'Wallet Leather Men', price: 2200, description: 'Genuine leather wallet with card slots', category: 'Fashion' },
  { title: 'Water Bottle Steel', price: 850, description: 'Stainless steel water bottle for sports', category: 'Sports' },
  { title: 'Wireless Earbuds Pro', price: 8500, description: 'Pro wireless earbuds with noise cancellation', category: 'Electronics' },
  
  // Products starting with 'X'
  { title: 'Xbox Controller Wireless', price: 8500, description: 'Wireless gaming controller for Xbox console', category: 'Gaming' },
  { title: 'X-Large T-Shirt Cotton', price: 1200, description: 'Extra large cotton t-shirt for comfort', category: 'Fashion' },
  
  // Products starting with 'Y'
  { title: 'Yoga Mat Exercise', price: 1500, description: 'Non-slip yoga mat for exercise and meditation', category: 'Fitness' },
  { title: 'Yarn Knitting Wool', price: 650, description: 'Soft wool yarn for knitting projects', category: 'Crafts' },
  
  // Products starting with 'Z'
  { title: 'Zoom Lens Camera', price: 25000, description: 'Professional zoom lens for DSLR cameras', category: 'Electronics' },
  { title: 'Zipper Jacket Casual', price: 2800, description: 'Casual zipper jacket for everyday wear', category: 'Fashion' }
];

async function addSampleProducts() {
  try {
    console.log('🔗 Connecting to MongoDB...');
    await mongoose.connect('mongodb+srv://ghufranmahmood17_db_user:2sRZpy6fqa0s70BX@cluster0.mrrsxog.mongodb.net/daraz_db?appName=Cluster0');
    console.log('✅ Connected to MongoDB');

    // Create categories first
    const categories = [
      'Electronics', 'Fashion', 'Sports', 'Kitchen', 'Home Appliances', 
      'Books', 'Bags', 'Furniture', 'Music', 'Fitness', 'Beauty', 'Health',
      'Garden', 'Jewelry', 'Toys', 'Home', 'Office', 'Gaming', 'Crafts'
    ];

    console.log('📂 Creating categories...');
    for (const categoryName of categories) {
      const existingCategory = await Category.findOne({ name: categoryName });
      if (!existingCategory) {
        await Category.create({
          name: categoryName,
          description: `${categoryName} category`,
          image: `https://source.unsplash.com/300x200/?${encodeURIComponent(categoryName)}`
        });
        console.log(`✅ Created category: ${categoryName}`);
      }
    }

    console.log('🛍️ Adding sample products...');
    let addedCount = 0;

    for (const productData of sampleProducts) {
      // Check if product already exists
      const existingProduct = await Product.findOne({ title: productData.title });
      if (!existingProduct) {
        // Find category
        const category = await Category.findOne({ name: productData.category });
        if (category) {
          await Product.create({
            title: productData.title,
            image: `https://source.unsplash.com/400x400/?${encodeURIComponent(productData.title.split(' ')[0])}`,
            price: productData.price,
            description: productData.description,
            category: category._id,
            rating: Math.floor(Math.random() * 5) + 1, // Random rating 1-5
            stockQuantity: Math.floor(Math.random() * 100) + 10, // Random stock 10-110
            inStock: true
          });
          addedCount++;
          console.log(`✅ Added: ${productData.title}`);
        }
      }
    }

    console.log(`🎉 Successfully added ${addedCount} products!`);
    console.log('📊 Database now ready for testing search functionality');
    
  } catch (error) {
    console.error('❌ Error adding sample products:', error);
  } finally {
    await mongoose.connection.close();
    console.log('🔐 Database connection closed');
  }
}

// Run the script
addSampleProducts();