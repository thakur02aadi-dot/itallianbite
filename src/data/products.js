const categories = [
  {
    name: "Special Combos",
    subcategories: [
      {
        name: "Family Combos",
        products: [
          { id: 101, name: "SPL. FAMILY PARTY COMBO", price: 999, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 102, name: "FAMILY COMBO 1", price: 899, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 103, name: "FAMILY COMBO 2", price: 899, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
        ],
      },
      {
        name: "Pizza Combos",
        products: [
          { id: 104, name: "ITALIAN BITE SPL. PIZZA", price: 499, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 105, name: "SPL. PIZZA COMBO FOR 1", price: 299, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 106, name: "SPL. PIZZA COMBO FOR 2", price: 499, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 107, name: "SPL. PIZZA COMBO FOR 3", price: 699, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
        ],
      },
      {
        name: "Burger Combos",
        products: [
          { id: 108, name: "SPL. BURGER'S COMBO", price: 599, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 109, name: "COMBO 1", price: 499, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 110, name: "COMBO 2", price: 499, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
          { id: 111, name: "COMBO 3", price: 499, sizes: ["R", "M", "L"], image: "/images/special-combos.png" },
        ],
      },
    ],
  },
  {
    name: "Classic Pizzas",
    subcategories: [
      {
        name: "Veg Pizzas",
        products: [
          { id: 201, name: "MARGHERITA", price: 299, sizes: ["R", "M", "L"], image: "/images/classic-pizza.png" },
          { id: 202, name: "CHEESE TOMATO", price: 319, sizes: ["R", "M", "L"], image: "/images/classic-pizza.png" },
          { id: 203, name: "GARDEN FRESH", price: 339, sizes: ["R", "M", "L"], image: "/images/classic-pizza.png" },
          { id: 204, name: "CHEESE CAPSICUM & RED-PAPRIKA", price: 359, sizes: ["R", "M", "L"], image: "/images/classic-pizza.png" },
          { id: 205, name: "CHEESE CORN", price: 339, sizes: ["R", "M", "L"], image: "/images/classic-pizza.png" },
          { id: 206, name: "CHEESE PANEER", price: 369, sizes: ["R", "M", "L"], image: "/images/classic-pizza.png" },
          { id: 207, name: "CHEESE ONION", price: 349, sizes: ["R", "M", "L"], image: "/images/classic-pizza.png" },
        ],
      },
    ],
  },
  {
    name: "Makhani Pizzas (Flavours of India)",
    subcategories: [
      {
        name: "Makhani Specials",
        products: [
          { id: 301, name: "PANEER MAKHANI", price: 399, sizes: ["R", "M", "L"], image: "/images/makhani-pizza.png" },
          { id: 302, name: "MAKHANI SPECIAL", price: 419, sizes: ["R", "M", "L"], image: "/images/makhani-pizza.png" },
          { id: 303, name: "BLAZING ONION & RED-PAPRIKA", price: 429, sizes: ["R", "M", "L"], image: "/images/makhani-pizza.png" },
        ],
      },
    ],
  },
  {
    name: "Loaded Pizzas",
    subcategories: [
      {
        name: "Veg Loaded",
        products: [
          { id: 401, name: "FARM-FRESH", price: 399, sizes: ["R", "M", "L"], image: "/images/loaded-pizza.png" },
          { id: 402, name: "PANEER TIKKA", price: 419, sizes: ["R", "M", "L"], image: "/images/loaded-pizza.png" },
          { id: 403, name: "ITALIAN SPICY", price: 429, sizes: ["R", "M", "L"], image: "/images/loaded-pizza.png" },
          { id: 404, name: "VEG EXTRAVAGANZA", price: 449, sizes: ["R", "M", "L"], image: "/images/loaded-pizza.png" },
          { id: 405, name: "DELUXE VEGGY", price: 459, sizes: ["R", "M", "L"], image: "/images/loaded-pizza.png" },
          { id: 406, name: "PAPPY PANEER", price: 469, sizes: ["R", "M", "L"], image: "/images/loaded-pizza.png" },
          { id: 407, name: "VEGGIE PARADISE", price: 479, sizes: ["R", "M", "L"], image: "/images/loaded-pizza.png" },
        ],
      },
    ],
  },
  {
    name: "Tandoori Tadka Flavours of India",
    subcategories: [
      {
        name: "Tandoori Specials",
        products: [
          { id: 501, name: "INDIAN TANDOORI PANEER", price: 399, sizes: ["R", "M", "L"], image: "/images/tandoori.png" },
          { id: 502, name: "TANDOORI SPICY", price: 419, sizes: ["R", "M", "L"], image: "/images/tandoori.png" },
        ],
      },
    ],
  },
  {
    name: "Burgers & Pasta",
    subcategories: [
      {
        name: "Burgers",
        products: [
          { id: 601, name: "ALOO TIKKI BURGER", price: 199, sizes: ["Single", "Double"], image: "/images/burger-pasta.png" },
          { id: 602, name: "CHEESE BURGER", price: 219, sizes: ["Single", "Double"], image: "/images/burger-pasta.png" },
          { id: 603, name: "ACHARI BURGER", price: 229, sizes: ["Single", "Double"], image: "/images/burger-pasta.png" },
          { id: 604, name: "PIZZA BURGER", price: 239, sizes: ["Single", "Double"], image: "/images/burger-pasta.png" },
          { id: 605, name: "DOUBLE DAKER BURGER", price: 249, sizes: ["Single", "Double"], image: "/images/burger-pasta.png" },
          { id: 606, name: "VEGGIE SPECIAL BURGER", price: 259, sizes: ["Single", "Double"], image: "/images/burger-pasta.png" },
        ],
      },
      {
        name: "Pasta",
        products: [
          { id: 607, name: "VEG PASTA (Red)", price: 299, sizes: ["Regular"], image: "/images/burger-pasta.png" },
          { id: 608, name: "VEG PASTA (White)", price: 299, sizes: ["Regular"], image: "/images/burger-pasta.png" },
          { id: 609, name: "VEG PASTA (Makhani)", price: 319, sizes: ["Regular"], image: "/images/burger-pasta.png" },
          { id: 610, name: "VEG PASTA (Mix)", price: 329, sizes: ["Regular"], image: "/images/burger-pasta.png" },
        ],
      },
    ],
  },
  {
    name: "Garlic Breads & Panini Rolls",
    subcategories: [
      {
        name: "Garlic Breads",
        products: [
          { id: 701, name: "NORMAL GARLIC BREAD", price: 149, sizes: ["Regular"], image: "/images/garlic-bread.png" },
          { id: 702, name: "STUFF GARLIC BREAD", price: 179, sizes: ["Regular"], image: "/images/garlic-bread.png" },
          { id: 703, name: "CHEESE GARLIC BREAD", price: 199, sizes: ["Regular"], image: "/images/garlic-bread.png" },
        ],
      },
      {
        name: "Panini Rolls",
        products: [
          { id: 704, name: "VEGGY ROLL", price: 149, sizes: ["Regular"], image: "/images/garlic-bread.png" },
          { id: 705, name: "MAKHANI ROLL", price: 169, sizes: ["Regular"], image: "/images/garlic-bread.png" },
        ],
      },
    ],
  },
  {
    name: "Side Orders",
    subcategories: [
      {
        name: "Fries & Snacks",
        products: [
          { id: 801, name: "VEG-POCKET", price: 99, sizes: ["1 pc"], image: "/images/side-orders.png" },
          { id: 802, name: "SPICY-TWISTY", price: 119, sizes: ["1 pc"], image: "/images/side-orders.png" },
          { id: 803, name: "FRENCH FRIES", price: 129, sizes: ["Small", "Medium", "Large"], image: "/images/side-orders.png" },
          { id: 804, name: "PERI-PERI FRENCH FRIES", price: 149, sizes: ["Small", "Medium", "Large"], image: "/images/side-orders.png" },
          { id: 805, name: "CHEESE FRENCH FRIES", price: 159, sizes: ["Small", "Medium", "Large"], image: "/images/side-orders.png" },
          { id: 806, name: "ITALIAN CRISPY TACO (1PC)", price: 89, sizes: ["1 pc"], image: "/images/side-orders.png" },
          { id: 807, name: "ITALIAN CRISPY TACO (2PCS)", price: 169, sizes: ["2 pcs"], image: "/images/side-orders.png" },
          { id: 808, name: "ZINGY PARCEL (2 PCS)", price: 149, sizes: ["2 pcs"], image: "/images/side-orders.png" },
          { id: 809, name: "ZINGY PARCEL (4 PCS)", price: 279, sizes: ["4 pcs"], image: "/images/side-orders.png" },
        ],
      },
    ],
  },
  {
    name: "Beverages",
    subcategories: [
      {
        name: "Shakes",
        products: [
          { 
            id: 901, 
            name: "STRAWBERRY SHAKE", 
            price: 149, 
            sizes: [
              { name: "300ml", price: 149 },
              { name: "500ml", price: 199 }
            ], 
            image: "/images/strawberry-shake.jpg",
            alt: "Strawberry Shake"
          },
          { 
            id: 902, 
            name: "BUTTER SCOTCH SHAKE", 
            price: 159, 
            sizes: [
              { name: "300ml", price: 159 },
              { name: "500ml", price: 209 }
            ],
            image: "/images/butter-scotch-shake.jpg",
            alt: "Butter Scotch Shake"
          },
          { 
            id: 903, 
            name: "VANILLA SHAKE", 
            price: 149, 
            sizes: [
              { name: "300ml", price: 149 },
              { name: "500ml", price: 199 }
            ],
            image: "/images/vanilla-shake.jpg",
            alt: "Vanilla Shake"
          },
          { 
            id: 904, 
            name: "CHOCOLATE SHAKE", 
            price: 159, 
            sizes: [
              { name: "300ml", price: 159 },
              { name: "500ml", price: 209 }
            ],
            image: "/images/chocolate-shake.jpg",
            alt: "Chocolate Shake"
          },
          { 
            id: 905, 
            name: "OREO SHAKE", 
            price: 179, 
            sizes: [
              { name: "300ml", price: 179 },
              { name: "500ml", price: 229 }
            ],
            image: "/images/oreo-shake.jpg",
            alt: "Oreo Shake"
          },
          { 
            id: 906, 
            name: "COLD COFFEE", 
            price: 149, 
            sizes: [
              { name: "250ml", price: 149 },
              { name: "350ml", price: 189 }
            ],
            image: "/images/cold-coffee.jpg",
            alt: "Cold Coffee"
          },
          { 
            id: 907, 
            name: "CARAMEL LATTE", 
            price: 169, 
            sizes: [
              { name: "250ml", price: 169 },
              { name: "350ml", price: 209 }
            ],
            image: "/images/caramel-latte.jpg",
            alt: "Caramel Latte"
          },
          { 
            id: 908, 
            name: "MOCHA FRAPPE", 
            price: 189, 
            sizes: [
              { name: "300ml", price: 189 },
              { name: "450ml", price: 239 }
            ],
            image: "/images/mocha-frappe.jpg",
            alt: "Mocha Frappe"
          },
        ],
      },
      {
        name: "Fresh Juices",
        products: [
          { 
            id: 910, 
            name: "ORANGE JUICE", 
            price: 129, 
            sizes: [
              { name: "250ml", price: 129 },
              { name: "500ml", price: 199 }
            ],
            image: "/images/orange-juice.jpg",
            alt: "Fresh Orange Juice"
          },
          { 
            id: 911, 
            name: "WATERMELON JUICE", 
            price: 119, 
            sizes: [
              { name: "250ml", price: 119 },
              { name: "500ml", price: 189 }
            ],
            image: "/images/watermelon-juice.jpg",
            alt: "Fresh Watermelon Juice"
          },
          { 
            id: 912, 
            name: "PINEAPPLE JUICE", 
            price: 129, 
            sizes: [
              { name: "250ml", price: 129 },
              { name: "500ml", price: 199 }
            ],
            image: "/images/pineapple-juice.jpg",
            alt: "Fresh Pineapple Juice"
          },
          { 
            id: 913, 
            name: "MIXED FRUIT JUICE", 
            price: 139, 
            sizes: [
              { name: "250ml", price: 139 },
              { name: "500ml", price: 219 }
            ],
            image: "/images/mixed-fruit-juice.jpg",
            alt: "Mixed Fruit Juice"
          },
        ],
      },
    ],
  },
  {
    name: "Desserts",
    subcategories: [
      {
        name: "Ice Cream",
        products: [
          { 
            id: 1001, 
            name: "BUTTER SCOTCH CUP", 
            price: 99, 
            sizes: [
              { name: "1 scoop", price: 99 },
              { name: "2 scoops", price: 159 }
            ],
            image: "/images/butter-scotch-cup.jpg",
            alt: "Butter Scotch Ice Cream Cup"
          },
          { 
            id: 1002, 
            name: "CHOCOLATE CUP", 
            price: 99, 
            sizes: [
              { name: "1 scoop", price: 99 },
              { name: "2 scoops", price: 159 }
            ],
            image: "/images/chocolate-cup.jpg",
            alt: "Chocolate Ice Cream Cup"
          },
          { 
            id: 1003, 
            name: "FRUIT AND NUT", 
            price: 119, 
            sizes: [
              { name: "1 scoop", price: 119 },
              { name: "2 scoops", price: 189 }
            ],
            image: "/images/fruit-nut.jpg",
            alt: "Fruit and Nut Ice Cream"
          },
          { 
            id: 1004, 
            name: "VANILLA BEAN", 
            price: 109, 
            sizes: [
              { name: "1 scoop", price: 109 },
              { name: "2 scoops", price: 179 }
            ],
            image: "/images/vanilla-bean.jpg",
            alt: "Vanilla Bean Ice Cream"
          },
          { 
            id: 1005, 
            name: "MANGO SORBET", 
            price: 129, 
            sizes: [
              { name: "1 scoop", price: 129 },
              { name: "2 scoops", price: 199 }
            ],
            image: "/images/mango-sorbet.jpg",
            alt: "Mango Sorbet"
          },
        ],
      },
      {
        name: "Cakes & Pastries",
        products: [
          { 
            id: 1010, 
            name: "CHOCOLAVA CAKE", 
            price: 149, 
            sizes: [
              { name: "1 slice", price: 149 },
              { name: "250g", price: 349 },
              { name: "500g", price: 649 },
              { name: "1kg", price: 1199 },
              { name: "1/2 kg", price: 649 },
              { name: "1 layer (1.5kg)", price: 1699 }
            ],
            image: "/images/chocolava-cake.jpg",
            alt: "Chocolava Cake"
          },
          { 
            id: 1011, 
            name: "RED VELVET CAKE", 
            price: 159, 
            sizes: [
              { name: "1 slice", price: 159 },
              { name: "250g", price: 379 },
              { name: "500g", price: 699 },
              { name: "1kg", price: 1299 },
              { name: "1/2 kg", price: 699 },
              { name: "1 layer (1.5kg)", price: 1799 }
            ],
            image: "/images/red-velvet-cake.jpg",
            alt: "Red Velvet Cake"
          },
          { 
            id: 1012, 
            name: "BLACK FOREST PASTRY", 
            price: 129, 
            sizes: [
              { name: "1 piece", price: 129 },
              { name: "6 pieces", price: 699 }
            ],
            image: "/images/black-forest-pastry.jpg",
            alt: "Black Forest Pastry"
          },
          { 
            id: 1013, 
            name: "WHITE FOREST PASTRY", 
            price: 139, 
            sizes: [
              { name: "1 piece", price: 139 },
              { name: "6 pieces", price: 749 }
            ],
            image: "/images/white-forest-pastry.jpg",
            alt: "White Forest Pastry"
          },
          { 
            id: 1014, 
            name: "CHOCOLATE ECLAIR", 
            price: 119, 
            sizes: [
              { name: "1 piece", price: 119 },
              { name: "6 pieces", price: 649 }
            ],
            image: "/images/chocolate-eclair.jpg",
            alt: "Chocolate Eclair"
          },
          { 
            id: 1015, 
            name: "FRUIT TART", 
            price: 139, 
            sizes: [
              { name: "1 piece (4\")", price: 139 },
              { name: "1 piece (6\")", price: 249 },
              { name: "1 piece (8\")", price: 349 }
            ],
            image: "/images/fruit-tart.jpg",
            alt: "Fresh Fruit Tart"
          },
        ],
      },
    ],
  },
  
];

export default categories;
