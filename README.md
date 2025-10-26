# Sandify - Online Sand Ordering Platform

A full-stack B2C platform for ordering M-Sand and P-Sand from nearby suppliers with real-time tracking and online payments.

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Docker & Docker Compose
- PostgreSQL (or use Docker)

### Development Setup

1. **Clone and install dependencies**
```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

2. **Environment Setup**
```bash
# Backend environment
cp backend/.env.example backend/.env
# Update database and API keys in .env

# Frontend environment
cp frontend/.env.example frontend/.env
# Update API URLs and keys
```

3. **Start with Docker (Recommended)**
```bash
docker-compose up -d
```

4. **Or start manually**
```bash
# Start backend (Terminal 1)
cd backend
npm run start:dev

# Start frontend (Terminal 2)
cd frontend
npm run dev
```

## 📱 Features

### MVP Features
- ✅ User registration/login with JWT
- ✅ Product listing & search (M-Sand, P-Sand)
- ✅ Cart and checkout flow
- ✅ Razorpay payment integration
- ✅ Order tracking with maps
- ✅ Digital invoices (PDF)
- ✅ Admin dashboard

### Tech Stack
- **Frontend**: React, TypeScript, Vite, TailwindCSS, shadcn/ui
- **Backend**: NestJS, TypeScript, Prisma, PostgreSQL
- **Real-time**: Socket.IO for order tracking
- **Payments**: Razorpay integration
- **Maps**: Mapbox GL JS
- **Deployment**: Vercel (Frontend), AWS ECS (Backend)

## 🏗️ Architecture

### Database Schema
- Users (customers, suppliers, drivers, admin)
- Products (M-Sand, P-Sand with supplier pricing)
- Orders & Order Items
- Deliveries & GPS tracking
- Payments & Invoices

### API Endpoints
- `/auth` - Authentication & user management
- `/products` - Product catalog
- `/cart` - Shopping cart operations
- `/orders` - Order management & tracking
- `/payments` - Payment processing
- `/admin` - Admin operations

## 🔧 Development

### Backend Commands
```bash
cd backend
npm run start:dev    # Development server
npm run build        # Production build
npm run test         # Run tests
npm run db:migrate   # Run database migrations
npm run db:seed      # Seed database
```

### Frontend Commands
```bash
cd frontend
npm run dev          # Development server
npm run build        # Production build
npm run preview      # Preview production build
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
npm run build
# Deploy to Vercel
```

### Backend (AWS ECS/Railway)
```bash
cd backend
docker build -t sandify-backend .
# Deploy to your preferred platform
```

## 📊 Monitoring & Analytics
- Winston + Sentry for logging
- Prometheus + Grafana for metrics
- Real-time order analytics

## 🤖 AI Features
- Dynamic pricing based on demand
- Customer behavior analytics
- AI chatbot for support

---

**Sandify** - Making sand ordering as easy as food delivery! 🏗️