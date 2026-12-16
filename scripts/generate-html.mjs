import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join } from 'path';

const CONTENT_DIR = './content';
const HTML_DIR = './html';

function parseInline(text) {
  // Handle **bold** and [link](target)
  let result = '';
  let i = 0;
  while (i < text.length) {
    if (text.startsWith('**', i)) {
      const end = text.indexOf('**', i + 2);
      if (end !== -1) {
        result += `<strong>${escapeHtml(text.slice(i + 2, end))}</strong>`;
        i = end + 2;
        continue;
      }
    }
    if (text[i] === '[') {
      const m = text.match(/^\[([^\]]*)\]\(([^)]*)\)/);
      if (m) {
        const linkText = m[1];
        const url = m[2];
        if (url.startsWith('http')) {
          result += `<a href="${escapeHtml(url)}">${escapeHtml(linkText)}</a>`;
        } else {
          result += `<a href="${escapeHtml(url)}">${escapeHtml(linkText)}</a>`;
        }
        i += m[0].length;
        continue;
      }
    }
    result += text[i];
    i += 1;
  }
  return result;
}

function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeAttr(text) {
  return escapeHtml(text);
}

function parseTable(lines) {
  // lines: array of table lines starting with |
  // returns array of rows (arrays of cell strings)
  const rows = [];
  for (const line of lines) {
    const cells = line.trim().replace(/^\||\|$/g, '').split('|').map((c) => c.trim());
    rows.push(cells);
  }
  return rows;
}

function renderBlock(lines, indent = 0) {
  // Render a block of lines (list items, paragraphs, tables)
  let html = '';
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (line.trim() === '') {
      i++;
      continue;
    }
    if (line.startsWith('|')) {
      // table block
      const tableLines = [];
      while (i < lines.length && lines[i].startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const rows = parseTable(tableLines);
      if (rows.length >= 2) {
        html += '<table>\n';
        for (let r = 1; r < rows.length; r++) {
          html += '<tr>\n';
          for (const cell of rows[r]) {
            html += `<td>${parseInline(cell)}</td>\n`;
          }
          html += '</tr>\n';
        }
        html += '</table>\n';
      }
      continue;
    }
    if (/^\s*[-*] /.test(line)) {
      // unordered list
      html += '<ul>\n';
      while (i < lines.length && /^\s*[-*] /.test(lines[i])) {
        const item = lines[i].replace(/^\s*[-*] /, '');
        html += `<li>${parseInline(item)}</li>\n`;
        i++;
      }
      html += '</ul>\n';
      continue;
    }
    if (/^\s*\d+\.\s/.test(line)) {
      // ordered list
      html += '<ol>\n';
      while (i < lines.length && /^\s*\d+\.\s/.test(lines[i])) {
        const item = lines[i].replace(/^\s*\d+\.\s/, '');
        html += `<li>${parseInline(item)}</li>\n`;
        i++;
      }
      html += '</ol>\n';
      continue;
    }
    // paragraph
    html += `<p>${parseInline(line)}</p>\n`;
    i++;
  }
  return html;
}

function convertMarkdownToHtml(markdown) {
  // Split into blocks by blank lines
  const blocks = markdown.split(/\n{2,}/);
  let html = '';
  for (const block of blocks) {
    const lines = block.split('\n');
    // Check if first line is a heading
    if (lines[0].startsWith('#')) {
      const level = lines[0].match(/^(#+)/)[1].length;
      const text = lines[0].replace(/^#+/, '').trim();
      const headingText = text.replace(/\s+/g, ' ').trim();
      if (level === 1) html += `<h1>${parseInline(headingText)}</h1>\n`;
      else if (level === 2) html += `<h2>${parseInline(headingText)}</h2>\n`;
      else if (level === 3) html += `<h3>${parseInline(headingText)}</h3>\n`;
      else html += `<h4>${parseInline(headingText)}</h4>\n`;
      continue;
    }
    // Check for table
    if (lines[0].startsWith('|')) {
      const tableLines = lines.filter((l) => l.startsWith('|'));
      if (tableLines.length >= 2) {
        const rows = parseTable(tableLines);
        if (rows.length >= 2 && rows[0].length > 0) {
          // skip separator row (---)
          let start = 1;
          // find separator
          let sepIdx = -1;
          for (let r = 0; r < rows.length; r++) {
            if (rows[r].every((c) => /^:?-{2,}:?$/.test(c))) {
              sepIdx = r;
              break;
            }
          }
          if (sepIdx !== -1) start = sepIdx + 1;
          html += '<table>\n';
          for (let r = start; r < rows.length; r++) {
            html += '<tr>\n';
            for (const cell of rows[r]) {
              html += `<td>${parseInline(cell)}</td>\n`;
            }
            html += '</tr>\n';
          }
          html += '</table>\n';
          continue;
        }
      }
    }
    // Collect block lines
    const blockLines = [];
    for (const line of lines) {
      if (line.trim() === '') continue;
      blockLines.push(line);
    }
    if (blockLines.length > 0) {
      html += renderBlock(blockLines);
    }
  }
  return html;
}

function relativePathTo(filePath, fromDir) {
  // Compute relative path from fromDir to filePath
  const pathParts = filePath.split('/');
  const fromParts = fromDir.split('/');
  const result = [];
  let i = 0;
  let j = 0;
  while (i < pathParts.length && j < fromParts.length) {
    if (pathParts[i] === fromParts[j]) {
      i++;
      j++;
    } else {
      break;
    }
  }
  const up = fromParts.slice(0, fromParts.length - j).map(() => '..');
  const rest = pathParts.slice(j);
  return [...up, ...rest].join('/');
}

function generateHtml(sourceFile) {
  const markdown = readFileSync(sourceFile, 'utf-8');
  const htmlBody = convertMarkdownToHtml(markdown);
  // Rewrite relative .md links to .html
  let processed = htmlBody.replace(/\]\(([^)]*?)\.md\)/g, (match, pathPart) => {
    return `](${pathPart}.html)`;
  });
  // Also handle relative paths without extension like ./file.md — already covered
  const fileName = sourceFile.split('/').pop();
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapeHtml(fileName.replace(/\.md$/, '').replace(/-/g, ' '))}</title>
<link rel="stylesheet" href="assets/style.css">
</head>
<body>
<header class="site-header">
<h1>${escapeHtml(fileName.replace(/\.md$/, '').replace(/-/g, ' '))}</h1>
</header>
<nav class="site-nav">
<ul>
<li><a href="index.html">Home</a></li>
<li><a href="internet-assistance.html">Internet Assistance</a></li>
<li><a href="device-donation.html">Device Donation</a></li>
<li><a href="digital-literacy.html">Digital Literacy</a></li>
<li><a href="scam-awareness.html">Scam Awareness</a></li>
<li><a href="application-checklist.html">Application Checklist</a></li>
</ul>
</nav>
<main>
${processed}
</main>
<footer class="site-footer">
<p>Free Device &amp; Internet Access Directory — a guide for Indiana residents priced out of connectivity. Maintained by Asdale Dynamics, LLC.</p>
</footer>
</body>
</html>`;
}

function main() {
  mkdirSync(HTML_DIR, { recursive: true });
  mkdirSync(join(HTML_DIR, 'assets'), { recursive: true });
  // Copy style
  // We'll write style separately
  const files = [];
  // list content dir
  const { readdirSync } = await import('fs');
  const entries = readdirSync(CONTENT_DIR);
  for (const entry of entries) {
    if (entry.endsWith('.md')) {
      files.push(join(CONTENT_DIR, entry));
    }
  }
  for (const file of files) {
    const html = generateHtml(file);
    const name = file.split('/').pop().replace(/\.md$/, '.html');
    writeFileSync(join(HTML_DIR, name), html);
  }
  console.log('Generated HTML files:', files.map((f) => f.split('/').pop()).join(', '));
}

main();