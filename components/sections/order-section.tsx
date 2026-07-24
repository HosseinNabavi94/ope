"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowLeft, Flame, Package, Phone, Truck } from "lucide-react";
import { siteConfig } from "@/lib/site";

const assurances = [
  {
    icon: Flame,
    title: "پخت پس از سفارش",
    description:
      "هیچ غذایی از پیش آماده نیست. فرآیند آماده‌سازی سفارش شما بلافاصله پس از ثبت درخواستتان، آغاز می‌گردد.",
  },
  {
    icon: Truck,
    title: "ارسال رایگان",
    description: "ارسال سفارش برای همراهان ویژه اوپه رایگان می‌باشد",
  },
  {
    icon: Package,
    title: "بسته‌بندی ویژه",
    description:
      "همه‌ی آیتم‌های سفارشتان به‌صورت جدا بسته‌بندی می‌شوند تا دقیقاً مثل سالن به دستتان برسد.",
  },
];

export function OrderSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -10% 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="order"
      ref={sectionRef}
      className="bg-background px-6 py-20 md:px-12 md:py-28 lg:px-20"
      aria-labelledby="order-heading"
    >
      <div className="relative overflow-hidden rounded-2xl bg-foreground">
        <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/70 to-primary/50" />

        {/* محتوا */}
        <div className="relative z-10 px-6 py-20 text-center md:px-12 md:py-28 lg:px-20 lg:py-36">
          <p
            className={`text-xs uppercase tracking-widest text-white/60 ${isVisible ? "animate-reveal-up opacity-0" : "opacity-0"}`}
          >
            سفارش آنلاین
          </p>

          <h2
            id="order-heading"
            className={`mx-auto mt-6 max-w-3xl text-3xl font-medium leading-tight tracking-tight text-white md:text-5xl lg:text-6xl ${isVisible ? "animate-reveal-up animation-delay-100 opacity-0" : "opacity-0"}`}
          >
            میز <span className="text-brand-alt">اوپه</span> را به خانه‌تان بیاورید.
          </h2>

          <p
            className={`mx-auto mt-8 max-w-xl text-base leading-relaxed text-white/70 md:text-lg ${isVisible ? "animate-reveal-up animation-delay-200 opacity-0" : "opacity-0"}`}
          >
            سفارش شما مستقیم به آشپزخانه ارسال می‌شود. بدون واسطه و حتی بدون تماس
            تلفنی، با همان کیفیتی که سر میز سرو می‌شود به دستتان می‌رسد.
          </p>

          {/* دکمه اصلی */}
          <div
            className={`mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row ${isVisible ? "animate-reveal-up animation-delay-300 opacity-0" : "opacity-0"}`}
          >
            <Link
              href={siteConfig.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-alt px-8 py-4 text-base font-medium text-white transition-all hover:bg-brand-alt/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              {siteConfig.orderLabel}
              <ArrowLeft
                size={18}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:-translate-x-1"
              />
            </Link>

            <Link
              href={`tel:${siteConfig.phoneHref}`}
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-white/25 px-8 py-4 text-base font-medium text-white transition-colors hover:border-white/60 hover:bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white sm:w-auto"
            >
              <Phone size={18} aria-hidden="true" />
              <span className="ltr-inline">{siteConfig.phone}</span>
            </Link>
          </div>

          {/* تضمین‌ها */}
          <ul
            className={`mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-10 border-t border-white/15 pt-14 text-start md:grid-cols-3 ${isVisible ? "animate-reveal-up animation-delay-400 opacity-0" : "opacity-0"}`}
          >
            {assurances.map(({ icon: Icon, title, description }) => (
              <li key={title}>
                <Icon size={22} aria-hidden="true" className="text-white/70" />
                <h3 className="mt-4 text-base font-medium text-white">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/60">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
