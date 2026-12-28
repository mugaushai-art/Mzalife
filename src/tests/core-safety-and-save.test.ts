import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  checkRelationshipActionEligibility,
  computeSaveChecksum,
  findNonFinitePaths,
  normalizeRelationshipKind,
  SaveManager,
  validateSimState,
  type SaveStorageAdapter,
} from '../core';

function createMemoryStorage(): SaveStorageAdapter & { store: Map<string, string> } {
  const store = new Map<string, string>();
  return {
    store,
    getItem: (k) => store.get(k) ?? null,
    setItem: (k, v) => {
      store.set(k, v);
    },
    removeItem: (k) => {
      store.delete(k);
    },
  };
}

describe('RelationshipEligibility (family & consenting-adult guards)', () => {
  const blockedFamilyKinds = [
    'mother',
    'father',
    'guardian',
    'sibling',
    'half_sibling',
    'step_sibling',
    'grandparent',
    'child',
    'grandchild',
    'cousin',
    'aunt',
    'uncle',
    'niece',
    'nephew',
    'in_law',
  ] as const;

  for (const kind of blockedFamilyKinds) {
    it(`blocks romantic/intimate actions with ${kind}`, () => {
      for (const action of ['flirt', 'date', 'propose', 'marry', 'intimate', 'try_for_baby'] as const) {
        const res = checkRelationshipActionEligibility({
          playerAge: 28,
          targetAge: 28,
          relationshipKind: kind,
          action,
        });
        assert.equal(res.allowed, false, `${kind} + ${action} must be blocked`);
      }
    });
  }

  it('allows normal family interactions with all relatives', () => {
    for (const kind of blockedFamilyKinds) {
      for (const action of ['chat', 'compliment', 'gift', 'spend_time', 'support'] as const) {
        const res = checkRelationshipActionEligibility({
          playerAge: 25,
          targetAge: 50,
          relationshipKind: kind,
          action,
        });
        assert.equal(res.allowed, true);
      }
    }
  });

  it('blocks adult-minor romantic or intimate interactions', () => {
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: 22,
        targetAge: 16,
        relationshipKind: 'stranger',
        action: 'flirt',
      }).allowed,
      false
    );
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: 16,
        targetAge: 21,
        relationshipKind: 'friend',
        action: 'date',
      }).allowed,
      false
    );
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: 17,
        targetAge: 17,
        relationshipKind: 'romantic_partner',
        action: 'intimate',
      }).allowed,
      false
    );
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: 17,
        targetAge: 17,
        relationshipKind: 'romantic_partner',
        action: 'marry',
      }).allowed,
      false
    );
  });

  it('blocks non-consenting intimate actions between adults', () => {
    const res = checkRelationshipActionEligibility({
      playerAge: 25,
      targetAge: 25,
      relationshipKind: 'romantic_partner',
      action: 'intimate',
      consenting: false,
    });
    assert.equal(res.allowed, false);
  });

  it('allows consenting adult romance and intimacy with non-relatives', () => {
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: 26,
        targetAge: 25,
        relationshipKind: 'romantic_partner',
        action: 'intimate',
        consenting: true,
      }).allowed,
      true
    );
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: 26,
        targetAge: 25,
        relationshipKind: 'romantic_partner',
        action: 'marry',
        consenting: true,
      }).allowed,
      true
    );
  });

  it('normalizes South African family labels accurately', () => {
    assert.equal(normalizeRelationshipKind('Gogo (Grandmother)'), 'grandparent');
    assert.equal(normalizeRelationshipKind('Mama'), 'mother');
    assert.equal(normalizeRelationshipKind('Baba'), 'father');
    assert.equal(normalizeRelationshipKind('Step-Sibling'), 'step_sibling');
    assert.equal(normalizeRelationshipKind('Business Partner'), 'business_partner');
    assert.equal(normalizeRelationshipKind('Ex-Wife'), 'ex_partner');
    assert.equal(normalizeRelationshipKind('Boyfriend'), 'romantic_partner');
    assert.equal(normalizeRelationshipKind('Girlfriend'), 'romantic_partner');
    assert.equal(normalizeRelationshipKind('Mother-in-Law'), 'in_law');
    assert.equal(normalizeRelationshipKind('Niece'), 'niece');
    assert.equal(normalizeRelationshipKind('Nephew'), 'nephew');
    assert.equal(normalizeRelationshipKind('Malume'), 'uncle');
    assert.equal(normalizeRelationshipKind('Tannie'), 'aunt');
    assert.equal(normalizeRelationshipKind('Umzala'), 'cousin');
    assert.equal(normalizeRelationshipKind('Ouma'), 'grandparent');
  });

  it('REGRESSION: rejects NaN or negative ages for romantic/intimate actions', () => {
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: Number.NaN,
        targetAge: 25,
        relationshipKind: 'stranger',
        action: 'date',
      }).allowed,
      false
    );
    assert.equal(
      checkRelationshipActionEligibility({
        playerAge: 25,
        targetAge: -1,
        relationshipKind: 'stranger',
        action: 'intimate',
      }).allowed,
      false
    );
  });
});

describe('StateValidator (integrity & non-finite detection)', () => {
  it('validates a healthy character state including negative cash balance', () => {
    const rep = validateSimState({
      id: 'c1',
      name: 'Naledi',
      age: 28,
      months: 6,
      money: -4500, // negative cash is valid debt!
      alive: true,
      stats: { health: 80, happiness: 70, smarts: 65, looks: 75 },
      ownedCars: [{ uid: 'car_1' }, { uid: 'car_2' }],
    });
    assert.equal(rep.valid, true);
    assert.equal(rep.issues.length, 0);
  });

  it('flags NaN and Infinity inside stats or money', () => {
    const rep = validateSimState({
      age: 20,
      money: Number.NaN,
      stats: { health: Infinity, happiness: 50, smarts: 50, looks: 50 },
    });
    assert.equal(rep.valid, false);
    assert.ok(rep.issues.some((i) => i.field === 'money'));
    assert.ok(rep.issues.some((i) => i.field === 'stats.health'));
  });

  it('detects duplicate ownership UIDs', () => {
    const rep = validateSimState({
      age: 30,
      money: 50000,
      stats: { health: 80, happiness: 80, smarts: 80, looks: 80 },
      ownedHouses: [{ uid: 'h_dup' }, { uid: 'h_dup' }],
    });
    assert.equal(rep.valid, false);
    assert.ok(rep.issues.some((i) => i.code === 'DUPLICATE_ID'));
  });

  it('warns on impossible child age relative to parent', () => {
    const rep = validateSimState({
      age: 18,
      money: 1000,
      stats: { health: 80, happiness: 80, smarts: 80, looks: 80 },
      familyLife: { children: [{ npcId: 'ch1', name: 'Junior', ageMonths: 14 * 12 }] },
    });
    assert.ok(rep.issues.some((i) => i.code === 'IMPOSSIBLE_CHILD_AGE'));
  });

  it('findNonFinitePaths locates nested NaN cleanly', () => {
    const paths = findNonFinitePaths({ a: 1, b: { c: [2, Number.NaN, 3] } });
    assert.equal(paths.length, 1);
    assert.ok(paths[0].includes('b.c[1]'));
  });

  it('REGRESSION: findNonFinitePaths handles circular references without throwing', () => {
    const obj: any = { a: 1, bad: Number.NaN };
    obj.self = obj;
    const paths = findNonFinitePaths(obj);
    assert.deepEqual(paths, ['root.bad=NaN']);
  });

  it('REGRESSION: warns when prison monthsServed exceeds non-life sentenceMonths', () => {
    const rep = validateSimState({
      age: 30,
      money: 0,
      stats: { health: 70, happiness: 50, smarts: 60, looks: 60 },
      prison: { inPrison: true, sentenceMonths: 24, monthsServed: 30 },
    });
    assert.ok(rep.issues.some((i) => i.code === 'PRISON_SERVED_EXCEEDS_SENTENCE'));
  });
});

describe('SaveManager (multi-slot, backups, checksums, recovery, migration)', () => {
  it('saves, loads, renames, duplicates, and deletes slots cleanly', () => {
    const mgr = new SaveManager<any>(createMemoryStorage());
    const s1 = mgr.saveSlot('slot1', { name: 'Thabo', age: 25, months: 6, money: 15000, alive: true });
    assert.equal(s1.ok, true);
    assert.equal(s1.revision, 1);

    assert.equal(mgr.renameSlot('slot1', 'Thabo Main'), true);
    assert.equal(mgr.listSlots()[0].label, 'Thabo Main');

    assert.equal(mgr.duplicateSlot('slot1', 'slot2', 'Thabo Backup'), true);
    assert.equal(mgr.listSlots().length, 2);

    const loaded = mgr.loadSlot('slot2');
    assert.equal(loaded.ok, true);
    assert.equal(loaded.data.name, 'Thabo');

    mgr.deleteSlot('slot2');
    assert.equal(mgr.listSlots().length, 1);
  });

  it('recovers automatically from rotating backup when primary save is corrupted', () => {
    const mem = createMemoryStorage();
    const mgr = new SaveManager<any>(mem);
    mgr.saveSlot('main', { name: 'Ayesha', age: 20, months: 0, money: 1000, alive: true });
    mgr.saveSlot('main', { name: 'Ayesha', age: 21, months: 0, money: 2000, alive: true });
    mgr.saveSlot('main', { name: 'Ayesha', age: 22, months: 0, money: 3000, alive: true });

    // Corrupt primary save!
    mem.setItem('mzalife_slot_v2_main', '{CORRUPTED_JSON!!!');
    const recovered = mgr.loadSlot('main');
    assert.equal(recovered.ok, true);
    assert.equal(recovered.recoveredFrom, 'backup_0');
    assert.equal(recovered.data.age, 21);
    assert.ok(mgr.getRecoveryHistory().length >= 1);
  });

  it('prevents older queued saves from overwriting newer revision', () => {
    const mgr = new SaveManager<any>(createMemoryStorage());
    mgr.saveSlot('main', { name: 'Sipho', age: 20, money: 500, alive: true });
    mgr.saveSlot('main', { name: 'Sipho', age: 21, money: 1500, alive: true }); // rev 2
    const stale = mgr.saveSlot(
      'main',
      { name: 'Sipho', age: 18, money: 100, alive: true },
      { expectedRevision: 1 }
    );
    assert.equal(stale.skippedStale, true);
    assert.equal(mgr.loadSlot('main').data.age, 21);
  });

  it('exports and imports save JSON with checksum verification', () => {
    const mgr = new SaveManager<any>(createMemoryStorage());
    mgr.saveSlot('src', { name: 'Lerato', age: 30, money: 99000, alive: true });
    const exported = mgr.exportSlotJson('src')!;
    assert.ok(exported.length > 20);

    assert.equal(mgr.importSlotJson('dst', exported).ok, true);
    assert.equal(mgr.loadSlot('dst').data.money, 99000);

    // Tampered import rejected
    const tampered = exported.replace('99000', '99999999');
    assert.equal(mgr.importSlotJson('bad', tampered).ok, false);
  });

  it('imports legacy localStorage save non-destructively', () => {
    const mem = createMemoryStorage();
    mem.setItem('legacy_key', JSON.stringify({ name: 'Kgomotso', age: 27, money: 12000 }));
    const mgr = new SaveManager<any>(mem);
    const res = mgr.importLegacyLocalStorage('legacy_key', 'migrated', (raw) => JSON.parse(raw));
    assert.equal(res.imported, true);
    // Original legacy save untouched!
    assert.ok(mem.getItem('legacy_key') !== null);
    assert.equal(mgr.loadSlot('migrated').data.name, 'Kgomotso');
  });

  it('computes deterministic checksums', () => {
    assert.equal(computeSaveChecksum('hello'), computeSaveChecksum('hello'));
    assert.notEqual(computeSaveChecksum('hello'), computeSaveChecksum('world'));
  });

  it('REGRESSION: rejects array/primitive env.data payloads and sanitizes NaN previews', () => {
    const mgr = new SaveManager<any>(createMemoryStorage());
    const badEnv = JSON.stringify({
      schemaVersion: 2,
      slotId: 'bad',
      label: 'Bad',
      revision: 1,
      updatedAt: new Date().toISOString(),
      checksum: computeSaveChecksum('[]'),
      data: [],
    });
    assert.equal(mgr.importSlotJson('bad', badEnv).ok, false);

    mgr.saveSlot('nan_slot', { name: 'Test', age: Number.NaN, months: Number.NaN, money: Number.NaN, alive: true });
    const preview = mgr.listSlots().find((s) => s.slotId === 'nan_slot')!;
    assert.equal(preview.age, 0);
    assert.equal(preview.months, 0);
    assert.equal(preview.money, 0);
  });
});
