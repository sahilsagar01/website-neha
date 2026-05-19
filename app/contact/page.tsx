"use client";
import { useState, useRef } from "react";
import { MapPin, Phone, Mail, Clock, Loader2, Navigation } from "lucide-react";
import { useToast } from "@/app/components/Toast";

const DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=42+Rangaswamy+Temple+Road+Bengaluru+Karnataka+560053";

const MAP_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.8673496822!2d77.57340007507697!3d12.977157987324!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae15c3b8f5a3e7%3A0x0!2s42%2C+Rangaswamy+Temple+Rd%2C+Bengaluru%2C+Karnataka+560053!5e0!3m2!1sen!2sin!4v1716000000000!5m2!1sen!2sin";

const SOURCE_OPTIONS = [
  "Google Search",
  "Social Media",
  "Existing Customer",
  "Dealer Reference",
  "Advertisement",
  "Referral",
  "Direct Visit",
  "Other",
];

function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const { showToast } = useToast();

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
  e.preventDefault();

  setStatus("sending");

  try {
    const formData = new FormData(e.currentTarget);

    const payload = {
      name: formData.get("name"),
      phone: formData.get("phone"),
      email: formData.get("email"),
      company: formData.get("company"),
      source: formData.get("source"),
      message: formData.get("message"),
    };

    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      throw new Error("Failed");
    }

    setStatus("sent");

    formRef.current?.reset();

    showToast(
      "Enquiry sent! We'll get back to you shortly.",
      "success"
    );
  } catch (error) {
    console.error(error);

    showToast(
      "Something went wrong. Please try again.",
      "error"
    );

    setStatus("idle");
  }
}

  const inputCls =
    "w-full border border-gray-200 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:border-[#991B1E] transition-colors";

  return (
    <div>
      <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">
        Send a Message
      </span>
      <h2 className="text-2xl font-extrabold text-gray-900 mt-2 mb-6">
        Product Enquiry Form
      </h2>

      {status === "sent" ? (
        <div className="bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
          <div className="text-5xl mb-4">✅</div>
          <h3 className="text-xl font-extrabold text-green-800 mb-2">Enquiry Sent!</h3>
          <p className="text-green-700 text-sm mb-6">
            Thank you for reaching out. Our team will get back to you shortly at{" "}
            <strong>nehamarketingsales03@gmail.com</strong>.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="border border-gray-300 text-gray-600 font-bold px-6 py-2.5 rounded-full hover:border-[#991B1E] hover:text-[#991B1E] transition-colors text-sm"
          >
            Send Another
          </button>
        </div>
      ) : (
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
          {/* Name + Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">
                Full Name *
              </label>
              <input
                type="text"
                name="name"
                required
                placeholder="Your name"
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">
                Phone *
              </label>
              <input
                type="tel"
                name="phone"
                required
                placeholder="+91 XXXXX XXXXX"
                className={inputCls}
              />
            </div>
          </div>

          {/* Email + Company */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">
                Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="your@email.com"
                className={inputCls}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-700 block mb-1">
                Company
              </label>
              <input
                type="text"
                name="company"
                placeholder="Your company name"
                className={inputCls}
              />
            </div>
          </div>

          {/* How did you hear about us */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">
              How did you get to know about us? *
            </label>
            <select
              name="source"
              required
              defaultValue=""
              className={`${inputCls} text-gray-600 bg-white`}
            >
              <option value="" disabled>
                Select an option
              </option>
              {SOURCE_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>

          {/* Message */}
          <div>
            <label className="text-sm font-semibold text-gray-700 block mb-1">
              Message *
            </label>
            <textarea
              name="message"
              required
              rows={4}
              placeholder="Describe your requirement, quantity needed, or any questions..."
              className={`${inputCls} resize-none`}
            />
          </div>

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-full bg-[#991B1E] text-white font-bold py-3 rounded-full hover:bg-gray-900 transition-colors disabled:opacity-60 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="animate-spin w-4 h-4" /> Sending...
              </>
            ) : (
              "Send Enquiry"
            )}
          </button>
        </form>
      )}
    </div>
  );
}

export default function ContactPage() {
  const contactItems = [
    {
      Icon: MapPin,
      label: "Address",
      content: (
        <p className="text-gray-500 text-sm mt-0.5">
          42 Rangaswamy Temple Road,
          <br />
          Bengaluru, Karnataka 560053
        </p>
      ),
    },
    {
      Icon: Phone,
      label: "Phone",
      content: (
        <a
          href="tel:08041221836"
          className="text-[#991B1E] text-sm hover:underline mt-0.5 block font-semibold"
        >
          080 41221836
        </a>
      ),
    },
    {
      Icon: Mail,
      label: "Email",
      content: (
        <a
          href="mailto:nehamarketingsales03@gmail.com"
          className="text-[#991B1E] text-sm hover:underline mt-0.5 block break-all"
        >
          nehamarketingsales03@gmail.com
        </a>
      ),
    },
    {
      Icon: Clock,
      label: "Business Hours",
      content: (
        <>
          <p className="text-gray-500 text-sm mt-0.5">
            Monday – Saturday: 9:00 AM – 6:00 PM
          </p>
          <p className="text-gray-500 text-sm">Sunday: Closed</p>
        </>
      ),
    },
  ];

  return (
    <main>
      {/* Page header */}
      <section className="bg-gradient-to-r from-gray-900 to-[#991B1E] text-white py-14 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-red-300 font-semibold text-sm uppercase tracking-widest">
            Get In Touch
          </span>
          <h1 className="text-4xl font-extrabold mt-2">Contact Us</h1>
          <p className="text-gray-300 mt-2">
            We&apos;re here to help with product enquiries, bulk orders, and
            technical support.
          </p>
        </div>
      </section>

      {/* Contact cards */}
      <section className="py-12 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {contactItems.map(({ Icon, label, content }) => (
            <div
              key={label}
              className="bg-white rounded-xl p-5 border border-gray-100 hover:border-[#991B1E] hover:shadow-md transition-all"
            >
              <div className="w-10 h-10 bg-[#991B1E]/10 rounded-full flex items-center justify-center mb-3">
                <Icon className="w-4 h-4 text-[#991B1E]" />
              </div>
              <p className="font-bold text-gray-900 mb-1">{label}</p>
              {content}
            </div>
          ))}
        </div>
      </section>

      {/* Map + Form */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Map & info */}
          <div>
            <span className="text-[#991B1E] font-semibold text-sm uppercase tracking-widest">
              Our Location
            </span>
            <h2 className="text-2xl font-extrabold text-gray-900 mt-2 mb-6">
              Find Us
            </h2>

            <div className="space-y-4 mb-6">
              <div className="flex gap-3 items-start">
                <MapPin className="w-5 h-5 text-[#991B1E] mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-semibold text-gray-900">
                    Neha Marketing Associates
                  </p>
                  <p className="text-gray-500 text-sm">
                    42 Rangaswamy Temple Road, Bengaluru, Karnataka 560053
                  </p>
                </div>
              </div>
              <div className="flex gap-3 items-center">
                <Phone className="w-5 h-5 text-[#991B1E] flex-shrink-0" />
                <a
                  href="tel:08041221836"
                  className="text-gray-700 hover:text-[#991B1E] font-semibold transition-colors"
                >
                  080 41221836
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <Mail className="w-5 h-5 text-[#991B1E] flex-shrink-0" />
                <a
                  href="mailto:nehamarketingsales03@gmail.com"
                  className="text-gray-700 hover:text-[#991B1E] transition-colors break-all text-sm"
                >
                  nehamarketingsales03@gmail.com
                </a>
              </div>
            </div>

            {/* Get Directions button */}
            <a
              href={DIRECTIONS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-[#991B1E] text-white text-sm font-bold px-5 py-2.5 rounded-full hover:bg-gray-900 transition-colors mb-6"
            >
              <Navigation className="w-4 h-4" />
              Get Directions
            </a>

            {/* Corrected Google Maps embed — 42 Rangaswamy Temple Road, Bengaluru 560053 */}
            <div className="rounded-xl overflow-hidden border border-gray-200 w-full h-72">
              <iframe
                src={MAP_EMBED}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Neha Marketing Associates — 42 Rangaswamy Temple Road, Bengaluru"
              />
            </div>
          </div>

          {/* Contact form */}
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
