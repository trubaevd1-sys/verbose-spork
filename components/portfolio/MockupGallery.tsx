import Image from "next/image";
import type { PortfolioImage } from "@/content/portfolio";
import { withBase } from "@/lib/base-path";

/** «Примірка» логотипа: стаканчик, вивіска, візитка, сторіс (або реальні фото) */
export function MockupGallery({
  title,
  lead,
  images,
}: {
  title: string;
  lead?: string;
  images: PortfolioImage[];
}) {
  if (images.length === 0) return null;
  return (
    <section className="container-site mt-20" aria-label={title}>
      <h2 className="font-display text-2xl font-medium text-violet-soft italic">{title}</h2>
      {lead && <p className="mt-2 max-w-2xl text-muted">{lead}</p>}
      <ul className="mt-6 grid gap-6 sm:grid-cols-2">
        {images.map((g) => (
          <li key={g.src}>
            <figure>
              <div className="overflow-hidden rounded-2xl border border-line">
                <Image
                  src={withBase(g.src)}
                  alt={g.alt}
                  width={g.width}
                  height={g.height}
                  sizes="(min-width: 640px) 50vw, 100vw"
                  draggable={false}
                  className="w-full"
                />
              </div>
              {g.caption && (
                <figcaption className="mt-3 text-sm text-muted">{g.caption}</figcaption>
              )}
            </figure>
          </li>
        ))}
      </ul>
    </section>
  );
}
