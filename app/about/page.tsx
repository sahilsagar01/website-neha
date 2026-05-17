import Link from "next/link";
import AnimatedSection from "@/app/components/AnimatedSection";
import AnimatedTimeline from "@/app/components/AnimatedTimeline";

const values = [
  { icon: "🏆", title: "Quality", desc: "We stock only genuine, certified products from authorized manufacturers." },
  { icon: "🤝", title: "Reliability", desc: "Consistent supply, on-time delivery, and dependable after-sales support." },
  { icon: "💡", title: "Innovation", desc: "Continuously expanding our portfolio with the latest industrial solutions." },
  { icon: "🌱", title: "Sustainability", desc: "Committed to responsible business practices and a greener tomorrow." },
];

export const metadata = {
  title: "About Us | Regency Electricals",
  description: "Learn about Regency Electricals Pvt. Ltd. — established in 2001, trusted industrial electrical solutions provider in Bengaluru.",
};

export default function AboutPage() {
  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-r from-[#1a2e28] to-[#364B45] text-white py-14 px-4">
        <AnimatedSection type="fadeUp" className="max-w-7xl mx-auto">
          <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Who We Are</span>
          <h1 className="text-4xl font-extrabold mt-2">About Us</h1>
          <p className="text-gray-300 mt-2">Trusted industrial electrical solutions provider since 2001.</p>
        </AnimatedSection>
      </section>

      {/* About content */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <AnimatedSection type="fadeLeft">
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Our Story</span>
            <h2 className="text-3xl font-extrabold text-[#232323] mt-2 mb-5">
              Regency Electricals Pvt. Ltd.
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Regency Electricals Pvt. Ltd., established in Bangalore in 2001, has become a trusted name in the industrial electrical supply sector. Known for our quality, reliability, and exceptional service, we are authorized dealers for multiple leading manufacturers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Our carefully curated selection of brands includes industry leaders known for their superior craftsmanship and cutting-edge technology. From renowned multinational corporations to niche manufacturers specializing in specific product categories, we bring the best to our customers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              Our dedication to innovation and customer satisfaction drives our continued growth. Today, we serve clients across various sectors with professionalism and efficiency.
            </p>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#0B9E82]">20+</div>
                <div className="text-xs text-gray-500 mt-1">Years Experience</div>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#0B9E82]">12,000+</div>
                <div className="text-xs text-gray-500 mt-1">Products</div>
              </div>
              <div className="w-px bg-gray-200" />
              <div className="text-center">
                <div className="text-3xl font-extrabold text-[#0B9E82]">2,450+</div>
                <div className="text-xs text-gray-500 mt-1">Customers</div>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection
            type="scaleIn"
            stagger={0.12}
            childSelector=".value-card"
            className="grid grid-cols-2 gap-4"
          >
            {values.map((v) => (
              <div key={v.title} className="value-card bg-gray-50 rounded-xl p-5 border border-gray-100">
                <div className="text-3xl mb-2">{v.icon}</div>
                <h4 className="font-bold text-[#232323] mb-1">{v.title}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection type="fadeUp" className="text-center mb-10">
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Our Journey</span>
            <h2 className="text-3xl font-extrabold text-[#232323] mt-1">Milestones</h2>
          </AnimatedSection>
          <AnimatedTimeline />
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#364B45] py-14 px-4 text-white text-center">
        <AnimatedSection type="fadeUp">
          <h2 className="text-3xl font-extrabold mb-3">Ready to work with us?</h2>
          <p className="text-white/80 mb-7 max-w-lg mx-auto">
            Explore our product catalogue or get in touch with our team for enquiries.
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
