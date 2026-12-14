const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');
const { join } = require('node:path');
const test = require('node:test');

const html = readFileSync(join(__dirname, '..', 'index.html'), 'utf8');
const css = readFileSync(join(__dirname, '..', 'styles.css'), 'utf8');

test('portfolio includes Naveen’s verified profile and experience', () => {
  assert.match(html, /Naveen Sadhana/);
  assert.match(html, /Senior Software Engineer/);
  assert.match(html, /Hewlett Packard Enterprise/);
  assert.match(html, /Rakuten/);
});

test('portfolio provides work, skills, experience, education, and contact sections', () => {
  for (const section of ['work', 'skills', 'experience', 'education', 'contact']) {
    assert.match(html, new RegExp(`id="${section}"`));
  }
});

test('portfolio positions Naveen as a web application developer', () => {
  assert.match(html, /Web Application Developer/);
  assert.match(html, /Senior Cloud Engineer/);
  assert.match(html, /https:\/\/www\.linkedin\.com\/in\/naveen-sadhana\/?/);
});

test('portfolio highlights role contributions without project-specific details or a QA badge', () => {
  assert.match(html, /Role highlights/);
  assert.match(html, /API-centric infrastructure/);
  assert.doesNotMatch(html, /Parts as a Service|PASS/);
  assert.doesNotMatch(html, /Automotive data processing platform/);
  assert.doesNotMatch(html, /aria-hidden="true">QA<\/div>/);
});

test('portfolio links to Naveen’s public GitHub repositories', () => {
  assert.match(html, /href="https:\/\/github\.com\/NaveenSadhana\?tab=repositories"/);
  assert.match(html, /Browse my GitHub projects/);
});

test('portfolio supports printing and responsive layouts', () => {
  assert.match(html, /id="print-cv"/);
  assert.match(html, /src="script\.js"/);
  assert.match(css, /@media\s+print/);
  assert.match(css, /@media\s+\(max-width:/);
});

test('animations respect reduced-motion preferences', () => {
  assert.match(css, /@keyframes\s+rise-in/);
  assert.match(css, /@media\s+\(prefers-reduced-motion:\s*reduce\)[\s\S]*?animation:\s*none\s*!important/);
});
