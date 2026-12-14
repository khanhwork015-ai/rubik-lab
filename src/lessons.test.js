import test from 'node:test'
import assert from 'node:assert/strict'
import {paths,hasCross,hasXCross} from './lessons.js'
import {apply,inverse,solved,isSolved,parse} from './cube.js'

test('Every lesson starts unsolved and can be replayed',()=>{
  for(const {lessons} of paths)for(const [title,,,alg,goal] of lessons){
    const initial=apply(solved(),inverse(alg))
    assert.ok(!isSolved(initial),title)
    assert.ok(isSolved(apply(initial,alg)),title)
    if(goal==='Cross'){
      assert.ok(parse(alg).length<=8)
      assert.ok(!hasCross(initial))
    }
  }
})
test('X-Cross requires both the cross and front right pair',()=>{
  const start=apply(solved(),inverse(paths[2].lessons[0][3]))
  const partial=apply(start,'F2')
  assert.ok(hasCross(partial))
  assert.ok(!hasXCross(partial))
  assert.ok(hasXCross(apply(partial,"U R U' R' U")))
})
