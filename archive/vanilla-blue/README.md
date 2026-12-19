# Yash Bhimani · Portfolio

A dark, premium portfolio built with plain HTML, CSS and vanilla JavaScript. There is no framework and no build step: open it, edit it and deploy the folder as it is.

```
index.html        All content (sections are marked with <!-- ===== NAME ===== -->)
css/style.css     Design system: tokens at the top, mobile-first, breakpoints 480/768/1024/1440
js/main.js        Loader, nav, hero motion, reveals, counters, timeline progress, contact form
assets/           favicon.svg, og-image.png (1200×630 social preview), resume.pdf
sitemap.xml, robots.txt
```

## Run locally

### Option 1: Python local server (recommended)

Open a terminal in the project folder and run:

```powershell
cd C:\Users\BYTE\Desktop\Protfoliyo
python -m http.server 8000
```

Then open **http://localhost:8000** in your browser. Press **Ctrl+C** in the terminal to stop the server.

### Option 2: VS Code Live Server

1. In the Extensions panel (Ctrl+Shift+X), install **Live Server** by Ritwick Dey.
2. Right-click `index.html` and choose **Open with Live Server**.

The page reloads automatically every time you save a file, which is handy while editing.

### Option 3: Double-click `index.html`

This opens the page straight from disk, and most of it works. Option 1 or 2 is better, because the resume download and some browser features behave like the real website only when the page comes from a server.

### Troubleshooting

- **"Address already in use":** another server is already using port 8000. Either use that one, or start this one on a different port: `python -m http.server 8080`, then open http://localhost:8080.
- **Changes don't show up:** the browser is showing a cached copy. Press **Ctrl+F5** to force a full reload.

## Editing content

Everything you can change is marked with a `CONFIG:` comment in `index.html`.

| What | Where |
|---|---|
| Availability pill | Hero, `<p class="availability">`. Edit the text, or delete the element to hide it. |
| Stats | About, `.stats`. Only use real numbers. `data-count` animates the number. `data-exp-since="2026-06"` turns the start month into "6+ mo", "1+ yr" and so on. The technology count is calculated from the Expertise items. |
| Experience | Copy an `<li class="tl-item">` for each role, newest first. |
| Projects | Each `<article class="case">` is one case study. `style="--c:#3978FF; --c-soft:…"` sets its accent colour. Uncomment the `case-links` block only once a real repository or demo URL exists, and fill in the `TODO-challenges` block with your real challenges and solutions. |
| Expertise | `<li class="tech" data-icon="java/java-original" data-level="pro">`. `data-icon` is a [Devicon](https://devicon.dev) path; leave it out to get a generic icon. `data-level` is `pro`, `working` or `exposure`. Add `data-invert` for dark logos. |
| Colours, type, spacing | Custom properties at the top of `css/style.css`. |

### How skill levels were assigned (please review)
- **Professional:** used in the TrackWizz role according to the resume (Java 17, Spring Boot, REST, JPA, SQL, H2, JUnit, Mockito, token auth, SFTP, SSL/TLS, mTLS, kubectl, multi-tenant work).
- **Exposure:** marked that way on the resume (React, Kubernetes/AKS, and the Azure services from the summary).
- **Working knowledge:** listed on the resume with no qualifier. Promote any of these that you use daily.

## Contact form

Without a backend, the form validates the input and then opens the visitor's email app with the subject and message filled in (the mailto fallback). To send through Formspree instead:

1. Create a form at <https://formspree.io> and copy its endpoint, e.g. `https://formspree.io/f/abcdwxyz`.
2. Paste it into `data-endpoint=""` on `<form class="contact-form">`.

## Deploy

1. Replace every `TODO-your-domain.com` in **index.html, sitemap.xml and robots.txt** with your real domain.
2. Deploy one of these ways:
   - **GitHub Pages:** push to a repository, then go to Settings → Pages → Deploy from branch → `main` / root.
   - **Netlify:** drag the folder onto <https://app.netlify.com/drop>.
   - **Vercel:** run `npx vercel`, choose preset "Other" and leave the build command empty.

## Remaining placeholders

| Placeholder | File | Action |
|---|---|---|
| `TODO-your-domain.com` | index.html (×6), sitemap.xml, robots.txt | Your deployed URL |
| `TODO-challenges` (comments) | index.html, both projects | Real challenges and solutions, or leave them hidden |
| `TODO-project-links` (comments) | index.html, both projects | Repository or demo URLs, once they exist |
| `data-endpoint=""` | index.html contact form | Optional Formspree endpoint |
