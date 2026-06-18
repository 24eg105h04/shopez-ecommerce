const mongoose = require('mongoose');

const orderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  size: { type: String, default: 'M' },
  price: { type: Number, required: true },
});

const orderSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  items: [orderItemSchema],
  totalAmount: { type: Number, required: true },
  address: { type: String, required: true },
  pincode: { type: String, required: true },
  paymentMethod: { type: String, enum: ['cod', 'netbanking', 'upi', 'card'], default: 'cod' },
  status: { type: String, enum: ['order placed', 'confirmed', 'in-transit', 'delivered', 'cancelled'], default: 'order placed' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);
