import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      className="relative py-32 text-center px-4 bg-gradient-to-r from-[#FFF8E7] via-[#FFF4D6] to-[#FFF1CC] overflow-hidden"
      style={{
        backgroundSize: "400% 400%",
        animation: "gradientShift 10s ease infinite",
      }}
    >
      {/* Decorative Blurs */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-40"></div>
      <div className="absolute bottom-20 right-10 w-60 h-60 bg-yellow-300 rounded-full blur-3xl opacity-30"></div>

      {/* Animated Container */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 max-w-4xl mx-auto bg-white/70 backdrop-blur-md rounded-3xl p-10 shadow-2xl hover:shadow-yellow-400/50 transition-all duration-500"
      >
        {/* Heading with Gradient Text */}
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl font-extrabold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-yellow-400 via-red-500 to-pink-500 animate-text-shimmer"
        >
          Our Bakery Story
        </motion.h2>

        {/* Paragraph */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
        >
          At <span className="font-semibold text-yellow-500">Bakery Shop</span>, we craft every cake and treat with
          passion and the finest ingredients. Every bite is a delightful memory, baked with love to make your moments
          special.
        </motion.p>
      </motion.div>

      {/* Gradient Animation CSS */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .animate-text-shimmer {
            background-size: 200% 200%;
            animation: gradientShift 6s linear infinite;
          }
        `}
      </style>
    </section>
  );
}
