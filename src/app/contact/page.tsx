import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Contact Reuseabox",
  description: "Get in touch with the Reuseabox team — we're here to help with orders, returns, bulk enquiries and anything else.",
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        label="Get in touch"
        title="Contact Reuseabox"
        description="Questions about your order? Want to arrange a return? Need bulk pricing? We're here."
      />

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact info */}
            <div>
              <h2 className="text-xl font-bold text-[#00461a] mb-6">Get in Touch</h2>
              <div className="space-y-5 mb-10">
                {[
                  { icon: Mail, label: "Email", value: "hello@reuseabox.co.uk", href: "mailto:hello@reuseabox.co.uk" },
                  { icon: Phone, label: "Phone", value: "01234 567 890", href: "tel:+441234567890" },
                  { icon: MapPin, label: "Location", value: "United Kingdom", href: null },
                  { icon: Clock, label: "Hours", value: "Mon–Fri, 9am–5pm", href: null },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-[#00b48f]/10 flex items-center justify-center shrink-0 mt-0.5">
                      <item.icon className="h-4 w-4 text-[#00b48f]" />
                    </div>
                    <div>
                      <p className="text-xs text-gray-400 mb-0.5">{item.label}</p>
                      {item.href ? (
                        <a
                          href={item.href}
                          className="text-sm font-medium text-[#00461a] hover:text-[#00b48f] transition-colors"
                        >
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-[#00461a]">{item.value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-xl bg-[#f7faf7] border border-[#00b48f]/15">
                <h3 className="font-semibold text-[#00461a] mb-1 text-sm">Bulk Orders & Trade Accounts</h3>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Need boxes regularly for your business? We offer trade pricing and priority fulfilment for commercial customers. Email us or use the form.
                </p>
              </div>
            </div>

            {/* Contact form */}
            <div className="bg-[#f7faf7] rounded-2xl border border-gray-100 p-8">
              <h2 className="text-xl font-bold text-[#00461a] mb-6">Send a Message</h2>
              <form className="space-y-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">First name</label>
                    <Input placeholder="Jane" className="bg-white" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-600 mb-1.5">Last name</label>
                    <Input placeholder="Smith" className="bg-white" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Email</label>
                  <Input type="email" placeholder="jane@example.com" className="bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Subject</label>
                  <Input placeholder="Order enquiry, bulk pricing, return..." className="bg-white" />
                </div>
                <div>
                  <label className="block text-xs font-medium text-gray-600 mb-1.5">Message</label>
                  <textarea
                    rows={5}
                    placeholder="Tell us how we can help..."
                    className="w-full rounded-md border border-input bg-white px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring resize-none"
                  />
                </div>
                <Button className="w-full bg-[#00b48f] hover:bg-[#009e7c] text-white border-0">
                  Send Message
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
