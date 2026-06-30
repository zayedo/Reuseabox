"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    title: "Moving House",
    description: "Full range of sizes for a stress-free move",
    href: "/shop-by-use/moving",
    gradient: "from-[#00461a] to-[#006b28]",
    items: "47 boxes available",
    accent: "#00b48f",
  },
  {
    title: "Storage Boxes",
    description: "Stack-friendly, strong and dry",
    href: "/shop-by-use/storage",
    gradient: "from-[#1a3a00] to-[#00461a]",
    items: "32 boxes available",
    accent: "#7dd3b0",
  },
  {
    title: "Postal & E-Commerce",
    description: "Reliable boxes for safe shipping",
    href: "/shop-by-use/ecommerce",
    gradient: "from-[#004d1a] to-[#007a2a]",
    items: "28 boxes available",
    accent: "#00b48f",
  },
  {
    title: "Heavy Duty",
    description: "Double wall, built to handle the toughest loads",
    href: "/boxes/heavy-duty",
    gradient: "from-[#003015] to-[#00461a]",
    items: "19 boxes available",
    accent: "#4fd6a4",
  },
  {
    title: "Archive Boxes",
    description: "Neat, stackable document and office storage",
    href: "/boxes/archive",
    gradient: "from-[#00461a] to-[#005c22]",
    items: "12 boxes available",
    accent: "#7dd3b0",
  },
  {
    title: "Packaging Materials",
    description: "Tape, bubble wrap, void fill and more",
    href: "/packaging-materials",
    gradient: "from-[#006624] to-[#00461a]",
    items: "Essentials bundle available",
    accent: "#00b48f",
  },
];

export function ShopGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00b48f] mb-3">
              Shop by category
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#00461a]">
              Find Your Perfect Box
            </h2>
          </div>
          <Link
            href="/boxes"
            className="hidden sm:flex items-center gap-2 text-sm font-semibold text-[#00461a] hover:text-[#00b48f] transition-colors"
          >
            View all
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ y: -4 }}
              className="group"
            >
              <Link
                href={cat.href}
                className={`block relative rounded-2xl bg-gradient-to-br ${cat.gradient} p-6 h-44 overflow-hidden border border-white/10 transition-shadow group-hover:shadow-xl`}
              >
                {/* Decorative circle */}
                <div
                  className="absolute -right-8 -bottom-8 w-40 h-40 rounded-full opacity-10"
                  style={{ backgroundColor: cat.accent }}
                />

                <div className="relative z-10 flex flex-col h-full justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1.5">
                      {cat.title}
                    </h3>
                    <p className="text-sm text-white/65 leading-relaxed">
                      {cat.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-medium px-2.5 py-1 rounded-full"
                      style={{ backgroundColor: `${cat.accent}25`, color: cat.accent }}
                    >
                      {cat.items}
                    </span>
                    <ArrowRight
                      className="h-4 w-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        <div className="mt-6 text-center sm:hidden">
          <Link
            href="/boxes"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00461a] hover:text-[#00b48f] transition-colors"
          >
            View all boxes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
