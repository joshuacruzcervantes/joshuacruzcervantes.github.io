/**
 * QUIZ HUB — /quiz
 * ----------------
 * A grid of every entry in `content.quizzes`. Each card links to a
 * self-contained HTML quiz that lives in /public and opens in a new tab.
 *
 * To add a new quiz:
 *   1. Drop the self-contained HTML file into /public (e.g. /public/foo.html).
 *   2. Append an entry to `content.quizzes` in lib/content.ts.
 * The card appears here automatically (components/QuizHub.tsx draws the page).
 */
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuizHub from "@/components/QuizHub";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: `${content.quizPage.heading[0]} | ${content.site.name}`,
  description: content.quizPage.intro[0],
  alternates: { canonical: "/quiz" },
  openGraph: {
    title: `${content.quizPage.heading[0]} | ${content.site.name}`,
    description: content.quizPage.intro[0],
    url: "/quiz",
    siteName: content.site.name,
    type: "website",
  },
};

export default function QuizPage() {
  return (
    <>
      <Navbar />

      <main className="pt-28 pb-20">
        <QuizHub />
      </main>

      <Footer />
    </>
  );
}
