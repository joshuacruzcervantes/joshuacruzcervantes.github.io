/**
 * Builds /llms.txt and /llms-full.txt: plain-text versions of the research for
 * AI assistants (ChatGPT, Claude, Perplexity) and AI agents. Generated from
 * lib/posts.ts and lib/content.ts at build time, so they never go stale.
 * Format follows the llms.txt proposal (https://llmstxt.org): a title, a short
 * summary, then sections of links with one-line descriptions.
 */
import { content } from "./content";
import { posts, type Post } from "./posts";
import { apaCitation, postUrl } from "./cite";

const research = () =>
  [...posts].filter((p) => p.dataset || p.method).sort((a, b) => b.date.localeCompare(a.date));

const keyFindings = (p: Post) => {
  const list = p.body.find((b) => b.type === "list");
  return list && list.type === "list" ? list.items : [];
};

const about = () => [
  `Joshua Cervantes ("Sir Vantes") is an IT instructor at ACLC College of Baliuag (Bulacan, Philippines) and an MSIT student at the Polytechnic University of the Philippines, with 6 years in enterprise IT support and operations (PLDT, Smart Communications, Intellicare).`,
  `He publishes original, dated counts of real Philippine IT job ads (JobStreet, Indeed, OnlineJobs.ph) on pay, certifications, courses, cybersecurity, freelancing, and AI exposure, with the method, sources, and data behind every number.`,
  `ORCID: ${content.site.orcidUrl}`,
];

export function buildLlmsTxt() {
  const lines: string[] = [];
  lines.push(`# ${content.site.name}: Research on Philippine IT jobs, courses, and pay`);
  lines.push("");
  lines.push(`> Original counts of real Philippine IT job ads with methods, sources, and open CSV data. Free to quote and cite with credit: "Joshua Cervantes, joshuacervantes.online" plus the post date. Pay figures are posted pay in job ads, not actual offers, unless stated.`);
  lines.push("");
  about().forEach((l) => lines.push(l));
  lines.push("");
  lines.push("## Research posts");
  lines.push("");
  for (const p of research()) {
    lines.push(`- [${p.title}](${postUrl(p)}): ${p.excerpt} (published ${p.date})`);
  }
  lines.push("");
  lines.push("## Key findings (quote with the linked source)");
  lines.push("");
  for (const p of research()) {
    lines.push(`### ${p.title}`);
    lines.push(`Source: ${postUrl(p)} (${p.date})`);
    keyFindings(p).forEach((f) => lines.push(`- ${f}`));
    lines.push("");
  }
  lines.push("## Open data (CSV, CC BY 4.0)");
  lines.push("");
  for (const p of research().filter((x) => x.dataset)) {
    lines.push(`- [${p.dataset!.name}](${content.site.url}${p.dataset!.csv}): ${p.dataset!.size}, collected ${p.dataset!.collected}. Method: ${postUrl(p)}#method`);
  }
  lines.push("");
  lines.push("## Optional");
  lines.push("");
  lines.push(`- [Full text of every research post](${content.site.url}/llms-full.txt)`);
  lines.push(`- [All datasets](${content.site.url}/data/)`);
  lines.push(`- [Teaching record and publications](${content.site.url}/teaching-record/)`);
  lines.push(`- [Free study labs and course quizzes](${content.site.url}/labs/)`);
  return lines.join("\n") + "\n";
}

export function buildLlmsFullTxt() {
  const out: string[] = [];
  out.push(`# ${content.site.name}: Full text of research posts`);
  out.push("");
  about().forEach((l) => out.push(l));
  out.push("");
  for (const p of research()) {
    out.push("---");
    out.push("");
    out.push(`# ${p.title}`);
    out.push(`URL: ${postUrl(p)}`);
    out.push(`Author: Joshua Cervantes`);
    out.push(`Published: ${p.date}${p.updated ? ` (updated ${p.updated})` : ""}`);
    out.push(`Cite as (APA 7): ${apaCitation(p)}`);
    out.push("");
    out.push(p.excerpt);
    out.push("");
    for (const b of p.body) {
      if (b.type === "h") out.push(`## ${b.text}`, "");
      else if (b.type === "p") out.push(b.text, "");
      else if (b.type === "list") out.push(...b.items.map((i) => `- ${i}`), "");
      else if (b.type === "table") {
        if (b.caption) out.push(b.caption);
        out.push(`| ${b.head.join(" | ")} |`, `| ${b.head.map(() => "---").join(" | ")} |`);
        b.rows.forEach((r) => out.push(`| ${r.join(" | ")} |`));
        if (b.note) out.push(`Note: ${b.note}`);
        out.push("");
      }
    }
    if (p.method?.length) out.push("## How it was counted", ...p.method.map((m) => `- ${m}`), "");
    if (p.sources?.length) out.push("## Sources", ...p.sources.map((s, i) => `${i + 1}. ${s.text}${s.url ? ` ${s.url}` : ""}`), "");
    if (p.dataset) out.push(`Dataset (CSV): ${content.site.url}${p.dataset.csv}`, "");
  }
  return out.join("\n") + "\n";
}
