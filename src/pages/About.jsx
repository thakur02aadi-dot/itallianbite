import React from "react";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="relative bg-gradient-to-b from-[#FFF8E7] via-[#FFECD1] to-[#FFF6ED] text-gray-800">
      
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-32 text-center">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold text-orange-600 mb-6"
        >
          About Bakery Shop
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl max-w-3xl mx-auto"
        >
          Welcome to Bakery Shop! We are passionate about creating delicious, fresh baked goods for every occasion. From cakes to cupcakes and savory treats, our focus is on quality ingredients and craftsmanship.
        </motion.p>
      </div>

      {/* Our Story */}
      <section className="py-32 px-4 bg-gradient-to-r from-[#FFF3E0] to-[#FFE0B2]">
        <div className="max-w-4xl mx-auto space-y-8 text-center">
          <motion.h2
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-orange-600"
          >
            Our Story
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-gray-700"
          >
            Bakery Shop began as a small family bakery with a dream to bring joy through fresh baked treats. Over the years, we have grown, but our passion for quality and flavor remains unchanged.
          </motion.p>
        </div>
      </section>

      {/* Our Specialties */}
      <section className="py-32 px-4 bg-gradient-to-r from-[#FFFDE7] to-[#FFF8E1]">
        <div className="max-w-6xl mx-auto text-center space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-orange-600"
          >
            Our Specialties
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { title: "Freshly Baked", desc: "All products baked fresh daily." },
              { title: "Custom Cakes", desc: "Made to order for your celebrations." },
              { title: "Fast Delivery", desc: "Quick and reliable delivery services." },
              { title: "Quality Ingredients", desc: "Only the best ingredients used." },
              { title: "Creative Designs", desc: "Beautifully decorated cakes and treats." },
              { title: "Vegan & Gluten-Free Options", desc: "Delicious options for all diets." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="bg-white/20 rounded-2xl p-8 hover:scale-105 transform transition duration-300 shadow-lg backdrop-blur-sm"
              >
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-32 px-4 bg-gradient-to-r from-[#FFF3E0] to-[#FFE0B2]">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <motion.h2
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl font-bold text-orange-600"
          >
            Our Values
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left">
            {[
              { title: "Passion", desc: "We are passionate about baking and sharing joy through our treats." },
              { title: "Quality", desc: "Only the finest ingredients and careful craftsmanship." },
              { title: "Customer Delight", desc: "Ensuring every customer leaves with a smile." },
              { title: "Innovation", desc: "Creative designs and new flavors to surprise you." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="bg-white/20 rounded-2xl p-8 shadow-lg backdrop-blur-sm hover:scale-105 transform transition duration-300"
              >
                <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                <p>{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team / CTA Section */}
      <section className="py-32 px-4 bg-gradient-to-r from-[#FFFDE7] to-[#FFF8E1] text-center">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-4xl font-bold text-orange-600 mb-6"
        >
          Meet the Team
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-lg text-gray-700 max-w-2xl mx-auto mb-12"
        >
          Our talented bakers, decorators, and staff work together to create the magic behind every treat. From recipe creation to delivery, we ensure every step is perfect.
        </motion.p>

        {/* Optional CTA button */}
        <motion.a
          href="/contact"
          whileHover={{ scale: 1.1 }}
          className="inline-block bg-orange-500 text-white font-bold px-10 py-4 rounded-full shadow-lg hover:bg-orange-600 transition-all"
        >
          Contact Us
        </motion.a>
      </section>
    </section>
  );
}
