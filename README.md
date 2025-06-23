# 💳 Paybills BD

**Paybills BD** is a utility bill management platform built with **React 19**, **Tailwind CSS 4**, and **Firebase**. It provides an all-in-one solution to manage and track your utility bills online — quickly, securely, and efficiently.

---

## 🌐 Live URL

https://pay-billsbd.web.app/
---

## 🎯 Purpose

To help users in Bangladesh easily manage, track, and pay their utility bills such as electricity, gas, water, and internet — all from one place. The platform uses Firebase for authentication and stores user interaction data with LocalStorage for quick balance tracking.

---

## ✨ Key Features

- 🔐 **User Authentication** – Login & Register via Firebase  
- 📋 **Bill Listing** – View all utility bills with categories  
- 📄 **Detailed Bill View** – See full details of each bill  
- 💰 **Balance System** – Simulated balance deduction via LocalStorage  
- 🎨 **Responsive UI** – Optimized for both desktop and mobile  
- 🧩 **Animated & Interactive UI** – Using Lottie and SweetAlert2  
- 👤 **Profile Management** – Update user profile information  
- 📦 **Modular Code Structure** – Organized and scalable for future features

---

## 🧩 Technologies & npm Packages Used

### 📚 Core Dependencies

| Package                     | Purpose                                |
|----------------------------|----------------------------------------|
| `react` / `react-dom`      | Frontend framework                     |
| `react-router`             | Routing and navigation                 |
| `tailwindcss`              | Utility-first CSS                      |
| `firebase`                 | Auth & backend services                |
| `sweetalert2`              | Elegant popup alerts                   |
| `react-icons`              | Icon library                           |
| `@glidejs/glide`           | Carousel/slider functionality          |
| `lottie-react`             | Animation support                      |
| `@tailwindcss/vite`        | Tailwind plugin for Vite               |
| `@react-icons/all-files`   | On-demand icon loading (optimization)  |

### 🛠 Dev Dependencies

| Package                      | Purpose                                   |
|-----------------------------|-------------------------------------------|
| `vite`                      | Fast development server                   |
| `@vitejs/plugin-react`      | React support for Vite                    |
| `eslint`, `eslint-plugin-*` | Code linting and quality enforcement      |
| `@types/react`              | TypeScript type definitions               |
| `daisyui`                   | Tailwind CSS component library            |

---

## 🚀 Getting Started

### 🧱 Prerequisites

- Node.js (v18 or newer recommended)
- npm or yarn

### 🔧 Installation

```bash
# Clone the repository
git clone https://github.com/your-username/paybillsbd.git
cd paybillsbd

# Install dependencies
npm install

# Start the development server
npm run dev
