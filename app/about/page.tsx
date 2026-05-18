import Link from "next/link";
import { Trophy, Lightbulb, Handshake, Leaf } from "lucide-react";
import AnimatedSection from "@/app/components/AnimatedSection";

const values = [
  {
    Icon: Trophy,
    title: "Quality",
    desc: "We supply only genuine, certified products from authorized and globally recognized manufacturers.",
  },
  {
    Icon: Lightbulb,
    title: "Innovation",
    desc: "Continuously expanding our portfolio with the latest agricultural and industrial electrical solutions.",
  },
  {
    Icon: Handshake,
    title: "Reliability",
    desc: "Consistent supply, on-time delivery, and dependable after-sales support you can count on.",
  },
  {
    Icon: Leaf,
    title: "Sustainability",
    desc: "Committed to responsible business practices and supporting a greener, more efficient tomorrow.",
  },
];

export const metadata = {
  title: "About Us | Neha Marketing Associates",
  description:
    "Founded in Bangalore in 1994, Neha Marketing Associates is a trusted supplier of agricultural and industrial electrical components with 30+ years of experience.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Page header */}
      <section className="bg-gradient-to-r from-gray-900 to-[#991B1E] text-white py-14 px-4">
        <AnimatedSection type="fadeUp" className="max-w-7xl mx-auto">
          <span className="text-red-300 font-semibold text-sm uppercase tracking-widest">Who We Are</span>
          <h1 className="text-4xl font-extrabold mt-2">About Us</h1>
          <p className="text-gray-300 mt-2">Trusted agricultural &amp; industrial electrical solutions provider since 1994.</p>
        </AnimatedSection>
      </section>

      {/* About text */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection type="fadeUp">
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">Our Story</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2 mb-5">Neha Marketing Associates</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Founded in Bangalore in 1994, Neha Marketing Associates has earned a strong reputation as a trusted name in the agricultural and industrial electrical sector. With over three decades of experience, we specialize in supplying high-quality electrical contactors, starters, and allied components from globally recognized and reliable brands.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Over the years, we have built long-standing relationships with panel builders across India and international markets by consistently delivering quality products, dependable after-sales support, and the lowest possible lead times. Our commitment to reliability and customer satisfaction has helped us become a preferred partner for machine manufacturers, project contractors, dealers, and end users alike.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              At Neha Marketing Associates, we believe trust is built through consistency, technical expertise, and responsive service. Every product we supply reflects our focus on performance, durability, and value. Backed by industry knowledge and a customer-first approach, we continue to support businesses with solutions they can rely on for years to come.
            </p>
            <div className="flex gap-6 flex-wrap">
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#991B1E]">30+</div>
                <div className="text-xs text-gray-500 mt-1">Years Experience</div>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#991B1E]">India &amp; Global</div>
                <div className="text-xs text-gray-500 mt-1">Markets Served</div>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#991B1E]">1994</div>
                <div className="text-xs text-gray-500 mt-1">Founded in Bengaluru</div>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Feature cards — below the About text */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-8">
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">Our Values</span>
            <h2 className="text-2xl font-extrabold text-gray-900 mt-1">What We Stand For</h2>
          </AnimatedSection>
          <AnimatedSection type="scaleIn" stagger={0.12} childSelector=".value-card" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ Icon, title, desc }) => (
              <div
                key={title}
                className="value-card bg-white rounded-xl p-6 border border-gray-100 hover:border-[#991B1E] hover:shadow-md transition-all group text-center"
              >
                <div className="w-12 h-12 bg-[#991B1E]/10 rounded-xl flex items-center justify-center mb-4 mx-auto group-hover:bg-[#991B1E] transition-colors">
                  <Icon className="w-6 h-6 text-[#991B1E] group-hover:text-white transition-colors" />
                </div>
                <h4 className="font-bold text-gray-900 mb-2">{title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#991B1E] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Ready to work with us?</h2>
          <p className="text-white/80 mb-7 max-w-lg mx-auto">
            Explore our product catalogue or get in touch with our team for enquiries.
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
