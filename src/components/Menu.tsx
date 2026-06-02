"use client";

import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";

interface MenuItem {
  name: string;
  price: string;
  image: string;
}

interface Category {
  title: string;
  items: MenuItem[];
}

const categories: Category[] = [
  {
    title: "BBQ",
    items: [
      {
        name: "Malai Boti",
        price: "Rs 750",
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=400&fit=crop",
      },
      {
        name: "Chicken Tikka",
        price: "Rs 450",
        image: "https://images.unsplash.com/photo-1604503468506-a8da13d82791?w=600&h=400&fit=crop",
      },
    ],
  },
  {
    title: "Karahi",
    items: [
      {
        name: "Chicken Karahi",
        price: "Rs 1,500",
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=600&h=400&fit=crop",
      },
      {
        name: "Mutton Karahi",
        price: "Rs 2,800",
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600&h=400&fit=crop",
      },
    ],
  },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
};

const itemAnim = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Menu() {
  return (
    <section id="menu" className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#065F46] text-sm uppercase tracking-[0.2em]">
            Our Menu
          </span>
          <h2 className="mt-3 text-3xl sm:text-4xl md:text-5xl font-bold">
            Explore Our Flavors
          </h2>
          <div className="mt-2 mx-auto w-12 h-0.5 bg-[#065F46]" />
        </motion.div>

        {categories.map((cat) => (
          <div key={cat.title} className="mb-16 last:mb-0">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-bold mb-6 tracking-tight"
            >
              {cat.title}
            </motion.h3>

            <motion.div
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6"
            >
              {cat.items.map((item) => (
                <motion.div
                  key={item.name}
                  variants={itemAnim}
                  className="group bg-[#F5F5F5] rounded-none hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-4 sm:p-5 flex flex-col flex-1">
                    <h4 className="font-semibold text-base sm:text-lg leading-tight">
                      {item.name}
                    </h4>
                    <p className="text-[#065F46] font-bold text-sm sm:text-base mt-1">
                      {item.price}
                    </p>
                    <button className="mt-auto pt-4 flex items-center gap-2 text-xs uppercase tracking-wider text-black/60 hover:text-[#065F46] transition-colors">
                      <ShoppingCart size={14} />
                      Add to Cart
                    </button>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        ))}
      </div>
    </section>
  );
}
