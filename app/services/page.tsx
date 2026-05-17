import Link from "next/link";
import AnimatedSection from "@/app/components/AnimatedSection";

export const metadata = {
  title: "Services | Regency Electricals",
  description: "Regency Electricals provides electrical solutions for machine manufacturers, control panel builders, end users, project contractors, dealers and e-commerce.",
};

const services = [
  {
    icon: "⚙️",
    title: "Machine Manufacturers",
    desc: "We supply precision electrical components to OEM machine builders. From contactors and relays to PLCs and sensors, we ensure your machines are built with the best components available.",
    points: ["Siemens SIMATIC PLCs & HMIs", "Omron sensors & safety relays", "LAPP cables & connectors", "WAGO terminal blocks"],
  },
  {
    icon: "🔌",
    title: "Control Panel Manufacturers",
    desc: "Complete electrical solutions for panel builders. We stock everything needed for a control panel — from MCBs and MCCBs to busbars, terminal blocks, and cable management.",
    points: ["C&S MCBs, MCCBs & ACBs", "Siemens contactors & overload relays", "Connectwell & WAGO terminal blocks", "OBO Bettermann cable trunking"],
  },
  {
    icon: "🏭",
    title: "End Users",
    desc: "Direct supply to factories, plants, and facilities with technical support and after-sales service. We understand operational requirements and provide solutions that minimize downtime.",
    points: ["Spare parts & replacement components", "Energy meters & measurement devices", "Lighting solutions via OJA Lightings", "On-site technical consultation"],
  },
  {
    icon: "🏗️",
    title: "Project Contractors",
    desc: "Bulk supply and project-specific sourcing for electrical contractors and EPC companies. We handle large orders with competitive pricing and reliable delivery timelines.",
    points: ["Bulk cable supply (LAPP ÖLFLEX)", "Project-specific BOM sourcing", "Competitive pricing for large orders", "Dedicated project account manager"],
  },
  {
    icon: "🛒",
    title: "E-Commerce",
    desc: "Shop online at replonline.in for quick delivery of standard electrical products. Our e-commerce platform offers easy ordering, real-time stock visibility, and fast dispatch.",
    points: ["Online ordering 24/7", "Real-time stock availability", "Fast dispatch from Bengaluru", "Secure payment options"],
  },
  {
    icon: "🤝",
    title: "Dealers",
    desc: "We support a network of dealers across Karnataka and beyond. Become a Regency Electricals dealer and benefit from our extensive product range, competitive margins, and marketing support.",
    points: ["Competitive dealer margins", "Marketing & branding support", "Training on new products", "Dedicated dealer support team"],
  },
];

const support = [
  { icon: "🏆", title: "Warranty Support", desc: "Assisting customers with warranty claims and ensuring timely resolution of any issues covered by the warranty." },
  { icon: "🔧", title: "Technical Support", desc: "Providing assistance with product installation, setup, and troubleshooting technical issues." },
  { icon: "💬", title: "Continuous Communication", desc: "Keeping open lines of communication with customers to address any concerns or questions even after the sale is complete." },
];

export default function ServicesPage() {
  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-r from-[#1a2e28] to-[#364B45] text-white py-14 px-4">
        <AnimatedSection type="fadeUp" className="max-w-7xl mx-auto">
          <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">What We Offer</span>
          <h1 className="text-4xl font-extrabold mt-2">Our Services</h1>
          <p className="text-gray-300 mt-2">Tailored electrical supply solutions for every type of customer.</p>
        </AnimatedSection>
      </section>

      {/* Services grid */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection
            type="fadeUp"
            stagger={0.1}
            childSelector=".service-card"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            {services.map((s) => (
              <div key={s.title} className="service-card bg-gray-50 rounded-2xl p-7 border border-gray-100 hover:border-[#0B9E82] hover:shadow-md transition-all flex flex-col">
                <div className="text-4xl mb-3">{s.icon}</div>
                <h3 className="text-xl font-extrabold text-[#232323] mb-3">{s.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{s.desc}</p>
                <ul className="space-y-1.5 mb-6">
                  {s.points.map((pt) => (
                    <li key={pt} className="text-sm text-gray-600 flex gap-2">
                      <span className="text-[#0B9E82] font-bold mt-0.5">✓</span>
                      {pt}
                    </li>
                  ))}
                </ul>
                <div className="mt-auto">
                  <Link href="/contact" className="inline-block text-sm font-bold text-[#0B9E82] border border-[#0B9E82] px-4 py-2 rounded-full hover:bg-[#0B9E82] hover:text-white transition-colors">
                    Enquire →
                  </Link>
                </div>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* After-sales support */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-10">
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">After Sales</span>
            <h2 className="text-3xl font-extrabold text-[#232323] mt-1">Customer Support</h2>
          </AnimatedSection>

          <AnimatedSection
            type="fadeUp"
            stagger={0.15}
            childSelector=".support-card"
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {support.map((s) => (
              <div key={s.title} className="support-card bg-white rounded-xl p-7 border border-gray-100 text-center hover:shadow-md transition-shadow">
                <div className="text-4xl mb-3">{s.icon}</div>
                <h3 className="font-extrabold text-[#232323] mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B9E82] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Need a custom solution?</h2>
          <p className="text-white/80 mb-7 max-w-lg mx-auto">
            Our team is ready to help you find the right products for your specific requirements.
          </p>
          <Link href="/contact" className="bg-white text-[#0B9E82] font-bold px-8 py-3 rounded-full hover:bg-[#364B45] hover:text-white transition-colors">
            Talk to Our Team
          </Link>
        </AnimatedSection>
      </section>
    </main>
  );
}
