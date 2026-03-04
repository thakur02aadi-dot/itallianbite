import React from "react";
import { motion } from "framer-motion";

export default function WhyChooseUs() {
  const items = [
    {
      title: "Delicious & Fresh",
      desc: "We bake every product fresh daily, ensuring top-notch quality and taste for every customer.",
      img: "/images/bakery1.jpg",
    },
    {
      title: "Crafted with Love",
      desc: "Every cake and pastry is made with passion and precision, just for you.",
      img: "/images/bakery2.jpg",
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, x: -50 },
    visible: (i) => ({
      opacity: 1,
      x: 0,
      transition: { duration: 0.8, delay: i * 0.3 },
    }),
  };

  return (
    <section className="py-32 px-4 bg-gradient-to-b from-[#FFF8F0] to-[#FFEEDD] relative overflow-hidden">
      <div className="absolute top-0 left-0 w-40 h-40 bg-pink-200 rounded-full blur-3xl opacity-30"></div>
      <div className="absolute bottom-0 right-0 w-52 h-52 bg-yellow-200 rounded-full blur-3xl opacity-30"></div>

      <div className="max-w-6xl mx-auto flex flex-col gap-24">
        {items.map((item, index) => (
          <div
            key={index}
            className={`grid md:grid-cols-2 gap-16 items-center ${
              index % 2 === 1 ? "md:flex-row-reverse" : ""
            }`}
          >
            {/* Animated Text Card */}
            <motion.div
              custom={index}
              variants={cardVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              whileHover={{ scale: 1.05, rotate: 1 }}
              className="relative bg-gradient-to-r from-[#FFE8D6] via-[#FFDAB9] to-[#FFD1A8] p-10 rounded-3xl shadow-2xl transition-all duration-500 hover:shadow-yellow-400/40 backdrop-blur-lg"
            >
              <h3 className="text-4xl font-extrabold mb-4 text-[#4B2E2E] bg-clip-text text-transparent bg-gradient-to-r from-orange-500 to-pink-500 animate-text-shimmer">
                {item.title}
              </h3>
              <p className="text-lg text-gray-700 leading-relaxed">{item.desc}</p>
              <div className="absolute top-0 left-0 w-full h-full rounded-3xl bg-white/10 opacity-0 hover:opacity-100 transition duration-500 pointer-events-none"></div>
            </motion.div>

            {/* Animated Image */}
            <motion.img
              src={item.img}
              alt={item.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full rounded-3xl shadow-2xl hover:shadow-orange-400/50 transition-all duration-500"
              whileHover={{ scale: 1.05 }}
            />
          </div>
        ))}
      </div>

      {/* Gradient Animation for Text */}
      <style>
        {`
          .animate-text-shimmer {
            background-size: 200% 200%;
            animation: gradientShift 6s linear infinite;
          }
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
