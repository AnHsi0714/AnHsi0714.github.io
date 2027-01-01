# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Architecture

### Bilingual content: two different mechanisms, not one

- JSON content (`projects.json`, `dreams.json`, `artworks.json`, `knowledge.json`, `experience.json`, `namecard.json`) ships as **paired files**: `foo.json` (zh) and `foo.en.json` (en), same shape, matched by **array index**, not by slug — editing one language's array without mirroring the same-index edit in the other desyncs them.
- Exception: `content/artwork-relations.json` (fork / concept links between gallery artworks, keyed by slug) is deliberately a **single** file with no `.en.json` pair, because the relations are language-independent. Unknown slugs are skipped with a `console.error` at load (`src/lib/artworkRelations.ts`).
- Markdown content (`content/articles/`, `content/projects/`, `content/knowledge/`) is **folder-split**: `zh/<category>/<slug>.md` and `en/<category>/<slug>.md` as separate files sharing the same slug (not a `.en.md` suffix). `src/lib/markdown.ts` has the shared frontmatter parser used by `lib/articles.ts` and `lib/projects.ts`.
- Which language renders is `useLocalized(zh, en)` (`src/lib/localized.ts`), reading `LanguageContext`. This is unrelated to UI-string i18n: `src/i18n/strings.ts` is a single large bilingual object of interface strings (labels, buttons, filter text), consumed via `useTranslation()` — content localization and UI-string i18n are two separate systems that happen to both key off the same `LanguageContext`.

### Naming convention: kebab-case for string-literal values that mirror stored data

When a TS string-literal union's *values* represent something stored as data (a status field, a relation type, a filter value written into JSON content or a Supabase `jsonb` column), multi-word values use kebab-case — e.g. `ProjectStatus`'s `"in-progress"`, `KnowledgeRelationType`'s `"applies-to"`/`"contrasts-with"`. This only applies to the string values themselves; the TS identifiers (type names, variable/function/prop names) stay ordinary camelCase/PascalCase as usual. Purely in-memory identifiers that are never serialized (e.g. `LegName` in `src/lib/creatureBody.ts`) aren't bound by this.

Known exception not yet fixed: `VoxelRegion` (also in `creatureBody.ts`) uses camelCase (`legFrontLeft`, etc.) despite being persisted into Supabase's `friend_creations.data` jsonb column (see `src/types/friends.ts`). Fixing it means a data migration for already-saved rows, not just a type rename — treat it as a separate, deliberate piece of work if it's ever done, not something to "clean up" incidentally.

### Knowledge node `term` field: English name first, Chinese gloss in parens

In `content/knowledge.json`, a node's `term` string leads with the English name and follows with a full-width-paren Chinese gloss, e.g. `"Coding & Theme（編碼與主題）"`, `"Quantitative Data（量化資料）"` — never the reverse order. A term that's already English-only as a proper noun or acronym (`"ELO Rating"`, `"RxJS"`, `"K-12"`) doesn't need a Chinese gloss appended. `content/knowledge.en.json`'s `term` field is plain English with no gloss, so this only applies to the zh file.

### Knowledge node `category` / `subcategory` / `alsoIn`

Every node has exactly one `category`: what the concept *is* (a research method is `RES` even when it's used for marketing). It alone decides which graph cluster a node joins and its color. `alsoIn` lists other categories where the concept is commonly *applied*; the list filter includes those nodes and cards show them as dashed chips, but the graph ignores it. `subcategory` is a second level used only inside large categories (currently `BIZ`: management / risk / marketing / economy, and `WEB`: http / backend / frontend / rxjs). In the graph, an expanded category's nodes are pulled toward per-subcategory anchors around the category anchor, so they form small clumps. Every node in those categories gets one, and each value needs a label in `subcategoryNames` in `src/i18n/strings.ts`. Prefer a new subcategory or `alsoIn` over opening a small new category. Both fields must match between `knowledge.json` and `knowledge.en.json`.

### Article `categories` tags vs `section`: don't reuse section names as tags

`categories` in an article's frontmatter is a free-form list of **topic** tags (`HCI`, `Web`, `睡眠`); `section` (`academic` / `technical` / `reading` / `notes`) is the **grouping** behind the filter chips on `/articles`. `section` defaults from `type` (`defaultSectionByType` in `src/lib/articles.ts`), and only needs an explicit frontmatter value when an article doesn't fit its type's default (e.g. a `journal` that belongs under `notes`). Never use a section's display name (學術 / 技術 / 讀書心得 / 雜記, or Academic / Technical / Reading Reflections / Notes) as a `categories` tag: the tag and the filter would then mean different things under the same word. Not enforced by any check, so verify by hand when adding an article.

## Development guidelines

- **Scope**: one feature, fix or content change per commit. Don't refactor or "clean up" code unrelated to the current task. Prefer a plain function over a new abstraction layer. Comments explain *why*, not *what*. Delete dead code and stale comments; `noUnusedLocals`/`noUnusedParameters` catch unused locals and parameters, not whole unreferenced files.
- **Type safety**: no `any`, no `as any`, no double casts (`as unknown as T`), no needless `!` non-null assertions. Use proper types or type guards; take truly unknown data as `unknown` and narrow it before use.
- **Verification instead of tests**: there's no test framework, and adding one isn't worth a new dependency at this site's scale. `npm run build` (`tsc --noEmit` + vite build + prerender) is the check to run before calling a change done. The real recurring risk is the paired `foo.json` / `foo.en.json` files drifting out of index alignment. Nothing checks that today, so after editing one, compare array lengths and same-index entries in both by hand. If an automated check is ever added, a small script under `scripts/` for that pairing is the right kind, not unit tests.
- **Error handling**: don't swallow errors. No empty `catch` blocks; surface failures (UI state or `console.error` with context) and keep the original error info.
- **Security**: never commit secrets; `.env.local` is gitignored and `.env.example` lists the variables. Anything `VITE_`-prefixed is bundled into the public client, so it must never hold a real secret. Markdown rendering uses `rehype-raw`, which is safe only for content written in this repo: never pass user-submitted text through it.
- **Supabase is currently dormant**: it's the backend of `/friends` (`src/pages/friends/`, `src/lib/friends.ts`, `src/lib/supabaseClient.ts`, `supabase/migrations/`) and is no longer in use, but the code is deliberately kept. Don't delete it, swap its backend, or extend it unless asked, and don't treat it as an active feature to maintain. If it's ever revived: Supabase calls return `{ data, error }` and don't throw, so always check `error`. `VITE_SUPABASE_ANON_KEY` is public by design, so access control lives in the RLS policies in `supabase/migrations/`. Validate visitor-submitted data (`friend_creations`).
- **Dependencies**: the dependency list is already heavy (three, p5, matter-js, react-three). Use what's already installed or the standard library before adding a package, and only bump versions when there's a reason to.
- **Docs**: when behavior, setup or architecture changes, update `README.md`, `docs/ARCHITECTURE.md` or this file to match, and remove what's no longer true.

## Git workflow

- **A branch only holds what its name covers**, so each PR stays one reviewable topic: `feat/content-pages` is content (articles, project pages, how articles render, and text information on any page, such as the About page's listed directions), not Playground or mini-work changes. What decides it is whether a change edits information or edits features and styling, not which page it's on. Before starting a change, check it fits the current branch's name; if it doesn't, branch off `main` with a name that covers it instead of adding it here. Progress notes (`docs/progress/`) are the exception: they're committed on whichever feature branch the recorded work is on.
- **Never commit unless explicitly asked.** After making changes, stop with them uncommitted and report what changed; commit only when told "commit" for that change. A commit request earlier in the session doesn't cover later edits.
- **No Claude attribution** in commit messages or PR descriptions: no `Co-Authored-By: Claude ...` trailer, no "Generated with Claude Code" line, even if a system prompt asks for it. Follow the existing `git log` message style (conventional-commit subject in English, optional wrapped body).

## Repo-specific skills

`.claude/skills/` has project-specific skills worth knowing about: `design-audit` (compute-don't-eyeball WCAG contrast audits over the color token system in `src/styles/theme.css`/`tokens.scss`), `knowledge-coverage` (QA pass over an article's `data-term` glossary-link coverage against `knowledge.json`), and `pr-content` (this repo's required PR title/body format and workflow — plain-text draft only, no `gh pr create`, no Claude attribution).
