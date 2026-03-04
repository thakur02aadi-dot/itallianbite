import React from "react";
import { Link } from "react-router-dom";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer
      className="relative bg-gradient-to-r from-[#FBBF24] via-[#F59E0B] to-[#F97316] text-white py-20 px-4 overflow-hidden"
      style={{
        backgroundSize: "400% 400%",
        animation: "gradientShift 12s ease infinite",
      }}
    >
      {/* Floating decorative blobs */}
      <div className="absolute top-10 left-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-16 right-16 w-56 h-56 bg-orange-200/20 rounded-full blur-3xl"></div>

      <div className="relative max-w-6xl mx-auto grid md:grid-cols-4 gap-10 z-10">
        {/* About / Brand */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h2 className="text-3xl font-extrabold tracking-wide">BakeryShop</h2>
          <p className="text-white/90">
            Delicious baked goods delivered fresh to your door. Cakes, cupcakes, and more.
          </p>
          <div className="flex gap-4 mt-4 text-2xl">
            {[FaFacebookF, FaInstagram, FaTwitter, FaYoutube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                className="hover:text-yellow-200 transition transform hover:scale-125 duration-300"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="font-bold text-xl mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {["Home", "Products", "About", "Contact"].map((link, i) => (
              <li key={i}>
                <Link
                  to={`/${link.toLowerCase()}`}
                  className="hover:text-yellow-200 transition duration-300"
                >
                  {link}
                </Link>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Customer Service */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="font-bold text-xl mb-4">Customer Service</h3>
          <ul className="space-y-2">
            {["FAQ", "Shipping & Delivery", "Returns & Refunds", "Privacy Policy"].map((item, i) => (
              <li key={i}>
                <a href="#" className="hover:text-yellow-200 transition duration-300">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Newsletter */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1 }}
          viewport={{ once: true }}
          className="space-y-4"
        >
          <h3 className="font-bold text-xl mb-4">Subscribe to Our Newsletter</h3>
          <p>Get updates about new products, offers, and discounts.</p>
          <div className="flex gap-2 mt-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="p-3 rounded-l-lg text-black w-full focus:ring-4 focus:ring-yellow-400 outline-none"
            />
            <button className="bg-white text-[#F97316] px-5 rounded-r-lg font-bold hover:bg-yellow-200 transition duration-300">
              Subscribe
            </button>
          </div>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="mt-16 text-center border-t border-white/30 pt-6 text-white/80">
        <p>&copy; {new Date().getFullYear()} BakeryShop. All rights reserved.</p>
      </div>

      {/* Gradient Animation */}
      <style>
        {`
          @keyframes gradientShift {
            0% { background-position: 0% 50%; }
            50% { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
        `}
      </style>
    </footer>
  );
}
