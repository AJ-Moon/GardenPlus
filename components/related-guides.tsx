import Link from "next/link";
import type { Guide } from "@/lib/related-reading";

/** Text links to related articles, used on plant pages and under blog posts. */
export function RelatedGuides({
  guides,
  title = "Related guides",
}: {
  guides: Guide[];
  title?: string;
}) {
  if (guides.length === 0) return null;

  return (
    <section className="mt-12 border-t border-border pt-8" aria-label={title}>
      <h2 className="font-serif text-2xl text-foreground">{title}</h2>
      <ul className="mt-4 space-y-3">
        {guides.map((guide) => (
          <li key={guide.href}>
            <Link href={guide.href} className="text-sm leading-6 text-primary hover:underline">
              {guide.name}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
