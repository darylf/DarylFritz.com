# DarylFritz.com

My personal website — a modern professional website with the soul of an indie website.

The website serves as both my professional presence and my personal corner of the internet. It prioritizes simplicity, accessibility, performance, maintainability and independence.

## Technology

- Eleventy — static site generation
- Nunjucks — templates and layouts
- Markdown — content
- HTML and CSS — presentation
- JavaScript — minimal enhancements
- Luxon — date formatting
- Playwright — development screenshots
- Self-hosted Merriweather Sans and Roboto fonts
- Google Tag Manager — analytics integration

## Getting started

Install dependencies:

```bash
npm ci
```

Start the development server:

```bash
npm start
```

Create a production build:

```bash
npm run build
```

The generated website is written to `_site/`.

Remove generated files:

```bash
npm run clean
```

## Visual testing

Playwright is used to capture screenshots of every generated HTML page at desktop, tablet and mobile viewport sizes.

Install the Chromium browser:

```bash
npx playwright install chromium
```

Build the website:

```bash
npm run build
```

Serve the production build:

```bash
python3 -m http.server 8080 --directory _site
```

In a separate terminal, generate screenshots:

```bash
npm run screenshots
```

Screenshots are saved to `screenshots/`, organized by viewport size. This directory is excluded from version control.

To capture a deployed version of the website using the locally generated route list:

```bash
BASE_URL=https://darylfritz.com npm run screenshots
```

## Project structure

```text
.
├── scripts/              Development utilities
├── src/
│   ├── _data/            Site configuration and navigation
│   ├── _includes/
│   │   ├── layouts/      Page templates
│   │   └── partials/     Reusable template components
│   ├── assets/
│   │   ├── css/          Stylesheets
│   │   ├── fonts/        Self-hosted fonts and licences
│   │   └── images/       Website imagery
│   └── ...               Website content
├── .eleventy.js          Eleventy configuration
└── package.json          Dependencies and development scripts
```

## Website content

- Home — professional introduction
- About — professional and personal background
- Now — current activities and interests
- Uses — hardware, software and tools
- Links — curated resources from around the web
- Colophon — how and why the website was built
- Changelog — meaningful changes throughout the website's history
- Sitemap — human-readable website directory

## Design principles

- Professional, not impersonal.
- Independent, not unpolished.
- Simple, not boring.
- Content should exist because it is worth sharing.
- Prefer web standards over unnecessary frameworks.
- Accessibility and performance are fundamental requirements.
- Own your content and your place on the web.

## Web standards

The website includes semantic HTML, responsive layouts, reduced-motion support, structured data, social metadata, IndieWeb microformats, a machine-readable sitemap and a humans.txt file.

## Deployment

The website is hosted on Cloudflare Pages and automatically deployed from the `main` branch on GitHub.

| Configuration | Value |
|---|---|
| Hosting provider | Cloudflare Pages |
| Production branch | `main` |
| Build command | `npm run build` |
| Build output directory | `_site` |
| Production URL | https://darylfritz.com |

### Publishing changes

1. Make changes locally.
2. Preview the website using `npm start`.
3. Verify the production build using `npm run build`.
4. Commit the changes.
5. Push to `main`.
6. Confirm the deployment succeeds in the Cloudflare Pages dashboard.

Cloudflare automatically builds and publishes the website. No manual upload or GitHub Actions workflow is required.

### Rollback

Previous production deployments can be restored through the Cloudflare Pages dashboard.

## Influences

- [IndieWeb](https://indieweb.org/)
- The independent web community

---

Built with Eleventy, HTML, CSS and curiosity.
