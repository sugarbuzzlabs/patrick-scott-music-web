import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import test from 'node:test';

// Exercise the exact optimizer loaded by Astro, including its scoped css-what override.
const require = createRequire(import.meta.url);
const requireFromAstro = createRequire(require.resolve('astro/package.json'));
const { optimize } = requireFromAstro('svgo');

for (const selector of ['.mark', 'g > circle[data-kind="note"]', 'g circle:first-child']) {
  test(`SVG styles still inline for ${selector}`, () => {
    const source = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
      <style>${selector} { fill: #ff0000; }</style>
      <g><circle class="mark" data-kind="note" cx="10" cy="10" r="5"/></g>
    </svg>`;
    const result = optimize(source, {
      plugins: [{ name: 'inlineStyles', params: { onlyMatchedOnce: false } }],
    });
    assert.match(result.data, /<circle[^>]*style="fill:#ff0000"/);
    assert.doesNotMatch(result.data, /<style/);
  });
}
