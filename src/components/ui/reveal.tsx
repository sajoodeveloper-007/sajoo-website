"use client";

import { useEffect, useRef, type ComponentProps } from "react";

/** Section that rises into place the first time it enters the viewport. */
export function Reveal(props: ComponentProps<"section">) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) return;

    const observer = new IntersectionObserver(([entry]) => {
      // Sections already scrolled past (anchor jumps, restored scroll) must not stay hidden.
      const isPast = entry.boundingClientRect.top < 0;
      if (!entry.isIntersecting && !isPast) return;
      element.dataset.reveal = "visible";
      observer.disconnect();
    });

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return <section ref={ref} data-reveal="hidden" suppressHydrationWarning {...props} />;
}
