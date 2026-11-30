"use client";
/**
 * CiteBox
 * -------
 * "How to cite this" box at the end of data posts: the APA 7 reference with a
 * copy button, plus the in-text form (and the dataset reference when there is
 * one). Text is built in lib/cite.ts and passed in as plain strings.
 */
import { useState } from "react";

function CopyLine({ label, text }: { label: string; text: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="mt-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">{label}</p>
        <button
          type="button"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(text);
              setCopied(true);
              setTimeout(() => setCopied(false), 1800);
            } catch {
              /* clipboard blocked: the text is still selectable */
            }
          }}
          className="rounded-lg border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-700 transition hover:border-brand-400 hover:text-brand-600 dark:border-slate-700 dark:text-slate-200 dark:hover:text-brand-400"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <p className="mt-2 select-all break-words rounded-xl bg-slate-50 p-4 font-mono text-sm leading-relaxed text-slate-800 dark:bg-white/[0.04] dark:text-slate-200">
        {text}
      </p>
    </div>
  );
}

export default function CiteBox({
  apa,
  inText,
  dataset,
}: {
  apa: string;
  inText: string;
  dataset?: string;
}) {
  return (
    <section
      id="cite"
      aria-labelledby="cite-heading"
      className="mt-12 max-w-[68ch] rounded-2xl border border-slate-200 p-6 dark:border-slate-800"
    >
      <h2 id="cite-heading" className="text-xl font-extrabold tracking-tight text-slate-900 dark:text-white">
        How to cite this
      </h2>
      <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
        Free to quote for research, theses, and articles. Please cite the page and its date.
      </p>
      <CopyLine label="APA 7" text={apa} />
      <CopyLine label="In-text" text={inText} />
      {dataset ? <CopyLine label="Dataset (APA 7)" text={dataset} /> : null}
    </section>
  );
}
