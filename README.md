# Ganendra Zefanya Patty — Portfolio

A responsive personal portfolio built with React, TypeScript, Vite, Tailwind CSS, Motion, and Lucide icons.

## Run locally

Prerequisites: Node.js 20+

```bash
npm install
npm run dev
```

Vite will print the local development URL (the project defaults to port 3000).

## Build for deployment

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## Portfolio content notes

- TSUGI uses an illustrative, sanitized dashboard visual. No internal factory data or operational identifiers are included.
- The healthcare consulting platform is described as collaborative work. Consultant credentials, sample metrics, sample case studies, and private contact details from the original demo have intentionally been excluded.
- Amdocs visuals were carried over from the previously supplied portfolio PDF. Review them for client confidentiality before publishing publicly.
- BAROE is presented as a competition concept, not a launched transportation service. The project advanced to the semi-final round of INSPACE 2024, organized by Institut Teknologi Kalimantan (ITK).
- Older visual design projects are presented as portfolio work, not as claims of ongoing client engagements.

## Before publishing

1. Confirm your preferred public email and social profile URLs.
2. Confirm the exact contribution/role for the Healthcare Consulting Platform so its project credit can be made more specific.
3. Review the Amdocs and TSUGI materials for any confidentiality restrictions.


## GitHub Pages deployment

This package is configured for the public GitHub Pages project URL:
`https://gegendo.github.io/gens-portfolio/`

The Vite base path and public image URLs are configured for `/gens-portfolio/`. A GitHub Actions workflow is included at `.github/workflows/deploy.yml`. Create a public repository named `gens-portfolio`, push the project to the `main` branch, then set Settings → Pages → Build and deployment → Source to GitHub Actions.
