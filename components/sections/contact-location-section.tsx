"use client";

import Link from "next/link";
import {
  Clock3,
  ExternalLink,
  Instagram,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
} from "lucide-react";
import { siteConfig } from "@/lib/site";

const socialLinks = [
  {
    label: "اینستاگرام",
    handle: "@bbq.ope",
    href: siteConfig.social.instagram,
    icon: Instagram,
  },
  {
    label: "واتس‌اپ",
    handle: "به‌زودی",
    href: siteConfig.social.whatsapp,
    icon: MessageCircle,
  },
];

export function ContactLocationSection() {
  return (
    <section id="visit" className="overflow-hidden bg-background text-foreground">
      <div className="px-6 py-20 md:px-12 md:py-28 lg:px-20 lg:py-32">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col gap-5 md:mb-16 md:flex-row md:items-end md:justify-between">
            <div>
              <span className="mb-4 inline-flex items-center gap-2 text-xs font-medium text-brand-alt">
                <span className="size-1.5 rounded-full bg-brand-alt" />
                از نزدیک ملاقات‌مان کنید
              </span>
              <h2 className="max-w-2xl text-4xl font-medium leading-tight md:text-6xl">
                یک میز، یک خاطره
                <br />
                <span className="text-brand-alt">در قلب ساری.</span>
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-8 text-muted-foreground">
              برای تازه‌ترین خبرها همراه‌مان باشید یا مسیر رسیدن به اوپه را
              روی نشان پیدا کنید.
            </p>
          </div>

          <div className="grid gap-4 lg:grid-cols-[0.82fr_1.18fr]">
            <div className="flex flex-col gap-4">
              <div className="rounded-[2rem] border border-border bg-secondary/60 p-7 md:p-9">
                <div className="mb-9 flex items-center justify-between">
                  <h3 className="text-xl font-medium">با اوپه در ارتباط باشید</h3>
                  <span className="text-xs text-muted-foreground">SOCIAL</span>
                </div>

                <div className="divide-y divide-border">
                  {socialLinks.map(({ label, handle, href, icon: Icon }) => {
                    const content = (
                      <>
                      <div className="flex items-center gap-4">
                        <span className="flex size-11 items-center justify-center rounded-full bg-brand-alt-soft text-brand-alt transition-colors group-hover:bg-brand-alt group-hover:text-white">
                          <Icon size={19} strokeWidth={1.7} />
                        </span>
                        <span>
                          <span className="block text-sm font-medium">{label}</span>
                          <span className="mt-1 block text-xs text-muted-foreground">
                            {handle}
                          </span>
                        </span>
                      </div>
                      {href && (
                        <ExternalLink
                          size={16}
                          className="text-brand-alt/35 transition-all group-hover:-translate-x-1 group-hover:text-brand-alt"
                        />
                      )}
                      </>
                    );

                    return href ? (
                      <Link
                        key={label}
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-5 first:pt-0 last:pb-0"
                      >
                        {content}
                      </Link>
                    ) : (
                      <div
                        key={label}
                        className="flex items-center justify-between py-5 first:pt-0 last:pb-0"
                      >
                        {content}
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <Link
                  href={`tel:${siteConfig.phoneHref}`}
                  className="group rounded-[1.75rem] border border-border bg-secondary/60 p-6 transition-colors hover:bg-secondary"
                >
                  <Phone size={20} className="mb-8 text-brand-alt" />
                  <span className="block text-xs text-muted-foreground">رزرو تلفنی</span>
                  <span className="ltr-inline mt-2 text-sm">{siteConfig.phone}</span>
                </Link>
                <div className="rounded-[1.75rem] border border-border bg-secondary/60 p-6">
                  <Clock3 size={20} className="mb-8 text-brand-alt" />
                  <span className="block text-xs text-muted-foreground">ساعت کاری</span>
                  <span className="mt-2 block text-sm">{siteConfig.hours}</span>
                </div>
              </div>
            </div>

            <div className="relative min-h-[520px] overflow-hidden rounded-[2rem] border border-border bg-secondary lg:min-h-full">
              <iframe
                title="موقعیت رستوران اوپه روی نقشه نشان"
                src={siteConfig.map.embedUrl}
                className="absolute inset-0 h-full w-full border-0 opacity-80 grayscale-[20%]"
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/5 to-primary/10" />

              <div className="absolute inset-x-0 bottom-0 p-5 md:p-8">
                <div className="rounded-[1.5rem] border border-white/15 bg-primary/80 p-5 text-white shadow-2xl backdrop-blur-xl md:flex md:items-center md:justify-between md:gap-6 md:p-6">
                  <div className="flex items-start gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand-alt text-white">
                      <MapPin size={20} />
                    </span>
                    <div>
                      <p className="text-xs text-white/45">نشانی رستوران</p>
                      <address className="mt-2 max-w-md text-sm not-italic leading-7 text-white/90">
                        {siteConfig.address}
                      </address>
                    </div>
                  </div>

                  <Link
                    href={siteConfig.map.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-brand-alt transition-all hover:bg-brand-alt-soft md:mt-0 md:w-auto"
                  >
                    <Navigation size={17} />
                    مسیریابی با نشان
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
