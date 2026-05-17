"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type AnimationType = "fadeUp" | "fadeLeft" | "fadeRight" | "fadeIn" | "scaleIn";

interface Options {
  type?: AnimationType;
  delay?: number;
  duration?: number;
  stagger?: number;
  childSelector?: string;
}

export function useScrollAnimation<T extends HTMLElement = HTMLDivElement>(opts: Options = {}) {
  const ref = useRef<T>(null);
  const { type = "fadeUp", delay = 0, duration = 0.7, stagger = 0.12, childSelector } = opts;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const targets = childSelector ? Array.from(el.querySelectorAll(childSelector)) : [el];

    const from: gsap.TweenVars = {
      opacity: 0,
      ...(type === "fadeUp" && { y: 50 }),
      ...(type === "fadeLeft" && { x: -60 }),
      ...(type === "fadeRight" && { x: 60 }),
      ...(type === "scaleIn" && { scale: 0.88, y: 20 }),
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(targets, from, {
        opacity: 1,
        y: 0,
        x: 0,
        scale: 1,
        duration,
        delay,
        ease: "power3.out",
        stagger: targets.length > 1 ? stagger : 0,
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          toggleActions: "play none none none",
        },
      });
    });

    return () => ctx.revert();
  }, [type, delay, duration, stagger, childSelector]);

  return ref;
}
