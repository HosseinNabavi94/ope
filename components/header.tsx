"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "@/lib/site";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-3xl transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md rounded-full" : "bg-transparent"}`}
      style={{
        boxShadow: isScrolled ? "rgba(14, 63, 126, 0.04) 0px 0px 0px 1px, rgba(42, 51, 69, 0.04) 0px 1px 1px -0.5px, rgba(42, 51, 70, 0.04) 0px 3px 3px -1.5px, rgba(42, 51, 70, 0.04) 0px 6px 6px -3px, rgba(14, 63, 126, 0.04) 0px 12px 12px -6px, rgba(14, 63, 126, 0.04) 0px 24px 24px -12px" : "none"
      }}
    >
      <div className="flex items-center justify-between transition-all duration-300 px-2 ps-5 py-2">
        {/* لوگو */}
        <Link
          href="#"
          aria-label={`${siteConfig.name} — بازگشت به بالای صفحه`}
          className={`flex items-center gap-2 text-lg font-medium tracking-tight transition-colors duration-300 ${isScrolled ? "text-foreground" : "text-white"}`}
        >
          <Image
            src="/images/ope/ope-logo-transparent.png"
            alt=""
            aria-hidden="true"
            width={22}
            height={26}
            className="h-[26px] w-[22px] object-contain"
          />
          {siteConfig.name}
        </Link>

        {/* ناوبری دسکتاپ */}
        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm transition-colors ${isScrolled ? "text-muted-foreground hover:text-brand-alt" : "text-white/70 hover:text-white"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* دکمه اقدام اصلی */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href={siteConfig.orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`px-4 py-2 text-sm font-medium transition-all rounded-full ${isScrolled ? "bg-brand-alt text-white hover:bg-brand-alt/90" : "bg-white text-brand-alt hover:bg-brand-alt-soft"}`}
          >
            سفارش آنلاین
          </Link>
        </div>

        {/* دکمه منوی موبایل */}
        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className={`transition-colors md:hidden ${isScrolled ? "text-foreground" : "text-white"}`}
          aria-label={isMenuOpen ? "بستن منو" : "باز کردن منو"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-menu"
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* منوی موبایل */}
      {isMenuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-border bg-background px-6 py-8 md:hidden rounded-b-2xl"
        >
          <nav aria-label="ناوبری موبایل" className="flex flex-col gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg text-foreground"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href={siteConfig.orderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 rounded-full bg-brand-alt px-5 py-3 text-center text-sm font-medium text-white"
              onClick={() => setIsMenuOpen(false)}
            >
              سفارش آنلاین
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
