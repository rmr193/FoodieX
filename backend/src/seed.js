import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Category from './models/Category.js';
import MenuItem from './models/MenuItem.js';
import User from './models/User.js';
import connectDB from './config/database.js';

dotenv.config();

const seedData = async () => {
    try {
        await connectDB();

        // Clear existing data
        await Category.deleteMany({});
        await MenuItem.deleteMany({});
        await User.deleteMany({});

        // Create admin user
        await User.create({
            name: 'Admin',
            email: 'admin@foodiex.com',
            password: 'admin123',
            role: 'admin',
            phone: '1234567890'
        });

        console.log('Admin user created: admin@foodiex.com / admin123');

        const categories = await Category.insertMany([
            {
                name: 'Burgers',
                description: 'Juicy and delicious burgers',
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fHww'
            },
            {
                name: 'Pizza',
                description: 'Cheesy goodness',
                image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8cGl6emF8ZW58MHx8MHx8fDA%3D'
            },
            {
                name: 'Drinks',
                description: 'Refreshing beverages',
                image: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8ZHJpbmt8ZW58MHx8MHx8fDA%3D'
            },
            {
                name: 'Pasta',
                description: 'Italian pasta dishes',
                image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&auto=format&fit=crop&q=60'
            },
            {
                name: 'Desserts',
                description: 'Sweet treats',
                image: 'https://images.unsplash.com/photo-1551024506-0bccd828d307?w=500&auto=format&fit=crop&q=60'
            },
            {
                name: 'Sandwiches',
                description: 'Fresh sandwiches',
                image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60'
            }
        ]);

        const burgers = categories[0];
        const pizza = categories[1];
        const drinks = categories[2];
        const pasta = categories[3];
        const desserts = categories[4];
        const sandwiches = categories[5];

        await MenuItem.insertMany([
            {
                name: 'Classic Cheeseburger',
                description: 'Beef patty with cheddar cheese, lettuce, tomato, and onion',
                price: 12.99,
                category: burgers._id,
                image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8YnVyZ2VyfGVufDB8fDB8fHww',
                featured: true
            },
            {
                name: 'Bacon Burger',
                description: 'Beef patty with crispy bacon and BBQ sauce',
                price: 14.99,
                category: burgers._id,
                image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8YnVyZ2VyfGVufDB8fDB8fHww',
                featured: true
            },
            {
                name: 'Margherita Pizza',
                description: 'Tomato sauce, mozzarella, and fresh basil',
                price: 10.99,
                category: pizza._id,
                image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8cGl6emF8ZW58MHx8MHx8fDA%3D',
                featured: true
            },
            {
                name: 'Pepperoni Pizza',
                description: 'Classic pepperoni pizza',
                price: 12.99,
                category: pizza._id,
                image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBpenphfGVufDB8fDB8fHww',
                featured: true
            },
            {
                name: 'BBQ Chicken Pizza',
                description: 'Grilled chicken with BBQ sauce and red onions',
                price: 13.99,
                category: pizza._id,
                image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Spaghetti Carbonara',
                description: 'Creamy pasta with bacon and parmesan',
                price: 11.99,
                category: pasta._id,
                image: 'https://images.unsplash.com/photo-1612874742237-6526221588e3?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Penne Arrabbiata',
                description: 'Spicy tomato sauce with garlic and chili',
                price: 10.99,
                category: pasta._id,
                image: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Chocolate Lava Cake',
                description: 'Warm chocolate cake with molten center',
                price: 6.99,
                category: desserts._id,
                image: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Tiramisu',
                description: 'Classic Italian coffee-flavored dessert',
                price: 7.99,
                category: desserts._id,
                image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Cheesecake',
                description: 'New York style cheesecake with berry compote',
                price: 7.49,
                category: desserts._id,
                image: 'https://images.unsplash.com/photo-1533134242820-b4f65b3e7e4c?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Club Sandwich',
                description: 'Triple-decker with turkey, bacon, lettuce, and tomato',
                price: 9.99,
                category: sandwiches._id,
                image: 'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Grilled Chicken Sandwich',
                description: 'Marinated chicken breast with avocado and chipotle mayo',
                price: 10.99,
                category: sandwiches._id,
                image: 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Fresh Lemonade',
                description: 'Freshly squeezed lemonade',
                price: 3.99,
                category: drinks._id,
                image: 'https://images.unsplash.com/photo-1523677011781-c91d1bbe2f9d?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Iced Coffee',
                description: 'Cold brew coffee with ice',
                price: 4.49,
                category: drinks._id,
                image: 'https://images.unsplash.com/photo-1517487881594-2787fef5ebf7?w=500&auto=format&fit=crop&q=60',
                featured: true
            },
            {
                name: 'Cola',
                description: 'Ice cold cola',
                price: 2.99,
                category: drinks._id,
                image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNvbGF8ZW58MHx8MHx8fDA%3D',
                featured: false
            }
        ]);

        console.log('Data Seeded Successfully');
        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
