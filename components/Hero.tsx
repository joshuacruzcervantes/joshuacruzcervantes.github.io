/**
 * Hero
 * ----
 * Big-statement hero (layout inspired by nateherk.com):
 *   - Left: name + credential line, a huge headline with one accent word,
 *     one short sentence, then the three audience "doors" (first one is a
 *     solid button, the rest are text links).
 *   - Right: cutout portrait on a soft blue glow, with 3 small proof cards under it
 *     (popular video, channel reach, NET25). Data: content.hero.cards.
 * All text comes from content.hero in lib/content.ts.
 */
import { content } from "@/lib/content";

export default function Hero() {
  const { hero } = content;
  const [primary, ...secondary] = hero.doors;
  const cards = hero.cards;
  const cardCls =
    "block rounded-2xl border border-slate-200 bg-white/80 p-3 transition hover:-translate-y-0.5 hover:border-brand-400 dark:border-white/10 dark:bg-white/[0.04] dark:hover:border-brand-500";

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-20"
    >
      {/* ---------- Static background ---------- */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-[0.3] dark:opacity-[0.15]"
          style={{
            backgroundImage:
              "radial-gradient(circle, rgb(148 163 184 / 0.5) 1px, transparent 1px)",
            backgroundSize: "30px 30px",
            maskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 40%, black 40%, transparent 100%)",
          }}
        />
        <div className="absolute -left-24 top-[-6rem] h-[28rem] w-[28rem] rounded-full bg-brand-400/20 blur-3xl dark:bg-brand-600/15" />
      </div>

      <div className="container-page">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:gap-12">
          {/* ---------- Text column ---------- */}
          <div>
            {/* Name + where I teach/study */}
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              {hero.name}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">{hero.credentials}</p>

            {/* The big statement */}
            <h1
              className="mt-4 font-sans text-5xl font-extrabold leading-[1.02] tracking-tight text-slate-900 dark:text-white sm:text-7xl"
              style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
            >
              {hero.headline}{" "}
              <span className="text-brand-600 dark:text-brand-400">{hero.headlineAccent}</span>.
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-700 dark:text-slate-300 sm:text-xl">
              {hero.subtext}
            </p>

            {/* Audience doors */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <a
                href={primary.href}
                className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-brand-600/20 transition hover:bg-brand-700 dark:bg-brand-500 dark:hover:bg-brand-400"
              >
                {primary.label}
                <span aria-hidden="true">&rarr;</span>
              </a>
              {secondary.map((door) => (
                <a
                  key={door.href}
                  href={door.href}
                  className="text-base font-semibold text-slate-800 underline decoration-brand-500/60 decoration-2 underline-offset-[6px] transition hover:text-brand-600 hover:decoration-brand-500 dark:text-slate-100 dark:hover:text-brand-400"
                >
                  {door.label}
                </a>
              ))}
            </div>
            <p className="mt-5 text-sm text-slate-600 dark:text-slate-400">
              Or reach me directly:{" "}
              <a href="#contact" className="font-semibold text-brand-600 hover:underline dark:text-brand-400">
                contact details &darr;
              </a>
            </p>
          </div>

          {/* ---------- Portrait column: photo + 3 proof cards ---------- */}
          <div className="relative mx-auto w-full max-w-md lg:mx-0">
            {/* Soft blue glow behind the cutout photo (no box) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-[4%] top-[2%] aspect-square rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.55),rgb(37_99_235/0.22)_45%,transparent_70%)]"
            />
            <img
              src={hero.photo}
              width={1024}
              height={1024}
              fetchPriority="high"
              decoding="async"
              alt={hero.photoAlt}
              className="relative aspect-square w-full object-cover object-bottom [mask-image:linear-gradient(to_bottom,black_88%,transparent)] dark:[mask-image:linear-gradient(to_bottom,black_74%,transparent)]"
            />

            {/* Proof cards: a popular video, channel reach, TV feature */}
            <div className="relative mt-3 grid grid-cols-3 gap-3">
              <a href={cards.video.href} className={cardCls}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={cards.video.image}
                  alt=""
                  width={320}
                  height={180}
                  loading="lazy"
                  decoding="async"
                  className="aspect-video w-full rounded-lg object-cover"
                />
                <span className="mt-2 block text-xs font-semibold leading-tight text-slate-900 dark:text-white">
                  {cards.video.title}
                </span>
                <span className="block text-xs leading-tight text-slate-500 dark:text-slate-400">{cards.video.meta}</span>
              </a>
              {[cards.numbers, cards.achievement].map((c) => (
                <a key={c.label} href={c.href} className={cardCls}>
                  <span className="block text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    {c.label}
                  </span>
                  <span className="mt-2 block text-2xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
                    {c.value}
                  </span>
                  <span className="mt-1 block text-xs leading-snug text-slate-500 dark:text-slate-400">{c.sub}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
