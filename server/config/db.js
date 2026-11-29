const mongoose = require('mongoose');
const dns = require('dns');

// Configure reliable DNS servers locally to resolve MongoDB Atlas SRV records
if (!process.env.VERCEL) {
  try {
    dns.setServers(['8.8.8.8', '1.1.1.1']);
  } catch (e) {
    // Fall back to system DNS
  }
}

let cachedPromise = null;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  if (cachedPromise) {
    return cachedPromise;
  }

  const primaryUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shoestore';
  const fallbackUri = 'mongodb://127.0.0.1:27017/shoestore';

  cachedPromise = (async () => {
    try {
      const conn = await mongoose.connect(primaryUri, {
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 20000,
      });

      console.log(`✅ MongoDB connected: ${conn.connection.host}`);
      return conn;
    } catch (error) {
      cachedPromise = null;
      console.warn(`⚠️ Primary MongoDB connection failed: ${error.message}`);
      if (!process.env.VERCEL && primaryUri !== fallbackUri) {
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
  })();

  return cachedPromise;
};

module.exports = connectDB;
