"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 30,   suffix: "+", label: "Years Experience",    noFormat: false },
  { value: 1994, suffix: "",  label: "Founded in Bengaluru", noFormat: true  },
  { value: 100,  suffix: "+", label: "Clients Served",       noFormat: false },
];

export default function StatsCounter() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      const counters = el.querySelectorAll(".counter-val");

      gsap.fromTo(
        el,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%" },
        }
      );

      counters.forEach((counter, i) => {
        const target = stats[i].value;
        const obj = { val: 0 };
        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: "power2.out",
          delay: i * 0.15,
          scrollTrigger: { trigger: el, start: "top 88%" },
          onUpdate() {
            const formatted = (!stats[i].noFormat && target >= 1000)
                ? Math.round(obj.val).toLocaleString()
                : Math.round(obj.val).toString();
            counter.textContent = formatted + stats[i].suffix;
          },
        });
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="max-w-4xl mx-auto grid grid-cols-3 gap-4 text-center text-white">
      {stats.map((s) => (
        <div key={s.label}>
          <div className="counter-val text-4xl font-extrabold">0{s.suffix}</div>
          <div className="text-sm mt-1 opacity-90">{s.label}</div>
        </div>
      ))}
    </div>
  );
}
