"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: "2001", text: "Founded in Bengaluru as a small electrical components distributor." },
  { year: "2005", text: "Became authorized dealer for Siemens industrial products." },
  { year: "2010", text: "Expanded portfolio to include LAPP, C&S Electricals, and WAGO." },
  { year: "2015", text: "Crossed 1,000 active customers across Karnataka." },
  { year: "2020", text: "Added Omron, OBO Bettermann, Connectwell, and Elmeasure to portfolio." },
  { year: "2024", text: "Serving 2,450+ customers globally with 12,000+ products." },
];

export default function AnimatedTimeline() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll(".timeline-item");
      const line = el.querySelector(".timeline-line") as HTMLElement;

      // Animate the vertical line drawing down
      gsap.fromTo(
        line,
        { scaleY: 0, transformOrigin: "top center" },
        {
          scaleY: 1,
          duration: 1.4,
          ease: "power2.inOut",
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );

      // Stagger each milestone item
      gsap.fromTo(
        items,
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: "power3.out",
          stagger: 0.18,
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );

      // Animate dots popping in
      const dots = el.querySelectorAll(".timeline-dot");
      gsap.fromTo(
        dots,
        { scale: 0 },
        {
          scale: 1,
          duration: 0.4,
          ease: "back.out(2)",
          stagger: 0.18,
          scrollTrigger: { trigger: el, start: "top 85%" },
        }
      );
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="relative pl-8">
      <div className="timeline-line absolute left-0 top-0 bottom-0 w-0.5 bg-[#991B1E]" />
      <div className="space-y-8">
        {milestones.map((m) => (
          <div key={m.year} className="timeline-item relative">
            <div className="timeline-dot absolute -left-[2.15rem] w-5 h-5 rounded-full bg-[#991B1E] border-4 border-white shadow" />
            <span className="text-[#991B1E] font-extrabold text-lg">{m.year}</span>
            <p className="text-gray-600 mt-1">{m.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
