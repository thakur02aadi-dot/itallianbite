import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Cart() {
  const { cart, increaseQty, decreaseQty, removeFromCart, getTotal } = useContext(CartContext);

  if (cart.length === 0) {
    return (
      <div className="pt-32 min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-orange-100 via-yellow-100 to-orange-200 animate-pulse">
        <h2 className="text-4xl font-bold mb-6 text-orange-800 drop-shadow-lg">Your Cart is Empty</h2>
        <img
          src="https://imgs.search.brave.com/4YHoFVwfNw0sudHJN56ACPebMriYQlCxCs3T9q4ucOs/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4z/ZC5pY29uc2NvdXQu/Y29tLzNkL3ByZW1p/dW0vdGh1bWIvZW1w/dHktY2FydC0zZC1p/Y29uLWRvd25sb2Fk/LWluLXBuZy1ibGVu/ZC1mYngtZ2x0Zi1m/aWxlLWZvcm1hdHMt/LW5vLXNob3BwaW5n/LWZvcmJpZGRlbi1w/cm9oaWJpdGlvbi1j/YW5jZWwtYnV5aW5n/LXN0YXRlLXBhY2st/c2VvLXdlYi1pY29u/cy02NjcyNTEwLnBu/Zz9mPXdlYnA" // Fun animated GIF
          alt="Empty Cart"
          className="w-72 h-72 mb-6"
        />
        <Link
          to="/products"
          className="bg-gradient-to-r from-orange-400 to-yellow-400 text-white px-6 py-3 rounded-xl shadow-lg hover:scale-110 transform transition duration-500"
        >
          Shop Products
        </Link>
      </div>
    );
  }

  return (
    <section className="pt-32 pb-24 min-h-screen bg-gradient-to-b from-[#FFF8F1] via-[#FFE6CC] to-[#FFDAB3] relative overflow-hidden">
      {/* Motion Background */}
      <motion.div
        className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-[#FFDAB3] via-[#FFF3E0] to-[#FFE6CC] opacity-30 animate-[gradientShift_15s_linear_infinite] -z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      <div className="container mx-auto px-4 relative z-10">
        <h1 className="text-4xl font-extrabold mb-12 text-center text-[#1F2937] drop-shadow-lg">Your Cart</h1>

        <div className="flex flex-col gap-10">
          {cart.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white shadow-2xl rounded-3xl flex flex-col md:flex-row items-center gap-6 p-8 hover:scale-105 hover:shadow-3xl transition-transform duration-500"
            >
              <motion.img
                src={item.image}
                alt={item.name}
                className="w-full md:w-1/4 h-64 object-cover rounded-xl shadow-lg"
                whileHover={{ scale: 1.05 }}
              />

              <div className="flex-1 space-y-4">
                <h2 className="text-2xl font-semibold text-gray-800">{item.name}</h2>
                <p className="text-gradient bg-clip-text text-transparent font-bold text-lg from-orange-400 to-yellow-500 bg-gradient-to-r">
                  ₹{item.price}
                  {item.sizePrice > 0 && ` + ₹${item.sizePrice} (size)`}
                  {item.toppingsPrice > 0 && ` + ₹${item.toppingsPrice} (toppings)`}
                </p>

                {/* Selected options */}
                <div className="space-y-1 text-sm text-gray-600">
                  {item.selectedSize && (
                    <p>
                      <span className="font-medium">{item.selectedSize.name}</span>
                      {item.selectedSize.price > 0 && ` (+₹${item.selectedSize.price})`}
                    </p>
                  )}
                  {item.selectedToppings && item.selectedToppings.length > 0 && (
                    <div>
                      <p className="font-medium">Toppings:</p>
                      <ul className="list-disc list-inside ml-2">
                        {item.selectedToppings.map((topping, index) => (
                          <li key={index}>
                            {topping.name} (+₹{topping.price})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-4 mt-2">
                  <button
                    onClick={() => decreaseQty(item.id)}
                    className="bg-gradient-to-r from-yellow-300 to-orange-400 hover:from-orange-400 hover:to-yellow-300 px-5 py-2 rounded-lg shadow-lg font-semibold transition-all duration-300 hover:scale-110"
                  >
                    -
                  </button>
                  <span className="font-semibold text-lg">{item.quantity}</span>
                  <button
                    onClick={() => increaseQty(item.id)}
                    className="bg-gradient-to-r from-yellow-300 to-orange-400 hover:from-orange-400 hover:to-yellow-300 px-5 py-2 rounded-lg shadow-lg font-semibold transition-all duration-300 hover:scale-110"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex flex-col items-end gap-4">
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="bg-red-500 text-white px-6 py-3 rounded-2xl shadow-md hover:bg-red-600 hover:scale-105 transition-all duration-300"
                >
                  Remove
                </button>
                <p className="font-bold text-lg text-gray-800">
                  Subtotal: ₹{(item.price + (item.sizePrice || 0) + (item.toppingsPrice || 0)) * item.quantity}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 bg-white p-8 rounded-3xl shadow-xl max-w-2xl mx-auto w-full">
          <div className="flex justify-between items-center mb-8">
            <h3 className="text-2xl font-bold text-gray-800">Order Summary</h3>
            <span className="text-xl font-semibold text-orange-600">
              ₹{getTotal().toFixed(2)}
            </span>
          </div>
          
          <div className="space-y-4">
            <Link
              to="/checkout"
              className="block w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white text-center font-bold py-4 px-6 rounded-xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              Proceed to Checkout
            </Link>
            
            <Link
              to="/products"
              className="block w-full text-center text-orange-600 hover:text-orange-700 font-medium py-3 px-6 border-2 border-orange-500 rounded-xl hover:bg-orange-50 transition-colors duration-300"
            >
              Continue Shopping
            </Link>
          </div>
          
          <p className="text-sm text-gray-500 mt-4 text-center">
            Secure Checkout • No Hidden Fees
          </p>
        </div>
      </div>

      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-[gradientShift_15s_linear_infinite] {
            background-size: 200% 200%;
            animation: gradientShift 15s linear infinite;
          }
        `}
      </style>
    </section>
  );
}
