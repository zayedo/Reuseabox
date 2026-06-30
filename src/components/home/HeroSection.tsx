"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Leaf } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen bg-[#00461a] flex items-center overflow-hidden">
      {/* Background video */}
      <video
        className="absolute inset-0 w-full h-full object-cover opacity-[0.18]"
        autoPlay
        muted
        loop
        playsInline
        poster="https://images.pexels.com/videos/10883697/pictures/preview-0.jpeg"
        src="https://videos.pexels.com/video-files/10883697/10883697-hd_1280_720_30fps.mp4"
      />

      {/* Decorative circles */}
      <div className="absolute top-1/4 right-0 w-96 h-96 rounded-full bg-[#00b48f]/10 blur-3xl translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-64 h-64 rounded-full bg-[#00b48f]/15 blur-2xl -translate-x-1/3 translate-y-1/3" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-24">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#00b48f]/40 bg-[#00b48f]/10 text-[#00b48f] text-sm font-medium mb-6"
          >
            <Leaf className="h-3.5 w-3.5" />
            Reuse. Not just Recycle.
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
          >
            Give Cardboard{" "}
            <span className="text-[#00b48f]">a Second Life</span>
          </motion.h1>

          {/* Subtext */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg sm:text-xl text-white/75 leading-relaxed mb-10 max-w-2xl"
          >
            We collect, clean and resell quality cardboard boxes — saving trees,
            CO₂, energy and water with every single order. Better for your wallet.
            Better for the planet.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap gap-4"
          >
            <Link
              href="/boxes"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#00b48f] hover:bg-[#009e7c] text-white font-semibold rounded-lg transition-colors text-base"
            >
              Shop Boxes
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/30 hover:border-white/60 text-white font-semibold rounded-lg transition-colors text-base hover:bg-white/5"
            >
              How It Works
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-12 flex flex-wrap gap-6"
          >
            {[
              "Free UK delivery over £50",
              "Same-day dispatch",
              "Quality guaranteed",
            ].map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-sm text-white/60"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[#00b48f] shrink-0" />
                {item}
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5"
      >
        <span className="text-xs text-white/40 uppercase tracking-widest">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-0.5 h-8 bg-gradient-to-b from-white/30 to-transparent rounded-full"
        />
      </motion.div>
    </section>
  );
}
