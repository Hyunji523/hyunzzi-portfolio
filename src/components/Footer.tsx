"use client";

import type { Profile } from "@/types";

interface Props {
  profile: Profile;
}

export default function Footer({ profile }: Props) {
  const year = new Date().getFullYear();

  return (
    <footer
      style={{
        background: "var(--text-1)",
        padding: "56px 0",
      }}
    >
      <div
        style={{
          maxWidth: "720px",
          margin: "0 auto",
          padding: "0 32px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: "32px",
        }}
      >
        {/* 왼쪽: 이름 + 소개 */}
        <div>
          <p
            style={{
              fontSize: "18px",
              fontWeight: 800,
              color: "#FFFFFF",
              marginBottom: "6px",
              letterSpacing: "-0.02em",
            }}
          >
            {profile.name}
          </p>
          <p style={{ fontSize: "13px", color: "#6B7684" }}>
            {profile.role} · {profile.tagline}
          </p>
        </div>

        {/* 오른쪽: 링크 */}
        <div
          className="no-print"
          style={{ display: "flex", gap: "20px" }}
        >
          {[
            { label: "Email",  href: `mailto:${profile.contact.email}` },
            { label: "GitHub", href: profile.contact.github,  external: true },
            { label: "Notion", href: profile.contact.notion, external: true },
          ].map(({ label, href, external }) => (
            <a
              key={label}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "#6B7684",
                textDecoration: "none",
                transition: "color 0.15s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#FFFFFF"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = "#6B7684"; }}
            >
              {label}
            </a>
          ))}
        </div>
      </div>

      {/* 하단 카피라이트 */}
      <div
        style={{
          maxWidth: "720px",
          margin: "32px auto 0",
          padding: "24px 32px 0",
          borderTop: "1px solid #2B3545",
        }}
      >
        <p style={{ fontSize: "12px", color: "#6B7684" }}>
          © {year} {profile.name}. Built with Next.js · Deployed on Vercel.
        </p>
      </div>
    </footer>
  );
}
