import assert from 'node:assert/strict';
import { test } from 'node:test';
import { sortPlantsByName } from '../js/features/plants/rules/plant-sort.js';

const plants = [{ name: 'fern' }, { name: 'Aloe' }, { name: 'Cactus' }];

test('sorts A–Z, ignoring case', () => {
  assert.deepEqual(sortPlantsByName(plants).map((p) => p.name), ['Aloe', 'Cactus', 'fern']);
});

test('sorts Z–A', () => {
  assert.deepEqual(sortPlantsByName(plants, 'desc').map((p) => p.name), ['fern', 'Cactus', 'Aloe']);
});

test('does not change the original plant data', () => {
  const before = plants.map((p) => p.name);
  sortPlantsByName(plants, 'desc');
  assert.deepEqual(plants.map((p) => p.name), before);
});
