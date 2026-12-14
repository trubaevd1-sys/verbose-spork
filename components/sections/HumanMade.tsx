import Image from "next/image";
import { humanMade } from "@/content/home";
import { withBase } from "@/lib/base-path";
import { publicFileExists } from "@/lib/public-file";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Section } from "./Section";

/** «Малює людина, не нейромережа»: коротко + скани ескізів (якщо вони вже є в public/sketches/) */
export function HumanMade() {
  const images = humanMade.images.filter((i) => publicFileExists(i.src));
  return (
    <Section labelledBy="human-title" className="py-16 md:py-20">
      <div className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <div>
          <SectionHeading id="human-title" title={humanMade.title} />
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{humanMade.text}</p>
        </div>
        {images.length > 0 && (
          <ul className="grid grid-cols-2 gap-4">
            {images.map((img, i) => (
              <li
                key={img.src}
                className={
                  i % 2
                    ? "rotate-2 rounded-[3px] bg-paper p-2"
                    : "-rotate-1 rounded-[3px] bg-paper p-2"
                }
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Image
                    src={withBase(img.src)}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 300px, 45vw"
                    draggable={false}
                    className="object-cover"
                  />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </Section>
  );
}
