import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import emailjs from "@emailjs/browser";
import { toast, Slide, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

emailjs.init("2iqE6iduWhL1my2In");

export default function Checkout() {
  const { cart, getTotal, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    paymentMethod: "COD",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Send order email (adapted for EmailJS template)
  const sendOrderEmail = async (orderNumber) => {
    // Prepare array of items for {{#orders}} in EmailJS template
    const orderItems = cart.map((item) => ({
      name: item.name,
      units: item.quantity,
      price: ((item.price + (item.sizePrice || 0) + (item.toppingsPrice || 0)) * item.quantity).toFixed(2),
      image_url: item.image || "", // optional: must be public URL if you want images in email
    }));

    const totalAmount = getTotal().toFixed(2);

    // Shipping and tax (adjust as needed)
    const shipping = 0;
    const tax = 0;

    const templateParams = {
      email: form.email,
      order_id: orderNumber,
      orders: orderItems, // matches {{#orders}} in template
      cost: {
        shipping,
        tax,
        total: totalAmount,
      },
    };

    try {
      const response = await emailjs.send(
        "service_x2v1z7f", // your service ID
        "template_io2dyth", // your template ID
        templateParams
      );
      console.log("Email sent:", response);
      return true;
    } catch (error) {
      console.error("Email sending failed:", error);
      return false;
    }
  };

  const handleOrder = async (e) => {
    e.preventDefault();

    if (cart.length === 0) return toast.error("Your cart is empty!");
    if (!form.name || !form.email || !form.phone || !form.address)
      return toast.error("Please fill in all fields");

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(form.email)) return toast.error("Invalid email");

    setLoading(true);

    try {
      const orderNumber = `ORDER-${Date.now()}`; // unique order number
      const emailSent = await sendOrderEmail(orderNumber);
      clearCart();

      if (emailSent)
        toast.success("Order placed! Check your email for confirmation.");
      else
        toast.info(
          `Order #${orderNumber} placed! Could not send email. Save your order number.`
        );

      navigate("/thankyou");
    } catch (err) {
      console.error(err);
      toast.error("Error processing order. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-8">
      {/* Checkout Form */}
      <div>
        <h1 className="text-3xl font-bold mb-6">Checkout</h1>
        <form className="space-y-4" onSubmit={handleOrder}>
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Full Name"
            className="w-full border p-3 rounded"
          />
          <input
            type="email"
            name="email"
            value={form.email}
            onChange={handleChange}
            placeholder="Email"
            className="w-full border p-3 rounded"
          />
          <input
            type="text"
            name="phone"
            value={form.phone}
            onChange={handleChange}
            placeholder="Phone Number"
            className="w-full border p-3 rounded"
          />
          <textarea
            name="address"
            value={form.address}
            onChange={handleChange}
            placeholder="Address"
            className="w-full border p-3 rounded"
          />
          <select
            name="paymentMethod"
            value={form.paymentMethod}
            onChange={handleChange}
            className="w-full border p-3 rounded"
          >
            <option value="COD">Cash on Delivery</option>
            <option value="Card">Card / Online Payment Later</option>
          </select>
          <button
            type="submit"
            className={`bg-amber-500 text-white px-6 py-3 rounded hover:bg-amber-600 ${
              loading ? "opacity-70 cursor-not-allowed" : ""
            }`}
            disabled={loading}
          >
            {loading ? "Placing Order..." : "Proceed to Checkout"}
          </button>
        </form>
      </div>

      {/* Order Summary */}
      <div>
        <h2 className="text-2xl font-bold mb-4">Order Summary</h2>
        <div className="bg-white shadow-md p-4 rounded">
          {cart.map((item) => (
            <div key={item.id} className="flex justify-between mb-2">
              <span>
                {item.name} x {item.quantity}
              </span>
              <span>
                ₹
                {(item.price + (item.sizePrice || 0) + (item.toppingsPrice || 0)) *
                  item.quantity}
              </span>
            </div>
          ))}
          <hr className="my-4" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total:</span>
            <span>₹{getTotal()}</span>
          </div>
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={4000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Slide}
      />
    </div>
  );
}
