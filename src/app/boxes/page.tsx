import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";
import { Filter } from "lucide-react";

export const metadata: Metadata = {
  title: "Cardboard Boxes",
  description: "Browse our full range of quality second-hand cardboard boxes — single wall, double wall, heavy duty, postal and archive boxes.",
};

const boxes = [
  { sku: "SWB-001", name: "Small Single Wall Box", size: "30 × 20 × 20 cm", qty: 12, price: "£0.45", img: "https://images.pexels.com/photos/9594423/pexels-photo-9594423.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "SWB-002", name: "Medium Single Wall Box", size: "40 × 30 × 30 cm", qty: 8, price: "£0.65", img: "https://images.pexels.com/photos/7309202/pexels-photo-7309202.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "SWB-003", name: "Large Single Wall Box", size: "60 × 40 × 40 cm", qty: 5, price: "£0.95", img: "https://images.pexels.com/photos/5025503/pexels-photo-5025503.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "DWB-001", name: "Medium Double Wall Box", size: "40 × 30 × 30 cm", qty: 15, price: "£0.85", img: "https://images.pexels.com/photos/31438304/pexels-photo-31438304.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "DWB-002", name: "Large Double Wall Box", size: "60 × 40 × 40 cm", qty: 10, price: "£1.20", img: "https://images.pexels.com/photos/6169022/pexels-photo-6169022.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "HDB-001", name: "Heavy Duty Box", size: "50 × 40 × 35 cm", qty: 7, price: "£1.50", img: "https://images.pexels.com/photos/6169055/pexels-photo-6169055.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "ARB-001", name: "Archive Box", size: "39 × 26 × 29 cm", qty: 20, price: "£0.75", img: "https://images.pexels.com/photos/4440800/pexels-photo-4440800.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "PST-001", name: "Small Postal Box", size: "20 × 15 × 10 cm", qty: 25, price: "£0.35", img: "https://images.pexels.com/photos/8015467/pexels-photo-8015467.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { sku: "PST-002", name: "Medium Postal Box", size: "30 × 20 × 15 cm", qty: 18, price: "£0.50", img: "https://images.pexels.com/photos/4440883/pexels-photo-4440883.jpeg?auto=compress&cs=tinysrgb&w=800" },
];

export default function BoxesPage() {
  return (
    <>
      <PageHeader
        label="Shop"
        title="Cardboard Boxes"
        description="Quality second-hand boxes in all sizes — tested, graded and ready to reuse."
      />
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Filter bar */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-sm text-gray-500">{boxes.length} boxes available</p>
            <button className="flex items-center gap-2 text-sm text-gray-700 border border-gray-200 rounded-lg px-4 py-2 hover:border-[#00b48f] transition-colors">
              <Filter className="h-4 w-4" />
              Filter & Sort
            </button>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {boxes.map((box) => (
              <div
                key={box.sku}
                className="group border border-gray-100 rounded-2xl p-5 bg-white hover:border-[#00b48f]/40 hover:shadow-md transition-all"
              >
                <div className="relative w-full h-36 rounded-xl overflow-hidden mb-4">
                  <Image
                    src={box.img}
                    alt={box.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div className="space-y-1.5">
                  <span className="text-xs text-gray-400 font-mono">{box.sku}</span>
                  <h3 className="font-semibold text-[#00461a] group-hover:text-[#00b48f] transition-colors">
                    {box.name}
                  </h3>
                  <p className="text-sm text-gray-500">{box.size}</p>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-gray-400">{box.qty} in stock</span>
                    <span className="font-bold text-[#00461a]">{box.price} /box</span>
                  </div>
                  <button className="w-full mt-3 py-2 rounded-lg bg-[#00461a] hover:bg-[#003515] text-white text-sm font-semibold transition-colors">
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
