"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export function FeaturedProductsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const rafRef = useRef<number | null>(null);
  const [progress, setProgress] = useState(0);

  const updateTransition = useCallback(() => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const scrollableRange = sectionRef.current.offsetHeight - window.innerHeight;
    const nextProgress = Math.max(
      0,
      Math.min(1, -rect.top / Math.max(scrollableRange, 1)),
    );

    setProgress(nextProgress);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(updateTransition);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTransition();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [updateTransition]);

  return (
    <section
      id="menu"
      ref={sectionRef}
      className="relative h-[200vh] bg-background"
    >
      <div className="sticky top-0 h-screen overflow-hidden">
        {/* گذار نرم از سفید به سرمه‌ای اصلی برند */}
        <div
          className="absolute inset-0 bg-foreground will-change-[opacity]"
          style={{ opacity: progress }}
          aria-hidden="true"
        />

        <div className="relative z-10 flex h-full items-center justify-center px-6 text-center md:px-12 lg:px-20">
          <h2
            className="text-3xl font-medium tracking-tight text-foreground will-change-[opacity,filter] md:text-4xl lg:text-5xl"
            style={{
              opacity: Math.max(0, 1 - progress * 1.35),
              filter: `blur(${progress * 8}px)`,
            }}
          >
            هر بشقاب، یک تصمیم.
            <br />
            هیچ‌چیز تصادفی نیست.
          </h2>
        </div>
      </div>
    </section>
  );
}
