import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMenuItems } from '../services/menuService';
import { getCategories } from '../services/categoryService';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';

const Menu = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [items, cats] = await Promise.all([
          getMenuItems({ available: true }),
          getCategories(),
        ]);
        setMenuItems(items);
        setCategories(cats);
      } catch (error) {
        toast.error('Failed to load menu');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  useEffect(() => {
    const fetchFiltered = async () => {
      try {
        setLoading(true);
        const filters = { available: true };
        if (selectedCategory) filters.category = selectedCategory;
        const items = await getMenuItems(filters);
        setMenuItems(items);
      } catch (error) {
        toast.error('Failed to filter menu');
      } finally {
        setLoading(false);
      }
    };
    fetchFiltered();
  }, [selectedCategory]);

  const handleAddToCart = (item) => {
    addToCart(item);
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center">Our Menu</h1>

      {/* Category Filter */}
      <div className="mb-8 flex flex-wrap gap-4 justify-center">
        <button
          onClick={() => setSelectedCategory('')}
          className={`px-6 py-2 rounded-lg transition ${
            selectedCategory === ''
              ? 'bg-primary-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          All
        </button>
        {categories.map((cat) => (
          <button
            key={cat._id}
            onClick={() => setSelectedCategory(cat._id)}
            className={`px-6 py-2 rounded-lg transition ${
              selectedCategory === cat._id
                ? 'bg-primary-600 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            {cat.name}
          </button>
        ))}
      </div>

      {/* Menu Items Grid */}
      {loading ? (
        <div className="flex justify-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600"></div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {menuItems.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <Link to={`/menu/${item._id}`}>
                <div className="h-48 bg-gray-200 flex items-center justify-center">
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
              </Link>
              <div className="p-4">
                <Link to={`/menu/${item._id}`}>
                  <h3 className="text-xl font-semibold mb-2 hover:text-primary-600 transition">
                    {item.name}
                  </h3>
                </Link>
                <p className="text-gray-600 mb-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <p className="text-2xl font-bold text-primary-600">
                    ${item.price.toFixed(2)}
                  </p>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && menuItems.length === 0 && (
        <p className="text-center text-gray-500 py-12">
          No items available in this category
        </p>
      )}
    </div>
  );
};

export default Menu;

