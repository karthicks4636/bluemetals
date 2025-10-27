# Sandify Frontend

React frontend for Sandify - Online M-Sand & P-Sand Ordering Platform.

## Tech Stack

- **Framework**: React 18
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: TailwindCSS + shadcn/ui
- **State Management**: Zustand
- **Data Fetching**: React Query
- **Routing**: React Router v6
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React

## Features

- 🔐 **Authentication**: Login/Register with JWT
- 🛍️ **Product Catalog**: Browse M-Sand and P-Sand products
- 🛒 **Shopping Cart**: Add, update, remove items
- 📦 **Order Management**: Place and track orders
- 📱 **Responsive Design**: Mobile-first approach
- 🎨 **Modern UI**: Clean design with shadcn/ui components

## Quick Start

### Prerequisites

- Node.js 18+
- Backend API running on port 3001

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Environment setup**:
   ```bash
   cp .env.example .env
   # Update API URLs if needed
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

The app will be available at `http://localhost:5173`

## Environment Variables

```bash
VITE_API_URL=http://localhost:3001/api
VITE_MAPBOX_TOKEN=your_mapbox_token_here
VITE_RAZORPAY_KEY_ID=your_razorpay_key_here
```

## Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── ui/             # shadcn/ui components
│   └── layout/         # Layout components
├── pages/              # Page components
├── store/              # Zustand stores
├── services/           # API services
├── lib/                # Utilities
└── hooks/              # Custom hooks
```

## Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Key Features

### Authentication
- JWT-based authentication
- Protected routes
- Persistent login state

### Product Browsing
- Location-based product search
- Supplier information
- Real-time availability

### Shopping Cart
- Add/remove items
- Quantity management
- Persistent cart state

### Order Management
- Order placement
- Order history
- Status tracking

## API Integration

The frontend connects to the NestJS backend API:

- **Auth**: `/api/auth/login`, `/api/auth/register`
- **Products**: `/api/products`
- **Cart**: `/api/carts`
- **Orders**: `/api/orders`
- **Payments**: `/api/payments`

## Deployment

### Build for Production

```bash
npm run build
```

### Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel --prod
```

## Demo Accounts

- **Customer**: customer@example.com / customer123
- **Supplier**: supplier@example.com / supplier123
- **Admin**: admin@sandify.com / admin123

---

**Sandify Frontend** - Modern React app for sand ordering! 🏗️