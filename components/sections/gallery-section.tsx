"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useCallback } from "react";

const images = [
  { src: "/images/ope/gallery-1..webp", alt: "شب‌های رستوران اوپه با نور گرم" },
  { src: "/images/ope/gallery-2.webp", alt: "سفره مدیترانه‌ای چیده‌شده برای مهمانان" },
  { src: "/images/ope/gallery-3.webp", alt: "کباب تازه از روی زغال" },
  { src: "/images/ope/gallery-4.webp", alt: "میز چوبی و ظروف دست‌ساز اوپه" },
  { src: "/images/ope/gallery-5.webp", alt: "زیتون، پنیر و نان تازه" },
  { src: "/images/ope/gallery-6.jpg", alt: "شعله و دود آتش زغال بلوط" },
  { src: "/images/ope/gallery-7.jpg", alt: "چای پس از غذا در فنجان سنتی" },
  { src: "/images/ope/gallery-8.jpg", alt: "تراس فضای باز رستوران اوپه" },
];

export function GallerySection() {
  const galleryRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [sectionHeight, setSectionHeight] = useState("100vh");
  const [translateX, setTranslateX] = useState(0);
  const rafRef = useRef<number | null>(null);

  // ارتفاع بخش بر اساس عرض محتوا محاسبه می‌شود
  useEffect(() => {
    const calculateHeight = () => {
      if (!containerRef.current) return;
      const containerWidth = containerRef.current.scrollWidth;
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;
      // ارتفاع = یک صفحه + مقدار اسکرول لازم برای نمایش کل تصاویر
      const totalHeight = viewportHeight + (containerWidth - viewportWidth);
      setSectionHeight(`${totalHeight}px`);
    };

    // تاخیر کوتاه تا رندر کامل ظرف
    const timer = setTimeout(calculateHeight, 100);
    window.addEventListener("resize", calculateHeight);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", calculateHeight);
    };
  }, []);

  const updateTransform = useCallback(() => {
    if (!galleryRef.current || !containerRef.current) return;

    const rect = galleryRef.current.getBoundingClientRect();
    const containerWidth = containerRef.current.scrollWidth;
    const viewportWidth = window.innerWidth;

    // مسافت کل اسکرول برای نمایش همه تصاویر
    const totalScrollDistance = containerWidth - viewportWidth;
    if (totalScrollDistance <= 0) {
      setTranslateX(0);
      return;
    }

    // موقعیت اسکرول درون همین بخش
    const scrolled = Math.max(0, -rect.top);

    // پیشرفت از ۰ تا ۱
    const progress = Math.min(1, scrolled / totalScrollDistance);

    /*
     * در چیدمان راست‌به‌چپ، ردیف از لبه راست شروع می‌شود و محتوای اضافه
     * به سمت چپ سرریز می‌کند. بنابراین برای نمایش تصاویر بعدی باید ظرف را
     * به راست (مقدار مثبت) جابه‌جا کرد — برعکس نسخه چپ‌به‌راست.
     */
    setTranslateX(progress * totalScrollDistance);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }

      rafRef.current = requestAnimationFrame(updateTransform);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });
    updateTransform();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [updateTransform]);

  return (
    <section
      id="gallery"
      ref={galleryRef}
      className="relative bg-background"
      style={{ height: sectionHeight }}
      aria-label="گالری تصاویر رستوران اوپه"
    >
      {/* ظرف چسبان */}
      <div className="sticky top-0 h-screen overflow-hidden">
        <div className="flex h-full items-center">
          {/* ردیف افقی متحرک */}
          <div
            ref={containerRef}
            className="flex gap-6 px-6"
            style={{
              transform: `translate3d(${translateX}px, 0, 0)`,
              WebkitTransform: `translate3d(${translateX}px, 0, 0)`,
              backfaceVisibility: 'hidden',
              WebkitBackfaceVisibility: 'hidden',
              perspective: 1000,
              WebkitPerspective: 1000,
              touchAction: 'pan-y',
            }}
          >
            {images.map((image, index) => (
              <div
                key={image.src}
                className="relative h-[70vh] w-[85vw] flex-shrink-0 overflow-hidden rounded-2xl md:w-[60vw] lg:w-[45vw]"
                style={{
                  transform: 'translateZ(0)',
                  WebkitTransform: 'translateZ(0)',
                }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 85vw, (max-width: 1024px) 60vw, 45vw"
                  className="object-cover"
                  priority={index < 3}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
