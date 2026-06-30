"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, User, ShoppingCart, Menu, X, ChevronDown } from "lucide-react";
import { Logo, LogoWhite } from "@/components/ui/Logo";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const navLinks = [
  {
    label: "Cardboard Boxes",
    href: "/boxes",
    children: [
      { label: "Single Wall Boxes", href: "/boxes/single-wall" },
      { label: "Double Wall Boxes", href: "/boxes/double-wall" },
      { label: "Heavy Duty Boxes", href: "/boxes/heavy-duty" },
      { label: "Archive Boxes", href: "/boxes/archive" },
      { label: "Postal Boxes", href: "/boxes/postal" },
    ],
  },
  {
    label: "Shop by Use",
    href: "/shop-by-use",
    children: [
      { label: "Moving House", href: "/shop-by-use/moving" },
      { label: "Storage", href: "/shop-by-use/storage" },
      { label: "Office Moving", href: "/shop-by-use/office" },
      { label: "E-Commerce Shipping", href: "/shop-by-use/ecommerce" },
    ],
  },
  {
    label: "Packaging Materials",
    href: "/packaging-materials",
    children: [
      { label: "Packing Tape", href: "/packaging-materials/tape" },
      { label: "Bubble Wrap", href: "/packaging-materials/bubble-wrap" },
      { label: "Void Fill", href: "/packaging-materials/void-fill" },
      { label: "Packing Paper", href: "/packaging-materials/paper" },
    ],
  },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Sustainability", href: "/sustainability" },
  { label: "Contact Reuseabox", href: "/contact" },
  { label: "Podcast", href: "/podcast" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHero = !scrolled;

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-md"
          : "bg-[#00461a]"
      }`}
    >
      {/* Utility bar */}
      <div
        className={`border-b ${scrolled ? "border-gray-100" : "border-white/10"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex items-center justify-between gap-4">
          {/* Search */}
          <div className="flex items-center gap-2 flex-1 max-w-sm">
            <div className="relative flex-1">
              <Input
                type="search"
                placeholder="Search by keyword or SKU"
                className={`h-8 text-sm pl-3 pr-8 ${
                  scrolled
                    ? "border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400"
                    : "border-white/20 bg-white/10 text-white placeholder:text-white/60"
                }`}
              />
              <Search
                className={`absolute right-2 top-1/2 -translate-y-1/2 h-3.5 w-3.5 ${
                  scrolled ? "text-gray-400" : "text-white/60"
                }`}
              />
            </div>
            <Button
              size="sm"
              className="h-8 px-3 text-xs bg-[#00b48f] hover:bg-[#009e7c] text-white border-0"
            >
              Search
            </Button>
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-1">
            <Link
              href="/account"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-colors ${
                scrolled
                  ? "text-gray-700 hover:text-[#00461a] hover:bg-gray-50"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              <User className="h-4 w-4" />
              <span className="hidden sm:inline">Account</span>
            </Link>
            <Link
              href="/cart"
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded text-sm transition-colors ${
                scrolled
                  ? "text-gray-700 hover:text-[#00461a] hover:bg-gray-50"
                  : "text-white/90 hover:text-white hover:bg-white/10"
              }`}
            >
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">View cart</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo */}
          <Link href="/" className="shrink-0">
            {scrolled ? (
              <Logo className="h-6 w-auto" />
            ) : (
              <LogoWhite className="h-6 w-auto" />
            )}
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-0">
            {navLinks.map((link) =>
              link.children ? (
                <div
                  key={link.label}
                  className="relative group"
                  onMouseEnter={() => setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={`flex items-center gap-1 px-3 py-4 text-sm font-medium transition-colors ${
                      scrolled
                        ? "text-gray-700 hover:text-[#00461a]"
                        : "text-white/90 hover:text-white"
                    }`}
                  >
                    {link.label}
                    <ChevronDown className="h-3 w-3 transition-transform group-hover:rotate-180" />
                  </Link>
                  {/* Dropdown */}
                  <div className="absolute top-full left-0 w-52 bg-white rounded-lg shadow-lg border border-gray-100 py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                    {link.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-gray-700 hover:text-[#00461a] hover:bg-[#f7faf7] transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                </div>
              ) : (
                <Link
                  key={link.label}
                  href={link.href}
                  className={`px-3 py-4 text-sm font-medium transition-colors ${
                    scrolled
                      ? "text-gray-700 hover:text-[#00461a]"
                      : "text-white/90 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              )
            )}
          </nav>

          {/* Mobile hamburger */}
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger
              className={`lg:hidden p-2 rounded transition-colors ${
                scrolled
                  ? "text-gray-700 hover:bg-gray-100"
                  : "text-white hover:bg-white/10"
              }`}
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </SheetTrigger>
            <SheetContent side="right" className="w-80 p-0 bg-white">
              <div className="flex items-center justify-between px-6 py-4 border-b">
                <Logo className="h-6 w-auto" />
                <button
                  onClick={() => setMobileOpen(false)}
                  className="p-1 text-gray-500 hover:text-gray-700"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Mobile search */}
              <div className="px-6 py-4 border-b bg-[#f7faf7]">
                <div className="flex gap-2">
                  <Input
                    type="search"
                    placeholder="Search by keyword or SKU"
                    className="text-sm"
                  />
                  <Button
                    size="sm"
                    className="shrink-0 bg-[#00b48f] hover:bg-[#009e7c] text-white border-0"
                  >
                    <Search className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              {/* Mobile links */}
              <nav className="overflow-y-auto">
                {navLinks.map((link) => (
                  <div key={link.label}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between px-6 py-3.5 text-sm font-medium text-gray-800 hover:bg-[#f7faf7] hover:text-[#00461a] border-b border-gray-50 transition-colors"
                    >
                      {link.label}
                      {link.children && <ChevronDown className="h-4 w-4 text-gray-400" />}
                    </Link>
                    {link.children && (
                      <div className="bg-[#f7faf7]">
                        {link.children.map((child) => (
                          <Link
                            key={child.label}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block pl-10 pr-6 py-2.5 text-sm text-gray-600 hover:text-[#00461a] border-b border-gray-100 transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {/* Mobile account/cart */}
                <div className="px-6 py-4 flex gap-3">
                  <Link
                    href="/account"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#00461a] transition-colors"
                  >
                    <User className="h-4 w-4" />
                    Account
                  </Link>
                  <span className="text-gray-200">|</span>
                  <Link
                    href="/cart"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center gap-2 text-sm text-gray-700 hover:text-[#00461a] transition-colors"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    View cart
                  </Link>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
