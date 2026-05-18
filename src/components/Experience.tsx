import type { Experience as ExperienceType } from "@/types";
import WorkItem from "./WorkItem";

interface Props {
  experiences: ExperienceType[];
}

export default function Experience({ experiences }: Props) {
  return (
    <section id="experience" className="section">
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 32px" }}>

        <p className="section-label">경력</p>
        <h2 className="section-heading">총 3년 9개월의<br />개발 경험</h2>

        <div style={{ display: "flex", flexDirection: "column", gap: "64px" }}>
          {experiences.map((exp, idx) => (
            <div key={idx}>

              {/* 회사 헤더 카드 */}
              <div
                className="card"
                style={{
                  padding: "28px 32px",
                  marginBottom: "20px",
                  display: "flex",
                  alignItems: "flex-start",
                  justifyContent: "space-between",
                  gap: "16px",
                }}
              >
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "6px" }}>
                    <h3
                      style={{
                        fontSize: "20px",
                        fontWeight: 800,
                        color: "var(--text-1)",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {exp.company}
                    </h3>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "var(--text-3)",
                      }}
                    >
                      {exp.role}
                    </span>
                  </div>
                  <p
                    style={{
                      fontSize: "14px",
                      color: "var(--text-2)",
                      lineHeight: 1.7,
                    }}
                  >
                    {exp.description}
                  </p>
                </div>

                {/* 기간 배지 */}
                <div
                  style={{
                    flexShrink: 0,
                    textAlign: "right",
                  }}
                >
                  <span
                    style={{
                      display: "inline-block",
                      padding: "6px 14px",
                      background: "var(--blue-bg)",
                      borderRadius: "8px",
                      fontSize: "12.5px",
                      fontWeight: 600,
                      color: "var(--blue)",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {exp.start} – {exp.end}
                  </span>
                </div>
              </div>

              {/* 업무 아코디언 */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {exp.items.map((item, i) => (
                  <WorkItem
                    key={i}
                    item={item}
                    defaultOpen={idx === 0 && i === 0}
                  />
                ))}
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
