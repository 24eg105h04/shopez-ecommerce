const express = require('express');
const router = express.Router();
const Product = require('../models/Product');
const User = require('../models/User');
const Order = require('../models/Order');
const { protect, adminOnly } = require('../middleware/auth');

router.get('/stats', protect, adminOnly, async (req, res) => {
  try {
    const [users, products, orders] = await Promise.all([
      User.countDocuments(),
      Product.countDocuments(),
      Order.countDocuments(),
    ]);
    res.json({ users, products, orders });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/users', protect, adminOnly, async (req, res) => {
  try {
    const users = await User.find().select('-password');
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/orders', protect, adminOnly, async (req, res) => {
  try {
    const orders = await Order.find().populate('user', 'username email').populate('items.product').sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/orders/:id/status', protect, adminOnly, async (req, res) => {
  try {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true });
    res.json(order);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/products', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.create(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.put('/products/:id', protect, adminOnly, async (req, res) => {
  try {
    const product = await Product.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.delete('/products/:id', protect, adminOnly, async (req, res) => {
  try {
    await Product.findByIdAndDelete(req.params.id);
    res.json({ message: 'Product deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/seed', protect, adminOnly, async (req, res) => {
  try {
    await Product.deleteMany({});
    const products = [
      { name: 'iPhone 12', description: 'Apple iPhone with 8GB RAM and 128GB storage. Powerful A14 chip.', price: 67999, originalPrice: 79999, category: 'mobiles', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=400', sizes: [] },
      { name: 'Realme Buds', description: 'TWS buds with 10.2mm drivers giving deep bass audio experience.', price: 2599, originalPrice: 3999, category: 'electronics', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400', sizes: [] },
      { name: 'MRF Cricket Bat', description: 'Popular willow wood cricket bat from MRF. Suitable for all formats.', price: 1308, originalPrice: 1699, category: 'sports-equipment', gender: 'men', imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=400', sizes: ['S', 'M', 'L'] },
      { name: 'Carrom Board', description: 'Quality carrom board with necessary accessories for free time fun.', price: 919, originalPrice: 1299, category: 'sports-equipment', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=400', sizes: [] },
      { name: 'Samsung Galaxy S23', description: 'Samsung flagship with 200MP camera and 4nm processor.', price: 74999, originalPrice: 84999, category: 'mobiles', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=400', sizes: [] },
      { name: "Men's Casual T-Shirt", description: 'Comfortable 100% cotton casual t-shirt for daily wear.', price: 399, originalPrice: 699, category: 'fashion', gender: 'men', imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', sizes: ['S', 'M', 'L', 'XL'] },
      { name: "Women's Kurti", description: 'Elegant printed kurti perfect for casual and festive occasions.', price: 599, originalPrice: 999, category: 'fashion', gender: 'women', imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=400', sizes: ['S', 'M', 'L', 'XL'] },
      { name: 'Wireless Keyboard', description: 'Slim Bluetooth keyboard compatible with all devices.', price: 1299, originalPrice: 1999, category: 'electronics', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', sizes: [] },
      { name: 'Organic Rice 5kg', description: 'Premium organic basmati rice, farm fresh quality.', price: 349, originalPrice: 450, category: 'groceries', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400', sizes: [] },
      { name: 'Running Shoes', description: 'Lightweight running shoes with cushioned sole for marathon training.', price: 2499, originalPrice: 3499, category: 'sports-equipment', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', sizes: ['6', '7', '8', '9', '10'] },
      { name: 'Laptop Backpack', description: '30L waterproof backpack with USB charging port and laptop compartment.', price: 1299, originalPrice: 2199, category: 'electronics', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', sizes: [] },
      { name: 'Green Tea Pack', description: 'Premium Himalayan green tea with antioxidants, 100 tea bags.', price: 299, originalPrice: 399, category: 'groceries', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400', sizes: [] },
      { name: 'OnePlus Nord CE 3', description: 'Smooth 120Hz AMOLED display with 50MP Sony camera.', price: 24999, originalPrice: 29999, category: 'mobiles', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400', sizes: [] },
      { name: 'Yoga Mat', description: 'Non-slip premium PVC yoga mat with carrying strap, 6mm thick.', price: 699, originalPrice: 999, category: 'sports-equipment', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1601925228932-bc2b7a8e1889?w=400', sizes: [] },
    ];
    await Product.insertMany(products);
    res.json({ message: `Seeded ${products.length} products` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
