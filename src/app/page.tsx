import Link from "next/link";
import { ProductCard } from "@/components/ProductCard";
import { catImg, CATEGORIES, img, newArrivals, PRODUCTS } from "@/lib/products";

export default function HomePage() {
  const arrivals = newArrivals();

  return (
    <main style={{ flex: 1 }}>
      {/* Hero */}
      <div
        className="hero-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          minHeight: 480,
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            gap: 22,
            padding: "60px 56px",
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
            SPRING / SUMMER 26
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 52,
              lineHeight: 1.05,
              fontWeight: 500,
              letterSpacing: "-0.02em",
              textWrap: "balance",
            }}
          >
            Everyday objects, made to be kept.
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: 16,
              lineHeight: 1.6,
              color: "var(--muted)",
              maxWidth: "40ch",
            }}
          >
            Small-batch products from independent makers. Built for daily use, designed to last
            decades.
          </p>
          <div style={{ display: "flex", gap: 12, marginTop: 6, flexWrap: "wrap" }}>
            <Link
              href="/shop"
              className="btn-dark"
              style={{
                fontSize: 14,
                fontWeight: 500,
                padding: "14px 28px",
                borderRadius: "var(--radius)",
              }}
            >
              Shop the collection
            </Link>
            <Link
              href="/about"
              className="btn-outline"
              style={{
                fontSize: 14,
                fontWeight: 500,
                padding: "14px 28px",
                borderRadius: "var(--radius)",
              }}
            >
              Our story
            </Link>
          </div>
        </div>
        <div style={{ background: "#eceae5", overflow: "hidden" }}>
          <img
            src={img("hero")}
            alt="Kiln homeware"
            style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
          />
        </div>
      </div>

      {/* New arrivals */}
      <div style={{ padding: "56px 40px 8px" }}>
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            justifyContent: "space-between",
            marginBottom: 28,
          }}
        >
          <h2 style={{ margin: 0, fontSize: 24, fontWeight: 500, letterSpacing: "-0.01em" }}>
            New arrivals
          </h2>
          <Link
            href="/shop"
            style={{
              fontSize: 13,
              fontWeight: 500,
              borderBottom: "1px solid var(--ink)",
              paddingBottom: 2,
            }}
          >
            View all {PRODUCTS.length}
          </Link>
        </div>
        <div className="product-grid">
          {arrivals.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>

      {/* Shop by room */}
      <div style={{ padding: "56px 40px 64px" }}>
        <h2 style={{ margin: "0 0 28px", fontSize: 24, fontWeight: 500, letterSpacing: "-0.01em" }}>
          Shop by room
        </h2>
        <div className="room-grid">
          {CATEGORIES.map((c) => (
            <Link
              key={c}
              href={{ pathname: "/shop", query: { cat: c } }}
              className="hoverable"
              style={{
                aspectRatio: "16 / 10",
                background: "#eceae5",
                position: "relative",
                overflow: "hidden",
                display: "flex",
                alignItems: "flex-end",
                padding: 18,
                borderRadius: "var(--radius)",
              }}
            >
              <img
                src={catImg(c)}
                alt={c}
                loading="lazy"
                style={{
                  position: "absolute",
                  inset: 0,
                  width: "100%",
                  height: "100%",
                  objectFit: "cover",
                }}
              />
              <span
                style={{
                  position: "relative",
                  background: "var(--paper)",
                  fontSize: 13,
                  fontWeight: 600,
                  padding: "8px 14px",
                }}
              >
                {c} →
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Value props */}
      <div
        className="props-grid"
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          borderTop: "1px solid var(--border)",
        }}
      >
        {[
          ["Free UK delivery", "On all orders over £60"],
          ["30-day returns", "No questions asked"],
          ["Made responsibly", "Small-batch, low waste"],
        ].map(([title, sub], i) => (
          <div
            key={title}
            style={{
              padding: "32px 40px",
              borderRight: i < 2 ? "1px solid var(--border)" : "none",
              display: "flex",
              flexDirection: "column",
              gap: 6,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600 }}>{title}</div>
            <div style={{ fontSize: 13, color: "var(--muted)" }}>{sub}</div>
          </div>
        ))}
      </div>
    </main>
  );
}
