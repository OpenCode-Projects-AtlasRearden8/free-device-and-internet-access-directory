import { readFileSync, readdirSync } from 'fs';
import { extname, join } from 'path';

const CONTENT_DIR = './content';
const LINK_RE = /\[([^\]]*)\]\(([^)]+)\)/g;

/**
 * Extract all internal Markdown links (those ending in .md) from a file.
 * Returns an array of { from, to } pairs.
 */
function extractMarkdownLinks(filePath) {
  const text = readFileSync(filePath, 'utf-8');
  const links = [];
  let match;
  while ((match = LINK_RE.exec(text)) !== null) {
    const linkTarget = match[2];
    if (linkTarget.endsWith('.md') || linkTarget.endsWith('/')) {
      links.push({ from: filePath, to: linkTarget });
    }
  }
  return links;
}

/**
 * Resolve a link target relative to the source file's directory.
 * For relative links like [text](./file.md), resolve to ./content/file.md.
 * For links like [text](sub/file.md), resolve to ./content/sub/file.md.
 */
function resolveLink(sourceFile, linkTarget) {
  const sourceDir = join(extractDir(sourceFile));
  const target = join(sourceDir, linkTarget);
  return target;
}

function extractDir(filePath) {
  const parts = filePath.split(join('/'));
  parts.pop();
  return parts.join('/');
}

function fileExists(targetPath) {
  try {
    readFileSync(targetPath, 'utf-8');
    return true;
  } catch (_err) {
    return false;
  }
}

function listMarkdownFiles(dir) {
  const entries = readdirSync(dir, { withFileTypes: true });
  const files = [];
  for (const entry of entries) {
    const fullPath = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...listMarkdownFiles(fullPath));
    } else if (extname(entry.name) === '.md') {
      files.push(fullPath);
    }
  }
  return files;
}

function main() {
  const files = listMarkdownFiles(CONTENT_DIR);
  let broken = 0;
  let totalLinks = 0;
  const results = [];

  for (const file of files) {
    const links = extractMarkdownLinks(file);
    for (const link of links) {
      totalLinks += 1;
      const targetPath = resolveLink(file, link.to);
      const exists = fileExists(targetPath);
      results.push({ from: file, to: link.to, targetPath, ok: exists });
      if (!exists) {
        broken += 1;
        console.error(`BROKEN: ${file} -> ${link.to} (resolved: ${targetPath})`);
      }
    }
  }

  console.log(`Checked ${totalLinks} local links across ${files.length} Markdown files.`);
  if (broken === 0) {
    console.log('LINK VERIFICATION PASSED: all local links resolve.');
    process.exit(0);
  } else {
    console.error(`LINK VERIFICATION FAILED: ${broken} broken link(s).`);
    process.exit(1);
  }
}

main();