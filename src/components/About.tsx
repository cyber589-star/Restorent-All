"use client";

import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-16 sm:py-20 md:py-28 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-8 sm:gap-10 md:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="order-1"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <img
                src="/images/about-hero.jpg"
                alt="Bhoook Restaurant"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.7 }}
            className="order-2"
          >
            <span className="text-[#065F46] text-xs sm:text-sm uppercase tracking-[0.2em]">
              Our Story
            </span>
            <h2 className="mt-2 text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold leading-tight">
              Why Bhoook?
            </h2>
            <div className="mt-2 w-10 h-0.5 bg-[#065F46]" />
            <p className="mt-4 sm:mt-6 text-black/60 leading-relaxed text-sm sm:text-base md:text-lg">
              Bhoook Restaurant serves delicious Pakistani cuisine made with
              fresh ingredients, authentic recipes, and unforgettable flavors.
              We focus on quality, taste, and a memorable dining experience.
            </p>
            <p className="mt-3 sm:mt-4 text-black/60 leading-relaxed text-sm sm:text-base md:text-lg">
              Every dish is a celebration of tradition, prepared with passion by
              our expert chefs who bring decades of culinary mastery to your
              table.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
