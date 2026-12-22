# Depth of Field Studio

Interactive depth-of-field (DoF) visualiser and self-guided study tool for photography and cinematography students — built for classroom demonstrations, studio reference, and offline mobile use.

**Author:** György László, MA, FHEA  
Senior Lecturer, Cinematography — [BA (Hons) Film Production](https://aub.ac.uk/course/ba-hons-film-production), BFS, [AUB](https://aub.ac.uk/)  
[The Ghost of AUB](https://www.instagram.com/theghostofaub) · [LinkTree](https://linktr.ee/gyorgylaszlo)

**Live web app (once GitHub Pages is enabled):** `https://roztokino.github.io/dof-studio/`

---

## Features

- **Exact thin-lens optics engine:** focal length (`10–200 mm` with quick presets), focus & element distances, aperture (`f/` or cinema `T`), 10 sensor/film gates (default **Full Frame / VistaVision**), custom Circle of Confusion (`CoC`), Airy disc & diffraction warning, hyperfocal distance `H`, front/rear DoF split, and `16:9` default frame guide.
- **Three progressive interface modes:**
  - **Base:** Calm view with just the 4 core variables (`Focal Length`, `Focus Distance`, `Aperture`, `Sensor Size`).
  - **Advanced:** Unlocks `Example Presets`, `Hero Height (0.5–2.5 m)`, continuous slanted **Depth Targets** (`Slanted Metric Ruler`, `Receding Picket Fence`, `Check / Brick Wall`, `Ruler + Fence`), **Parallax Peek (`← / ● / →`)**, `De-Overlap` & `Reset View`, `Anamorphic` (`2.0×–1.3×`), **Iris** shapes (`Circular` default, `3-blade`, `5-blade`, `7-blade`, `9-blade`), `Focus Peaking`, `Compare (Set A)`, test charts (**Siemens Star**, **Line-Pair Chart**), and selectable **∞ Backdrops** (sky/clouds, line pairs, Siemens star, night starfield).
  - **Study:** Self-guided **Worksheet** builder (filter by difficulty, topic, and question count) and single-question **Self-Test Challenge**, with `Load Setup`, `Show Hint`, live checking, worked answers linking to **Math & FAQ / CML debates**, and crisp white-paper **Print / Save PDF** export.
- **Accessible themes:** **Dyslexia-friendly** (default, BDA-aligned warm cream & navy), **Light**, and **VGA High-Contrast** (WCAG 2.2 AAA with screen-tuned monospace typography).
- **Plain-English glossary & Math FAQ:** Hover/tap underlined terms for live formulas, plus summaries and direct links to verified [Cinematography Mailing List (CML)](https://www.cinematography.net/) discussions (*Anamorphic Lenses, Oval Bokeh & “Mumps”*).
- **100% offline PWA:** Zero external runtime requests (Tailwind CSS v3 is bundled locally in `./vendor/`).

---

## Installing as an App on Phones & Tablets (Offline PWA)

No app store account or fees are needed. After opening the live GitHub Pages site once online:

- **iPhone / iPad (Safari):** Tap the **Share** icon → **Add to Home Screen** → **Add**.
- **Android (Chrome):** Tap the **⋮ menu** → **Add to Home screen** / **Install app**.

The app launches full-screen and continues working offline on soundstages or locations with no signal. Whenever `index.html` is updated and `CACHE_VERSION` is bumped in `sw.js`, installed devices refresh automatically the next time they are online.

---

## Adding More Study Worksheet Questions

All study questions live in the `STUDY_QUESTIONS` array near the bottom of `index.html`. Each entry uses a documented schema supporting four types:

- `mcq` — multiple-choice with instant feedback
- `numeric` — numerical tolerance check (with optional `Use live reading` button)
- `live` — evaluates the student's actual live camera/lens/DoF setup
- `reflection` — open-ended written response included in the printable PDF

Topics, difficulty counts, and the question-bank badge update automatically when you append new entries.

---

## Enabling GitHub Pages (Free Public URL)

1. Open **Settings → Pages** in this repository.
2. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
3. Choose branch **`main`** and folder **`/ (root)`**, then click **Save**.
4. Wait ~1 minute — the site will go live at `https://roztokino.github.io/dof-studio/`.

---

## Dual Licensing

**© 2027 György László** — This repository is dual-licensed:

- **Educational content, explanations, glossary, diagrams & study worksheets:** [CC BY-NC-SA 4.0](https://creativecommons.org/licenses/by-nc-sa/4.0/) (see [`LICENSE-CONTENT`](./LICENSE-CONTENT)) — attribution required, **no commercial / paid reuse**, share adaptations under the same licence.
- **Source code (HTML/CSS/JS, PWA manifest & service worker):** [MIT License](https://opensource.org/license/mit) (see [`LICENSE-CODE`](./LICENSE-CODE)).

*Third-party notes:* `./vendor/tailwindcss.min.js` is Tailwind CSS v3 (MIT License, © Tailwind Labs, Inc.). Linked external [CML](https://www.cinematography.net/) threads and referenced institutions remain under their own copyright and licences.
