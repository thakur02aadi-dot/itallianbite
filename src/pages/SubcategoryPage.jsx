import React, { useContext, useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaChevronLeft, FaPlus, FaMinus } from "react-icons/fa";
import categories from "../data/products";
import { CartContext } from "../context/CartContext";
import { toast } from "react-toastify";

// Generate a unique ID for cart items
const generateCartItemId = (product, size, toppings) => {
  const sizeKey = size ? `${size.name}-${size.price}` : 'default';
  const toppingsKey = Array.isArray(toppings) ? toppings.sort().join('-') : '';
  return `${product.id}-${sizeKey}-${toppingsKey}`;
};

const extraToppings = [
  { id: 1, name: "Mozzarella Cheese", price: 69 },
  { id: 2, name: "Onion", price: 29 },
  { id: 3, name: "Mushroom", price: 29 },
  { id: 4, name: "Capsicum", price: 29 },
  { id: 5, name: "Tomato", price: 29 },
  { id: 6, name: "Paneer", price: 49 },
  { id: 7, name: "Black Olive", price: 39 },
  { id: 8, name: "Jalapeno", price: 39 },
  { id: 9, name: "Baby Corn", price: 39 },
  { id: 10, name: "Red Paprika", price: 39 },
  { id: 11, name: "Sweet Corn", price: 29 }
];

export default function SubcategoryPage() {
  const { categoryName, subcategoryName } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useContext(CartContext);
  const category = categories.find(cat => cat.name === decodeURIComponent(categoryName));
  const subcategory = category?.subcategories.find(sub => sub.name === decodeURIComponent(subcategoryName));

  const [selectedSizes, setSelectedSizes] = useState({});
  const [selectedToppings, setSelectedToppings] = useState({});
  const [quantities, setQuantities] = useState({});
  
  // Initialize default sizes and quantities for each product
  useEffect(() => {
    if (subcategory) {
      const defaultSizes = {};
      const defaultQuantities = {};
      
      subcategory.products.forEach(product => {
        if (product.sizes && product.sizes.length > 0) {
          defaultSizes[product.id] = product.sizes[0];
        }
        defaultQuantities[product.id] = 1;
      });
      
      setSelectedSizes(defaultSizes);
      setQuantities(defaultQuantities);
    }
  }, [subcategory]);

  if (!subcategory) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">No products found</h2>
          <button
            onClick={() => navigate(-1)}
            className="px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const handleSizeSelect = (productId, size) => {
    setSelectedSizes(prev => ({
      ...prev,
      [productId]: size
    }));
  };

  const handleToppingChange = (productId, topping) => {
    setSelectedToppings(prev => {
      const productToppings = prev[productId] || [];
      const isSelected = productToppings.some(t => t.id === topping.id);
      
      if (isSelected) {
        return {
          ...prev,
          [productId]: productToppings.filter(t => t.id !== topping.id)
        };
      } else {
        return {
          ...prev,
          [productId]: [...productToppings, { id: topping.id, name: topping.name, price: topping.price }]
        };
      }
    });
  };

  const getToppingsPrice = (productId) => {
    const toppings = selectedToppings[productId] || [];
    return toppings.reduce((sum, t) => sum + t.price, 0);
  };

  const updateQuantity = (productId, change) => {
    setQuantities(prev => ({ ...prev, [productId]: Math.max(1, (prev[productId] || 1) + change) }));
  };

  const handleAddToCart = (product) => {
    try {
      const size = selectedSizes[product.id] || (product.sizes && product.sizes[0]);
      const toppings = selectedToppings[product.id] || [];
      const quantity = quantities[product.id] || 1;
      
      // Calculate prices based on the size structure
      const basePrice = typeof product.price === 'number' ? product.price : 0;
      const sizePrice = size && typeof size === 'object' ? (size.price || 0) : 0;
      const toppingsPrice = getToppingsPrice(product.id);
      const itemPrice = basePrice + sizePrice + toppingsPrice;
      const totalPrice = itemPrice * quantity;

      // Create cart item with all details
      const cartItem = {
        ...product,
        id: generateCartItemId(product, size, toppings),
        originalId: product.id,
        selectedSize: size,
        selectedToppings: [...toppings],
        quantity: quantity,
        price: itemPrice,
        basePrice: basePrice,
        sizePrice: sizePrice,
        toppingsPrice: toppingsPrice,
        totalPrice: totalPrice
      };

      console.log('Adding to cart:', cartItem);
      addToCart(cartItem);
      toast.success(`${product.name} added to cart!`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      toast.error('Failed to add item to cart. Please try again.');
    }

  };

  return (
    <section className="min-h-screen bg-gray-50 py-12">
      <div className="container mx-auto px-4">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center text-orange-600 hover:text-orange-700 mb-6 transition-colors"
        >
          <FaChevronLeft className="w-4 h-4 mr-1" />
          Back to {category.name}
        </button>
        
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{subcategory.name}</h1>
          <p className="text-lg text-gray-600">Customize your order</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {subcategory.products.map((product) => {
            const currentQuantity = quantities[product.id] || 1;
            const currentSize = selectedSizes[product.id] || (product.sizes ? product.sizes[0] : null);
            const sizePrice = currentSize === 'M' ? 50 : currentSize === 'L' ? 100 : 0;
            const toppingsPrice = getToppingsPrice(product.id);
            const totalPrice = (product.price + sizePrice + toppingsPrice) * currentQuantity;

            return (
              <div 
                key={product.id} 
                className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden flex flex-col h-full"
              >
                <div className="h-48 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.alt || product.name} 
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                    onError={(e) => { 
                      e.target.onerror = null; 
                      e.target.src = '/images/placeholder-food.jpg';
                      e.target.alt = 'Image not available';
                    }}
                  />
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <h2 className="text-xl font-bold text-gray-900 mb-2">{product.name}</h2>
                  <p className="text-orange-600 font-semibold text-lg mb-4">
                    ₹{product.price}
                    {currentSize && typeof currentSize === 'object' && currentSize.price > 0 && (
                      ` + ₹${currentSize.price} (${currentSize.name})`
                    )}
                    {toppingsPrice > 0 && ` + ₹${toppingsPrice} (${(selectedToppings[product.id] || []).length} ${(selectedToppings[product.id] || []).length === 1 ? 'Topping' : 'Toppings'})`}
                    {quantities[product.id] > 1 && ` × ${quantities[product.id]}`}
                    <span className="block mt-1">
                      Total: ₹{(
                        product.price + 
                        (currentSize && typeof currentSize === 'object' ? currentSize.price : 0) + 
                        (selectedToppings[product.id] ? getToppingsPrice(product.id) : 0)
                      ) * (quantities[product.id] || 1)}
                    </span>
                  </p>
                  
                  {/* Size Selection */}
                  {product.sizes && product.sizes.length > 1 && (
                    <div className="mb-4">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">Select Size</h3>
                      <div className="flex flex-wrap gap-2">
                        {product.sizes.map((size, index) => (
                          <button
                            key={`${product.id}-size-${index}`}
                            type="button"
                            onClick={() => handleSizeSelect(product.id, size)}
                            className={`px-3 py-1 text-sm rounded-full border ${
                              currentSize && 
                              ((typeof currentSize === 'object' && currentSize.name === size.name && currentSize.price === size.price) ||
                               (currentSize === size))
                                ? 'bg-orange-100 border-orange-500 text-orange-700'
                                : 'border-gray-300 hover:border-orange-300'
                            }`}
                          >
                            {typeof size === 'object' ? (
                              `${size.name}${size.price > 0 ? ` (₹${size.price})` : ''}`
                            ) : size}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Extra Toppings */}
                  {(category.name.toLowerCase().includes("pizza") || category.name.toLowerCase().includes("combo")) && (
                    <div className="mb-6">
                      <h3 className="text-sm font-medium text-gray-700 mb-2">
                        Extra Toppings (₹29-69 each)
                      </h3>
                      <div className="space-y-2 max-h-40 overflow-y-auto pr-2">
                        {extraToppings.map((topping) => {
                          const isSelected = (selectedToppings[product.id] || []).some(t => t.id === topping.id);
                          return (
                            <label key={`${product.id}-topping-${topping.id}`} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={isSelected}
                                onChange={() => handleToppingChange(product.id, topping)}
                                className="h-4 w-4 text-orange-500 rounded border-gray-300 focus:ring-orange-500"
                              />
                              <span className="ml-2 text-sm text-gray-700">
                                {`${topping.name} (₹${topping.price})`}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {/* Quantity Selector & Add to Cart */}
                  <div className="mt-auto">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center border rounded-lg overflow-hidden">
                        <button
                          onClick={() => updateQuantity(product.id, -1)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
                        >
                          <FaMinus className="w-3 h-3" />
                        </button>
                        <span className="px-4 py-1">{currentQuantity}</span>
                        <button
                          onClick={() => updateQuantity(product.id, 1)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 text-gray-700"
                        >
                          <FaPlus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-bold">₹{totalPrice}</span>
                    </div>

                    <button
                      onClick={() => handleAddToCart(product)}
                      className="w-full bg-orange-500 hover:bg-orange-600 text-white py-2 px-4 rounded-lg font-medium transition-colors"
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
