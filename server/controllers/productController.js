const mongoose = require('mongoose');
const asyncHandler = require('express-async-handler');
const Product = require('../models/Product');
const store = require('../data/store');

const isDbConnected = () => mongoose.connection.readyState === 1;

// @desc    Get all products (with filtering, sorting, pagination)
// @route   GET /api/products
// @access  Public
const getProducts = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const result = store.filterProducts(req.query);
    return res.json({
      success: true,
      ...result,
    });
  }

  const {
    keyword,
    category,
    brand,
    minPrice,
    maxPrice,
    size,
    color,
    sort,
    page = 1,
    limit = 12,
    featured,
  } = req.query;

  // Build filter query
  const filter = {};

  if (keyword) {
    filter.$or = [
      { name: { $regex: keyword, $options: 'i' } },
      { brand: { $regex: keyword, $options: 'i' } },
      { description: { $regex: keyword, $options: 'i' } },
    ];
  }

  if (category) filter.category = category.toLowerCase();
  if (brand) filter.brand = { $in: brand.split(',') };
  if (size) filter.sizes = { $in: size.split(',') };
  if (color) filter.colors = { $in: color.split(',') };
  if (featured === 'true' || featured === true) filter.featured = true;

  if (minPrice || maxPrice) {
    filter.price = {};
    if (minPrice) filter.price.$gte = Number(minPrice);
    if (maxPrice) filter.price.$lte = Number(maxPrice);
  }

  // Build sort
  let sortOption = { createdAt: -1 }; // default: newest
  if (sort === 'price_asc') sortOption = { price: 1 };
  if (sort === 'price_desc') sortOption = { price: -1 };
  if (sort === 'rating') sortOption = { rating: -1 };
  if (sort === 'name') sortOption = { name: 1 };

  const pageNum = Number(page);
  const limitNum = Number(limit);
  const skip = (pageNum - 1) * limitNum;

  const [products, total] = await Promise.all([
    Product.find(filter).sort(sortOption).skip(skip).limit(limitNum),
    Product.countDocuments(filter),
  ]);

  res.json({
    success: true,
    products,
    page: pageNum,
    pages: Math.ceil(total / limitNum) || 1,
    total,
  });
});

// @desc    Get single product by slug
// @route   GET /api/products/:slug
// @access  Public
const getProductBySlug = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const product = store.findProductBySlug(req.params.slug);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    return res.json({ success: true, product });
  }

  const product = await Product.findOne({ slug: req.params.slug }).populate(
    'reviews.user',
    'name avatar'
  );

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({ success: true, product });
});

// @desc    Create product
// @route   POST /api/products
// @access  Admin
const createProduct = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const product = store.addProduct(req.body);
    return res.status(201).json({ success: true, product });
  }

  const product = await Product.create(req.body);
  res.status(201).json({ success: true, product });
});

// @desc    Update product
// @route   PUT /api/products/:id
// @access  Admin
const updateProduct = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const product = store.updateProduct(req.params.id, req.body);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    return res.json({ success: true, product });
  }

  const product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({ success: true, product });
});

// @desc    Delete product
// @route   DELETE /api/products/:id
// @access  Admin
const deleteProduct = asyncHandler(async (req, res) => {
  if (!isDbConnected()) {
    const product = store.deleteProduct(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    return res.json({ success: true, message: 'Product deleted successfully' });
  }

  const product = await Product.findByIdAndDelete(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  res.json({ success: true, message: 'Product deleted successfully' });
});

// @desc    Add review to product
// @route   POST /api/products/:id/reviews
// @access  Private
const addReview = asyncHandler(async (req, res) => {
  const { rating, comment } = req.body;

  if (!isDbConnected()) {
    const product = store.findProductById(req.params.id);
    if (!product) {
      res.status(404);
      throw new Error('Product not found');
    }
    const alreadyReviewed = (product.reviews || []).find(
      (r) => (r.user && r.user.toString()) === req.user._id.toString()
    );
    if (alreadyReviewed) {
      res.status(400);
      throw new Error('You have already reviewed this product');
    }
    store.addReview(req.params.id, {
      user: req.user._id,
      name: req.user.name,
      rating: Number(rating),
      comment,
    });
    return res.status(201).json({ success: true, message: 'Review added' });
  }

  const product = await Product.findById(req.params.id);

  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }

  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );

  if (alreadyReviewed) {
    res.status(400);
    throw new Error('You have already reviewed this product');
  }

  const review = {
    user: req.user._id,
    name: req.user.name,
    rating: Number(rating),
    comment,
  };

  product.reviews.push(review);
  product.updateRating();
  await product.save();

  res.status(201).json({ success: true, message: 'Review added' });
});

module.exports = {
  getProducts,
  getProductBySlug,
  createProduct,
  updateProduct,
  deleteProduct,
  addReview,
};
