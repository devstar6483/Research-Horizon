import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CONVERGENCE_LINKS,
  RESEARCH_DOMAINS,
  RESEARCH_ITEMS,
  USER_PROFILES,
} from '../data/researchData';
import {
  canAccessClassification,
  filterResearchForUser,
  getDomainAccessSummaries,
  getVisibleConvergenceLinks,
  getVisibleTearLines,
  resolvePinCollisions,
} from './clearance';

const byClearance = (level: string) => {
  const user = USER_PROFILES.find((u) => u.clearance === level);
  if (!user) throw new Error(`Missing user for ${level}`);
  return user;
};

test('clearance hierarchy enforces strict tier ordering', () => {
  assert.equal(canAccessClassification('OFFICIAL', 'OFFICIAL'), true);
  assert.equal(canAccessClassification('OFFICIAL', 'OFFICIAL-SENSITIVE'), false);
  assert.equal(canAccessClassification('OFFICIAL', 'S-EXERCISE'), false);
  assert.equal(canAccessClassification('OFFICIAL', 'TS-EXERCISE'), false);

  assert.equal(canAccessClassification('S-EXERCISE', 'OFFICIAL'), true);
  assert.equal(canAccessClassification('S-EXERCISE', 'S-EXERCISE'), true);
  assert.equal(canAccessClassification('S-EXERCISE', 'TS-EXERCISE'), false);

  assert.equal(canAccessClassification('TS-EXERCISE', 'TS-EXERCISE'), true);
});

test('filterResearchForUser strictly returns only items matching user clearance', () => {
  const emptyFilters = { domainId: 'all' as const, country: 'all' as const, searchQuery: '' };

  const officialItems = filterResearchForUser(RESEARCH_ITEMS, byClearance('OFFICIAL'), emptyFilters);
  const officialSensItems = filterResearchForUser(
    RESEARCH_ITEMS,
    byClearance('OFFICIAL-SENSITIVE'),
    emptyFilters
  );
  const secretItems = filterResearchForUser(RESEARCH_ITEMS, byClearance('S-EXERCISE'), emptyFilters);
  const topSecretItems = filterResearchForUser(
    RESEARCH_ITEMS,
    byClearance('TS-EXERCISE'),
    emptyFilters
  );

  assert.equal(officialItems.length, 6);
  assert.equal(officialSensItems.length, 10);
  assert.equal(secretItems.length, 16);
  assert.equal(topSecretItems.length, 20);

  // Confirm zero leakage of higher classifications
  assert.ok(officialItems.every((i) => i.classification === 'OFFICIAL'));
  assert.ok(
    secretItems.every((i) => i.classification !== 'TS-EXERCISE')
  );
});

test('filterResearchForUser supports domain, country, and search query filters', () => {
  const director = byClearance('TS-EXERCISE');

  const australiaItems = filterResearchForUser(RESEARCH_ITEMS, director, {
    domainId: 'all',
    country: 'Australia',
    searchQuery: '',
  });
  assert.equal(australiaItems.length, 3);

  const japan6g = filterResearchForUser(RESEARCH_ITEMS, director, {
    domainId: '6g-comms',
    country: 'Japan',
    searchQuery: 'microcomb',
  });
  assert.equal(japan6g.length, 1);
  assert.equal(japan6g[0].id, '6g-japan-microcomb');
});

test('getDomainAccessSummaries reflects exact unlocked domains per clearance', () => {
  const officialDomains = getDomainAccessSummaries(
    RESEARCH_DOMAINS,
    RESEARCH_ITEMS,
    byClearance('OFFICIAL')
  );
  assert.equal(officialDomains.filter((d) => d.accessible).length, 3);
  assert.equal(officialDomains.filter((d) => !d.accessible).length, 7);

  const directorDomains = getDomainAccessSummaries(
    RESEARCH_DOMAINS,
    RESEARCH_ITEMS,
    byClearance('TS-EXERCISE')
  );
  assert.equal(directorDomains.filter((d) => d.accessible).length, 10);
});

test('getVisibleTearLines prevents leakage of S-EXERCISE and TS-EXERCISE overlays', () => {
  const sample = RESEARCH_ITEMS.find((i) => i.id === '6g-japan-microcomb')!;

  const officialView = getVisibleTearLines(sample, 'OFFICIAL');
  assert.equal(officialView.secretExercise, null);
  assert.equal(officialView.topSecretExercise, null);
  assert.equal(officialView.redactedSecretCount, 1);
  assert.equal(officialView.redactedTopSecretCount, 1);

  const secretView = getVisibleTearLines(sample, 'S-EXERCISE');
  assert.ok(secretView.secretExercise !== null);
  assert.equal(secretView.topSecretExercise, null);
  assert.equal(secretView.redactedTopSecretCount, 1);

  const tsView = getVisibleTearLines(sample, 'TS-EXERCISE');
  assert.ok(tsView.secretExercise !== null);
  assert.ok(tsView.topSecretExercise !== null);
  assert.equal(tsView.redactedSecretCount, 0);
  assert.equal(tsView.redactedTopSecretCount, 0);
});

test('getVisibleConvergenceLinks only exposes links when clearance and both endpoints are visible', () => {
  const emptyFilters = { domainId: 'all' as const, country: 'all' as const, searchQuery: '' };

  const officialItems = filterResearchForUser(RESEARCH_ITEMS, byClearance('OFFICIAL'), emptyFilters);
  assert.equal(getVisibleConvergenceLinks(CONVERGENCE_LINKS, officialItems, 'OFFICIAL').length, 0);

  const secretItems = filterResearchForUser(RESEARCH_ITEMS, byClearance('S-EXERCISE'), emptyFilters);
  assert.equal(getVisibleConvergenceLinks(CONVERGENCE_LINKS, secretItems, 'S-EXERCISE').length, 2);

  const tsItems = filterResearchForUser(RESEARCH_ITEMS, byClearance('TS-EXERCISE'), emptyFilters);
  assert.equal(getVisibleConvergenceLinks(CONVERGENCE_LINKS, tsItems, 'TS-EXERCISE').length, 3);
});

test('resolvePinCollisions separates overlapping map coordinates beyond minimum distance', () => {
  const pins = [
    { id: 'a', x: 470, y: 140 },
    { id: 'b', x: 471, y: 141 },
    { id: 'c', x: 472, y: 140 },
  ];
  const resolved = resolvePinCollisions(pins, 24);
  for (let i = 0; i < resolved.length; i++) {
    for (let j = i + 1; j < resolved.length; j++) {
      const d = Math.hypot(resolved[j].x - resolved[i].x, resolved[j].y - resolved[i].y);
      assert.ok(d >= 23, `Expected separation >= 23, got ${d}`);
    }
  }
});
