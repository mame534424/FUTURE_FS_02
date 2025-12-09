import { Link } from 'react-router-dom';
import { useCart } from "../context/CartContext";
import { ShoppingCart, Heart, Star } from 'lucide-react';

/**
 * ProductCard component
 * Displays product information in a card format
 * Supports both grid and list view modes
 */
function ProductCard({ product, viewMode = 'grid' }) {
  const { addToCart } = useCart();
  
  // Format price with currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(price);
  };

  // Truncate description to a reasonable length
  const truncateDescription = (text, maxLength = 100) => {
    if (!text) return '';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  // Placeholder image data URL (small green square)
  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="400" height="300" viewBox="0 0 400 300"%3E%3Crect fill="%23628141" width="400" height="300"/%3E%3Ctext fill="white" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EProduct Image%3C/text%3E%3C/svg%3E';

  // Handle add to cart click
  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  // List View Layout
  if (viewMode === 'list') {
    return (
      <Link
        to={`/product/${product.id}`}
        className="group block bg-white dark:bg-gray-800 rounded-xl shadow-md hover:shadow-xl 
                 transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 
                 focus:outline-none focus:ring-2 focus:ring-[#628141] focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        aria-label={`View details for ${product.title}`}
      >
        <div className="flex flex-col md:flex-row">
          {/* Product Image */}
          <div className="md:w-1/3 lg:w-1/4 relative">
            <div className="w-full h-64 md:h-full bg-gray-100 dark:bg-gray-700 overflow-hidden">
              <img
                src={product.image || placeholderImage}
                alt={product.title || 'Product image'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = placeholderImage;
                }}
              />
              {/* Rating badge if available */}
              {product.rating && (
                <div className="absolute top-2 right-2 bg-white dark:bg-gray-800 px-2 py-1 rounded-full shadow-md flex items-center space-x-1">
                  <Star className="w-4 h-4 text-yellow-400 fill-current" />
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
                    {product.rating}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="flex-1 p-6">
            <div className="flex flex-col md:flex-row justify-between items-start mb-4">
              <div className="flex-1">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-[#628141] dark:group-hover:text-green-400 transition-colors">
                  {product.title || 'Untitled Product'}
                </h3>
                {product.category && (
                  <span className="inline-block px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 text-sm rounded-full mb-3">
                    {product.category}
                  </span>
                )}
              </div>
              
              <div className="flex items-center gap-4 mt-2 md:mt-0">
                <div className="text-2xl font-bold text-[#628141] dark:text-green-400">
                  {formatPrice(product.price || 0)}
                </div>
                <span
                  className={`text-xs px-3 py-1 rounded-full ${
                    product.stock > 0
                      ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                      : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
                  }`}
                >
                  {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
                </span>
              </div>
            </div>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6 line-clamp-2">
              {truncateDescription(product.description, 150)}
            </p>
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-4">
                {product.rating && (
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 text-yellow-400 fill-current" />
                    <span className="text-sm text-gray-600 dark:text-gray-400">
                      {product.rating} Rating
                    </span>
                  </div>
                )}
                <button className="p-2 text-gray-500 hover:text-red-500 transition-colors">
                  <Heart className="h-5 w-5" />
                </button>
              </div>
              
              <div className="flex gap-2">
                <button 
                  onClick={handleAddToCart}
                  disabled={product.stock <= 0}
                  className={`px-6 py-2 rounded-lg font-medium flex items-center transition-colors ${
                    product.stock > 0
                      ? 'bg-[#628141] text-white hover:bg-green-700'
                      : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <ShoppingCart className="h-4 w-4 mr-2" />
                  {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  // Grid View (default) - Your existing layout with minor improvements
  return (
    <Link
      to={`/product/${product.id}`}
      className="group block bg-white dark:bg-gray-800 rounded-lg shadow-md hover:shadow-xl 
               transition-all duration-300 overflow-hidden border border-gray-200 dark:border-gray-700 
               focus:outline-none focus:ring-2 focus:ring-[#628141] focus:ring-offset-2 dark:focus:ring-offset-gray-900"
      aria-label={`View details for ${product.title}`}
    >
      {/* Product Image */}
      <div className="relative w-full h-48 bg-gray-100 dark:bg-gray-700 overflow-hidden">
        <img
          src={product.image || placeholderImage}
          alt={product.title || 'Product image'}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = placeholderImage;
          }}
        />
        {/* Category badge */}
        {product.category && (
          <div className="absolute top-2 left-2">
            <span className="px-3 py-1 bg-white/90 dark:bg-gray-800/90 text-gray-600 dark:text-gray-400 text-xs rounded-full">
              {product.category}
            </span>
          </div>
        )}
        {/* Rating badge if available */}
        {product.rating && (
          <div className="absolute top-2 right-2 bg-white dark:bg-gray-800 px-2 py-1 rounded-full shadow-md flex items-center space-x-1">
            <Star className="w-4 h-4 text-yellow-400 fill-current" />
            <span className="text-xs font-semibold text-gray-700 dark:text-gray-300">
              {product.rating}
            </span>
          </div>
        )}
      </div>

      {/* Product Info */}
      <div className="p-4">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2 group-hover:text-[#628141] dark:group-hover:text-green-400 transition-colors">
            {product.title || 'Untitled Product'}
          </h3>
          <span
            className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ml-2 ${
              product.stock > 0
                ? 'bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200'
                : 'bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200'
            }`}
          >
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>
        
        <p className="text-sm text-gray-600 dark:text-gray-400 mb-3 line-clamp-2">
          {truncateDescription(product.description)}
        </p>
        
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold text-[#628141] dark:text-green-400">
              {formatPrice(product.price || 0)}
            </span>
            {product.originalPrice && (
              <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                {formatPrice(product.originalPrice)}
              </span>
            )}
          </div>
          
          {product.rating && (
            <div className="flex items-center gap-1">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="text-sm text-gray-600 dark:text-gray-400">
                {product.rating}
              </span>
            </div>
          )}
        </div>
        
        <button 
          onClick={handleAddToCart}
          disabled={product.stock <= 0}
          className={`w-full mt-4 py-2 rounded-lg font-medium shadow-sm transition-colors duration-300 
                   flex items-center justify-center group/btn ${
                     product.stock > 0
                       ? 'bg-[#628141] text-white hover:bg-green-700'
                       : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                   }`}
        >
          <ShoppingCart className={`h-4 w-4 mr-2 ${product.stock > 0 ? 'group-hover/btn:animate-bounce' : ''}`} />
          {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
        </button>
      </div>
    </Link>
  );
}

export default ProductCard;