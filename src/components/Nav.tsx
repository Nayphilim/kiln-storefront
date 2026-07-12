"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cartCount, useStore } from "@/store/useStore";

const LINKS = [
  { href: "/shop", label: "Shop" },
  { href: "/collections", label: "Collections" },
  { href: "/journal", label: "Journal" },
  { href: "/about", label: "About" },
];

export function Nav() {
  const pathname = usePathname();
  const count = useStore((s) => cartCount(s.cart));
  const openCart = useStore((s) => s.openCart);
  const openSearch = useStore((s) => s.openSearch);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <nav
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "18px 40px",
        borderBottom: "1px solid var(--border)",
        background: "var(--paper)",
        position: "sticky",
        top: 0,
        zIndex: 40,
      }}
    >
      <div style={{ display: "flex", gap: 26, fontSize: 13 }}>
        {LINKS.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="navlink"
            style={{ fontWeight: isActive(l.href) ? 600 : 500 }}
          >
            {l.label}
          </Link>
        ))}
      </div>

      <Link
        href="/"
        style={{ fontSize: 20, fontWeight: 600, letterSpacing: "0.22em", cursor: "pointer" }}
      >
        KILN™
      </Link>

      <div
        style={{ display: "flex", gap: 22, fontSize: 13, fontWeight: 500, alignItems: "center" }}
      >
        <button
          onClick={openSearch}
          className="navlink"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            border: "none",
            background: "none",
            fontSize: 13,
            fontWeight: 500,
            color: "inherit",
            padding: 0,
          }}
        >
          Search
          <span
            style={{
              fontFamily: "ui-monospace, Menlo, monospace",
              fontSize: 10,
              color: "var(--muted-2)",
              border: "1px solid var(--border)",
              borderRadius: 4,
              padding: "2px 5px",
            }}
          >
            ⌘K
          </span>
        </button>
        <span style={{ color: "var(--muted-2)", cursor: "default" }}>Account</span>
        <button
          onClick={openCart}
          className="cart-pill"
          style={{
            cursor: "pointer",
            border: "1px solid var(--ink)",
            background: "none",
            color: "var(--ink)",
            padding: "8px 16px",
            borderRadius: "var(--radius)",
            fontSize: 13,
            fontWeight: 500,
          }}
        >
          Cart ({count})
        </button>
      </div>
    </nav>
  );
}
