import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMenuItems } from '../services/menuService';
import toast from 'react-hot-toast';

const Home = () => {
  const [featuredItems, setFeaturedItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const items = await getMenuItems({ featured: true, available: true });
        setFeaturedItems(items.slice(0, 15));
      } catch (error) {
        toast.error('Failed to load featured items');
      } finally {
        setLoading(false);
      }
    };
    fetchFeatured();
  }, []);

  const backgroundFoodImages = [
    { url: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop', position: 'top-10 left-10', animation: 'float-slow' },
    { url: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=200&h=200&fit=crop', position: 'top-20 right-20', animation: 'float-medium' },
    { url: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=200&h=200&fit=crop', position: 'bottom-20 left-20', animation: 'float-fast' },
    { url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&h=200&fit=crop', position: 'bottom-10 right-10', animation: 'float-slow' },
    { url: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=200&h=200&fit=crop', position: 'top-1/2 left-5', animation: 'float-medium' },
    { url: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=200&h=200&fit=crop', position: 'top-1/3 right-5', animation: 'float-fast' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-primary-600 to-primary-800 text-white py-12 sm:py-16 md:py-20 overflow-hidden">
        {/* Floating Food Images Background */}
        <div className="absolute inset-0 pointer-events-none">
          {backgroundFoodImages.map((food, index) => (
            <div
              key={index}
              className={`absolute ${food.position} opacity-10 hidden md:block`}
            >
              <img
                src={food.url}
                alt="Food decoration"
                className={`w-24 h-24 lg:w-32 lg:h-32 object-cover rounded-full ${food.animation}`}
              />
            </div>
          ))}
        </div>

        {/* Hero Content */}
        <div className="container mx-auto px-4 text-center relative z-10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-3 sm:mb-4">Welcome to FoodieX</h1>
          <p className="text-base sm:text-lg md:text-xl mb-6 sm:mb-8">Delicious food delivered to your door</p>
          <Link
            to="/menu"
            className="bg-white text-primary-600 px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-gray-100 transition inline-block text-sm sm:text-base"
          >
            Order Now
          </Link>
        </div>
      </section>

      {/* Featured Items */}
      <section className="py-8 sm:py-12 md:py-16 container mx-auto px-4">
        <h2 className="text-2xl sm:text-3xl font-bold text-center mb-8 sm:mb-12">Featured Items</h2>
        {loading ? (
          <div className="flex justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 md:gap-8">
            {featuredItems.map((item) => (
              <Link
                key={item._id}
                to={`/menu/${item._id}`}
                className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
              >
                <div className="h-40 sm:h-48 bg-gray-200 flex items-center justify-center">
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                </div>
                <div className="p-3 sm:p-4">
                  <h3 className="text-lg sm:text-xl font-semibold mb-2">{item.name}</h3>
                  <p className="text-sm sm:text-base text-gray-600 mb-3 line-clamp-2">
                    {item.description}
                  </p>
                  <p className="text-xl sm:text-2xl font-bold text-primary-600">
                    ${item.price.toFixed(2)}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        )}
        {!loading && featuredItems.length === 0 && (
          <p className="text-center text-gray-500">No featured items available</p>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gray-100 py-12 sm:py-16">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold mb-3 sm:mb-4">Ready to order?</h2>
          <p className="text-sm sm:text-base text-gray-600 mb-6 sm:mb-8">
            Browse our full menu and place your order today!
          </p>
          <Link
            to="/menu"
            className="bg-primary-600 text-white px-6 sm:px-8 py-2 sm:py-3 rounded-lg font-semibold hover:bg-primary-700 transition inline-block text-sm sm:text-base"
          >
            View Full Menu
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
