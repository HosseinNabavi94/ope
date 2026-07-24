import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { CareersApplicationForm } from "@/components/careers-application-form";
import { FooterSection } from "@/components/sections/footer-section";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "همکاری با ما",
  description: "فرم درخواست همکاری با مجموعه اوپه در ساری",
};

export default function CareersPage() {
  return (
    <main className="min-h-screen bg-background">
      <header className="border-b border-border bg-white/90 px-6 py-4 backdrop-blur md:px-12 lg:px-20">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Link href="/" className="flex items-center gap-2 text-lg font-medium">
            <Image
              src="/images/ope/ope-logo-transparent.png"
              alt=""
              aria-hidden="true"
              width={24}
              height={28}
              className="h-7 w-6 object-contain"
            />
            {siteConfig.name}
          </Link>
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground transition hover:text-brand-alt"
          >
            <ArrowRight size={17} aria-hidden="true" />
            بازگشت به صفحه اصلی
          </Link>
        </div>
      </header>

      <section className="relative overflow-hidden bg-foreground px-6 py-20 text-white md:px-12 md:py-28 lg:px-20">
        <Image
          src="/images/ope/ope-logo-transparent.png"
          alt=""
          aria-hidden="true"
          width={634}
          height={736}
          className="pointer-events-none absolute -left-16 top-1/2 w-72 -translate-y-1/2 opacity-[0.08] md:w-[28rem]"
        />
        <div className="relative mx-auto max-w-7xl">
          <span className="inline-flex items-center gap-2 text-xs text-white/60">
            <span className="size-1.5 rounded-full bg-brand-alt" />
            فرصت همکاری
          </span>
          <h1 className="mt-5 max-w-3xl text-4xl font-medium md:text-6xl">
            جای شما در تیم <span className="text-brand-alt">اوپه</span>
          </h1>
          <p className="mt-7 max-w-2xl text-sm leading-8 text-white/65 md:text-base">
            اگر به مهمان‌نوازی، کیفیت و کار تیمی باور دارید، خوشحال می‌شویم بیشتر
            با شما آشنا شویم. فرم زیر را تکمیل کنید تا برای فرصت‌های متناسب با
            تجربه و علاقه‌تان در نظر گرفته شوید.
          </p>
          <span className="mt-8 inline-flex items-center gap-2 text-sm text-white/70">
            <MapPin size={17} className="text-brand-alt" aria-hidden="true" />
            ساری، خیابان پیوندی، پیوند ۴/۱ (سروری)
          </span>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-24 lg:px-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-start">
          <div className="lg:sticky lg:top-8">
            <p className="text-xs font-medium text-brand-alt">فرم درخواست</p>
            <h2 className="mt-4 text-3xl font-medium md:text-4xl">
              کمی از خودتان برای ما بگویید.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-8 text-muted-foreground">
              اطلاعات شما توسط تیم اوپه بررسی می‌شود. تکمیل این فرم به معنی
              استخدام قطعی نیست؛ در صورت نیاز به هم‌تیمی با شما تماس می‌گیریم.
            </p>
          </div>
          <CareersApplicationForm />
        </div>
      </section>

      <FooterSection />
    </main>
  );
}
