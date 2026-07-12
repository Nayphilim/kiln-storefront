"use client";

import { useRouter } from "next/navigation";
import { gbp } from "@/lib/format";
import { FREE_SHIP_THRESHOLD } from "@/lib/products";
import { cartCount, cartLines, subtotal, useStore } from "@/store/useStore";

const swatch = "repeating-linear-gradient(45deg,#eceae5,#eceae5 8px,#e3e1db 8px,#e3e1db 16px)";

export function CartDrawer() {
  const router = useRouter();
  const cart = useStore((s) => s.cart);
  const open = useStore((s) => s.cartOpen);
  const close = useStore((s) => s.closeCart);
  const changeQty = useStore((s) => s.changeQty);
  const removeItem = useStore((s) => s.removeItem);

  if (!open) return null;

  const lines = cartLines(cart);
  const count = cartCount(cart);
  const sub = subtotal(cart);
  const showBar = sub > 0 && sub < FREE_SHIP_THRESHOLD;
  const barPct = Math.min(100, Math.round((sub / FREE_SHIP_THRESHOLD) * 100)) + "%";

  const goCheckout = () => {
    close();
    router.push("/checkout");
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100 }}>
      <div
        onClick={close}
        className="fade-in"
        style={{ position: "absolute", inset: 0, background: "rgba(28,29,27,0.4)" }}
      />
      <div
        style={{
          position: "absolute",
          top: 0,
          right: 0,
          bottom: 0,
          width: 420,
          maxWidth: "100vw",
          background: "var(--paper)",
          display: "flex",
          flexDirection: "column",
          animation: "slideIn 0.25s ease",
          boxShadow: "-12px 0 40px rgba(0,0,0,0.12)",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            padding: "22px 26px",
            borderBottom: "1px solid var(--border)",
          }}
        >
          <div style={{ fontSize: 16, fontWeight: 600 }}>Your cart · {count}</div>
          <button
            onClick={close}
            aria-label="Close cart"
            style={{
              fontSize: 18,
              border: "none",
              background: "none",
              cursor: "pointer",
              color: "var(--ink)",
              padding: "4px 8px",
            }}
          >
            ✕
          </button>
        </div>

        {lines.length === 0 ? (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 14,
              color: "var(--muted-2)",
            }}
          >
            <div style={{ fontSize: 15 }}>Your cart is empty</div>
            <button
              onClick={() => {
                close();
                router.push("/shop");
              }}
              className="btn-outline"
              style={{
                fontSize: 13,
                fontWeight: 500,
                padding: "10px 22px",
                borderRadius: "var(--radius)",
              }}
            >
              Browse products
            </button>
          </div>
        ) : (
          <>
            <div
              style={{
                flex: 1,
                overflowY: "auto",
                padding: "22px 26px",
                display: "flex",
                flexDirection: "column",
                gap: 20,
              }}
            >
              {lines.map((l) => (
                <div key={l.id + l.variant} style={{ display: "flex", gap: 16 }}>
                  <div
                    style={{
                      width: 72,
                      height: 84,
                      background: swatch,
                      borderRadius: "var(--radius)",
                      flex: "none",
                    }}
                  />
                  <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 4 }}>
                    <div style={{ display: "flex", justifyContent: "space-between", gap: 10 }}>
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{l.product.name}</span>
                      <span style={{ fontSize: 14, fontWeight: 500 }}>{gbp(l.lineTotal)}</span>
                    </div>
                    <div style={{ fontSize: 12, color: "var(--muted-2)" }}>
                      {l.variant} · {gbp(l.product.price)} each
                    </div>
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginTop: 8,
                      }}
                    >
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          border: "1px solid var(--line)",
                          borderRadius: "var(--radius)",
                        }}
                      >
                        <button
                          onClick={() => changeQty(l.id, l.variant, -1)}
                          aria-label="Decrease quantity"
                          style={qtyBtn}
                        >
                          −
                        </button>
                        <span
                          style={{
                            fontSize: 13,
                            fontWeight: 500,
                            minWidth: 20,
                            textAlign: "center",
                          }}
                        >
                          {l.qty}
                        </span>
                        <button
                          onClick={() => changeQty(l.id, l.variant, 1)}
                          aria-label="Increase quantity"
                          style={qtyBtn}
                        >
                          +
                        </button>
                      </div>
                      <span
                        onClick={() => removeItem(l.id, l.variant)}
                        style={{
                          fontSize: 12,
                          color: "var(--muted-2)",
                          textDecoration: "underline",
                          cursor: "pointer",
                        }}
                      >
                        Remove
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: "1px solid var(--border)",
                padding: "22px 26px",
                display: "flex",
                flexDirection: "column",
                gap: 14,
              }}
            >
              {showBar && (
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <div style={{ fontSize: 12, color: "var(--muted)" }}>
                    You&rsquo;re {gbp(FREE_SHIP_THRESHOLD - sub)} away from free shipping
                  </div>
                  <div
                    style={{
                      height: 4,
                      background: "var(--border)",
                      borderRadius: 999,
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        height: "100%",
                        width: barPct,
                        background: "var(--accent)",
                        borderRadius: 999,
                        transition: "width 0.4s ease",
                      }}
                    />
                  </div>
                </div>
              )}
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  fontSize: 15,
                  fontWeight: 600,
                }}
              >
                <span>Subtotal</span>
                <span>{gbp(sub)}</span>
              </div>
              <button
                onClick={goCheckout}
                className="btn-dark"
                style={{
                  fontSize: 14,
                  fontWeight: 500,
                  padding: 15,
                  borderRadius: "var(--radius)",
                }}
              >
                Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

const qtyBtn: React.CSSProperties = {
  fontSize: 14,
  width: 30,
  height: 30,
  border: "none",
  background: "none",
  cursor: "pointer",
  color: "var(--ink)",
};
