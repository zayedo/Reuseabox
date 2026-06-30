import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { User, Package, Heart } from "lucide-react";
import Link from "next/link";

export const metadata: Metadata = { title: "My Account" };

export default function AccountPage() {
  return (
    <>
      <PageHeader label="Account" title="My Account" />
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
          <div className="w-16 h-16 rounded-full bg-[#00b48f]/10 flex items-center justify-center mx-auto mb-6">
            <User className="h-8 w-8 text-[#00b48f]" />
          </div>
          <h2 className="text-2xl font-bold text-[#00461a] mb-3">Sign in to your account</h2>
          <p className="text-gray-500 mb-8">Access your order history, saved boxes and account details.</p>
          <div className="flex gap-3 justify-center">
            <Link href="#" className="px-6 py-3 bg-[#00b48f] hover:bg-[#009e7c] text-white font-semibold rounded-lg transition-colors text-sm">
              Sign In
            </Link>
            <Link href="#" className="px-6 py-3 border border-gray-200 hover:border-[#00b48f] text-[#00461a] font-semibold rounded-lg transition-colors text-sm">
              Create Account
            </Link>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-4 max-w-xs mx-auto">
            {[
              { icon: Package, label: "Order History" },
              { icon: Heart, label: "Saved Items" },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-xl border border-gray-100 flex flex-col items-center gap-2 text-gray-400">
                <item.icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
