import type { Profile } from "@/types";

interface Props {
  profile: Profile;
}

export default function About({ profile }: Props) {
  return (
    <section id="about" className="section section-alt">
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 32px" }}>

        <p className="section-label">소개</p>
        <h2 className="section-heading">
          플랫폼을 만드는<br />백엔드 개발자
        </h2>

        {/* 통계 카드 4개 */}
        <div
          className="stat-grid"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "12px",
            marginBottom: "24px",
          }}
        >
          {profile.stats.map((stat) => (
            <div
              key={stat.label}
              className="card"
              style={{ padding: "20px 20px 18px", textAlign: "center" }}
            >
              <p
                style={{
                  fontSize: "20px",
                  fontWeight: 800,
                  color: "var(--text-1)",
                  letterSpacing: "-0.03em",
                  lineHeight: 1.2,
                  marginBottom: "6px",
                }}
              >
                {stat.value}
              </p>
              <p
                style={{
                  fontSize: "12px",
                  color: "var(--text-3)",
                  fontWeight: 500,
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* 소개 텍스트 */}
        <div className="card" style={{ padding: "28px 32px", marginBottom: "16px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
            {profile.intro.map((text, i) => (
              <p
                key={i}
                style={{
                  fontSize: "15px",
                  color: i === 0 ? "var(--text-1)" : "var(--text-2)",
                  lineHeight: 1.8,
                  fontWeight: i === 0 ? 500 : 400,
                }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* 핵심 역량 */}
        <div className="card" style={{ padding: "24px 32px" }}>
          <p
            style={{
              fontSize: "11px",
              fontWeight: 700,
              color: "var(--text-3)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              marginBottom: "14px",
            }}
          >
            핵심 역량
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {profile.strengths.map((s) => (
              <span
                key={s}
                style={{
                  padding: "8px 16px",
                  background: "var(--blue-bg)",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "var(--blue)",
                }}
              >
                {s}
              </span>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
