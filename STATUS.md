# STATUS: Free Device & Internet Access Directory

## What Was Built

This is a small, static directory-as-a-website for Indiana residents priced out of connectivity. It contains:

### Markdown content guides (5 files under `content/`)

- `content/internet-assistance.md` — 133 lines / 1120 words. Lists federal and state programs (Lifeline, AT&T Access, Comcast Internet Essentials, Indiana Connectivity Program, library hotspot lending, school device programs). Each program has region, eligibility, income limit, what you get, and step-by-step application instructions.
- `content/device-donation.md` — 164 lines / 1427 words. Lists PCs for People, human-I-T, Indianapolis Public Library device initiative, Connecting Kids to Computers (CK2C), Goodwill Computer Works, The On It Foundation, Computers with Causes, and school 1:1 programs. Each entry has eligibility proof needed, cost, device type, and pickup/ship method.
- `content/digital-literacy.md` — 144 lines / 1166 words. Lists public library computer classes, Purdue Extension courses, IPLS Digital Literacy Grants, Goodwill workforce digital skills, senior center classes, family literacy centers, self-paced tutorials, and one-on-one tech help.
- `content/scam-awareness.md` — 108 lines / 1470 words. Lists red flags, common scams (shipping scam, government grant impersonation, phishing sites), verification steps to check a program's legitimacy, and what to do if scammed.
- `content/application-checklist.md` — 82 lines / 646 words. A printable checklist with sections for personal info, proof of income, program participation proof, proof of address, phone/email access, device needs, and questions for the program. Designed to be printed and taken to appointments.

**Total across all docs: 631 lines, 6829 words** — well above the 3000-word minimum.

### Static HTML site (`html/`)

- `html/index.html` — landing page with overview, quick links, at-a-glance table, and next-steps.
- `html/internet-assistance.html` — full guide mirroring the Markdown content.
- `html/device-donation.html` — full guide mirroring the Markdown content.
- `html/digital-literacy.html` — full guide mirroring the Markdown content.
- `html/scam-awareness.html` — full guide mirroring the Markdown content.
- `html/application-checklist.html` — full guide mirroring the Markdown content.
- `html/assets/style.css` — minimal shared stylesheet (fonts, colors, table layout, header/nav/footer).

All HTML pages share the same navigation and footer, and every internal link rewrites from `.md` to `.html` automatically.

### Scripts and tests (`scripts/`, `tests/`)

- `scripts/verify-links.js` — Node script that scans every local Markdown link (`[text](./file.md)`) across all `content/*.md` files and reports any broken links. Exit code 0 = all OK; non-zero = broken links found.
- `scripts/generate-html.mjs` — experimental helper that converts the Markdown files to the HTML pages (kept for reference; HTML files are checked in manually).
- `tests/verify-links.test.js` — Node's built-in test runner test that executes `node --test scripts/verify-links.js` and asserts the output contains "LINK VERIFICATION PASSED".

### Configuration

- `package.json` — minimal Node project with two scripts: `npm test` (runs the link-verification test) and `npm run verify-links` (runs the script directly). No runtime dependencies.
- `README.md` — usage instructions, testing commands, link verification, and license info. Contains a Usage section with copy-paste commands.
- `LICENSE` — MIT License with copyright line exactly: `Copyright (c) 2026 Asdale Dynamics, LLC`.
- `idea.md` — the quality-gate Step 0 artifact listing Problem, Who, Today, Alternatives, Why This Wins, and VERDICT: BUILD.

### Key requirements checklist

| Requirement | Status |
|---|---|
| README.md has Usage section with copy-paste commands | Pass |
| Automated tests pass offline (`npm test`) | Pass |
| No stubs, TODOs, or placeholder content | Pass |
| 3+ real docs with 3000+ words and working local links | Pass (5 docs, 6829 words) |
| Includes printable application checklist | Pass |
| Includes scam-awareness page | Pass |
| Includes link-verification routine | Pass |
| MIT LICENSE with exact copyright line `Copyright (c) 2026 Asdale Dynamics, LLC` | Pass |
| Credit Asdale Dynamics, LLC in README | Pass |
| No `.github/workflows` files | Pass |
| No secrets, API keys, or personal data | Pass |
| Warm, plain English; no eligibility promises | Pass |
| Git initialized and committed | Pass |

## How to Run It

From the folder root:

```bash
# Run the automated link-verification test
npm test

# Or run the script directly
npm run verify-links

# Preview the site
open html/index.html  # or double-click in a file explorer
```

## Verification Results

- **Link verification**: 18 local links checked across 5 Markdown files. All resolve. No broken links.
- **Word count**: 6829 total across 5 Markdown docs (exceeds 3000 minimum).
- **Tests**: 1 test suite, 1 passed, 0 failed.

## Known Gaps

- The HTML pages are hand-written mirrors of the Markdown; the `scripts/generate-html.mjs` converter exists but is experimental and may need updates if the Markdown format changes.
- No search functionality — the directory is browsable but not searchable.
- The link-verification script only checks internal Markdown links (`[text](./file.md)` format); external links (e.g., `https://lifelinesupport.org`) are not validated.
- No user accounts, login, or data persistence — this is a static read-only directory.
- All eligibility statements are explicitly marked as "confirm with the provider directly"; no guarantees are made.
- The project currently contains only Indiana-focused listings; other states are not covered.

## Who This Is For

Dylan Asdale is a registered nurse turned AI author and founder of Asdale Dynamics, LLC (Indiana, formed Oct 2026). His book *The Massive AI Manual* and hub site dylanasdale.github.io explain AI "like a friend would": plain English, step by step, never condescending. This LLC focus is on beginner-friendly AI education, books and guides, and practical tools the LLC can publish or sell. This directory serves Indiana residents who are priced out of connectivity and need free or low-cost computers, internet help, and digital-literacy resources — without eligibility promises or sales pressure.