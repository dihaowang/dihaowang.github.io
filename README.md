# Dihao Wang — academic website

Local review draft based on [Astro Academia](https://github.com/maiobarbero/astro_academia), upstream commit `3aef6ff2e939d32a5995caf69d7f946451f25ebb` (MIT license retained).

Production URL: https://dihaowang.github.io/ . Repository and `master` branch stay unchanged. `src/settings.ts` configures the user domain and empty base path.

## Edit and preview
Use Node from `.nvmrc`, then `npm ci`, `npm run check`, `npm test`, `npm run build`, and `npm run preview`. Content lives in `src/settings.ts`, `src/data/cv.ts`, `src/components/Welcome.astro`, and `src/pages/research.astro`.

The original template layout, colors, theme switcher, research cards and CV timeline are retained. Empty blog routes and samples are removed. A neutral initials placeholder is used pending portrait selection. Search is hidden in this initial version. Two vulnerable transitive dependencies were patched without changing the framework. No original CV PDF or private contact information is included.

## Review gates
The three-page CV provided by the user has been reviewed. The draft includes 3 journal articles, 4 conference papers, 1 manuscript in preparation, and 1 conference presentation. RA/TA dates, professional memberships, and technical skills come from the CV. Language proficiency, certificate identifiers, private contact details, and the original PDF are excluded. The first 2026 conference paper has conflicting volume/page metadata across the CV/PDF and DOI registry, so its initial citation omits volume and pages. Do not deploy until the user approves the public content and portrait choice.

## Migration and deployment
Base repository commit: `e5a9156b577587bed138233085409b0085dd27b8`. Work branch: `migration/astro-academia`. Old Jekyll and talk-map automation plus template maintenance workflows are removed in this branch. Their history remains recoverable through Git.

`.github/workflows/pages.yml` is the only workflow. Pull requests build and validate but cannot deploy. Pushes to `master` deploy `dist/` through the existing GitHub Actions Pages source. Manual workflow runs on other branches cannot deploy.

Merge only after user approval and rechecking the current remote master. Verify the resulting Actions run and live URL after deployment. Do not force-push or rename/delete repositories. No GitHub profile setting changes without user consent.
