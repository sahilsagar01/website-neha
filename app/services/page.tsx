import Link from "next/link";
import { Settings, Plug, Factory, HardHat, Check } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection";

export const metadata = {
  title: "Services | Neha Marketing Associates",
  description:
    "Neha Marketing Associates provides electrical supply solutions for machine manufacturers, control panel builders, end users, and project contractors.",
};

const services = [
  {
    Icon: Settings,
    title: "Machine Manufacturers",
    desc: "We supply precision electrical components to OEM machine builders. From contactors and relays to starters and sensors, we ensure your machines are built with the best components available.",
    points: [
      "Electrical contactors & starters",
      "Overload relays & protection devices",
      "Control components & accessories",
      "Agricultural electrical components",
    ],
  },
  {
    Icon: Plug,
    title: "Control Panel Manufacturers",
    desc: "Complete electrical solutions for panel builders. We stock everything needed for a control panel — from contactors and MCBs to terminal blocks and cable management.",
    points: [
      "Contactors & motor starters",
      "MCBs, MCCBs & circuit breakers",
      "Terminal blocks & wiring accessories",
      "Overload & protection relays",
    ],
  },
  {
    Icon: Factory,
    title: "End Users",
    desc: "Direct supply to factories, plants, and facilities with technical support and after-sales service. We understand operational requirements and provide solutions that minimize downtime.",
    points: [
      "Spare parts & replacement components",
      "Agricultural electrical components",
      "On-site technical consultation",
      "Fast dispatch & low lead times",
    ],
  },
  {
    Icon: HardHat,
    title: "Project Contractors",
    desc: "Bulk supply and project-specific sourcing for electrical contractors and EPC companies. We handle large orders with competitive pricing and reliable delivery timelines.",
    points: [
      "Bulk component supply",
      "Project-specific BOM sourcing",
      "Competitive pricing for large orders",
      "Dedicated project account manager",
    ],
  },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Page header */}
      <section className="bg-gradient-to-r from-gray-900 to-[#991B1E] text-white py-14 px-4">
        <AnimatedSection type="fadeUp" className="max-w-7xl mx-auto">
          <span className="text-red-300 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h1 className="text-4xl font-extrabold mt-2">Our Services</h1>
          <p className="text-gray-300 mt-2">Tailored electrical supply solutions for every type of customer.</p>
        </AnimatedSection>
      </section>

      {/* Service cards */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection
            type="fadeUp"
            stagger={0.1}
            childSelector=".service-card"
            className="grid grid-cols-1 md:grid-cols-2 gap-8"
          >
            {services.map(({ Icon, title, desc, points }) => (
              <div
                key={title}
                className="service-card bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-[#991B1E] hover:shadow-md transition-all flex flex-col"
              >
                <div className="w-12 h-12 bg-[#991B1E]/10 rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-6 h-6 text-[#991B1E]" />
                </div>
                <h3 className="text-xl font-extrabold text-gray-900 mb-3">{title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{desc}</p>
                <ul className="space-y-1.5 mb-6">
                  {points.map((pt) => (
                    <li key={pt} className="text-sm text-gray-600 flex gap-2 items-start">
                      <Check className="w-4 h-4 text-[#991B1E] mt-0.5 flex-shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Link
                    href="/contact"
                    className="inline-block text-sm font-bold text-[#991B1E] border border-[#991B1E] px-4 py-2 rounded-full hover:bg-[#991B1E] hover:text-white transition-colors"
                  >
                    Enquire →
                  </Link>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#991B1E] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Need a custom solution?</h2>
          <p className="text-white/80 mb-7 max-w-lg mx-auto">
            Our team is ready to help you find the right products for your specific requirements.
          </p>
          <Link
            href="/contact"
            className="bg-white text-[#991B1E] font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors"
          >
            Talk to Our Team
          </Link>
        </AnimatedSection>
      </section>
    </main>
  );
}
