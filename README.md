# Yash Bhimani · Portfolio

A black-and-red engineering portfolio built with **React, TypeScript, Tailwind CSS v4, Framer Motion and Lucide icons**, bundled with Vite.

All content (profile, skills, experience, projects, poems, photographs and education) lives in **`src/data/`**, so updates never touch component code.

---

## 1. Prerequisites

Install **Node.js LTS** (version 20 or newer) from <https://nodejs.org>. It includes `npm`.

Check the installation in a new terminal:

```powershell
node -v
npm -v
```

## 2. Run it locally

```powershell
cd C:\Users\BYTE\Desktop\Protfoliyo
npm install        # first time only: downloads dependencies into node_modules/
npm run dev        # starts the dev server with hot reload
```

Open the URL it prints, usually **http://localhost:5173**. Edits to files in `src/` appear instantly. Press **Ctrl+C** to stop the server.

### Other commands

| Command | What it does |
|---|---|
| `npm run typecheck` | Checks TypeScript for errors, without building |
| `npm run build` | Type-checks, then builds an optimised site into `dist/` |
| `npm run preview` | Serves the built `dist/` folder locally, to test the production build |

### Troubleshooting
- **`npm` is not recognised:** close and reopen the terminal (or VS Code) after installing Node.js.
- **Port already in use:** Vite picks the next free port automatically; use the URL it prints.
- **Changes don't show:** press **Ctrl+F5** to force a full reload.

## 3. Editing content

| File | Contents |
|---|---|
| `src/data/profile.ts` | Name, hero tagline and handwritten line, the **"Now" card** (update it every few months), optional **avatar**, email, resume file, **contact form endpoint** |
| `src/data/socialLinks.ts` | GitHub, LinkedIn, email |
| `src/data/skills.ts` | Skill categories. `level` is `professional`, `working` or `exposure`. `icon` is a [Devicon](https://devicon.dev) path. |
| `src/data/experience.ts` | Jobs, newest first |
| `src/data/projects.ts` | Project cards and the details shown in the modal |
| `src/data/poems.ts` | Your poems |
| `src/data/gallery.ts` | Your nature and animal photographs |
| `src/data/education.ts` | Degree, certifications, spoken languages |
| `src/styles/index.css` | Colour, font and type tokens (`@theme`) |

### Using your own avatar in the hero
The hero shows a geometric fox by default. To use a portrait or 3D render of yourself instead, save it as `public/avatar.png` (transparent background works best) and set `avatar: 'avatar.png'` in `src/data/profile.ts`.

### Adding a poem
Open `src/data/poems.ts`, **delete the placeholder entry**, and add:

```ts
{ title: 'Monsoon', lines: ['First line', 'Second line', '', 'New stanza'], date: 'July 2026', category: 'Nature' },
```

An empty string `''` adds a stanza break.

### Adding photographs
1. Put images in `public/gallery/`, ideally `.webp` or `.jpg` about 1200px on the long side.
2. In `src/data/gallery.ts`, add or replace items:
   ```ts
   { src: 'gallery/heron.webp', alt: 'Grey heron standing in shallow water', caption: 'Grey heron', width: 1200, height: 800 },
   ```

Photos are shown in monochrome and reveal colour on hover. The first photo is shown large.

### Projects
Every project field is shown in the **Read more** pop-up. These sections stay hidden until you fill them in:
- `challenges`: real problems you hit and how you solved them
- `contribution`: your role (empty for the Multi-Tenant Application)
- `links.github` / `links.demo`: buttons appear only once a real URL is set

## 4. Contact form

By default the form validates input and then opens the visitor's email app (the **mailto fallback**). To deliver messages directly instead:

1. Create a form at <https://formspree.io> and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Set `formEndpoint` in `src/data/profile.ts`.

While `formEndpoint` is empty, a reminder appears under the form in `npm run dev` only. It is never shown in the production build.

## 5. Deploy

First replace `TODO-your-domain.com` in **index.html**, **public/robots.txt** and **public/sitemap.xml** with your real domain.

- **Netlify / Vercel:** import the repository. Build command: `npm run build`. Output directory: `dist`.
- **GitHub Pages:** run `npm run build` and publish the `dist/` folder, for example with the `gh-pages` branch or a GitHub Actions Pages workflow. Asset paths are relative (`base: './'`), so it also works under `/<repo>/`.

## 6. Project structure

```
public/            favicon.svg, og-image.png, resume.pdf, robots.txt, sitemap.xml, gallery/ (your photos)
src/
  components/      Navbar, Hero, About, Skills, Experience, Projects, ProjectDetails,
                   EngineeringApproach, BeyondCode, Poetry, NatureGallery, Education, Contact, Footer
    ui/            Reveal (scroll animations), SectionHeading, Logo, BrandIcons
  data/            All content (see above) + types.ts
  hooks/           useActiveSection (nav highlight), useScrolled (nav blur)
  styles/          index.css (Tailwind + design tokens)
  App.tsx, main.tsx
archive/           Previous plain-HTML versions of the site
```

Accessibility and motion: the site has semantic landmarks, a skip link, a keyboard-trappable mobile menu and project modal (Esc closes them), and visible focus states. Visitors with `prefers-reduced-motion` get no movement animations.

## 7. Before publishing

- [ ] Replace `TODO-your-domain.com` (index.html, robots.txt, sitemap.xml)
- [ ] Remove the placeholder poem and add your own
- [ ] Add your photographs to `public/gallery/`
- [ ] Fill in project `challenges`, the Multi-Tenant `contribution` and any real `links`
- [ ] Review the skill levels in `src/data/skills.ts`
- [ ] Optional: set `formEndpoint`
