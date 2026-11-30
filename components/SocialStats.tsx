/**
 * SocialStats
 * -----------
 * "My channels": total views and followers across TikTok, Facebook and
 * YouTube, then one card per platform (followers + views + handle).
 * Sits inside the always-dark NET25 section (components/Featured.tsx), so the
 * colors are fixed light-on-dark. Numbers are counted by hand: see
 * content.socialStats (with the date they were checked).
 */
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import { ICONS } from "./SocialLinks";

export default function SocialStats() {
  const s = content.socialStats;

  return (
    <div id="channels" className="mt-12 border-t border-white/10 pt-10">
      <Reveal>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">My channels</p>
            <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              {s.totalViews} views. {s.totalFollowers} followers.
            </h3>
            <p className="mt-2 text-base text-slate-400">Free IT lessons on TikTok, Facebook, and YouTube.</p>
          </div>
          <p className="text-xs text-slate-500">As of {s.asOf}</p>
        </div>
      </Reveal>

      <div className="mt-8 grid gap-5 sm:grid-cols-3">
        {s.platforms.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.06}>
            <a
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group block rounded-2xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-brand-400"
            >
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-white/10 text-white">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {ICONS[p.icon]}
                  </svg>
                </span>
                <span>
                  <span className="block font-bold text-white">{p.name}</span>
                  <span className="block text-xs text-slate-400">{p.handle}</span>
                </span>
              </div>
              <dl className="mt-4 grid grid-cols-2 gap-4">
                <div>
                  <dt className="sr-only">{p.followersLabel}</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-white">{p.followers}</dd>
                  <dd className="text-xs uppercase tracking-wider text-slate-400">{p.followersLabel}</dd>
                </div>
                <div>
                  <dt className="sr-only">views</dt>
                  <dd className="text-3xl font-extrabold tracking-tight text-white">{p.views}</dd>
                  <dd className="text-xs uppercase tracking-wider text-slate-400">views</dd>
                </div>
              </dl>
            </a>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
