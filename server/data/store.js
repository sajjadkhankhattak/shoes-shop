const defaultProducts = require('./defaultProducts');
const bcrypt = require('bcryptjs');

let products = [...defaultProducts];
let orders = [];
let users = [
  {
    _id: '65561a011111111111111001',
    name: 'Demo Customer',
    email: 'customer@solemate.com',
    password: bcrypt.hashSync('Customer123!', 10),
    role: 'user',
    wishlist: [],
    createdAt: new Date(),
  },
  {
    _id: '65561a011111111111111002',
    name: 'SoleMate Admin',
    email: 'admin@solemate.com',
    password: bcrypt.hashSync('Admin123!', 10),
    role: 'admin',
    wishlist: [],
    createdAt: new Date(),
  },
];

module.exports = {
  getProducts: () => products,

  filterProducts: (query = {}) => {
    const {
      keyword,
      category,
      brand,
      size,
      color,
      minPrice,
      maxPrice,
      sort,
      page = 1,
      limit = 12,
      featured,
    } = query;

    let filtered = [...products];

    if (keyword) {
      const kw = keyword.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          (p.name && p.name.toLowerCase().includes(kw)) ||
          (p.brand && p.brand.toLowerCase().includes(kw)) ||
          (p.description && p.description.toLowerCase().includes(kw))
      );
    }

    if (category) {
      filtered = filtered.filter(
        (p) => p.category && p.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (brand) {
      const brandList = brand.split(',').map((b) => b.trim().toLowerCase());
      filtered = filtered.filter(
        (p) => p.brand && brandList.includes(p.brand.toLowerCase())
      );
    }

    if (size) {
      const sizeList = size.split(',').map((s) => s.trim());
      filtered = filtered.filter(
        (p) => p.sizes && p.sizes.some((sz) => sizeList.includes(sz.toString()))
      );
    }

    if (color) {
      const colorList = color.split(',').map((c) => c.trim().toLowerCase());
      filtered = filtered.filter(
        (p) => p.colors && p.colors.some((cl) => colorList.includes(cl.toLowerCase()))
      );
    }

    if (featured === 'true' || featured === true) {
      filtered = filtered.filter((p) => p.featured === true);
    }

    if (minPrice !== undefined && minPrice !== '') {
      filtered = filtered.filter((p) => p.price >= Number(minPrice));
    }

    if (maxPrice !== undefined && maxPrice !== '') {
      filtered = filtered.filter((p) => p.price <= Number(maxPrice));
    }

    // Sort
    if (sort === 'price_asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      filtered.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      filtered.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sort === 'name') {
      filtered.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      // Default: newest
      filtered.sort(
        (a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0)
      );
    }

    const total = filtered.length;
    const pageNum = Number(page);
    const limitNum = Number(limit);
    const skip = (pageNum - 1) * limitNum;
    const paginated = filtered.slice(skip, skip + limitNum);

    return {
      products: paginated,
      page: pageNum,
      pages: Math.ceil(total / limitNum) || 1,
      total,
    };
  },

  findProductById: (id) => products.find((p) => p._id === id || p.id === id),

  findProductBySlug: (slug) => {
    const product = products.find((p) => p.slug === slug);
    if (!product) return null;
    return {
      ...product,
      reviews: product.reviews || [],
    };
  },

  addProduct: (product) => {
    const newProduct = {
      _id: '65561a011111111111111' + (products.length + 100),
      createdAt: new Date(),
      rating: 0,
      numReviews: 0,
      reviews: [],
      ...product,
    };
    products.unshift(newProduct);
    return newProduct;
  },

  updateProduct: (id, updates) => {
    const index = products.findIndex((p) => p._id === id || p.id === id);
    if (index === -1) return null;
    products[index] = { ...products[index], ...updates };
    return products[index];
  },

  deleteProduct: (id) => {
    const index = products.findIndex((p) => p._id === id || p.id === id);
    if (index === -1) return null;
    const deleted = products.splice(index, 1);
    return deleted[0];
  },

  addReview: (productId, reviewData) => {
    const product = products.find((p) => p._id === productId || p.id === productId);
    if (!product) return null;

    if (!product.reviews) product.reviews = [];
    const newReview = {
      _id: 'rev_' + Date.now(),
      createdAt: new Date(),
      ...reviewData,
    };
    product.reviews.push(newReview);
    product.numReviews = product.reviews.length;
    const sum = product.reviews.reduce((acc, r) => acc + Number(r.rating || 0), 0);
    product.rating = Number((sum / product.reviews.length).toFixed(1));
    return product;
  },

  // Orders
  getOrders: () => orders,

  createOrder: (orderData) => {
    const newOrder = {
      _id: 'ord_' + Date.now() + Math.random().toString(36).substring(2, 6),
      status: 'pending',
      createdAt: new Date(),
      ...orderData,
    };
    orders.unshift(newOrder);
    return newOrder;
  },

  findOrderById: (id) => orders.find((o) => o._id === id),

  findOrdersByUser: (userId) => {
    return orders.filter(
      (o) =>
        (o.user && o.user._id && o.user._id.toString() === userId.toString()) ||
        (o.user && o.user.toString() === userId.toString())
    );
  },

  updateOrder: (id, updates) => {
    const order = orders.find((o) => o._id === id);
    if (order) {
      Object.assign(order, updates);
    }
    return order;
  },

  // Users
  getUsers: () => users,

  findUserByEmail: (email) =>
    users.find((u) => u.email.toLowerCase() === email.toLowerCase()),

  findUserById: (id) => users.find((u) => u._id === id),

  addUser: (userData) => {
    const newUser = {
      _id: '65561a011111111111111' + (users.length + 200),
      createdAt: new Date(),
      wishlist: [],
      role: 'customer',
      ...userData,
    };
    users.push(newUser);
    return newUser;
  },

  // Stats
  getStats: () => {
    const nonCancelled = orders.filter((o) => o.status !== 'cancelled');
    const totalRevenue = nonCancelled.reduce((sum, o) => sum + (o.totalPrice || 0), 0);
    return {
      totalProducts: products.length,
      totalOrders: orders.length,
      totalUsers: users.length,
      totalRevenue: Number(totalRevenue.toFixed(2)),
    };
  },
};
