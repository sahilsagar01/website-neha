import Image from "next/image";
import Link from "next/link";
import products from "@/data/products.json";
import ProductCard from "./components/ProductCard";
import HeroAnimation from "./components/HeroAnimation";
import StatsCounter from "./components/StatsCounter";
import AnimatedSection from "./components/AnimatedSection";

const partners = [
  { name: "Siemens", logo: "/products/siemens-logo.png" },
  { name: "LAPP", logo: "/products/lapp-logo.png" },
  { name: "C&S Electricals", logo: "/products/cs-logo.png" },
  { name: "WAGO", logo: "/products/wago-logo.png" },
  { name: "Omron", logo: "/products/omron-logo.png" },
  { name: "OBO Bettermann", logo: "/products/obo-logo.png" },
  { name: "Connectwell", logo: "/products/connectwell-logo.png" },
  { name: "Elmeasure", logo: "/products/elmeasure-logo.png" },
  { name: "ABB", logo: "/products/abb-logo.png" },
];

const services = [
  { title: "Machine Manufacturers", icon: "⚙️", desc: "Supplying precision electrical components for OEM machine builders across industries." },
  { title: "Control Panel Manufacturers", icon: "🔌", desc: "Complete electrical solutions for panel builders — from MCBs to PLCs and wiring accessories." },
  { title: "End Users", icon: "🏭", desc: "Direct supply to factories and plants with technical support and after-sales service." },
  { title: "Project Contractors", icon: "🏗️", desc: "Bulk supply and project-specific sourcing for electrical contractors and EPC companies." },
];

const featured = products.slice(0, 4);

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#1a2e28] to-[#364B45] text-white py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <HeroAnimation>
            <div className="flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1">
                <span className="hero-badge text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">
                  Authorized Dealer · Bengaluru
                </span>
                <h1 className="hero-title text-4xl md:text-5xl font-extrabold mt-3 mb-5 leading-tight">
                  Delivering the Best<br />
                  <span className="text-[#0B9E82]">Electrical Products</span><br />
                  for Decades
                </h1>
                <p className="hero-desc text-gray-300 text-lg mb-8 max-w-lg">
                  Regency Electricals — your trusted source for industrial electrical components from the world&apos;s leading brands. Quality meets reliability, every time.
                </p>
                <div className="hero-btns flex gap-4 flex-wrap">
                  <Link href="/products" className="bg-[#0B9E82] hover:bg-white hover:text-[#364B45] text-white font-bold px-7 py-3 rounded-full transition-colors">
                    Browse Products
                  </Link>
                  <Link href="/contact" className="border border-white hover:bg-white hover:text-[#364B45] text-white font-bold px-7 py-3 rounded-full transition-colors">
                    Contact Us
                  </Link>
                </div>
              </div>
              <div className="hero-logo flex-1 flex justify-center">
                <Image src="/products/regency-logo.png" alt="Regency Electricals" width={320} height={160} className="object-contain brightness-200 opacity-90" />
              </div>
            </div>
          </HeroAnimation>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0B9E82] py-10 px-4">
        <StatsCounter />
      </section>

      {/* About snippet */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-12 items-center">
          <AnimatedSection type="fadeLeft" className="flex-1">
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">About Us</span>
            <h2 className="text-3xl font-extrabold text-[#232323] mt-2 mb-4">Trusted Since 2001</h2>
            <p className="text-gray-600 leading-relaxed mb-6">
              Regency Electricals Pvt. Ltd., established in Bangalore in 2001, has become a trusted name in the industrial electrical supply sector. Known for quality, reliability, and exceptional service, we are authorized dealers for multiple leading manufacturers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our dedication to innovation and customer satisfaction drives our continued growth. Today, we serve clients across various sectors with professionalism and efficiency.
            </p>
            <Link href="/about" className="inline-block bg-[#364B45] text-white font-bold px-6 py-3 rounded-full hover:bg-[#0B9E82] transition-colors">
              Learn More
            </Link>
          </AnimatedSection>

          <AnimatedSection
            type="fadeUp"
            delay={0.1}
            stagger={0.12}
            childSelector=".value-card"
            className="flex-1 grid grid-cols-2 gap-4"
          >
            {[
              { icon: "🏆", title: "Warranty Support", desc: "Assisting customers with warranty claims and timely resolution." },
              { icon: "🔧", title: "Technical Support", desc: "Product installation, setup, and troubleshooting assistance." },
              { icon: "💬", title: "Continuous Communication", desc: "Open lines of communication even after the sale is complete." },
              { icon: "🌱", title: "Sustainable Future", desc: "Committed to protecting the environment and responsible growth." },
            ].map((item) => (
              <div key={item.title} className="value-card bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div className="text-3xl mb-2">{item.icon}</div>
                <h4 className="font-bold text-[#232323] text-sm mb-1">{item.title}</h4>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="flex items-end justify-between mb-8">
            <div>
              <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Our Catalogue</span>
              <h2 className="text-3xl font-extrabold text-[#232323] mt-1">Featured Products</h2>
            </div>
            <Link href="/products" className="text-[#0B9E82] font-semibold hover:underline text-sm">
              View All →
            </Link>
          </AnimatedSection>

          <AnimatedSection
            type="scaleIn"
            stagger={0.1}
            childSelector=".product-card-wrap"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {featured.map((p) => (
              <div key={p.id} className="product-card-wrap">
                <ProductCard product={p} />
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-10">
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">What We Do</span>
            <h2 className="text-3xl font-extrabold text-[#232323] mt-1">Our Services</h2>
          </AnimatedSection>

          <AnimatedSection
            type="fadeUp"
            stagger={0.13}
            childSelector=".service-card"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {services.map((s) => (
              <div key={s.title} className="service-card bg-gray-50 rounded-xl p-6 border border-gray-100 hover:border-[#0B9E82] hover:shadow-md transition-all text-center">
                <div className="text-4xl mb-3">{s.icon}</div>
                <h3 className="font-bold text-[#232323] mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </AnimatedSection>

          <AnimatedSection type="fadeUp" delay={0.2} className="text-center mt-8">
            <Link href="/services" className="inline-block border-2 border-[#364B45] text-[#364B45] font-bold px-7 py-3 rounded-full hover:bg-[#364B45] hover:text-white transition-colors">
              All Services
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* Partners */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-10">
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Authorized Dealer</span>
            <h2 className="text-3xl font-extrabold text-[#232323] mt-1">Our Partners</h2>
          </AnimatedSection>

          <AnimatedSection
            type="scaleIn"
            stagger={0.07}
            childSelector=".partner-logo"
            className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-9 gap-4 items-center"
          >
            {partners.map((p) => (
              <div key={p.name} className="partner-logo bg-white rounded-xl p-3 flex items-center justify-center h-16 border border-gray-100 hover:shadow-md transition-shadow">
                <Image src={p.logo} alt={p.name} width={80} height={40} className="object-contain max-h-10" />
              </div>
            ))}
          </AnimatedSection>

          <AnimatedSection type="fadeUp" delay={0.2} className="text-center mt-8">
            <Link href="/partners" className="inline-block bg-[#364B45] text-white font-bold px-7 py-3 rounded-full hover:bg-[#0B9E82] transition-colors">
              View All Partners
            </Link>
          </AnimatedSection>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0B9E82] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Have questions? We are here to help you!</h2>
          <p className="text-white/80 mb-7 max-w-xl mx-auto">
            Get in touch with our team for product enquiries, bulk orders, or technical support.
          </p>
          <Link href="/contact" className="bg-white text-[#0B9E82] font-bold px-8 py-3 rounded-full hover:bg-[#364B45] hover:text-white transition-colors">
            Get In Touch
          </Link>
        </AnimatedSection>
      </section>
    </main>
  );
}
