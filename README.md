# 🥿 SoleMate — Premium MERN Stack Shoe Store

A modern, responsive, full-stack e-commerce application for a premium footwear brand inspired by Nike and Adidas.

## 🚀 Tech Stack

- **Frontend:** React 18, Vite, Bootstrap 5 (`react-bootstrap`), SCSS, Zustand, Lucide React, React Toastify, React Hook Form
- **Backend:** Node.js, Express.js, MongoDB Atlas with Mongoose ODM, JWT Authentication (bcryptjs)
- **Payment:** Stripe integration (Payment Intents API)

---

## 📁 Project Architecture

```
shoes-shop/
├── client/                  # React + Vite frontend
│   ├── src/
│   │   ├── api/             # Axios instance with JWT interceptor
│   │   ├── components/      # UI, Layout, Home, Products, Cart, Checkout
│   │   ├── pages/           # Home, PLP, PDP, Checkout, Auth, Account
│   │   ├── store/           # Zustand state management (Cart, Auth)
│   │   └── styles/          # Custom Bootstrap 5 SCSS
├── server/                  # Node.js + Express backend
│   ├── config/              # MongoDB Atlas connection
│   ├── controllers/         # Auth, Product, Order, Payment, Admin
│   ├── middleware/          # JWT protect, Admin auth, Error handler
│   ├── models/              # User, Product, Order schemas
│   ├── routes/              # REST API route declarations
│   └── seed/                # Database seed script (12 shoes)
```

---

## ⚡ Quick Start & Run Instructions

### 1. Backend Server Setup

```bash
cd server
npm install
```

Make sure `server/.env` is configured (already created):
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster0.vsncha2.mongodb.net/shoestore?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret
PORT=5000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Seed the database with 12 initial products:
```bash
npm run seed
```

Start the Express API server:
```bash
npm run dev
# Or production mode:
npm start
```
Server runs on: **http://localhost:5000** (Health check: `http://localhost:5000/api/health`)

---

### 2. Frontend Client Setup

In a separate terminal:
```bash
cd client
npm install
npm run dev
```

Client runs on: **http://localhost:5173**

To build for production:
```bash
npm run build
```

---

## 🔑 Demo & Test Details

- **Promo Code:** Use `SOLEMATE10` in cart for **10% OFF**.
- **Admin & API:** Protected endpoints require `Authorization: Bearer <token>`.
- **Payment Testing:** Integrated with Stripe test elements flow.
