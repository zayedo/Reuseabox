import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "Cart" };

export default function CartPage() {
  return (
    <>
      <PageHeader label="Shopping" title="Your Cart" />
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#f7faf7] flex items-center justify-center mx-auto mb-6 border border-gray-100">
            <ShoppingCart className="h-8 w-8 text-gray-300" />
          </div>
          <h2 className="text-xl font-bold text-[#00461a] mb-3">Your cart is empty</h2>
          <p className="text-gray-500 mb-8 text-sm">Add some boxes or packaging materials to get started.</p>
          <Link
            href="/boxes"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#00b48f] hover:bg-[#009e7c] text-white font-semibold rounded-lg transition-colors text-sm"
          >
            Shop Boxes
          </Link>
        </div>
      </section>
    </>
  );
}
