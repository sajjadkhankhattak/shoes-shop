const mongoose = require('mongoose');
const dns = require('dns');

// Configure reliable DNS servers to resolve MongoDB Atlas SRV records
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Fall back to system DNS
}

const connectDB = async () => {
  const primaryUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shoestore';
  const fallbackUri = 'mongodb://127.0.0.1:27017/shoestore';

  try {
    const conn = await mongoose.connect(primaryUri, {
      serverSelectionTimeoutMS: 4000,
      socketTimeoutMS: 15000,
    });

    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.warn(`⚠️ Primary MongoDB connection failed: ${error.message}`);
    if (primaryUri !== fallbackUri) {
      console.log(`🔄 Attempting fallback connection to local MongoDB: ${fallbackUri}...`);
      try {
        const localConn = await mongoose.connect(fallbackUri, {
          serverSelectionTimeoutMS: 4000,
        });
        console.log(`✅ Local MongoDB connected successfully: ${localConn.connection.host}`);
        return localConn;
      } catch (fallbackError) {
        console.error(`❌ Local MongoDB connection also failed: ${fallbackError.message}`);
      }
    }
    return null;
  }
};

module.exports = connectDB;
