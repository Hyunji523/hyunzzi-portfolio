import type { Profile } from "@/types";

interface Props {
  profile: Profile;
}

export default function About({ profile }: Props) {
  return (
    <section id="about" className="section section-alt">
      <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 32px" }}>

        <p className="section-label">소개</p>
        <h2 className="section-heading">플랫폼을 만드는<br />백엔드 개발자</h2>

        {/* 소개 텍스트 카드 */}
        <div className="card" style={{ padding: "32px", marginBottom: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {profile.intro.map((text, i) => (
              <p
                key={i}
                style={{ fontSize: "15px", color: "var(--text-2)", lineHeight: 1.8 }}
              >
                {text}
              </p>
            ))}
          </div>
        </div>

        {/* 핵심 역량 */}
        <div className="card" style={{ padding: "28px 32px" }}>
          <p
            style={{
              fontSize: "12px",
              fontWeight: 700,
              color: "var(--text-3)",
              letterSpacing: "1.5px",
              textTransform: "uppercase",
              marginBottom: "16px",
            }}
          >
            핵심 역량
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
            {profile.strengths.map((s) => (
              <span
                key={s}
                style={{
                  display: "inline-block",
                  padding: "8px 16px",
                  background: "var(--blue-bg)",
                  borderRadius: "10px",
                  fontSize: "14px",
                  fontWeight: 600,
                  color: "var(--blue)",
                  lineHeight: 1.4,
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
