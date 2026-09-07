import test from 'node:test';
import assert from 'node:assert/strict';
import { encounterIds, encounterNavigation, professorSpots } from './encounter-layout.js';
import { canWalkRoom, moveInRoom } from './room-navigation.js';

test('each encounter has a clear entrance, including the camera arrival offset', () => {
  for(const id of encounterIds) {
    const {start,bounds,obstacles}=encounterNavigation(id);
    assert.ok(canWalkRoom(start.x,start.z,bounds,obstacles),id);
    assert.ok(canWalkRoom(start.x,start.z+1.2,bounds,obstacles),id+' transition');
  }
});
test('the classroom centre aisle reaches the teaching table without crossing it', () => {
  const {start,bounds,obstacles}=encounterNavigation('potions');
  const p=moveInRoom(start,0,-30,bounds,obstacles);
  assert.ok(p.z>=-5.25&&p.z<-5.05);
  const slide=moveInRoom(p,3.5,-2,bounds,obstacles);
  assert.ok(slide.x>2.9,'can slide around the teaching table');
});
test('the office desk and professor cannot be crossed by a large movement', () => {
  const {start,bounds,obstacles}=encounterNavigation('office');
  const p=moveInRoom(start,0,-30,bounds,obstacles);
  assert.ok(p.z>=-2.6&&p.z<-2.4);
  const npc=professorSpots.office[0];
  assert.equal(canWalkRoom(npc.x,npc.z,bounds,obstacles),false);
});
