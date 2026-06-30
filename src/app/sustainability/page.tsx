import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Trees, Wind, Zap, Droplets, Leaf, Recycle, ArrowRight } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sustainability",
  description: "Learn about Reuseabox's commitment to sustainability and the environmental impact of reusing cardboard boxes.",
};

const impactStats = [
  { icon: Trees, value: "3.5", unit: "Trees", desc: "saved per tonne reused vs. recycled" },
  { icon: Wind, value: "1.1", unit: "Tonnes CO₂", desc: "not released per tonne reused" },
  { icon: Zap, value: "16,639", unit: "kWh", desc: "energy saved per tonne reused" },
  { icon: Droplets, value: "201,944", unit: "Litres", desc: "water saved per tonne reused" },
];

const principles = [
  {
    icon: Recycle,
    title: "Reuse Over Recycle",
    body: "Recycling cardboard breaks down the fibres and requires significant energy and water. Reuse keeps the material in its current form for longer, extracting maximum value before it reaches the recycling stage.",
  },
  {
    icon: Leaf,
    title: "Zero New Cardboard",
    body: "We don't produce any new cardboard. Every box we sell has already lived a first life. By giving it a second, we prevent the need to manufacture a replacement.",
  },
  {
    icon: Trees,
    title: "Traceable Impact",
    body: "We track the weight of every box we resell. That weight is converted into real environmental savings — trees, CO₂, energy and water — so you can see the direct impact of your order.",
  },
];

export default function SustainabilityPage() {
  return (
    <>
      <PageHeader
        dark
        label="Our mission"
        title="Sustainability at Reuseabox"
        description="We exist because reusing cardboard is dramatically better for the environment than recycling it. Here's why that matters."
      />

      {/* Impact stats */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-[#00461a] mb-3">
              Per Tonne of Cardboard Reused
            </h2>
            <p className="text-gray-500 max-w-xl mx-auto text-sm">
              These are the resources saved compared to sending the same weight of cardboard to recycling.
            </p>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {impactStats.map((s) => (
              <div
                key={s.unit}
                className="text-center p-6 rounded-2xl border border-[#00b48f]/15 bg-[#f7faf7]"
              >
                <div className="w-10 h-10 rounded-lg bg-[#00b48f]/10 flex items-center justify-center mx-auto mb-4">
                  <s.icon className="h-5 w-5 text-[#00b48f]" />
                </div>
                <div className="text-3xl font-bold text-[#00461a] mb-1">{s.value}</div>
                <div className="text-sm font-semibold text-[#00461a] mb-1">{s.unit}</div>
                <div className="text-xs text-gray-500">{s.desc}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles */}
      <section className="py-16 bg-[#f7faf7]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-bold text-[#00461a] text-center mb-12">
            Our Sustainability Principles
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {principles.map((p) => (
              <div key={p.title} className="bg-white rounded-2xl p-8 border border-gray-100">
                <div className="w-10 h-10 rounded-xl bg-[#00461a] flex items-center justify-center mb-5">
                  <p.icon className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-[#00461a] mb-3">{p.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{p.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#00461a] text-center">
        <div className="max-w-xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-white mb-4">
            Every box you buy makes a difference
          </h2>
          <p className="text-white/70 text-sm mb-8">
            Join thousands of households and businesses choosing reuse. The planet will thank you.
          </p>
          <Link
            href="/boxes"
            className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#00b48f] hover:bg-[#009e7c] text-white font-semibold rounded-lg transition-colors"
          >
            Shop Sustainable Boxes <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}
