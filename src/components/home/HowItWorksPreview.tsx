"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ShoppingBag, Package, RefreshCw, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: ShoppingBag,
    step: "01",
    title: "Browse & Buy",
    description:
      "Find the perfect boxes by size, type or use case. Order online with fast UK delivery.",
  },
  {
    icon: Package,
    step: "02",
    title: "Pack & Reuse",
    description:
      "Use our quality, tested boxes for your move, storage or shipping needs.",
  },
  {
    icon: RefreshCw,
    step: "03",
    title: "Return or Pass On",
    description:
      "Done with the boxes? Send them back or pass them to someone else — keeping them in circulation.",
  },
];

export function HowItWorksPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 bg-[#f7faf7]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00b48f] mb-3">
            Simple process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#00461a] mb-4">
            How Reuseabox Works
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Three easy steps to get quality boxes and reduce your environmental footprint.
          </p>
        </motion.div>

        {/* Nature image banner */}
        <motion.div
          initial={{ opacity: 0, scale: 1.02 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative w-full h-48 sm:h-60 rounded-2xl overflow-hidden mb-14"
        >
          <Image
            src="https://images.pexels.com/photos/32341325/pexels-photo-32341325.jpeg"
            alt="Sunlit forest path"
            fill
            className="object-cover"
            sizes="(max-width: 1280px) 100vw, 1280px"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#f7faf7]/60 via-transparent to-transparent" />
        </motion.div>

        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-10 left-1/6 right-1/6 h-px bg-gradient-to-r from-transparent via-[#00b48f]/30 to-transparent" />

          {steps.map((step, i) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="relative flex flex-col items-center text-center"
            >
              <div className="relative mb-6">
                <div className="w-20 h-20 rounded-2xl bg-white border border-[#00b48f]/20 shadow-sm flex items-center justify-center">
                  <step.icon className="h-8 w-8 text-[#00b48f]" />
                </div>
                <span className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-[#00461a] text-white text-xs font-bold flex items-center justify-center">
                  {step.step}
                </span>
              </div>
              <h3 className="text-lg font-semibold text-[#00461a] mb-2">
                {step.title}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed max-w-xs">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-10"
        >
          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#00b48f] hover:text-[#00461a] transition-colors"
          >
            Learn more about how it works
            <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
