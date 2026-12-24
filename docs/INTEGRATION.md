# HELIX — Future Integration Guide

HELIX is intentionally built as a self-contained, zero-dependency standalone application with no hard-coded links or coupling to external sites. When ready to connect HELIX to another web platform, choose any of the following integration paths without rewriting core components.

---

## Option A — Subdomain Deployment (Recommended)

Deploy the built `dist/` bundle directly to a dedicated subdomain (e.g. `helix.yourdomain.com`):

1. Build with default root base path:
   ```bash
   npm run build
   ```
2. Serve `dist/` behind any static host or reverse proxy.
3. Link cleanly from external navigation bars without sharing runtime state or dependencies.

---

## Option B — Subpath Mounting (`/helix`)

Mount HELIX under a sub-route on an existing domain:

1. Build with `VITE_BASE_PATH`:
   ```bash
   VITE_BASE_PATH=/helix/ npm run build
   ```
2. Copy or proxy `dist/` under `/helix/` on your web server.
3. All asset paths (including `%BASE_URL%favicon.svg`) and split JS chunks (`three` + lazy modules) automatically resolve under `/helix/`.

---

## Option C — Embedded Micro-App / Component Integration

Because state, data, and design tokens are decoupled:

1. **Design Tokens**: Import `src/styles/tokens.css` (all tokens are prefixed `--hlx-*` to prevent CSS collisions with host apps).
2. **Portable Data**: All scientific entities (`MOLECULAR_COMPONENTS`, `HELIX_MODULES`, `GLOSSARY_ENTRIES`, `RNA_CODON_TABLE`) reside cleanly in `src/data/` and can be consumed directly or migrated into JSON/CMS endpoints.
3. **Self-Contained Shell**: `src/App.tsx` requires no external router provider or global store and can be wrapped or mounted inside a dedicated container element.
