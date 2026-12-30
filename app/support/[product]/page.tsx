/**
 * OLD ADDRESS: /support/<product>
 * The old guides were removed (2026-12-30). This keeps old links working by
 * sending visitors to the free reviewers on the quiz page.
 */
import type { Metadata } from "next";
import RedirectTo from "@/components/RedirectTo";

export const metadata: Metadata = {
  title: "Moved to Free Reviewers | Joshua Cervantes",
  alternates: { canonical: "/quiz" },
  robots: { index: false, follow: true },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return ["cheat-sheet", "resume-linkedin", "practice-exams"].map((product) => ({ product }));
}

export default function Moved() {
  return <RedirectTo to="/quiz/#reviewers" />;
}
