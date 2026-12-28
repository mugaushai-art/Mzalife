import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import {
  attendNpcFuneral,
  borrowMoneyFromNpc,
  createEmptyHumanityState,
  ensureHumanityState,
  evaluateNpcUtilityDecision,
  getDirectionalRelationship,
  getMemorySentimentScore,
  lendMoneyToNpc,
  markNpcDeceased,
  promoteOrDemoteNpcTier,
  recordNpcMemory,
  repayNpcLoan,
  resolveNpcInitiatedEvent,
  resolveWorldNewsAction,
  stepHumanityTurn,
  validateFamilyTree,
  visitNpcGrave,
} from '../core/HumanityEngine';
import { SaveManager } from '../core/SaveManager';
import { createSeededRng } from '../core/RandomEngine';
import { ageUpLife, createInitialLife, moveIntoOwnedHouse } from '../game/mylife';

function makeSim(overrides: Partial<ReturnType<typeof createInitialLife>> = {}) {
  const sim = createInitialLife({ firstName: 'Thabo', gender: 'Male' });
  sim.age = 24;
  sim.months = 0;
  sim.money = 50000;
  sim.livingPlaceId = 'one_bed_flat';
  sim.hasActiveRentalLease = true;
  sim.primaryResidenceHouseUid = null;
  sim.pendingChildLunch = null;
  sim.pendingReportCard = null;
  sim.pendingHighSchoolSelection = null;
  sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
  sim.contacts = [
    { id: 'npc_mom', name: 'Nomsa Mokoena', group: 'Family', relation: 'Mother', status: 85, alive: true, age: 50, gender: 'Female' },
    { id: 'npc_bro', name: 'Sipho Mokoena', group: 'Family', relation: 'Brother', status: 72, alive: true, age: 20, gender: 'Male' },
    { id: 'npc_partner', name: 'Naledi Dube', group: 'Partner', relation: 'Wife', status: 88, alive: true, age: 24, gender: 'Female' },
    { id: 'npc_friend', name: 'Kabelo Nkosi', group: 'Friends', relation: 'Best Friend', status: 80, alive: true, age: 25, gender: 'Male' },
    { id: 'npc_rival', name: 'Bongani Sithole', group: 'Rivals', relation: 'Rival', status: 22, alive: true, age: 26, gender: 'Male' },
    { id: 'npc_child', name: 'Amahle Mokoena', group: 'Kids', relation: 'Daughter', status: 90, alive: true, age: 2, gender: 'Female' },
  ] as any;
  sim.partner = 'Naledi Dube';
  return Object.assign(sim, overrides);
}

describe('Update 2 — Section 0 Foundation & Humanity (30 Acceptance Tests)', () => {
  it('T01: owning a Limpopo house while renting a Johannesburg flat still charges rent', () => {
    const sim = makeSim({
      partner: null,
      contacts: [],
      livingPlaceId: 'one_bed_flat',
      hasActiveRentalLease: true,
      primaryResidenceHouseUid: null,
      ownedHouses: [{ uid: 'h_limpopo', name: 'Homestead', location: 'Polokwane, Limpopo', price: 850000 } as any],
    });
    const after = ageUpLife(sim).state;
    assert.ok(after.lastBillReceipt, 'Bill receipt should exist');
    assert.ok(after.lastBillReceipt!.rent > 0, 'Rent must still be charged when not living in owned home');
  });

  it('T02: moving explicitly into owned home ends rental lease and exempts landlord rent', () => {
    const sim = makeSim({
      partner: null,
      contacts: [],
      livingPlaceId: 'one_bed_flat',
      hasActiveRentalLease: true,
      ownedHouses: [{ uid: 'h_jhb', name: 'Townhouse', location: 'Midrand', price: 1400000 } as any],
    });
    const moved = moveIntoOwnedHouse(sim, 'h_jhb');
    assert.ok(moved.ok);
    assert.equal(moved.state.primaryResidenceHouseUid, 'h_jhb');
    assert.equal(moved.state.hasActiveRentalLease, false);
    const after = ageUpLife(moved.state).state;
    assert.equal(after.lastBillReceipt?.rent ?? 0, 0, 'Living in owned home must have R0 landlord rent');
  });

  it('T03: imprisonment continues contractual rent while suspending groceries and transport', () => {
    const sim = makeSim({
      partner: null,
      contacts: [],
      livingPlaceId: 'one_bed_flat',
      hasActiveRentalLease: true,
      primaryResidenceHouseUid: null,
      money: 50000,
      prison: {
        inPrison: true,
        facilityName: 'Sun City',
        securityLevel: 'MEDIUM',
        charge: 'Fraud',
        sentenceMonths: 24,
        monthsServed: 0,
        conduct: 70,
        respect: 50,
        strength: 50,
        commissaryMoney: 0,
        riotsJoined: 0,
        inmates: [],
      } as any,
    });
    const after = ageUpLife(sim).state;
    assert.ok(after.lastBillReceipt, 'Contractual housing receipt should be emitted in prison');
    assert.ok(after.lastBillReceipt!.rent > 0, 'Contractual rent must continue during imprisonment');
    assert.equal(after.lastBillReceipt!.groceries, 0, 'Groceries must be suspended in prison');
    assert.equal(after.lastBillReceipt!.transport, 0, 'Work transport must be suspended in prison');
  });

  it('T04: SaveManager listBackups, restoreBackup, and getSlotIntegrityStatus work cleanly', () => {
    const store = new Map<string, string>();
    const mgr = new SaveManager<any>({
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => void store.set(k, v),
      removeItem: (k) => void store.delete(k),
    });
    assert.equal(mgr.getSlotIntegrityStatus('s1'), 'missing');
    mgr.saveSlot('s1', { name: 'Thabo', age: 20, months: 0, money: 1000, alive: true }, { mirrorIndexedDb: false });
    mgr.saveSlot('s1', { name: 'Thabo', age: 21, months: 0, money: 2000, alive: true }, { mirrorIndexedDb: false });
    assert.equal(mgr.getSlotIntegrityStatus('s1'), 'valid');
    const backups = mgr.listBackups('s1');
    assert.equal(backups.length, 1);
    assert.equal(backups[0].age, 20);
    const restored = mgr.restoreBackup('s1', 0);
    assert.equal(restored.ok, true);
    assert.equal(restored.data?.age, 20);
  });

  it('T05: SaveManager detects tampered/corrupted slot payload integrity', () => {
    const store = new Map<string, string>();
    const mgr = new SaveManager<any>({
      getItem: (k) => store.get(k) ?? null,
      setItem: (k, v) => void store.set(k, v),
      removeItem: (k) => void store.delete(k),
    });
    mgr.saveSlot('s_bad', { name: 'A', age: 10, money: 100, alive: true }, { mirrorIndexedDb: false });
    const raw = store.get('mzalife_slot_v2_s_bad')!;
    store.set('mzalife_slot_v2_s_bad', raw.replace('"money":100', '"money":999999'));
    assert.equal(mgr.getSlotIntegrityStatus('s_bad'), 'corrupted');
  });

  it('T06: ensureHumanityState creates persistent authoritative NPC identity records', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const mom = h.npcs['npc_mom'];
    assert.ok(mom);
    assert.equal(mom.fullName, 'Nomsa Mokoena');
    assert.equal(mom.tier, 1);
    assert.ok(mom.languages.length >= 1);
    assert.ok(mom.birthplace.length > 0);
  });

  it('T07: NPC personality contains all 20 independent numeric traits in range 0..100', () => {
    const sim = makeSim();
    const mom = ensureHumanityState(sim).npcs['npc_mom'];
    const keys = Object.keys(mom.personality);
    assert.equal(keys.length, 20);
    for (const k of keys) {
      const val = (mom.personality as any)[k];
      assert.ok(val >= 0 && val <= 100, `Trait ${k} out of bounds: ${val}`);
    }
  });

  it('T08: NPC emotional condition contains all 10 live state metrics', () => {
    const sim = makeSim();
    const npc = ensureHumanityState(sim).npcs['npc_friend'];
    const keys = Object.keys(npc.condition);
    assert.equal(keys.length, 10);
  });

  it('T09: identity and personality persist unchanged across re-sync', () => {
    const sim = makeSim();
    const h1 = ensureHumanityState(sim);
    const origAmbition = h1.npcs['npc_mom'].personality.ambition;
    const origDob = h1.npcs['npc_mom'].dateOfBirthPeriodKey;
    const h2 = ensureHumanityState(sim);
    assert.equal(h2.npcs['npc_mom'].personality.ambition, origAmbition);
    assert.equal(h2.npcs['npc_mom'].dateOfBirthPeriodKey, origDob);
  });

  it('T10: simulation tiers infer correctly (family/partner=1, friends/rivals=2+)', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    assert.equal(h.npcs['npc_mom'].tier, 1);
    assert.equal(h.npcs['npc_partner'].tier, 1);
    assert.equal(h.npcs['npc_child'].tier, 1);
    assert.equal(h.npcs['npc_rival'].tier, 2);
  });

  it('T11: promoteOrDemoteNpcTier promotes close friends and demotes distant strangers', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const f = h.npcs['npc_friend'];
    const rel = getDirectionalRelationship(h, f.id, 'player')!;
    rel.affection = 92;
    assert.equal(promoteOrDemoteNpcTier(f, h), 1);
    f.group = 'Acquaintances';
    f.relationToPlayer = 'Neighbour';
    rel.affection = 15;
    rel.familiarity = 10;
    rel.resentment = 5;
    rel.romanticAttraction = 0;
    assert.equal(promoteOrDemoteNpcTier(f, h), 3);
  });

  it('T12: stepHumanityTurn ages every living NPC by exact elapsed months', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const beforeBro = h.npcs['npc_bro'].ageMonths;
    const beforeChild = h.npcs['npc_child'].ageMonths;
    stepHumanityTurn(sim, 6, 42);
    assert.equal(h.npcs['npc_bro'].ageMonths, beforeBro + 6);
    assert.equal(h.npcs['npc_child'].ageMonths, beforeChild + 6);
  });

  it('T13: stepHumanityTurn is idempotent for identical periodKey (no double-aging)', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    stepHumanityTurn(sim, 6, 11);
    const ageAfterFirst = h.npcs['npc_bro'].ageMonths;
    const second = stepHumanityTurn(sim, 6, 11);
    assert.equal(second.npcUpdatesCount, 0);
    assert.equal(h.npcs['npc_bro'].ageMonths, ageAfterFirst);
  });

  it('T14: deceased NPCs never age and cannot be resurrected by ensureHumanityState', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const mom = h.npcs['npc_mom'];
    markNpcDeceased(h, mom, sim.age, 'Y24M0', 'Short illness');
    const deathMonths = mom.ageMonths;
    ensureHumanityState(sim);
    assert.equal(mom.alive, false);
    sim.months = 6;
    stepHumanityTurn(sim, 6, 99);
    assert.equal(mom.ageMonths, deathMonths);
  });

  it('T15: recordNpcMemory stores contextual memory and updates directional trust/resentment', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const beforeTrust = getDirectionalRelationship(h, 'npc_bro', 'player')!.trust;
    recordNpcMemory(h, 'npc_bro', {
      eventType: 'tuition_help',
      periodKey: 'Y24M0',
      playerAge: 24,
      description: 'Paid brother university registration fee.',
      emotionalImpact: 60,
      importance: 95,
      valence: 'positive',
      trustImpact: 12,
      respectImpact: 10,
      relationshipImpact: 15,
    });
    assert.ok(h.npcs['npc_bro'].memories.some((m) => m.eventType === 'tuition_help'));
    assert.ok(getDirectionalRelationship(h, 'npc_bro', 'player')!.trust >= beforeTrust);
    assert.ok(getMemorySentimentScore(h.npcs['npc_bro']) > 0);
  });

  it('T16: high-importance memories resist cap eviction when exceeding 40 memories', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    recordNpcMemory(h, 'npc_friend', {
      eventType: 'life_saving',
      periodKey: 'Y24M0',
      playerAge: 24,
      description: 'Saved my life in a crisis.',
      emotionalImpact: 95,
      importance: 100,
      valence: 'positive',
    });
    for (let i = 0; i < 45; i++) {
      recordNpcMemory(h, 'npc_friend', {
        eventType: `chat_${i}`,
        periodKey: `Y25M${i % 12}`,
        playerAge: 25,
        description: `Minor chat ${i}`,
        emotionalImpact: 2,
        importance: 10,
        valence: 'neutral',
      });
    }
    assert.ok(h.npcs['npc_friend'].memories.some((m) => m.eventType === 'life_saving'));
  });

  it('T17: directional relationships are stored separately for player->npc and npc->player', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const p2n = getDirectionalRelationship(h, 'player', 'npc_rival')!;
    const n2p = getDirectionalRelationship(h, 'npc_rival', 'player')!;
    assert.ok(p2n && n2p);
    p2n.trust = 90;
    n2p.trust = 15;
    assert.notEqual(p2n.trust, n2p.trust);
  });

  it('T18: evaluateNpcUtilityDecision reacts deterministically to NPC state and seed', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const npc = h.npcs['npc_bro'];
    npc.employmentStatus = 'unemployed';
    npc.ageMonths = 25 * 12;
    npc.educationLevel = 'bachelor';
    const d1 = evaluateNpcUtilityDecision(npc, createSeededRng(777));
    const d2 = evaluateNpcUtilityDecision(npc, createSeededRng(777));
    assert.deepEqual(d1, d2);
  });

  it('T19: NPCs transition to independentAdult at age 18 and emit world news', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const child = h.npcs['npc_child'];
    child.ageMonths = 17 * 12 + 6;
    child.independentAdult = false;
    sim.months = 6;
    stepHumanityTurn(sim, 6, 101);
    assert.equal(child.independentAdult, true);
    assert.ok(h.newsFeed.some((n) => n.npcId === child.id && n.headline.includes('turned 18')));
  });

  it('T20: resolveWorldNewsAction gift transfers real funds with strict conservation', () => {
    const sim = makeSim({ money: 10000 });
    const h = ensureHumanityState(sim);
    const f = h.npcs['npc_friend'];
    h.newsFeed.unshift({
      id: 'news_test_1',
      npcId: f.id,
      npcName: f.fullName,
      relationLabel: f.relationToPlayer,
      periodKey: 'Y24M0',
      playerAge: 24,
      headline: 'Got promoted!',
      category: 'career',
      priority: 80,
      actedUpon: false,
    });
    const totalBefore = sim.money * 100 + f.savingsCents;
    const res = resolveWorldNewsAction(sim, 'news_test_1', 'gift');
    assert.equal(res.ok, true);
    assert.equal(sim.money * 100 + f.savingsCents, totalBefore);
    assert.equal(h.newsFeed[0].actedUpon, true);
  });

  it('T21: lendMoneyToNpc transfers exact funds without creating money', () => {
    const sim = makeSim({ money: 5000 });
    const h = ensureHumanityState(sim);
    const f = h.npcs['npc_friend'];
    const beforeTotal = sim.money * 100 + f.savingsCents;
    const res = lendMoneyToNpc(sim, f.id, 1500, 'Car repair');
    assert.equal(res.ok, true);
    assert.equal(sim.money * 100 + f.savingsCents, beforeTotal);
    assert.equal(h.loans.length, 1);
  });

  it('T22: borrowMoneyFromNpc strictly fails when NPC lacks savings', () => {
    const sim = makeSim({ money: 100 });
    const h = ensureHumanityState(sim);
    const f = h.npcs['npc_friend'];
    f.savingsCents = 20000; // R200
    const res = borrowMoneyFromNpc(sim, f.id, 1000, 'Rent');
    assert.equal(res.ok, false);
    assert.equal(sim.money, 100);
    assert.equal(f.savingsCents, 20000);
  });

  it('T23: borrowMoneyFromNpc + repayNpcLoan conserves total funds to the cent', () => {
    const sim = makeSim({ money: 500 });
    const h = ensureHumanityState(sim);
    const f = h.npcs['npc_friend'];
    f.savingsCents = 500000; // R5,000
    getDirectionalRelationship(h, f.id, 'player')!.trust = 80;
    const totalBefore = sim.money * 100 + f.savingsCents;
    const bRes = borrowMoneyFromNpc(sim, f.id, 2000, 'Emergency');
    assert.equal(bRes.ok, true);
    assert.equal(sim.money * 100 + f.savingsCents, totalBefore);
    const loanId = h.loans[0].id;
    const rRes = repayNpcLoan(sim, loanId, 2000);
    assert.equal(rRes.ok, true);
    assert.equal(sim.money * 100 + f.savingsCents, totalBefore);
    assert.equal(h.loans[0].status, 'repaid');
  });

  it('T24: borrowMoneyFromNpc refuses low-trust player with negative memory sentiment', () => {
    const sim = makeSim({ money: 100 });
    const h = ensureHumanityState(sim);
    const r = h.npcs['npc_rival'];
    r.savingsCents = 500000;
    getDirectionalRelationship(h, r.id, 'player')!.trust = 15;
    const res = borrowMoneyFromNpc(sim, r.id, 500, 'Cash');
    assert.equal(res.ok, false);
  });

  it('T25: resolveNpcInitiatedEvent deducts cost, credits NPC, logs memory & moves event to history', () => {
    const sim = makeSim({ money: 5000 });
    const h = ensureHumanityState(sim);
    const bro = h.npcs['npc_bro'];
    const totalBefore = sim.money * 100 + bro.savingsCents;
    h.pendingEvents.push({
      id: 'ev_reg_1',
      npcId: bro.id,
      npcName: bro.fullName,
      relationLabel: 'Brother',
      category: 'financial_request',
      title: 'Uni Registration',
      message: 'Need R1,500 help.',
      periodKey: 'Y24M0',
      createdPlayerAge: 24,
      resolved: false,
      choices: [
        {
          id: 'pay',
          label: 'Contribute R1,500',
          costRands: 1500,
          affectionDelta: 10,
          gratitudeDelta: 15,
          memoryText: 'Helped with uni fees.',
          memoryValence: 'positive',
          memoryImportance: 80,
          outcomeText: 'He was deeply grateful.',
        },
      ],
    });
    const res = resolveNpcInitiatedEvent(sim, 'ev_reg_1', 'pay');
    assert.equal(res.ok, true);
    assert.equal(sim.money * 100 + bro.savingsCents, totalBefore);
    assert.equal(h.pendingEvents.length, 0);
    assert.equal(h.eventHistory.length, 1);
  });

  it('T26: validateFamilyTree passes clean generated tree and catches self-reference bug', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    assert.equal(validateFamilyTree(h).valid, true);
    const bad = createEmptyHumanityState();
    bad.familyEdges.push({ id: 'e_bad', fromId: 'x', toId: 'x', kind: 'biological_parent', active: true });
    assert.equal(validateFamilyTree(bad).valid, false);
  });

  it('T27: attendNpcFuneral records attendance, deducts contribution, and blocks living NPCs', () => {
    const sim = makeSim({ money: 5000 });
    const h = ensureHumanityState(sim);
    const mom = h.npcs['npc_mom'];
    assert.equal(attendNpcFuneral(sim, mom.id, 1000).ok, false);
    markNpcDeceased(h, mom, sim.age, 'Y24M0', 'Natural causes');
    const res = attendNpcFuneral(sim, mom.id, 1000);
    assert.equal(res.ok, true);
    assert.equal(mom.funeralAttended, true);
    assert.equal(sim.money, 4000);
    assert.equal(mom.funeralContributedCents, 100000);
  });

  it('T28: visitNpcGrave increments graveVisits only for deceased NPCs', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    const mom = h.npcs['npc_mom'];
    assert.equal(visitNpcGrave(sim, mom.id).ok, false);
    markNpcDeceased(h, mom, sim.age, 'Y24M0', 'Natural causes');
    assert.equal(visitNpcGrave(sim, mom.id).ok, true);
    assert.equal(visitNpcGrave(sim, mom.id).ok, true);
    assert.equal(mom.graveVisits, 2);
  });

  it('T29: privacy flags keep hidden non-family finances/personality unrevealed initially', () => {
    const sim = makeSim();
    const h = ensureHumanityState(sim);
    assert.equal(h.npcs['npc_friend'].revealedFinances, false);
    assert.equal(h.npcs['npc_rival'].revealedPersonality, false);
    assert.equal(h.npcs['npc_partner'].revealedFinances, true);
  });

  it('T30: ageUpLife integrates stepHumanityTurn seamlessly across multi-year progression', () => {
    let sim = makeSim();
    ensureHumanityState(sim);
    const startChildAge = sim.humanity!.npcs['npc_child'].ageMonths;
    for (let i = 0; i < 4; i++) {
      sim.pendingChildLunch = null;
      sim.pendingReportCard = null;
      sim.pendingHighSchoolSelection = null;
      sim.logs = sim.logs.map((l) => (l.pendingChoice ? { ...l, pendingChoice: undefined } : l));
      sim = ageUpLife(sim).state;
    }
    assert.equal(sim.humanity!.npcs['npc_child'].ageMonths, startChildAge + 24);
  });
});

describe('Update 2 — Humanity Performance Benchmarks (50 / 200 / 500 NPCs)', () => {
  for (const count of [50, 200, 500]) {
    it(`BENCHMARK: steps ${count} persistent NPCs smoothly`, () => {
      const sim = makeSim();
      sim.contacts = Array.from({ length: count }, (_, i) => ({
        id: `bench_npc_${i}`,
        name: `NPC${i} Mokoena`,
        group: i < 10 ? 'Family' : i < 60 ? 'Friends' : 'Community',
        relation: i === 0 ? 'Mother' : i < 10 ? 'Sibling' : i < 60 ? 'Friend' : 'Neighbour',
        status: 50 + (i % 40),
        alive: true,
        age: 18 + (i % 50),
        gender: i % 2 === 0 ? 'Female' : 'Male',
      })) as any;
      ensureHumanityState(sim);

      const t0 = performance.now();
      for (let turn = 0; turn < 10; turn++) {
        sim.months = (sim.months + 6) % 12;
        if (sim.months === 0) sim.age += 1;
        stepHumanityTurn(sim, 6, 1000 + turn);
      }
      const elapsedMs = performance.now() - t0;
      const avgPerTurnMs = elapsedMs / 10;
      console.log(`[BENCHMARK ${count} NPCs] 10 turns total: ${elapsedMs.toFixed(2)}ms | avg/turn: ${avgPerTurnMs.toFixed(2)}ms`);
      assert.ok(avgPerTurnMs < 100, `Average turn time ${avgPerTurnMs.toFixed(2)}ms exceeded 100ms budget`);
    });
  }
});
