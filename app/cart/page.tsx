export default function CartPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white flex flex-col items-center justify-center p-8">
      <div className="bg-gray-800/60 backdrop-blur-xl rounded-2xl shadow-2xl p-10 w-full max-w-md border border-gray-700">
        <h1 className="text-4xl font-extrabold mb-6 text-center text-amber-400">
          🛒 Your Cart
        </h1>

        <div className="flex flex-col items-center text-center space-y-4">
          <p className="text-gray-300 text-lg">
            No items in your cart yet
          </p>
          <span className="text-3xl">☕</span>

          <button className="mt-6 px-6 py-3 bg-amber-500 hover:bg-amber-600 text-black font-semibold rounded-full transition-all duration-300 shadow-lg">
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}
