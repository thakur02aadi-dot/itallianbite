import React from "react";
import { Routes, Route } from "react-router-dom"; // BrowserRouter remove kiya
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetail from "./pages/ProductDetail";
import CategoryPage from "./pages/CategoryPage";
import SubcategoryPage from "./pages/SubcategoryPage";
import Cart from "./pages/Cart";
import Contact from "./pages/Contact";
import About from "./pages/About";
import Checkout from "./pages/Checkout";
import ThankYou from "./pages/ThankYou";

import { ToastContainer, toast, Slide } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const showToast = () => {
    toast.success("Toastify Working!", {
      position: "top-right",
      autoClose: 3000,
      theme: "colored",
      transition: Slide,
    });
  };

  return (
    <>
      <Navbar />

      <button
        onClick={showToast}
        style={{
          backgroundColor: "#007bff",
          color: "#fff",
          padding: "10px 15px",
          borderRadius: "5px",
          margin: "10px",
          border: "none",
          cursor: "pointer",
        }}
      >
        Show Toast
      </button>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products />} />
        <Route path="/products/:id" element={<ProductDetail />} />
        <Route path="/category/:categoryName" element={<CategoryPage />} />
        <Route
          path="/subcategory/:categoryName/:subcategoryName"
          element={<SubcategoryPage />}
        />
        <Route path="/cart" element={<Cart />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/thankyou" element={<ThankYou />} />
      </Routes>

      <Footer />

      <ToastContainer
        position="top-right"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        style={{ zIndex: 9999 }}
        transition={Slide}
      />
    </>
  );
}

export default App;
