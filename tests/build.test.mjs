import { test } from 'node:test';
import assert from 'node:assert/strict';
import { access, readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = new URL('../dist/', import.meta.url);
const distPath = fileURLToPath(dist);
const readPage = (path) => readFile(new URL(path, dist), 'utf8');

const htmlFiles = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) =>
      entry.isDirectory()
        ? htmlFiles(join(dir, entry.name))
        : Promise.resolve(entry.name.endsWith('.html') ? [join(dir, entry.name)] : []),
    ),
  );
  return files.flat();
};

test('home page builds with its main content', async () => {
  const html = await readPage('index.html');

  assert.match(html, /Lula · Home/);
  assert.match(html, /id="main-home"/);
  assert.match(html, /Hi! I’m Lucía/);
  assert.match(html, /aria-label="Main"/);
});

test('Artesanías de Colombia page builds', async () => {
  const html = await readPage('artesanias-de-colombia/index.html');

  assert.match(html, /Artesanías/);
  assert.match(html, /id="lula-adc"/);
});

test('design research page marks its navigation entry as active', async () => {
  const html = await readPage('artesanias-de-colombia-design-research/index.html');

  assert.match(html, /id="lula-adc2"/);
  assert.match(html, /Design[\s\S]{0,20}Research/);
  assert.match(html, /aria-current="page"/);
});

test('every image has an alt attribute', async () => {
  const pages = await htmlFiles(distPath);

  for (const page of pages) {
    const html = await readFile(page, 'utf8');
    const images = html.match(/<img\b[^>]*>/g) ?? [];

    for (const image of images) {
      assert.match(image, /\balt=/, `Image without alt in ${page}: ${image}`);
    }
  }
});

test('built CSS contains tablet and mobile breakpoints', async () => {
  const cssFiles = (await readdir(new URL('_astro/', dist))).filter((file) =>
    file.endsWith('.css'),
  );
  const css = (
    await Promise.all(cssFiles.map((file) => readFile(new URL(`_astro/${file}`, dist), 'utf8')))
  ).join('\n');

  assert.match(css, /(max-width:\s*1024px|width\s*<=\s*1024px)/);
  assert.match(css, /(max-width:\s*640px|width\s*<=\s*640px)/);
});

test('pages enable client-side view transitions and reveals', async () => {
  const html = await readPage('index.html');

  assert.match(html, /name="astro-view-transitions-enabled"/);
  assert.match(html, /data-reveal/);
});

test('motion styles include view transitions, reveals and reduced motion', async () => {
  const cssFiles = (await readdir(new URL('_astro/', dist))).filter((file) =>
    file.endsWith('.css'),
  );
  const css = (
    await Promise.all(cssFiles.map((file) => readFile(new URL(`_astro/${file}`, dist), 'utf8')))
  ).join('\n');

  assert.match(css, /::view-transition-new\(root\)/);
  assert.match(css, /\.is-revealed/);
  assert.match(css, /\.lula-projects\.show-projects\.is-closing/);
  assert.match(css, /prefers-reduced-motion:\s*reduce/);
});

test('motion script re-initializes after client-side navigation', async () => {
  const jsFiles = (await readdir(new URL('_astro/', dist))).filter((file) =>
    file.endsWith('.js'),
  );
  const js = (
    await Promise.all(jsFiles.map((file) => readFile(new URL(`_astro/${file}`, dist), 'utf8')))
  ).join('\n');

  assert.match(js, /astro:page-load/);
});

test('projects menu opens from a button, not a hash link', async () => {
  const html = await readPage('index.html');

  assert.match(html, /<button[^>]*id="open-projects-menu"/);
  assert.doesNotMatch(html, /<a[^>]*id="open-projects-menu"/);
});

test('reveals use opacity and transform only, without clipping text', async () => {
  const cssFiles = (await readdir(new URL('_astro/', dist))).filter((file) =>
    file.endsWith('.css'),
  );
  const css = (
    await Promise.all(cssFiles.map((file) => readFile(new URL(`_astro/${file}`, dist), 'utf8')))
  ).join('\n');

  assert.match(css, /\[data-reveal\]\.is-revealed\{[^}]*transform:none/);
  assert.doesNotMatch(css, /\[data-reveal\][^{]*\{[^}]*clip-path/);
  assert.doesNotMatch(css, /will-change:\s*opacity/);
});

test('every image used by a built page exists in the output', async () => {
  const pages = await htmlFiles(distPath);

  for (const page of pages) {
    const html = await readFile(page, 'utf8');
    const sources = [...html.matchAll(/src="(\/media\/[^"]+)"/g)].map((match) => match[1]);

    for (const source of sources) {
      const file = fileURLToPath(new URL(`.${source}`, dist));
      await assert.doesNotReject(access(file), `Missing asset ${source} in ${page}`);
    }
  }
});
