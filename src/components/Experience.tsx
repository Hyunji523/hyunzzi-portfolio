import type { Experience as ExperienceType } from "@/types";
import WorkItem from "./WorkItem";

interface Props {
  experiences: ExperienceType[];
}

export default function Experience({ experiences }: Props) {
  return (
    <section id="experience" className="section">
      <div className="max-w-3xl mx-auto px-6">
        <p className="section-title">Experience</p>

        <div className="space-y-16">
          {experiences.map((exp, idx) => (
            <div key={idx}>
              {/* 회사 헤더 */}
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-1">
                <h3
                  className="font-bold"
                  style={{ fontSize: "18px", color: "var(--blue)" }}
                >
                  {exp.company}
                </h3>
                <span style={{ fontSize: "13.5px", color: "var(--sub)" }}>
                  {exp.role}
                </span>
              </div>

              <p
                className="mb-3"
                style={{ fontSize: "13px", color: "var(--muted)" }}
              >
                {exp.start} – {exp.end}
              </p>

              <p
                className="mb-6"
                style={{
                  fontSize: "14px",
                  color: "var(--sub)",
                  maxWidth: "600px",
                }}
              >
                {exp.description}
              </p>

              {/* 업무 항목 아코디언 */}
              <div className="space-y-3">
                {exp.items.map((item, i) => (
                  <WorkItem
                    key={i}
                    item={item}
                    defaultOpen={idx === 0 && i === 0}
                  />
                ))}
              </div>

              {idx < experiences.length - 1 && (
                <div
                  className="mt-16"
                  style={{ borderTop: "1px solid var(--border)" }}
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
