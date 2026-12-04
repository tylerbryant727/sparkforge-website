# Sparkforge Technologies — Corporate Website

Corporate website built with Next.js App Router, TypeScript, React and Tailwind CSS 4.

## Pages and features
- Home, About, Services overview and eight service division pages
- Projects gallery with category filtering and keyword search
- Individual project case studies with genuine evidence clearly distinguished from conceptual illustrations
- Technology ecosystem, Contact, Privacy Policy and Terms of Service
- Responsive navigation, metadata, sitemap, robots rules and 404 page
- Interactive visual systems and delivery-process sections

## Local development
```bash
npm install
npm run dev
```

## Validation
```bash
npm run typecheck
npm run lint
npm run build
```

## Enquiry form
The project enquiry form is configured for Netlify Forms with a named form, hidden registration markup and a honeypot field. Form drafts are stored locally in the visitor's browser until submission; the draft is not transmitted to Sparkforge before the visitor submits. Before relying on the form for live leads, verify a real test submission from a deployed preview, confirm where submissions appear in the Netlify dashboard, check account limits and configure an email notification if supported. The form does not currently depend on n8n.

## Brand assets
The approved moodboard is the source of truth for the logo, crystal, palette and typography. Current SVG artwork is a vector recreation, not an exact isolated export from the flattened moodboard. Replace it with the original transparent/vector master when available.

## Before public launch
- Integrate the original isolated logo and approved crystal artwork when supplied.
- Confirm client permissions for public project names, logos and screenshots; redact private details.
- Confirm the permanent domain and update the URL in `src/app/layout.tsx`, `src/app/sitemap.ts` and `src/app/robots.ts`.
- Verify Netlify Forms with a real test submission and configure notifications and retention.
- Review the Privacy Policy and Terms against the final data flow and applicable legal requirements.
- Complete responsive, accessibility, link, security and production-build checks before release.

## Cost and release safeguards
- Development targets free tiers; no new paid subscriptions are intended.
- No private API keys should be committed.
- Current development branch: `work/real-project-evidence`.
- Do not merge to `main` or deploy production until review and explicit approval.
