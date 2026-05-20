# EcoMart - Full-Stack Ecommerce Webapp

A complete ecommerce solution with product listing, shopping cart, and checkout functionality.

## Stack

- **Frontend**: React 18, React Router, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB
- **Styling**: CSS3

## Features

✅ Product Listing with filtering and search
✅ Shopping Cart management
✅ Checkout process
✅ Order placement
✅ Product categories and sorting
✅ Responsive design

## Project Structure

```
ecommerce-webapp/
├── server/
│   ├── models/
│   │   ├── Product.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── products.js
│   │   ├── orders.js
│   │   └── cart.js
│   └── index.js
├── client/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── Header.js
│       │   └── Footer.js
│       ├── pages/
│       │   ├── ProductListing.js
│       │   ├── Cart.js
│       │   └── Checkout.js
│       ├── App.js
│       ├── index.js
│       └── index.css
├── package.json
└── .env.example
```

## Setup Instructions

### Prerequisites
- Node.js (v14+)
- MongoDB running locally or Atlas URI

### 1. Clone & Install Dependencies

```bash
git clone https://github.com/marqueznelju/ecommerce-webapp.git
cd ecommerce-webapp
npm install
cd client && npm install && cd ..
```

### 2. Configure Environment

Copy `.env.example` to `.env` and update:
```bash
MONGODB_URI=mongodb://localhost:27017/ecommerce
PORT=5000
NODE_ENV=development
```

### 3. Add Sample Products

Connect to MongoDB and insert sample products:
```javascript
db.products.insertMany([
  {
    name: "Wireless Headphones",
    description: "High-quality sound",
    price: 79.99,
    category: "electronics",
    image: "https://via.placeholder.com/300",
    stock: 50,
    rating: 4.5
  },
  {
    name: "Cotton T-Shirt",
    description: "Comfortable and durable",
    price: 19.99,
    category: "fashion",
    image: "https://via.placeholder.com/300",
    stock: 100,
    rating: 4
  }
])
```

### 4. Run the Application

**Terminal 1 - Backend:**
```bash
npm start
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

Backend runs on `http://localhost:5000`
Frontend runs on `http://localhost:3000`

## API Endpoints

### Products
- `GET /api/products` - Get all products (supports filters: search, category, sort)
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get order by ID
- `PUT /api/orders/:id` - Update order status

## Usage

1. **Browse Products**: Filter by category, search, or sort by price
2. **Add to Cart**: Click "Add to Cart" on any product
3. **Review Cart**: Click cart icon to view items and adjust quantities
4. **Checkout**: Fill in shipping details and place order
5. **Confirmation**: Order is created and cart is cleared

## Development

For development with auto-reload:
```bash
npm run dev
```

## License

MIT
