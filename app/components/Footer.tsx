import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#1a2e28] text-white">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo + about */}
        <div className="md:col-span-1">
          <Image src="/products/regency-logo.png" alt="Regency Electricals" width={130} height={65} className="object-contain mb-4 brightness-200" />
          <p className="text-gray-400 text-sm leading-relaxed">
            Authorized dealer of top industrial electrical brands. Serving clients across sectors since 2001.
          </p>
          <div className="flex gap-3 mt-4">
            <a href="https://www.facebook.com/profile.php?id=100094764541692" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#364B45] rounded-full flex items-center justify-center hover:bg-[#0B9E82] transition-colors text-sm">f</a>
            <a href="https://www.linkedin.com/company/regency-electricals-pvt-ltd/" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#364B45] rounded-full flex items-center justify-center hover:bg-[#0B9E82] transition-colors text-sm">in</a>
            <a href="https://www.instagram.com/electricalsregency" target="_blank" rel="noopener noreferrer" className="w-8 h-8 bg-[#364B45] rounded-full flex items-center justify-center hover:bg-[#0B9E82] transition-colors text-sm">ig</a>
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-bold text-lg mb-4 text-[#0B9E82]">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {[["Home", "/"], ["About Us", "/about"], ["Products", "/products"], ["Services", "/services"], ["Our Partners", "/partners"], ["Contact Us", "/contact"]].map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-[#0B9E82] transition-colors">→ {label}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Product categories */}
        <div>
          <h4 className="font-bold text-lg mb-4 text-[#0B9E82]">Product Categories</h4>
          <ul className="space-y-2 text-gray-400 text-sm">
            {["Circuit Breakers", "Contactors & Relays", "Cables & Wires", "Terminal Blocks", "Automation & PLCs", "Sensors & Switches", "Meters & Measurement", "Cable Management"].map((cat) => (
              <li key={cat}>
                <Link href={`/products?category=${encodeURIComponent(cat)}`} className="hover:text-[#0B9E82] transition-colors">→ {cat}</Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="font-bold text-lg mb-4 text-[#0B9E82]">Contact Us</h4>
          <ul className="space-y-3 text-gray-400 text-sm">
            <li className="flex gap-2">
              <span className="mt-0.5">📍</span>
              <span>125, 2nd Main Road, Chamrajpet, Bengaluru, Karnataka - 560018</span>
            </li>
            <li>📞 080 4123 03616</li>
            <li>📞 080 4120 3314</li>
            <li>✉ sales@regencyelectricals.com</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#364B45] text-center py-4 text-gray-500 text-sm">
        © {new Date().getFullYear()} Regency Electricals Pvt. Ltd. All rights reserved.
      </div>
    </footer>
  );
}
