# 🛍️ ShopEZ – E-Commerce Application

A full-stack **MERN** (MongoDB, Express.js, React.js, Node.js) e-commerce platform with a clean, minimal light UI.

---

## 📋 Features

### Customer
- Register / Login with JWT authentication (Customer or Admin role)
- Browse products with filters (category, gender, sort by price/discount)
- Search products by name
- View detailed product page with size selection
- Add to cart, update quantity, remove items
- Checkout with address + payment method
- View order history with status tracking, cancel orders

### Admin
- Dashboard with stats: users, products, orders, revenue
- Add / delete products with image URL
- Seed 14 sample products with one click
- View and update order statuses
- View all registered users

---

## 🗂️ Project Structure

```
shopez/
├── client/          # React + Vite frontend
│   ├── src/
│   │   ├── components/   (Navbar)
│   │   ├── context/      (AuthContext)
│   │   └── pages/        (Home, Products, Cart, Orders, Admin, Auth)
│   └── vite.config.js
└── server/          # Express.js backend
    ├── models/       (User, Product, Cart, Order)
    ├── routes/       (auth, products, cart, orders, admin)
    ├── middleware/   (auth.js – JWT protect)
    └── index.js
```

---

## 🚀 How to Run

### Prerequisites
- **Node.js v18+** — https://nodejs.org
- **MongoDB** (local or Atlas)
  - Local: Download from https://www.mongodb.com/try/download/community
  - Cloud: Create free cluster at https://mongodb.com/atlas

---

### Step 1 — Configure the Backend

```bash
cd server
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/ShopEZ
JWT_SECRET=your_secret_key_here
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

---

### Step 2 — Install & Start the Backend

```bash
cd server
npm install
npm start
```

Expected output:
```
MongoDB connected successfully
ShopEZ server running on port 5000
```

---

### Step 3 — Install & Start the Frontend

Open a **new terminal**:

```bash
cd client
npm install
npm run dev
```

Expected output:
```
  ➜  Local:   http://localhost:5173/
```

---

### Step 4 — Open in Browser

Go to: **http://localhost:5173**

---

### Step 5 — Seed Sample Products (Optional)

1. Register with **role: Admin**
2. You'll be redirected to the Admin Dashboard
3. Click the **"Products"** tab
4. Click **"🌱 Seed Sample Products"** to add 14 demo products

---

## 🗄️ MongoDB Collections

| Collection | Purpose |
|---|---|
| `users` | User accounts (customer & admin), hashed passwords |
| `products` | Product catalog with pricing, images, categories |
| `carts` | Per-user cart items linked to products |
| `orders` | Order history with status tracking |

---

## 🔑 API Endpoints

| Method | Route | Auth | Description |
|---|---|---|---|
| POST | `/api/auth/register` | — | Register new user |
| POST | `/api/auth/login` | — | Login |
| GET | `/api/products` | — | Get all products (with filters) |
| GET | `/api/products/:id` | — | Get single product |
| GET | `/api/cart` | User | Get user's cart |
| POST | `/api/cart/add` | User | Add item to cart |
| DELETE | `/api/cart/remove/:id` | User | Remove from cart |
| GET | `/api/orders` | User | Get user's orders |
| POST | `/api/orders/place` | User | Place order from cart |
| PUT | `/api/orders/cancel/:id` | User | Cancel order |
| GET | `/api/admin/stats` | Admin | Dashboard stats |
| GET | `/api/admin/users` | Admin | All users |
| GET | `/api/admin/orders` | Admin | All orders |
| POST | `/api/admin/products` | Admin | Add product |
| DELETE | `/api/admin/products/:id` | Admin | Delete product |
| POST | `/api/admin/seed` | Admin | Seed 14 demo products |

---

## 🎨 UI Design

- Minimal light color scheme (white, light gray backgrounds)
- Accent: Indigo (#4f46e5), Cyan (#06b6d4)
- Clean cards with soft shadows
- Fully responsive (mobile + desktop)
- Built with plain CSS (no external UI libraries)

---

## 🛠️ Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 18 + Vite, React Router v6 |
| Backend | Node.js, Express.js 4 |
| Database | MongoDB + Mongoose |
| Auth | JWT + bcryptjs |
| HTTP Client | Axios |
| Styling | Plain CSS with CSS variables |
