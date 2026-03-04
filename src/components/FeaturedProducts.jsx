import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { products } from "../data/products";
import { CartContext } from "../context/CartContext";

export default function FeaturedProducts() {
  const { addToCart } = useContext(CartContext);

  // Take first 3 products as featured
  const featured = products.slice(0, 3);

  return (
    <section className="py-16 bg-[#FFF8F1]">
      <div className="container mx-auto px-4">
        <h2 className="text-4xl font-bold mb-12 text-center text-[#1F2937]">
          Featured Products
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {featured.map((product) => (
            <div
              key={product.id}
              className="bg-white shadow-xl rounded-xl overflow-hidden transform hover:-translate-y-3 hover:shadow-2xl transition-all duration-500"
            >
              <Link to={`/products/${product.id}`}>
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-56 object-cover"
                />
                <div className="p-4">
                  <h3 className="text-2xl font-semibold mb-2">{product.name}</h3>
                  <p className="text-[#F97316] font-bold text-lg">₹{product.price}</p>
                </div>
              </Link>
              <div className="p-4 border-t flex justify-between gap-2">
                <button
                  onClick={() => addToCart(product)}
                  className="flex-1 bg-[#FBBF24] text-[#1F2937] py-2 rounded-lg hover:bg-[#F97316] hover:text-white transition duration-300"
                >
                  Add to Cart
                </button>
                <Link
                  to={`/products/${product.id}`}
                  className="px-4 py-2 border rounded-lg hover:bg-[#FBBF24] hover:text-[#1F2937] transition duration-300"
                >
                  View
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
