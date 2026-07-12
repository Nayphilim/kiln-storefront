"use client";

import { useStore } from "@/store/useStore";

export function Toast() {
  const toast = useStore((s) => s.toast);
  if (!toast) return null;

  return (
    <div
      className="fade-in"
      role="status"
      style={{
        position: "fixed",
        bottom: 28,
        left: "50%",
        transform: "translateX(-50%)",
        zIndex: 200,
        background: "var(--ink)",
        color: "var(--paper)",
        fontSize: 13,
        fontWeight: 500,
        padding: "13px 22px",
        borderRadius: 999,
        display: "flex",
        gap: 10,
        alignItems: "center",
        boxShadow: "0 8px 24px rgba(0,0,0,0.2)",
      }}
    >
      <span style={{ color: "oklch(0.75 0.1 150)" }}>✓</span>
      <span>{toast}</span>
    </div>
  );
}
