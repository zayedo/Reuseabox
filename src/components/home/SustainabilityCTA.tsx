"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Leaf, ArrowRight, Recycle, TreePine } from "lucide-react";

export function SustainabilityCTA() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 bg-[#00461a] relative overflow-hidden" ref={ref}>
      {/* Background nature image */}
      <div className="absolute inset-0 overflow-hidden">
        <Image
          src="https://images.pexels.com/photos/28463991/pexels-photo-28463991.jpeg"
          alt="Aerial forest"
          fill
          className="object-cover opacity-20"
          sizes="100vw"
          priority
        />
      </div>

      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-80 h-80 rounded-full bg-[#00b48f]/10 blur-3xl translate-x-1/3 -translate-y-1/3" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#00b48f]/8 blur-2xl -translate-x-1/4 translate-y-1/4" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00b48f]/40 bg-[#00b48f]/10 text-[#00b48f] text-sm font-medium mb-6"
          >
            <Leaf className="h-3.5 w-3.5" />
            Our sustainability promise
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 leading-tight"
          >
            Reuse is always better{" "}
            <span className="text-[#00b48f]">than recycle</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg text-white/70 leading-relaxed mb-10"
          >
            Recycling cardboard is energy-intensive and degrades the fibre. Reuse
            extends the life of every box, saving significant resources with zero
            processing overhead. At Reuseabox, sustainability isn&apos;t a badge —
            it&apos;s the whole point.
          </motion.p>

          {/* Mini stat row */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="grid grid-cols-3 gap-4 mb-10"
          >
            {[
              { icon: TreePine, value: "3.5x", label: "more trees saved vs. recycling" },
              { icon: Recycle, value: "100%", label: "of our boxes are pre-used" },
              { icon: Leaf, value: "0", label: "new cardboard produced by us" },
            ].map((item) => (
              <div
                key={item.label}
                className="flex flex-col items-center gap-2 p-4 rounded-xl bg-white/5 border border-white/10"
              >
                <item.icon className="h-5 w-5 text-[#00b48f]" />
                <span className="text-2xl font-bold text-white">{item.value}</span>
                <span className="text-xs text-white/50 text-center leading-tight">
                  {item.label}
                </span>
              </div>
            ))}
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Link
              href="/sustainability"
              className="inline-flex items-center gap-2 px-8 py-4 bg-[#00b48f] hover:bg-[#009e7c] text-white font-semibold rounded-lg transition-colors text-base"
            >
              Our Sustainability Story
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
