"use client";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Services", href: "/services" },
  { label: "Our Partners", href: "/partners" },
  { label: "Contact Us", href: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 shadow-md">
      {/* Top bar */}
      <div className="bg-[#364B45] text-white text-sm px-4 py-2 hidden md:flex justify-between items-center">
        <div className="flex gap-6">
          <span>📍 125, 2nd Main Road, Chamrajpet, Bengaluru - 560018</span>
          <span>✉ sales@regencyelectricals.com</span>
        </div>
        <span>📞 080 4123 03616 / 080 4120 3314</span>
      </div>

      {/* Main nav */}
      <nav className="bg-white px-4 py-3 flex items-center justify-between max-w-7xl mx-auto">
        <Link href="/">
          <Image src="/products/regency-logo.png" alt="Regency Electricals" width={120} height={60} className="object-contain h-14 w-auto" />
        </Link>

        {/* Desktop links */}
        <ul className="hidden md:flex gap-6 font-semibold text-[15px] text-gray-700">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-[#0B9E82] transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile hamburger */}
        <button className="md:hidden text-2xl" onClick={() => setOpen(!open)}>
          {open ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <ul className="md:hidden bg-white border-t px-4 pb-4 flex flex-col gap-3 font-semibold text-gray-700">
          {navLinks.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="block py-2 hover:text-[#0B9E82]">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
