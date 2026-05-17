import type { Profile } from "@/types";

interface Props {
  profile: Profile;
}

export default function Footer({ profile }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer
      className="py-12"
      style={{ background: "var(--surface)", borderTop: "1px solid var(--border)" }}
    >
      <div className="max-w-3xl mx-auto px-6 flex flex-wrap justify-between items-center gap-4">
        <div>
          <p
            className="font-semibold mb-1"
            style={{ fontSize: "15px", color: "var(--text)" }}
          >
            {profile.name}
          </p>
          <p style={{ fontSize: "13px", color: "var(--muted)" }}>
            {profile.role} · {profile.tagline}
          </p>
        </div>

        <div
          className="flex gap-4 no-print"
          style={{ fontSize: "13px", color: "var(--muted)" }}
        >
          <a href={`mailto:${profile.contact.email}`}>{profile.contact.email}</a>
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.contact.notion} target="_blank" rel="noopener noreferrer">
            Notion
          </a>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 mt-6">
        <p style={{ fontSize: "12px", color: "var(--muted)" }}>
          © {year} {profile.name}. Built with Next.js · Deployed on Vercel.
        </p>
      </div>
    </footer>
  );
}
