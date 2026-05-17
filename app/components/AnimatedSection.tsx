"use client";
import { useScrollAnimation } from "@/app/hooks/useScrollAnimation";

type Props = {
  children: React.ReactNode;
  className?: string;
  type?: "fadeUp" | "fadeLeft" | "fadeRight" | "fadeIn" | "scaleIn";
  delay?: number;
  stagger?: number;
  childSelector?: string;
};

export default function AnimatedSection({
  children,
  className = "",
  type = "fadeUp",
  delay = 0,
  stagger = 0.12,
  childSelector,
}: Props) {
  const ref = useScrollAnimation<HTMLDivElement>({ type, delay, stagger, childSelector });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
