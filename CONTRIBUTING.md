# Contributing

Thanks for helping improve Solar System Explorer / Cosmic Atlas.

## Local setup

Node 22+ is required (see `engines` in `package.json` and `.nvmrc`).

```bash
npm ci
npm run dev
```

## Before opening a pull request

```bash
npm run lint
npm test        # legacy comparison tests + Vitest suite
npm run build   # type-checks (tsc -b) and builds for production
```

- Keep changes scoped to one concern per pull request.
- Planet/spacecraft data lives in `src/data/`; cite a source in the pull request when changing a factual value (diameter, distance, period, and so on).
- New textures or images need an entry in `ASSET-CREDITS.md` with their source and licence.
- Match the existing style (`.editorconfig` covers indentation and line endings).

## Reporting issues

Use the issue templates. For rendering problems, include your browser, GPU/WebGL status if known, and a screenshot.
