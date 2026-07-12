import Link from "next/link";

const col: React.CSSProperties = { display: "flex", flexDirection: "column", gap: 10 };
const link: React.CSSProperties = { color: "var(--muted)" };

export function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid var(--border)",
        padding: 40,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        background: "var(--surface)",
        gap: 40,
        flexWrap: "wrap",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
        <div style={{ fontSize: 16, fontWeight: 600, letterSpacing: "0.22em" }}>KILN™</div>
        <div style={{ fontSize: 12, color: "var(--muted-2)", maxWidth: "36ch", lineHeight: 1.5 }}>
          Concept site by Nathan AI Solutions — fictional brand for portfolio demonstration. Not a
          real store.
        </div>
      </div>
      <div style={{ display: "flex", gap: 64, fontSize: 13, flexWrap: "wrap" }}>
        <div style={col}>
          <span style={{ fontWeight: 600 }}>Shop</span>
          <Link href="/shop" className="navlink" style={link}>
            All products
          </Link>
          <Link href="/collections" className="navlink" style={link}>
            Collections
          </Link>
        </div>
        <div style={col}>
          <span style={{ fontWeight: 600 }}>Company</span>
          <Link href="/about" className="navlink" style={link}>
            About
          </Link>
          <Link href="/journal" className="navlink" style={link}>
            Journal
          </Link>
        </div>
        <div style={col}>
          <span style={{ fontWeight: 600 }}>Help</span>
          <span style={link}>Shipping</span>
          <span style={link}>Returns</span>
        </div>
      </div>
    </footer>
  );
}
