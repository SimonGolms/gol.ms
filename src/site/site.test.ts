import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { config } from '../config.ts';
import { absoluteUrl, jsonLd, serializeJsonLd } from './site.ts';

describe('absoluteUrl', () => {
  it('resolves paths against the canonical URL', () => {
    assert.equal(absoluteUrl(), `${config.canonical}/`);
    assert.equal(absoluteUrl('/sitemap.xml'), `${config.canonical}/sitemap.xml`);
  });
});

describe('jsonLd', () => {
  it('links the website to its author and uses absolute URLs', () => {
    const [person, website] = jsonLd()['@graph'];

    assert.equal(website.author?.['@id'], person['@id']);
    assert.equal(person.image, `${config.canonical}${config.image}`);
    assert.equal(person.url, `${config.canonical}/`);
  });
});

describe('serializeJsonLd', () => {
  it('escapes "<" so the JSON cannot close the script tag', () => {
    assert.ok(!serializeJsonLd().includes('<'));
    assert.deepEqual(JSON.parse(serializeJsonLd()), JSON.parse(JSON.stringify(jsonLd())));
  });
});
