"use client";
import Link from "next/link";
import { useState } from "react";
import { MapPin, Mail, Phone, Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products Offered", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Our Partners", href: "/partners" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 shadow-md">
      {/* Top bar */}
      <div className="bg-[#991B1E] text-white text-sm px-4 py-2 hidden md:flex justify-between items-center">
        <div className="flex gap-6 items-center">
          <span className="flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5" />
            42 Rangaswamy Temple Road, Bengaluru - 560053
          </span>
          <a href="mailto:nehamarketingsales03@gmail.com" className="flex items-center gap-1.5 hover:text-white/80 transition-colors">
            <Mail className="w-3.5 h-3.5" />
            nehamarketingsales03@gmail.com
          </a>
        </div>
        <a href="tel:08041221836" className="flex items-center gap-1.5 hover:text-white/80 transition-colors">
          <Phone className="w-3.5 h-3.5" />
          080 41221836
        </a>
      </div>

      {/* Main nav */}
      <nav className="bg-white px-4 py-3 flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#991B1E] rounded-lg flex items-center justify-center flex-shrink-0">
            <span className="text-white font-extrabold text-sm leading-none">NMA</span>
          </div>
          <div className="leading-tight">
            <div className="font-extrabold text-[#991B1E] text-sm">Neha Marketing</div>
            <div className="font-semibold text-gray-500 text-xs">Associates</div>
          </div>
        </Link>

        <ul className="hidden md:flex gap-6 font-semibold text-[14px] text-gray-700">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-[#991B1E] transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-gray-700"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden bg-white border-t px-4 pb-4 flex flex-col gap-1 font-semibold text-gray-700">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link
                href={l.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 border-b border-gray-100 hover:text-[#991B1E] transition-colors"
              >
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
