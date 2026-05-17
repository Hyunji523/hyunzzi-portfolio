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
      className="rounded-lg overflow-hidden"
      style={{ border: "1px solid var(--border)" }}
    >
      {/* 헤더 */}
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left flex items-start justify-between gap-4 p-5 cursor-pointer transition-colors"
        style={{
          background: open ? "var(--blue-light)" : "var(--surface)",
        }}
      >
        <div className="flex-1">
          <p
            className="font-semibold leading-snug"
            style={{ fontSize: "14.5px", color: "var(--text)" }}
          >
            {item.title}
          </p>
          {!open && (
            <p
              className="mt-1 line-clamp-1"
              style={{ fontSize: "13px", color: "var(--muted)" }}
            >
              {item.summary}
            </p>
          )}
        </div>
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          className="flex-shrink-0 mt-1 transition-transform duration-200"
          style={{
            color: "var(--muted)",
            transform: open ? "rotate(180deg)" : "none",
          }}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      {/* 본문 */}
      {open && (
        <div
          className="p-5 pt-0"
          style={{ background: "var(--blue-light)", borderTop: "1px solid #c3d8f7" }}
        >
          <p
            className="pt-4 pb-4"
            style={{ fontSize: "14px", color: "var(--sub)" }}
          >
            {item.summary}
          </p>

          <div className="space-y-5">
            {item.subItems.map((sub, i) => (
              <div key={i}>
                <p
                  className="font-semibold mb-2"
                  style={{ fontSize: "13.5px", color: "var(--text)" }}
                >
                  {sub.title}
                </p>
                <ul className="space-y-1.5" style={{ paddingLeft: "1.2em" }}>
                  {sub.bullets.map((b, j) => (
                    <li
                      key={j}
                      style={{ fontSize: "13.5px", color: "var(--sub)" }}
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
