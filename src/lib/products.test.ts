import { describe, expect, it } from "vitest";
import { gbp } from "./format";
import { filterAndSort, PRODUCTS, relatedTo, searchProducts } from "./products";
import { cartCount, shipping, subtotal, type CartItem } from "@/store/useStore";

describe("gbp", () => {
  it("omits decimals for whole pounds", () => {
    expect(gbp(24)).toBe("£24");
  });
  it("keeps two decimals otherwise", () => {
    expect(gbp(4.95)).toBe("£4.95");
  });
});

describe("filterAndSort", () => {
  it("returns everything for 'All' + 'featured'", () => {
    expect(filterAndSort("All", "featured")).toHaveLength(PRODUCTS.length);
  });
  it("filters by category", () => {
    expect(filterAndSort("Kitchen", "featured").every((p) => p.cat === "Kitchen")).toBe(true);
  });
  it("sorts ascending / descending by price", () => {
    const low = filterAndSort("All", "low");
    const high = filterAndSort("All", "high");
    expect(low[0].price).toBeLessThanOrEqual(low[low.length - 1].price);
    expect(high[0].price).toBeGreaterThanOrEqual(high[high.length - 1].price);
  });
});

describe("relatedTo", () => {
  it("returns four products, never the product itself", () => {
    const related = relatedTo(PRODUCTS[0]);
    expect(related).toHaveLength(4);
    expect(related.some((p) => p.id === PRODUCTS[0].id)).toBe(false);
  });
});

describe("searchProducts", () => {
  it("matches on name and category, case-insensitively", () => {
    expect(searchProducts("mug").map((p) => p.id)).toContain("p1");
    expect(searchProducts("kitchen").every((p) => p.cat === "Kitchen")).toBe(true);
  });
  it("returns a preview list when the query is blank", () => {
    expect(searchProducts("  ")).toHaveLength(5);
  });
});

describe("cart maths", () => {
  const cart: CartItem[] = [
    { id: "p1", variant: "Oat", qty: 2 }, // 24 * 2 = 48
    { id: "p6", variant: "Moss", qty: 1 }, // 64
  ];
  it("counts units and subtotal", () => {
    expect(cartCount(cart)).toBe(3);
    expect(subtotal(cart)).toBe(112);
  });
  it("is free shipping over the £60 threshold, else £4.95", () => {
    expect(shipping(112)).toBe(0);
    expect(shipping(48)).toBe(4.95);
    expect(shipping(0)).toBe(0);
  });
});
