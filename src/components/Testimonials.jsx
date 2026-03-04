import React from "react";
import { motion } from "framer-motion";

const reviews = [
  { name: "Sana", text: "The cakes are amazing! Very fresh and delicious." },
  { name: "Aadi", text: "Fast delivery and excellent quality. Highly recommended!" },
  { name: "Riya", text: "Beautifully decorated custom cakes. Loved it!" },
];

export default function Testimonials() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      className="relative py-32 text-center px-4 bg-gradient-to-r from-[#FFF8E7] via-[#FFF4D6] to-[#FFF1CC] overflow-hidden"
      style={{
        backgroundSize: "400% 400%",
        animation: "gradientShift 12s ease infinite",
      }}
    >
      {/* Floating background decorations */}
      <div className="absolute top-20 left-10 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-10 right-10 w-52 h-52 bg-yellow-200 rounded-full blur-3xl opacity-30"></div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-5xl font-extrabold mb-14 bg-clip-text text-transparent bg-gradient-to-r from-yellow-500 via-orange-500 to-pink-500 animate-text-shimmer"
      >
        What Our Customers Say
      </motion.h2>

      {/* Testimonials Grid */}
      <motion.div
        className="max-w-6xl mx-auto grid md:grid-cols-3 gap-10"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {reviews.map((review, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ scale: 1.08, rotate: 1 }}
            className="bg-white/30 p-8 rounded-2xl shadow-xl backdrop-blur-lg hover:shadow-yellow-400/50 transition-all duration-500"
          >
            <p className="text-lg mb-6 italic text-gray-800">"{review.text}"</p>
            <h4 className="font-bold text-xl text-gray-900">{review.name}</h4>
          </motion.div>
        ))}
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
