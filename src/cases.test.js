import test from 'node:test'
import assert from 'node:assert/strict'
import { apply, inverse, solved } from './cube.js'
import { cases } from './cases.js'

const ring = [18,19,20,9,10,11,45,46,47,36,37,38]
const upper = [0,1,2,3,4,5,6,7,8,...ring]
const slot = [29,15,26,12,23]
const ids = solved().map((_, i) => i)
const colors = solved()

// Upper-layer turns change the presentation of all three exercises.
// For PLL, a final AUF also cycles the side colors. For F2L, trace the
// specific pair by sticker identity so yellow-layer pieces are irrelevant.
function signature(state, group) {
  return ['', 'U', 'U2', "U'"].flatMap(move => {
    const s = apply(state, move)
    if (group === 'F2L') return slot.map(i => s.indexOf(i)).join(',')
    if (group === 'OLL') return upper.map(i => Number(s[i] === 'U')).join('')
    return [0,1,2,3].map(offset =>
      ring.map(i => ('FRBL'.indexOf(s[i]) + offset) % 4).join(''))
  }).sort()[0]
}

test('Unique, linkable drills with labels', () => {
  assert.equal(new Set(cases.map(c => c.id)).size, 119)
  for (const c of cases) {
    assert.match(c.id, /^[a-z0-9-]+$/)
    assert.ok(c.name && c.shape && c.tip, c.id)
  }
})

for (const [group, total, basic] of [['F2L',41,4], ['OLL',57,10], ['PLL',21,6]]) {
  test(group + ' covers distinct, unsolved cases and preserves previous stages', () => {
    const drills = cases.filter(c => c.group === group)
    assert.equal(drills.length, total)
    assert.equal(drills.filter(c => c.basic).length, basic)
    const allowed = group === 'PLL' ? ring : group === 'OLL' ? upper : [...upper,...slot]
    const seed = group === 'F2L' ? ids : colors
    const seen = new Set([signature(seed, group)])
    for (const c of drills) {
      const state = apply(seed, inverse(c.alg))
      assert.deepEqual(apply(state, c.alg), seed, c.name)
      seed.forEach((v, i) => {
        if (!allowed.includes(i)) assert.equal(state[i], v, c.name + ' sticker ' + i)
      })
      const key = signature(state, group)
      assert.ok(!seen.has(key), c.name)
      seen.add(key)
      if (group === 'F2L') {
        const corner = slot.includes(state.indexOf(29))
        const edge = slot.includes(state.indexOf(23))
        assert.equal(c.shape, corner && edge ? 'Cả hai trong khe' : corner ? 'Góc trong khe'
          : edge ? 'Cạnh trong khe' : 'Cả hai ở trên', c.name)
      }
    }
  })
}
