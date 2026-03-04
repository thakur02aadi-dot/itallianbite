import React, { useState, useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import products from "../data/products";
import { toast } from "react-toastify";

export default function ProductDetail() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  const product = products.find((p) => p.id === parseInt(id));
  
  const [selectedSize, setSelectedSize] = useState(null);
  const [selectedToppings, setSelectedToppings] = useState([]);

  if (!product) {
    return <p className="text-center mt-10">Product not found!</p>;
  }

  const handleSizeSelect = (size) => {
    setSelectedSize(size);
  };

  const toggleTopping = (topping) => {
    setSelectedToppings(prev => 
      prev.some(t => t.name === topping.name)
        ? prev.filter(t => t.name !== topping.name)
        : [...prev, topping]
    );
  };

  const handleAddToCart = () => {
    if (!selectedSize && product.sizes) {
      toast.warn("Please select a size");
      return;
    }

    addToCart(product, {
      selectedSize,
      selectedToppings,
    });

    toast.success(`${product.name} added to cart!`);
  };

  const calculateTotal = () => {
    const basePrice = product.price;
    const sizePrice = selectedSize?.price || 0;
    const toppingsPrice = selectedToppings.reduce((sum, t) => sum + (t.price || 0), 0);
    return basePrice + sizePrice + toppingsPrice;
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-4 flex flex-col md:flex-row gap-8">
        <img
          src={product.image}
          alt={product.name}
          className="w-full md:w-1/2 h-auto rounded-lg shadow-lg object-cover"
        />
        <div className="md:w-1/2 flex flex-col gap-4">
          <h1 className="text-4xl font-bold text-amber-500">{product.name}</h1>
          <p className="text-gray-700 text-lg">
            Price: ₹{calculateTotal()}
            {(selectedSize || selectedToppings.length > 0) && (
              <span className="text-sm text-gray-500 ml-2">
                (Base: ₹{product.price})
              </span>
            )}
          </p>

          {product.sizes && (
            <div>
              <h3 className="font-semibold">Sizes / Options:</h3>
              <div className="flex flex-wrap gap-3 mt-2">
                {product.sizes.map((size, index) => (
                  <button
                    key={index}
                    onClick={() => handleSizeSelect(size)}
                    className={`px-3 py-1 border rounded transition-colors ${
                      selectedSize?.name === size.name
                        ? 'bg-amber-500 text-white border-amber-500'
                        : 'hover:bg-amber-100 border-gray-300'
                    }`}
                  >
                    {size.name} {size.price > 0 ? `(+₹${size.price})` : ''}
                  </button>
                ))}
              </div>
            </div>
          )}

          {product.toppings && product.toppings.length > 0 && (
            <div className="mt-4">
              <h3 className="font-semibold">Extra Toppings:</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2">
                {product.toppings.map((topping, index) => (
                  <label key={index} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={selectedToppings.some(t => t.name === topping.name)}
                      onChange={() => toggleTopping(topping)}
                      className="rounded text-amber-500"
                    />
                    <span>{topping.name} (+₹{topping.price})</span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="mt-4 flex items-center gap-4">
            <button
              onClick={handleAddToCart}
              className="bg-amber-500 text-white px-6 py-2 rounded hover:bg-amber-600 w-fit flex items-center gap-2"
            >
              Add to Cart
            </button>
            <button
              onClick={() => {
                handleAddToCart();
                if (selectedSize || !product.sizes) {
                  navigate('/cart');
                }
              }}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 w-fit"
            >
              Buy Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
