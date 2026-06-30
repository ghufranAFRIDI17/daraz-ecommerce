# Daraz.com - MERN Stack E-commerce Platform

A complete replica of Daraz.com built using the MERN stack (MongoDB, Express.js, React.js, Node.js) with modern web technologies.

## 🎯 Assignment Information

- **Course**: Web Application Frameworks (CS457)
- **Assignment**: Assignment 2 - MERN Stack E-commerce Website
- **Student ID**: 04072213004
- **Student Name**: Ghufran Mahmood
- **Semester**: Fall 2025
- **Submission Deadline**: December 31st, 2025

## 🚀 Project Overview

This project is a fully functional e-commerce platform that replicates the core features of Daraz.com, including user authentication, product browsing, shopping cart management, and order processing.

## ✨ Features

### 🏠 Home Page
- **Navigation Bar**: Login, Signup, About, Contact links
- **Search Functionality**: Product search with category filters
- **Category Sidebar**: 10 clickable product categories
- **Advertisement Slider**: Right-side ads with clickable dots
- **Product Sections**: 
  - Main products grid with pagination
  - Featured products (image + title)
  - Recommended products (image + title + price + rating)
- **Scroll-to-top**: Smooth scroll arrow

### 🔐 Authentication System
- **Manual Login/Signup**: Complete validation
- **Social Login Simulation**: Google and Facebook login popups
- **JWT Authentication**: Secure token-based authentication
- **Protected Routes**: Cart and profile access for logged-in users

### 🛒 Shopping Experience
- **Product Detail Pages**: Full product information with add-to-cart
- **Shopping Cart**: Add, update, remove items with real-time totals
- **Order Management**: Complete checkout process
- **User Profile**: Order history and account information

### 📱 Additional Pages
- **About Page**: Project and technical information
- **Contact Page**: Contact form and business information

## 🛠 Technology Stack

### Frontend
- **React.js 18** with Vite for fast development
- **React Router DOM** for navigation
- **Context API** for state management
- **Tailwind CSS** for styling
- **Axios** for API communication

### Backend
- **Node.js** with Express.js framework
- **MongoDB Atlas** for cloud database
- **Mongoose** for object modeling
- **JWT** for authentication
- **bcrypt** for password hashing
- **CORS** for cross-origin requests

## 🗄 Database Design

### Collections:
1. **Users**: name, email, password, loginType, cart, orderHistory
2. **Products**: title, image, price, category, rating, description
3. **Categories**: name, image, icon
4. **Advertisements**: companyName, image, link
5. **Orders**: userId, products, totalPrice, date, status

## 📋 CRUD Operations

### Create
- User registration (signup)
- Add products to cart
- Place new orders
- Add new products (admin)

### Read
- Fetch all products with filters
- Get product details
- View cart contents
- Read order history
- Get categories and advertisements

### Update
- Update cart item quantities
- Modify product details (admin)
- Update order status (admin)

### Delete
- Remove items from cart
- Delete products (admin)
- Clear entire cart

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB Atlas account
- Git

### Backend Setup
```bash
cd server
npm install
```

Create `.env` file in server directory:
```env
MONGODB_URI=mongodb+srv://ghufranmahmood17_db_user:<password>@cluster0.mrrsxog.mongodb.net/daraz_db?appName=Cluster0
JWT_SECRET=your_super_secret_jwt_key_here
JWT_EXPIRE=7d
PORT=3000
NODE_ENV=development
CLIENT_URL=http://localhost:5173
```

Seed the database:
```bash
npm run seed
```

Start the server:
```bash
npm start
# or for development
npm run dev
```

### Frontend Setup
```bash
cd client
npm install
```

Create `.env` file in client directory:
```env
VITE_API_URL=http://localhost:3000/api
```

Start the development server:
```bash
npm run dev
```

## 📁 Project Structure

```
Daraz.com/
│
├── client/                 # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/     # Reusable React components
│   │   ├── pages/         # Page components
│   │   ├── services/      # API service layer
│   │   ├── context/       # React Context providers
│   │   ├── hooks/         # Custom hooks
│   │   ├── styles/        # CSS files
│   │   └── router.jsx     # Route configuration
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── package.json
│
├── server/                # Backend (Node + Express)
│   ├── src/
│   │   ├── config/        # Database configuration
│   │   ├── models/        # MongoDB schemas
│   │   ├── controllers/   # Route handlers
│   │   ├── routes/        # API routes
│   │   ├── middleware/    # Custom middleware
│   │   ├── utils/         # Utility functions
│   │   ├── app.js         # Express app setup
│   │   └── server.js      # Server entry point
│   ├── .env
│   └── package.json
│
├── README.md
└── .gitignore
```

## 🔑 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/google` - Google login simulation
- `POST /api/auth/facebook` - Facebook login simulation
- `GET /api/auth/me` - Get current user

### Products
- `GET /api/products` - Get all products (with filters)
- `GET /api/products/:id` - Get single product
- `GET /api/products/categories` - Get all categories
- `GET /api/products/advertisements` - Get all advertisements
- `GET /api/products/random` - Get random products

### Cart
- `GET /api/cart` - Get user cart
- `POST /api/cart/add` - Add item to cart
- `PUT /api/cart/update` - Update cart item
- `DELETE /api/cart/remove/:id` - Remove item from cart
- `DELETE /api/cart/clear` - Clear entire cart

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get single order

## 🎨 Design Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Modern UI**: Clean, professional interface inspired by Daraz.com
- **Interactive Elements**: Smooth transitions and hover effects
- **Loading States**: Skeleton loaders and loading indicators
- **Error Handling**: User-friendly error messages
- **Accessibility**: Semantic HTML and ARIA labels

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration and login
- [ ] Social login simulation
- [ ] Product browsing and search
- [ ] Category filtering
- [ ] Add/remove items from cart
- [ ] Cart quantity updates
- [ ] Order placement
- [ ] Order history viewing
- [ ] Responsive design on mobile/tablet
- [ ] Error handling scenarios

## 🔒 Security Features

- Password hashing with bcrypt
- JWT token authentication
- Protected API routes
- Input validation and sanitization
- CORS configuration
- Environment variable protection

## 🌟 Future Enhancements

- Payment gateway integration
- Real-time notifications
- Product reviews and ratings
- Wishlist functionality
- Advanced search filters
- Email verification
- Admin dashboard
- Inventory management

## 📞 Contact Information

**Student**: Ghufran Mahmood  
**Student ID**: 04072213004  
**Course**: CS457 - Web Application Frameworks  
**Email**: [student-email]  
**Semester**: Fall 2025  

## 📄 License

This project is created for educational purposes as part of the CS457 Web Application Frameworks course assignment.

---

**Note**: This is a student project demonstrating full-stack web development skills using the MERN stack. All features are implemented for educational purposes and to meet assignment requirements.
