/**
 * OPEN DATA — /data
 * Lists every dataset behind the research posts (posts with a `dataset` in
 * lib/posts.ts): name, what it holds, size, collection date, CSV download,
 * and the post that explains how it was counted. Totals only: no company
 * names, no ad links, no personal data.
 */
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { content } from "@/lib/content";
import { posts } from "@/lib/posts";
import { fmtDate } from "@/components/PostCard";
import { apaDatasetCitation } from "@/lib/cite";

export const metadata: Metadata = {
  title: `Open Data | ${content.site.name}`,
  description:
    "Free datasets on Philippine IT job ads: posted pay, certifications, and freelance vs job pay. CSV downloads, dated, with methods. Free to reuse with credit.",
  alternates: { canonical: "/data" },
};

export default function DataPage() {
  const sets = posts
    .filter((p) => p.dataset)
    .sort((a, b) => b.date.localeCompare(a.date));

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="container-page">
          <SectionHeading
            title="Open data on Philippine IT jobs."
            kicker="Open data"
            intro="The counts behind my research posts, as CSV files. Each one is dated and linked to the post that explains how it was counted. Free to reuse for research and articles under CC BY 4.0: just credit the source."
          />

          <div className="mt-12 grid gap-6">
            {sets.map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.05}>
                <article className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
                    {p.dataset!.size} · collected {fmtDate(p.dataset!.collected)}
                  </p>
                  <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                    {p.dataset!.name}
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-slate-600 dark:text-slate-400">{p.dataset!.description}</p>
                  <div className="mt-5 flex flex-wrap gap-3">
                    <a
                      href={p.dataset!.csv}
                      download
                      className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400"
                    >
                      Download CSV <span aria-hidden>↓</span>
                    </a>
                    <a
                      href={`/blog/${p.slug}/#method`}
                      className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-800 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-100 dark:hover:text-brand-400"
                    >
                      How it was counted
                    </a>
                  </div>
                  <p className="mt-5 break-words font-mono text-xs leading-relaxed text-slate-500 dark:text-slate-400">
                    Cite: {apaDatasetCitation(p)}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>

          <p className="mt-10 max-w-2xl text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            All pay figures are posted pay from job ads unless a row says otherwise: what companies say up front, not actual offers.
            Found an error or need the counts in another form? Email {content.contact.businessEmail}.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
