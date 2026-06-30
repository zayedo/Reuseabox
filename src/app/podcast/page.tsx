import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Play, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Podcast",
  description: "The Reuseabox Podcast — conversations about sustainability, circular economy and reducing packaging waste.",
};

const episodes = [
  { ep: 12, title: "Why reuse always beats recycling — the data", date: "Jun 2025", duration: "38 min", desc: "We dig into the numbers behind cardboard reuse vs. recycling and why the difference is so significant." },
  { ep: 11, title: "Circular economy lessons from the packaging industry", date: "May 2025", duration: "42 min", desc: "Packaging experts share what's working, what isn't, and where the biggest wins are hiding." },
  { ep: 10, title: "How businesses can cut cardboard waste by 60%", date: "Apr 2025", duration: "35 min", desc: "Practical strategies any business can implement to dramatically reduce their packaging footprint." },
  { ep: 9, title: "The supply chain of a second-hand box", date: "Mar 2025", duration: "29 min", desc: "From collection to delivery — an inside look at how Reuseabox sources and grades its stock." },
  { ep: 8, title: "Why small changes add up to big environmental wins", date: "Feb 2025", duration: "44 min", desc: "We explore how individual decisions compound into meaningful environmental outcomes." },
  { ep: 7, title: "The future of sustainable packaging", date: "Jan 2025", duration: "51 min", desc: "Where is the packaging industry headed? What will sustainable supply chains look like in 2030?" },
];

export default function PodcastPage() {
  return (
    <>
      <PageHeader
        dark
        label="Listen"
        title="The Reuseabox Podcast"
        description="Conversations about sustainability, circular economy and reducing packaging waste — one box at a time."
      />

      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Subscribe bar */}
          <div className="flex flex-wrap gap-3 mb-10 p-4 bg-[#f7faf7] rounded-xl border border-gray-100">
            <p className="text-sm text-gray-600 flex-1 min-w-48">Subscribe wherever you listen to podcasts:</p>
            <div className="flex gap-2 flex-wrap">
              {["Spotify", "Apple Podcasts", "Google Podcasts"].map((platform) => (
                <span
                  key={platform}
                  className="px-3 py-1.5 rounded-lg bg-[#00461a] text-white text-xs font-medium cursor-pointer hover:bg-[#003515] transition-colors"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>

          {/* Episodes */}
          <div className="space-y-4">
            {episodes.map((ep, i) => (
              <div
                key={ep.ep}
                className={`group flex gap-4 p-5 rounded-xl border transition-all hover:border-[#00b48f]/30 hover:shadow-sm cursor-pointer ${
                  i === 0 ? "border-[#00b48f]/20 bg-[#f7faf7]" : "border-gray-100 bg-white"
                }`}
              >
                <button
                  className="shrink-0 w-11 h-11 rounded-full bg-[#00b48f] flex items-center justify-center group-hover:bg-[#009e7c] transition-colors mt-1"
                  aria-label={`Play episode ${ep.ep}`}
                >
                  <Play className="h-4 w-4 text-white fill-white ml-0.5" />
                </button>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-[#00b48f]">EP {ep.ep}</span>
                    {i === 0 && (
                      <span className="text-xs px-2 py-0.5 rounded-full bg-[#00461a] text-white font-medium">
                        Latest
                      </span>
                    )}
                    <span className="text-xs text-gray-400">{ep.date}</span>
                  </div>
                  <h3 className="font-semibold text-[#00461a] group-hover:text-[#00b48f] transition-colors mb-1">
                    {ep.title}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{ep.desc}</p>
                  <div className="flex items-center gap-1 mt-2 text-xs text-gray-400">
                    <Clock className="h-3.5 w-3.5" />
                    {ep.duration}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
