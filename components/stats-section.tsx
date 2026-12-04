"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { stats } from "@/lib/site-content";

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    const counter = ref.current;
    if (!counter || prefersReducedMotion || typeof IntersectionObserver === "undefined") return;

    const duration = 2000;
    let start = 0;
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      // Ease-out so the count decelerates into its final value.
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplayValue(Math.round(value * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      start = performance.now();
      frame = requestAnimationFrame(tick);
    }, { rootMargin: "-100px" });
    observer.observe(counter);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {(prefersReducedMotion ? value : displayValue).toLocaleString()}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  return (
    <section className="home-stats bg-primary py-24 text-primary-foreground md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          data-gp-motion
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/70">
            Our Track Record
          </p>
          <h2 className="font-serif text-4xl font-light md:text-5xl">
            Numbers That Speak
          </h2>
        </motion.div>

        <dl className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              data-gp-motion
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="text-center"
            >
              <dd className="mb-4 font-serif text-5xl font-light md:text-6xl">
                <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              </dd>
              <dt className="text-sm uppercase tracking-widest text-primary-foreground/70">
                {stat.label}
              </dt>
            </motion.div>
          ))}
        </dl>
      </div>
    </section>
  );
}
