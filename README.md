# ChashmaWala — Luxury & Precision Eyewear E-Commerce Platform

A modern, fully functional luxury eyewear e-commerce platform inspired by Ray-Ban, Lenskart Studio, and international luxury fashion brands.

---

## 🌟 Live Service Ports

- **Frontend Application (Vite + React 19 + Tailwind CSS)**: [http://localhost:5173](http://localhost:5173)
- **Backend API (Node.js + Express + Mongoose + MongoDB)**: [http://localhost:5000](http://localhost:5000)
- **Database**: MongoDB running on `mongodb://127.0.0.1:27017/chashmawala`

---

## 🔑 Demo Access Credentials

| Role | Email | Password | Access Privileges |
| :--- | :--- | :--- | :--- |
| **Admin** | `admin@chashmawala.com` | `admin123` | Full Admin Dashboard, Inventory CRUD, Orders, Coupons, Customers |
| **Customer** | `customer@chashmawala.com` | `customer123` | Shopping, Prescriptions Vault, Saved Addresses, Order Tracking |

> **Note**: On the login screen (`/account`), there are convenient **1-Click Demo Login** buttons for instant testing.

---

## 🏷️ Active Promo Coupons

- **`CHASHMA20`**: 20% discount on all orders above ₹1,999 (Max ₹2,000)
- **`FIRSTBUY`**: Flat ₹500 discount for first-time orders above ₹1,499
- **`LUXURY50`**: 15% VIP discount on Titanium & Acetate collections above ₹3,999

---

## 🚀 Key Features

### 1. 3D Virtual Mirror Try-On
- Live camera stream or sample model face selector.
- Real-time eyewear scaling, bridge height positioning, and tilt calibration.
- Snapshot preview and instant "Add This Frame to Bag".

### 2. Precision Prescription & Lens Configurator
- Step 1: Lens Selection
  - Frame Only (Demo lenses)
  - Zero-Power Blue Cut (BluShield™)
  - Single Vision Standard / German Anti-Glare Pro
  - Progressive No-Line Multi-Focal
  - Polarized Prescription Sun Lenses
  - Light-Adaptive Photochromic Lenses
- Step 2: Prescription Entry
  - Manual Power (OD/OS: SPH, CYL, AXIS, ADD, Pupillary Distance PD)
  - Upload Doctor's Prescription file / slip
  - Send later via WhatsApp
  - 1-Click auto-fill from Saved Prescriptions Vault

### 3. Storefront & Product Listing (PLP)
- Dual-image hover transitions (lifestyle vs studio angle).
- Color swatches with live preview updates.
- Quick View modal.
- Multi-faceted filters (Category, Gender, Brand, Shape, Material, Max Price Slider).
- Sorting (Popularity, Newest, Price Low/High, Rating).

### 4. Shopping Bag & Checkout
- Slide-over Cart Drawer and dedicated Bag Page.
- Free Express Delivery progress meter (₹999 threshold).
- Pincode validation with city & state auto-fill.
- Payment methods: UPI (with instant QR code simulator), Credit/Debit Card, Net Banking, COD.
- Confetti celebration upon order confirmation with live optical lab tracking timeline.

### 5. Secure Admin Suite (`/admin`)
- **Dashboard Analytics**: Revenue KPI, Order counts, Catalog frames, Clients, Low stock alerts.
- **Inventory Management**: Full CRUD to add or edit frames, dimensions, images, colors, pricing, stock, badges without writing code.
- **Order Fulfillment**: Track and update order stages (`Lab - Lens Fitting`, `Quality Check`, `Shipped`, `Delivered`) and assign courier tracking IDs.
- **Coupon Manager**: Create & delete discount promo codes.
- **Client Base**: Directory of registered customers with lifetime spend.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, Vite, Tailwind CSS v4, Lucide React, Canvas-Confetti, SweetAlert2, Axios, React Router DOM v7
- **Backend**: Node.js, Express.js, Mongoose, MongoDB, JWT, Bcryptjs, Multer, Morgan, CORS
