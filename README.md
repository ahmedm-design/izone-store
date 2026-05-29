# 🛍️ Tanta Mobile Store — متجر طنطا موبايل

A premium, production-ready e-commerce frontend for a mobile phone and accessories store in Tanta, Egypt.  
Built with React + Vite + Tailwind CSS + Framer Motion.

---

## ✨ Features

- 🌍 **Bilingual** — Full Arabic/English with RTL/LTR switching
- 🌙 **Dark/Light Mode** toggle
- 📱 **Fully Responsive** — Mobile, Tablet, Desktop
- 🛒 **Shopping Cart** sidebar with animations (Zustand)
- ⚡ **Flash Sales** with real-time countdown timer
- 🔍 **Product Search** and multi-filter (brand, category, price)
- 🛍️ **Quick View** modal per product
- ❤️ **Wishlist** support
- 💳 **Checkout** page with shipping form, payment selection & promo codes
- ⭐ **Testimonials**, **Brands**, **Categories** sections
- 🎨 Premium UI (Apple/Samsung store inspired)
- 📦 Lazy-loaded pages with skeleton placeholders

---

## 🚀 Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Open browser
# → http://localhost:5173
```

---

## 🏗️ Project Structure

```
src/
├── components/
│   ├── cart/         CartSidebar.jsx
│   ├── layout/       Navbar.jsx, Footer.jsx
│   ├── product/      ProductCard.jsx, ProductModal.jsx
│   ├── sections/     Hero, Products, Categories, Offers, Brands, Testimonials
│   └── ui/           SkeletonCard, PageLoader, ScrollToTop
├── data/             products.js  (fake data)
├── i18n/
│   ├── index.js
│   └── locales/      en.json, ar.json
├── pages/            Home, Products, ProductDetail, Checkout, About, Contact, NotFound
├── store/            index.js  (Zustand)
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🛠️ Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 | UI framework |
| Vite 5 | Build tool |
| Tailwind CSS 3 | Styling |
| Framer Motion | Animations |
| Lucide React | Icons |
| React Router v6 | Routing |
| Zustand | Cart/Wishlist state |
| react-i18next | Arabic/English i18n |

---

## 🌐 Pages

| Route | Page |
|-------|------|
| `/` | Home (Hero + all sections) |
| `/products` | Product listing with filters |
| `/products/:id` | Product detail |
| `/checkout` | Checkout flow |
| `/about` | About the store |
| `/contact` | Contact form |

---

## 🇪🇬 Store Info

- 📍 El-Galaa Street, Tanta, Gharbia, Egypt
- 📞 +20 102 345 6789
- 💬 WhatsApp: https://wa.me/201023456789

---

## 📝 Promo Code

Use **`TANTA10`** at checkout for 10% off!

---

Made with ❤️ for Tanta Mobile Store 🇪🇬
