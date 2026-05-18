"use client";

import { useEffect, useState, useCallback } from "react";
import type { Profile, Experience, SkillGroup, WorkItem, SubItem } from "@/types";

/* ── 전체 데이터 타입 ── */
interface ResumeData {
  profile: Profile;
  experiences: Experience[];
  skills: SkillGroup[];
}

/* ── 색상 토큰 ── */
const C = {
  bg:       "#F2F4F6",
  surface:  "#FFFFFF",
  border:   "#E5E8EB",
  text1:    "#191F28",
  text2:    "#6B7684",
  text3:    "#B0B8C1",
  blue:     "#3182F6",
  blueBg:   "#EBF3FE",
  red:      "#F04452",
  green:    "#00B880",
};

/* ────────────────────────────────────────────────────────────────── */
/*  공통 UI 컴포넌트                                                   */
/* ────────────────────────────────────────────────────────────────── */
function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "16px" }}>
      <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: C.text3, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "6px" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%", padding: "10px 12px", border: `1px solid ${C.border}`,
  borderRadius: "8px", fontSize: "14px", color: C.text1, background: C.surface,
  outline: "none", transition: "border-color 0.15s",
};

const textareaStyle: React.CSSProperties = {
  ...inputStyle, resize: "vertical", lineHeight: 1.7, minHeight: "80px",
};

function Input({ value, onChange, placeholder }: { value: string; onChange: (v: string) => void; placeholder?: string }) {
  return <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} style={inputStyle} />;
}

function Textarea({ value, onChange, placeholder, rows = 3 }: { value: string; onChange: (v: string) => void; placeholder?: string; rows?: number }) {
  return <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} rows={rows} style={{ ...textareaStyle, minHeight: `${rows * 24}px` }} />;
}

/* 문자열 배열 편집 (한 줄에 하나) */
function StringListEditor({ label, items, onChange }: { label: string; items: string[]; onChange: (v: string[]) => void }) {
  const add    = () => onChange([...items, ""]);
  const remove = (i: number) => onChange(items.filter((_, j) => j !== i));
  const update = (i: number, v: string) => onChange(items.map((x, j) => j === i ? v : x));

  return (
    <Field label={label}>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {items.map((item, i) => (
          <div key={i} style={{ display: "flex", gap: "6px" }}>
            <input value={item} onChange={e => update(i, e.target.value)} style={{ ...inputStyle, flex: 1 }} />
            <button onClick={() => remove(i)} style={btnDanger}>✕</button>
          </div>
        ))}
        <button onClick={add} style={btnGhost}>+ 추가</button>
      </div>
    </Field>
  );
}

/* 버튼 스타일 */
const btnPrimary: React.CSSProperties = {
  padding: "10px 20px", background: C.blue, color: "#fff", border: "none",
  borderRadius: "10px", fontSize: "14px", fontWeight: 700, cursor: "pointer",
};
const btnGhost: React.CSSProperties = {
  padding: "8px 14px", background: C.bg, color: C.text2, border: `1px solid ${C.border}`,
  borderRadius: "8px", fontSize: "13px", cursor: "pointer", width: "fit-content",
};
const btnDanger: React.CSSProperties = {
  padding: "8px 10px", background: "#FFF1F2", color: C.red, border: "none",
  borderRadius: "8px", fontSize: "13px", cursor: "pointer", flexShrink: 0,
};

/* 섹션 카드 */
function Card({ title, children, accent = false }: { title: string; children: React.ReactNode; accent?: boolean }) {
  const [open, setOpen] = useState(true);
  return (
    <div style={{ background: C.surface, borderRadius: "16px", border: `1px solid ${C.border}`, overflow: "hidden", marginBottom: "16px" }}>
      <button
        onClick={() => setOpen(!open)}
        style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", padding: "18px 24px", background: "transparent", border: "none", cursor: "pointer" }}
      >
        <span style={{ fontSize: "15px", fontWeight: 700, color: accent ? C.blue : C.text1 }}>{title}</span>
        <span style={{ fontSize: "18px", color: C.text3, transform: open ? "rotate(180deg)" : "none", display: "inline-block", transition: "transform 0.2s" }}>⌄</span>
      </button>
      {open && <div style={{ padding: "0 24px 24px", borderTop: `1px solid ${C.border}`, paddingTop: "20px" }}>{children}</div>}
    </div>
  );
}

/* ────────────────────────────────────────────────────────────────── */
/*  세부 편집 컴포넌트                                                  */
/* ────────────────────────────────────────────────────────────────── */

/* SubItem (소제목 + 불릿) 편집 */
function SubItemEditor({ sub, onChange, onRemove }: { sub: SubItem; onChange: (v: SubItem) => void; onRemove: () => void }) {
  return (
    <div style={{ background: C.bg, borderRadius: "10px", padding: "16px", marginBottom: "10px" }}>
      <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
        <input
          value={sub.title}
          onChange={e => onChange({ ...sub, title: e.target.value })}
          placeholder="소제목"
          style={{ ...inputStyle, flex: 1, fontWeight: 600 }}
        />
        <button onClick={onRemove} style={btnDanger}>✕</button>
      </div>
      <Field label="불릿 (한 줄에 하나)">
        <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
          {sub.bullets.map((b, i) => (
            <div key={i} style={{ display: "flex", gap: "6px" }}>
              <textarea
                value={b}
                onChange={e => onChange({ ...sub, bullets: sub.bullets.map((x, j) => j === i ? e.target.value : x) })}
                rows={2}
                style={{ ...textareaStyle, flex: 1, minHeight: "56px" }}
              />
              <button onClick={() => onChange({ ...sub, bullets: sub.bullets.filter((_, j) => j !== i) })} style={btnDanger}>✕</button>
            </div>
          ))}
          <button onClick={() => onChange({ ...sub, bullets: [...sub.bullets, ""] })} style={btnGhost}>+ 불릿 추가</button>
        </div>
      </Field>
    </div>
  );
}

/* WorkItem 편집 */
function WorkItemEditor({ item, onChange, onRemove }: { item: WorkItem; onChange: (v: WorkItem) => void; onRemove: () => void }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ border: `1px solid ${C.border}`, borderRadius: "12px", overflow: "hidden", marginBottom: "10px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "14px 16px", background: C.surface }}>
        <button onClick={() => setOpen(!open)} style={{ flex: 1, textAlign: "left", background: "none", border: "none", cursor: "pointer", fontSize: "14px", fontWeight: 600, color: C.text1 }}>
          {open ? "▾" : "▸"} {item.title || "(제목 없음)"}
        </button>
        <button onClick={onRemove} style={btnDanger}>✕</button>
      </div>
      {open && (
        <div style={{ padding: "16px", borderTop: `1px solid ${C.border}` }}>
          <Field label="제목">
            <Input value={item.title} onChange={v => onChange({ ...item, title: v })} />
          </Field>
          <Field label="한줄 요약">
            <Textarea value={item.summary} onChange={v => onChange({ ...item, summary: v })} rows={2} />
          </Field>
          <Field label="기술 태그 (쉼표로 구분)">
            <Input
              value={item.tags.join(", ")}
              onChange={v => onChange({ ...item, tags: v.split(",").map(s => s.trim()).filter(Boolean) })}
              placeholder="Spring Boot, Redis, JWT"
            />
          </Field>
          <div>
            <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: C.text3, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>세부 항목</label>
            {item.subItems.map((sub, i) => (
              <SubItemEditor
                key={i}
                sub={sub}
                onChange={v => onChange({ ...item, subItems: item.subItems.map((x, j) => j === i ? v : x) })}
                onRemove={() => onChange({ ...item, subItems: item.subItems.filter((_, j) => j !== i) })}
              />
            ))}
            <button onClick={() => onChange({ ...item, subItems: [...item.subItems, { title: "", bullets: [""] }] })} style={btnGhost}>+ 세부 항목 추가</button>
          </div>
        </div>
      )}
    </div>
  );
}

/* Experience 편집 */
function ExperienceEditor({ exp, onChange, onRemove }: { exp: Experience; onChange: (v: Experience) => void; onRemove: () => void }) {
  return (
    <Card title={`${exp.company || "회사명 없음"} · ${exp.start}–${exp.end}`}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "12px" }}>
        <Field label="회사명"><Input value={exp.company} onChange={v => onChange({ ...exp, company: v })} /></Field>
        <Field label="역할"><Input value={exp.role} onChange={v => onChange({ ...exp, role: v })} /></Field>
        <Field label="시작"><Input value={exp.start} onChange={v => onChange({ ...exp, start: v })} placeholder="2025.01" /></Field>
        <Field label="종료"><Input value={exp.end} onChange={v => onChange({ ...exp, end: v })} placeholder="현재" /></Field>
      </div>
      <Field label="회사 설명">
        <Textarea value={exp.description} onChange={v => onChange({ ...exp, description: v })} rows={2} />
      </Field>
      <div>
        <label style={{ display: "block", fontSize: "11px", fontWeight: 700, color: C.text3, letterSpacing: "1px", textTransform: "uppercase", marginBottom: "8px" }}>업무 항목</label>
        {exp.items.map((item, i) => (
          <WorkItemEditor
            key={i}
            item={item}
            onChange={v => onChange({ ...exp, items: exp.items.map((x, j) => j === i ? v : x) })}
            onRemove={() => onChange({ ...exp, items: exp.items.filter((_, j) => j !== i) })}
          />
        ))}
        <button
          onClick={() => onChange({ ...exp, items: [...exp.items, { title: "", summary: "", tags: [], subItems: [{ title: "", bullets: [""] }] }] })}
          style={btnGhost}
        >
          + 업무 항목 추가
        </button>
      </div>
      <div style={{ marginTop: "16px", textAlign: "right" }}>
        <button onClick={onRemove} style={{ ...btnDanger, padding: "8px 16px" }}>회사 삭제</button>
      </div>
    </Card>
  );
}

/* ────────────────────────────────────────────────────────────────── */
/*  메인 Admin 페이지                                                  */
/* ────────────────────────────────────────────────────────────────── */
export default function AdminPage() {
  const [data,    setData]    = useState<ResumeData | null>(null);
  const [tab,     setTab]     = useState<"profile" | "experience" | "skills">("profile");
  const [saving,  setSaving]  = useState(false);
  const [status,  setStatus]  = useState<"" | "saved" | "error">("");

  /* 데이터 로드 */
  useEffect(() => {
    fetch("/api/resume").then(r => r.json()).then(setData);
  }, []);

  /* 저장 */
  const save = useCallback(async () => {
    if (!data) return;
    setSaving(true);
    setStatus("");
    try {
      const res = await fetch("/api/resume", { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      setStatus(res.ok ? "saved" : "error");
    } catch {
      setStatus("error");
    } finally {
      setSaving(false);
      setTimeout(() => setStatus(""), 3000);
    }
  }, [data]);

  /* 단축키 Cmd+S */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "s") { e.preventDefault(); save(); } };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [save]);

  const update = (fn: (prev: ResumeData) => ResumeData) => setData(prev => prev ? fn(prev) : prev);

  if (!data) return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", height: "100vh", color: C.text3, fontSize: "15px" }}>
      불러오는 중…
    </div>
  );

  const TAB_ITEMS = [
    { key: "profile",    label: "소개" },
    { key: "experience", label: "경력" },
    { key: "skills",     label: "기술" },
  ] as const;

  return (
    <div style={{ minHeight: "100vh", background: C.bg }}>

      {/* ── 상단 바 ── */}
      <div style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(255,255,255,0.92)", backdropFilter: "blur(12px)", borderBottom: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: "56px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
            <a href="/" target="_blank" style={{ fontSize: "13px", color: C.text3, textDecoration: "none" }}>← 포트폴리오 보기</a>
            <span style={{ fontSize: "16px", fontWeight: 800, color: C.text1, letterSpacing: "-0.02em" }}>이력서 편집</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
            {status === "saved"  && <span style={{ fontSize: "13px", color: C.green, fontWeight: 600 }}>✓ 저장됨</span>}
            {status === "error"  && <span style={{ fontSize: "13px", color: C.red,   fontWeight: 600 }}>저장 실패</span>}
            <span style={{ fontSize: "12px", color: C.text3 }}>⌘S</span>
            <button onClick={save} disabled={saving} style={{ ...btnPrimary, opacity: saving ? 0.6 : 1 }}>
              {saving ? "저장 중…" : "저장"}
            </button>
          </div>
        </div>

        {/* 탭 */}
        <div style={{ maxWidth: "860px", margin: "0 auto", padding: "0 24px", display: "flex", gap: "4px" }}>
          {TAB_ITEMS.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              style={{
                padding: "12px 16px", background: "transparent", border: "none", cursor: "pointer",
                fontSize: "14px", fontWeight: tab === key ? 700 : 500,
                color: tab === key ? C.text1 : C.text3,
                borderBottom: tab === key ? `2px solid ${C.text1}` : "2px solid transparent",
              }}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* ── 컨텐츠 ── */}
      <div style={{ maxWidth: "860px", margin: "0 auto", padding: "32px 24px 80px" }}>

        {/* ── 소개 탭 ── */}
        {tab === "profile" && (
          <>
            <Card title="기본 정보" accent>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
                <Field label="이름"><Input value={data.profile.name}    onChange={v => update(d => ({ ...d, profile: { ...d.profile, name: v } }))} /></Field>
                <Field label="역할"><Input value={data.profile.role}    onChange={v => update(d => ({ ...d, profile: { ...d.profile, role: v } }))} /></Field>
                <Field label="태그라인"><Input value={data.profile.tagline} onChange={v => update(d => ({ ...d, profile: { ...d.profile, tagline: v } }))} /></Field>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginTop: "12px" }}>
                <Field label="이메일"><Input value={data.profile.contact.email}  onChange={v => update(d => ({ ...d, profile: { ...d.profile, contact: { ...d.profile.contact, email: v } } }))} /></Field>
                <Field label="GitHub"><Input value={data.profile.contact.github} onChange={v => update(d => ({ ...d, profile: { ...d.profile, contact: { ...d.profile.contact, github: v } } }))} /></Field>
                <Field label="Notion"><Input value={data.profile.contact.notion} onChange={v => update(d => ({ ...d, profile: { ...d.profile, contact: { ...d.profile.contact, notion: v } } }))} /></Field>
              </div>
            </Card>

            <Card title="소개 문단">
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {data.profile.intro.map((text, i) => (
                  <div key={i} style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                    <span style={{ fontSize: "12px", color: C.text3, paddingTop: "12px", minWidth: "16px" }}>{i + 1}</span>
                    <textarea
                      value={text}
                      onChange={e => update(d => ({ ...d, profile: { ...d.profile, intro: d.profile.intro.map((x, j) => j === i ? e.target.value : x) } }))}
                      rows={2}
                      style={{ ...textareaStyle, flex: 1 }}
                    />
                    <button onClick={() => update(d => ({ ...d, profile: { ...d.profile, intro: d.profile.intro.filter((_, j) => j !== i) } }))} style={btnDanger}>✕</button>
                  </div>
                ))}
                <button onClick={() => update(d => ({ ...d, profile: { ...d.profile, intro: [...d.profile.intro, ""] } }))} style={btnGhost}>+ 문단 추가</button>
              </div>
            </Card>

            <Card title="핵심 역량">
              <StringListEditor
                label="역량 목록"
                items={data.profile.strengths}
                onChange={v => update(d => ({ ...d, profile: { ...d.profile, strengths: v } }))}
              />
            </Card>

            <Card title="통계 카드">
              <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                {data.profile.stats.map((stat, i) => (
                  <div key={i} style={{ display: "flex", gap: "8px", alignItems: "center" }}>
                    <input value={stat.value} onChange={e => update(d => ({ ...d, profile: { ...d.profile, stats: d.profile.stats.map((x, j) => j === i ? { ...x, value: e.target.value } : x) } }))} placeholder="값 (예: 3년 9개월)" style={{ ...inputStyle, flex: 1, fontWeight: 700 }} />
                    <input value={stat.label} onChange={e => update(d => ({ ...d, profile: { ...d.profile, stats: d.profile.stats.map((x, j) => j === i ? { ...x, label: e.target.value } : x) } }))} placeholder="설명 (예: 총 개발 경력)" style={{ ...inputStyle, flex: 1 }} />
                    <button onClick={() => update(d => ({ ...d, profile: { ...d.profile, stats: d.profile.stats.filter((_, j) => j !== i) } }))} style={btnDanger}>✕</button>
                  </div>
                ))}
                <button onClick={() => update(d => ({ ...d, profile: { ...d.profile, stats: [...d.profile.stats, { value: "", label: "" }] } }))} style={btnGhost}>+ 카드 추가</button>
              </div>
            </Card>
          </>
        )}

        {/* ── 경력 탭 ── */}
        {tab === "experience" && (
          <>
            {data.experiences.map((exp, i) => (
              <ExperienceEditor
                key={i}
                exp={exp}
                onChange={v => update(d => ({ ...d, experiences: d.experiences.map((x, j) => j === i ? v : x) }))}
                onRemove={() => update(d => ({ ...d, experiences: d.experiences.filter((_, j) => j !== i) }))}
              />
            ))}
            <button
              onClick={() => update(d => ({ ...d, experiences: [...d.experiences, { company: "", role: "", start: "", end: "", description: "", items: [] }] }))}
              style={{ ...btnGhost, width: "100%", textAlign: "center", padding: "14px" }}
            >
              + 회사 추가
            </button>
          </>
        )}

        {/* ── 기술 탭 ── */}
        {tab === "skills" && (
          <>
            {data.skills.map((group, i) => (
              <Card key={i} title={group.category || "카테고리 없음"}>
                <div style={{ display: "flex", gap: "8px", marginBottom: "12px" }}>
                  <Field label="카테고리명">
                    <Input value={group.category} onChange={v => update(d => ({ ...d, skills: d.skills.map((x, j) => j === i ? { ...x, category: v } : x) }))} />
                  </Field>
                  <div style={{ paddingTop: "24px" }}>
                    <button onClick={() => update(d => ({ ...d, skills: d.skills.filter((_, j) => j !== i) }))} style={btnDanger}>삭제</button>
                  </div>
                </div>
                <Field label="기술 목록 (한 줄에 하나)">
                  <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                    {group.items.map((item, j) => (
                      <div key={j} style={{ display: "flex", gap: "6px" }}>
                        <input value={item} onChange={e => update(d => ({ ...d, skills: d.skills.map((x, k) => k === i ? { ...x, items: x.items.map((y, l) => l === j ? e.target.value : y) } : x) }))} style={{ ...inputStyle, flex: 1 }} />
                        <button onClick={() => update(d => ({ ...d, skills: d.skills.map((x, k) => k === i ? { ...x, items: x.items.filter((_, l) => l !== j) } : x) }))} style={btnDanger}>✕</button>
                      </div>
                    ))}
                    <button onClick={() => update(d => ({ ...d, skills: d.skills.map((x, k) => k === i ? { ...x, items: [...x.items, ""] } : x) }))} style={btnGhost}>+ 기술 추가</button>
                  </div>
                </Field>
              </Card>
            ))}
            <button
              onClick={() => update(d => ({ ...d, skills: [...d.skills, { category: "", items: [] }] }))}
              style={{ ...btnGhost, width: "100%", textAlign: "center", padding: "14px" }}
            >
              + 카테고리 추가
            </button>
          </>
        )}
      </div>
    </div>
  );
}
