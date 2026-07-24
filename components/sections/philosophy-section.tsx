"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";
import { signatureImages } from "@/lib/images";

export function PhilosophySection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [nearTranslateX, setNearTranslateX] = useState(100);
  const [farTranslateX, setFarTranslateX] = useState(-100);
  const [titleOpacity, setTitleOpacity] = useState(1);
  const rafRef = useRef<number | null>(null);

  const updateTransforms = useCallback(() => {
    if (!sectionRef.current) return;

    const rect = sectionRef.current.getBoundingClientRect();
    const windowHeight = window.innerHeight;
    const sectionHeight = sectionRef.current.offsetHeight;

    // پیشرفت بر اساس موقعیت اسکرول
    const scrollableRange = sectionHeight - windowHeight;
    const scrolled = -rect.top;
    const progress = Math.max(0, Math.min(1, scrolled / scrollableRange));

    /*
     * در چیدمان راست‌به‌چپ، خانه اول شبکه در سمت راست قرار می‌گیرد.
     * چون transform همیشه فیزیکی است، جهت ورود هر کارت نسبت به نسخه
     * چپ‌به‌راست معکوس شده تا هر کارت از لبه نزدیک خودش وارد شود.
     */
    setNearTranslateX((1 - progress) * 100); // کارت راست از سمت راست
    setFarTranslateX((1 - progress) * -100); // کارت چپ از سمت چپ

    // عنوان همزمان با نزدیک شدن کارت‌ها محو می‌شود
    setTitleOpacity(1 - progress);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(updateTransforms);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    updateTransforms();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateTransforms]);

  return (
    <section id="signature" className="bg-background">
      {/* شبکه غذاهای امضا با انیمیشن اسکرول */}
      <div ref={sectionRef} className="relative" style={{ height: "200vh" }}>
        <div className="sticky top-0 h-screen flex items-center justify-center">
          <div className="relative w-full">
            {/* عنوان — پشت کارت‌ها قرار می‌گیرد */}
            <div
              className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none"
              style={{ opacity: titleOpacity }}
            >
              <h2 className="px-5 text-center text-[7.5vw] font-medium leading-[1.25] tracking-tight text-foreground sm:text-[6vw] md:px-6 md:text-[5vw] lg:text-[4vw]">
                رقص <span className="text-brand-alt">آتش</span> و دود
              </h2>
            </div>

            {/* کارت‌های غذا */}
            <div className="relative z-10 grid grid-cols-1 gap-3 px-4 sm:px-6 md:grid-cols-2 md:gap-4 md:px-12 lg:px-20">
              {/* شیشلیک — از سمت راست وارد می‌شود */}
              <div
                className="relative aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-[2/1] md:aspect-[4/3]"
                style={{
                  transform: `translate3d(${nearTranslateX}%, 0, 0)`,
                  WebkitTransform: `translate3d(${nearTranslateX}%, 0, 0)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <Image
                  src={signatureImages.kebab.src}
                  alt={signatureImages.kebab.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* استیک — از سمت چپ وارد می‌شود */}
              <div
                className="relative aspect-[16/9] overflow-hidden rounded-2xl sm:aspect-[2/1] md:aspect-[4/3]"
                style={{
                  transform: `translate3d(${farTranslateX}%, 0, 0)`,
                  WebkitTransform: `translate3d(${farTranslateX}%, 0, 0)`,
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
              >
                <Image
                  src={signatureImages.mezze.src}
                  alt={signatureImages.mezze.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* توضیح */}
      <div className="px-6 py-20 md:px-12 md:py-28 lg:px-20 lg:py-36 lg:pb-14">
        <div className="text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-brand-alt">
            دو ریشه، یک سفره
          </p>
          <p className="mt-8 leading-relaxed text-muted-foreground text-3xl text-justify">
            کباب‌ها و استیک‌های <span className="text-brand-alt">اوپه</span> از
            مرغوب‌ترین برش‌های گوشت تازه تهیه شده و با دقت و مهارتی خاص روی حرارت
            زغال بلوط آماده می‌شوند. اینجا، طعم‌های غنی، در کنار مزه‌هایی به سبک
            مدیترانه‌ای به تعادلی بی‌نقص می‌رسند؛ مجموعه‌ای از طعم‌های تازه که با
            روغن زیتون فرابکر و سبزیجات دست‌چینِ بامدادی آماده می‌شوند.
          </p>
        </div>
      </div>
    </section>
  );
}
