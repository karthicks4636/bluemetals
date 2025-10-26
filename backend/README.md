# Sandify Backend

Node.js backend for Sandify - Online M-Sand & P-Sand Ordering Platform.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: NestJS
- **Language**: TypeScript
- **Database**: PostgreSQL
- **ORM**: Prisma
- **Authentication**: JWT
- **Cache**: Redis
- **Payment**: Razorpay (configured)

## Quick Start

### Prerequisites

- Node.js 18+
- PostgreSQL 15+
- Redis 7+

### Installation

1. **Clone and setup**:
   ```bash
   cd backend
   npm install
   ```

2. **Environment setup**:
   ```bash
   cp .env.example .env
   # Edit .env with your database and service credentials
   ```

3. **Database setup**:
   ```bash
   npx prisma migrate dev
   npx prisma generate
   npm run prisma:seed
   ```

4. **Start development server**:
   ```bash
   npm run start:dev
   ```

The API will be available at `http://localhost:3001/api`

### Docker Setup

```bash
docker-compose up -d
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login

### Products
- `GET /api/products` - List all products
- `GET /api/products?lat=12.9716&lng=77.5946` - Products by location

### Cart
- `GET /api/carts` - Get user cart
- `POST /api/carts/items` - Add item to cart
- `PUT /api/carts/items/:id` - Update cart item
- `DELETE /api/carts/items/:id` - Remove cart item

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details

### Payments
- `POST /api/payments/create-order` - Create Razorpay order
- `POST /api/payments/verify` - Verify payment

## Default Users

After running the seed:

- **Admin**: admin@sandify.com / admin123
- **Supplier**: supplier@example.com / supplier123  
- **Customer**: customer@example.com / customer123

## Database Schema

The database includes these main entities:
- Users (customers, suppliers, drivers, admin)
- Products (M-Sand, P-Sand)
- Suppliers & SupplierProducts
- Carts & CartItems
- Orders & OrderItems
- Payments & Deliveries

## Development

```bash
# Run tests
npm test

# Run in watch mode
npm run start:dev

# Build for production
npm run build

# Database migrations
npx prisma migrate dev

# Reset database
npx prisma migrate reset
```

## Production Deployment

1. Set production environment variables
2. Run database migrations
3. Build and start the application:

```bash
npm run build
npm run start:prod
```

## Next Steps

1. Integrate real Razorpay payment processing
2. Add WebSocket for real-time order tracking
3. Implement file upload for S3
4. Add comprehensive validation and error handling
5. Set up monitoring and logging