import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductBuy } from "@/components/ProductBuy";
import { ProductCard } from "@/components/ProductCard";
import { gbp } from "@/lib/format";
import { img, PRODUCTS, productById, relatedTo } from "@/lib/products";

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ id: p.id }));
}

const ACCORDION = ["Details & care", "Shipping & returns", "About the maker"];
const thumbKeys = (id: string) => [id, "p6", "p9", "p7"];

export default async function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = productById(id);
  if (!product) notFound();
  const related = relatedTo(product);

  return (
    <main className="fade-in" style={{ flex: 1 }}>
      <div style={{ padding: "32px 40px 0", fontSize: 12, color: "var(--muted-2)" }}>
        <Link href="/" className="navlink">
          Home
        </Link>{" "}
        /{" "}
        <Link href="/shop" className="navlink">
          Shop
        </Link>{" "}
        / {product.name}
      </div>

      <div className="product-detail" style={{ padding: "24px 40px 64px" }}>
        {/* Gallery */}
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          <div
            style={{
              aspectRatio: "1",
              background: "#eceae5",
              overflow: "hidden",
              borderRadius: "var(--radius)",
            }}
          >
            <img
              src={img(product.id)}
              alt={product.name}
              style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
            />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 12 }}>
            {thumbKeys(product.id).map((k, i) => (
              <div
                key={k + i}
                style={{
                  aspectRatio: "1",
                  background: "#eceae5",
                  overflow: "hidden",
                  border: `1.5px solid ${i === 0 ? "var(--ink)" : "transparent"}`,
                  borderRadius: "var(--radius)",
                }}
              >
                <img
                  src={img(k)}
                  alt=""
                  loading="lazy"
                  style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, paddingTop: 12 }}>
          {product.isNew && (
            <div
              style={{
                fontSize: 12,
                fontWeight: 600,
                letterSpacing: "0.14em",
                color: "var(--accent)",
              }}
            >
              NEW ARRIVAL
            </div>
          )}
          <h1 style={{ margin: 0, fontSize: 34, fontWeight: 500, letterSpacing: "-0.02em" }}>
            {product.name}
          </h1>
          <div style={{ fontSize: 20 }}>{gbp(product.price)}</div>
          <p style={{ margin: 0, fontSize: 15, lineHeight: 1.65, color: "var(--muted)" }}>
            {product.desc}
          </p>

          <ProductBuy product={product} />

          <div style={{ borderTop: "1px solid var(--border)", marginTop: 8 }}>
            {ACCORDION.map((label) => (
              <details key={label} style={{ borderBottom: "1px solid var(--border)" }}>
                <summary
                  style={{
                    padding: "16px 0",
                    display: "flex",
                    justifyContent: "space-between",
                    fontSize: 14,
                    fontWeight: 500,
                    cursor: "pointer",
                    listStyle: "none",
                  }}
                >
                  <span>{label}</span>
                  <span>+</span>
                </summary>
                <p
                  style={{
                    margin: "0 0 16px",
                    fontSize: 14,
                    lineHeight: 1.6,
                    color: "var(--muted)",
                  }}
                >
                  Placeholder copy for &ldquo;{label}&rdquo;. Product specifics, materials, and care
                  guidance would live here in a production build.
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>

      <div style={{ padding: "0 40px 72px" }}>
        <h2 style={{ margin: "0 0 24px", fontSize: 24, fontWeight: 500, letterSpacing: "-0.01em" }}>
          You may also like
        </h2>
        <div className="product-grid">
          {related.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </div>
    </main>
  );
}
