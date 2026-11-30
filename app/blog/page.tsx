/**
 * BLOG — /blog
 * Newest post as a wide featured block, the rest as a card grid
 * (1 column on phones, 2 on tablets, 3 on desktop). Full text lives on each
 * post's own page at /blog/<slug>. Data: lib/posts.ts.
 */
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionHeading from "@/components/SectionHeading";
import Reveal from "@/components/Reveal";
import { FeaturedPost, PostCard } from "@/components/PostCard";
import StatRow from "@/components/StatRow";
import { content } from "@/lib/content";
import { posts } from "@/lib/posts";

export const metadata: Metadata = {
  title: `Blog | ${content.site.name}`,
  description:
    "Plain-language IT career advice, salary guides, and study paths, plus clips and media. Free, from a 6-year IT pro turned instructor.",
  alternates: { canonical: "/blog" },
  openGraph: {
    title: `Blog | ${content.site.name}`,
    description: "Plain-language IT career advice, salary guides, and study paths, plus clips and media.",
    url: "/blog",
    siteName: content.site.name,
    type: "website",
  },
};

export default function BlogPage() {
  const sorted = [...posts].sort((a, b) => b.date.localeCompare(a.date));
  // The post marked featured: true goes on top; otherwise the newest one.
  const latest = sorted.find((p) => p.featured) ?? sorted[0];
  const rest = sorted.filter((p) => p !== latest);
  const social = content.socialStats;
  const stats = [
    { value: String(posts.filter((p) => p.dataset).length), label: "open datasets, free CSV" },
    { value: social.totalViews, label: "views on TikTok, Facebook, and YouTube" },
    { value: social.totalFollowers, label: "followers across my channels" },
  ];

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="container-page">
          <SectionHeading
            title="Research on Philippine IT jobs."
            kicker="Blog"
            intro="Original counts of real Philippine IT job ads, with the method, sources, and data behind every number. Free to read, quote, and cite."
          />
          <StatRow stats={stats} />
          <p className="mt-4 text-sm text-slate-600 dark:text-slate-400">
            Every post comes with its data as a free CSV.{" "}
            <a href="/data/" className="font-semibold text-brand-600 underline-offset-4 hover:underline dark:text-brand-400">
              See all open data →
            </a>
          </p>

          {latest ? (
            <Reveal className="mt-14">
              <FeaturedPost post={latest} />
            </Reveal>
          ) : null}

          {rest.length ? (
            <>
              <div className="mt-20 flex items-center gap-3">
                <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">More posts</h2>
                <span className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
              </div>
              <div className={`mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 ${rest.length > 2 ? "lg:grid-cols-4" : ""}`}>
                {rest.map((post, i) => (
                  <Reveal key={post.slug} delay={(i % 4) * 0.06} className="h-full">
                    <PostCard post={post} />
                  </Reveal>
                ))}
              </div>
            </>
          ) : null}
        </div>
      </main>
      <Footer />
    </>
  );
}
