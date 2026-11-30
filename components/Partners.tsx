/**
 * Partners
 * --------
 * Brands Joshua officially partners with (content.partners). Each partner is a
 * card with a text wordmark (no third-party logo file yet), a short line on
 * what they do, and a link to their official site.
 * To add a logo later: drop the official file in /public/partners/ and render
 * it in place of the wordmark.
 */
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

export default function Partners() {
  const p = content.partners;

  return (
    <section id="partners" className="container-page py-20 sm:py-24">
      <SectionHeading title={p.heading} kicker={p.kicker} />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {p.items.map((item, i) => (
          <Reveal key={item.name} delay={i * 0.06}>
            <a
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-brand-400 hover:shadow-lg dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-brand-500"
            >
              <span className="w-fit rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
                {item.tag}
              </span>
              <span className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {item.name}
              </span>
              <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{item.blurb}</p>
              <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 transition group-hover:gap-2.5 dark:text-brand-400">
                Visit {item.name} <span aria-hidden="true">&rarr;</span>
              </span>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
