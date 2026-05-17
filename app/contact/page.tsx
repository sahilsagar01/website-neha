import Link from "next/link";

export const metadata = {
  title: "Contact Us | Regency Electricals",
  description: "Get in touch with Regency Electricals Pvt. Ltd. for product enquiries, bulk orders, or technical support.",
};

export default function ContactPage() {
  return (
    <main>
      {/* Header */}
      <section className="bg-gradient-to-r from-[#1a2e28] to-[#364B45] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h1 className="text-4xl font-extrabold mt-2">Contact Us</h1>
          <p className="text-gray-300 mt-2">We&apos;re here to help with product enquiries, bulk orders, and technical support.</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact info */}
          <div>
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Our Details</span>
            <h2 className="text-2xl font-extrabold text-[#232323] mt-2 mb-6">Reach Us Directly</h2>

            <div className="space-y-5">
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#0B9E82]/10 rounded-full flex items-center justify-center text-lg flex-shrink-0">📍</div>
                <div>
                  <p className="font-bold text-[#232323]">Address</p>
                  <p className="text-gray-500 text-sm mt-0.5">125, 2nd Main Road, Chamrajpet,<br />Bengaluru, Karnataka - 560018</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#0B9E82]/10 rounded-full flex items-center justify-center text-lg flex-shrink-0">📞</div>
                <div>
                  <p className="font-bold text-[#232323]">Phone</p>
                  <p className="text-gray-500 text-sm mt-0.5">080 4123 03616</p>
                  <p className="text-gray-500 text-sm">080 4120 3314</p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#0B9E82]/10 rounded-full flex items-center justify-center text-lg flex-shrink-0">✉</div>
                <div>
                  <p className="font-bold text-[#232323]">Email</p>
                  <a href="mailto:sales@regencyelectricals.com" className="text-[#0B9E82] text-sm hover:underline mt-0.5 block">
                    sales@regencyelectricals.com
                  </a>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 bg-[#0B9E82]/10 rounded-full flex items-center justify-center text-lg flex-shrink-0">🕐</div>
                <div>
                  <p className="font-bold text-[#232323]">Business Hours</p>
                  <p className="text-gray-500 text-sm mt-0.5">Monday – Saturday: 9:00 AM – 6:00 PM</p>
                  <p className="text-gray-500 text-sm">Sunday: Closed</p>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-8">
              <p className="font-bold text-[#232323] mb-3">Follow Us</p>
              <div className="flex gap-3">
                <a href="https://www.facebook.com/profile.php?id=100094764541692" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#364B45] text-white rounded-full flex items-center justify-center hover:bg-[#0B9E82] transition-colors text-sm font-bold">f</a>
                <a href="https://www.linkedin.com/company/regency-electricals-pvt-ltd/" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#364B45] text-white rounded-full flex items-center justify-center hover:bg-[#0B9E82] transition-colors text-sm font-bold">in</a>
                <a href="https://www.instagram.com/electricalsregency" target="_blank" rel="noopener noreferrer"
                  className="w-10 h-10 bg-[#364B45] text-white rounded-full flex items-center justify-center hover:bg-[#0B9E82] transition-colors text-sm font-bold">ig</a>
              </div>
            </div>

            {/* Map embed */}
            <div className="mt-8 rounded-xl overflow-hidden border border-gray-100 h-52">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5667!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzQnMDAuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Regency Electricals Location"
              />
            </div>
          </div>

          {/* Enquiry form */}
          <div>
            <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Send a Message</span>
            <h2 className="text-2xl font-extrabold text-[#232323] mt-2 mb-6">Product Enquiry Form</h2>

            <form
              action="https://formsubmit.co/sales@regencyelectricals.com"
              method="POST"
              className="space-y-4"
            >
              <input type="hidden" name="_subject" value="New Enquiry from Regency Electricals Website" />
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_next" value="https://regencyelectricals.vercel.app/contact?sent=true" />

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-1">Full Name *</label>
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your name"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]"
                  />
                </div>
                <div>
                  <label className="text-sm font-semibold text-gray-700 block mb-1">Phone *</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]"
                  />
                </div>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1">Email</label>
                <input
                  type="email"
                  name="email"
                  placeholder="your@email.com"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1">Company</label>
                <input
                  type="text"
                  name="company"
                  placeholder="Your company name"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]"
                />
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1">Product / Category of Interest</label>
                <select
                  name="category"
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82] text-gray-600"
                >
                  <option value="">Select a category</option>
                  <option>Circuit Breakers</option>
                  <option>Contactors &amp; Relays</option>
                  <option>Cables &amp; Wires</option>
                  <option>Terminal Blocks</option>
                  <option>Automation &amp; PLCs</option>
                  <option>Sensors &amp; Switches</option>
                  <option>Meters &amp; Measurement</option>
                  <option>Cable Management</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="text-sm font-semibold text-gray-700 block mb-1">Message *</label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  placeholder="Describe your requirement, quantity needed, or any questions..."
                  className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82] resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#0B9E82] text-white font-bold py-3 rounded-full hover:bg-[#364B45] transition-colors"
              >
                Send Enquiry
              </button>
            </form>

            <p className="text-xs text-gray-400 mt-3 text-center">
              We typically respond within 1 business day.{" "}
              <Link href="/products" className="text-[#0B9E82] hover:underline">Browse products</Link> while you wait.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
