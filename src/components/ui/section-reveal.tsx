"use client";

import { useEffect, useRef, type HTMLAttributes, type ReactNode } from "react";

interface SectionRevealProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  delay?: number;
}

/**
 * Lightweight CSS + IntersectionObserver entrance reveal (zero Framer Motion
 * runtime overhead, zero extra React re-renders). Content renders visible in
 * SSR HTML so direct navigation, anchor jumps and bots never see a hidden
 * section; elements starting below the initial viewport reveal smoothly on
 * first intersection and respect `prefers-reduced-motion: reduce`.
 */
export function SectionReveal({
  children,
  delay = 0,
  className = "",
  style,
  ...props
}: SectionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const rect = el.getBoundingClientRect();
    if (rect.top <= window.innerHeight) return;

    if (typeof IntersectionObserver === "undefined") return;

    el.dataset.reveal = "hidden";
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          delete el.dataset.reveal;
          observer.disconnect();
        }
      },
      { threshold: 0 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      delete el.dataset.reveal;
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-[opacity,transform] duration-500 ease-out data-[reveal=hidden]:translate-y-6 data-[reveal=hidden]:opacity-0 motion-reduce:transition-none ${className}`.trim()}
      style={{
        ...(delay > 0 ? { transitionDelay: `${Math.round(delay * 1000)}ms` } : null),
        ...style,
      }}
      {...props}
    >
      {children}
    </div>
  );
}
