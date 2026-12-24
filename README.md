# HELIX — Advanced Molecular Intelligence Lab

**HELIX** is a standalone, scientifically grounded DNA education and molecular visualization laboratory built for low-overhead execution and modular portability.

- **Created & Engineered by:** Abhishek
- **Concept & Idea by:** Ved

## Architecture & Performance (4 GB RAM Friendly)

- **Stack**: React 19, TypeScript, Vite, Tailwind CSS v4, Lucide icons, and tree-shaken Three.js (`three`).
- **Low-Resource 3D Engine**:
  - `HelixViewport3D` renders on demand—running `requestAnimationFrame` only during active playback or OrbitControls damping, pausing automatically when idle.
  - Floating labels update via direct GPU-composited DOM transforms with zero per-frame React re-renders, shared `MeshLambertMaterial` buckets, capped pixel ratio (`<= 1.25`), and throttled pointer picking skipped while dragging.
  - Full `dispose()` cleanup runs on unmount.
- **Portable Data Layer**:
  - `src/types/helix.ts` — Strongly typed scientific schemas.
  - `src/data/molecules.ts` — 13 canonical DNA structures with 3-layer explanations.
  - `src/data/modules.ts` — Curricula and timelines across Modules 01–09.
  - `src/data/geneticCode.ts` — Complete 64-codon table & mutation analysis engine.
  - `src/data/library.ts` — Verified primary discoveries, authoritative resources, and scope disclosures.
- **Isolated Design System**: Global color and font variables live in `src/styles/tokens.css`, keeping component styles decoupled.

## Commands

```bash
npm install
npm run dev      # Start local dev laboratory (port 4174)
npm run lint     # Run oxlint checks
npm run build    # Type-check (tsc -b) and produce optimized production chunks
npm run preview  # Serve built production dist bundle
```

## Scientific Scope Notice

HELIX provides interactive canonical schematics (B-DNA geometry at ~2.0 nm diameter, ~3.4 nm pitch, ~10.5 bp/turn, asymmetric grooves) and textbook-verified cellular sequences. It does not perform force-field molecular dynamics, solvent electrostatics, or clinical variant pathogenicity predictions.

See [docs/INTEGRATION.md](docs/INTEGRATION.md) for deployment and future website integration strategies.
