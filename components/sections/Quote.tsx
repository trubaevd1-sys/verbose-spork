import { sectionsCopy } from "@/content/home";
import { Reveal } from "@/components/ui/Reveal";

/** Велика цитата на всю ширину — ламає ритм «заголовок + сітка» */
export function Quote() {
  const { text, author } = sectionsCopy.quote;
  return (
    <section aria-label="Наш принцип" className="py-24 md:py-36">
      <Reveal className="container-site">
        <figure className="max-w-5xl">
          <blockquote className="font-display text-[1.9rem] leading-[1.15] font-normal tracking-tight text-balance italic xs:text-[2.2rem] md:text-6xl">
            «{text}»
          </blockquote>
          <figcaption className="mt-8 font-mono text-sm text-muted">— {author}</figcaption>
        </figure>
      </Reveal>
    </section>
  );
}
