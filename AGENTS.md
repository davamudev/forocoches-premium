# AGENTS.md — Forocoches Premium

> [!IMPORTANT]
> Caveman mode **always**. Never revert. Never disable. Speak like caveman.

## Project

Userscript for Forocoches.com. TS + Vite 6 + vite-plugin-monkey → single `dist/forocoches-premium.user.js`. No runtime deps, no GM_* APIs (`grant: 'none'`). DOM + localStorage only.

## Commands

```bash
npm run build          # tsc --noEmit + vite → dist/forocoches-premium.user.js
npm run typecheck      # tsc --noEmit (src) + tsc -p test (tests)
npm test               # vitest run (jsdom, test/)
npm run test:watch     # vitest watch
npm run dev            # vite build --watch (no dev server)
```

No linter, formatter. CI (`.github/workflows/ci.yml`, push to develop/master + PRs): `npm ci` → typecheck → test → build.

## Release + changelog

1. On `develop` (default branch): `npm version X.Y.Z --no-git-tag-version`.
2. `CHANGELOG.md`: add `## [X.Y.Z] - YYYY-MM-DD` on top + `[X.Y.Z]: .../compare/vPREV...vX.Y.Z` link at bottom.
3. Commit `chore(release): X.Y.Z`. Merge to `master` → `.github/workflows/release.yml` tags `vX.Y.Z`, publishes GitHub release with `dist/forocoches-premium.user.js` + changelog section. Version already tagged → skip. No changelog section → fail.

GitHub release notes = changelog section, verbatim. Never write by hand. Fix old notes → fix `CHANGELOG.md` first, then same text to release.

Changelog in Spanish, for users. Only these `###` headings, this order, skip empty ones:

| Heading | Use |
|---------|-----|
| `Añadido` | new feature |
| `Cambiado` | existing behavior changed |
| `Obsoleto` | will be removed soon |
| `Eliminado` | removed feature |
| `Corregido` | bug fix |
| `Seguridad` | vulnerability fix |
| `Interno` | tests, CI, build (project-own heading, not Keep a Changelog) |

Never `Fix`, `Bugs`, `Novedades`, `Mejoras`, no emojis in headings.

Commits: English Conventional Commits with scope, `fix(threads): ...`.

## Tests

Vitest + jsdom, `test/*.test.ts`. Env `node`; `test/helpers.ts` makes own JSDOM per `setupDom(html, url)` from `dom/` fixtures, sets globals.
- `loadApp()` → fresh `src/` modules per test (`vi.resetModules`, via `test/app.ts`). Add new exports there.
- Network never real: `fetch`/`XMLHttpRequest` blocked by default, `mockFetch(routes)` per test. Calls logged in `net.calls`.
- After each test: src timers cleared, MutationObservers disconnected, windows closed (else stale observer → `run()` leaks into next test).

## Architecture

| File | Role |
|------|------|
| `src/main.ts` | Entry: init, History API/popstate nav, deferred run (1s), daily auto-sync if list empty |
| `src/runner.ts` | `run()`: page detection, calls per page, Pole search + send |
| `src/observer.ts` | MutationObserver → debounced `run()` |
| `src/dom-adapter.ts` | Theme detection + per-theme DOM ops (`DomAdapter`, cached; `resetAdapter()` on URL change) |
| `src/threads.ts` | Thread extraction from DOM |
| `src/hide-threads.ts` | Hide threads, summary, highlight groups + 0-msg |
| `src/hide-posts.ts` | Hide posts, Ignore buttons, OP highlight + OP cache |
| `src/hide-ads.ts` | Ad blocking: CSS injection + DOM removal |
| `src/pagination.ts` | Virtual pagination (`threadsPerPage`) |
| `src/user-notes.ts` | Per-user notes: posts, profile, popup |
| `src/ignore-fc.ts` | Sync/add/remove on FC ignore list (with toasts) |
| `src/fc-api.ts` | FC HTTP + parse, no UI |
| `src/config.ts` | Config getters/setters + defaults |
| `src/storage.ts` | localStorage (users, words, config, highlight groups), validation, export/import |
| `src/selectors.ts` | Quick reply selector |
| `src/toast.ts` | `toast()` + debug `log()` |
| `src/utils.ts` | `cleanUser`, `normalizeStr`, `getCurrentThreadId` |
| `src/types.ts` | TS interfaces |
| `src/ui/` | Panel: `index` (panel + floating buttons), tabs Usuarios/Palabras/Resaltado/Config, `styles`, `presets` |

3 page types: `forumdisplay.php` (thread list), `showthread.php` (thread view), `member.php` (profile: notes only). `hideAds()` runs on all.

## Themes (4)

First match wins (`detectTheme()`):

1. `section.without-top-corners` → **desktop-v2**
2. `table#threadslist` → **desktop-v1**
3. `div.threads-list` or `div.postbit_wrapper` → **mobile-v2**
4. `table[id^="post"]` → **desktop-v1** (showthread)
5. `.user-notifications-count-wrapper` → **mobile-v2** if `.page-margin`, else **desktop-v2** (profile, ignore list)
6. `.tborder` without `.page-margin` → **desktop-v1**
7. fallback → **mobile-v1**

## Config Options

localStorage `fc_config` JSON. Defaults in `src/config.ts`. Keys:
- `autoMinimize` / `autoMinimizeWords` — close panel after user / word action
- `hideThreadByAuthor` — hide threads by author
- `highlightZeroMessages` / `highlightZeroMessagesColor` — 0-msg highlight
- `showPlaceholder` — placeholder vs full hide
- `disablePostHiding` — skip post hiding
- `autoRedirectOP` / `autoReloadIgnore` — ignore UX
- `showScrollUp` / `showScrollDown` / `showPoleButton` — floating buttons
- `poleMessage` / `poleSearchPages` — Pole button config
- `blockAds` — ad blocking (incl. notices)
- `highlightOP` / `highlightOPColor` / `prioritizeHighlightOverHide` — highlights
- `threadsPerPage` — WIP virtual pagination (number, 40 = off)

New key → `FCConfig` in `storage.ts` + getter/setter in `config.ts` + `tab-config.ts`. String/number key → also `CONFIG_STRING_KEYS` / `CONFIG_NUMBER_KEYS`, else dropped on read.

Other localStorage keys:
- `fc_ignored_users`, `fc_ignored_words`, `fc_hl_user_groups`, `fc_hl_word_groups`, `fc_user_notes` — user data, in export/import with `fc_config`
- `fc_thread_op` (OP cache), `fc_last_auto_sync`, `fc_pole_msg`, `fc_pole_search` — internal state

Stored data validated on read; import = all-or-nothing (`storage.ts`). Debug logs: `localStorage.fc_debug = '1'` → `console.debug`.

## DOM Reference

Sanitized HTML snapshots in `dom/` (4 themes × 4 pages = 16 files). Real IDs → `999xxx` range.

| Theme | Pages |
|-------|-------|
| `dom/mobile/v1/` | forumdisplay, showthread, ignore_list, member |
| `dom/mobile/v2/` | same |
| `dom/desktop/v1/` | same |
| `dom/desktop/v2/` | same |

## Quirks

- `npm run dev` = `vite build --watch`, not dev server
- SPA nav: monkey-patched `pushState`/`replaceState` + `popstate`
- MutationObserver for dynamic content (debounced 150ms). Ignores mutations of own nodes (`OWN_SELECTOR` in `observer.ts`) — add new script-created containers there or run() loops
- `hideThreads` recomputes every run: restores `[data-fcp-hidden]`, then re-hides
- Word filter = whole-word regex on `normalizeStr` text, `*` wildcard
- OP cache `fc_thread_op` = `{tid: {op, ts}}` LRU 200. Thread id from `t=` or `#qr_threadid` (permalinks `?p=`). No cache + not page 1 → fetch page 1
- Sync with FC = merge (never drops local users); `fetchIgnoreList()` returns `null` on error
- Deferred runs: 500ms (URL change), 1s (init)
- Message counts use thousands dot: `1.000` = 1000, not 0. Parse with `readCount()` or strip dots
- mobile-v1: info line may be own `<li>` after title `<li>` (`getExtraContainer`). Else next `<li>` = other thread, don't hide it
- mobile-v1: no hide/highlight by thread author (`userThemeOk` in `hide-threads.ts`)
- Forum dark mode restyles page fields → own inputs/textareas need explicit background + color (`FIELD` in `ui/styles.ts`)
- Pole message + forum text → insert as text, never `innerHTML`
- v2 author: `"N @ username"` or `"@User - Actualizado..."` textContent
- v2 post author: `querySelectorAll` + filter non-empty textContent (1st member.php link empty)
- legacy author: `span[onclick*="member.php?u="]` or `div.asmvinfo`
- v2 ignore list: `div#ignorelist > div` (not `ul > li`)
- Pole: find 0-msg thread, fill textarea, click submit. Search up to 35 pages.
- History API patched before any user nav
- Data lives in `localStorage` only. Only server sync = FC ignore list
