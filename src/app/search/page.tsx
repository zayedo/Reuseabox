import type { Metadata } from "next";
import { PageHeader } from "@/components/layout/PageHeader";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = { title: "Search" };

export default function SearchPage() {
  return (
    <>
      <PageHeader label="Find" title="Search" description="Search by keyword, box type or SKU number." />
      <section className="py-16 bg-white">
        <div className="max-w-2xl mx-auto px-4 sm:px-6">
          <div className="flex gap-3 mb-12">
            <Input
              type="search"
              placeholder="Keyword or SKU (e.g. SWB-001, double wall, archive)"
              className="text-sm"
            />
            <Button className="bg-[#00b48f] hover:bg-[#009e7c] text-white border-0 shrink-0">
              <Search className="h-4 w-4 mr-2" />
              Search
            </Button>
          </div>
          <div className="text-center text-gray-400 py-12">
            <Search className="h-8 w-8 mx-auto mb-3 opacity-30" />
            <p className="text-sm">Enter a keyword or SKU to search our catalogue</p>
          </div>
        </div>
      </section>
    </>
  );
}
