'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
const {answerIndex, isEditing, error, en, demo} = require('../public/ui-config');
const {validateName} = require('../public/name-policy');

test('Both shortcut sets map to the same answer indices', () => {
  for (const [i, letter] of [...'abcd'].entries()) {
    assert.equal(answerIndex(letter), i);
    assert.equal(answerIndex(letter.toUpperCase()), i);
    assert.equal(answerIndex(String(i+1)), i);
  }
  for (const key of ['0','5','e','Enter','ArrowLeft','']) assert.equal(answerIndex(key), -1);
});
test('Shortcuts ignore editable controls', () => {
  for (const tagName of ['INPUT','SELECT','TEXTAREA']) assert.equal(isEditing({tagName}), true);
  assert.equal(isEditing({tagName:'DIV',isContentEditable:true}), true);
  assert.equal(isEditing({tagName:'BUTTON'}), false);
});
test('Nickname validation and room errors are localized without altering the policy', () => {
  assert.equal(error(validateName('A').error), en.invalid);
  assert.equal(error(validateName('Admin2026').error), en.blocked);
  assert.equal(error('Sala no encontrada o expirada.'), 'Room not found or expired.');
  assert.equal(error('unrecognized'), en.connection);
});
test('Demo questions have four unique answers and a valid correct index', () => {
  for (const question of demo) {
    assert.equal(new Set(question.options).size, 4);
    assert.ok(question.correct >= 0 && question.correct < 4);
  }
});
