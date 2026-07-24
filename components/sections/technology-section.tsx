import Image from "next/image";
import { craftImages } from "@/lib/images";

export function TechnologySection() {
  return (
    <section id="craft" className="relative h-screen bg-foreground">
      <Image
        src={craftImages.main.src}
        alt={craftImages.main.alt}
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
    </section>
  );
}
