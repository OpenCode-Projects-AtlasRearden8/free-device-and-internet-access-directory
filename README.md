# Free Device & Internet Access Directory

A warm, plain-English directory for people priced out of connectivity in Indiana. It lists free and low-cost computers, internet assistance, device-donation programs, and digital-literacy help. Every entry notes region, eligibility, income limits, devices, and application steps.

## What This Is

This is a small static website plus a folder of Markdown guides. The content is for Indiana residents who need a computer, internet, or digital skills help but do not know where to look. We do not promise eligibility for any program — always confirm with the provider directly.

Contents:

- `content/internet-assistance.md` — Lifeline, AT&T Access, Comcast Internet Essentials, Indiana Connectivity Program, library hotspot lending, school device programs.
- `content/device-donation.md` — PCs for People, human-I-T, Indianapolis Public Library device initiative, CK2C, Goodwill Computer Works, The On It Foundation, Computers with Causes, school 1:1 programs.
- `content/digital-literacy.md` — public library classes, Purdue Extension, IPLS Digital Literacy Grants, Goodwill workforce digital skills, senior center classes, family literacy centers, self-paced tutorials, one-on-one tech help.
- `content/scam-awareness.md` — red flags, common scams, verification steps, what to do if scammed.
- `content/application-checklist.md` — a printable checklist to gather documents before applying.
- `html/` — static HTML versions of every page plus a small stylesheet.
- `scripts/verify-links.js` — a link-verification routine that checks every local link in the Markdown files.
- `scripts/generate-html.mjs` — a helper to regenerate the HTML pages from the Markdown (optional).

## Usage

Clone this folder, then run the checks:

```bash
git clone <this-folder-url> freebies
cd freebies
npm install
npm test
npm run verify-links
```

Or, if you already have the folder, just run these from the folder:

```bash
npm test
npm run verify-links
```

Preview the static site by opening `html/index.html` in a browser, or serve it with any static file server:

```bash
cd html
python3 -m http.server 8000
# then open http://localhost:8000
```

All commands are offline. No secrets or API keys are needed.

## Testing

Automated tests use Node's built-in test runner. From the folder root:

```bash
npm test
```

This runs the link-verification test, which executes `node scripts/verify-links.js` and confirms every local link in the Markdown files resolves to an existing file.

## Link Verification

To check every local link in the Markdown files by hand:

```bash
npm run verify-links
```

or directly:

```bash
node scripts/verify-links.js
```

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 Asdale Dynamics, LLC. See the LICENSE file.

## Contact

Built by Asdale Dynamics, LLC. For questions, open an issue in this repository (if a remote is configured) or contact the author listed in the repository metadata.

---

Plain English, step by step. No medical advice. For beginners who guess at programs.