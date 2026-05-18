"use client";

import { useState } from "react";
import type { WorkItem as WorkItemType } from "@/types";

interface Props {
  item: WorkItemType;
  defaultOpen?: boolean;
}

export default function WorkItem({ item, defaultOpen = false }: Props) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div
      style={{
        background: "var(--bg-1)",
        borderRadius: "12px",
        border: "1px solid var(--border)",
        overflow: "hidden",
      }}
    >
      {/* ── 헤더 ── */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          gap: "16px",
          padding: "20px 24px",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          textAlign: "left",
        }}
      >
        <div style={{ flex: 1 }}>
          <p
            style={{
              fontSize: "15px",
              fontWeight: 700,
              color: "var(--text-1)",
              letterSpacing: "-0.01em",
              lineHeight: 1.4,
              marginBottom: "8px",
            }}
          >
            {item.title}
          </p>

          {/* 기술 태그 */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
            {item.tags.map((tag) => (
              <span
                key={tag}
                style={{
                  padding: "3px 8px",
                  background: "var(--bg-2)",
                  borderRadius: "6px",
                  fontSize: "11.5px",
                  fontWeight: 500,
                  color: "var(--text-3)",
                }}
              >
                {tag}
              </span>
            ))}
          </div>

          {/* 닫혀있을 때 요약 */}
          {!open && (
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-3)",
                marginTop: "8px",
                lineHeight: 1.5,
                overflow: "hidden",
                display: "-webkit-box",
                WebkitLineClamp: 1,
                WebkitBoxOrient: "vertical",
              }}
            >
              {item.summary}
            </p>
          )}
        </div>

        {/* 토글 버튼 */}
        <div
          style={{
            width: "28px",
            height: "28px",
            borderRadius: "50%",
            background: open ? "var(--blue-bg)" : "var(--bg-2)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexShrink: 0,
            marginTop: "2px",
            transition: "background 0.15s",
          }}
        >
          <svg
            width="13"
            height="13"
            viewBox="0 0 24 24"
            fill="none"
            stroke={open ? "var(--blue)" : "var(--text-3)"}
            strokeWidth="2.5"
            style={{
              transition: "transform 0.2s",
              transform: open ? "rotate(180deg)" : "none",
            }}
          >
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </div>
      </button>

      {/* ── 본문 ── */}
      {open && (
        <div
          style={{
            borderTop: "1px solid var(--border)",
            padding: "24px",
          }}
        >
          {/* 한줄 요약 */}
          <p
            style={{
              fontSize: "14px",
              fontWeight: 500,
              color: "var(--text-2)",
              lineHeight: 1.7,
              padding: "14px 18px",
              background: "var(--bg-2)",
              borderRadius: "10px",
              marginBottom: "24px",
            }}
          >
            {item.summary}
          </p>

          {/* 세부 항목 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
            {item.subItems.map((sub, i) => (
              <div key={i}>
                {/* 소제목 */}
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    marginBottom: "12px",
                  }}
                >
                  <div
                    style={{
                      width: "3px",
                      height: "14px",
                      background: "var(--blue)",
                      borderRadius: "2px",
                      flexShrink: 0,
                    }}
                  />
                  <p
                    style={{
                      fontSize: "13px",
                      fontWeight: 700,
                      color: "var(--text-1)",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {sub.title}
                  </p>
                </div>

                {/* 불릿 리스트 */}
                <ul
                  style={{
                    paddingLeft: "0",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                    listStyle: "none",
                  }}
                >
                  {sub.bullets.map((b, j) => (
                    <li
                      key={j}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: "10px",
                        fontSize: "14px",
                        color: "var(--text-2)",
                        lineHeight: 1.75,
                      }}
                    >
                      {/* 불릿 점 */}
                      <span
                        style={{
                          flexShrink: 0,
                          width: "5px",
                          height: "5px",
                          borderRadius: "50%",
                          background: "var(--text-3)",
                          marginTop: "9px",
                        }}
                      />
                      <Highlight text={b} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

/* 숫자 / 퍼센트 / LOC 수치 강조 */
function Highlight({ text }: { text: string }) {
  const parts = text.split(/(\d+[\d,+\-–\/]*\s*(?:%|개|건|LOC|분|초|배)?|\+[\d,]+\s*(?:LOC)?|–[\d,]+\s*(?:LOC)?)/g);
  return (
    <>
      {parts.map((part, i) => {
        const isNumber = /^[\d+\-–,]+/.test(part) && part.trim().length > 0;
        if (isNumber) {
          return (
            <strong
              key={i}
              style={{ color: "var(--text-1)", fontWeight: 700 }}
            >
              {part}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}
