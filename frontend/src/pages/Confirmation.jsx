import { Link } from "react-router-dom";
import { useParams } from "react-router";
import { CheckCircle, Package, Truck, Clock, Home, Download, Share2 } from "lucide-react";

function Confirmation() {
  const { id } = useParams();
  
  // Generate a realistic order number if none provided
  const orderNumber = id || `KDM-${Date.now().toString().slice(-8)}`;
  const estimatedDelivery = new Date();
  estimatedDelivery.setDate(estimatedDelivery.getDate() + 3);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-800 py-12">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto">
          {/* Success Animation */}
          <div className="flex justify-center mb-8">
            <div className="relative">
              <div className="w-32 h-32 bg-gradient-to-r from-green-100 to-emerald-100 dark:from-green-900/30 dark:to-emerald-900/30 rounded-full flex items-center justify-center">
                <CheckCircle className="h-20 w-20 text-[#628141] dark:text-green-400 animate-pulse" />
              </div>
              <div className="absolute inset-0 rounded-full border-4 border-green-200 dark:border-green-700 animate-ping opacity-20"></div>
            </div>
          </div>

          {/* Main Message */}
          <div className="text-center mb-10">
            <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
              Order Confirmed! 🎉
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
              Thank you for shopping with Kedame. Your order is being processed.
            </p>
          </div>

          {/* Order Summary Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8 mb-8">
            {/* Order ID */}
            <div className="text-center mb-8">
              <div className="inline-block px-6 py-3 bg-[#628141]/10 dark:bg-green-400/10 rounded-full mb-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Order Number</p>
                <p className="text-2xl font-bold text-[#628141] dark:text-green-400 tracking-wider">
                  {orderNumber}
                </p>
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                We've sent a confirmation email with your order details.
              </p>
            </div>

            {/* Order Status Timeline */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
              <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-xl">
                <div className="w-12 h-12 mx-auto mb-3 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                  <Package className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">Order Placed</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Just now</p>
              </div>
              
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">Processing</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">Within 24 hours</p>
              </div>
              
              <div className="text-center p-4 bg-gray-50 dark:bg-gray-800/50 rounded-xl">
                <div className="w-12 h-12 mx-auto mb-3 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                  <Truck className="h-6 w-6 text-gray-500 dark:text-gray-400" />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-1">Delivery</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {estimatedDelivery.toLocaleDateString('en-US', { 
                    weekday: 'long', 
                    month: 'short', 
                    day: 'numeric' 
                  })}
                </p>
              </div>
            </div>

            {/* Next Steps */}
            <div className="border-t border-gray-200 dark:border-gray-700 pt-8">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4 text-center">
                What happens next?
              </h3>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Order Updates</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    You'll receive email and SMS updates about your order status.
                  </p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                  <h4 className="font-semibold text-gray-900 dark:text-white mb-2">Need Help?</h4>
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Contact our support team at support@kedame.com for any questions.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="px-8 py-3 bg-gradient-to-r from-[#628141] to-green-600 text-white rounded-lg font-semibold 
                       hover:from-green-700 hover:to-green-800 hover:shadow-lg transition-all duration-300
                       flex items-center justify-center gap-2"
            >
              <Home className="h-5 w-5" />
              Continue Shopping
            </Link>
            
            <button className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 
                          rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors
                          flex items-center justify-center gap-2">
              <Download className="h-5 w-5" />
              Download Invoice
            </button>
            
            <button className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 
                          rounded-lg font-semibold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors
                          flex items-center justify-center gap-2">
              <Share2 className="h-5 w-5" />
              Share Order
            </button>
          </div>

          {/* Footer Note */}
          <div className="text-center mt-10">
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              Have questions about your order? <br />
              Email us at <span className="text-[#628141] dark:text-green-400">support@kedame.com</span> or call <span className="font-medium">1-800-KEDAME</span>
            </p>
            <div className="mt-6 flex items-center justify-center gap-4">
              <span className="text-xs text-gray-400">Secure Payment</span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-400">SSL Encrypted</span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-400">30-Day Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Confirmation;