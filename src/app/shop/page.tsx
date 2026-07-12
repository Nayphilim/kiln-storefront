"use client";

import { Suspense, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ProductCard } from "@/components/ProductCard";
import { filterAndSort, FILTERS, SORTS, type Filter, type SortKey } from "@/lib/products";

function ShopContent() {
  const params = useSearchParams();
  const initialCat = params.get("cat");
  const [cat, setCat] = useState<Filter>(
    FILTERS.includes(initialCat as Filter) ? (initialCat as Filter) : "All",
  );
  const [sort, setSort] = useState<SortKey>("featured");

  const items = filterAndSort(cat, sort);
  const countLabel =
    `${items.length} ${items.length === 1 ? "item" : "items"}` +
    (cat !== "All" ? ` in ${cat}` : "");

  return (
    <main className="fade-in" style={{ flex: 1 }}>
      <div style={{ padding: "44px 40px 0" }}>
        <div style={{ fontSize: 12, color: "var(--muted-2)", marginBottom: 8 }}>
          <Link href="/" className="navlink">
            Home
          </Link>{" "}
          / Shop
        </div>
        <h1 style={{ margin: "0 0 24px", fontSize: 36, fontWeight: 500, letterSpacing: "-0.02em" }}>
          All products
        </h1>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid var(--border)",
            borderBottom: "1px solid var(--border)",
            padding: "14px 0",
            gap: 16,
            flexWrap: "wrap",
          }}
        >
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {FILTERS.map((c) => {
              const on = cat === c;
              return (
                <button
                  key={c}
                  onClick={() => setCat(c)}
                  style={{
                    fontFamily: "inherit",
                    fontSize: 13,
                    fontWeight: 500,
                    padding: "8px 16px",
                    borderRadius: 999,
                    border: `1px solid ${on ? "var(--ink)" : "var(--line)"}`,
                    background: on ? "var(--ink)" : "transparent",
                    color: on ? "var(--paper)" : "var(--ink)",
                    cursor: "pointer",
                  }}
                >
                  {c}
                </button>
              );
            })}
          </div>
          <div style={{ display: "flex", gap: 6, alignItems: "center", fontSize: 13 }}>
            <span style={{ color: "var(--muted-2)" }}>Sort:</span>
            {SORTS.map((s) => {
              const on = sort === s.key;
              return (
                <button
                  key={s.key}
                  onClick={() => setSort(s.key)}
                  style={{
                    fontFamily: "inherit",
                    fontSize: 13,
                    padding: "6px 10px",
                    border: "none",
                    background: "none",
                    cursor: "pointer",
                    fontWeight: on ? 600 : 400,
                    color: on ? "var(--ink)" : "var(--muted-2)",
                    textDecoration: on ? "underline" : "none",
                  }}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>
      <div style={{ padding: "32px 40px 72px" }}>
        <div style={{ fontSize: 13, color: "var(--muted-2)", marginBottom: 20 }}>{countLabel}</div>
        <div className="product-grid">
          {items.map((p) => (
            <ProductCard key={p.id} product={p} showCat />
          ))}
        </div>
      </div>
    </main>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<main style={{ flex: 1 }} />}>
      <ShopContent />
    </Suspense>
  );
}
