"use client";

import { useEffect, useState } from "react";
import type { Profile } from "@/types";

interface Props {
  profile: Profile;
}

const NAV_ITEMS = [
  { id: "about",      label: "소개" },
  { id: "experience", label: "경력" },
  { id: "skills",     label: "기술" },
];

export default function Header({ profile }: Props) {
  const [scrolled,       setScrolled]       = useState(false);
  const [activeSection,  setActiveSection]  = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) setActiveSection(e.target.id); }),
      { rootMargin: "-40% 0px -55% 0px" }
    );
    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <>
      {/* ── Hero ── */}
      <section
        style={{
          background: "var(--bg-1)",
          padding: "120px 0 100px",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div style={{ maxWidth: "720px", margin: "0 auto", padding: "0 32px" }}>

          {/* 레이블 */}
          <p
            style={{
              fontSize: "14px",
              fontWeight: 600,
              color: "var(--blue)",
              marginBottom: "20px",
              letterSpacing: "0.3px",
            }}
          >
            Backend Developer
          </p>

          {/* 이름 */}
          <h1
            style={{
              fontSize: "clamp(48px, 8vw, 72px)",
              fontWeight: 800,
              color: "var(--text-1)",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              marginBottom: "24px",
            }}
          >
            이현지
          </h1>

          {/* 한줄 소개 */}
          <p
            style={{
              fontSize: "18px",
              fontWeight: 400,
              color: "var(--text-2)",
              lineHeight: 1.7,
              maxWidth: "520px",
              marginBottom: "40px",
            }}
          >
            {profile.intro[0]}
          </p>

          {/* 연락처 */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
            <ContactLink
              href={`mailto:${profile.contact.email}`}
              icon={<EmailIcon />}
              label={profile.contact.email}
            />
            <ContactLink
              href={profile.contact.github}
              icon={<GithubIcon />}
              label="GitHub"
              external
            />
            <ContactLink
              href={profile.contact.notion}
              icon={<NotionIcon />}
              label="Notion"
              external
            />
          </div>
        </div>
      </section>

      {/* ── Sticky Nav ── */}
      <nav
        className="no-print"
        style={{
          position: "sticky",
          top: 0,
          zIndex: 50,
          background: scrolled ? "rgba(255,255,255,0.92)" : "var(--bg-1)",
          backdropFilter: scrolled ? "blur(12px)" : "none",
          borderBottom: `1px solid ${scrolled ? "var(--border)" : "var(--border)"}`,
          transition: "background 0.2s, backdrop-filter 0.2s",
        }}
      >
        <div
          style={{
            maxWidth: "720px",
            margin: "0 auto",
            padding: "0 32px",
            display: "flex",
            gap: "4px",
          }}
        >
          {NAV_ITEMS.map(({ id, label }) => {
            const active = activeSection === id;
            return (
              <button
                key={id}
                onClick={() => scrollTo(id)}
                style={{
                  padding: "16px 16px",
                  fontSize: "14px",
                  fontWeight: active ? 700 : 500,
                  color: active ? "var(--text-1)" : "var(--text-3)",
                  background: "transparent",
                  border: "none",
                  borderBottom: active ? "2px solid var(--text-1)" : "2px solid transparent",
                  cursor: "pointer",
                  transition: "color 0.15s",
                  letterSpacing: "-0.01em",
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}

/* ── 소형 컴포넌트 ── */
function ContactLink({
  href, icon, label, external,
}: {
  href: string; icon: React.ReactNode; label: string; external?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        padding: "10px 18px",
        background: "var(--bg-2)",
        borderRadius: "10px",
        fontSize: "14px",
        fontWeight: 500,
        color: "var(--text-2)",
        textDecoration: "none",
        transition: "background 0.15s, color 0.15s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = "var(--blue-bg)";
        (e.currentTarget as HTMLAnchorElement).style.color = "var(--blue)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLAnchorElement).style.background = "var(--bg-2)";
        (e.currentTarget as HTMLAnchorElement).style.color = "var(--text-2)";
      }}
    >
      {icon}
      {label}
    </a>
  );
}

function EmailIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/>
      <polyline points="22,6 12,13 2,6"/>
    </svg>
  );
}

function GithubIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
    </svg>
  );
}

function NotionIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor">
      <path d="M4.459 4.208c.746.606 1.026.56 2.428.466l13.215-.793c.28 0 .047-.28-.046-.326L17.86 1.968c-.42-.326-.981-.7-2.055-.607L3.01 2.295c-.466.046-.56.28-.374.466zm.793 3.08v13.904c0 .747.373 1.027 1.214.98l14.523-.84c.841-.046.935-.56.935-1.167V6.354c0-.606-.233-.933-.748-.887l-15.177.887c-.56.047-.747.327-.747.933zm14.337.745c.093.42 0 .84-.42.888l-.7.14v10.264c-.608.327-1.168.514-1.635.514-.748 0-.935-.234-1.495-.933l-4.577-7.186v6.952L12.21 19s0 .84-1.168.84l-3.222.186c-.093-.186 0-.653.327-.746l.84-.233V9.854L7.822 9.76c-.094-.42.14-1.026.793-1.073l3.456-.233 4.764 7.279v-6.44l-1.215-.14c-.093-.514.28-.887.747-.933zM1.936 1.035l13.31-.98c1.634-.14 2.055-.047 3.082.7l4.249 2.986c.7.513.934.653.934 1.213v16.378c0 1.026-.373 1.634-1.68 1.726l-15.458.934c-.98.047-1.448-.093-1.962-.747l-3.129-4.06c-.56-.747-.793-1.306-.793-1.96V2.667c0-.839.374-1.54 1.447-1.632z"/>
    </svg>
  );
}
