"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function OrderForm() {
  const [form, setForm] = useState({});

  return (
    <motion.form
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="space-y-4 bg-white p-6 rounded-2xl shadow-lg"
    >
      <select className="w-full p-3 border rounded-xl">
        <option>Choose Cake Type</option>
        <option>Wedding</option>
        <option>Birthday</option>
        <option>Custom</option>
      </select>

      <input placeholder="Cake Size" className="w-full p-3 border rounded-xl" />

      <input placeholder="Flavor" className="w-full p-3 border rounded-xl" />

      <input type="date" className="w-full p-3 border rounded-xl" />

      <textarea placeholder="Details..." className="w-full p-3 border rounded-xl" />

      <button className="w-full bg-black text-white py-3 rounded-xl hover:opacity-90">
        Submit Order
      </button>
    </motion.form>
  );
}