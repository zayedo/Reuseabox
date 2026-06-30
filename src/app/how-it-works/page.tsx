import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ShoppingBag, Package, RefreshCw, Truck, Star, Shield } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works",
  description: "Learn how Reuseabox works — from browsing and buying to using and returning your cardboard boxes.",
};

const steps = [
  {
    icon: ShoppingBag,
    step: "Step 1",
    title: "Browse & Choose Your Boxes",
    description:
      "Search by size, type or use case. Every box is listed with dimensions, wall thickness and available quantity. You can also search by SKU if you know exactly what you need.",
  },
  {
    icon: Truck,
    step: "Step 2",
    title: "We Deliver Fast",
    description:
      "Order before 2pm for same-day dispatch. We ship across the UK with tracked delivery. Free shipping on orders over £50.",
  },
  {
    icon: Package,
    step: "Step 3",
    title: "Pack, Move or Store",
    description:
      "Use your boxes for your move, storage project or shipping needs. Our boxes are quality-checked and graded so you know exactly what you&apos;re getting.",
  },
  {
    icon: RefreshCw,
    step: "Step 4",
    title: "Return or Pass On",
    description:
      "Done with the boxes? Return them to us and we&apos;ll prep them for the next customer, or simply pass them to a friend, neighbour or community group. Every reuse matters.",
  },
];

const faqs = [
  {
    q: "Are the boxes clean and in good condition?",
    a: "Yes. Every box we stock is inspected, graded and cleaned before listing. We have a strict quality policy — if a box isn&apos;t good enough to send, it gets recycled.",
  },
  {
    q: "What do the box grades mean?",
    a: "Grade A boxes are like-new. Grade B have minor cosmetic wear but are structurally sound. All grades are noted on product listings.",
  },
  {
    q: "Can I return boxes I no longer need?",
    a: "Absolutely. We actively encourage returns. Contact us and we&apos;ll arrange a collection or give you a drop-off point near you.",
  },
  {
    q: "Do you offer bulk orders for businesses?",
    a: "Yes. We have trade accounts for businesses with regular box needs. Contact us for pricing and availability.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <PageHeader
        label="Process"
        title="How It Works"
        description="Getting quality, sustainable boxes is simple. Here's everything you need to know."
      />

      {/* Steps */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {steps.map((step, i) => (
            <div key={step.step} className="flex gap-6">
              <div className="shrink-0 flex flex-col items-center">
                <div className="w-12 h-12 rounded-xl bg-[#00461a] flex items-center justify-center">
                  <step.icon className="h-6 w-6 text-white" />
                </div>
                {i < steps.length - 1 && (
                  <div className="flex-1 w-px bg-[#00b48f]/20 mt-3" style={{ minHeight: 48 }} />
                )}
              </div>
              <div className="pb-4">
                <span className="text-xs font-semibold text-[#00b48f] uppercase tracking-widest">
                  {step.step}
                </span>
                <h2 className="text-xl font-bold text-[#00461a] mt-1 mb-2">{step.title}</h2>
                <p className="text-gray-500 leading-relaxed">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Trust badges */}
      <section className="py-12 bg-[#f7faf7] border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Star, title: "Quality Guaranteed", desc: "Every box inspected and graded before dispatch" },
              { icon: Truck, title: "Fast UK Delivery", desc: "Same-day dispatch on orders before 2pm" },
              { icon: Shield, title: "Easy Returns", desc: "Return unused boxes — we'll prep them for the next customer" },
            ].map((item) => (
              <div key={item.title} className="flex flex-col items-center gap-3 p-6">
                <div className="w-12 h-12 rounded-xl bg-[#00b48f]/10 flex items-center justify-center">
                  <item.icon className="h-6 w-6 text-[#00b48f]" />
                </div>
                <h3 className="font-semibold text-[#00461a]">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="py-16 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#00461a] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-6">
            {faqs.map((faq) => (
              <div key={faq.q} className="border-b border-gray-100 pb-6">
                <h3 className="font-semibold text-[#00461a] mb-2">{faq.q}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#00b48f] hover:bg-[#009e7c] text-white font-semibold rounded-lg transition-colors text-sm"
            >
              Still have questions? Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
