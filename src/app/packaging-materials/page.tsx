import type { Metadata } from "next";
import Image from "next/image";
import { PageHeader } from "@/components/layout/PageHeader";

export const metadata: Metadata = {
  title: "Packaging Materials",
  description: "Complete your order with packaging tape, bubble wrap, void fill, packing paper and more.",
};

const materials = [
  { name: "Brown Packing Tape", desc: "48mm × 66m rolls, strong adhesion", price: "£1.20 /roll", img: "https://images.pexels.com/photos/4498136/pexels-photo-4498136.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { name: "Fragile Tape", desc: "48mm × 66m, high-visibility warning tape", price: "£1.40 /roll", img: "https://images.pexels.com/photos/13521056/pexels-photo-13521056.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { name: "Bubble Wrap Roll", desc: "500mm × 100m, small bubble", price: "£12.00 /roll", img: "https://images.pexels.com/photos/13031754/pexels-photo-13031754.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { name: "Packing Paper", desc: "Acid-free, 500 sheets per pack", price: "£8.50 /pack", img: "https://images.pexels.com/photos/10793124/pexels-photo-10793124.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { name: "Void Fill (Kraft Paper)", desc: "Biodegradable, 70gsm, 50m roll", price: "£6.00 /roll", img: "https://images.pexels.com/photos/10418015/pexels-photo-10418015.jpeg?auto=compress&cs=tinysrgb&w=800" },
  { name: "Foam Wrap", desc: "300mm × 50m, 1mm thick", price: "£9.00 /roll", img: "https://images.pexels.com/photos/6144421/pexels-photo-6144421.jpeg?auto=compress&cs=tinysrgb&w=800" },
];

export default function PackagingMaterialsPage() {
  return (
    <>
      <PageHeader
        label="Materials"
        title="Packaging Materials"
        description="Everything you need to pack securely — tape, bubble wrap, void fill and more."
      />
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {materials.map((m) => (
              <div
                key={m.name}
                className="group border border-gray-100 rounded-2xl p-5 bg-white hover:border-[#00b48f]/40 hover:shadow-md transition-all"
              >
                <div className="relative w-full h-28 rounded-xl overflow-hidden mb-4">
                  <Image
                    src={m.img}
                    alt={m.name}
                    fill
                    className="object-cover"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <h3 className="font-semibold text-[#00461a] mb-1 group-hover:text-[#00b48f] transition-colors">
                  {m.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">{m.desc}</p>
                <div className="flex items-center justify-between">
                  <span className="font-bold text-[#00461a]">{m.price}</span>
                  <button className="px-4 py-1.5 rounded-lg bg-[#00461a] hover:bg-[#003515] text-white text-xs font-semibold transition-colors">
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
