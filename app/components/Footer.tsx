import Link from "next/link";
import { MapPin, Phone, Mail, ChevronRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Brand */}
        <div className="md:col-span-1">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-10 h-10 bg-[#991B1E] rounded-lg flex items-center justify-center flex-shrink-0">
              <span className="text-white font-extrabold text-sm">NMA</span>
            </div>
            <div className="leading-tight">
              <div className="font-extrabold text-white text-sm">Neha Marketing</div>
              <div className="font-semibold text-gray-400 text-xs">Associates</div>
            </div>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Trusted supplier of agricultural and industrial electrical components from globally recognized brands. Serving clients since 1994.
          </p>
          <div className="flex gap-3 mt-4">
            <a
              href="#"
              aria-label="Facebook"
              className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#991B1E] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="LinkedIn"
              className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#991B1E] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="#"
              aria-label="Instagram"
              className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center hover:bg-[#991B1E] transition-colors"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" />
              </svg>
            </a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-bold text-lg mb-4 text-[#991B1E]">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              ["Home", "/"],
              ["About Us", "/about"],
              ["Products Offered", "/products"],
              ["Services", "/services"],
              ["Our Partners", "/partners"],
              ["Contact Us", "/contact"],
            ].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="flex items-center gap-1.5 hover:text-[#991B1E] transition-colors">
                  <ChevronRight className="w-3.5 h-3.5" /> {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* What we supply */}
        <div>
          <h4 className="font-bold text-lg mb-4 text-[#991B1E]">What We Supply</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[
              "Electrical Contactors",
              "Motor Starters",
              "Circuit Breakers",
              "Overload Relays",
              "Control Panels",
              "Agricultural Components",
              "Industrial Switchgear",
              "Allied Electrical Parts",
            ].map((item) => (
              <li key={item} className="flex items-center gap-1.5">
                <ChevronRight className="w-3.5 h-3.5 text-[#991B1E]" /> {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-lg mb-4 text-[#991B1E]">Contact Us</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="flex gap-2 items-start">
              <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0 text-[#991B1E]" />
              <span>42 Rangaswamy Temple Road, Bengaluru, Karnataka 560053</span>
            </li>
            <li className="flex gap-2 items-center">
              <Phone className="w-4 h-4 flex-shrink-0 text-[#991B1E]" />
              <a href="tel:08041221836" className="hover:text-[#991B1E] transition-colors">080 41221836</a>
            </li>
            <li className="flex gap-2 items-center">
              <Mail className="w-4 h-4 flex-shrink-0 text-[#991B1E]" />
              <a href="mailto:Nehamarketingsales03@gmail.com" className="hover:text-[#991B1E] transition-colors break-all">
                Nehamarketingsales03@gmail.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} Neha Marketing Associates (NMA). All rights reserved.
      </div>
    </footer>
  );
}
