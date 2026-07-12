"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { gbp } from "@/lib/format";
import { cartLines, shipping, subtotal, useStore } from "@/store/useStore";

const swatch = "repeating-linear-gradient(45deg,#e7e5df,#e7e5df 8px,#dedcd5 8px,#dedcd5 16px)";
const field: React.CSSProperties = { fontSize: 14, padding: "14px 16px" };

export default function CheckoutPage() {
  const router = useRouter();
  const cart = useStore((s) => s.cart);
  const placeOrder = useStore((s) => s.placeOrder);

  const lines = cartLines(cart);
  const sub = subtotal(cart);
  const ship = shipping(sub);
  const total = sub + ship;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    placeOrder();
    router.push("/order");
  };

  if (lines.length === 0) {
    return (
      <main
        className="fade-in"
        style={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 16,
          padding: "80px 40px",
          textAlign: "center",
        }}
      >
        <h1 style={{ margin: 0, fontSize: 28, fontWeight: 500, letterSpacing: "-0.02em" }}>
          Your cart is empty
        </h1>
        <p style={{ margin: 0, fontSize: 15, color: "var(--muted)" }}>
          Add a few things before checking out.
        </p>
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
          Browse products
        </Link>
      </main>
    );
  }

  return (
    <main className="fade-in" style={{ flex: 1 }}>
      <form className="checkout-grid" onSubmit={submit}>
        <div style={{ display: "flex", flexDirection: "column", gap: 32 }}>
          <h1 style={{ margin: 0, fontSize: 32, fontWeight: 500, letterSpacing: "-0.02em" }}>
            Checkout
          </h1>

          <fieldset
            style={{
              border: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600 }}>1 — Contact</div>
            <input
              className="field"
              required
              type="email"
              placeholder="Email address"
              style={field}
            />
          </fieldset>

          <fieldset
            style={{
              border: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600 }}>2 — Delivery</div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <input className="field" required placeholder="First name" style={field} />
              <input className="field" required placeholder="Last name" style={field} />
            </div>
            <input className="field" required placeholder="Address" style={field} />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <input className="field" required placeholder="City" style={field} />
              <input className="field" required placeholder="Postcode" style={field} />
            </div>
          </fieldset>

          <fieldset
            style={{
              border: "none",
              margin: 0,
              padding: 0,
              display: "flex",
              flexDirection: "column",
              gap: 14,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 600 }}>3 — Payment</div>
            <div style={{ display: "flex", gap: 10 }}>
              <div
                style={{
                  flex: 1,
                  border: "1.5px solid var(--ink)",
                  padding: "14px 16px",
                  fontSize: 14,
                  fontWeight: 500,
                  borderRadius: "var(--radius)",
                  background: "#fff",
                }}
              >
                Card
              </div>
              <div
                style={{
                  flex: 1,
                  border: "1px solid var(--line)",
                  padding: "14px 16px",
                  fontSize: 14,
                  color: "var(--muted-2)",
                  borderRadius: "var(--radius)",
                }}
              >
                PayPal
              </div>
              <div
                style={{
                  flex: 1,
                  border: "1px solid var(--line)",
                  padding: "14px 16px",
                  fontSize: 14,
                  color: "var(--muted-2)",
                  borderRadius: "var(--radius)",
                }}
              >
                Apple Pay
              </div>
            </div>
            <input
              className="field"
              required
              placeholder="Card number"
              style={field}
              inputMode="numeric"
            />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
              <input className="field" required placeholder="MM / YY" style={field} />
              <input
                className="field"
                required
                placeholder="CVC"
                style={field}
                inputMode="numeric"
              />
            </div>
          </fieldset>

          <button
            type="submit"
            className="btn-dark"
            style={{ fontSize: 15, fontWeight: 500, padding: 16, borderRadius: "var(--radius)" }}
          >
            Place order — {gbp(total)}
          </button>
        </div>

        <aside
          style={{
            background: "var(--surface)",
            padding: 28,
            borderRadius: "var(--radius)",
            height: "fit-content",
            display: "flex",
            flexDirection: "column",
            gap: 18,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 600 }}>Order summary</div>
          {lines.map((l) => (
            <div key={l.id + l.variant} style={{ display: "flex", gap: 14, alignItems: "center" }}>
              <div
                style={{
                  width: 56,
                  height: 64,
                  background: swatch,
                  borderRadius: "var(--radius)",
                  flex: "none",
                }}
              />
              <div style={{ flex: 1, display: "flex", flexDirection: "column", gap: 2 }}>
                <div style={{ fontSize: 13, fontWeight: 500 }}>{l.product.name}</div>
                <div style={{ fontSize: 12, color: "var(--muted-2)" }}>
                  {l.variant} · Qty {l.qty}
                </div>
              </div>
              <div style={{ fontSize: 13, fontWeight: 500 }}>{gbp(l.lineTotal)}</div>
            </div>
          ))}
          <div
            style={{
              borderTop: "1px solid #dddcd6",
              paddingTop: 14,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              fontSize: 13,
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--muted)" }}>Subtotal</span>
              <span>{gbp(sub)}</span>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <span style={{ color: "var(--muted)" }}>Shipping</span>
              <span>{ship === 0 ? "Free" : gbp(ship)}</span>
            </div>
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                fontSize: 15,
                fontWeight: 600,
                paddingTop: 6,
              }}
            >
              <span>Total</span>
              <span>{gbp(total)}</span>
            </div>
          </div>
        </aside>
      </form>
    </main>
  );
}
