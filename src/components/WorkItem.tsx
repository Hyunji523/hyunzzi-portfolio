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
        transition: "box-shadow 0.2s",
      }}
    >
      {/* 헤더 버튼 */}
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: "100%",
          display: "flex",
          alignItems: "center",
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
              lineHeight: 1.4,
              letterSpacing: "-0.01em",
            }}
          >
            {item.title}
          </p>
          {!open && (
            <p
              style={{
                fontSize: "13px",
                color: "var(--text-3)",
                marginTop: "4px",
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

        {/* 토글 아이콘 */}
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
            transition: "background 0.15s",
          }}
        >
          <svg
            width="14"
            height="14"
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

      {/* 본문 */}
      {open && (
        <div
          style={{
            borderTop: "1px solid var(--border)",
            padding: "24px",
            background: "var(--bg-1)",
          }}
        >
          {/* 요약 */}
          <p
            style={{
              fontSize: "14px",
              color: "var(--text-2)",
              lineHeight: 1.8,
              marginBottom: "24px",
              paddingBottom: "20px",
              borderBottom: "1px solid var(--border)",
            }}
          >
            {item.summary}
          </p>

          {/* 세부 항목 */}
          <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
            {item.subItems.map((sub, i) => (
              <div key={i}>
                <p
                  style={{
                    fontSize: "13px",
                    fontWeight: 700,
                    color: "var(--blue)",
                    marginBottom: "10px",
                    letterSpacing: "-0.01em",
                  }}
                >
                  {sub.title}
                </p>
                <ul
                  style={{
                    paddingLeft: "1.2em",
                    display: "flex",
                    flexDirection: "column",
                    gap: "8px",
                  }}
                >
                  {sub.bullets.map((b, j) => (
                    <li
                      key={j}
                      style={{
                        fontSize: "14px",
                        color: "var(--text-2)",
                        lineHeight: 1.7,
                      }}
                    >
                      {b}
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
