"use client";
import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import emailjs from "@emailjs/browser";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ID = "service_iwjnlbk";
const TEMPLATE_ID = "template_9j3elbe";
const PUBLIC_KEY = "WdhUke1JK1F8dHKY4";

function ContactForm() {
  const ref = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, x: 50 }, {
        opacity: 1, x: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formRef.current) return;
    setStatus("sending");
    try {
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY);
      setStatus("sent");
      formRef.current.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div ref={ref}>
      <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Send a Message</span>
      <h2 className="text-2xl font-extrabold text-[#232323] mt-2 mb-6">Product Enquiry Form</h2>

      {status === "sent" ? (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h3 className="text-xl font-extrabold text-green-800 mb-2">Enquiry Sent Successfully!</h3>
          <p className="text-green-700 text-sm mb-6">
            Thank you for reaching out. Our team will get back to you within 1 business day at{" "}
            <strong>sales@regencyelectricals.com</strong>.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Link href="/products" className="bg-[#0B9E82] text-white font-bold px-6 py-2.5 rounded-full hover:bg-[#364B45] transition-colors text-sm">
              Browse Products
            </Link>
            <button onClick={() => setStatus("idle")} className="border border-gray-300 text-gray-600 font-bold px-6 py-2.5 rounded-full hover:border-[#0B9E82] hover:text-[#0B9E82] transition-colors text-sm">
              Send Another
            </button>
          </div>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">Full Name *</label>
              <input type="text" name="name" required placeholder="Your name"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]" />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">Phone *</label>
              <input type="tel" name="phone" required placeholder="+91 XXXXX XXXXX"
                className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]" />
            </div>
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">Email</label>
            <input type="email" name="email" placeholder="your@email.com"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]" />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">Company</label>
            <input type="text" name="company" placeholder="Your company name"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82]" />
          </div>

          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">Product / Category of Interest</label>
            <select name="category" className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82] text-gray-600">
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
            <textarea name="message" required rows={4} placeholder="Describe your requirement, quantity needed, or any questions..."
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#0B9E82] resize-none" />
          </div>

          {status === "error" && (
            <div className="bg-red-50 border border-red-200 rounded-lg px-4 py-3">
              <p className="text-red-600 text-sm font-semibold mb-1">Failed to send — please try one of these:</p>
              <ul className="text-sm text-red-500 space-y-1">
                <li>→ Click <strong>Send Enquiry</strong> again to retry</li>
                <li>→ Email us directly at{" "}
                  <a href="mailto:sales@regencyelectricals.com" className="underline font-semibold">
                    sales@regencyelectricals.com
                  </a>
                </li>
                <li>→ Call us on <strong>080 4123 03616</strong></li>
              </ul>
            </div>
          )}

          <button type="submit" disabled={status === "sending"}
            className="w-full bg-[#0B9E82] text-white font-bold py-3 rounded-full hover:bg-[#364B45] transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2">
            {status === "sending" ? (
              <>
                <svg className="animate-spin w-4 h-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                </svg>
                Sending...
              </>
            ) : "Send Enquiry"}
          </button>
        </form>
      )}

      {status === "idle" && (
        <p className="text-xs text-gray-400 mt-3 text-center">
          We typically respond within 1 business day.{" "}
          <Link href="/products" className="text-[#0B9E82] hover:underline">Browse products</Link> while you wait.
        </p>
      )}
    </div>
  );
}

function ContactInfo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el, { opacity: 0, x: -50 }, {
        opacity: 1, x: 0, duration: 0.8, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 88%" },
      });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref}>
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

      <div className="mt-8 rounded-xl overflow-hidden border border-gray-100 h-52">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.0!2d77.5667!3d12.9716!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzE3LjgiTiA3N8KwMzQnMDAuMSJF!5e0!3m2!1sen!2sin!4v1234567890"
          width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy"
          referrerPolicy="no-referrer-when-downgrade" title="Regency Electricals Location"
        />
      </div>
    </div>
  );
}

export default function ContactPage() {
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = headerRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(el.children, { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.12, ease: "power3.out" });
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <main>
      <section className="bg-gradient-to-r from-[#1a2e28] to-[#364B45] text-white py-14 px-4">
        <div ref={headerRef} className="max-w-7xl mx-auto">
          <span className="text-[#0B9E82] font-semibold text-sm uppercase tracking-widest">Get In Touch</span>
          <h1 className="text-4xl font-extrabold mt-2">Contact Us</h1>
          <p className="text-gray-300 mt-2">We&apos;re here to help with product enquiries, bulk orders, and technical support.</p>
        </div>
      </section>

      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          <ContactInfo />
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
