import test from 'node:test';
import assert from 'node:assert/strict';
import { lake, lakeBed, lakeRadius } from './black-lake.js';
import { destinations } from './portals.js';
test('the lake basin stays below water and preserves distant mountains',()=>{
  assert.ok(lakeBed(lake.x,lake.z,40)<lake.level-8);
  assert.equal(lakeBed(-200,200,40),40);
});
test('the Slytherin interior sits below the lake and the marker lies over its basin',()=>{
  const d=destinations.find(d=>d.id==='slytherin');
  assert.ok(d.interiorPoint[1]<lake.level);
  assert.ok(lakeRadius(d.point[0],d.point[2])<1);
});
