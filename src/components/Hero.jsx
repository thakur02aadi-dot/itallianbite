import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-black">
      
      {/* Background Image */}
      <img
        src="/images/logo.png"
        alt="Background Logo"
        className="absolute inset-0 w-full h-full object-cover opacity-30"
      />

      {/* Dark Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-red-800/80"></div>

      {/* Hero Content */}
      <div className="text-center px-6 relative z-20 max-w-4xl">
        
        {/* Logo */}
        <motion.img
          src="/images/logo.png"
          alt="Bakery Logo"
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
          className="mx-auto w-36 h-36 md:w-48 md:h-48 rounded-full border-8 border-yellow-400 shadow-[0_0_60px_rgba(255,215,0,0.6)] mb-6"
        />

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: -40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-4xl md:text-6xl font-extrabold text-yellow-400 tracking-wide drop-shadow-[0_0_25px_rgba(0,0,0,0.8)]"
        >
          Welcome to <span className="text-red-500">Italian Bite Pizza</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="text-lg md:text-2xl text-white mt-4 mb-8 drop-shadow-md"
        >
          Freshly baked pizzas, cakes & treats delivered to your door.
        </motion.p>

        {/* Shop Now Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          <Link
            to="/products"
            className="inline-block bg-gradient-to-r from-yellow-400 to-red-500 text-black font-bold px-10 py-4 rounded-full shadow-2xl hover:shadow-yellow-400/80 hover:scale-110 transition-transform duration-500"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
