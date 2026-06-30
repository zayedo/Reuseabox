"use client";

import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Mic, Play, ArrowRight } from "lucide-react";

const episodes = [
  {
    episode: "EP 12",
    title: "Why reuse always beats recycling — the data",
    duration: "38 min",
    date: "Jun 2025",
  },
  {
    episode: "EP 11",
    title: "Circular economy lessons from the packaging industry",
    duration: "42 min",
    date: "May 2025",
  },
  {
    episode: "EP 10",
    title: "How businesses can cut cardboard waste by 60%",
    duration: "35 min",
    date: "Apr 2025",
  },
];

export function PodcastTeaser() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 bg-[#f7faf7]" ref={ref}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#00461a]/10 text-[#00461a] text-sm font-medium mb-6">
              <Mic className="h-3.5 w-3.5" />
              The Reuseabox Podcast
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#00461a] mb-4">
              Conversations on a Circular Future
            </h2>
            <p className="text-gray-500 leading-relaxed mb-8">
              We talk to sustainability leaders, packaging experts and business
              owners about reducing waste, reusing materials and building a
              circular economy — one box at a time.
            </p>
            <Link
              href="/podcast"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#00461a] hover:bg-[#003515] text-white font-semibold rounded-lg transition-colors text-sm"
            >
              Browse all episodes
              <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>

          {/* Right: episode list */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {episodes.map((ep, i) => (
              <motion.div
                key={ep.episode}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.2 + i * 0.1 }}
                className="group flex items-center gap-4 p-4 bg-white rounded-xl border border-gray-100 hover:border-[#00b48f]/30 hover:shadow-md transition-all cursor-pointer"
              >
                <button
                  className="shrink-0 w-10 h-10 rounded-full bg-[#00b48f] flex items-center justify-center group-hover:bg-[#009e7c] transition-colors"
                  aria-label={`Play ${ep.title}`}
                >
                  <Play className="h-4 w-4 text-white fill-white ml-0.5" />
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className="text-xs font-semibold text-[#00b48f]">
                      {ep.episode}
                    </span>
                    <span className="text-xs text-gray-400">{ep.date}</span>
                  </div>
                  <p className="text-sm font-medium text-[#00461a] truncate group-hover:text-[#00b48f] transition-colors">
                    {ep.title}
                  </p>
                </div>
                <span className="shrink-0 text-xs text-gray-400 ml-2">
                  {ep.duration}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
