/**
 * PRIVACY PAGE: /privacy
 * -----------------------
 * Privacy policy for this website and for "Agent Office", Josh's private dashboard app that reads
 * his own channel numbers through the YouTube, Facebook and TikTok APIs. Google requires a public
 * privacy policy URL before the Agent Office OAuth app can leave "Testing" mode (added 2026-11-22).
 * Keep it plain and true: if Agent Office starts reading something new, update section 2.
 */
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { content } from "@/lib/content";

const UPDATED = "December 30, 2026";
const EMAIL = content.contact.email;

export const metadata: Metadata = {
  title: `Privacy Policy | ${content.site.name}`,
  description: "How joshuacervantes.online and the Agent Office dashboard handle data.",
  alternates: { canonical: "/privacy" },
  openGraph: {
    title: `Privacy Policy | ${content.site.name}`,
    description: "How joshuacervantes.online and the Agent Office dashboard handle data.",
    url: "/privacy",
    siteName: content.site.name,
    type: "website",
  },
};

function H2({ children }: { children: React.ReactNode }) {
  return <h2 className="mt-10 text-xl font-bold text-slate-900 dark:text-white">{children}</h2>;
}

function P({ children }: { children: React.ReactNode }) {
  return <p className="mt-3 leading-relaxed text-slate-700 dark:text-slate-300">{children}</p>;
}

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="top" className="mx-auto max-w-3xl px-6 pb-20 pt-28">
        <p className="text-xs font-semibold uppercase tracking-wider text-brand-600 dark:text-brand-400">
          Last updated {UPDATED}
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-slate-900 dark:text-white">Privacy Policy</h1>
        <P>
          This page explains how this website (joshuacervantes.online) and Agent Office, a private
          dashboard I use to track my own Sir Vantes channels, handle data. I am Joshua Cervantes, an IT
          instructor in the Philippines, and I am the only operator of both.
        </P>

        <H2>1. This website</H2>
        <P>
          This website does not use cookies, analytics or advertising trackers, and it does not ask you to
          create an account. If you contact me by email or through a linked Google Form, I receive only what
          you choose to send, and I use it only to reply to you.
        </P>

        <P>
          Some pages save small settings in your own browser, such as light or dark mode, your quiz language
          and your practice progress. They stay on your device, are never sent to me, and are removed when
          you clear this site&apos;s data in your browser.
        </P>

        <H2>2. Agent Office (my private dashboard)</H2>
        <P>
          Agent Office is a small app that runs only on my own computer. It is not offered to the public and
          has no other users. It connects to accounts that I own so I can see my own channel numbers in one
          place. All access is read only: it cannot post, comment, upload, edit or delete anything.
        </P>
        <ul className="mt-3 list-disc space-y-2 pl-6 text-slate-700 dark:text-slate-300">
          <li>
            <b>YouTube (Google):</b> with my permission, it reads the YouTube Analytics reports of my own
            channel (scope <code>yt-analytics.readonly</code>): views, watch time, average view duration,
            subscribers gained and lost, traffic sources and search terms. It also reads public channel and
            video statistics through the YouTube Data API.
          </li>
          <li>
            <b>Facebook (Meta):</b> it reads my own Facebook Page&apos;s followers, videos, plays and watch
            time.
          </li>
          <li>
            <b>TikTok:</b> it reads my own account&apos;s follower count, likes and public video statistics.
          </li>
        </ul>
        <P>
          This data stays on my computer. It is shown on my dashboard and saved in my private notes so I can
          plan videos. It is never sold, shared with anyone, used for advertising, or used to train AI models.
          Login tokens are stored in a private folder on my computer that is never uploaded anywhere.
        </P>
        <P>
          Agent Office&apos;s use and transfer of information received from Google APIs adheres to the{" "}
          <a
            className="text-brand-600 underline dark:text-brand-400"
            href="https://developers.google.com/terms/api-services-user-data-policy"
            target="_blank"
            rel="noopener noreferrer"
          >
            Google API Services User Data Policy
          </a>
          , including the Limited Use requirements.
        </P>

        <H2>3. Removing access</H2>
        <P>
          Access can be removed at any time: for Google at{" "}
          <a className="text-brand-600 underline dark:text-brand-400" href="https://myaccount.google.com/permissions" target="_blank" rel="noopener noreferrer">
            myaccount.google.com/permissions
          </a>
          , for Facebook in Settings under Business integrations, and for TikTok in Settings under Security.
          When access is removed, Agent Office can no longer read anything, and I delete the stored tokens.
        </P>

        <H2>4. Contact</H2>
        <P>
          Questions about this policy:{" "}
          <a className="text-brand-600 underline dark:text-brand-400" href={`mailto:${EMAIL}`}>
            {EMAIL}
          </a>
          .
        </P>
      </main>
      <Footer />
    </>
  );
}
