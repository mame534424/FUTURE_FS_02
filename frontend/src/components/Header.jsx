import { Link } from 'react-router-dom';
import DarkModeToggle from './DarkModeToggle';
import { useCart } from "../context/CartContext";




/**
 * Header component with brand logo, navigation, dark mode toggle, and cart icon placeholder
 */
function Header() {
  const { cart } = useCart();
  return (
    <header className="sticky top-0 z-50 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand Logo/Text */}

          <Link
            to="/"
            className="flex items-center space-x-2 focus:outline-none focus:ring-2 focus:ring-[#628141] focus:ring-offset-2 dark:focus:ring-offset-gray-900 rounded"
            aria-label="Kedame Home"
          >
            <span className="text-2xl font-bold text-[#628141] dark:text-green-400">
              Kedame
            </span>
          </Link>

          {/* Right side: Cart placeholder and Dark Mode Toggle */}
          <div className="flex items-center space-x-4">
            {/* Cart icon placeholder (for Part 3) */}
            <Link to="/cart" className="relative">
  <span className="text-xl">🛒</span>
  {cart.length > 0 && (
    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
      {cart.length}
    </span>
  )}
</Link>

            {/* <button
              aria-label="Shopping cart"
              className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors focus:outline-none focus:ring-2 focus:ring-[#628141] focus:ring-offset-2 dark:focus:ring-offset-gray-900"
            >
              <svg
                className="w-6 h-6 text-gray-700 dark:text-gray-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                />
              </svg>
            </button> */}

            {/* Dark Mode Toggle */}
            <DarkModeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;

