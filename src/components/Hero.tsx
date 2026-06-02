"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[100dvh] flex items-end overflow-hidden bg-white"
    >
      <img
        src="/images/hero-bg.png"
        alt="Bhoook Restaurant"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-white/60" />

      <div className="relative z-10 w-full px-4 pb-8 sm:px-6 lg:px-8 sm:pb-16 md:pb-24">
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
          className="text-[#065F46] text-xl sm:text-2xl md:text-3xl lg:text-4xl italic font-semibold leading-tight"
        >
          &ldquo;Taste That Ends Your <span className="text-[#065F46]">Bhook</span>.&rdquo;
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.25, ease: "easeOut" }}
          className="mt-2 sm:mt-4 max-w-lg text-xs sm:text-sm md:text-base text-[#065F46]/70 leading-relaxed"
        >
          Authentic Pakistani Flavors Crafted With Passion.
          <br />
          From sizzling BBQ to rich Karahi, every bite tells a story.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
          className="mt-4 sm:mt-6 flex flex-col sm:flex-row items-start gap-2 sm:gap-4"
        >
          <a
            href="#menu"
            className="inline-block px-5 sm:px-8 py-2.5 sm:py-3 bg-[#065F46] text-white text-xs sm:text-sm uppercase tracking-widest hover:bg-[#064E3B] transition-colors text-center w-auto"
          >
            Explore Menu
          </a>
          <a
            href="https://wa.me/923064895566?text=Assalam%20O%20Alaikum%2C%20I%20want%20to%20place%20an%20order%20from%20Bhoook%20Restaurant."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-5 sm:px-8 py-2.5 sm:py-3 border border-[#065F46] text-[#065F46] text-xs sm:text-sm uppercase tracking-widest hover:bg-[#065F46] hover:text-white transition-colors text-center w-auto"
          >
            Order Now
          </a>
        </motion.div>
      </div>

      <motion.div
        animate={{ y: [0, -15, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-4 sm:bottom-12 left-1/2 -translate-x-1/2 hidden sm:block"
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          className="text-[#065F46]/40"
        >
          <path d="M12 5v14M5 12l7 7 7-7" />
        </svg>
      </motion.div>
    </section>
  );
}
