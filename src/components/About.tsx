import type { Profile } from "@/types";

interface Props {
  profile: Profile;
}

export default function About({ profile }: Props) {
  return (
    <section id="about" className="section">
      <div className="max-w-3xl mx-auto px-6">
        <p className="section-title">About</p>

        <div className="space-y-4 mb-10" style={{ maxWidth: "640px" }}>
          {profile.intro.map((text, i) => (
            <p key={i} style={{ color: "var(--sub)", fontSize: "15px" }}>
              {text}
            </p>
          ))}
        </div>

        {/* 핵심 역량 */}
        <div>
          <p
            className="text-xs font-semibold uppercase mb-3"
            style={{ letterSpacing: "1.5px", color: "var(--muted)" }}
          >
            핵심 역량
          </p>
          <div className="flex flex-wrap gap-2">
            {profile.strengths.map((s) => (
              <span
                key={s}
                className="badge"
                style={{
                  background: "var(--blue-light)",
                  borderColor: "#c3d8f7",
                  color: "var(--blue)",
                  fontWeight: 500,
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
