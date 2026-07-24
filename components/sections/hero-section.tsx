"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { heroImages } from "@/lib/images";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const scrollableHeight = window.innerHeight * 2;
      const scrolled = -rect.top;
      const progress = Math.max(0, Math.min(1, scrolled / scrollableHeight));

      setScrollProgress(progress);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // تصویر بدون تغییر اندازه، فقط به‌آرامی روی زمینه سفید محو می‌شود.
  const imageFade = Math.max(0, Math.min(1, (scrollProgress - 0.08) / 0.42));
  const imageOpacity = 1 - imageFade;

  // متن بعد از سفیدشدن صفحه ظاهر می‌شود تا همیشه خوانا بماند.
  const textProgress = Math.max(0, Math.min(1, (scrollProgress - 0.58) / 0.3));
  const textOpacity = 1 - Math.pow(1 - textProgress, 3);
  const textTranslateY = (1 - textOpacity) * 24;

  return (
    <section ref={sectionRef} className="relative bg-background">
      {/* ظرف چسبان برای انیمیشن اسکرول */}
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-white">
        <div
          className="absolute inset-0 will-change-[opacity]"
          style={{ opacity: imageOpacity }}
        >
          <Image
            src={heroImages.main.src}
            alt={heroImages.main.alt}
            fill
            sizes="100vw"
            className="bg-white object-contain"
            priority
          />
        </div>

        <div className="absolute inset-0 flex items-center justify-center px-6 pt-20 md:px-12 lg:px-20">
          <p
            className="mx-auto max-w-2xl text-center text-2xl leading-relaxed text-muted-foreground will-change-[opacity,transform] md:text-3xl lg:text-[2.5rem] lg:leading-snug"
            style={{
              opacity: textOpacity,
              transform: `translateY(${textTranslateY}px)`,
            }}
          >
            آرامش سفره‌های مدیترانه‌ای،
            <br />
            <span className="text-brand-alt">با آتش و عطر کباب ایرانی.</span>
          </p>
        </div>
      </div>

      {/* فضای اسکرول برای اجرای انیمیشن */}
      <div className="h-[200vh]" />
    </section>
  );
}
