# Kiln

> Everyday objects, made to be kept.

A concept homeware storefront — part of the
[Nathan AI Solutions](https://github.com/Nayphilim) portfolio.

**Stack:** Next.js 16 (App Router) + TypeScript + Zustand, exported to static HTML.

## About

The most feature-complete prototype in the set: a small-batch homeware store with eight views —
home, shop (category filter + price sort), product detail (variant + quantity), collections,
journal, about, checkout, and order confirmation — plus a slide-in cart drawer, a ⌘K command-palette
search, a free-shipping progress bar (£60), and toasts.

Everything is client-side and static: the 12-product catalog is typed local data, cart and UI state
live in a Zustand store, and there is no backend, database, or real payment. Product pages are
prerendered with `generateStaticParams`; the whole site is exported to plain HTML.

## Develop

```bash
npm install
make dev      # Next dev server (http://localhost:3000)
make lint     # eslint + prettier
make test     # vitest (catalog + cart logic)
make build    # static export → out/
```

## Notes

- Brand and copy are fictional concept work for portfolio purposes.
- Photography is from Unsplash (optimised into `public/img/`); see `CREDITS.md`.
- Images use plain `<img>` rather than `next/image`: the catalog is fully static and prerendered,
  so runtime optimisation is moot (and disabled anyway under `output: export`).

## License

Code is released under the [MIT License](LICENSE).
