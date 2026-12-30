"use client";
/**
 * QuizHub
 * -------
 * Everything on the /quiz page: language switch, quiz cards, follow links,
 * free reviewers.
 * Texts live in lib/content.ts (quizPage, quizzes, quizFollow, quizReviewers), each as
 * [English, Tagalog, Taglish]. The chosen language is remembered and shared
 * with the quizzes themselves (public/quiz-common.js uses the same name).
 */
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import { ICONS } from "./SocialLinks";

const LANGS = [
  { code: "en", name: "English" },
  { code: "tl", name: "Tagalog" },
  { code: "tg", name: "Taglish" },
];
const STORE = "sv-quiz-lang";

export default function QuizHub() {
  const { quizPage, quizzes, quizFollow, quizReviewers } = content;
  const [lang, setLang] = useState(2); // Taglish first

  useEffect(() => {
    try {
      const saved = LANGS.findIndex((l) => l.code === localStorage.getItem(STORE));
      if (saved >= 0) setLang(saved);
    } catch {
      /* storage blocked: stay on Taglish */
    }
  }, []);

  // A shared link such as /quiz/#reviewers must land on that section. The
  // site's smooth scrolling can be interrupted while the page loads.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (!id) return;
    const timer = setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "instant" }), 100);
    return () => clearTimeout(timer);
  }, []);

  const choose = (i: number) => {
    setLang(i);
    try {
      localStorage.setItem(STORE, LANGS[i].code);
    } catch {
      /* fine, it just will not be remembered */
    }
  };
  const t = (text: readonly string[]) => text[lang];

  return (
    <div className="container-page" lang={lang === 0 ? "en" : "tl"}>
      <div role="group" aria-label="Language" className="inline-flex gap-1 rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-800 dark:bg-slate-900">
        {LANGS.map((l, i) => (
          <button
            key={l.code}
            type="button"
            aria-pressed={i === lang}
            onClick={() => choose(i)}
            className={`rounded-lg px-4 py-2.5 text-sm font-semibold transition ${
              i === lang ? "bg-brand-600 text-white" : "text-slate-600 hover:text-brand-600 dark:text-slate-300 dark:hover:text-brand-400"
            }`}
          >
            {l.name}
          </button>
        ))}
      </div>

      <div className="mt-8 max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">{t(quizPage.kicker)}</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl dark:text-white">{t(quizPage.heading)}</h1>
        <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">{t(quizPage.intro)}</p>
      </div>

      <div className="mt-12 grid gap-6 sm:grid-cols-2">
        {quizzes.map((quiz) => (
          <article
            key={quiz.href}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">{t(quiz.audience)}</p>
            <h2 className="mt-2 text-xl font-bold text-slate-900 dark:text-white">{t(quiz.title)}</h2>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t(quiz.blurb)}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {quiz.tags.map((tag) => (
                <li key={tag[0]} className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300">
                  {t(tag)}
                </li>
              ))}
            </ul>
            <a
              href={quiz.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
            >
              {t(quizPage.start)} <span aria-hidden>→</span>
            </a>
          </article>
        ))}

        <aside className="flex flex-col justify-center rounded-2xl border border-slate-200 p-6 dark:border-slate-800">
          <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t(quizFollow.heading)}</h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{t(quizFollow.text)}</p>
          <ul className="mt-5 grid grid-cols-2 gap-3">
            {quizFollow.links.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm font-semibold text-slate-800 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:border-brand-500 dark:hover:text-brand-400"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    {ICONS[s.icon]}
                  </svg>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>

      <p className="mt-6 text-sm text-slate-500 dark:text-slate-400">{t(quizPage.note)}</p>

      <section id="reviewers" aria-labelledby="reviewers-heading" className="mt-20" style={{ scrollMarginTop: 88 }}>
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">{t(quizReviewers.kicker)}</p>
        <h2 id="reviewers-heading" className="mt-2 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">{t(quizReviewers.heading)}</h2>
        <p className="mt-3 max-w-2xl text-slate-600 dark:text-slate-300">{t(quizReviewers.intro)}</p>

        <div className="mt-8 grid gap-6 lg:grid-cols-2">
          {quizReviewers.items.map((r) => (
            <article
              key={r.file}
              className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md sm:flex-row dark:border-slate-800 dark:bg-slate-900"
            >
              {/* First page of the PDF, tilted, running off the bottom edge */}
              <div className="relative h-52 shrink-0 overflow-hidden bg-brand-50 sm:h-auto sm:w-48 dark:bg-slate-800/60">
                <img
                  src={r.cover}
                  alt=""
                  width={480}
                  height={679}
                  loading="lazy"
                  className="absolute left-1/2 top-7 w-44 max-w-none -translate-x-1/2 -rotate-3 rounded-md shadow-xl ring-1 ring-slate-900/10 transition duration-300 group-hover:-rotate-1 sm:top-8 sm:w-40"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                {r.badge && (
                  <span className="mb-3 self-start rounded-full bg-brand-600 px-2.5 py-1 text-xs font-semibold text-white">{t(r.badge)}</span>
                )}
                <p className="text-sm font-semibold text-brand-600 dark:text-brand-400">{t(r.audience)}</p>
                <h3 className="mt-1 text-lg font-bold text-slate-900 dark:text-white" lang="en">{r.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{t(r.blurb)}</p>
                <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-400">{[...r.facts.map((f) => t(f)), r.size].join(" · ")}</p>
                <div className="mt-auto pt-5">
                  <a
                    href={r.file}
                    download
                    aria-label={`${t(quizReviewers.button)}: ${r.name}, ${r.size}`}
                    className="flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700"
                  >
                    <span aria-hidden>↓</span> {t(quizReviewers.button)}
                  </a>
                  {r.note && <p className="mt-3 text-xs text-slate-500 dark:text-slate-400" lang="en">{r.note}</p>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
