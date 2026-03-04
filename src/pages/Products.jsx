import React from "react";
import { Link } from "react-router-dom";
import categories from "../data/products";

// Category icons mapping (images stored in public/images)
const categoryIcons = {
  "Special Combos": "/images/special-combos.png",
  "Classic Pizzas": "/images/classic-pizza.png",
  "Makhani Pizzas (Flavours of India)": "/images/makhani-pizza.png",
  "Loaded Pizzas": "/images/loaded-pizza.png",
  "Tandoori Tadka Flavours of India": "/images/tandoori.png",
  "Burgers & Pasta": "/images/burger-pasta.png",
  "Garlic Breads & Panini Rolls": "/images/garlic-bread.png",
  "Side Orders": "/images/side-orders.png",
  "Desserts": "/images/ice-cream.png",
  "Beverages": "/images/shakes.png",
};

export default function Products() {
  return (
    <section
      className="pt-28 pb-16 bg-gradient-to-b from-[#FFF8E7] via-[#FFECD1] to-[#FFF6ED] min-h-screen"
    >
      <div className="container mx-auto px-4">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-orange-600 mb-3">
            Our Menu
          </h1>
          <p className="text-lg text-gray-700 max-w-xl mx-auto">
            Explore our mouth-watering categories and find your perfect treat
          </p>
          <div className="w-24 h-1 bg-orange-500 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/category/${encodeURIComponent(category.name)}`}
              className="group relative block rounded-xl overflow-hidden shadow-md hover:shadow-2xl hover:ring-2 hover:ring-orange-300 transition-all duration-300 transform hover:-translate-y-2 bg-white"
            >
              {/* Background Image */}
              <img
                src={categoryIcons[category.name] || "/images/default.png"}
                alt={category.name}
                className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
              />

              {/* Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent"></div>

              {/* Text Overlay */}
              <div className="absolute inset-0 flex flex-col items-center justify-end text-center text-white pb-6 px-4">
                <h2 className="text-2xl font-bold mb-1 group-hover:text-orange-300 transition-colors">
                  {category.name}
                </h2>
                <p className="text-sm opacity-90">
                  {category.subcategories.length}{" "}
                  {category.subcategories.length === 1 ? "collection" : "collections"} •{" "}
                  {category.subcategories.reduce(
                    (acc, curr) => acc + curr.products.length,
                    0
                  )} items
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
