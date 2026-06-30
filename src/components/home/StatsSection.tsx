"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { Trees, Wind, Zap, Droplets } from "lucide-react";

const stats = [
  {
    icon: Trees,
    value: 3.5,
    decimals: 1,
    separator: false,
    unit: "Trees",
    label: "Saved per tonne reused",
    color: "bg-green-50",
    iconColor: "text-green-600",
    borderColor: "border-green-100",
  },
  {
    icon: Wind,
    value: 1.1,
    decimals: 1,
    separator: false,
    unit: "Tonnes of CO₂",
    label: "Not released into the atmosphere",
    color: "bg-sky-50",
    iconColor: "text-sky-600",
    borderColor: "border-sky-100",
  },
  {
    icon: Zap,
    value: 16639,
    decimals: 0,
    separator: true,
    unit: "kWh of Energy",
    label: "Conserved per tonne reused",
    color: "bg-yellow-50",
    iconColor: "text-yellow-600",
    borderColor: "border-yellow-100",
  },
  {
    icon: Droplets,
    value: 201944,
    decimals: 0,
    separator: true,
    unit: "Litres of Water",
    label: "Saved per tonne reused",
    color: "bg-blue-50",
    iconColor: "text-blue-600",
    borderColor: "border-blue-100",
  },
];

export function StatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 bg-white" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-[#00b48f] mb-3">
            Environmental impact
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-[#00461a] mb-4">
            Every tonne reused instead of recycled saves:
          </h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Cardboard reuse is dramatically better for the environment than
            recycling. Here&apos;s what that means in real numbers.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.unit}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-2xl border p-6 ${stat.color} ${stat.borderColor} flex flex-col items-center text-center`}
            >
              <div
                className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-white shadow-sm`}
              >
                <stat.icon className={`h-6 w-6 ${stat.iconColor}`} />
              </div>
              <div className="text-4xl font-bold text-[#00461a] mb-1 tabular-nums">
                <AnimatedCounter
                  target={stat.value}
                  decimals={stat.decimals}
                  separator={stat.separator}
                />
              </div>
              <div className="text-sm font-semibold text-[#00461a] mb-1">
                {stat.unit}
              </div>
              <div className="text-xs text-gray-500 leading-relaxed">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Source note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="text-center text-xs text-gray-400 mt-8"
        >
          Based on industry research comparing cardboard reuse vs. recycling processes.
        </motion.p>
      </div>
    </section>
  );
}
