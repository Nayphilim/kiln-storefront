import Link from "next/link";
import { JOURNAL_POSTS } from "@/lib/products";

export const metadata = { title: "Journal — Kiln" };

export default function JournalPage() {
  return (
    <main className="fade-in" style={{ flex: 1 }}>
      <div style={{ padding: "44px 40px 64px" }}>
        <div style={{ fontSize: 12, color: "var(--muted-2)", marginBottom: 8 }}>
          <Link href="/" className="navlink">
            Home
          </Link>{" "}
          / Journal
        </div>
        <h1 style={{ margin: "0 0 32px", fontSize: 36, fontWeight: 500, letterSpacing: "-0.02em" }}>
          Journal
        </h1>
        <div className="journal-grid">
          {JOURNAL_POSTS.map((j) => (
            <div
              key={j.title}
              className="hoverable"
              style={{ display: "flex", flexDirection: "column", gap: 12, cursor: "pointer" }}
            >
              <div
                style={{
                  aspectRatio: "3 / 2",
                  background: "#eceae5",
                  overflow: "hidden",
                  borderRadius: "var(--radius)",
                }}
              >
                <img
                  src={j.img}
                  alt={j.title}
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  letterSpacing: "0.1em",
                  color: "var(--accent)",
                }}
              >
                {j.tag}
              </div>
              <h2
                style={{
                  margin: 0,
                  fontSize: 20,
                  fontWeight: 500,
                  lineHeight: 1.3,
                  letterSpacing: "-0.01em",
                  textWrap: "balance",
                }}
              >
                {j.title}
              </h2>
              <div style={{ fontSize: 13, color: "var(--muted-2)" }}>
                {j.date} · {j.read}
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
