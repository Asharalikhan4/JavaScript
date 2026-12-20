# JavaScript Lab

Most JS prep repos are just a graveyard of copy-pasted markdown files. This one compiles raw interview notes, company-tagged SDE1/SDE2 machine-coding rounds, and Striver's A2Z DSA sheet in JavaScript into a statically generated Next.js app with an embedded Monaco runner.

Live: [javascript-and-typescript.vercel.app](https://javascript-and-typescript.vercel.app/)

---

## What's Inside

- **`/theory`** — Core JS internals, **33** Masterbook deep-dives (`JavaScript Interview Masterbook`), and **10** `QuickRevision` sheets for last-minute interview prep.
- **`/practice`** — **67** real interview problems & implementations including company sets (**ThoughtSpot SDE2**, **Zeta SDE1**, **Birdeye SSE**, **Abhibus SDE2**), SDE1/SDE2 problem sets, and the *JavaScript Interview Guide Book*.
- **`/dsa`** — **67** DSA solutions in JavaScript covering **Striver's A2Z Sheet**, core data structures, and algorithms.
- **`/apps/web`** — Next.js 16 + TypeScript + Tailwind + Monaco Editor web app (`185` statically generated routes: `/masterbook`, `/problems`, `/dsa`, `/quick-revision`, and `/playground`).
- **`/scripts/sync-content.mjs`** — Parses the raw `.md` / `.js` files from `theory/`, `practice/`, and `dsa/` into structured JSON under `content/` so the web app stays zero-DB and instant.

---

## Local Setup

Requires **Node.js >= 18**.

```bash
git clone https://github.com/Asharalikhan4/JavaScript.git
cd JavaScript
npm install
npm run dev
```

Other workspace scripts:

```bash
npm run sync:content   # Rebuild content/*.json after adding/editing notes or problems
npm run build          # Production build (apps/web)
npm run lint           # Run ESLint across apps/web
```

---

## Stack

- **Framework:** Next.js 16 (App Router, SSG) + React 18 + TypeScript
- **Styling:** Tailwind CSS
- **Editor & Rendering:** `@monaco-editor/react`, `marked`, `highlight.js`, `gray-matter`

---

## Contributing

Add or fix a problem, clean up an explanation, or wire up a new feature in `apps/web`:

```bash
git checkout -b fix/your-topic
# if you touched theory/, practice/, or dsa/, run:
npm run sync:content
git add .
git commit -m "feat: add <topic or problem>"
git push origin fix/your-topic
```

Open a PR and you're in.
