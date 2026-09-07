// Reference-derived geography: north is -Z; the Black Lake lies south of the castle.
export const lake = { x: 0, z: 124, rx: 166, rz: 124, level: -25 };
export const placements = {
  central: [17, 0, -7], astronomy: [-8, 0, 9], bell: [11, 0, -25],
  hall: [-11, 0, 7], east: [20, 0, 0], courtyard: [36, 0, 3], gate: [36, 0, 6],
};
export const grounds = {
  bridge: { start: [-8, .9, 19], end: [19, .9, 19] },
  boathouse: [-38, -24.1, 49], ravenclaw: [-44, 0, -19],
  quidditch: [102, 2, -40], hagrid: [-83, -1, -35], owlery: [-20, 13, -91],
  slytherin: [-22, -30, 34], hogsmeade: [-202,-4,250],
};
export const views = {
  overview: { position: [80, 51, 155], target: [6, 12, 0] },
  mobile: { position: [135, 94, 305], target: [5, 9, 0] },
  lakeside: { position: [-15, -5, 178], target: [0, 10, 0] },
  map: { position: [-55, 400, 440], target: [-70, -2, 105] },
  village: {position: [-157,30,318],target: [-205,3,250]},
  courtyard: { position: [32, 7, 20], target: [26, 23, -17] },
};
export function placedPoint(id,point){return point.map((v,i)=>v+(placements[id]?.[i]||0));}
const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t);};
export function lakeRadius(x,z){return Math.hypot((x-lake.x)/lake.rx,(z-lake.z)/lake.rz);}
export function lakeBed(x,z,height){const f=1-smooth(.87,1.17,lakeRadius(x,z));return height*(1-f)+(lake.level-14+Math.sin(x*.11)*1.3+Math.cos(z*.08))*f;}
function hash(x,z){return Math.abs(Math.sin(x*127.1+z*311.7)*43758.5453%1);}
export function terrainNoise(x,z){const ix=Math.floor(x),iz=Math.floor(z),u=smooth(0,1,x-ix),v=smooth(0,1,z-iz);return (hash(ix,iz)*(1-u)+hash(ix+1,iz)*u)*(1-v)+(hash(ix,iz+1)*(1-u)+hash(ix+1,iz+1)*u)*v;}
export const castleStairs=[[-34,.6,24],[-48,-6.1,30],[-30,-12.8,36],[-46,-19.4,42],[-38,-23.9,44]];
export function stairDistance(x,z){return Math.min(...castleStairs.slice(1).map((b,i)=>{const a=castleStairs[i],dx=b[0]-a[0],dz=b[2]-a[2],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[2])*dz)/(dx*dx+dz*dz)));return Math.hypot(x-a[0]-dx*t,z-a[2]-dz*t);}));}
export function terrainHeight(x,z){
  const r=Math.hypot(x,z),mount=Math.min(1,Math.max(0,(r-145)/290));
  let h=lakeBed(x,z,-31+terrainNoise(x*.018,z*.018)*19+terrainNoise(x*.06,z*.06)*5+mount*(40+terrainNoise(x*.008,z*.008)*105));
  // Broad northern grounds connect both headlands; a southern cleft stays below the bridge.
  const north=(1-smooth(-18,-5,z))*(1-smooth(104,145,Math.abs(x)))*(smooth(-170,-130,z));
  h=h*(1-north)+(-.7+terrainNoise(x*.025,z*.025)*4)*north;
  for(const [cx,cz,rx,rz]of [[-31,0,32,35],[35,0,31,40]]){
    const a=Math.atan2((z-cz)/rz,(x-cx)/rx),edge=1+.025*Math.sin(a*7)+.018*Math.sin(a*13);
    const radius=Math.hypot((x-cx)/rx,(z-cz)/rz)/edge,f=1-smooth(.91,1.13,radius);
    h=h*(1-f)+(-.4+Math.sin(x*.33)*Math.cos(z*.27)*.12)*f;
  }
  const pitch=1-smooth(1,1.27,Math.hypot((x-102)/35,(z+40)/46));h=h*(1-pitch)+2*pitch;
  const hill=Math.exp(-((x+20)**2+(z+91)**2)/420);h+=hill*12;
  const hut=1-smooth(1,1.35,Math.hypot((x+88)/22,(z+33)/17));h=h*(1-hut)-hut;
  // A shelf at the cliff foot carries the boat landing above the waterline.
  const shelf=1-smooth(.8,1.2,Math.hypot((x+38)/12,(z-46)/10));h=h*(1-shelf)-24.1*shelf;
  const village=1-smooth(1,1.35,Math.hypot((x+202)/58,(z-250)/51));h=h*(1-village)-4*village;
  // Cut a narrow shelf into the cliff so the existing switchback stairs do not enter rock.
  if(x>-55&&x<-24&&z>20&&z<48){
    const stairs=castleStairs;
    for(let i=1;i<stairs.length;i++){
      const a=stairs[i-1],b=stairs[i],dx=b[0]-a[0],dz=b[2]-a[2],t=Math.max(0,Math.min(1,((x-a[0])*dx+(z-a[2])*dz)/(dx*dx+dz*dz)));
      const distance=Math.hypot(x-a[0]-dx*t,z-a[2]-dz*t),cut=1-smooth(2.5,4.5,distance),level=a[1]+(b[1]-a[1])*t-.55;
      h-=Math.max(0,h-level)*cut;
    }
  }
  return h;
}
