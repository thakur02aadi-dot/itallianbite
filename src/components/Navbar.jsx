import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { FaShoppingCart, FaBars, FaTimes } from "react-icons/fa";
import { motion } from "framer-motion";
import { toast } from "react-toastify";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolling, setScrolling] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolling(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/products" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  const handleCartClick = () => {
    toast.info("Opening Cart...", {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });
  };

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className={`fixed w-full z-50 transition-all duration-500 ${
        scrolling
          ? "bg-gradient-to-r from-black via-red-900/95 to-purple-900/95 shadow-2xl"
          : "bg-gradient-to-r from-black/70 via-red-800/60 to-purple-900/60"
      } backdrop-blur-xl`}
      style={{
        backgroundSize: "400% 400%",
        animation: "gradientShift 8s ease infinite",
      }}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center h-20">
        {/* Logo & Brand Name */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center gap-3"
        >
          <motion.div
            className="w-14 h-14 rounded-full overflow-hidden border-4 border-yellow-400 shadow-lg shadow-yellow-500/30"
            whileHover={{ scale: 1.15, rotate: 6 }}
          >
            <img
              src="/images/logo.png"
              alt="Bakery Logo"
              className="w-full h-full object-cover"
            />
          </motion.div>
          <h1 className="text-3xl font-extrabold bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-orange-500 to-red-500 animate-text-shimmer drop-shadow-lg">
            Italian <span className="text-red-500">Bite</span>
          </h1>
        </motion.div>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 items-center text-white font-semibold">
          {links.map((link) => (
            <motion.li
              key={link.name}
              whileHover={{ scale: 1.15 }}
              transition={{ type: "spring", stiffness: 250 }}
              className="relative group"
            >
              <Link
                to={link.path}
                className={`hover:text-yellow-400 transition duration-300 ${
                  location.pathname === link.path ? "text-yellow-400" : ""
                }`}
              >
                {link.name}
              </Link>
              <span className="absolute left-0 -bottom-1 w-0 h-[3px] bg-gradient-to-r from-yellow-400 to-red-500 group-hover:w-full transition-all duration-500 rounded"></span>
            </motion.li>
          ))}
        </ul>

        {/* Cart Button */}
        <motion.div whileHover={{ scale: 1.1 }}>
          <Link
            to="/cart"
            onClick={handleCartClick}
            className="hidden md:flex items-center gap-2 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 text-black px-5 py-2 rounded-full font-bold shadow-lg hover:shadow-yellow-400/50 transition-all duration-500 animate-gradient"
          >
            <FaShoppingCart /> Cart
          </Link>
        </motion.div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden text-yellow-400 text-3xl hover:scale-110 transition duration-300"
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </button>
      </div>

      {/* Mobile Menu */}
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: menuOpen ? "auto" : 0, opacity: menuOpen ? 1 : 0 }}
        transition={{ duration: 0.4 }}
        className="md:hidden px-6 overflow-hidden bg-black/90 backdrop-blur-lg shadow-inner"
      >
        <ul className="flex flex-col gap-4 text-white font-medium py-4">
          {links.map((link) => (
            <motion.li
              key={link.name}
              whileHover={{ scale: 1.05, x: 10 }}
              transition={{ duration: 0.3 }}
            >
              <Link
                to={link.path}
                onClick={() => {
                  setMenuOpen(false);
                  toast.success(`${link.name} page opened!`, {
                    position: "bottom-left",
                    autoClose: 1500,
                    theme: "dark",
                  });
                }}
                className={`block hover:text-yellow-400 transition duration-300 ${
                  location.pathname === link.path
                    ? "font-bold text-yellow-400"
                    : ""
                }`}
              >
                {link.name}
              </Link>
            </motion.li>
          ))}
          <motion.li whileHover={{ scale: 1.05 }}>
            <Link
              to="/cart"
              onClick={() => {
                setMenuOpen(false);
                handleCartClick();
              }}
              className="flex items-center gap-2 bg-gradient-to-r from-yellow-400 via-red-500 to-purple-600 text-black px-4 py-2 rounded-full font-bold hover:scale-105 transition duration-300 shadow-lg"
            >
              <FaShoppingCart /> Cart
            </Link>
          </motion.li>
        </ul>
      </motion.div>

      {/* Animations */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-gradient {
            background-size: 200% 200%;
            animation: gradientShift 4s ease infinite;
          }
          .animate-text-shimmer {
            background-size: 200% 200%;
            animation: gradientShift 3s linear infinite;
          }
        `}
      </style>
    </motion.nav>
  );
}
