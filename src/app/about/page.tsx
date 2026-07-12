import Link from "next/link";
import { img } from "@/lib/products";

export const metadata = { title: "About — Kiln" };

export default function AboutPage() {
  return (
    <main className="fade-in" style={{ flex: 1 }}>
      <div style={{ padding: "44px 40px 0" }}>
        <div style={{ fontSize: 12, color: "var(--muted-2)", marginBottom: 8 }}>
          <Link href="/" className="navlink">
            Home
          </Link>{" "}
          / About
        </div>
        <h1
          style={{
            margin: 0,
            fontSize: 44,
            fontWeight: 500,
            letterSpacing: "-0.02em",
            maxWidth: "22ch",
            textWrap: "balance",
          }}
        >
          We believe the best objects are the ones you stop noticing.
        </h1>
      </div>
      <div className="about-grid">
        <div
          style={{
            aspectRatio: "4 / 3",
            background: "#eceae5",
            overflow: "hidden",
            borderRadius: "var(--radius)",
            position: "sticky",
            top: 100,
          }}
        >
          <img
            src={img("about")}
            alt="Workshop"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            fontSize: 16,
            lineHeight: 1.7,
            color: "var(--muted)",
            paddingTop: 8,
          }}
        >
          <p style={{ margin: 0 }}>
            Placeholder brand story. This page demonstrates the long-form content layout — the
            client&rsquo;s actual history, values, and founder voice would live here.
          </p>
          <p style={{ margin: 0 }}>
            Every product is sourced directly from independent makers, with no middlemen. We pay
            fairly, order in small batches, and stand behind everything with a lifetime repair
            promise.
          </p>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              borderTop: "1px solid var(--border)",
              paddingTop: 24,
              marginTop: 8,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 28, fontWeight: 500, color: "var(--ink)" }}>24</div>
              <div style={{ fontSize: 13 }}>independent makers</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <div style={{ fontSize: 28, fontWeight: 500, color: "var(--ink)" }}>2019</div>
              <div style={{ fontSize: 13 }}>founded</div>
            </div>
          </div>
          <Link
            href="/shop"
            className="btn-dark"
            style={{
              width: "fit-content",
              fontSize: 14,
              fontWeight: 500,
              padding: "14px 28px",
              borderRadius: "var(--radius)",
              marginTop: 8,
            }}
          >
            Shop the collection
          </Link>
        </div>
      </div>
    </main>
  );
}
