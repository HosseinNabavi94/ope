"use client";

import Image from "next/image";
import { orderImage } from "@/lib/images";
import { siteConfig } from "@/lib/site";

export function EditorialSection() {
  return (
    <section className="bg-background" aria-label="اوپه در یک نگاه">
      {/* نوار تمام‌عرض فضای رستوران */}
      <div className="relative aspect-[16/9] w-full md:aspect-[21/9]">
        {siteConfig.ambienceVideoUrl ? (
          <video
            autoPlay
            loop
            muted
            playsInline
            aria-label="ویدیو فضای رستوران اوپه"
            poster={orderImage.src}
            className="absolute inset-0 h-full w-full object-cover"
            src={siteConfig.ambienceVideoUrl}
          />
        ) : (
          <Image
            src={orderImage.src}
            alt={orderImage.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        )}
      </div>
    </section>
  );
}
