"use client";

import { usePathname } from "next/navigation";

export function AnnouncementBar() {
  const pathname = usePathname();
  if (pathname.startsWith("/checkout") || pathname.startsWith("/order")) return null;

  return (
    <div
      style={{
        background: "var(--ink)",
        color: "var(--paper)",
        textAlign: "center",
        fontSize: 12,
        letterSpacing: "0.04em",
        padding: 8,
      }}
    >
      Free shipping on orders over £60 · New collection just landed
    </div>
  );
}
