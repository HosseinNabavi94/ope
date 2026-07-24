"use client";

import Image from "next/image";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

const footerLinks = {
  restaurant: [
    { label: "مقالات", href: "#articles" },
    { label: "همکاری با ما", href: "/careers" },
  ],
};

const socialLinks = [
  { label: "اینستاگرام", href: siteConfig.social.instagram },
];

export function FooterSection() {
  return (
    <footer className="relative overflow-hidden bg-background">
      <Image
        src="/images/ope/ope-logo-transparent.png"
        alt=""
        aria-hidden="true"
        width={634}
        height={736}
        className="pointer-events-none absolute left-1/2 top-1/2 h-auto w-[30rem] max-w-none -translate-x-1/2 -translate-y-1/2 select-none object-contain opacity-[0.05] md:w-[34rem]"
      />

      {/* بخش اصلی فوتر */}
      <div className="relative z-10 border-t border-border px-6 py-16 md:px-12 md:py-20 lg:px-20">
        <div className="grid gap-12 md:grid-cols-2">
          {/* برند */}
          <div>
            <Link href="/" className="text-lg font-medium text-brand-alt">
              {siteConfig.name}
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              رستوران مدیترانه‌ای با کباب‌های اصیل ایرانی.
            </p>
            <address className="mt-6 space-y-2 text-sm not-italic leading-relaxed text-muted-foreground">
              <p>{siteConfig.address}</p>
              <p>{siteConfig.hours}</p>
              <p>
                <Link
                  href={`tel:${siteConfig.phoneHref}`}
                  className="ltr-inline transition-colors hover:text-brand-alt"
                >
                  {siteConfig.phone}
                </Link>
              </p>
            </address>
          </div>

          {/* رستوران */}
          <div>
            <h4 className="mb-4 text-sm font-medium text-foreground">رستوران</h4>
            <ul className="space-y-3">
              {footerLinks.restaurant.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-brand-alt"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

        </div>
      </div>

      {/* نوار پایانی */}
      <div className="relative z-10 border-t border-border px-6 py-6 md:px-12 lg:px-20">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <p className="text-xs text-muted-foreground">
            © ۱۴۰۵ {siteConfig.name}. تمامی حقوق محفوظ است.
          </p>

          {/* شبکه‌های اجتماعی */}
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-muted-foreground transition-colors hover:text-brand-alt"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
