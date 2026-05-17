import type { SkillGroup } from "@/types";

interface Props {
  skills: SkillGroup[];
}

export default function Skills({ skills }: Props) {
  return (
    <section id="skills" className="section">
      <div className="max-w-3xl mx-auto px-6">
        <p className="section-title">Skills</p>

        <div className="space-y-6">
          {skills.map((group) => (
            <div key={group.category} className="flex flex-wrap gap-y-3">
              {/* 카테고리 라벨 */}
              <div className="w-28 flex-shrink-0 pt-1">
                <span
                  className="text-xs font-semibold uppercase"
                  style={{
                    letterSpacing: "1.2px",
                    color: "var(--muted)",
                  }}
                >
                  {group.category}
                </span>
              </div>

              {/* 뱃지 목록 */}
              <div className="flex flex-wrap gap-2 flex-1">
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
