import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('Palette comes from the shared design system', () => {
  assert.match(read('src/index.html'), /data-nt-accent=['"]purple['"]/);
  assert.doesNotMatch(read('src/styles.scss'), /--nt-[\w-]+:\s*(#|rgba?\()/);
});

test('portfolio uses compact, responsive profile sections', () => {
  for (const name of ['about','resume','works','google-scholar','contact']) {
    const css = read('src/app/' + name + '/' + name + '.component.scss');
    assert.match(css, /--nt-text-link/);
    assert.match(css, /--nt-bg-surface|--nt-control-bg/);
  }
  const layout = read('src/app/app.component.scss');
  assert.match(layout, /gap: 0/);
  const works = read('src/app/works/works.component.scss');
  assert.match(works, /grid-template-columns: repeat\(auto-fit/);
  assert.match(works, /:focus-visible|--nt-border-strong/);
});

test('mobile menu offers the same Work destination as desktop', () => {
  const header = read('src/app/header/header.component.html');
  assert.match(header, /id="profile-mobile-nav"/);
  assert.match(header, /aria-controls="profile-mobile-nav"/);
  assert.match(header, /href="#portfolio" \(click\)="closeNavigation\(\)"/);
  assert.doesNotMatch(header, /aria-expanded.*>\?<\/button>/);
  assert.match(read('src/app/works/works.component.html'), /View details →/);
  assert.match(read('src/app/footer/footer.component.html'), /Back to top ↑/);
});
