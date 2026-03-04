import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section
      className="relative py-32 text-center px-4 bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#F97316] overflow-hidden"
      style={{
        backgroundSize: "400% 400%",
        animation: "gradientShift 10s ease infinite",
      }}
    >
      {/* Floating background blobs */}
      <div className="absolute top-10 left-20 w-36 h-36 bg-white/20 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-16 right-16 w-48 h-48 bg-orange-200 rounded-full blur-3xl opacity-30"></div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl md:text-5xl font-extrabold mb-6 text-white drop-shadow-lg"
      >
        Ready to Taste the Best?
      </motion.h2>

      {/* Subheading */}
      <motion.p
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="text-lg md:text-xl mb-10 text-white opacity-90"
      >
        Explore our bakery collection and find your favorite treats.
      </motion.p>

      {/* CTA Button */}
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <Link
          to="/products"
          className="inline-block bg-white text-[#F97316] font-bold text-lg px-10 py-4 rounded-full shadow-xl hover:shadow-[#FBBF24]/60 hover:bg-[#FBBF24] hover:text-white transform transition-all duration-300 hover:scale-110 relative overflow-hidden"
        >
          <span className="relative z-10">Shop Now</span>
          {/* Button Glow Effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#FBBF24] to-[#F97316] opacity-0 hover:opacity-20 transition-opacity duration-300"></div>
        </Link>
      </motion.div>

      {/* Gradient Animation CSS */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </section>
  );
}
