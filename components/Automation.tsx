/**
 * Automation
 * ----------
 * "How I automate": the real, published n8n workflow "SV comment inbox".
 * Sits right under the Claude x Obsidian section and shares its dark look, so
 * the two read as one "how I work" story. Shows the live numbers, the real
 * canvas screenshot, the 5-step process, and other n8n builds.
 * Text and numbers: content.automation.
 */
import { content } from "@/lib/content";
import Reveal from "./Reveal";

export default function Automation() {
  const a = content.automation;

  return (
    <section id="automation" className="relative overflow-hidden border-t border-white/10 bg-ink py-20 text-white sm:py-24">
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <div className="absolute right-[-10%] top-[20%] h-[28rem] w-[28rem] rounded-full bg-[#ea4b71]/10 blur-3xl" />
      </div>

      <div className="container-page relative">
        <Reveal>
          <div className="flex items-center gap-3">
            <span className="h-px w-8 bg-brand-500" />
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-400">{a.kicker}</span>
          </div>
          <h2 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">{a.heading}</h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-slate-300">{a.intro}</p>
        </Reveal>

        <Reveal delay={0.05}>
          <dl className="mt-10 grid grid-cols-2 gap-8 border-y border-white/10 py-8 sm:grid-cols-4">
            {a.stats.map((s) => (
              <div key={s.label}>
                <dt className="sr-only">{s.label}</dt>
                <dd className="text-4xl font-extrabold tracking-tight sm:text-5xl">{s.value}</dd>
                <dd className="mt-1 text-sm text-slate-400">{s.label}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* The real workflow canvas */}
        <Reveal delay={0.08}>
          <figure className="mt-10">
            <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#070d18] shadow-2xl">
              <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-xs text-slate-400">n8n · SV comment inbox · Published</span>
              </div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={a.image}
                alt={a.imageAlt}
                width={1368}
                height={591}
                loading="lazy"
                decoding="async"
                className="w-full"
              />
            </div>
            <figcaption className="mt-3 text-xs text-slate-500">
              The real workflow, running on my Mac. Numbers counted from the inbox it writes.
            </figcaption>
          </figure>
        </Reveal>

        {/* The process, step by step */}
        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {a.steps.map((st, i) => (
            <Reveal key={st.title} delay={i * 0.05}>
              <li className="h-full rounded-2xl border border-white/10 bg-white/[0.03] p-5">
                <span className="font-mono text-sm font-semibold text-brand-400">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-lg font-bold">{st.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-400">{st.detail}</p>
              </li>
            </Reveal>
          ))}
        </ol>

        {/* Other builds + CTA */}
        <Reveal delay={0.1}>
          <div className="mt-10 flex flex-col gap-6 border-t border-white/10 pt-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-slate-400">{a.otherBuildsHeading}</p>
              <ul className="mt-4 flex max-w-3xl flex-wrap gap-2">
                {a.otherBuilds.map((b) => (
                  <li key={b} className="rounded-full border border-white/15 px-3 py-1.5 text-sm text-slate-200">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <a
              href={a.cta.href}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-brand-50"
            >
              {a.cta.label} <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
