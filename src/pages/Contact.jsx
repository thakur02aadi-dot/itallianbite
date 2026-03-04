import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import { ToastContainer, toast } from "react-toastify";
import emailjs from "@emailjs/browser";
import "react-toastify/dist/ReactToastify.css";

const initialFeedbacks = [
  { name: "Sana", text: "The cakes are amazing! Very fresh and delicious." },
  { name: "Aadi", text: "Fast delivery and excellent quality. Highly recommended!" },
  { name: "Riya", text: "Beautifully decorated custom cakes. Loved it!" },
  { name: "Nina", text: "Custom cake designs were perfect for my birthday!" },
  { name: "Rahul", text: "Great customer service and timely delivery." },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });
  const [feedbacks, setFeedbacks] = useState(initialFeedbacks);
  const form = useRef();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Confirmation Toast before sending
    toast.info("Sending your message...", {
      position: "top-right",
      autoClose: 2000,
      theme: "colored",
    });

    emailjs
      .sendForm(
        "service_x2v1z7f", // Replace with your EmailJS service ID
        "template_ydk0zc6", // Replace with your EmailJS template ID
        form.current,
        "2iqE6iduWhL1my2In" // Replace with your EmailJS public key
      )
      .then(
        (result) => {
          toast.success(`Thank you, ${formData.name}! Your message has been sent.`, {
            position: "top-right",
            autoClose: 3000,
            theme: "colored",
          });

          setFeedbacks([...feedbacks, { name: formData.name, text: formData.message }]);
          setFormData({ name: "", email: "", message: "" });
        },
        (error) => {
          toast.error("Failed to send message. Please try again later.", {
            position: "top-right",
            autoClose: 3000,
            theme: "colored",
          });
        }
      );
  };

  return (
    <section className="relative min-h-screen bg-gradient-to-b from-[#FFF8E7] via-[#FFECD1] to-[#FFF6ED] py-32 px-4 overflow-hidden">
      <ToastContainer />

      {/* Animated Background Circles */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 120, ease: "linear" }}
        className="absolute top-[-150px] left-[-150px] w-96 h-96 bg-orange-200 rounded-full blur-3xl opacity-20 z-0"
      />
      <motion.div
        animate={{ y: [0, 50, 0], x: [0, -30, 0] }}
        transition={{ repeat: Infinity, duration: 25, ease: "easeInOut" }}
        className="absolute bottom-[-120px] right-[-100px] w-72 h-72 bg-yellow-200 rounded-full blur-2xl opacity-30 z-0"
      />

      {/* Contact Section */}
      <div className="relative max-w-4xl mx-auto text-center z-10 mb-16">
        <motion.h1
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-6xl font-extrabold text-orange-600 mb-4"
        >
          Contact Us
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
          className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto"
        >
          Questions, feedback, or custom orders? Fill the form below or find us on the map!
        </motion.p>
      </div>

      {/* Contact Form */}
      <form
        ref={form}
        onSubmit={handleSubmit}
        className="relative z-10 max-w-2xl mx-auto bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-xl border border-white/20"
      >
        <label className="block mb-6 text-left">
          <span className="font-semibold text-gray-700">Name</span>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full mt-2 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300 transition"
          />
        </label>

        <label className="block mb-6 text-left">
          <span className="font-semibold text-gray-700">Email</span>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full mt-2 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300 transition"
          />
        </label>

        <label className="block mb-6 text-left">
          <span className="font-semibold text-gray-700">Message</span>
          <textarea
            name="message"
            value={formData.message}
            onChange={handleChange}
            required
            rows={6}
            className="w-full mt-2 p-3 border rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-300 transition"
          />
        </label>

        <motion.button
          type="submit"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-full bg-orange-500 text-white font-bold px-6 py-3 rounded-full hover:bg-orange-600 shadow-lg transition-all duration-300"
        >
          Send Message
        </motion.button>
      </form>

      {/* Customer Feedback */}
      <section className="max-w-6xl mx-auto mt-32 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="text-4xl font-bold text-orange-600 mb-8 text-center"
        >
          Customer Feedback
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {feedbacks.map((fb, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-white/20 rounded-2xl p-6 shadow-lg backdrop-blur-sm hover:scale-105 transform transition duration-300"
            >
              <p className="text-gray-800 mb-3">"{fb.text}"</p>
              <h4 className="font-bold text-orange-600">{fb.name}</h4>
            </motion.div>
          ))}
        </div>
      </section>
    </section>
  );
}
