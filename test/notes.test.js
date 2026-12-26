const test = require('node:test');
const assert = require('node:assert');
const { addNote } = require('../notes');
test('adds a clean note and ignores an empty one', () => {
  assert.equal(addNote([], '  milk ')[0].text, 'milk');
  assert.equal(addNote([], '   ').length, 0);
});
