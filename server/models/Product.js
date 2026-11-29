const mongoose = require('mongoose');

const reviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: { type: String, required: true },
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    comment: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
    },
    brand: {
      type: String,
      required: true,
      enum: ['Nike', 'Adidas', 'New Balance', 'Puma'],
    },
    category: {
      type: String,
      required: true,
      enum: ['men', 'women', 'kids', 'sale'],
      lowercase: true,
    },
    description: {
      type: String,
      required: true,
    },
    specs: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      required: true,
      min: 0,
    },
    comparePrice: {
      type: Number,
      default: null, // Original price (for sale items)
    },
    images: {
      type: [String],
      required: true,
      validate: [(arr) => arr.length > 0, 'At least one image is required'],
    },
    sizes: {
      type: [String],
      default: ['6', '7', '8', '9', '10', '11', '12'],
    },
    colors: {
      type: [String],
      default: ['Black'],
    },
    stock: {
      type: Number,
      default: 100,
      min: 0,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    reviews: [reviewSchema],
    numReviews: {
      type: Number,
      default: 0,
    },
    rating: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

// Auto-update rating average when reviews change
productSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.numReviews = 0;
  } else {
    this.numReviews = this.reviews.length;
    this.rating =
      this.reviews.reduce((acc, r) => acc + r.rating, 0) / this.reviews.length;
  }
};

module.exports = mongoose.model('Product', productSchema);
