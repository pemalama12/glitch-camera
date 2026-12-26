import test from 'node:test';
import assert from 'node:assert/strict';
import { cover, formats } from '../dist/formats.js';

test('capture formats keep the long edge at 960 pixels', () => {
  for (const [name, ratio] of Object.entries({ landscape: 8 / 5, square: 1, portrait: 4 / 5 })) {
    const { width, height } = formats[name];
    assert.equal(Math.max(width, height), 960);
    assert.equal(width / height, ratio);
  }
});

test('cover centers wide and tall sources without stretching', () => {
  assert.deepEqual(cover(960, 600, formats.landscape), { scale: 1, x: 0, y: 0 });
  assert.deepEqual(cover(960, 600, formats.portrait), { scale: 1.6, x: -384, y: 0 });
  assert.deepEqual(cover(480, 800, formats.square), { scale: 2, x: 0, y: -320 });
});
