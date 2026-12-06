import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const origin = 'https://alejandro-esteve.com';
const sharedEntities = [];
for (const [lang, path, file] of [['es', '/', 'index.html'], ['en', '/en/', 'en/index.html']]) {
  const html = readFileSync(new URL(`../dist/${file}`, import.meta.url), 'utf8');
  assert.ok(html.includes(`<html lang="${lang}"`), `${lang}: document language`);
  assert.ok(html.includes(`<link rel="canonical" href="${origin}${path}"`), `${lang}: canonical`);
  for (const [code, target] of [['es', '/'], ['en', '/en/'], ['x-default', '/']]) {
    assert.ok(html.includes(`<link rel="alternate" href="${origin}${target}" hreflang="${code}"`),
      `${lang}: ${code} alternate`);
  }
  assert.doesNotMatch(html, /preferred-language|dataset\.langPaths/, `${lang}: no preference redirect`);
  assert.match(html, /class="intro-skills">\s*<div>\s*<h2>/, `${lang}: skills heading`);
  assert.doesNotMatch(html, /<a class="intro-links intro-links-mail"[^>]+aria-label=/,
    `${lang}: contact link name follows visible text`);
  assert.match(html, /class="nav-icon-btn lang-toggle"[^>]+aria-label="(?:EN|ES): /,
    `${lang}: language link name starts with its visible label`);
  const jsonLd = html.match(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/s);
  assert.ok(jsonLd, `${lang}: structured data`);
  const graph = JSON.parse(jsonLd[1])['@graph'];
  const person = graph.find(node => node['@type'] === 'Person');
  const website = graph.find(node => node['@type'] === 'WebSite');
  const profile = graph.find(node => node['@type'] === 'ProfilePage');
  assert.equal(profile?.url, `${origin}${path}`);
  assert.equal(profile.inLanguage, lang);
  assert.equal(profile.mainEntity['@id'], person['@id']);
  assert.equal(profile.isPartOf['@id'], website['@id']);
  sharedEntities.push([person, website]);
}
assert.deepEqual(...sharedEntities);
