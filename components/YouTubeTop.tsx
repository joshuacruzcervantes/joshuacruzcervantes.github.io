/**
 * YouTubeTop
 * ----------
 * "My top videos on YouTube": 3 thumbnails in a row (same 16:9 style as the
 * teaching photos). It sits at the bottom of the always-dark NET25 section
 * (components/Featured.tsx), so its colors are fixed light-on-dark.
 * Thumbnails come straight from YouTube (i.ytimg.com), which is allowed in the
 * CSP (next.config.mjs + app/layout.tsx). Data: content.youtubeTop.
 */
import { content } from "@/lib/content";
import Reveal from "./Reveal";

export default function YouTubeTop() {
  const yt = content.youtubeTop;

  return (
    <div id="youtube" className="mt-12 border-t border-white/10 pt-10">
      <Reveal>
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">{yt.kicker}</p>
            <h3 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{yt.heading}</h3>
            <p className="mt-2 text-base text-slate-400">{yt.intro}</p>
          </div>
        </div>
      </Reveal>

      <ol className="mt-8 grid gap-6 sm:grid-cols-3">
        {yt.videos.map((v, i) => (
          <Reveal key={v.id} delay={i * 0.06}>
            <li>
              <a
                href={`https://www.youtube.com/watch?v=${v.id}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <div className="relative overflow-hidden rounded-2xl bg-slate-900 shadow-xl ring-1 ring-white/10 transition duration-300 group-hover:-translate-y-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/maxresdefault.jpg`}
                    alt=""
                    loading="lazy"
                    decoding="async"
                    width={1280}
                    height={720}
                    className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-black/70 px-2.5 py-1 text-xs font-bold text-white">
                    #{i + 1}
                  </span>
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-3 py-1 text-xs font-semibold text-slate-900">
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                    Watch
                  </span>
                </div>
                <h4 className="mt-4 text-base font-bold leading-snug text-white transition group-hover:text-brand-300">
                  {v.title}
                </h4>
                <p className="mt-1 text-sm text-slate-400">{v.views}</p>
              </a>
            </li>
          </Reveal>
        ))}
      </ol>
    </div>
  );
}
