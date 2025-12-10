import { useEffect, useState } from 'react';
import api from '../api';
import ProductCard from '../components/ProductCard';
import { Search, Filter, ShoppingBag, Star, Truck, Shield, RefreshCw, ChevronRight, Sparkles, Tag } from "lucide-react";
import { Link } from 'react-router-dom';

/**
 * Enhanced Home page for Kedame E-commerce
 */
function Home() {
  const [products, setProducts] = useState([]);
  const [displayedProducts, setDisplayedProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [categories, setCategories] = useState([
    'All', 'Electronics', 'Fashion', 'Home & Living', 'Beauty', 'Sports'
  ]);
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await api.get('/products');
        const allProducts = response.data;
        setProducts(allProducts);
        
        // Apply initial filtering
        const filtered = filterProducts(allProducts, '', 'All');
        setDisplayedProducts(filtered);
        
        // Select featured products (first 4 or based on rating)
        const featured = allProducts.slice(0, 4);
        setFeaturedProducts(featured);
      } catch (err) {
        setError(err.message || 'Failed to load products');
        console.error('Error fetching products:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter function
  const filterProducts = (productsList, searchTerm, category) => {
    let filtered = [...productsList];
    
    // Apply search filter
    if (searchTerm.trim() !== '') {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }
    
    // Apply category filter
    if (category !== 'All') {
      filtered = filtered.filter(p => {
        // Check if product has category property
        if (p.category) {
          return p.category.toLowerCase() === category.toLowerCase();
        }
        // Fallback: check if title contains category keyword
        return p.title.toLowerCase().includes(category.toLowerCase());
      });
    }
    
    return filtered;
  };

  // Filter products when search or category changes
  useEffect(() => {
    if (products.length > 0) {
      const filtered = filterProducts(products, search, selectedCategory);
      setDisplayedProducts(filtered);
    }
  }, [search, selectedCategory, products]);

  const stats = [
    { icon: <Truck className="h-6 w-6" />, label: "Free Shipping", value: "On orders over $50" },
    { icon: <Shield className="h-6 w-6" />, label: "Secure Payment", value: "100% secure" },
    { icon: <RefreshCw className="h-6 w-6" />, label: "Easy Returns", value: "30-day policy" },
    { icon: <Star className="h-6 w-6" />, label: "4.8/5 Rating", value: "Customer reviews" },
  ];

  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
  };

  const handleClearFilters = () => {
    setSearch('');
    setSelectedCategory('All');
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800">
      
      {/* ----------------- TOP NOTIFICATION BAR ----------------- */}
      <div className="bg-gradient-to-r from-[#628141] to-green-600 dark:from-green-900 dark:to-green-800 text-white py-2 px-4">
        <div className="container mx-auto text-center text-sm sm:text-base">
          <p>🎉 Free shipping on orders over $50 | Use code: <strong>KEDAME10</strong> for 10% off!</p>
        </div>
      </div>

      {/* ----------------- MAIN HERO SECTION ----------------- */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#628141]/10 to-green-600/10 dark:from-green-900/20 dark:to-green-800/20" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
          <div className="max-w-3xl">
            <span className="inline-flex items-center px-4 py-2 rounded-full bg-white/20 dark:bg-white/10 backdrop-blur-sm text-white text-sm font-semibold mb-6">
              <Sparkles className="h-4 w-4 mr-2" />
              New Season Collection
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 dark:text-white mb-6 leading-tight">
              Elevate Your <span className="text-[#628141] dark:text-green-400">Style</span> with Kedame
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl">
              Discover premium quality products that blend innovation with elegance. Your journey to exceptional shopping starts here.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/products"
                className="px-8 py-4 rounded-full bg-gradient-to-r from-[#628141] to-green-600 
                         text-white font-semibold hover:shadow-xl hover:scale-[1.02] 
                         transition-all duration-300 flex items-center group"
              >
                <ShoppingBag className="h-5 w-5 mr-2" />
                Shop Collection
                <ChevronRight className="h-5 w-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
              <button className="px-8 py-4 rounded-full border-2 border-gray-300 dark:border-gray-700 
                               text-gray-800 dark:text-white font-semibold hover:border-[#628141] 
                               hover:text-[#628141] dark:hover:text-green-400 transition-all duration-300">
                View Deals
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ----------------- STATS BAR ----------------- */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg border border-gray-100 dark:border-gray-700 
                       hover:shadow-xl hover:border-[#628141]/30 transition-all duration-300"
            >
              <div className="text-[#628141] dark:text-green-400 mb-3">
                {stat.icon}
              </div>
              <h3 className="font-bold text-gray-900 dark:text-white text-lg">{stat.label}</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">{stat.value}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ----------------- SEARCH & FILTER BAR ----------------- */}
      

      {/* ----------------- FEATURED PRODUCTS ----------------- */}
      <section className="container mx-auto px-4 mt-4 sm:px-6 lg:px-8 mb-16">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Featured Products
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Curated selection of our best-selling items
            </p>
          </div>
          <Link 
            to="/products"
            className="text-[#628141] dark:text-green-400 font-semibold hover:underline flex items-center"
          >
            View all
            <ChevronRight className="h-5 w-5 ml-1" />
          </Link>
        </div>
        
        {!loading && featuredProducts.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {featuredProducts.map((product) => (
              <div key={product.id} className="group relative">
                <div className="absolute top-4 left-4 z-10">
                  <span className="px-3 py-1 bg-red-500 text-white text-xs font-bold rounded-full">
                    FEATURED
                  </span>
                </div>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}

        {/* Special Offer Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 dark:from-purple-800 dark:to-pink-800 
                       rounded-2xl p-8 text-white mb-12">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Tag className="h-6 w-6" />
                <span className="font-semibold">LIMITED TIME OFFER</span>
              </div>
              <h3 className="text-2xl font-bold mb-2">Get 25% Off on New Arrivals</h3>
              <p className="text-purple-100">Use code: KEDAME25 at checkout</p>
            </div>
            <button className="mt-4 md:mt-0 px-8 py-3 bg-white text-purple-600 font-bold rounded-full 
                             hover:bg-gray-100 transition-colors duration-300">
              Shop Now
            </button>
          </div>
        </div>
      </section>
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-16 mb-8">
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-100 dark:border-gray-700">
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Search Bar */}
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search products by name..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 rounded-xl 
                           bg-gray-50 dark:bg-gray-700 border border-gray-200 dark:border-gray-600
                           focus:outline-none focus:ring-2 focus:ring-[#628141] focus:border-transparent
                           dark:text-white placeholder-gray-500 dark:placeholder-gray-400
                           transition-all duration-300"
                />
                {search && (
                  <button 
                    onClick={() => setSearch('')}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    ✕
                  </button>
                )}
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-4">
              <Filter className="h-5 w-5 text-gray-600 dark:text-gray-400" />
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => handleCategoryClick(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-[#628141] to-green-600 text-white shadow-md'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Active Filters Info */}
          {(search || selectedCategory !== 'All') && (
            <div className="mt-4 flex items-center justify-between">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                <span className="font-medium">Active filters:</span>
                {search && <span className="ml-2 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 px-2 py-1 rounded">Search: "{search}"</span>}
                {selectedCategory !== 'All' && <span className="ml-2 bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-200 px-2 py-1 rounded">Category: {selectedCategory}</span>}
              </div>
              <button 
                onClick={handleClearFilters}
                className="text-sm text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-300 font-medium"
              >
                Clear all filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* ----------------- MAIN PRODUCTS GRID ----------------- */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">
              {selectedCategory === 'All' ? 'All Products' : selectedCategory}
            </h2>
            <p className="text-gray-500 dark:text-gray-400 mt-2">
              {search 
                ? `Showing ${displayedProducts.length} results for "${search}"`
                : `Found ${displayedProducts.length} products`
              }
            </p>
          </div>
          
          <div className="text-sm text-gray-600 dark:text-gray-400">
            {search || selectedCategory !== 'All' ? (
              <button 
                onClick={handleClearFilters}
                className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                         hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                Show all products
              </button>
            ) : null}
          </div>
        </div>

        {/* Loading State */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-md animate-pulse overflow-hidden">
                <div className="h-64 bg-gray-200 dark:bg-gray-700"></div>
                <div className="p-6 space-y-3">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full"></div>
                  <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
                </div>
              </div>
            ))}
          </div>
        ) : error ? (
          // Error State
          <div className="text-center py-16">
            <div className="max-w-md mx-auto">
              <div className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/10 dark:to-orange-900/10 
                            rounded-2xl p-8 border border-red-200 dark:border-red-800">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                  Unable to Load Products
                </h3>
                <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
                <button 
                  onClick={() => window.location.reload()}
                  className="px-6 py-3 bg-gradient-to-r from-[#628141] to-green-600 text-white rounded-full 
                           font-semibold hover:shadow-lg transition-all duration-300"
                >
                  Try Again
                </button>
              </div>
            </div>
          </div>
        ) : displayedProducts.length === 0 ? (
          // Empty State
          <div className="text-center py-20">
            <div className="max-w-md mx-auto">
              <div className="h-40 w-40 mx-auto mb-6 bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-800 dark:to-gray-900 
                            rounded-full flex items-center justify-center">
                <Search className="h-20 w-20 text-gray-400 dark:text-gray-600" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                No Products Found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-8">
                {search 
                  ? `No products match "${search}" in ${selectedCategory !== 'All' ? selectedCategory : 'all categories'}`
                  : `No products found in ${selectedCategory} category`
                }
              </p>
              <button 
                onClick={handleClearFilters}
                className="px-6 py-3 border-2 border-[#628141] text-[#628141] dark:text-green-400 
                         rounded-full font-semibold hover:bg-[#628141] hover:text-white 
                         dark:hover:bg-green-400 dark:hover:text-gray-900 transition-all duration-300"
              >
                Clear Filters
              </button>
            </div>
          </div>
        ) : (
          // Products Grid
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {displayedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>

      {/* ----------------- NEWSLETTER SECTION ----------------- */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20 mb-12">
        <div className="bg-gradient-to-r from-[#628141] to-green-600 dark:from-green-800 dark:to-green-900 
                       rounded-3xl p-12 text-center text-white">
          <h3 className="text-3xl font-bold mb-4">
            Stay in the Loop with Kedame
          </h3>
          <p className="text-green-100 dark:text-green-200 mb-8 max-w-2xl mx-auto">
            Subscribe to our newsletter for exclusive deals, new arrivals, and style tips delivered to your inbox.
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Your email address"
              className="flex-1 px-6 py-3 rounded-full text-gray-900 placeholder-gray-500 
                       focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-green-600"
            />
            <button className="px-8 py-3 bg-white text-green-700 font-bold rounded-full 
                             hover:bg-gray-100 hover:shadow-lg transition-all duration-300">
              Subscribe
            </button>
          </div>
          <p className="text-green-200 dark:text-green-300 text-sm mt-4">
            By subscribing, you agree to our Privacy Policy
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;