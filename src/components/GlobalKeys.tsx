"use client";

import { useEffect } from "react";
import { useStore } from "@/store/useStore";

/** Global ⌘K / Ctrl+K to toggle search, Escape to dismiss overlays. */
export function GlobalKeys() {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        const s = useStore.getState();
        if (s.searchOpen) s.closeSearch();
        else s.openSearch();
      }
      if (e.key === "Escape") {
        const s = useStore.getState();
        s.closeSearch();
        s.closeCart();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return null;
}
