# 🛍️ Full-Stack E-Commerce Platform – Frontend

A modern, responsive, full-featured e-commerce frontend built using **React.js**, integrated with a **Spring Boot REST API backend**.

This application provides a complete multi-role e-commerce experience, supporting customers, sellers and administrators through dedicated interfaces and role-based functionality.

The frontend communicates with the backend through REST APIs and uses Redux Toolkit for centralized state management.

---

## 📌 Table of Contents

- [Project Overview](#-project-overview)
- [Features](#-features)
- [Technology Stack](#-technology-stack)
- [Application Modules](#-application-modules)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Getting Started](#-getting-started)
- [Environment Variables](#-environment-variables)
- [Payment Integration](#-payment-integration)
- [Backend Integration](#-backend-integration)
- [Future Enhancements](#-future-enhancements)

---

## 🚀 Project Overview

The E-Commerce Frontend is designed to provide a seamless shopping and management experience across three different user roles.

### 👤 Customer Module
Customers can browse products, manage their shopping carts, complete purchases and manage their accounts.

### 🏪 Seller Module
Sellers can manage their products, monitor business performance and handle order fulfillment.

### 🛡️ Admin Module
Administrators can manage the overall platform, including products, categories, customers, sellers and orders.

The application follows a component-based architecture, with reusable UI components, dedicated feature modules and centralized Redux state management.

---

## ✨ Features

### 🛒 Customer Features

- User registration and login.
- Product browsing and discovery.
- Product search and category filtering.
- Shopping cart management.
- Real-time cart quantity updates.
- Address management.
- Multi-step checkout process.
- Stripe and Razorpay payment integration.
- Order placement and confirmation.
- Order history with filtering and pagination.
- Order details and delivery tracking.
- Customer profile management.
- Wishlist functionality.
- Account security and password management.

### 🏪 Seller Features

- Seller authentication and role-based access.
- Seller dashboard with business analytics.
- Product creation and management.
- Product inventory management.
- Seller order management.
- Order fulfillment workflow.
- Order status management.
- Sales performance overview.
- Revenue analytics.
- Top-performing products.
- Fulfillment analytics.

### 🛡️ Admin Features

- Centralized admin dashboard.
- Sales overview and analytics.
- Category management.
- Product management.
- Customer management.
- Seller management.
- Order management.
- Order status updates.
- Bulk product and order operations.
- Data visualization and performance insights.
- Pagination, filtering and search functionality.

---

## ⚙️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend UI development |
| JavaScript (ES6+) | Application logic |
| Redux Toolkit | Centralized state management |
| React Redux | Connecting React components with Redux |
| React Router DOM | Client-side routing |
| Axios | REST API communication |
| Tailwind CSS | Styling and responsive layouts |
| Material UI | UI components |
| Recharts | Dashboard analytics and charts |
| React Icons / Lucide React | Icons |
| Framer Motion | UI animations |
| React Hot Toast | Notifications |
| React Hook Form | Form management |
| Stripe | Online payment integration |
| Razorpay | Online payment integration |
| Vite | Frontend build tool |

---

## 🏗️ Application Architecture

The frontend communicates with the Spring Boot backend through REST APIs.

```text
              React Frontend
                    |
                    |
              React Router
                    |
                    |
            Application Modules
                    |
       +------------+-------------+
       |            |             |
   Customer       Seller         Admin
    Module        Module        Module
       |            |             |
       +------------+-------------+
                    |
              Redux Toolkit
                    |
               Axios API
                    |
                    |
          Spring Boot Backend
                    |
              REST APIs
                    |
              PostgreSQL
```

### State Management

Redux Toolkit is used to manage application-wide state, including:

- Authentication and user information.
- Product data.
- Shopping cart.
- Categories.
- Orders.
- Admin operations.
- Seller operations.
- Customer information.
- Payment information.

Asynchronous Redux actions handle API requests and update the application state based on API responses.

---

## 📂 Project Structure

```text
src/
│
├── api/
│   └── api.js
│
├── assets/
│
├── components/
│   │
│   ├── admin/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── customers/
│   │   ├── sellers/
│   │   ├── orders/
│   │   └── AdminLayout.jsx
│   │
│   ├── auth/
│   │
│   ├── cart/
│   │
│   ├── checkout/
│   │
│   ├── customer/
│   │   ├── orders/
│   │   ├── address/
│   │   └── Profile.jsx
│   │
│   ├── home/
│   │
│   ├── products/
│   │
│   ├── seller/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── analytics/
│   │   └── SellerLayout.jsx
│   │
│   ├── shared/
│   │
│   └── PrivateRoute.jsx
│
├── hooks/
│
├── store/
│   ├── action/
│   │   └── index.js
│   │
│   └── reducers/
│       ├── store.js
│       ├── authReducer.js
│       ├── cartReducer.js
│       ├── ProductReducer.js
│       ├── orderReducer.js
│       ├── adminReducer.js
│       ├── sellerReducer.js
│       ├── customerReducer.js
│       └── categoryReducer.js
│
├── utils/
│
├── App.jsx
├── App.css
└── index.css

```

---

## 💻 Getting Started

Follow these steps to run the frontend application locally.

### Prerequisites

Make sure you have installed:

- Node.js (version compatible with Vite 8).
- npm.
- Git.
- A running instance of the Spring Boot backend.

### 1. Clone the Repository

```bash
git clone https://github.com/SagarKamble45/spring-boot-ecommerce-frontend.git
```

### 2. Navigate to the Project Directory

```bash
cd spring-boot-ecommerce-frontend
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
VITE_BACK_END_URL=http://localhost:8080
VITE_FRONTEND_URL=http://localhost:5173
VITE_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
```

Replace the values with your actual backend URL, frontend URL and Stripe publishable key.

**Important:** The backend URL should not include `/api`, because the Axios instance appends `/api` automatically.

Never commit private API keys, secret keys or database credentials to GitHub.

### 5. Start the Development Server

```bash
npm run dev
```

The application will be available at:

```text
http://localhost:5173
```

---

## 🔐 Environment Variables

| Variable | Description |
|---|---|
| `VITE_BACK_END_URL` | Base URL of the Spring Boot backend |
| `VITE_FRONTEND_URL` | Frontend application URL |
| `VITE_STRIPE_PUBLISHABLE_KEY` | Stripe publishable key |

Make sure the backend is running and configured with the required database, authentication and payment gateway credentials.

---

## 💳 Payment Integration

The application supports online payments through:

### Stripe
- Stripe Elements integration.
- Secure payment form.
- Payment Intent workflow.
- Payment confirmation and order processing.

### Razorpay
- Razorpay checkout integration.
- Backend order creation.
- Payment verification.
- Order confirmation.

Payment credentials and server-side verification must be configured in the backend.

---

## 🔗 Backend Integration

This repository contains the frontend application.

The corresponding backend is developed using:

- Java
- Spring Boot
- Spring Security
- JWT Authentication
- PostgreSQL
- REST APIs

The frontend communicates with backend endpoints using Axios.

**Backend Repository:** Add your Spring Boot backend GitHub repository link here.

---

## 📈 Future Enhancements

Potential areas for further development include:

- Automated frontend testing.
- Improved accessibility.
- Additional payment gateway integrations.
- Enhanced performance optimization.
- Advanced customer personalization.

---

## 👨‍💻 Developer

**Sagar Kamble**

Full-Stack Developer | Java | Spring Boot | React.js

GitHub: [@SagarKamble45](https://github.com/SagarKamble45)

---

⭐ If you find this project interesting, consider giving the repository a star!

