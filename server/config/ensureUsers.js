const User = require('../models/User');

const ensureDemoUsers = async () => {
  try {
    // 1. Ensure Admin User
    let admin = await User.findOne({ email: 'admin@solemate.com' }).select('+password');
    if (!admin) {
      admin = new User({
        name: 'SoleMate Admin',
        email: 'admin@solemate.com',
        role: 'admin',
        password: 'Admin123!',
      });
      await admin.save();
      console.log('👤 Created demo admin user: admin@solemate.com');
    } else {
      const match = await admin.matchPassword('Admin123!');
      if (!match || admin.role !== 'admin') {
        admin.password = 'Admin123!';
        admin.role = 'admin';
        await admin.save();
        console.log('🔄 Synced demo admin user credentials');
      }
    }

    // 2. Ensure Customer User
    let customer = await User.findOne({ email: 'customer@solemate.com' }).select('+password');
    if (!customer) {
      customer = new User({
        name: 'Demo Customer',
        email: 'customer@solemate.com',
        role: 'user',
        password: 'Customer123!',
      });
      await customer.save();
      console.log('👤 Created demo customer user: customer@solemate.com');
    } else {
      const match = await customer.matchPassword('Customer123!');
      if (!match) {
        customer.password = 'Customer123!';
        await customer.save();
        console.log('🔄 Synced demo customer user credentials');
      }
    }
  } catch (err) {
    console.warn('⚠️ Could not verify demo users:', err.message);
  }
};

module.exports = ensureDemoUsers;
