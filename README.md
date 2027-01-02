# GrizzHacks 9: Retro Rewind

```
Starting GrizzHacks 9...
Loading desktop... OK
```

The official website for GrizzHacks 9. It's a fake Windows XP-style desktop: every page of the site is an "app" that opens in its own draggable, resizable window.

> TODO: add the live site URL here once it's deployed.

---

## Getting started

You need **Node.js LTS** (it comes with npm). Get it from [nodejs.org](https://nodejs.org/). If `node -v` or `npm -v` says "not recognized" after installing, close and reopen your terminal (and VS Code).

```bash
git clone <TODO: repo URL>
cd GrizzHacks9-Website
npm ci
npm run dev
```

Then open the URL the terminal prints (usually `http://localhost:5173`).

`npm ci` installs the exact package versions in `package-lock.json`, so everyone's setup matches. Never copy `node_modules` between computers; some packages install files built for one specific OS.

### Scripts

| Command | Usage |
|---|---|
| `npm run dev` | Starts the local dev server with live reload |
| `npm run build` | Type-checks and builds the production site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally. This is what Vercel will serve. |
| `npm run lint` | Runs ESLint |
| `npm run test:rules` | Tests `firestore.rules` on a local emulator. Needs the Firebase CLI (`npm i -g firebase-tools`) and Java 21+ on your PATH. |

---

## How the site works

The site has two kinds of code:

- **The shell** (`src/`): the desktop, windows, taskbar, and start menu. Built with React + TypeScript + Vite.
- **The apps** (`public/apps/`): the actual pages (Register, Schedule, FAQ...). Plain HTML/CSS/JS, so anyone can build one without learning React.

The shell shows each app inside an `<iframe>` in a window. Files both sides use (the XP.css stylesheet, fonts, icons, design tokens) live in `public/shared/` and are loaded with plain `<link>` and `<img>` tags.

```
GrizzHacks9-Website/
├── index.html                 shell entry page
├── src/                       SHELL (React + TypeScript)
│   ├── main.tsx
│   ├── App.tsx
│   ├── Shell.tsx              desktop + window state (open, focus, move, resize...)
│   └── shell/
│       ├── components/        DesktopIcon(s), Window, StartButton, StartMenu, Clock
│       ├── data/apps.ts       the app registry: every app the desktop knows about
│       ├── types/             TypeScript types (AppDef, WindowState, Rectangle)
│       └── shell.css          shell layout only
└── public/                    served as-is at the site root
    ├── apps/                  APPS: one folder per app
    │   └── _template/         copy this to start a new app
    └── shared/                used by the shell AND every app
        ├── vendor/xpcss/      XP.css (window chrome)
        ├── fonts/             self-hosted fonts + licenses
        ├── assets/            icons and images
        └── styles/            tokens.css, fonts.css, base.css, crt.css
```

**Deep links:** link to `/?open=<app id>` to open the desktop with that app showing, e.g. `/?open=register`. App ids are in `src/shell/data/apps.ts`. The verification and password reset emails use `/?open=register`, so don't rename that id.

**Anything in `public/` is served from the site root.** `public/apps/faq/index.html` is at the URL `/apps/faq/index.html`. The word `public` should never appear in an URL.

---

## Adding an app

1. **Copy the template.** Duplicate `public/apps/_template/` and rename the copy to your app's id: lowercase, no spaces (e.g. `public/apps/faq/`).

2. **Build your page** in that folder's `index.html`, `app.css`, and `app.js`. Keep the shared links from the template exactly as they are, in this order, with your own `app.css` last:

   ```html
   <link rel="stylesheet" href="/shared/styles/fonts.css" />
   <link rel="stylesheet" href="/shared/styles/tokens.css" />
   <link rel="stylesheet" href="/shared/styles/base.css" />
   ```

   Apps don't load XP.css, so your own styles are never fighting it. If you want its tabs, dialogs, or buttons, add this above the shared links. The layer makes your CSS win over it:

   ```html
   <style>@import url("/shared/vendor/xpcss/XP.css") layer(xp);</style>
   ```

   For colors, use the roles in `tokens.css` (e.g. `var(--selection)`) instead of hex codes.

3. **Test it on its own.** With `npm run dev` running, open `http://localhost:5173/apps/<your-id>/index.html` in a browser tab. If you see a copy of the whole desktop instead of your page, the path is wrong.

4. **Register it.** Add one object to `APPS` in `src/shell/data/apps.ts`:

   ```ts
   {
       id: "faq",                                   // must match the folder name
       title: "F.A.Q.",                             // icon label, title bar, taskbar
       icon: "/shared/assets/placeholder-icon.png", // absolute path
       url: "/apps/faq/index.html",                 // absolute path, ends in index.html
   },
   ```
   Notify Jay before making this change, or revert it when its time to merge your branch.
   Your app now shows up on the desktop and in the start menu.

5. **Test it in the desktop.** Double-click the icon. Then try it small, maximized, and resized. Your page should still look good in a ~320 × 240 window.

### Rules for apps

- **Always use absolute paths** (starting with `/`) for anything in `public/`, never `../`. Relative paths resolve against the page's URL, so they break depending on where the page is shown.
- **Match filename capitalization exactly.** `XP.css` and `xp.css` both work on Windows but are different files on the Linux servers Vercel uses.
- **No npm packages in apps.** Apps are plain HTML/CSS/JS by design.
- **Don't edit `src/` or `public/shared/` from an app branch.** If your app needs a shell change, ask first; those changes go on `main`.

---

## Styling and "Brand Rules"

The theme is the dawn of personal computing: late 80s, 90s, Y2K. **Nostalgia, not parody.**

**Writing**

- Short and simple, like a computer that can barely send 150 characters without lagging.
- Use old system-message phrasing where it fits: `Loading...`, `Please wait...`, error codes, HTTP statuses.
- Playful, but don't overhype. It's "RAWR!!! X3", not "RAAAWWWWR!!!! X3 XD Xp!!!!!"
- Y2K netspeak, no modern slang.
- **No modern emojis, anywhere.** Use ASCII emoticons and kaomoji instead: `:)` `^_^` `(>_<)`.

**Type**

| Use | Font | Notes |
|---|---|---|
| Titles, hero text, splash screens | Press Start 2P | Max 5 words, min 14pt, never bold or italic |
| Section headers, buttons, nav, tags | Silkscreen | Max ~10 words, min 14pt, never bold or italic |
| Subheadings, code, captions, timestamps | IBM Plex Mono | Max ~25 words, min 10pt |
| Body text | Tahoma (with a fallback) | Min 10pt |

No font below 10pt. No more than 3 type levels on one screen. No decorative or script fonts.

**Colors**

- Main: `#adaee7` `#f7d7f7` `#000000` `#ffffff`
- Secondary: `#f44f65` `#ff4a88` `#00e6ef` `#007f9c` `#fcf0ac` `#2d0d51`

---

## Known Issues

Each of these has affected this project at least once:

| Symptom | Cause | Fix |
|---|---|---|
| A window shows a copy of the whole desktop | The app's URL doesn't exist, so Vite falls back to the shell's `index.html` | Fix the `url` in `apps.ts`; test it directly in a tab |
| Icon is blank on the desktop but shows inside a window | Relative icon path | Use an absolute `/shared/...` path |
| Build fails with a Lightning CSS error about XP.css | XP.css got imported into the bundle | Only load it with a `<link>` tag; never `import` it or put `public` in its path |
| Works locally, broken on Vercel | Filename capitalization mismatch | Match the real filename's case exactly |
| An app reloads and loses its state | Its iframe was removed or moved in the page | The shell must never unmount or reorder window iframes (it uses `z-index` and `display: none` instead) |
| JSX errors everywhere after cloning | Dependencies aren't installed | Run `npm ci`, then restart the TypeScript server in VS Code |

---

## Git workflow

- `main` is the shell and the deploy branch.
- Build each app on its own branch.
- Merge app branches into `main` one at a time, and run `npm run build` and `npm run preview` after each merge, opening every app.
- `src/shell/data/apps.ts` is where merge conflicts usually happen. Keep every app's entry, remove duplicates, and check the commas.

---

## Deployment

The site deploys to **Vercel** from `main`. Vercel detects Vite automatically. After a deploy, open every app on the live site once; that's where capitalization mistakes show up.

---

## Vendors and licenses

| Vendor | Version | Source | License |
|---|---|---|---|
| XP.css | 0.2.6 | [npm: xp.css](https://www.npmjs.com/package/xp.css) | MIT |
| Press Start 2P | via Fontsource | [Fontsource](https://fontsource.org/fonts/press-start-2p) | SIL OFL 1.1 |
| Silkscreen | via Fontsource | [Fontsource](https://fontsource.org/fonts/silkscreen) | SIL OFL 1.1 |
| IBM Plex Mono | via Fontsource | [Fontsource](https://fontsource.org/fonts/ibm-plex-mono) | SIL OFL 1.1 |

License files live next to each vendored file in `public/shared/`. If you add a vendor, icon pack, or font, add a row here.

---

## Team

| Name | Team | Role |About |
|------|------|------|-------|
| Jay M. | Tech Team lead | Lead Developer, Shell & backend developer | i liek mimikyuz |
| Angel S. | Design Team Lead | Lead Asset Designer, `Tracks` page developer | <TODO> |
| Nora C. | Design/Tech | Asset designer, `Tracks` page developer | <TODO> |
| Jude G. | Design/Tech | Asset designer, `Sponsors` page developer | <TODO> |
| Alex C. | Tech | Registration form & backend developer | <TODO> |
| Jackson S. | Tech | `About` page developer | <TODO> |
| Spencer R. | Tech | `About` page developer | <TODO> |
| Rehan M. | Tech | `Schedule` page developer | <TODO> |
| Ruhan K. | Tech | `FAQ` page developer | <TODO> |
| Aditya K. | Tech | `Team` page developer | <TODO> |

<sub><sub><sub>who the hell even reads these lmao<sub><sub><sub>
