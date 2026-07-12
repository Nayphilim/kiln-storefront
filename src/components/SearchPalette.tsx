"use client";

import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { gbp } from "@/lib/format";
import { searchProducts } from "@/lib/products";
import { useStore } from "@/store/useStore";

const swatch = "repeating-linear-gradient(45deg,#eceae5,#eceae5 6px,#e3e1db 6px,#e3e1db 12px)";

export function SearchPalette() {
  const router = useRouter();
  const open = useStore((s) => s.searchOpen);
  const query = useStore((s) => s.searchQuery);
  const setQuery = useStore((s) => s.setSearchQuery);
  const close = useStore((s) => s.closeSearch);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) inputRef.current?.focus();
  }, [open]);

  if (!open) return null;

  const results = searchProducts(query);
  const empty = query.trim() !== "" && results.length === 0;

  const openProduct = (id: string) => {
    close();
    router.push(`/product/${id}`);
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 150 }}>
      <div
        onClick={close}
        className="fade-in"
        style={{ position: "absolute", inset: 0, background: "rgba(28,29,27,0.4)" }}
      />
      <div
        className="fade-in"
        style={{
          position: "absolute",
          top: 110,
          left: "50%",
          transform: "translateX(-50%)",
          width: 560,
          maxWidth: "90vw",
          background: "var(--paper)",
          borderRadius: 6,
          boxShadow: "0 24px 64px rgba(0,0,0,0.25)",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            padding: "16px 20px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <span style={{ color: "var(--muted-2)", fontSize: 15 }}>⌕</span>
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products…"
            style={{
              flex: 1,
              fontFamily: "inherit",
              fontSize: 15,
              border: "none",
              background: "none",
              outline: "none",
              color: "var(--ink)",
            }}
          />
          <span
            onClick={close}
            style={{
              fontFamily: "ui-monospace, Menlo, monospace",
              fontSize: 10,
              color: "var(--muted-2)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              padding: "3px 6px",
              cursor: "pointer",
            }}
          >
            ESC
          </span>
        </div>
        <div style={{ maxHeight: 340, overflowY: "auto" }}>
          {empty && (
            <div
              style={{
                padding: "28px 20px",
                textAlign: "center",
                fontSize: 13,
                color: "var(--muted-2)",
              }}
            >
              No products match &ldquo;{query}&rdquo;
            </div>
          )}
          {results.map((r) => (
            <div
              key={r.id}
              onClick={() => openProduct(r.id)}
              className="search-row"
              style={{
                display: "flex",
                alignItems: "center",
                gap: 14,
                padding: "12px 20px",
                cursor: "pointer",
              }}
            >
              <div
                style={{ width: 40, height: 46, background: swatch, borderRadius: 2, flex: "none" }}
              />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 1 }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{r.name}</span>
                <span style={{ fontSize: 12, color: "var(--muted-2)" }}>{r.cat}</span>
              </div>
              <span style={{ fontSize: 13, color: "var(--muted)" }}>{gbp(r.price)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
