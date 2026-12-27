# Nikhil Jose – Portfolio

Personal portfolio of **Nikhil Jose**, a Senior Software Developer with 5+ years of experience in Flutter, Dart and native Android, plus backend development with Java and Spring Boot.

**Live site**

- Cloudflare: https://portfolio.nikhiljose47.workers.dev/
- GitHub Pages: https://nikhiljose47.github.io/my-portfolio/

## About

A single-page, responsive site with these sections:

- Introduction and key numbers
- Professional experience
- Featured work and other projects
- Technical skills
- Education
- Leadership and achievements
- Contact and profile links
- Resume download (PDF)

## Tech stack

- Angular 19 (standalone components) and TypeScript
- Bootstrap 5 and Bootstrap Icons
- SCSS
- Hosted on Cloudflare Workers (static assets) and GitHub Pages

## Run locally

You need a Node.js version supported by Angular 19 (18.19+, 20.11+ or 22) and npm.

```bash
git clone https://github.com/nikhiljose47/my-portfolio.git
cd my-portfolio
npm install
npm start
```

Open http://localhost:4200/. The page reloads when you change a source file.

## Update the content

| What | Where |
| --- | --- |
| Text, experience, skills, projects, links | `src/app/pages/home/home.component.ts` |
| Page layout | `src/app/pages/home/home.component.html` |
| Page styles | `src/app/pages/home/home.component.scss` |
| Global styles and colours | `src/styles.scss` |
| Browser title and search description | `src/index.html` |
| Resume PDF | `public/nikhil_jose_resume.pdf` |
| Browser tab icon | `public/favicon.svg` and `public/favicon.ico` |

To update the resume, replace the PDF and keep the same file name. The page text is not read from the PDF, so update `home.component.ts` as well.

## Build

```bash
npm run build
```

The output goes to `dist/my-portfolio/browser`.

## Deploy

Pushing to `main` does not update the live sites. Commit and push your changes, then run the deploy command for each host.

### Cloudflare

Sign in once with `npx wrangler login`, then:

```bash
npm run deploy:cloudflare
```

This builds the site and uploads it to the `portfolio` worker set in `wrangler.jsonc`. To undo a bad deploy, run `npx wrangler rollback`.

### GitHub Pages

You need push access to this repository.

```bash
npm run deploy:github
```

This builds the site with the `/my-portfolio/` base path and pushes it to the `gh-pages` branch. The update can take a few minutes to appear.

## Contact

- GitHub: https://github.com/nikhiljose47
- LinkedIn: https://www.linkedin.com/in/nikhiljose47/
