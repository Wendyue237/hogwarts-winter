import test from 'node:test';
import assert from 'node:assert/strict';
import {terrainHeight} from './layout.js';
import {arrivalStages,sampleArrival} from './arrival-route.js';

test('arrival starts on open water and ends in front of the Great Hall',()=>{
  assert.deepEqual(sampleArrival(arrivalStages[0],0),[-43,-23.6,143]);
  const end=sampleArrival(arrivalStages[2],1);
  assert.ok(Math.hypot(...end.map((v,i)=>v-[-34,2.4,24][i]))<1e-8);
  assert.equal(arrivalStages[0].boat,true);
});
test('route interpolation stays on each walkway segment, including stair corners',()=>{
  for(const stage of arrivalStages)for(let i=0;i<=200;i++){
    const p=sampleArrival(stage,i/200);
    const distance=stage.points.slice(1).map((b,j)=>{const a=stage.points[j],ab=b.map((v,k)=>v-a[k]),ap=p.map((v,k)=>v-a[k]),t=Math.max(0,Math.min(1,ab.reduce((v,x,k)=>v+x*ap[k],0)/ab.reduce((v,x)=>v+x*x,0)));return Math.hypot(...p.map((v,k)=>v-a[k]-ab[k]*t));});
    assert.ok(Math.min(...distance)<1e-8);
  }
});
test('walkway joins the stair landing without a camera jump and samples clamp to endpoints',()=>{
  assert.deepEqual(sampleArrival(arrivalStages[1],1),sampleArrival(arrivalStages[2],0));
  for(const stage of arrivalStages){assert.deepEqual(sampleArrival(stage,-1),stage.points[0]);assert.ok(Math.hypot(...sampleArrival(stage,2).map((v,i)=>v-stage.points.at(-1)[i]))<1e-8);}
});

test('the entire walking route clears the carved cliff and landing terrain',()=>{
  for(const stage of arrivalStages.slice(1))for(let i=0;i<=300;i++){
    const [x,y,z]=sampleArrival(stage,i/300);assert.ok(y-terrainHeight(x,z)>1.1,`camera entered rock at ${x}, ${z}`);
  }
});
