"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";

const phone = "923064895566";
const msg = encodeURIComponent(
  "Assalam O Alaikum, I want to place an order from Bhoook Restaurant."
);
const href = `https://wa.me/${phone}?text=${msg}`;

export default function WhatsAppButton() {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 bg-green-500 text-white rounded-full shadow-lg"
      aria-label="Chat on WhatsApp"
    >
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-30" />
      <MessageCircle size={28} />
    </motion.a>
  );
}
