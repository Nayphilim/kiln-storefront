import Link from "next/link";
import { catImg, COLLECTIONS, countInCategory } from "@/lib/products";

export const metadata = { title: "Collections — Kiln" };

export default function CollectionsPage() {
  return (
    <main className="fade-in" style={{ flex: 1 }}>
      <div style={{ padding: "44px 40px 64px" }}>
        <div style={{ fontSize: 12, color: "var(--muted-2)", marginBottom: 8 }}>
          <Link href="/" className="navlink">
            Home
          </Link>{" "}
          / Collections
        </div>
        <h1 style={{ margin: "0 0 10px", fontSize: 36, fontWeight: 500, letterSpacing: "-0.02em" }}>
          Collections
        </h1>
        <p
          style={{
            margin: "0 0 32px",
            fontSize: 15,
            lineHeight: 1.6,
            color: "var(--muted)",
            maxWidth: "52ch",
          }}
        >
          Products grouped by room and material. Each collection is curated seasonally.
        </p>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {COLLECTIONS.map((c) => (
            <Link
              key={c.name}
              href={{ pathname: "/shop", query: { cat: c.name } }}
              className="collection-card collection-row"
              style={{
                border: "1px solid var(--border)",
                borderRadius: "var(--radius)",
                overflow: "hidden",
                background: "#fff",
              }}
            >
              <div style={{ background: "#eceae5", overflow: "hidden", minHeight: 200 }}>
                <img
                  src={catImg(c.name)}
                  alt={c.name}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "center",
                  gap: 10,
                  padding: "36px 44px",
                }}
              >
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    letterSpacing: "0.14em",
                    color: "var(--accent)",
                  }}
                >
                  {String(countInCategory(c.name)).padStart(2, "0")} PIECES
                </div>
                <h2 style={{ margin: 0, fontSize: 28, fontWeight: 500, letterSpacing: "-0.01em" }}>
                  {c.name}
                </h2>
                <p
                  style={{
                    margin: 0,
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "var(--muted)",
                    maxWidth: "48ch",
                  }}
                >
                  {c.blurb}
                </p>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 500,
                    borderBottom: "1px solid var(--ink)",
                    paddingBottom: 2,
                    width: "fit-content",
                    marginTop: 6,
                  }}
                >
                  Browse {c.name} →
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
