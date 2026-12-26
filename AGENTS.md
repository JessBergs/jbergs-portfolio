# jbergs-portfolio — agent instructions

Jess's personal portfolio site: React 19 + TypeScript + Vite 6, Tailwind v4,
React Router 7. `Readme.md` covers the stack and the npm scripts; this file
covers what the repo does not say out loud.

> Global rules also apply. Session-wide conventions (worktrees-and-branches,
> async-by-default, context-loading-protocol, contacting-jess, …) live in the
> master `~/.claude/CLAUDE.md` and its notes index, from
> [`JessBergs/dotfiles`](https://github.com/JessBergs/dotfiles).

## This repo is public

`JessBergs/jbergs-portfolio` is a **public** repository. Everything you commit is
world-readable the moment it is pushed, and stays in the history afterwards.
Jess's private working context does not go in it:

- **No raw chat logs, session notes or internal notes** anywhere in the tree,
  including code comments, commit messages and PR text.
- Say nothing about Jess's employer, unannounced plans, or third parties beyond
  what the published site already states.

If a change only makes sense with private context, record the *decision* and
leave the context out.

## Always optimise for people and for agents

Much of this site's readership is agents that someone pointed at
www.jbergs.eu. Every change must work well for both readers: a person looking
at the page, and an agent that fetches one URL, runs no JavaScript and wants
the whole picture (who Jess is, all projects, what is upcoming, all past
events) in one go.

- **One source, several outputs.** `src/data/profile.ts`, `projects.json` and
  `events.json` feed the visible page, the JSON-LD in the `<head>` and
  `/llms.txt` (the whole site as one Markdown file, linked from the `<head>`).
  Never hand-write a second copy of the content for agents: copies drift.
- **New kind of content or new field?** Add it to `src/lib/agent-readable.ts` in
  the same PR, so it reaches the JSON-LD and `/llms.txt` too.
- **Everything is in the prerendered HTML.** Content behind a button, tab,
  filter or fetch must still be in `dist/index.html`. The past events list is
  the pattern: visitors see ten, the HTML has them all.
- **Say it in text.** Give full dates with the year (`<time dateTime>`), name
  roles and places, and never leave a fact only in an image, an icon or a
  colour. If the design leaves something out, keep it as `sr-only` text.
- **Nothing made for agents is visible on the page.** Put it in the metadata or in
  `/llms.txt`. No links, labels or sections for them in the page body, and no
  hidden links either: search engines can treat those as spam.
- **Unlisted pages stay unlisted.** `/llms.txt` and `sitemap.xml` name only pages
  the homepage links to. `/meeting-with-jess-bergs` is unlisted on purpose.

Check both readers before opening a PR; the steps are in the content guide.

## Adding or changing content

Before adding a project tile, a talk or event, an image or a page, read
[`docs/content-guide.md`](docs/content-guide.md). It is the step-by-step guide:
which file each thing goes in, the fields, how to size and name an image, and
what to check before opening a PR.

Every new talk or event gets an image when it is added, even while it is
upcoming and the image is hidden. If none is at hand, ask Jess for one. Don't
leave it out. Details are in the content guide.

This file is the only agent instructions file here. There is no `CLAUDE.md`;
do not add one.

## Session start

This repo keeps no feature-request log: do not create `docs/REQUESTS.md`.

## `main` is production

Every push to `main` deploys to GitHub Pages via `.github/workflows/deploy.yml`.
Work on a branch in a worktree and integrate via PR — a merge here is a release.

## Build

`npm run build` is `tsc && node scripts/build.mjs`, not `vite build`. The extra
script exists so prerendering (`vite-prerender-plugin` + `src/prerender.tsx`)
emits a shared vendor chunk that both the prerender entry and the runtime
bundle import. Its header comment records a past breakage from deleting that
chunk — keep everything Vite emits as-is.

## Conventions

- **Content lives in data, not components.** Projects render from
  `src/data/projects.json` (shape in `src/types/Project.ts`, checked by
  `scripts/validate-projects.ts`). Add a project by editing the JSON.
- **Tailwind v4 is CSS-first.** There is no `tailwind.config.js`; theme tokens
  and the self-hosted Charter font faces live in `src/index.css`.
- **`src/components/ui/` is shadcn/ui** (`components.json`, neutral base, CSS
  variables). Those are generated primitives — extend them through the
  wrappers in `src/components/`, and import via the `@/` aliases.
- Routes are pages under `src/pages/`, wired up in `src/App.tsx`.
