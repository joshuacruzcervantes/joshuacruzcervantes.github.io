/**
 * Contact
 * -------
 * A simple, backend-free contact section. The email address is a `mailto:` link
 * (it opens the visitor's email app with a pre-filled subject) and there are
 * social links plus a "Download CV" button.
 *
 * No form submission / server needed — perfect for a static site.
 */
import { content } from "@/lib/content";
import Reveal from "./Reveal";

export default function Contact() {
  const { contact } = content;

  return (
    <section
      id="contact"
      className="border-t border-slate-100 bg-slate-50/60 py-20 dark:border-slate-800/60 dark:bg-slate-900/40 sm:py-28"
    >
      <div className="container-page">
        <Reveal className="mx-auto max-w-2xl text-center">
          <div className="flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-brand-500" />
            <span className="text-sm font-semibold uppercase tracking-widest text-brand-600 dark:text-brand-400">
              {contact.heading}
            </span>
            <span className="h-px w-8 bg-brand-500" />
          </div>

          <h2
            className="mt-4 font-sans text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white sm:text-5xl"
            style={{ fontFamily: "var(--font-sans), system-ui, sans-serif" }}
          >
            Let&apos;s talk
          </h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            {contact.intro}
          </p>

          {/* Both emails, each with its label */}
          <dl className="mx-auto mt-8 grid max-w-3xl gap-4 sm:grid-cols-2">
            {contact.emails.map((e) => (
              <div
                key={e.address}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-4 dark:border-slate-800 dark:bg-slate-900"
              >
                <dt className="text-xs font-semibold uppercase tracking-widest text-slate-500 dark:text-slate-400">
                  {e.label}
                </dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${e.address}`}
                    className="text-sm font-semibold text-brand-600 underline-offset-4 [overflow-wrap:anywhere] hover:underline dark:text-brand-400 sm:text-base"
                  >
                    {e.address}
                  </a>
                </dd>
              </div>
            ))}
          </dl>

          {/* Partners (was its own section) */}
          {content.partners.items.map((item) => (
            <p key={item.name} className="mt-8 text-sm text-slate-600 dark:text-slate-400">
              <span className="mr-2 rounded-full bg-brand-500/10 px-2.5 py-1 text-xs font-semibold text-brand-600 dark:text-brand-400">
                {item.tag}
              </span>
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-slate-900 underline decoration-brand-500/50 underline-offset-4 hover:text-brand-600 dark:text-white dark:hover:text-brand-400"
              >
                {item.name}
              </a>
              : USD accounts for Filipino freelancers and remote workers.
            </p>
          ))}

        </Reveal>
      </div>
    </section>
  );
}
