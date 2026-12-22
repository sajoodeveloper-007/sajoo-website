"use client";

import { useEffect, useRef, useState } from "react";

type CountUpProps = {
  from: number;
  to: number;
  /** Milliseconds between increments. */
  interval?: number;
};

/** Ticks from `from` to `to` once visible. Server output is the final value. */
export function CountUp({ from, to, interval = 100 }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [value, setValue] = useState(to);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      let current = from;
      setValue(current);
      timer = setInterval(() => {
        current += 1;
        setValue(current);
        if (current >= to) clearInterval(timer);
      }, interval);
    });

    observer.observe(element);
    return () => {
      observer.disconnect();
      clearInterval(timer);
    };
  }, [from, to, interval]);

  return <span ref={ref}>{value}</span>;
}
