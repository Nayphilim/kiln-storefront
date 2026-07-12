"use client";

import { useState } from "react";
import { gbp } from "@/lib/format";
import { VARIANTS, type Product } from "@/lib/products";
import { useStore } from "@/store/useStore";

export function ProductBuy({ product }: { product: Product }) {
  const [variantIdx, setVariantIdx] = useState(0);
  const [qty, setQty] = useState(1);
  const addToCart = useStore((s) => s.addToCart);
  const openCart = useStore((s) => s.openCart);

  const variant = VARIANTS[variantIdx];

  const add = () => {
    addToCart(product.id, variant.name, qty);
    openCart();
  };

  return (
    <>
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 13, fontWeight: 600 }}>Colour — {variant.name}</div>
        <div style={{ display: "flex", gap: 10 }}>
          {VARIANTS.map((v, i) => (
            <button
              key={v.name}
              onClick={() => setVariantIdx(i)}
              title={v.name}
              aria-label={v.name}
              aria-pressed={i === variantIdx}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                background: v.hex,
                border: "none",
                cursor: "pointer",
                padding: 0,
                boxShadow:
                  i === variantIdx
                    ? "0 0 0 2px var(--paper), 0 0 0 3.5px var(--ink)"
                    : "0 0 0 1px rgba(0,0,0,0.12)",
              }}
            />
          ))}
        </div>
      </div>

      <div style={{ display: "flex", gap: 12, alignItems: "stretch", marginTop: 4 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            border: "1px solid var(--line)",
            borderRadius: "var(--radius)",
          }}
        >
          <button
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            aria-label="Decrease quantity"
            style={qtyBtn}
          >
            −
          </button>
          <span style={{ fontSize: 14, fontWeight: 500, minWidth: 24, textAlign: "center" }}>
            {qty}
          </span>
          <button
            onClick={() => setQty((q) => Math.min(9, q + 1))}
            aria-label="Increase quantity"
            style={qtyBtn}
          >
            +
          </button>
        </div>
        <button
          onClick={add}
          className="btn-dark"
          style={{
            flex: 1,
            fontSize: 14,
            fontWeight: 500,
            padding: "15px 28px",
            borderRadius: "var(--radius)",
          }}
        >
          Add to cart — {gbp(product.price * qty)}
        </button>
      </div>
    </>
  );
}

const qtyBtn: React.CSSProperties = {
  fontSize: 16,
  width: 40,
  border: "none",
  background: "none",
  cursor: "pointer",
  color: "var(--ink)",
};
