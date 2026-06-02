"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ahmed Khan",
    role: "Food Enthusiast",
    rating: 5,
    text: "Best BBQ taste in town. The malai boti is absolutely incredible!",
  },
  {
    name: "Fatima Ali",
    role: "Regular Customer",
    rating: 5,
    text: "Luxury atmosphere and amazing food. Perfect for family dinners.",
  },
  {
    name: "Usman Malik",
    role: "Food Critic",
    rating: 5,
    text: "Highly recommended for families. Authentic flavors that remind me of home.",
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#065F46] text-sm uppercase tracking-[0.2em]">
            Testimonials
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold">
            What Our Guests Say
          </h2>
          <div className="mt-2 mx-auto w-12 h-0.5 bg-[#065F46]" />
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid md:grid-cols-3 gap-6 sm:gap-8"
        >
          {testimonials.map((t) => (
            <motion.div
              key={t.name}
              variants={itemAnim}
              className="bg-[#F5F5F5] p-6 sm:p-8"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className="text-[#065F46] fill-[#065F46]"
                  />
                ))}
              </div>
              <p className="text-black/70 leading-relaxed italic">
                &ldquo;{t.text}&rdquo;
              </p>
              <div className="mt-6 pt-4 border-t border-black/10">
                <p className="font-semibold text-sm">{t.name}</p>
                <p className="text-xs text-black/40">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
