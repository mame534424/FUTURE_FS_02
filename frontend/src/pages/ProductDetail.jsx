import { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { useCart } from "../context/CartContext";
import { ShoppingCart, Heart, Star, Truck, Shield, RefreshCw, ChevronLeft, Package, Share2, Check } from 'lucide-react';
import ProductCard from '../components/ProductCard';

/**
 * Enhanced ProductDetail page component
 * Displays full product information with modern UI
 */
function ProductDetail() {
  const { addToCart } = useCart();
  const { id } = useParams();
  const navigate = useNavigate();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [isInWishlist, setIsInWishlist] = useState(false);
  const [addingToCart, setAddingToCart] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
        
        // Fetch related products
        const relatedResponse = await api.get('/products');
        const related = relatedResponse.data
          .filter(p => p.id !== response.data.id && p.category === response.data.category)
          .slice(0, 4);
        setRelatedProducts(related);
      } catch (err) {
        setError(err.message || 'Failed to load product');
        console.error('Error fetching product:', err);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchProduct();
    }
  }, [id]);

  // Format price with currency
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 2,
    }).format(price);
  };

  // Placeholder image data URL
  const placeholderImage = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"%3E%3Crect fill="%23628141" width="800" height="600"/%3E%3Ctext fill="white" font-family="Arial" font-size="32" x="50%25" y="50%25" text-anchor="middle" dy=".3em"%3EProduct Image%3C/text%3E%3C/svg%3E';

  // Product images array (in real app, this would come from backend)
  const productImages = product?.images || [
    product?.image || placeholderImage,
    'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1572635196237-14b3f281503f?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1486401899868-0e435ed85128?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80'
  ];

  const handleAddToCart = () => {
    if (product.stock > 0) {
      setAddingToCart(true);
      // Add product with quantity
      for (let i = 0; i < quantity; i++) {
        addToCart(product);
      }
      
      // Show success animation
      setTimeout(() => {
        setAddingToCart(false);
      }, 1000);
    }
  };

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= product.stock) {
      setQuantity(newQuantity);
    }
  };

  const toggleWishlist = () => {
    setIsInWishlist(!isInWishlist);
  };

  const shareProduct = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        text: product.description,
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  const features = [
    { icon: <Truck className="h-5 w-5" />, text: "Free shipping on orders over $50" },
    { icon: <Package className="h-5 w-5" />, text: "Easy returns within 30 days" },
    { icon: <Shield className="h-5 w-5" />, text: "2-year warranty included" },
    { icon: <RefreshCw className="h-5 w-5" />, text: "30-day money back guarantee" },
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-8">
        <div className="container mx-auto px-4">
          {/* Loading skeleton */}
          <div className="max-w-7xl mx-auto">
            <div className="animate-pulse">
              {/* Breadcrumb skeleton */}
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-64 mb-8"></div>
              
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Image gallery skeleton */}
                <div>
                  <div className="h-96 bg-gray-200 dark:bg-gray-700 rounded-2xl mb-4"></div>
                  <div className="flex gap-4">
                    {[...Array(4)].map((_, i) => (
                      <div key={i} className="h-20 w-20 bg-gray-200 dark:bg-gray-700 rounded-lg"></div>
                    ))}
                  </div>
                </div>
                
                {/* Product info skeleton */}
                <div className="space-y-6">
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                  <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
                  <div className="h-32 bg-gray-200 dark:bg-gray-700 rounded"></div>
                  <div className="h-12 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                  <div className="h-14 bg-gray-200 dark:bg-gray-700 rounded"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 text-center">
            <div className="w-20 h-20 mx-auto mb-6 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-red-600 dark:text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Product Not Found</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-gradient-to-r from-[#628141] to-green-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all duration-300"
              >
                Browse Products
              </button>
              <button
                onClick={() => window.location.reload()}
                className="px-6 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      {/* Breadcrumb */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-100 dark:border-gray-700">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center text-sm text-gray-600 dark:text-gray-400">
            <Link to="/" className="hover:text-[#628141] dark:hover:text-green-400 transition-colors">
              Home
            </Link>
            <ChevronLeft className="h-4 w-4 mx-2 rotate-180" />
            <Link to="/products" className="hover:text-[#628141] dark:hover:text-green-400 transition-colors">
              Products
            </Link>
            <ChevronLeft className="h-4 w-4 mx-2 rotate-180" />
            {product.category && (
              <>
                <Link 
                  to={`/products?category=${product.category}`}
                  className="hover:text-[#628141] dark:hover:text-green-400 transition-colors"
                >
                  {product.category}
                </Link>
                <ChevronLeft className="h-4 w-4 mx-2 rotate-180" />
              </>
            )}
            <span className="font-medium text-gray-900 dark:text-white truncate">
              {product.title}
            </span>
          </div>
        </div>
      </div>

      {/* Main Product Section */}
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Product Images */}
            <div>
              <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-4 mb-4">
                <div className="relative h-96 rounded-xl overflow-hidden">
                  <img
                    src={productImages[selectedImage]}
                    alt={product.title}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.src = placeholderImage;
                    }}
                  />
                  {product.stock === 0 && (
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded-full">
                        Out of Stock
                      </span>
                    </div>
                  )}
                  {product.stock > 0 && product.stock < 10 && (
                    <div className="absolute top-4 left-4">
                      <span className="px-4 py-2 bg-orange-500 text-white text-sm font-bold rounded-full">
                        Only {product.stock} left
                      </span>
                    </div>
                  )}
                </div>
              </div>
              
              {/* Thumbnail Images */}
              <div className="flex gap-3 overflow-x-auto pb-2">
                {productImages.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === index
                        ? 'border-[#628141] dark:border-green-400 ring-2 ring-[#628141]/20 dark:ring-green-400/20'
                        : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                    }`}
                  >
                    <img
                      src={img}
                      alt={`Product view ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="space-y-6">
              {/* Category and Actions */}
              <div className="flex items-start justify-between">
                <div>
                  {product.category && (
                    <span className="inline-block px-4 py-1.5 bg-[#628141]/10 dark:bg-green-400/10 text-[#628141] dark:text-green-400 rounded-full text-sm font-medium mb-3">
                      {product.category}
                    </span>
                  )}
                  <h1 className="text-3xl lg:text-4xl font-bold text-gray-900 dark:text-white mt-2">
                    {product.title}
                  </h1>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={toggleWishlist}
                    className={`p-3 rounded-full transition-all duration-300 ${
                      isInWishlist
                        ? 'bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <Heart className={`h-5 w-5 ${isInWishlist ? 'fill-current' : ''}`} />
                  </button>
                  <button
                    onClick={shareProduct}
                    className="p-3 rounded-full bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                  >
                    <Share2 className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Rating and Reviews */}
              <div className="flex items-center gap-4">
                {product.rating && (
                  <>
                    <div className="flex items-center gap-2">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-5 w-5 ${
                              i < Math.floor(product.rating)
                                ? 'text-yellow-400 fill-current'
                                : 'text-gray-300 dark:text-gray-600'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-lg font-bold text-gray-900 dark:text-white">
                        {product.rating}
                      </span>
                    </div>
                    <span className="text-gray-400">•</span>
                  </>
                )}
                <span className="text-gray-600 dark:text-gray-400">
                  {product.stock} units available
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-[#628141] dark:text-green-400">
                  {formatPrice(product.price)}
                </span>
                {product.originalPrice && (
                  <span className="text-xl text-gray-500 dark:text-gray-400 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="px-3 py-1 bg-red-100 dark:bg-red-900 text-red-800 dark:text-red-200 rounded-full text-sm font-bold">
                    Save {Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              {/* Description */}
              <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Description</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
                  {product.description || 'No description available.'}
                </p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-2 gap-3">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
                    <div className="text-[#628141] dark:text-green-400">
                      {feature.icon}
                    </div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{feature.text}</span>
                  </div>
                ))}
              </div>

              {/* Add to Cart Section */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
                <div className="flex flex-col sm:flex-row items-center gap-4">
                  {/* Quantity Selector */}
                  <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded-lg">
                    <button
                      onClick={() => handleQuantityChange(-1)}
                      disabled={quantity <= 1}
                      className="px-4 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      −
                    </button>
                    <span className="px-4 py-3 text-lg font-semibold text-gray-900 dark:text-white min-w-[60px] text-center">
                      {quantity}
                    </span>
                    <button
                      onClick={() => handleQuantityChange(1)}
                      disabled={quantity >= product.stock}
                      className="px-4 py-3 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    >
                      +
                    </button>
                  </div>

                  {/* Add to Cart Button */}
                  <button
                    onClick={handleAddToCart}
                    disabled={product.stock === 0 || addingToCart}
                    className={`flex-1 w-full sm:w-auto py-4 px-8 rounded-lg font-bold text-lg transition-all duration-300 flex items-center justify-center gap-3 ${
                      product.stock === 0
                        ? 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
                        : 'bg-gradient-to-r from-[#628141] to-green-600 hover:from-green-700 hover:to-green-800 text-white shadow-lg hover:shadow-xl transform hover:-translate-y-0.5'
                    }`}
                  >
                    {addingToCart ? (
                      <>
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                        Adding...
                      </>
                    ) : product.stock === 0 ? (
                      'Out of Stock'
                    ) : (
                      <>
                        <ShoppingCart className="h-5 w-5" />
                        Add to Cart • {formatPrice(product.price * quantity)}
                      </>
                    )}
                  </button>
                </div>
                
                {/* Stock Info */}
                <div className="mt-4 text-center">
                  {product.stock > 0 && product.stock < 20 && (
                    <p className="text-sm text-orange-600 dark:text-orange-400">
                      🔥 Only {product.stock} left in stock — order soon!
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-16">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Related Products</h2>
                  <p className="text-gray-600 dark:text-gray-400 mt-2">
                    Customers also bought these items
                  </p>
                </div>
                <Link
                  to={`/products?category=${product.category}`}
                  className="text-[#628141] dark:text-green-400 font-semibold hover:underline flex items-center"
                >
                  View all in {product.category}
                  <ChevronLeft className="h-5 w-5 ml-1 rotate-180" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {relatedProducts.map((relatedProduct) => (
                  <ProductCard key={relatedProduct.id} product={relatedProduct} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;