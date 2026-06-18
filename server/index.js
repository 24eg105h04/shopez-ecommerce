const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const authRoutes = require('./routes/auth');
const productRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const orderRoutes = require('./routes/orders');
const adminRoutes = require('./routes/admin');

app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

app.get('/api/health', (req, res) => res.json({ status: 'ShopEZ API running' }));

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/ShopEZ';

async function seedProducts() {
  const Product = require('./models/Product');
  const count = await Product.countDocuments();
  if (count > 0) return;
  const products = [
    { name: 'iPhone 12', description: 'Apple iPhone with 8GB RAM and 128GB storage. Powered by A14 Bionic chip with 5G connectivity.', price: 67999, originalPrice: 79999, category: 'mobiles', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1592750475338-74b7b21085ab?w=500', sizes: [] },
    { name: 'Realme Buds', description: 'TWS buds with 10.2mm drivers giving deep bass and clear audio experience for music lovers.', price: 2599, originalPrice: 3999, category: 'electronics', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=500', sizes: [] },
    { name: 'MRF Cricket Bat', description: 'Popular willow wood cricket bat from MRF. Suitable for all format plays in all conditions.', price: 1308, originalPrice: 1699, category: 'sports-equipment', gender: 'men', imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500', sizes: ['S', 'M', 'L'] },
    { name: 'Carrom Board', description: 'Quality carrom board along with necessary equipment to make your free time more joyful.', price: 919, originalPrice: 1299, category: 'sports-equipment', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=500', sizes: [] },
    { name: 'Samsung Galaxy S23', description: 'Samsung flagship phone with 200MP camera and 4nm processor for ultra-fast performance.', price: 74999, originalPrice: 84999, category: 'mobiles', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=500', sizes: [] },
    { name: "Men's Casual T-Shirt", description: 'Comfortable 100% cotton casual t-shirt perfect for daily wear. Breathable and lightweight fabric.', price: 399, originalPrice: 699, category: 'fashion', gender: 'men', imageUrl: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500', sizes: ['S', 'M', 'L', 'XL'] },
    { name: "Women's Kurti", description: 'Elegant printed kurti perfect for casual and festive occasions. Beautiful floral print design.', price: 599, originalPrice: 999, category: 'fashion', gender: 'women', imageUrl: 'https://images.unsplash.com/photo-1610030469983-98e550d6193c?w=500', sizes: ['S', 'M', 'L', 'XL'] },
    { name: 'Wireless Keyboard', description: 'Slim Bluetooth keyboard compatible with all devices. Quiet keys and long battery life.', price: 1299, originalPrice: 1999, category: 'electronics', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=500', sizes: [] },
    { name: 'Organic Rice 5kg', description: 'Premium organic basmati rice, farm fresh quality. Long grain aromatic rice for perfect cooking.', price: 349, originalPrice: 450, category: 'groceries', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500', sizes: [] },
    { name: 'Running Shoes', description: 'Lightweight running shoes with cushioned sole for marathon training. Mesh upper for breathability.', price: 2499, originalPrice: 3499, category: 'sports-equipment', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500', sizes: ['6', '7', '8', '9', '10'] },
    { name: 'OnePlus Nord CE 3', description: 'Smooth 120Hz AMOLED display with 50MP Sony camera and 67W fast charging support.', price: 24999, originalPrice: 29999, category: 'mobiles', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=500', sizes: [] },
    { name: 'Yoga Mat', description: 'Non-slip premium PVC yoga mat with carrying strap. 6mm thick for joint protection during workouts.', price: 699, originalPrice: 999, category: 'sports-equipment', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1601925228932-bc2b7a8e1889?w=500', sizes: [] },
    { name: 'Laptop Backpack', description: '30L waterproof backpack with USB charging port and dedicated padded laptop compartment.', price: 1299, originalPrice: 2199, category: 'electronics', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500', sizes: [] },
    { name: 'Green Tea Pack', description: 'Premium Himalayan green tea with antioxidants. Pack of 100 tea bags for daily wellness routine.', price: 299, originalPrice: 399, category: 'groceries', gender: 'unisex', imageUrl: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500', sizes: [] },
    { name: 'Kokobura Cricket Bat', description: 'Imported cricket bat made with English willow wood. Premium bat to enhance your playing experience.', price: 2355, originalPrice: 3200, category: 'sports-equipment', gender: 'men', imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=500', sizes: ['S', 'M', 'L'] },
    { name: "Women's Sports Shoes", description: 'Stylish and comfortable sports shoes for women. Ideal for gym, running and outdoor activities.', price: 1599, originalPrice: 2499, category: 'fashion', gender: 'women', imageUrl: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=500', sizes: ['4', '5', '6', '7', '8'] },
  ];
  await Product.insertMany(products);
  console.log(`✅ Auto-seeded ${products.length} products`);
}

mongoose.connect(MONGO_URI)
  .then(async () => {
    console.log('MongoDB connected successfully');
    await seedProducts();
    app.listen(PORT, () => console.log(`ShopEZ server running on port ${PORT}`));
  })
  .catch(err => {
    console.error('MongoDB connection error:', err.message);
    process.exit(1);
  });
