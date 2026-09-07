import test from 'node:test';
import assert from 'node:assert/strict';
import { grounds, terrainHeight, lake, views, placedPoint } from './layout.js';
import { destinations } from './portals.js';

test('the viaduct connects two dry headlands above a deep ravine',()=>{
  const {start,end}=grounds.bridge;
  for(const p of [start,end])assert.ok(Math.abs(terrainHeight(p[0],p[2])-p[1])<1.5,'bridge must meet land at both ends');
  const center=terrainHeight((start[0]+end[0])/2,start[2]);
  assert.ok(center<start[1]-20,'ravine must remain open beneath the span');
});
test('the boat landing is at the lake, below the Great Hall terrace',()=>{
  const [x,y,z]=grounds.boathouse,terrace=placedPoint('hall',[-23,0,17.7]);
  assert.ok(y>lake.level&&y<lake.level+2);
  assert.ok(Math.abs(terrainHeight(x,z)-y)<1);
  assert.ok(z>terrace[2]&&y<terrace[1]-20);
});
test('grounds follow the map relationships and the pitch stays level',()=>{
  assert.ok(grounds.quidditch[0]>70&&grounds.quidditch[2]<0);
  assert.ok(grounds.hagrid[0]<-65&&grounds.owlery[2]<-65);
  const [x,y,z]=grounds.quidditch;
  for(const [dx,dz]of [[0,0],[17,0],[-17,0],[0,28],[0,-28],[32,0],[-32,0],[0,41],[0,-41]])assert.ok(Math.abs(terrainHeight(x+dx,z+dz)-y)<.2);
});
test('the underwater route stays below water while the tower entrances remain elevated',()=>{
  const sly=destinations.find(d=>d.id==='slytherin');
  assert.ok(sly.interiorPoint[1]<lake.level-3);
  assert.ok(sly.approach[0][2]>sly.approach[1][2]&&sly.approach[0][1]>sly.approach[1][1]);
  assert.ok(views.lakeside.position[1]>lake.level&&views.lakeside.position[2]>grounds.boathouse[2]);
  for(const id of ['ravenclaw','gryffindor'])assert.ok(destinations.find(d=>d.id===id).point[1]>25);
});

test('Hagrid doorstep and pumpkin patch share a clear level forecourt',()=>{
 const[x,y,z]=grounds.hagrid;
 for(const[dx,dz]of [[0,4.5],[-17,7],[-17,-3],[-3,7]])assert.ok(Math.abs(terrainHeight(x+dx,z+dz)-y)<.05);
});

test('Hogsmeade occupies dry southwestern land with level shop foundations',()=>{
  assert.ok(grounds.hogsmeade[0]<0 && grounds.hogsmeade[2]>lake.z);
  for(const [x,z]of [[-213,246],[-186,238],[-185,260],[-237,262],[-238,215]]){
    assert.ok(Math.abs(terrainHeight(x,z)+4)<.01);
    assert.ok(Math.hypot(x/lake.rx,(z-lake.z)/lake.rz)>1.05);
  }
});
