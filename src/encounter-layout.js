export const encounterIds = ['potions', 'office'];
export const labTables = [-4.4, 4.4].flatMap(x => [1, -3.2].map(z => ({ x, z, w: 3.6, d: 2.1 })));
export const professorSpots = {
  potions: [{ kind: 'snape', x: -.95, z: -7.4, rotation: .08 }],
  office: [{ kind: 'dumbledore', x: -3, z: -4.5, rotation: .25 }],
};
const rect = (x, z, w, d) => ({ minX: x-w/2-.3, maxX: x+w/2+.3, minZ: z-d/2-.3, maxZ: z+d/2+.3 });
export function encounterNavigation(id) {
  const obstacles = professorSpots[id].map(p => rect(p.x,p.z,1.4,1.2));
  if(id==='potions') {
    obstacles.push(...labTables.map(p=>rect(p.x,p.z,p.w,p.d)),rect(0,-6.4,5.3,1.7));
    obstacles.push(rect(-8, -2.7, 1.25, 15),rect(8,-2.7,1.25,15));
  } else if(id==='office') {
    obstacles.push(rect(0,-3.8,4.8,1.8),rect(0,-5.7,1.2,1),rect(5,-3.8,1.7,1.7),rect(0,-8,5,2));
    obstacles.push(rect(-7.8,-2,1.4,13),rect(7.8,-2,1.4,13));
  }
  return { bounds: { minX: -8.1, maxX: 8.1, minZ: -9, maxZ: 8.3 }, obstacles,
    start: { x:0,y:2.15,z:id==='potions'?5.8:5.2,yaw:0,pitch:.035 } };
}
