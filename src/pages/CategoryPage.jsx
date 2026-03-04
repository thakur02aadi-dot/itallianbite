import React from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { FaChevronLeft } from "react-icons/fa";
import categories from "../data/products";

// Subcategory icons mapping
const subcategoryIcons = {
  "Family Combos": "👨‍👩‍👧‍👦",
  "Pizza Combos": "🍕",
  "Burger Combos": "🍔",
  "Veg Pizzas": "🥬",
  "Makhani Specials": "🇮🇳",
  "Veg Loaded": "🌟",
  "Tandoori Specials": "🔥",
  "Burgers": "🍔",
  "Pasta": "🍝",
  "Garlic Breads": "🍞",
  "Panini Rolls": "🥪",
  "Fries": "🍟",
  "Tacos": "🌮",
  "Shakes": "🥤",
  "Cups & Cakes": "🍰",
  "Toppings": "🧀"
};

export default function CategoryPage() {
  const { categoryName } = useParams();
  const navigate = useNavigate();
  const category = categories.find(cat => cat.name === decodeURIComponent(categoryName));

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Category not found</h2>
          <button
            onClick={() => navigate('/products')}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Back to Menu
          </button>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-orange-600 hover:text-orange-700 mb-6 transition-colors"
        >
          <FaChevronLeft className="w-4 h-4 mr-1" />
          Back to Categories
        </button>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{category.name}</h1>
          <p className="text-lg text-gray-600">Choose a collection to explore</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {category.subcategories.map((subcategory) => (
            <Link
              key={subcategory.name}
              to={`/subcategory/${encodeURIComponent(category.name)}/${encodeURIComponent(subcategory.name)}`}
              className="group block bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
            >
              <div className="p-6 text-center">
                <div className="text-5xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {subcategoryIcons[subcategory.name] || "🍽️"}
                </div>
                <h2 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-orange-600 transition-colors">
                  {subcategory.name}
                </h2>
                <p className="text-sm text-gray-500">
                  {subcategory.products.length} {subcategory.products.length === 1 ? 'item' : 'items'}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
