import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/app/components/AnimatedSection";

export const metadata = {
  title: "Our Partners | Regency Electricals",
  description: "Regency Electricals is an authorized dealer for Siemens, LAPP, C&S, WAGO, Omron, OBO Bettermann, OJA Lightings, Connectwell, Elmeasure and more.",
};

const partners = [
  {
    name: "Siemens", logo: "/products/siemens-logo.png", category: "Automation & Switchgear",
    desc: "Global leader in industrial automation, drives, and low-voltage switchgear. We supply Siemens contactors, circuit breakers, PLCs, HMIs, and more.",
    products: ["SIMATIC S7 PLCs", "3RT Contactors", "5SL MCBs", "SENTRON Switchgear"],
    href: "/products?category=Automation+%26+PLCs",
  },
  {
    name: "LAPP", logo: "/products/lapp-logo.png", category: "Cables & Connectivity",
    desc: "World-leading manufacturer of integrated cable and connection solutions. ÖLFLEX, UNITRONIC, and HITRONIC product lines for every industrial application.",
    products: ["ÖLFLEX Control Cables", "UNITRONIC Data Cables", "SKINTOP Cable Glands", "EPIC Connectors"],
    href: "/products?category=Cables+%26+Wires",
  },
  {
    name: "C&S Electricals", logo: "/products/cs-logo.png", category: "Circuit Protection",
    desc: "India's leading manufacturer of low-voltage switchgear. C&S offers a comprehensive range of MCBs, MCCBs, ACBs, and distribution boards.",
    products: ["C60N MCBs", "C100N MCCBs", "ACBs", "Distribution Boards"],
    href: "/products?category=Circuit+Breakers",
  },
  {
    name: "WAGO", logo: "/products/wago-logo.png", category: "Terminal Blocks & Connectors",
    desc: "Pioneer of spring-clamp connection technology. WAGO's terminal blocks, connectors, and automation components are trusted worldwide.",
    products: ["221 LEVER-NUTS", "280 Terminal Blocks", "750 I/O Modules", "857 Power Supplies"],
    href: "/products?category=Terminal+Blocks",
  },
  {
    name: "Omron", logo: "/products/omron-logo.png", category: "Sensors & Safety",
    desc: "Japanese technology leader in industrial automation, sensing, and safety. Omron's sensors, relays, and controllers are used in critical applications worldwide.",
    products: ["E2B Proximity Sensors", "G9SA Safety Relays", "MY Power Relays", "CJ2 PLCs"],
    href: "/products?category=Sensors+%26+Switches",
  },
  {
    name: "OBO Bettermann", logo: "/products/obo-logo.png", category: "Cable Management",
    desc: "German specialist in cable management, cable protection, and surge protection systems. OBO products are used in buildings, industry, and infrastructure.",
    products: ["KK Cable Trunking", "WDK Cable Ducts", "Surge Protection Devices", "Floor Boxes"],
    href: "/products?category=Cable+Management",
  },
  {
    name: "Connectwell", logo: "/products/connectwell-logo.png", category: "Terminal Blocks",
    desc: "India's largest manufacturer of terminal blocks and wiring accessories. Connectwell offers a wide range of DIN rail terminal blocks for every application.",
    products: ["CTS Screw Terminal Blocks", "CTF Feed-through Terminals", "CTE End Brackets", "CTB Bridges"],
    href: "/products?category=Terminal+Blocks",
  },
  {
    name: "Elmeasure", logo: "/products/elmeasure-logo.png", category: "Meters & Measurement",
    desc: "Indian manufacturer of energy meters, power analyzers, and monitoring solutions. Elmeasure products support smart energy management with Modbus and IoT connectivity.",
    products: ["LG Energy Meters", "Alpha Power Analyzers", "Current Transformers", "Data Loggers"],
    href: "/products?category=Meters+%26+Measurement",
  },
  {
    name: "ABB", logo: "/products/abb-logo.png", category: "Drives & Switchgear",
    desc: "Global technology leader in electrification and automation. ABB's drives, motors, and switchgear are used in the most demanding industrial environments.",
    products: ["ACH580 Drives", "SACE Breakers", "AF Contactors", "CM Series Relays"],
    href: "/products",
  },
];

export default function PartnersPage() {
  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-r from-[#1a2e28] to-[#364B45] text-white py-14 px-4">
        <AnimatedSection type="fadeUp" className="max-w-7xl mx-auto">
          <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Authorized Dealer</span>
          <h1 className="text-4xl font-extrabold mt-2">Our Partners</h1>
          <p className="text-gray-300 mt-2 max-w-xl">
            We are proud authorized dealers for the world&apos;s leading industrial electrical brands.
          </p>
        </AnimatedSection>
      </section>

      {/* Logo strip */}
      <section className="bg-white py-10 px-4 border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection
            type="scaleIn"
            stagger={0.07}
            childSelector=".logo-chip"
            className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4 items-center"
          >
            {partners.map((p) => (
              <div key={p.name} className="logo-chip flex items-center justify-center h-14 bg-gray-50 rounded-xl p-2 border border-gray-100 hover:shadow-md transition-shadow">
                <Image src={p.logo} alt={p.name} width={80} height={36} className="object-contain max-h-9" />
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Partner cards */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-10">
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Brand Details</span>
            <h2 className="text-3xl font-extrabold text-[#232323] mt-1">Our Brand Portfolio</h2>
          </AnimatedSection>

          <AnimatedSection
            type="fadeUp"
            stagger={0.1}
            childSelector=".partner-card"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {partners.map((p) => (
              <div key={p.name} className="partner-card bg-white rounded-2xl border border-gray-100 hover:border-[#0B9E82] hover:shadow-md transition-all overflow-hidden flex flex-col">
                <div className="bg-gray-50 flex items-center justify-center h-28 px-8 border-b border-gray-100">
                  <Image src={p.logo} alt={p.name} width={160} height={70} className="object-contain max-h-16" />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <span className="text-xs text-[#0B9E82] font-semibold uppercase tracking-wide mb-1">{p.category}</span>
                  <h3 className="text-lg font-extrabold text-[#232323] mb-2">{p.name}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-4">{p.desc}</p>
                  <ul className="grid grid-cols-2 gap-1.5 mb-5">
                    {p.products.map((prod) => (
                      <li key={prod} className="text-xs text-gray-600 flex gap-1.5 items-start">
                        <span className="text-[#0B9E82] font-bold mt-0.5">✓</span>
                        {prod}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto">
                    <Link href={p.href} className="inline-block text-sm font-bold text-[#0B9E82] border border-[#0B9E82] px-4 py-2 rounded-full hover:bg-[#0B9E82] hover:text-white transition-colors">
                      View Products →
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#364B45] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Looking for a specific brand or product?</h2>
          <p className="text-white/80 mb-7 max-w-lg mx-auto">
            Contact us and our team will help you source the right product from our partner brands.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/products" className="bg-[#0B9E82] text-white font-bold px-7 py-3 rounded-full hover:bg-white hover:text-[#364B45] transition-colors">
              Browse Products
            </Link>
            <Link href="/contact" className="border border-white text-white font-bold px-7 py-3 rounded-full hover:bg-white hover:text-[#364B45] transition-colors">
              Contact Us
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
