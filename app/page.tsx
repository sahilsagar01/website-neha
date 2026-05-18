import Link from "next/link";
import Image from "next/image";
import { Shield, Wrench, MessageCircle, Settings, Plug, Factory, HardHat } from "lucide-react";
import AnimatedSection from "./components/AnimatedSection";
import HeroAnimation from "./components/HeroAnimation";
import StatsCounter from "./components/StatsCounter";

const services = [
  { title: "Machine Manufacturers", Icon: Settings, desc: "Supplying precision electrical components for OEM machine builders across industries." },
  { title: "Control Panel Manufacturers", Icon: Plug, desc: "Complete electrical solutions for panel builders — from contactors to starters and wiring accessories." },
  { title: "End Users", Icon: Factory, desc: "Direct supply to factories and plants with technical support and after-sales service." },
  { title: "Project Contractors", Icon: HardHat, desc: "Bulk supply and project-specific sourcing for electrical contractors and EPC companies." },
];

const valueCards = [
  { Icon: Shield, title: "Quality Products", desc: "Only genuine, certified products from authorized and globally recognized manufacturers." },
  { Icon: Wrench, title: "Technical Support", desc: "Product installation, setup, and troubleshooting assistance from our experienced team." },
  { Icon: MessageCircle, title: "Lowest Lead Times", desc: "Fast dispatch and reliable delivery to minimize downtime for your operations." },
  { Icon: Settings, title: "30+ Years Experience", desc: "Three decades of expertise in agricultural and industrial electrical components." },
];

const partnerLogos = [
  { name: "BCH", logo: "/partners/bch-logo.jpg", label: "Bharath Cutler Hammer" },
];

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-gray-900 via-[#1a0506] to-[#991B1E] text-white py-24 px-4 overflow-hidden">
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        <div className="max-w-7xl mx-auto relative">
          <HeroAnimation>
            <div className="flex flex-col md:flex-row items-center gap-12">
              <div className="flex-1 max-w-2xl">
                <span className="hero-badge inline-block bg-[#991B1E]/30 border border-[#991B1E] text-red-300 font-semibold text-xs uppercase tracking-widest px-3 py-1 rounded-full mb-4">
                  Trusted Since 1994 · Bengaluru
                </span>
                <h1 className="hero-title text-4xl md:text-5xl font-extrabold mt-3 mb-6 leading-tight">
                  Your Trusted Partner in<br />
                  <span className="text-[#ff6b6b]">Agricultural &amp; Industrial</span><br />
                  Electrical Components
                </h1>
                <p className="hero-desc text-gray-300 text-lg mb-8 leading-relaxed">
                  For 30+ years, Neha Marketing Associates has been a trusted partner in supplying high-quality agricultural and industrial electrical components from some of the world&apos;s most reliable and respected brands.
                </p>
                <div className="hero-btns flex gap-4 flex-wrap">
                  <Link href="/products" className="bg-[#991B1E] hover:bg-white hover:text-[#991B1E] text-white font-bold px-7 py-3 rounded-full transition-colors">
                    View Catalogue
                  </Link>
                  <Link href="/contact" className="border border-white hover:bg-white hover:text-gray-900 text-white font-bold px-7 py-3 rounded-full transition-colors">
                    Contact Us
                  </Link>
                </div>
              </div>
              <div className="hero-logo flex-1 flex justify-center">
                <div className="w-64 h-64 bg-white/5 border border-white/10 rounded-3xl flex flex-col items-center justify-center gap-3 backdrop-blur-sm">
                  <div className="w-20 h-20 bg-[#991B1E] rounded-2xl flex items-center justify-center">
                    <span className="text-white font-extrabold text-2xl">NMA</span>
                  </div>
                  <div className="text-center">
                    <div className="text-white font-extrabold text-lg">Neha Marketing</div>
                    <div className="text-gray-400 text-sm">Associates</div>
                    <div className="text-red-400 text-xs mt-1 font-semibold">Est. 1994 · Bengaluru</div>
                  </div>
                </div>
              </div>
            </div>
          </HeroAnimation>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#991B1E] py-10 px-4">
        <StatsCounter />
      </section>

      {/* About snippet */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <AnimatedSection type="fadeLeft" className="flex-1">
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-2 mb-4">Trusted Since 1994</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Founded in Bangalore in 1994, Neha Marketing Associates has earned a strong reputation as a trusted name in the agricultural and industrial electrical sector. With over three decades of experience, we specialize in supplying high-quality electrical contactors, starters, and allied components from globally recognized brands.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              We have built long-standing relationships with panel builders across India and international markets by consistently delivering quality products, dependable after-sales support, and the lowest possible lead times.
            </p>
            <Link href="/about" className="inline-block bg-[#991B1E] text-white font-bold px-6 py-3 rounded-full hover:bg-gray-900 transition-colors">
              Learn More
            </Link>
          </AnimatedSection>

          <AnimatedSection type="fadeUp" delay={0.1} stagger={0.12} childSelector=".value-card" className="flex-1 grid grid-cols-2 gap-4">
            {valueCards.map(({ Icon, title, desc }) => (
              <div key={title} className="value-card bg-gray-50 rounded-xl p-5 border border-gray-100 hover:border-[#991B1E] hover:shadow-md transition-all">
                <div className="w-10 h-10 bg-[#991B1E]/10 rounded-lg flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-[#991B1E]" />
                </div>
                <h4 className="font-bold text-gray-900 text-sm mb-1">{title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-10">
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">What We Do</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-1">Our Services</h2>
          </AnimatedSection>

          <AnimatedSection type="fadeUp" stagger={0.13} childSelector=".service-card" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map(({ title, Icon, desc }) => (
              <div key={title} className="service-card bg-white rounded-xl p-6 border border-gray-100 hover:border-[#991B1E] hover:shadow-md transition-all text-center">
                <div className="w-12 h-12 bg-[#991B1E]/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-[#991B1E]" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </AnimatedSection>

          <AnimatedSection type="fadeUp" delay={0.2} className="text-center mt-8">
            <Link href="/services" className="inline-block border-2 border-[#991B1E] text-[#991B1E] font-bold px-7 py-3 rounded-full hover:bg-[#991B1E] hover:text-white transition-colors">
              All Services
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Partners strip */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-10">
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">Our Partners</span>
            <h2 className="text-3xl font-extrabold text-gray-900 mt-1">Brands We Represent</h2>
          </AnimatedSection>

          <AnimatedSection type="scaleIn" stagger={0.1} childSelector=".partner-chip" className="flex flex-wrap justify-center gap-4">
            {partnerLogos.map((p) => (
              <div key={p.name} className="partner-chip bg-white border border-gray-200 rounded-xl px-8 py-5 flex flex-col items-center gap-3 hover:border-[#991B1E] hover:shadow-md transition-all min-w-[180px]">
                <Image
                  src={p.logo}
                  alt={p.label}
                  width={140}
                  height={56}
                  className="object-contain max-h-12"
                />
                <span className="text-xs font-semibold text-gray-600 text-center">{p.label}</span>
              </div>
            ))}
          </AnimatedSection>

          <AnimatedSection type="fadeUp" delay={0.2} className="text-center mt-8">
            <Link href="/partners" className="inline-block bg-[#991B1E] text-white font-bold px-7 py-3 rounded-full hover:bg-gray-900 transition-colors">
              View All Partners
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#991B1E] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Have questions? We are here to help you!</h2>
          <p className="text-white/80 mb-7 max-w-xl mx-auto">
            Get in touch with our team for product enquiries, bulk orders, or technical support.
          </p>
          <Link href="/contact" className="bg-white text-[#991B1E] font-bold px-8 py-3 rounded-full hover:bg-gray-100 transition-colors">
            Get In Touch
          </Link>
        </AnimatedSection>
      </section>
    </main>
  );
}
