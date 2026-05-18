import type { SkillGroup } from "@/types";

interface Props {
  skills: SkillGroup[];
}

export default function Skills({ skills }: Props) {
  return (
    <section id="skills" className="section section-alt">
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 32px" }}>

        <p className="section-label">기술</p>
        <h2 className="section-heading">사용하는 기술</h2>

        <div className="card" style={{ padding: "8px 0", overflow: "hidden" }}>
          {skills.map((group, idx) => (
            <div
              key={group.category}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: "24px",
                padding: "20px 32px",
                borderBottom: idx < skills.length - 1 ? "1px solid var(--border)" : "none",
              }}
            >
              {/* 카테고리 라벨 */}
              <div style={{ width: "96px", flexShrink: 0, paddingTop: "6px" }}>
                <span
                  style={{
                    fontSize: "12px",
                    fontWeight: 700,
                    color: "var(--text-3)",
                    letterSpacing: "0.5px",
                    textTransform: "uppercase",
                  }}
                >
                  {group.category}
                </span>
              </div>

              {/* 뱃지 */}
              <div style={{ flex: 1, display: "flex", flexWrap: "wrap", gap: "8px" }}>
                {group.items.map((item) => (
                  <span key={item} className="badge">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
