import Link from "next/link";
import { gbp } from "@/lib/format";
import { img, type Product } from "@/lib/products";

export function ProductCard({ product, showCat = false }: { product: Product; showCat?: boolean }) {
  return (
    <Link
      href={`/product/${product.id}`}
      className="hoverable"
      style={{ display: "flex", flexDirection: "column", gap: 10 }}
    >
      <div
        style={{
          aspectRatio: "4 / 5",
          background: "#eceae5",
          overflow: "hidden",
          position: "relative",
          borderRadius: "var(--radius)",
        }}
      >
        {/* Plain <img>: catalog is fully static + prerendered, so next/image
            optimisation is moot and would need unoptimized anyway on export. */}
        <img
          src={img(product.id)}
          alt={product.name}
          loading="lazy"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
        {product.isNew && (
          <span
            style={{
              position: "absolute",
              top: 10,
              left: 10,
              background: "var(--paper)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.08em",
              padding: "4px 8px",
            }}
          >
            NEW
          </span>
        )}
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <div style={{ fontSize: 14, fontWeight: 500 }}>{product.name}</div>
        <div style={{ fontSize: 13, color: "var(--muted)" }}>{gbp(product.price)}</div>
      </div>
      {showCat && (
        <div style={{ fontSize: 12, color: "var(--muted-2)", marginTop: -6 }}>{product.cat}</div>
      )}
    </Link>
  );
}
