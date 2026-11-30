/**
 * LatestResearch
 * --------------
 * Home-page strip right under the NET25 section: the 3 newest research posts
 * (from lib/posts.ts) plus links to the full blog and the Open Data page.
 * Puts the citable work in front of visitors without a click to /blog.
 */
import { posts } from "@/lib/posts";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { PostCard } from "./PostCard";

export default function LatestResearch() {
  // Featured post first, then the newest others.
  const byDate = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  const latest = [...byDate.filter((p) => p.featured), ...byDate.filter((p) => !p.featured)].slice(0, 3);
  const datasets = posts.filter((p) => p.dataset).length;

  return (
    <section id="research" className="container-page py-20 sm:py-24">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <SectionHeading
          kicker="Research"
          title="Data on Philippine IT jobs."
          intro={`Counted from real job ads and my own channels. Every post shows its method and sources, and ${datasets} datasets are free to download and cite.`}
        />
        <Reveal className="flex shrink-0 flex-wrap gap-3">
          <a
            href="/blog/"
            className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400"
          >
            All research <span aria-hidden="true">&rarr;</span>
          </a>
          <a
            href="/data/"
            className="inline-flex items-center rounded-xl border border-slate-300 px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-100 dark:hover:text-brand-400"
          >
            Open data
          </a>
        </Reveal>
      </div>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {latest.map((p, i) => (
          <Reveal key={p.slug} delay={i * 0.06}>
            <PostCard post={p} />
          </Reveal>
        ))}
      </div>
    </section>
  );
}
