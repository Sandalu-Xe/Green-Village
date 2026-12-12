# Liquid Glass UI

MIT components copied verbatim on 12 December 2026 from the official registry:
- https://liquidglass.onemorethink.dev/r/button.json
- https://liquidglass.onemorethink.dev/r/tabs.json
- License: https://github.com/bilalgursen/liquid-glass/blob/main/LICENSE

Only the local `index.ts` re-export is application-authored. Registry component/engine files are unchanged; application styling is in `app/_styles/glass.css`. UI SDK beta dependencies are pinned to the registry's exact versions. TypeScript target ES2018 is required by the upstream regex syntax. Tailwind utilities scan only the vendored components and gallery control, without a second preflight reset.

Upstream files are excluded from application ESLint rules to avoid rewriting vendor code, but remain included in TypeScript and production build validation. The library adds a WebGL renderer; real-device GPU/thermal behaviour still needs measurement. No changes to CSP or email secrets were needed.

GlassActionButton and its supporting modules were subsequently added verbatim from https://liquidglass.onemorethink.dev/r/action-button.json. Existing shared registry files were compared byte-for-byte before reuse. The contact form uses `onAction` with a rejecting promise for errors; no full-page sweep is enabled.
