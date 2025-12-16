import fs from 'node:fs';
import path from 'node:path';

const projectRoot = process.cwd();
const distDir = path.join(projectRoot, 'dist');

function ensureEmptyDir(dir) {
  fs.rmSync(dir, { recursive: true, force: true });
  fs.mkdirSync(dir, { recursive: true });
}

function copyRecursive(src, dest) {
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  if (fs.cpSync) {
    fs.cpSync(src, dest, { recursive: true });
    return;
  }

  const stat = fs.statSync(src);
  if (stat.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
      copyRecursive(path.join(src, entry.name), path.join(dest, entry.name));
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

function copyIfExists(srcRel, destRel) {
  const src = path.join(projectRoot, srcRel);
  if (!fs.existsSync(src)) return;
  const dest = path.join(distDir, destRel);
  copyRecursive(src, dest);
}

function listRootHtmlPages() {
  const entries = fs.readdirSync(projectRoot, { withFileTypes: true });
  return entries
    .filter((e) => e.isFile() && e.name.toLowerCase().endsWith('.html'))
    .map((e) => e.name)
    .sort((a, b) => a.localeCompare(b));
}

function build() {
  ensureEmptyDir(distDir);

  // Copy HTML pages
  const pages = listRootHtmlPages();
  for (const page of pages) {
    fs.copyFileSync(path.join(projectRoot, page), path.join(distDir, page));
  }

  // Copy static assets
  copyIfExists('assets', 'assets');
  copyIfExists('img', 'img');
  copyIfExists('js', 'js');
  copyIfExists('webfonts', 'webfonts');

  // Copy favicon if present at root (optional)
  const rootFavicon = path.join(projectRoot, 'favicon.ico');
  if (fs.existsSync(rootFavicon)) fs.copyFileSync(rootFavicon, path.join(distDir, 'favicon.ico'));

  console.log(`Built ${pages.length} page(s) into ${path.relative(projectRoot, distDir)}/`);
}

build();
