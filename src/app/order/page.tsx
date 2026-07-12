"use client";

import Link from "next/link";
import { useStore } from "@/store/useStore";

export default function OrderPage() {
  const orderNo = useStore((s) => s.lastOrder);

  return (
    <main
      className="fade-in"
      style={{
        flex: 1,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "80px 40px",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 18,
          textAlign: "center",
          maxWidth: 440,
        }}
      >
        <div
          style={{
            width: 56,
            height: 56,
            borderRadius: "50%",
            background: "var(--accent)",
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontSize: 24,
          }}
        >
          ✓
        </div>
        <h1 style={{ margin: 0, fontSize: 32, fontWeight: 500, letterSpacing: "-0.02em" }}>
          Order confirmed
        </h1>
        <div
          style={{ fontSize: 13, fontWeight: 600, letterSpacing: "0.1em", color: "var(--muted-2)" }}
        >
          ORDER {orderNo ?? "#KL-0000"}
        </div>
        <p style={{ margin: 0, fontSize: 15, lineHeight: 1.6, color: "var(--muted)" }}>
          Thanks for your order. A confirmation email is on its way, and your items will ship within
          48 hours.
        </p>
        <Link
          href="/shop"
          className="btn-dark"
          style={{
            marginTop: 8,
            fontSize: 14,
            fontWeight: 500,
            padding: "14px 28px",
            borderRadius: "var(--radius)",
          }}
        >
          Continue shopping
        </Link>
      </div>
    </main>
  );
}
