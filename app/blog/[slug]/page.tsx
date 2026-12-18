/**
 * BLOG POST — /blog/<slug>
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { content } from "@/lib/content";
import { posts } from "@/lib/posts";
import { PostRow, fmtDate, readMinutes } from "@/components/PostCard";
import CiteBox from "@/components/CiteBox";
import { apaCitation, apaDatasetCitation, inTextCitation, postUrl } from "@/lib/cite";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) return {};
  return {
    title: `${post.title} | ${content.site.name}`,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `/blog/${post.slug}`,
      siteName: content.site.name,
      type: "article",
      images: post.cover ? [post.cover] : undefined,
    },
    // Google Scholar / reference-manager tags (Zotero, Mendeley read these).
    other: {
      citation_title: post.title,
      citation_author: "Cervantes, Joshua",
      citation_publication_date: post.date.replace(/-/g, "/"),
      citation_online_date: (post.updated ?? post.date).replace(/-/g, "/"),
      citation_language: "en",
      citation_public_url: postUrl(post),
    },
  };
}


export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    inLanguage: "en",
    keywords: post.tags.join(", "),
    mainEntityOfPage: `${content.site.url}/blog/${post.slug}`,
    url: `${content.site.url}/blog/${post.slug}`,
    image: post.cover ? (post.cover.startsWith("/") ? `${content.site.url}${post.cover}` : post.cover) : undefined,
    author: { "@type": "Person", name: content.site.name, url: content.site.url },
    publisher: { "@type": "Person", name: content.site.name, url: content.site.url },
  };

  const datasetJsonLd = post.dataset
    ? {
        "@context": "https://schema.org",
        "@type": "Dataset",
        name: post.dataset.name,
        description: post.dataset.description,
        url: postUrl(post),
        creator: { "@type": "Person", name: content.site.name, url: content.site.url },
        dateCreated: post.dataset.collected,
        datePublished: post.date,
        isAccessibleForFree: true,
        license: "https://creativecommons.org/licenses/by/4.0/",
        spatialCoverage: { "@type": "Place", name: "Philippines" },
        keywords: post.tags,
        distribution: [
          {
            "@type": "DataDownload",
            encodingFormat: "text/csv",
            contentUrl: `${content.site.url}${post.dataset.csv}`,
          },
        ],
      }
    : null;

  const others = [...posts]
    .filter((p) => p.slug !== post.slug)
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 4);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(articleJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {datasetJsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(datasetJsonLd).replace(/</g, "\\u003c") }}
        />
      ) : null}
      <Navbar />
      <main className="pt-28 pb-24">
        <div className="container-page">
          <a
            href="/blog/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-600 transition hover:gap-2.5 dark:text-brand-400"
          >
            <span aria-hidden>←</span> All posts
          </a>

          {/* Header: wide on desktop */}
          <header className="mt-6 max-w-4xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
              <span>{post.category}</span>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="font-medium normal-case tracking-normal text-slate-500 dark:text-slate-400">{fmtDate(post.date)}</span>
              {post.updated && post.updated !== post.date ? (
                <>
                  <span className="text-slate-300 dark:text-slate-600">·</span>
                  <span className="font-medium normal-case tracking-normal text-slate-500 dark:text-slate-400">Updated {fmtDate(post.updated)}</span>
                </>
              ) : null}
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="font-medium normal-case tracking-normal text-slate-500 dark:text-slate-400">{readMinutes(post)} min read</span>
              <span className="text-slate-300 dark:text-slate-600">·</span>
              <span className="font-medium normal-case tracking-normal text-slate-500 dark:text-slate-400">By {content.site.name}</span>
            </div>
            <h1 className="mt-4 text-4xl font-extrabold leading-[1.05] tracking-tight text-slate-900 dark:text-white sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 max-w-3xl text-xl leading-relaxed text-slate-600 dark:text-slate-400">{post.excerpt}</p>
          </header>

          <div className="mt-10 lg:grid lg:grid-cols-[minmax(0,1fr)_18rem] lg:gap-14 xl:gap-20">
            {/* Main column */}
            <article className="min-w-0">
              {post.video?.kind === "youtube" && post.video.youtubeId ? (
                <div className="aspect-video w-full overflow-hidden rounded-2xl bg-slate-900">
                  <iframe
                    className="h-full w-full"
                    src={`https://www.youtube-nocookie.com/embed/${post.video.youtubeId}`}
                    title={post.title}
                    loading="lazy"
                    referrerPolicy="strict-origin-when-cross-origin"
                    allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              ) : post.cover ? (
                <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-900 dark:border-slate-800">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={post.cover} alt={post.title} className="mx-auto max-h-[28rem] w-auto max-w-full object-contain" />
                </div>
              ) : null}

              {post.video?.kind === "tiktok" ? (
                <a
                  href={post.video.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  Watch on TikTok <span aria-hidden>→</span>
                </a>
              ) : null}

              {/* Body: capped at a comfortable reading width */}
              <div className="mt-10 max-w-[68ch] space-y-6">
                {post.body.map((block, i) =>
                  block.type === "h" ? (
                    <h2 key={i} className="pt-6 text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                      {block.text}
                    </h2>
                  ) : block.type === "img" ? (
                    <figure key={i} className="my-8">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img src={block.src} alt={block.caption ?? ""} loading="lazy" className="mx-auto h-auto max-h-[30rem] w-auto max-w-full rounded-xl border border-slate-200 dark:border-slate-800" />
                      {block.caption ? (
                        <figcaption className="mt-3 text-center text-sm text-slate-500 dark:text-slate-400">{block.caption}</figcaption>
                      ) : null}
                    </figure>
                  ) : block.type === "list" ? (
                    <ul key={i} className="list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-700 marker:text-brand-500 dark:text-slate-300 lg:text-lg">
                      {block.items.map((it) => (
                        <li key={it}>{it}</li>
                      ))}
                    </ul>
                  ) : block.type === "table" ? (
                    <figure key={i} className="my-8">
                      {block.caption ? (
                        <figcaption className="mb-3 text-sm font-semibold text-slate-900 dark:text-white">{block.caption}</figcaption>
                      ) : null}
                      <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
                        <table className="w-full min-w-[32rem] text-left text-sm">
                          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 dark:bg-white/[0.04] dark:text-slate-400">
                            <tr>
                              {block.head.map((h) => (
                                <th key={h} scope="col" className="px-4 py-3 font-semibold">{h}</th>
                              ))}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-200 dark:divide-slate-800">
                            {block.rows.map((r, ri) => (
                              <tr key={ri}>
                                {r.map((c, ci) => (
                                  <td key={ci} className={`px-4 py-2.5 tabular-nums ${ci === 0 ? "font-semibold text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300"}`}>{c}</td>
                                ))}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                      {block.note ? <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{block.note}</p> : null}
                    </figure>
                  ) : (
                    <p key={i} className="text-base leading-relaxed text-slate-700 dark:text-slate-300 lg:text-lg lg:leading-8">
                      {block.text}
                    </p>
                  ),
                )}
              </div>

              {/* How I counted */}
              {post.method?.length ? (
                <section id="method" className="mt-12 max-w-[68ch]">
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">How I counted</h2>
                  <ul className="mt-4 list-disc space-y-2 pl-6 text-base leading-relaxed text-slate-700 marker:text-brand-500 dark:text-slate-300">
                    {post.method.map((m) => (
                      <li key={m}>{m}</li>
                    ))}
                  </ul>
                </section>
              ) : null}

              {/* Sources */}
              {post.sources?.length ? (
                <section id="sources" className="mt-12 max-w-[68ch]">
                  <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">Sources</h2>
                  <ol className="mt-4 list-decimal space-y-2 pl-6 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                    {post.sources.map((src) => (
                      <li key={src.text}>
                        {src.text}
                        {src.url ? (
                          <>
                            {" "}
                            <a href={src.url} target="_blank" rel="noopener noreferrer" className="break-all text-brand-600 underline-offset-2 hover:underline dark:text-brand-400">
                              {src.url}
                            </a>
                          </>
                        ) : null}
                      </li>
                    ))}
                  </ol>
                </section>
              ) : null}

              {/* Dataset download */}
              {post.dataset ? (
                <section id="data" className="mt-12 max-w-[68ch] rounded-2xl bg-brand-500/5 p-6 ring-1 ring-brand-500/20">
                  <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">Open data</p>
                  <h2 className="mt-1 text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">{post.dataset.name}</h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">{post.dataset.description}</p>
                  <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                    {post.dataset.size} · collected {fmtDate(post.dataset.collected)} · CSV · CC BY 4.0 (free to reuse with credit)
                  </p>
                  <a
                    href={post.dataset.csv}
                    download
                    className="mt-4 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400"
                  >
                    Download CSV <span aria-hidden>↓</span>
                  </a>
                </section>
              ) : null}

              {/* How to cite (data posts) */}
              {post.method?.length || post.dataset ? (
                <CiteBox
                  apa={apaCitation(post)}
                  inText={inTextCitation(post)}
                  dataset={post.dataset ? apaDatasetCitation(post) : undefined}
                />
              ) : null}

              {post.cta ? (
                <a
                  href={post.cta.href}
                  className="mt-10 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400"
                >
                  {post.cta.label} <span aria-hidden>→</span>
                </a>
              ) : null}

              <ul className="mt-10 flex max-w-[68ch] flex-wrap gap-1.5 border-t border-slate-200 pt-6 dark:border-slate-800">
                {post.tags.map((t) => (
                  <li key={t} className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {t}
                  </li>
                ))}
              </ul>
            </article>

            {/* Sidebar: beside the post on desktop, below it on phones */}
            <aside className="mt-16 lg:mt-0">
              <div className="space-y-8 lg:sticky lg:top-28">
                <div className="rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
                  <div className="flex items-center gap-4">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src="/media/hero-portrait.jpg" alt={content.site.name} className="h-14 w-14 rounded-full object-cover object-top" />
                    <div>
                      <p className="font-sans text-lg font-bold text-slate-900 dark:text-white">{content.site.name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">IT Instructor · Sir Vantes</p>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Six years in enterprise IT, now teaching. Free, plain-language IT lessons on TikTok and YouTube.
                  </p>
                </div>

                {others.length ? (
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">More posts</p>
                    <div className="mt-5 space-y-5">
                      {others.map((p) => (
                        <PostRow key={p.slug} post={p} />
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
