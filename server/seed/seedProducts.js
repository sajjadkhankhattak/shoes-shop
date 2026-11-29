const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const dns = require('dns');

// Configure reliable DNS servers to resolve MongoDB Atlas SRV records
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Fall back to system DNS
}

// Load env from server/.env
dotenv.config({ path: path.join(__dirname, '../.env') });

const Product = require('../models/Product');
const defaultProducts = require('../data/defaultProducts');

const seedDB = async () => {
  try {
    console.log('🔌 Connecting to MongoDB Atlas...');
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 5000,
    });
    console.log('✅ Connected to MongoDB Atlas.');

    // Clear existing products
    console.log('🗑️  Clearing existing products...');
    await Product.deleteMany({});

    // Remove _id from defaultProducts so MongoDB assigns fresh ObjectIds
    const cleanProducts = defaultProducts.map(({ _id, ...rest }) => rest);

    // Insert new products
    console.log(`📦 Seeding ${cleanProducts.length} shoes...`);
    const created = await Product.insertMany(cleanProducts);

    console.log('');
    console.log(`🎉 Successfully seeded ${created.length} products into the database!`);
    console.log('');
    console.log('Categories seeded:');
    const categories = [...new Set(created.map((p) => p.category))];
    categories.forEach((cat) => {
      const count = created.filter((p) => p.category === cat).length;
      console.log(`   • ${cat.toUpperCase()}: ${count} products`);
    });
    console.log('');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error.message);
    process.exit(1);
  }
};

seedDB();
