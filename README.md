# FoodieX - Restaurant Ordering System

A modern, full-stack restaurant ordering system built with React, Node.js, Express, and MongoDB.

## Features

- 🍕 **Browse Menu** - View delicious food items with images and descriptions
- 🛒 **Shopping Cart** - Add items to cart and manage orders
- 👤 **User Authentication** - Register and login for customers
- 🔐 **Admin Panel** - Manage menu items, categories, and orders
- 📱 **Responsive Design** - Works perfectly on mobile, tablet, and desktop
- 🎨 **Modern UI** - Beautiful gradient backgrounds with floating food images
- ⚡ **Real-time Updates** - Fast and responsive user experience

## Tech Stack

### Frontend
- React 18
- React Router DOM
- Tailwind CSS
- Vite
- Axios
- React Hot Toast

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- bcrypt for password hashing

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/nanitex-official/FoodieX.git
   cd FoodieX
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Set up Environment Variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://127.0.0.1:27017/foodiex
   JWT_SECRET=your_jwt_secret_key_here
   ```

5. **Start MongoDB**
   ```bash
   # If using local MongoDB
   mongod --dbpath "./backend/data/db" --port 27017
   ```

6. **Seed the Database**
   ```bash
   cd backend
   node src/seed.js
   ```

7. **Run the Application**

   **Backend** (in backend directory):
   ```bash
   npm run dev
   ```

   **Frontend** (in frontend directory):
   ```bash
   npm run dev
   ```

8. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Admin Access

- **Email**: admin@foodiex.com
- **Password**: admin123

## Project Structure

```
FoodieX/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── seed.js
│   │   └── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── admin/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Features in Detail

### Customer Features
- Browse featured items on homepage
- View full menu with categories
- Search and filter menu items
- Add items to cart
- Checkout and place orders
- View order history
- Update profile information

### Admin Features
- Dashboard with statistics
- Manage menu items (Create, Read, Update, Delete)
- Manage categories
- View and update order status
- System settings

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Menu Items
- `GET /api/menu` - Get all menu items
- `GET /api/menu/:id` - Get single menu item
- `POST /api/menu` - Create menu item (Admin)
- `PUT /api/menu/:id` - Update menu item (Admin)
- `DELETE /api/menu/:id` - Delete menu item (Admin)

### Categories
- `GET /api/categories` - Get all categories
- `POST /api/categories` - Create category (Admin)
- `PUT /api/categories/:id` - Update category (Admin)
- `DELETE /api/categories/:id` - Delete category (Admin)

### Orders
- `GET /api/orders` - Get user orders
- `POST /api/orders` - Create new order
- `GET /api/orders/:id` - Get order details
- `PUT /api/orders/:id` - Update order status (Admin)

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

Created by Nanitex Official

## Acknowledgments

- Food images from Unsplash
- Icons from Heroicons
- Inspired by modern food delivery applications
