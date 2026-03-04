import React from "react";
import { motion } from "framer-motion";

export default function Specialties() {
  const items = [
    { title: "Freshly Baked", desc: "All products baked fresh daily.", icon: "🥐" },
    { title: "Custom Cakes", desc: "Made to order for your celebrations.", icon: "🎂" },
    { title: "Fast Delivery", desc: "Quick and reliable delivery services.", icon: "🚚" },
    { title: "Quality Ingredients", desc: "Only the best ingredients used.", icon: "🌾" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
  };

  return (
    <section
      className="relative py-32 text-white px-4 bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#F97316] overflow-hidden"
      style={{
        backgroundSize: "400% 400%",
        animation: "gradientShift 10s ease infinite",
      }}
    >
      {/* Floating decorative icons */}
      <div className="absolute top-16 left-12 text-6xl opacity-20 animate-float">🥖</div>
      <div className="absolute bottom-24 right-20 text-6xl opacity-20 animate-float-delay">🍪</div>

      {/* Heading */}
      <motion.h2
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-5xl font-extrabold mb-12 text-center bg-clip-text text-transparent bg-gradient-to-r from-white via-yellow-100 to-white animate-text-shimmer"
      >
        Our Specialties
      </motion.h2>

      {/* Grid Items with Framer Motion Stagger */}
      <motion.div
        className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 text-center"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
      >
        {items.map((item, i) => (
          <motion.div
            key={i}
            variants={itemVariants}
            whileHover={{ scale: 1.1, rotate: 1 }}
            className="bg-white/20 rounded-2xl p-8 shadow-lg hover:shadow-yellow-400/50 transition-all duration-500 backdrop-blur-lg"
          >
            <div className="text-4xl mb-4">{item.icon}</div>
            <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
            <p className="text-white/90">{item.desc}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Gradient Animation & Floating Effect CSS */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          @keyframes float {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-15px); }
          }
          .animate-float { animation: float 6s ease-in-out infinite; }
          .animate-float-delay { animation: float 8s ease-in-out infinite; }
          .animate-text-shimmer {
            background-size: 200% 200%;
            animation: gradientShift 6s linear infinite;
          }
        `}
      </style>
    </section>
  );
}
