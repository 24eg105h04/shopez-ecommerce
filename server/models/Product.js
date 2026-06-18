const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  originalPrice: { type: Number, required: true },
  category: { type: String, required: true, enum: ['mobiles', 'electronics', 'fashion', 'groceries', 'sports-equipment'] },
  gender: { type: String, enum: ['men', 'women', 'unisex'], default: 'unisex' },
  imageUrl: { type: String, default: '' },
  images: [{ type: String }],
  stock: { type: Number, default: 10 },
  sizes: [{ type: String }],
  rating: { type: Number, default: 4.0 },
  reviews: [{
    username: String,
    comment: String,
    rating: Number,
    date: { type: Date, default: Date.now }
  }],
}, { timestamps: true });

productSchema.virtual('discountPercent').get(function () {
  return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
});

module.exports = mongoose.model('Product', productSchema);
