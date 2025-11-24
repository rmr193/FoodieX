import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { user, logout, isAuthenticated, isAdmin } = useAuth();
  const { getCartItemsCount } = useCart();
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMobileMenuOpen(false);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-primary-600" onClick={closeMobileMenu}>
            FoodieX
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              className="text-gray-700 hover:text-primary-600 transition"
            >
              Home
            </Link>
            <Link
              to="/menu"
              className="text-gray-700 hover:text-primary-600 transition"
            >
              Menu
            </Link>

            {isAuthenticated ? (
              <>
                {!isAdmin && (
                  <Link
                    to="/cart"
                    className="relative text-gray-700 hover:text-primary-600 transition"
                  >
                    Cart
                    {getCartItemsCount() > 0 && (
                      <span className="absolute -top-2 -right-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                        {getCartItemsCount()}
                      </span>
                    )}
                  </Link>
                )}
                <Link
                  to={isAdmin ? '/admin/dashboard' : '/profile'}
                  className="text-gray-700 hover:text-primary-600 transition"
                >
                  {isAdmin ? 'Dashboard' : 'Profile'}
                </Link>
                <button
                  onClick={handleLogout}
                  className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-gray-700 hover:text-primary-600 transition"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-gray-700 hover:text-primary-600 focus:outline-none"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden pb-4 border-t border-gray-200">
            <div className="flex flex-col space-y-3 pt-4">
              <Link
                to="/"
                className="text-gray-700 hover:text-primary-600 transition px-2 py-2"
                onClick={closeMobileMenu}
              >
                Home
              </Link>
              <Link
                to="/menu"
                className="text-gray-700 hover:text-primary-600 transition px-2 py-2"
                onClick={closeMobileMenu}
              >
                Menu
              </Link>

              {isAuthenticated ? (
                <>
                  {!isAdmin && (
                    <Link
                      to="/cart"
                      className="relative text-gray-700 hover:text-primary-600 transition px-2 py-2 flex items-center"
                      onClick={closeMobileMenu}
                    >
                      Cart
                      {getCartItemsCount() > 0 && (
                        <span className="ml-2 bg-primary-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                          {getCartItemsCount()}
                        </span>
                      )}
                    </Link>
                  )}
                  <Link
                    to={isAdmin ? '/admin/dashboard' : '/profile'}
                    className="text-gray-700 hover:text-primary-600 transition px-2 py-2"
                    onClick={closeMobileMenu}
                  >
                    {isAdmin ? 'Dashboard' : 'Profile'}
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition text-left"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="text-gray-700 hover:text-primary-600 transition px-2 py-2"
                    onClick={closeMobileMenu}
                  >
                    Login
                  </Link>
                  <Link
                    to="/register"
                    className="bg-primary-600 text-white px-4 py-2 rounded hover:bg-primary-700 transition text-center"
                    onClick={closeMobileMenu}
                  >
                    Register
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
