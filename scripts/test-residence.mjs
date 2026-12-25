// node --no-warnings scripts/test-residence.mjs
import assert from 'node:assert/strict'
import { BLUE_CARD_2027, BLUE_CARD_LOW_2027, OVER_45_2027, addMonths, checkBlueCard, residenceDates } from '../lib/residenceRules.ts'
const iso = (d) => d && `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
const day = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d) }
assert.deepEqual([BLUE_CARD_2027, BLUE_CARD_LOW_2027, OVER_45_2027], [53100, 48108.6, 58410])
const base = { grossYear: 50000, job: 'other', degree: true, recent: false, itExperience: false, sixMonths: true }
const c = (o) => { const r = checkBlueCard({ ...base, ...o }); return [r.ok, r.threshold, r.approval, Math.round(r.missingYear)] }
assert.deepEqual(c({}), [false, 53100, false, 3100])
assert.deepEqual(c({ grossYear: 53100 }), [true, 53100, false, 0])
assert.deepEqual(c({ job: 'shortage' }), [true, 48108.6, true, 0])
assert.deepEqual(c({ job: 'shortage', grossYear: 60000 }), [true, 48108.6, false, 0])
assert.deepEqual(c({ recent: true }), [true, 48108.6, true, 0])
assert.deepEqual(c({ recent: true, sixMonths: false }), [false, 48108.6, true, 0])
assert.deepEqual(c({ degree: false }), [false, null, false, 0])
assert.deepEqual(c({ degree: false, recent: true, grossYear: 90000 }), [false, null, false, 0])
assert.deepEqual(c({ degree: false, job: 'it', itExperience: true, grossYear: 60000 }), [true, 48108.6, true, 0])
assert.deepEqual(c({ degree: false, job: 'it', grossYear: 90000 }), [false, null, false, 0])
assert.equal(iso(addMonths(day('2025-01-31'), 1)), '2025-02-28')
assert.equal(iso(addMonths(day('2024-02-29'), 60)), '2029-02-28')
const d = (o) => { const r = residenceDates({ permit: 'skilled', arrival: day('2024-03-10'), permitStart: day('2025-06-01'), germanTraining: false, ...o }); return [iso(r.settlement), iso(r.settlementA1), iso(r.citizenship), r.switchFirst] }
assert.deepEqual(d({}), ['2028-06-01', null, '2029-03-10', false])
assert.deepEqual(d({ germanTraining: true }), ['2027-06-01', null, '2029-03-10', false])
assert.deepEqual(d({ permit: 'blue' }), ['2027-03-01', '2027-09-01', '2029-03-10', false])
assert.deepEqual(d({ permit: 'spouse', marriage: day('2026-01-01') }), ['2028-06-01', null, '2028-01-01', false])
assert.deepEqual(d({ permit: 'spouse', marriage: day('2020-01-01') }), ['2028-06-01', null, '2027-03-10', false])
assert.deepEqual(d({ permit: 'other' }), ['2030-06-01', null, '2029-03-10', false])
assert.deepEqual(d({ permit: 'study' }), [null, null, '2029-03-10', true])
assert.deepEqual(d({ permit: 'protection' }), [null, null, '2029-03-10', true])
console.log('all residence checks passed')
