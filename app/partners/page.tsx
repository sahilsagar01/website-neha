import Image from "next/image";
import Link from "next/link";
import AnimatedSection from "@/app/components/AnimatedSection";

export const metadata = {
  title: "Our Partners | Neha Marketing Associates",
  description:
    "Neha Marketing Associates partners with Bharath Cutler Hammer (BCH) and is expanding its portfolio with Siemens, LAPP, C&S, ABB and more globally recognized brands.",
};

const bchProducts = [
  { src: "/partners/bch-motor-starter.png", label: "Motor Starters" },
  { src: "/partners/bch-automation.png",    label: "Automation" },
  { src: "/partners/bch-motor.png",         label: "Motors" },
  { src: "/partners/bch-switchgear.png",    label: "Switchgear" },
  { src: "/partners/bch-lighting.png",      label: "Lighting" },
];

const upcomingPartners = [
  { name: "Siemens",        logo: "/products/siemens-logo.png",     category: "Automation & Switchgear" },
  { name: "LAPP",           logo: "/products/lapp-logo.png",        category: "Cables & Connectivity" },
  { name: "C&S Electricals",logo: "/products/cs-logo.png",          category: "Circuit Protection" },
  { name: "ABB",            logo: "/products/abb-logo.png",         category: "Drives & Switchgear" },
  { name: "Omron",          logo: "/products/omron-logo.png",       category: "Sensors & Safety" },
  { name: "WAGO",           logo: "/products/wago-logo.png",        category: "Terminal Blocks" },
  { name: "OBO Bettermann", logo: "/products/obo-logo.png",         category: "Cable Management" },
  { name: "Connectwell",    logo: "/products/connectwell-logo.png", category: "Terminal Blocks" },
  { name: "Elmeasure",      logo: "/products/elmeasure-logo.png",   category: "Meters & Measurement" },
];

export default function PartnersPage() {
  return (
    <main>
      {/* Page header */}
      <section className="bg-gradient-to-r from-gray-900 to-[#991B1E] text-white py-14 px-4">
        <AnimatedSection type="fadeUp" className="max-w-7xl mx-auto">
          <span className="text-red-300 font-semibold text-sm uppercase tracking-widest">Brand Partners</span>
          <h1 className="text-4xl font-extrabold mt-2">Our Partners</h1>
          <p className="text-gray-300 mt-2 max-w-xl">
            We partner with globally recognized and reliable brands to bring you the best agricultural and industrial electrical components.
          </p>
        </AnimatedSection>
      </section>

      {/* ── EXISTING PARTNERS ── */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="mb-10">
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">Current Portfolio</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-1">Existing Partners</h2>
          </AnimatedSection>

          {/* BCH full-width feature card */}
          <AnimatedSection type="fadeUp" className="bg-white rounded-3xl border-2 border-[#991B1E] shadow-lg overflow-hidden">
            {/* Top: logo + info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
              {/* Left — logo + description */}
              <div className="p-8 md:p-10 flex flex-col justify-center">
                {/* BCH Logo */}
                <div className="mb-6">
                  <Image
                    src="/partners/bch-logo.jpg"
                    alt="Bharath Cutler Hammer (BCH)"
                    width={280}
                    height={100}
                    className="object-contain max-h-20 rounded-lg"
                  />
                </div>

                <span className="text-xs text-[#991B1E] font-semibold uppercase tracking-widest mb-2">
                  Contactors · Starters · Switchgear
                </span>
                <h3 className="text-2xl font-extrabold text-gray-900 mb-3">
                  Bharath Cutler Hammer (BCH)
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  Bharath Cutler Hammer (BCH) is a leading Indian manufacturer of electrical contactors, motor starters, overload relays, switchgear, and allied components. With decades of manufacturing excellence, BCH products are trusted by panel builders and industrial customers across India. NMA is an authorized partner for BCH.
                </p>

                <ul className="grid grid-cols-2 gap-2 mb-6">
                  {["Electrical Contactors", "Motor Starters", "Overload Relays", "Switchgear", "Automation Products", "Lighting Solutions"].map((item) => (
                    <li key={item} className="text-xs text-gray-600 flex gap-1.5 items-start">
                      <span className="text-[#991B1E] font-bold mt-0.5 flex-shrink-0">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="flex gap-3 flex-wrap">
                  <Link
                    href="/contact"
                    className="inline-block text-sm font-bold bg-[#991B1E] text-white px-5 py-2.5 rounded-full hover:bg-gray-900 transition-colors"
                  >
                    Enquire Now →
                  </Link>
                  <a
                    href="https://www.bchelectric.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block text-sm font-bold border border-gray-300 text-gray-600 px-5 py-2.5 rounded-full hover:border-[#991B1E] hover:text-[#991B1E] transition-colors"
                  >
                    Visit BCH Website ↗
                  </a>
                </div>
              </div>

              {/* Right — hero product image */}
              <div className="relative bg-gray-50 flex items-center justify-center min-h-72 md:min-h-full border-t md:border-t-0 md:border-l border-gray-100 overflow-hidden">
                <Image
                  src="/partners/bch-motor-starter.png"
                  alt="BCH Motor Starters"
                  width={480}
                  height={480}
                  className="object-contain w-full h-full max-h-80 md:max-h-full p-6"
                />
                <span className="absolute bottom-3 right-4 text-xs text-gray-400 font-medium">BCH Motor Starters</span>
              </div>
            </div>

            {/* Bottom: product image gallery */}
            <div className="border-t border-gray-100 bg-gray-50 px-8 py-6">
              <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-4">Product Range</p>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {bchProducts.map((p) => (
                  <div
                    key={p.label}
                    className="bg-white rounded-xl border border-gray-100 hover:border-[#991B1E] hover:shadow-md transition-all p-3 flex flex-col items-center gap-2 group"
                  >
                    <div className="w-full aspect-square flex items-center justify-center overflow-hidden rounded-lg bg-gray-50">
                      <Image
                        src={p.src}
                        alt={p.label}
                        width={160}
                        height={160}
                        className="object-contain w-full h-full group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <span className="text-xs font-semibold text-gray-600 group-hover:text-[#991B1E] transition-colors text-center">
                      {p.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ── UPCOMING PARTNERS ── */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="mb-10">
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">Expanding Portfolio</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-1">Upcoming Partners</h2>
            <p className="text-gray-500 mt-2 max-w-xl">
              We are continuously expanding our brand portfolio with more globally recognized partners.
            </p>
          </AnimatedSection>

          <AnimatedSection
            type="scaleIn"
            stagger={0.07}
            childSelector=".upcoming-card"
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5"
          >
            {upcomingPartners.map((p) => (
              <div
                key={p.name}
                className="upcoming-card bg-white rounded-xl border border-gray-200 hover:border-[#991B1E] hover:shadow-md transition-all p-5 flex flex-col items-center gap-3 group"
              >
                <div className="h-14 flex items-center justify-center">
                  <Image
                    src={p.logo}
                    alt={p.name}
                    width={130}
                    height={56}
                    className="object-contain max-h-12 grayscale group-hover:grayscale-0 transition-all duration-300"
                  />
                </div>
                <div className="text-center">
                  <p className="text-sm font-bold text-gray-800 group-hover:text-[#991B1E] transition-colors">{p.name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{p.category}</p>
                </div>
                <span className="text-[10px] font-semibold text-amber-600 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
                  Coming Soon
                </span>
              </div>
            ))}

            {/* More coming soon */}
            <div className="upcoming-card bg-[#991B1E]/5 rounded-xl border-2 border-dashed border-[#991B1E]/30 p-5 flex flex-col items-center justify-center gap-3 min-h-[160px]">
              <div className="w-12 h-12 bg-[#991B1E]/10 rounded-xl flex items-center justify-center">
                <svg className="w-6 h-6 text-[#991B1E]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-xs font-bold text-[#991B1E] text-center">More Coming Soon</p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#991B1E] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Looking for a specific brand or product?</h2>
          <p className="text-white/80 mb-7 max-w-lg mx-auto">
            Contact us and our team will help you source the right product from our partner brands.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Link href="/products" className="bg-white text-[#991B1E] font-bold px-7 py-3 rounded-full hover:bg-gray-100 transition-colors">
              View Catalogue
            </Link>
            <Link href="/contact" className="border border-white text-white font-bold px-7 py-3 rounded-full hover:bg-white hover:text-[#991B1E] transition-colors">
              Contact Us
            </Link>
          </div>
        </AnimatedSection>
      </section>
    </main>
  );
}
