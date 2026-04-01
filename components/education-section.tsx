import { certifications, education } from "@/data/portfolio";
import { SectionHeading } from "./section-heading";

export function EducationSection() {
  return (
    <div className="section-shell">
      <SectionHeading
        eyebrow="Academic Foundation"
        title="Education & Certifications"
        description="Computer science education backed by continuous upskilling in automation testing and modern QA tooling."
      />

      <div className="grid gap-4 lg:grid-cols-[1.2fr,1fr]">
        <div className="space-y-4">
          {education.map((item) => (
            <article
              key={item.degree}
              className="rounded-2xl border border-card-border/45 bg-surface/55 p-5"
            >
              <p className="text-xs uppercase tracking-[0.16em] text-accent">{item.duration}</p>
              <h3 className="mt-2 text-lg font-semibold text-text">{item.degree}</h3>
              <p className="text-sm text-muted">{item.school}</p>
              <p className="mt-3 text-sm text-text">{item.grade}</p>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.notes}</p>
            </article>
          ))}
        </div>

        <article className="rounded-2xl border border-card-border/45 bg-surface/55 p-5">
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Certifications
          </h3>
          <ul className="space-y-2 text-sm text-muted">
            {certifications.map((cert) => (
              <li key={cert} className="glass rounded-md p-3">
                {cert}
              </li>
            ))}
          </ul>
        </article>
      </div>
    </div>
  );
}
