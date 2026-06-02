"use client";

import { motion } from "framer-motion";

const images = [
  {
    emoji: "🍗",
    label: "BBQ",
    span: "row-span-2",
    url: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=500&fit=crop",
  },
  {
    emoji: "🍛",
    label: "Karahi",
    span: "",
    url: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop",
  },
  {
    emoji: "🍔",
    label: "Burgers",
    span: "",
    url: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&h=400&fit=crop",
  },
  {
    emoji: "🍚",
    label: "Biryani",
    span: "col-span-2",
    url: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=600&h=400&fit=crop",
  },
  {
    emoji: "🍡",
    label: "Desserts",
    span: "",
    url: "https://images.unsplash.com/photo-1551024506-0bccd828d307?w=600&h=400&fit=crop",
  },
  {
    emoji: "🥩",
    label: "Malai Boti",
    span: "",
    url: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&h=400&fit=crop",
  },
  {
    emoji: "🥘",
    label: "White Karahi",
    span: "row-span-2",
    url: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=500&fit=crop",
  },
  {
    emoji: "🍟",
    label: "Loaded Fries",
    span: "",
    url: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&h=400&fit=crop",
  },
];

export default function Gallery() {
  return (
    <section id="gallery" className="py-20 sm:py-28 bg-[#F5F5F5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#065F46] text-sm uppercase tracking-[0.2em]">
            Gallery
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold">
            Food & Ambience
          </h2>
          <div className="mt-2 mx-auto w-12 h-0.5 bg-[#065F46]" />
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 auto-rows-[160px] sm:auto-rows-[200px]">
          {images.map((img, i) => (
            <motion.div
              key={img.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className={`group relative overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 ${img.span || ""}`}
            >
              <img
                src={img.url}
                alt={img.label}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center">
                <span className="text-white text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  {img.label}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
