import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import Link from "next/link";
import { ArrowRight, Home, Building2, Package, Archive } from "lucide-react";

export const metadata: Metadata = {
  title: "Shop by Use",
  description: "Find the right cardboard boxes for your specific need — moving house, storage, e-commerce shipping and more.",
};

const uses = [
  {
    icon: Home,
    title: "Moving House",
    desc: "Everything you need for a smooth, sustainable move. Our packs include small, medium and large boxes to suit every room.",
    href: "/shop-by-use/moving",
    items: "12 bundles available",
  },
  {
    icon: Archive,
    title: "Storage",
    desc: "Stack-friendly, moisture-resistant boxes perfect for loft, garage or warehouse storage.",
    href: "/shop-by-use/storage",
    items: "8 options available",
  },
  {
    icon: Building2,
    title: "Office Moving",
    desc: "Strong archive and document boxes plus general packing boxes for office relocations of any size.",
    href: "/shop-by-use/office",
    items: "6 bundles available",
  },
  {
    icon: Package,
    title: "E-Commerce Shipping",
    desc: "Postal boxes and mailers in common shipping sizes — reliable, tested and ready for your products.",
    href: "/shop-by-use/ecommerce",
    items: "15 sizes available",
  },
];

export default function ShopByUsePage() {
  return (
    <>
      <PageHeader
        label="Shop"
        title="Shop by Use"
        description="Not sure which boxes you need? Start here — we've curated the right options for every common use case."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 gap-6">
            {uses.map((use) => (
              <Link
                key={use.title}
                href={use.href}
                className="group flex gap-5 p-6 rounded-2xl border border-gray-100 hover:border-[#00b48f]/30 hover:shadow-md transition-all bg-white"
              >
                <div className="shrink-0 w-12 h-12 rounded-xl bg-[#00b48f]/10 flex items-center justify-center group-hover:bg-[#00b48f]/20 transition-colors">
                  <use.icon className="h-6 w-6 text-[#00b48f]" />
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-[#00461a] group-hover:text-[#00b48f] transition-colors mb-1">
                    {use.title}
                  </h2>
                  <p className="text-sm text-gray-500 leading-relaxed mb-3">{use.desc}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-[#00b48f] font-medium">{use.items}</span>
                    <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-[#00b48f] group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
