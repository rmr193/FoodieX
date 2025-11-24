const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white mt-auto">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">FoodieX</h3>
            <p className="text-gray-400">
              Your favorite restaurant ordering system. Order delicious food
              with ease.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a href="/menu" className="hover:text-white transition">
                  Menu
                </a>
              </li>
              <li>
                <a href="/profile" className="hover:text-white transition">
                  My Orders
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact</h4>
            <p className="text-gray-400">Email: info@foodiex.com</p>
            <p className="text-gray-400">Phone: +1 234 567 8900</p>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2024 FoodieX. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

