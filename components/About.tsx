/**
 * About
 * -----
 * Dashboard-style section:
 *   Row 1: career timeline (wide card) + two gauges (uptime, first-contact
 *          resolution).
 *   Row 2: short bio + "tools by area" bar chart (from the skills list).
 *   Under the bio: a compact Credentials card (certs + degrees), which used
 *   to be its own section.
 * Text and data: content.about (heading, stats, timeline, bio),
 * content.certifications.items and content.skills.groups. Charts live in components/Charts.tsx.
 */
import { content } from "@/lib/content";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { BarList, CareerTimeline, DashCard, Gauge } from "./Charts";

export default function About() {
  const { about, skills, certifications } = content;
  const stat = (label: string) => about.stats.find((s) => s.label.includes(label));
  const uptime = stat("uptime");
  const fcr = stat("first-contact");
  const devices = stat("workstations");

  return (
    <section id="about" className="container-page py-20 sm:py-24">
      <SectionHeading title={about.heading} kicker={about.kicker} />

      {/* Row 1: timeline + gauges */}
      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        <Reveal className="lg:col-span-2">
          <DashCard
            title="Career timeline"
            note={`${devices?.value ?? "80+"} workstations deployed along the way`}
            className="h-full"
          >
            <CareerTimeline items={about.timeline} from={2019} to={2027} now="2026-11" />
          </DashCard>
        </Reveal>
        <div className="grid gap-5">
          {uptime ? (
            <Reveal delay={0.05}>
              <DashCard title="Uptime">
                <Gauge value={parseFloat(uptime.value)} display={uptime.value} label={uptime.label} />
              </DashCard>
            </Reveal>
          ) : null}
          {fcr ? (
            <Reveal delay={0.1}>
              <DashCard title="Support quality">
                <Gauge value={parseFloat(fcr.value)} display={fcr.value} label={fcr.label} />
              </DashCard>
            </Reveal>
          ) : null}
        </div>
      </div>

      {/* Row 2: bio + tools by area */}
      <div className="mt-10 grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
        <Reveal>
          {about.bio.map((para, i) => (
            <p
              key={i}
              className={`text-lg leading-relaxed text-slate-700 dark:text-slate-300 ${i ? "mt-4" : ""}`}
            >
              {para}
            </p>
          ))}

          {/* Credentials (was the Certifications section) */}
          <div id="certifications" className="mt-8">
            <DashCard title="Credentials" note="Done: checked. In progress: dashed.">
              <ul className="grid gap-x-6 sm:grid-cols-2">
                {certifications.items.map((c) => {
                  const done = c.status === "done";
                  return (
                    <li key={c.name} className="flex items-start gap-2.5 py-2">
                      <span
                        className={`mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full ${
                          done
                            ? "bg-brand-500 text-white"
                            : "border border-dashed border-slate-400 dark:border-slate-600"
                        }`}
                        aria-hidden="true"
                      >
                        {done ? (
                          <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M20 6 9 17l-5-5" />
                          </svg>
                        ) : null}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold leading-snug text-slate-900 dark:text-white">{c.name}</span>
                        <span className="block text-xs text-slate-500 dark:text-slate-400">
                          {c.issuer}
                          {c.year ? ` · ${c.year}` : ""}
                          {!done ? " · In progress" : ""}
                        </span>
                      </span>
                    </li>
                  );
                })}
              </ul>
            </DashCard>
          </div>
        </Reveal>
        <Reveal delay={0.1}>
          <div id="skills">
            <DashCard title="Tools I've used hands-on, by area">
              <BarList
                unit="tools"
                rows={skills.groups.map((g) => ({
                  label: g.category,
                  value: g.items.length,
                  detail: g.items.join(" · "),
                }))}
              />
            </DashCard>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
