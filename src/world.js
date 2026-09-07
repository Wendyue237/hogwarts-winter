import * as T from 'three';
import { createBlackLake } from './black-lake.js';
import { placements, grounds, castleStairs, stairDistance, terrainHeight, terrainNoise as noise, lake } from './layout.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';
let seed=73;const rand=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
const stoneCanvas=document.createElement('canvas');stoneCanvas.width=stoneCanvas.height=512;const ctx=stoneCanvas.getContext('2d');
ctx.fillStyle='#313a42';ctx.fillRect(0,0,512,512);
for(let y=0;y<512;y+=32)for(let x=-64;x<512;x+=64){const offset=(y/32%2)*32;const v=62+rand()*27;ctx.fillStyle=`rgb(${v},${v+6},${v+10})`;ctx.fillRect(x+offset+1,y+1,61,29);ctx.fillStyle='#a3aeb025';ctx.fillRect(x+offset+2,y+1,59,1);}
for(let i=0;i<55000;i++){ctx.fillStyle=rand()>.5?'#cad4dd12':'#030c1622';ctx.fillRect(rand()*512,rand()*512,rand()*3+.5,rand()*2+.5);}
const stoneTex=new T.CanvasTexture(stoneCanvas);stoneTex.wrapS=stoneTex.wrapT=T.RepeatWrapping;stoneTex.colorSpace=T.SRGBColorSpace;stoneTex.anisotropy=8;
// A dedicated height map keeps mortar recessed instead of turning color speckles into bumps.
const reliefCanvas=document.createElement('canvas');reliefCanvas.width=reliefCanvas.height=512;const relief=reliefCanvas.getContext('2d');relief.fillStyle='#232323';relief.fillRect(0,0,512,512);
for(let y=0;y<512;y+=32)for(let x=-64;x<512;x+=64){const left=x+(y/32%2)*32,v=145+rand()*35;relief.fillStyle=`rgb(${v},${v},${v})`;relief.fillRect(left+2,y+2,60,28);relief.fillStyle='#6d6d6d';relief.fillRect(left+2,y+27,60,3);relief.fillRect(left+59,y+2,3,28);}
const stoneRelief=new T.CanvasTexture(reliefCanvas);stoneRelief.wrapS=stoneRelief.wrapT=T.RepeatWrapping;stoneRelief.anisotropy=8;
const roofCanvas=document.createElement('canvas');roofCanvas.width=roofCanvas.height=512;const rc=roofCanvas.getContext('2d');rc.fillStyle='#273541';rc.fillRect(0,0,512,512);
for(let y=0;y<512;y+=16)for(let x=-20;x<512;x+=32){let b=34+rand()*28;const snow=rand()>.72;b=snow?120+rand()*65:b;rc.fillStyle=`rgb(${b},${b+7},${b+12})`;rc.fillRect(x+(y/16%2)*16,y+1,30,14);rc.fillStyle=snow?'#dfebef99':'#131e2c66';rc.fillRect(x+(y/16%2)*16,y,30,2);}
const roofTex=new T.CanvasTexture(roofCanvas);roofTex.wrapS=roofTex.wrapT=T.RepeatWrapping;roofTex.colorSpace=T.SRGBColorSpace;roofTex.anisotropy=8;
export const materials={stone:new T.MeshStandardMaterial({map:stoneTex,bumpMap:stoneRelief,bumpScale:.24,roughness:.94,color:0xaab4bd}),trim:new T.MeshStandardMaterial({color:0x75838d,roughness:.86}),roof:new T.MeshStandardMaterial({map:roofTex,bumpMap:roofTex,bumpScale:.12,color:0x95aabd,roughness:.82}),snow:new T.MeshStandardMaterial({color:0xdce6e8,roughness:.95}),dark:new T.MeshStandardMaterial({color:0x0d1a23,roughness:.7}),glass:new T.MeshStandardMaterial({color:0x26343e,emissive:0xe6b477,emissiveIntensity:.08,roughness:.42,metalness:.1}),gold:new T.MeshStandardMaterial({color:0x927e54,roughness:.6,metalness:.5}),wood:new T.MeshStandardMaterial({color:0x392d2a,roughness:1})};
function mesh(parent,geo,mat,x=0,y=0,z=0,rotation=0){const m=new T.Mesh(geo,mat);m.position.set(x,y,z);m.rotation.y=rotation;m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
function box(g,w,h,d,x,y,z,mat=materials.stone){const geo=new T.BoxGeometry(w,h,d);const uv=geo.attributes.uv,ns=geo.attributes.normal,ps=geo.attributes.position;if(mat.map===stoneTex){for(let i=0;i<uv.count;i++){let u=Math.abs(ns.getX(i))>.5?ps.getZ(i):ps.getX(i);let v=Math.abs(ns.getY(i))>.5?ps.getZ(i):ps.getY(i);uv.setXY(i,u/8,v/8);}}return mesh(g,geo,mat,x,y,z);}
function cyl(g,r,h,x,y,z,mat=materials.stone,sides=32,top=r){const geo=new T.CylinderGeometry(top,r,h,sides);if(mat.map===stoneTex){const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*r*.8,uv.getY(i)*h/8);}return mesh(g,geo,mat,x,y,z);}
function rod(g,a,b,r,mat=materials.trim){const delta=b.clone().sub(a),m=mesh(g,new T.CylinderGeometry(r,r,delta.length(),5),mat);m.position.copy(a).add(b).multiplyScalar(.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),delta.normalize());return m;}
function archShape(w,h){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(-w/2,h*.66);s.quadraticCurveTo(-w*.42,h*.86,0,h);s.quadraticCurveTo(w*.42,h*.86,w/2,h*.66);s.lineTo(w/2,0);s.closePath();return s;}
const archCache=new Map();function windowArch(g,w,h,x,y,z,rot=0,lit=true){const group=new T.Group();group.position.set(x,y,z);group.rotation.y=rot;g.add(group);const key=w+','+h;if(!archCache.has(key))archCache.set(key,new T.ShapeGeometry(archShape(w,h),8));if(lit!==null)mesh(group,archCache.get(key),lit?materials.glass:materials.dark,0,0,.025);const revealKey='reveal:'+key;if(!archCache.has(revealKey)){const frame=archShape(w+.24,h+.15),hole=new T.Path(archShape(w,h).getPoints(16));frame.holes.push(hole);archCache.set(revealKey,new T.ExtrudeGeometry(frame,{depth:.2,bevelEnabled:false,curveSegments:8}));}mesh(group,archCache.get(revealKey),materials.trim,0,0,.03);const path=[];path.push(new T.Vector3(-w/2,0,0),new T.Vector3(-w/2,h*.66,0));for(let i=1;i<=8;i++){const t=i/8;path.push(new T.Vector3((1-t)**2*(-w/2)+2*(1-t)*t*(-w*.42),(1-t)**2*h*.66+2*(1-t)*t*h*.86+t*t*h,0));}for(let i=1;i<=8;i++){const t=i/8;path.push(new T.Vector3(2*(1-t)*t*w*.42+t*t*w/2,(1-t)**2*h+2*(1-t)*t*h*.86+t*t*h*.66,0));}path.push(new T.Vector3(w/2,0,0));for(let i=1;i<path.length;i++)rod(group,path[i-1],path[i],.075);box(group,w+.22,.14,.25,0,0,.02,materials.trim);if(lit!==null){box(group,.055,h*.83,.075,0,h*.415,.09,materials.trim);box(group,w,.055,.075,0,h*.44,.09,materials.trim);if(h>2.5){box(group,w,.055,.075,0,h*.22,.09,materials.trim);for(let a of [-.24,.24])box(group,.035,h*.72,.06,w*a,h*.36,.09,materials.trim);}}}
function roof(g,r,h,x,y,z,sides=32){const geo=new T.ConeGeometry(r,h,sides,1);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)*r*2,uv.getY(i)*h/5);mesh(g,geo,materials.roof,x,y+h/2,z);cyl(g,r+.05,.14,x,y+.01,z,materials.snow,sides);for(let i=0;i<sides;i+=Math.max(1,Math.floor(sides/12))){const a=i/sides*Math.PI*2;rod(g,new T.Vector3(x+Math.sin(a)*r,y+.08,z+Math.cos(a)*r),new T.Vector3(x,y+h,z),.055,materials.trim);}cyl(g,.08,1.6,x,y+h+.45,z,materials.gold,6,.025);}
function ring(g,r,y,x,z,snow=true){cyl(g,r,.3,x,y,z,materials.trim);if(snow)cyl(g,r+.025,.08,x,y+.2,z,materials.snow);}
function roundTower(g,x,z,r,h,rh,base=0){cyl(g,r,h,x,base+h/2,z);ring(g,r+.28,base+.25,x,z);ring(g,r+.18,base+h*.48,x,z);ring(g,r+.42,base+h-.15,x,z);for(let a=0;a<12;a++){const angle=a*Math.PI/6,px=x+Math.sin(angle)*(r+.035),pz=z+Math.cos(angle)*(r+.035);for(let y=base+4;y<base+h-2;y+=5)windowArch(g,.7,2.25,px,y,pz,angle,rand()>.55);const buttAngle=angle+Math.PI/12;const butt=box(g,.45,h-1,.58,x+Math.sin(buttAngle)*(r+.1),base+h/2,z+Math.cos(buttAngle)*(r+.1));butt.rotation.y=buttAngle;box(g,.55,.1,.7,x+Math.sin(buttAngle)*(r+.1),base+h-.4,z+Math.cos(buttAngle)*(r+.1),materials.snow).rotation.y=buttAngle;}roof(g,r+.75,rh,x,base+h,z);}
function gable(g,w,d,h,x,y,z){const roofGroup=new T.Group();roofGroup.position.set(x,y,z);g.add(roofGroup);const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(0,h);s.lineTo(w/2,0);s.closePath();const geo=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});geo.translate(0,0,-d/2);const uv=geo.attributes.uv;for(let i=0;i<uv.count;i++)uv.setXY(i,uv.getX(i)/3,uv.getY(i)/3);mesh(roofGroup,geo,materials.roof);for(const end of [-d/2,d/2]){rod(roofGroup,new T.Vector3(-w/2,0,end),new T.Vector3(0,h,end),.14,materials.snow);rod(roofGroup,new T.Vector3(0,h,end),new T.Vector3(w/2,0,end),.14,materials.snow);}rod(roofGroup,new T.Vector3(0,h,-d/2),new T.Vector3(0,h,d/2),.1,materials.snow);return roofGroup;}
function hall(g,x,z,w,d,h){box(g,w,h,d,x,h/2,z);box(g,w+.5,.4,d+.5,x,h-.2,z,materials.trim);gable(g,w+1,d+1,w*.65,x,h,z);for(let side of [-1,1]){for(let zz=z-d/2+2;zz<z+d/2-1;zz+=3.1){windowArch(g,1.35,h*.56,x+side*(w/2+.02),h*.24,zz,side*Math.PI/2);box(g,.65,h+1,.6,x+side*(w/2+.1),h/2,zz+1.5);box(g,.85,.14,.9,x+side*(w/2+.1),h+.4,zz+1.5,materials.snow);}}windowArch(g,w*.45,h*.65,x,h*.22,z+d/2+.02);for(let side of [-1,1])roundTower(g,x+side*w/2,z+d/2,.7,h+1,4);}
function optimize(group){group.updateMatrixWorld(true);const buckets=new Map(),meshes=[];group.traverse(o=>{if(o.isMesh){const geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone();geo.applyMatrix4(o.matrixWorld);if(!buckets.has(o.material))buckets.set(o.material,[]);buckets.get(o.material).push(geo);meshes.push(o);}});group.clear();for(const [mat,geos]of buckets){const geo=mergeGeometries(geos,false);const m=mesh(group,geo,mat.clone());m.userData.originalEmissive=m.material.emissive?.clone();m.userData.originalIntensity=m.material.emissiveIntensity;for(const g of geos)g.dispose();}return group;}
export const catalog=[
{id:'central',name:'中央主塔',en:'The Grand Spire',category:'城堡主体 / 层叠塔群',material:'深灰石砌 · 覆雪板岩',feature:'多层尖拱窗与环形扶壁',desc:'层叠的尖顶与附属小塔构成画面中心。石墙上的竖向扶壁将视线引向高处，积雪沿飞檐与屋脊勾勒出建筑的轮廓。'},
{id:'astronomy',name:'大阶梯塔',en:'The Grand Staircase Tower',category:'西侧高塔 / 临湖圆塔',material:'风化石墙 · 尖锥瓦顶',feature:'高耸圆塔与放射状屋脊',desc:'参考图左侧最醒目的圆形高塔。厚重的塔身托起陡峭的锥形屋顶，在风雪中形成霍格沃茨极具辨识度的天际线。'},
{id:'bell',name:'天文与钟塔',en:'The Astronomy Tower',category:'北侧高塔 / 开敞钟室',material:'灰石 · 铜钟 · 雪檐',feature:'尖拱钟室与四角小尖塔',desc:'狭长的方形塔身从建筑群中升起。上层开敞的尖拱钟室容纳一口铜钟，四周的小尖塔与陡屋顶形成向上的节奏。'},
{id:'hall',name:'大礼堂',en:'The Great Hall',category:'西翼建筑 / 高窗礼堂',material:'石砌扶壁 · 板岩双坡顶',feature:'连续高窗与陡峭山墙',desc:'长形礼堂依偎在高塔下方，尖拱窗与外侧扶壁交替排列。冬日的石墙冷峻，而暮色中亮起的窗光让城堡有了生活的温度。'},
{id:'courtyard',name:'庭院与回廊',en:'The Courtyard',category:'低层建筑 / 围合空间',material:'石拱廊 · 积雪露台',feature:'开放式尖拱与层层栏杆',desc:'塔楼之间留出一片安静的雪地。低矮的回廊连接两翼，在高塔密集的垂直线条之间，提供一段可以缓缓穿行的水平空间。'},
{id:'bridge',name:'山谷石桥',en:'The Stone Bridge',category:'场景补全 / 山谷通道',material:'石砌桥墩 · 雪覆桥面',feature:'连续拱洞与细石栏杆',desc:'石桥横跨两片临湖高地之间的峡谷，将西侧礼堂与东侧庭院相连。桥下的岩壁一直落到黑湖水面，桥头两端都连接城堡露台。'},
{id:'east',name:'东翼尖塔',en:'The Eastern Spires',category:'东侧建筑 / 尖顶群落',material:'暗色瓦顶 · 细石窗框',feature:'主尖顶与四角细长辅塔',desc:'画面右侧的密集尖塔是一组精巧的垂直构图。窄长窗洞、锐利屋脊与附属角塔，在雪山的浅色背景前形成清晰的剪影。'},
{id:'gate',name:'门楼',en:'The Gatehouse',category:'前景建筑 / 入口塔楼',material:'粗砌石块 · 木门 · 雪帽',feature:'双塔门洞与铜色尖顶',desc:'前景的小型双塔门楼承接主城堡的尺度。穿过深色尖拱门洞，视线会自然落向庭院与中央主塔，为整个建筑群增加一层空间。'}];
catalog.push(
{id:'raven',name:'拉文克劳塔',en:'Ravenclaw Tower',category:'西北高塔 / 学院休息室',material:'灰石 · 蓝灰板岩',feature:'面向高空的圆形高窗',desc:'独立高塔位于西侧礼堂后方。拉文克劳的入口随塔身定位，沿高窗推进可以进入休息室。'},
{id:'library',name:'北翼与图书馆',en:'The Northern Wings',category:'北侧建筑 / 连通廊道',material:'石墙 · 覆雪长屋顶',feature:'围合庭院的横向连廊',desc:'北侧教学长翼连接拉文克劳塔、大阶梯塔与中央塔；图书馆和侧翼继续通向钟塔、东翼、庭院与门楼。西侧廊楼接到石桥桥头，使两片高地上的建筑形成连续整体。'},
{id:'boathouse',name:'船屋与临湖阶梯',en:'The Boathouse',category:'南侧湖岸 / 水上入口',material:'石砌台阶 · 木码头 · 划艇',feature:'沿悬崖折返的阶梯',desc:'从大礼堂露台沿折返石阶下行，抵达黑湖水边的船屋。木栈桥和小艇停靠在低于城堡约二十五米的水面。'},
{id:'quidditch',name:'魁地奇球场',en:'The Quidditch Pitch',category:'东北场地 / 露天球场',material:'草坪 · 木看台 · 铜环',feature:'连续阶梯看台 · 棋盘布幔 · 六座高低球环',desc:'按照地图的区域关系，球场位于城堡东侧的独立平坦场地。十二座高耸的学院亭塔以连续阶梯看台相连，棋盘格布幔、木栏杆和观众围绕条纹草坪，两端各有三座金色球环。'},
{id:'hagrid',name:'海格小屋与菜园',en:'Hagrid’s Hut',category:'西侧林缘 / 小屋与南瓜地',material:'粗石 · 木围栏 · 南瓜',feature:'禁林边缘的小屋与菜园',desc:'低矮的圆形石屋坐落在城堡西侧，背后紧接浓密的禁林。前方留出木门石阶、南瓜菜园与通向城堡的小路，分层屋顶和粗石烟囱构成轮廓。'},
{id:'owlery',name:'猫头鹰棚屋',en:'The Owlery',category:'北侧山丘 / 独立塔楼',material:'风化石 · 深色瓦顶',feature:'山丘上的开放式圆塔',desc:'远离主城堡的棚屋立在后方独立山丘上，与禁林和球场共同构成城堡的北侧背景。'});
catalog.push(...[
['hogsmeade','霍格莫德村','Hogsmeade','沿弯曲主街展开的雪顶村庄。按用户地图安排在城堡西南、黑湖另一端，以西岸山路连接校地。街区布局为原创补全。'],
['broomsticks','三把扫帚','The Three Broomsticks','霍格莫德热闹而温暖的酒吧，由罗斯默塔女士经营。'],
['honeydukes','蜂蜜公爵','Honeydukes','出售魔法糖果的糖果店，地下室有通往霍格沃茨的秘密通道。'],
['zonkos','佐科笑话店','Zonko’s Joke Shop','深受学生欢迎的魔法笑话商店。'],
['hogshead','猪头酒吧','The Hog’s Head','位于村中的另一间酒吧，安排在偏静的小巷。'],
['shack','尖叫棚屋','The Shrieking Shack','村庄边缘废弃的旧屋，封板窗和暗色立面与主街形成对比。']
].map(([id,name,en,desc])=>({id,name,en,desc,category:'霍格莫德 / 雪中村落',material:'石墙 · 木构 · 覆雪板岩',feature:'陡坡山墙 · 高烟囱 · 凸出橱窗'})));
export function createCastle(scene){const roots=new Map();for(const info of catalog){const g=new T.Group();g.name=info.id;g.userData.info=info;roots.set(info.id,g);}
let g=roots.get('central');box(g,12,23,12,0,11.5,0);for(let h of [1,8,16,23]){box(g,12.6,.45,12.6,0,h,0,materials.trim);box(g,12.7,.1,12.7,0,h+.28,0,materials.snow);}for(let a=0;a<4;a++){const face=new T.Group();face.rotation.y=a*Math.PI/2;g.add(face);for(let x of [-4,0,4]){windowArch(face,2.2,5.6,x,17,6.04);windowArch(face,1.4,4,x,10,6.04);windowArch(face,1.7,5,x,2,6.04);}for(let x of [-5.8,-2,2,5.8]){box(face,.55,24,1.0,x,12,6.05);box(face,.7,.12,1.2,x,24.1,6.05,materials.snow);}for(let x of [-4.8,-2.4,0,2.4,4.8])windowArch(face,1.85,2.2,x,7.6,6.65,0,false);}
cyl(g,6.9,6,0,26,0,materials.stone,12);ring(g,7.2,29,0,0);roof(g,7.8,24,0,29,0,24);for(const [x,z]of [[-6,-6],[6,-6],[-6,6],[6,6]])roundTower(g,x,z,1.6,26,10);for(let a=0;a<4;a++){const dorm=new T.Group();dorm.rotation.y=a*Math.PI/2;g.add(dorm);box(dorm,2.6,5,2.5,0,33,5.1);windowArch(dorm,1.6,3.6,0,30.6,6.4);gable(dorm,3.2,3.2,3,0,35.5,5.2);}
g=roots.get('astronomy');roundTower(g,-15,-7,5.1,34,24);for(let a=0;a<16;a++){const t=a*Math.PI/8;box(g,.5,2,.5,-15+Math.sin(t)*5.25,32.2,-7+Math.cos(t)*5.25,materials.trim);}roundTower(g,-11,-15,1.6,24,13);hall(g,-11,-8,4,17,13);
// Roof dormers and the corbelled crown follow the supplied tower elevation.
for(let row=0;row<3;row++)for(let i=0;i<12;i++){const a=(i+(row%2)*.5)/12*Math.PI*2,y=37+row*5.4,r=5.85*(1-(y-34)/24),dorm=new T.Group();dorm.position.set(-15+Math.sin(a)*r,y,-7+Math.cos(a)*r);dorm.rotation.y=a;g.add(dorm);box(dorm,.7,1.25,.65,0,.45,0);windowArch(dorm,.43,.85,0,.03,.34,0,false);gable(dorm,.92,.9,.7,0,1.05,0);}
for(let i=0;i<32;i++){const a=i/32*Math.PI*2;for(let tier=0;tier<3;tier++){const r=5.1+tier*.15,b=box(g,.32,.3,.5,-15+Math.sin(a)*r,32.6+tier*.32,-7+Math.cos(a)*r,materials.trim);b.rotation.y=a;}}
ring(g,5.62,33.65,-15,-7);ring(g,5.48,30.8,-15,-7);
g=roots.get('bell');const bx=17,bz=-6;box(g,7.5,36,8,bx,18,bz);for(let y of [2,19,31,36,43]){box(g,8.2,.35,8.7,bx,y,bz,materials.trim);box(g,8.3,.09,8.8,bx,y+.22,bz,materials.snow);}for(let side=0;side<4;side++){const f=new T.Group();f.position.set(bx,0,bz);f.rotation.y=side*Math.PI/2;g.add(f);for(let x of [-3.5,3.5])box(f,.65,43,.8,x,21.5,4);windowArch(f,.75,5,0,25,4.02,false);for(let x of [-2.4,0,2.4]){windowArch(f,1.85,5.7,x,36.8,4.12,0,null);box(f,.35,7,.45,x+1.15,39.5,4.2,materials.trim);}box(f,8,1,1,0,43,4);}
const clockFace=new T.MeshStandardMaterial({color:0xc0bda8,roughness:.65});
for(let side=0;side<4;side++){const face=new T.Group();face.position.set(bx,32.8,bz);face.rotation.y=side*Math.PI/2;g.add(face);mesh(face,new T.CircleGeometry(1.95,64),clockFace,0,0,4.46);mesh(face,new T.TorusGeometry(2.03,.12,8,64),materials.trim,0,0,4.49);for(let i=0;i<12;i++){const a=i/12*Math.PI*2,tick=box(face,.075,.23,.045,Math.sin(a)*1.65,Math.cos(a)*1.65,4.51,materials.dark);tick.rotation.z=-a;}rod(face,new T.Vector3(0,0,4.55),new T.Vector3(-.88,.52,4.55),.07,materials.dark);rod(face,new T.Vector3(0,0,4.56),new T.Vector3(.54,1.29,4.56),.045,materials.dark);mesh(face,new T.SphereGeometry(.13,8,8),materials.gold,0,0,4.56);}
cyl(g,1.2,1.5,bx,39,bz,materials.gold,20,.5);gable(g,8.5,9,14,bx,43,bz);for(let x of [bx-3.8,bx+3.8])for(let z of [bz-4,bz+4])roundTower(g,x,z,.63,44,7);
g=roots.get('hall');hall(g,-23,4,10,26,13);gable(g,11,5,8,-23,13,15);windowArch(g,3.8,8,-23,3,17.54);roundTower(g,-27,9,1.5,16,8);roundTower(g,-18,13,2.6,18,11);
for(const side of [-1,1])for(let z=-6;z<16;z+=3.4){const dorm=new T.Group();dorm.position.set(-23+side*3.2,15.1,z);dorm.rotation.y=side*Math.PI/2;g.add(dorm);box(dorm,.8,1.35,1,0,.6,0);windowArch(dorm,.5,1.05,0,.1,.52,0,false);gable(dorm,1.15,1.3,1,0,1.3,0);roof(g,.23,1.5,-23+side*5.4,14.2,z,6);}
g=roots.get('east');hall(g,25,10,8,20,16);roundTower(g,25,10,4.1,20,24);for(let x of [21,29])for(let z of [3,17])roundTower(g,x,z,.95,22,12);
g=roots.get('courtyard');box(g,32,.8,16,-1,.4,16,materials.stone);box(g,32,.12,16,-1,.88,16,materials.snow);for(let z of [9,23]){box(g,33,.5,2,-1,6,z);box(g,33,.1,2.1,-1,6.3,z,materials.snow);for(let x=-17;x<16;x+=2.4){box(g,.45,6,1.4,x,3,z);const arch=archShape(1.9,2);const points=arch.getPoints(18);for(let i=0;i<points.length-2;i++){if(points[i].y>.1&&points[i+1].y>.1)rod(g,new T.Vector3(x+1.2+points[i].x,3.5+points[i].y,z+.72),new T.Vector3(x+1.2+points[i+1].x,3.5+points[i+1].y,z+.72),.11);}box(g,.3,1.5,.3,x,7.1,z,materials.trim);roof(g,.22,1.1,x,7.9,z,6);}}hall(g,10,16,5,13,7);
for(const side of [-17,15]){box(g,2,.35,14,side,6,16,materials.trim);gable(g,2.9,15,1.8,side,6.2,16);for(let z=9;z<=23;z+=2.8){box(g,.65,6,.65,side,3,z);if(z<22)windowArch(g,2.1,3.4,side,1.8,z+1.4,Math.PI/2,null);}}
g=roots.get('gate');box(g,10,8,7,0,4,26);windowArch(g,4,6,0,.1,29.53,0,false);gable(g,10,8,5,0,8,26);for(let x of [-5,5])roundTower(g,x,27,1.6,12,8);
buildGrounds(roots);buildHogsmeade(roots);
for(const [id,root]of roots){optimize(root);if(placements[id])root.position.set(...placements[id]);if(id==='quidditch')addPitchFlags(root);root.userData.info=catalog.find(c=>c.id===id);root.name=id;scene.add(root);}return roots;}
function addPitchFlags(root){
  const time={value:0},colors=[0x7c2934,0x275549,0xb49736,0x304f7a],[qx,qy,qz]=grounds.quidditch;
  for(let i=0;i<12;i++){const a=i/12*Math.PI*2,h=18+(i%3===0?2:0),material=new T.MeshStandardMaterial({color:colors[i%4],roughness:1,side:T.DoubleSide});
    material.onBeforeCompile=shader=>{shader.uniforms.flagTime=time;shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nuniform float flagTime;').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.z+=sin(uv.x*7.-flagTime*2.6+float('+i+'))*.28*uv.x;transformed.y+=sin(uv.x*5.-flagTime*1.8)*.08*uv.x;');};
    const geo=new T.PlaneGeometry(3.2,1.2,14,4);geo.translate(1.6,0,0);const flag=mesh(root,geo,material,qx+Math.cos(a)*26,qy+h+10.2,qz+Math.sin(a)*37);flag.castShadow=false;flag.userData.originalEmissive=material.emissive.clone();flag.userData.originalIntensity=material.emissiveIntensity;
  }
  root.userData.update=t=>time.value=t;
}
function buildGrounds(roots){
  let g=roots.get('bridge');const {start,end}=grounds.bridge,length=end[0]-start[0],middle=(start[0]+end[0])/2,z=start[2];
  box(g,length,1,5,middle,.35,z);box(g,length,.12,5.1,middle,.91,z,materials.snow);
  for(const side of [-1,1]){
    box(g,length,.7,.45,middle,1.35,z+side*2.3);box(g,length,.12,.55,middle,1.75,z+side*2.3,materials.snow);
    for(let i=0;i<=4;i++){const x=start[0]+length*i/4;box(g,1.4,35,1.4,x,-17.5,z+side*1.8);box(g,1.8,.45,1.8,x,-6,z+side*1.8,materials.trim);}
    for(let i=0;i<4;i++){const cx=start[0]+length*(i+.5)/4,arc=new T.EllipseCurve(cx,-5.6,length/8-.4,5,0,Math.PI).getPoints(24);for(let j=1;j<arc.length;j++)rod(g,new T.Vector3(arc[j-1].x,arc[j-1].y,z+side*1.8),new T.Vector3(arc[j].x,arc[j].y,z+side*1.8),.55,materials.stone);}
  }
  g=roots.get('raven');roundTower(g,grounds.ravenclaw[0],grounds.ravenclaw[2],4.1,35,18);hall(g,-43,-30,7,14,10);
  g=roots.get('library');
  for(const [ax,az,bx,bz]of [[-50,-12,-50,16],[-50,16,-40,26],[-40,26,-36,26],[-32,26,-14,18],[20,25,28,33],[44,33,52,25],[52,-25,52,25]]){
    const length=Math.hypot(bx-ax,bz-az),wall=new T.Group();wall.position.set((ax+bx)/2,0,(az+bz)/2);wall.rotation.y=Math.atan2(bx-ax,bz-az);g.add(wall);
    box(wall,1.5,3,length,0,1.5,0);box(wall,1.7,.14,length,0,3.1,0,materials.snow);for(let z=-length/2;z<=length/2;z+=2.6){box(wall,1.5,.9,1.2,0,3.5,z);box(wall,1.6,.1,1.3,0,4,z,materials.snow);}
  }
  hall(g,21,-22,8,20,14);hall(g,42,-18,9,24,12);
  const connecting=new T.Group();hall(connecting,0,0,8,62,15);connecting.rotation.y=Math.PI/2;connecting.position.set(-11,0,-19);g.add(connecting);
  const rear=new T.Group();hall(rear,0,0,7,25,9);rear.rotation.y=Math.PI/2;rear.position.set(35,0,-32);g.add(rear);
  // These wings overlap the receiving walls, so towers belong to a connected complex.
  hall(g,-38,-8,7,20,10); // Ravenclaw tower to the Great Hall's northern end.
  hall(g,-23,-10,7,16,14); // Staircase tower to the long northern teaching wing.
  hall(g,19,5,6,16,11); // Central tower into the courtyard's northern arcade.
  hall(g,42,-4,8,14,12); // Close the gap between the library and eastern tower.
  hall(g,48,23,6,9,9); // Eastern tower into the front courtyard range.
  hall(g,36,28,6,8,6); // Gatehouse vestibule meets the front arcade.
  const westernGallery=new T.Group();hall(westernGallery,0,0,4.8,23,6.5);westernGallery.rotation.y=Math.PI/2;westernGallery.position.set(-18.5,0,19);g.add(westernGallery);
  // Masonry foundations meet the sloping ground underneath every connecting range.
  for(const[x,z,w,d]of [[-11,-19,62,8],[-38,-8,7,20],[-23,-10,7,16],[19,5,6,16],[42,-4,8,14],[48,23,6,9],[36,28,6,8],[-18.5,19,23,4.8],[21,-22,8,20],[42,-18,9,24],[35,-32,25,7]]){
    let bottom=-.5;for(let xx=x-w/2;xx<=x+w/2;xx+=1)for(let zz=z-d/2;zz<=z+d/2;zz+=1)bottom=Math.min(bottom,terrainHeight(xx,zz)-.3);
    box(g,w,-bottom,d,x,bottom/2,z);
  }
  // Set the bridge entrance into the gallery's end wall.
  windowArch(g,2.8,4.8,-6.95,.95,19,Math.PI/2,false);
  g=roots.get('boathouse');const [bx,by,bz]=grounds.boathouse;
  box(g,17,1,19,bx,by-.5,bz);box(g,17.2,.12,19.2,bx,by+.06,bz,materials.snow);
  box(g,.8,8,9,bx-5,by+4,bz+1);box(g,.8,3.2,4,bx-5,by+6.4,bz-5.5);box(g,.8,8,13,bx+5,by+4,bz-1);box(g,10,8,.8,bx,by+4,bz-7.5);
  gable(g,12,16,7,bx,by+8,bz-1);windowArch(g,7.8,7.3,bx,by+.2,bz+5.5,0,null);
  for(const sx of [-5,5]){box(g,.7,9,.8,bx+sx,by+4.5,bz+5.5);roof(g,.65,3.2,bx+sx,by+9,bz+5.5,8);}
  windowArch(g,2.2,4.2,bx,by+8.2,bz+7.05,0,true);
  for(const sx of [-6.5,6.5]){box(g,2,1,14,bx+sx,by-.1,bz+15,materials.wood);for(let k=0;k<7;k++)box(g,2.1,.08,.15,bx+sx,by+.45,bz+9+k*2,materials.trim);for(let k=0;k<3;k++)cyl(g,.17,4,bx+sx,by-1,bz+9+k*6,materials.wood,8);}
  for(const sx of [-6.5,6.5])for(let k=0;k<40;k++){const z=bz+8.2+k*.34;box(g,1.94,.065,.3,bx+sx,by+.44+Math.sin(k*7)*.008,z,materials.wood);for(const side of [-.72,.72])cyl(g,.035,.014,bx+sx+side,by+.48,z,materials.trim,6);}
  for(let i=0;i<3;i++){const coil=mesh(g,new T.TorusGeometry(.25+i*.06,.025,5,24),materials.wood,bx-6.4,by+.55,bz+17);coil.rotation.x=Math.PI/2;}
  for(const side of [-1,1])for(let i=0;i<23;i++){const cap=mesh(g,new T.SphereGeometry(1,7,5),materials.snow,bx+side*6.05,by+8.06,bz-8+i*.7);cap.scale.set(.16+rand()*.13,.07+rand()*.09,.3+rand()*.2);}
  const hullMat=new T.MeshStandardMaterial({color:0x513b29,roughness:.85,side:T.DoubleSide});
  for(let i=0;i<3;i++){const boat=new T.Group();boat.position.set(bx-3+i*3,by-.6,bz+12+i%2*4);g.add(boat);const hull=new T.SphereGeometry(1,16,10,0,Math.PI*2,Math.PI/2,Math.PI/2);hull.scale(.95,.65,2.4);mesh(boat,hull,hullMat);for(const zz of [-1,0,1])box(boat,1.6,.13,.35,0,-.12,zz,materials.wood);}
  // Switchbacks follow the cliff, from the Great Hall terrace to the boat landing.
  const route=castleStairs;
  for(let j=1;j<route.length;j++){
    const a=new T.Vector3(...route[j-1]),b=new T.Vector3(...route[j]),dx=b.x-a.x,dz=b.z-a.z,n=Math.ceil((a.y-b.y)/.27),angle=Math.atan2(dx,dz),side=new T.Vector3(Math.cos(angle),0,-Math.sin(angle));
    for(let i=0;i<n;i++){const p=a.clone().lerp(b,(i+.5)/n);const step=box(g,2.3,1.15,Math.hypot(dx,dz)/n+.1,p.x,p.y-.55,p.z,materials.stone);step.rotation.y=angle;box(g,2.3,.06,Math.hypot(dx,dz)/n+.12,p.x,p.y+.05,p.z,materials.snow).rotation.y=angle;}
    for(const s of [-1,1]){const aa=a.clone().addScaledVector(side,s*1.2),bb=b.clone().addScaledVector(side,s*1.2);aa.y+=.9;bb.y+=.9;rod(g,aa,bb,.09);for(let k=0;k<=5;k++){const p=aa.clone().lerp(bb,k/5);box(g,.16,1.1,.16,p.x,p.y-.5,p.z);}}
    box(g,3,1.2,3,b.x,b.y-.6,b.z,materials.stone);
  }
  g=roots.get('quidditch');const [qx,qy,qz]=grounds.quidditch;
  const turfCanvas=document.createElement('canvas');turfCanvas.width=turfCanvas.height=512;const tc=turfCanvas.getContext('2d');tc.fillStyle='#526c33';tc.fillRect(0,0,512,512);for(let i=0;i<12;i++){tc.fillStyle=i%2?'#718748':'#627b3e';tc.fillRect(0,i*512/12,512,512/12);}for(let i=0;i<45000;i++){tc.fillStyle=rand()>.5?'#e0c87822':'#172d222b';tc.fillRect(rand()*512,rand()*512,.6+rand()*1.3,1+rand()*3);}
  const turfTex=new T.CanvasTexture(turfCanvas);turfTex.colorSpace=T.SRGBColorSpace;turfTex.anisotropy=8;
  const turf=new T.MeshStandardMaterial({map:turfTex,roughness:1});const field=mesh(g,new T.CircleGeometry(1,100),turf,qx,qy+.05,qz);field.rotation.x=-Math.PI/2;field.scale.set(18,29,1);
  function ellipse(rx,rz,y,mat,r=.075,from=0,to=Math.PI*2){let prev;for(let i=0;i<=100;i++){const a=from+(to-from)*i/100,p=new T.Vector3(qx+Math.cos(a)*rx,y,qz+Math.sin(a)*rz);if(prev)rod(g,prev,p,r,mat);prev=p;}}
  ellipse(17,28,qy+.13,materials.snow);ellipse(5,5,qy+.15,materials.snow);rod(g,new T.Vector3(qx-17,qy+.15,qz),new T.Vector3(qx+17,qy+.15,qz),.075,materials.snow);
  for(const end of [-1,1]){const curve=new T.EllipseCurve(0,end*23,7,4,end===1?Math.PI:0,end===1?Math.PI*2:Math.PI).getPoints(36);for(let i=1;i<curve.length;i++)rod(g,new T.Vector3(qx+curve[i-1].x,qy+.15,qz+curve[i-1].y),new T.Vector3(qx+curve[i].x,qy+.15,qz+curve[i].y),.07,materials.snow);}
  const houseColors=[['#7c2934','#c7a454'],['#275549','#b7c5b6'],['#b49736','#292925'],['#304f7a','#c5d0d8']];
  const cloth=houseColors.map(([color,light])=>{
    const canvas=document.createElement('canvas');canvas.width=256;canvas.height=1024;const c=canvas.getContext('2d');
    for(let row=0;row<10;row++)for(let col=0;col<2;col++){const x=col*128,y=row*102.4;c.fillStyle=(row+col)%2?color:light;c.fillRect(x,y,128,103);c.strokeStyle=(row+col)%2?light:color;c.lineWidth=2;c.beginPath();c.moveTo(x+46,y+27);c.lineTo(x+82,y+27);c.lineTo(x+79,y+61);c.lineTo(x+64,y+78);c.lineTo(x+49,y+61);c.closePath();c.stroke();c.beginPath();c.moveTo(x+64,y+34);c.lineTo(x+64,y+62);c.moveTo(x+54,y+46);c.lineTo(x+74,y+46);c.stroke();}
    for(let i=0;i<16000;i++){c.fillStyle=rand()>.5?'#eee2c018':'#17171922';c.fillRect(rand()*256,rand()*1024,1,2);}
    const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8;return new T.MeshStandardMaterial({map,roughness:.98});
  });
  const houseMats=houseColors.map(([color])=>new T.MeshStandardMaterial({color,roughness:.9}));
  const seatMat=new T.MeshStandardMaterial({color:0x514034,roughness:.95}),frameMat=new T.MeshStandardMaterial({color:0x302a24,roughness:.92});
  function tier(rx,rz,width,height,y){const shape=new T.Shape();shape.absellipse(0,0,rx,rz,0,Math.PI*2,false);const hole=new T.Path();hole.absellipse(0,0,rx-width,rz-width,0,Math.PI*2,true);shape.holes.push(hole);const geo=new T.ExtrudeGeometry(shape,{depth:height,bevelEnabled:false,curveSegments:90});geo.rotateX(-Math.PI/2);mesh(g,geo,seatMat,qx,y,qz);}
  // A continuous bowl of raised wooden seating joins all twelve house pavilions.
  tier(27,38,8,.65,qy+.1);
  for(let row=0;row<10;row++)tier(19.8+row*.72,30.8+row*.72,.75,.46,qy+.6+row*.49);
  ellipse(27.1,38.1,qy+6.2,frameMat,.12);ellipse(19.2,30.2,qy+2,frameMat,.1);
  for(let i=0;i<72;i++){const a=i/72*Math.PI*2,x=qx+Math.cos(a)*27,z=qz+Math.sin(a)*38;box(g,.17,6,.17,x,qy+3,z,frameMat);const panel=box(g,2.1,3,.08,qx+Math.cos(a)*19.1,qy+1.55,qz+Math.sin(a)*30.1,cloth[Math.floor(i/18)]);panel.rotation.y=-a+Math.PI/2;}
  for(let i=0;i<12;i++){
    const a=i/12*Math.PI*2,x=qx+Math.cos(a)*26,z=qz+Math.sin(a)*37,m=cloth[i%4],h=18+(i%3===0?2:0);box(g,3.1,h,3.1,x,qy+h/2,z,m);
    for(const dx of [-1.58,1.58])for(const dz of [-1.58,1.58])box(g,.16,h+.2,.16,x+dx,qy+h/2,z+dz,frameMat);
    for(let y=3;y<h;y+=3)box(g,3.3,.14,3.3,x,qy+y,z,frameMat);
    box(g,4.7,.5,4.7,x,qy+h,z,frameMat);box(g,4.9,.12,4.9,x,qy+h+.28,z,materials.trim);
    for(const dx of [-1.9,1.9])for(const dz of [-1.9,1.9])box(g,.23,3.1,.23,x+dx,qy+h+1.8,z+dz,frameMat);
    for(let face=0;face<4;face++){const f=new T.Group();f.position.set(x,qy+h,z);f.rotation.y=face*Math.PI/2;g.add(f);box(f,3.8,.65,.18,0,.7,2,frameMat);for(const xx of [-1.5,-.75,0,.75,1.5])box(f,.09,.7,.12,xx,1.05,2,materials.trim);}
    const corners=[[-2.8,-2.8],[2.8,-2.8],[2.8,2.8],[-2.8,2.8]];
    for(let j=0;j<4;j++){const p=corners[j],n=corners[(j+1)%4],geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute([x+p[0],qy+h+3.2,z+p[1],x,qy+h+8,z,x+n[0],qy+h+3.2,z+n[1]],3));geo.computeVertexNormals();mesh(g,geo,j%2?houseMats[i%4]:new T.MeshStandardMaterial({color:houseColors[i%4][1],roughness:.9,side:T.DoubleSide}));}
    rod(g,new T.Vector3(x,qy+h+7,z),new T.Vector3(x,qy+h+11,z),.055,materials.gold);
  }
  for(const end of [-1,1])for(let i=-1;i<=1;i++){const x=qx+i*4.5,y=qy+[11,15,12.5][i+1],z=qz+end*22;rod(g,new T.Vector3(x,qy,z),new T.Vector3(x,y-1.6,z),.14,materials.gold);mesh(g,new T.TorusGeometry(1.65,.14,10,40),materials.gold,x,y,z);cyl(g,.35,.3,x,qy+.15,z,materials.gold,12);}
  // Small seated silhouettes give the terraces scale without obscuring their structure.
  const crowdMats=[0x443939,0x253d37,0x3a4256,0x6c5838,0x71615a].map(color=>new T.MeshStandardMaterial({color,roughness:1}));const headMat=new T.MeshStandardMaterial({color:0x9b8370,roughness:1});
  for(let i=0;i<280;i++){const row=1+Math.floor(rand()*8),a=rand()*Math.PI*2;if(Math.abs(Math.sin(a*12))<.16)continue;const x=qx+Math.cos(a)*(19.8+row*.72),z=qz+Math.sin(a)*(30.8+row*.72),y=qy+1.1+row*.49;mesh(g,new T.ConeGeometry(.19,.65,5),crowdMats[i%5],x,y+.28,z);mesh(g,new T.SphereGeometry(.17,6,5),headMat,x,y+.72,z);}
  // Two gate pavilions and radial stairs provide visible routes into the seating bowl.
  for(const side of [-1,1]){const x=qx+side*30;box(g,5,5,7,x,qy+2.5,qz);gable(g,6,8,3,x,qy+5,qz);windowArch(g,2.7,4.2,x,qy,qz+3.54,0,false);for(let k=0;k<11;k++){box(g,2.2,.5,1,x-side*k*.53,qy+.25+k*.47,qz+5,seatMat);}}
  g=roots.get('hagrid');const [hx,hy,hz]=grounds.hagrid;
  const hutStone=new T.MeshStandardMaterial({color:0x8a8980,map:stoneTex,roughness:1,bumpMap:stoneTex,bumpScale:.22});
  const hut=cyl(g,3.8,2.85,hx,hy+1.425,hz,hutStone,32);hut.scale.z=.86;
  for(let row=0;row<8;row++)for(let i=0;i<24;i++){const a=(i+(row%2)*.5)/24*Math.PI*2;const block=box(g,.86,.31,.19,hx+Math.sin(a)*3.77,hy+.2+row*.35,hz+Math.cos(a)*3.25,hutStone);block.rotation.y=a;}
  const roofCanvas=document.createElement('canvas');roofCanvas.width=roofCanvas.height=512;const hc=roofCanvas.getContext('2d');hc.fillStyle='#554c3d';hc.fillRect(0,0,512,512);for(let i=0;i<14000;i++){const v=50+rand()*65;hc.strokeStyle=`rgba(${v+15},${v+8},${v},.55)`;hc.beginPath();const x=rand()*512,y=rand()*512;hc.moveTo(x,y);hc.lineTo(x+rand()*2,y+8+rand()*42);hc.stroke();}const hutRoofTex=new T.CanvasTexture(roofCanvas);hutRoofTex.colorSpace=T.SRGBColorSpace;hutRoofTex.anisotropy=8;
  const hutRoof=new T.MeshStandardMaterial({map:hutRoofTex,bumpMap:hutRoofTex,bumpScale:.09,roughness:1});
  for(let row=0;row<8;row++){const r=4.25-row*.48,level=hy+2.8+row*.43;const layer=cyl(g,r,.5,hx,level+.25,hz,hutRoof,40,r-.55);layer.scale.z=.86;const rim=mesh(g,new T.TorusGeometry(r-.03,.035,4,60),materials.wood,hx,level,hz);rim.rotation.x=Math.PI/2;rim.scale.y=.86;}
  cyl(g,.16,.48,hx,hy+6.4,hz,materials.wood,8,.05);
  // Wide stone chimney rises from the rear-left roof slope.
  box(g,.95,5.3,1,hx-2.45,hy+2.65,hz-1.1,hutStone);box(g,1.25,.23,1.3,hx-2.45,hy+5.35,hz-1.1,materials.trim);box(g,.55,.04,.6,hx-2.45,hy+5.49,hz-1.1,materials.dark);
  const doorShape=new T.Shape();doorShape.moveTo(-.63,0);doorShape.lineTo(-.63,1.52);doorShape.absarc(0,1.52,.63,Math.PI,0,true);doorShape.lineTo(.63,0);doorShape.closePath();mesh(g,new T.ShapeGeometry(doorShape,20),materials.wood,hx,hy+.18,hz+3.52);
  for(const dx of [-.81,.81])box(g,.28,1.75,.38,hx+dx,hy+1.03,hz+3.5,hutStone);
  for(let i=0;i<11;i++){const a=i/10*Math.PI;const block=box(g,.25,.32,.4,hx+Math.cos(a)*.79,hy+1.7+Math.sin(a)*.79,hz+3.5,hutStone);block.rotation.z=a-Math.PI/2;}
  for(let i=-3;i<=3;i++)box(g,.018,1.75,.025,hx+i*.16,hy+1.09,hz+3.55,materials.dark);
  for(const y of [.65,1.5]){box(g,.34,.06,.045,hx+.35,hy+y,hz+3.6,materials.gold);cyl(g,.035,.1,hx+.51,hy+y,hz+3.61,materials.gold,6);}
  mesh(g,new T.TorusGeometry(.1,.022,6,16),materials.gold,hx-.35,hy+1.1,hz+3.63);
  for(let i=0;i<3;i++)box(g,2.15,.18,.65,hx,hy+.07-i*.13,hz+3.55+i*.5,hutStone);
  for(const side of [-1,1]){const x=hx+side*2.2,z=hz+2.77;box(g,.85,.95,.12,x,hy+1.55,z,materials.glass);for(const dx of [-.5,.5])box(g,.13,1.22,.22,x+dx,hy+1.55,z+.05,materials.wood);for(const dy of [-.55,.55])box(g,1.12,.14,.24,x,hy+1.55+dy,z+.05,materials.wood);box(g,.06,1,.15,x,hy+1.55,z+.14,materials.wood);box(g,1,.06,.15,x,hy+1.55,z+.14,materials.wood);box(g,1.3,.15,.42,x,hy+.93,z+.05,hutStone);}
  // A low porch hood and stacked firewood complete the entrance silhouette.
  gable(g,2.05,1.3,.85,hx,hy+2.58,hz+3.3);
  for(let row=0;row<3;row++)for(let i=0;i<4-row;i++){const log=cyl(g,.12,1.15,hx+2.8+i*.22,hy+.15+row*.23,hz+3.2,materials.wood,7);log.rotation.z=Math.PI/2;}
  const gardenMat=new T.MeshStandardMaterial({color:0x342e24,roughness:1}),pumpkinMat=new T.MeshStandardMaterial({color:0xa25325,roughness:.85});box(g,13,.22,10,hx-10,hy-.1,hz+2,gardenMat);
  for(let i=0;i<18;i++){const x=hx-15+rand()*10,z=hz-2+rand()*8;const p=mesh(g,new T.SphereGeometry(.55+rand()*.25,9,7),pumpkinMat,x,hy+.4,z);p.scale.y=.78;cyl(g,.07,.3,x,hy+.9,z,materials.wood,5);}
  for(let x=hx-17;x<=hx-3;x+=2)for(const z of [hz-3,hz+7])box(g,.13,1.4,.13,x,hy+.7,z,materials.wood);
  for(const z of [hz-3,hz+7])box(g,14,.1,.1,hx-10,hy+1,z,materials.wood);
  g=roots.get('owlery');const [ox,oy,oz]=grounds.owlery;roundTower(g,ox,oz,3.5,17,10,oy);for(let i=0;i<8;i++){const a=i/8*Math.PI*2;windowArch(g,1.2,3,ox+Math.sin(a)*3.55,oy+11,oz+Math.cos(a)*3.55,a,false);}
}

export function createLandscape(scene){const land=new T.Group();land.name='landscape';scene.add(land);
const groundGeo=new T.PlaneGeometry(1100,1100,440,440);groundGeo.rotateX(-Math.PI/2);const gp=groundGeo.attributes.position,cols=[];
for(let i=0;i<gp.count;i++){const x=gp.getX(i),z=gp.getZ(i);const h=terrainHeight(x,z);gp.setY(i,h);if(h< -2&&h>lake.level-4&&Math.hypot(x,z)<125){gp.setX(i,x+Math.sin(h*.8+x*.25)*.8);gp.setZ(i,z+Math.sin(h*.7+z*.35)*.8);}const n=noise(x*.12,z*.12);cols.push(.61+n*.14,.66+n*.13,.70+n*.12);}
groundGeo.computeVertexNormals();const gn=groundGeo.attributes.normal;
for(let i=0;i<gn.count;i++){const slope=gn.getY(i),y=gp.getY(i),x=gp.getX(i),z=gp.getZ(i);if(slope<.79||y<lake.level+.4||(slope<.95&&((y+noise(x*.1,z*.1)*4)%7)<1.6)){cols[i*3]*=.23;cols[i*3+1]*=.25;cols[i*3+2]*=.27;}if(y< -1.7&&y>lake.level-4&&Math.hypot(x,z)<125){const strata=.045+noise(x*.23,z*.21)*.05+noise(x*.49+y*.32,z*.39-y*.21)*.025;cols[i*3]=strata*.86;cols[i*3+1]=strata;cols[i*3+2]=strata*1.08;}}
groundGeo.setAttribute('color',new T.Float32BufferAttribute(cols,3));
const groundMaterial=new T.MeshStandardMaterial({vertexColors:true,roughness:1});groundMaterial.onBeforeCompile=shader=>{
shader.vertexShader=shader.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 groundPosition;').replace('#include <begin_vertex>','#include <begin_vertex>\ngroundPosition=position;');
shader.fragmentShader=shader.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 groundPosition;').replace('#include <color_fragment>','#include <color_fragment>\nfloat grain=fract(sin(dot(floor(groundPosition*7.),vec3(127.1,73.2,311.7)))*43758.5453);float fracture=sin(groundPosition.y*1.6+sin(groundPosition.x*.17+groundPosition.z*.24)*4.+sin(groundPosition.z*.47)*2.);diffuseColor.rgb*=.88+grain*.18+fracture*.025;');};mesh(land,groundGeo,groundMaterial);
// Horizontal rock strata break up the cliffs without a circular pedestal or snow cap.
const rock=new T.MeshStandardMaterial({color:0x48535a,roughness:1,flatShading:true});
for(let i=0;i<210;i++){const x=-70+rand()*140,z=8+rand()*38,h=terrainHeight(x,z);if(h>-2||h<lake.level-4||stairDistance(x,z)<5)continue;const r=mesh(land,new T.IcosahedronGeometry(1,0),rock,x,h-1,z);r.scale.set(1.3+rand()*3.5,1.1+rand()*3.2,1.2+rand()*2.5);r.rotation.set(rand()*.8,rand()*6,rand()*.7);}
const treeParts=[],snowParts=[];for(let layer=0;layer<4;layer++){const tg=new T.ConeGeometry(1.3-layer*.25,2.4-layer*.25,8);tg.translate(0,1+layer*.85,0);treeParts.push(tg.toNonIndexed());const sg=new T.ConeGeometry((1.3-layer*.25)*.84,1.65-layer*.16,8);sg.translate(0,1.45+layer*.84,0);snowParts.push(sg.toNonIndexed());}
const count=2000,trees=new T.InstancedMesh(mergeGeometries(treeParts),new T.MeshStandardMaterial({color:0x2b4340,roughness:1}),count),snowTrees=new T.InstancedMesh(mergeGeometries(snowParts),materials.snow,count),dummy=new T.Object3D();
const firGeo=new T.ConeGeometry(1.55,6,14,16);const fp=firGeo.attributes.position;for(let j=0;j<fp.count;j++){const y=fp.getY(j),a=Math.atan2(fp.getZ(j),fp.getX(j)),branch=1+.16*Math.sin(y*7.8)+.12*Math.sin(a*7+y*3);fp.setXYZ(j,fp.getX(j)*branch,y+3,fp.getZ(j)*branch);}firGeo.computeVertexNormals();
const snowTips=[];for(let level=0;level<5;level++)for(let k=0;k<5;k++){const a=k/5*Math.PI*2+level*.8,y=.65+level*.98,r=1.4*(1-y/6);snowTips.push(Math.cos(a)*r,y,Math.sin(a)*r,Math.cos(a+.19)*(r+.28),y-.13,Math.sin(a+.19)*(r+.28),Math.cos(a-.19)*(r+.28),y-.13,Math.sin(a-.19)*(r+.28));}
const tipGeo=new T.BufferGeometry();tipGeo.setAttribute('position',new T.Float32BufferAttribute(snowTips,3));tipGeo.computeVertexNormals();const closeFirs=new T.InstancedMesh(firGeo,new T.MeshStandardMaterial({color:0x263e34,roughness:1}),650),closeSnow=new T.InstancedMesh(tipGeo,new T.MeshStandardMaterial({color:0xc8d4d5,side:T.DoubleSide,roughness:1}),650);closeFirs.castShadow=closeFirs.receiveShadow=true;land.add(closeFirs,closeSnow);
// Overlapping, tapered groves have no rectangular sampling boundary.
const normalPair=()=>{const r=Math.sqrt(-2*Math.log(1-rand())),a=rand()*Math.PI*2;return[Math.cos(a)*r,Math.sin(a)*r];};
for(let i=0;i<count;i++){let x,z,h;do{
  if(i<650){const [u,v]=normalPair(),grove=rand();const[cx,cz,sx,sz]=grove<.5?[-96,-76,23,19]:grove<.8?[-127,-96,27,24]:[-69,-99,19,28];x=cx+u*sx+v*7;z=cz+v*sz;}
  else if(i<1550){const[u,v]=normalPair();x=-150+u*54+v*17;z=-134+v*51;}
  else{const a=rand()*Math.PI*2,r=110+rand()*185;x=Math.cos(a)*r;z=Math.sin(a)*r;}
  h=terrainHeight(x,z);
}while(Math.hypot((x+202)/62,(z-250)/58)<1||h<lake.level+1||Math.hypot((x-102)/40,(z+40)/51)<1||Math.hypot((x+88)/24,(z+33)/18)<1||Math.hypot(x+20,z+91)<10||(x>-63&&x<65&&z>-45&&z<42)||(x>-87&&x<-42&&Math.abs(z+29)<2.7));
const core=Math.exp(-((x+96)**2/2200+(z+80)**2/1500));
const scale=i<650?.7+core*1.4+rand()*(.7+core*.5):.65+rand()*1.45;
dummy.position.set(x,h,z);dummy.scale.setScalar(scale);dummy.rotation.y=rand()*6.28;dummy.updateMatrix();if(i<650){closeFirs.setMatrixAt(i,dummy.matrix);closeSnow.setMatrixAt(i,dummy.matrix);dummy.scale.setScalar(0);dummy.updateMatrix();}trees.setMatrixAt(i,dummy.matrix);snowTrees.setMatrixAt(i,dummy.matrix);}trees.castShadow=trees.receiveShadow=true;land.add(trees,snowTrees);
// Paths connect the northern grounds; they follow the sampled terrain instead of floating.
for(const route of [[[-45,-27],[-64,-29],[-83,-29]],[[43,-34],[70,-45],[80,-42]],[[18,-34],[2,-57],[-18,-84]]])for(let j=1;j<route.length;j++){
const [ax,az]=route[j-1],[bx,bz]=route[j],n=Math.ceil(Math.hypot(bx-ax,bz-az));for(let i=0;i<n;i++){const x=ax+(bx-ax)*(i+.5)/n,z=az+(bz-az)*(i+.5)/n;const path=box(land,2,.12,1.2,x,terrainHeight(x,z)+.1,z,materials.trim);path.rotation.y=Math.atan2(bx-ax,bz-az);}}
land.userData.lake=createBlackLake(land);return land;}
export function createBroom(scene){const g=new T.Group();const cloak=new T.MeshStandardMaterial({color:0x3a2335,roughness:.85});const skin=new T.MeshStandardMaterial({color:0xbba891,roughness:.9});rod(g,new T.Vector3(-1.8,0,0),new T.Vector3(1.7,.2,0),.06,materials.wood);cyl(g,.24,.8,-1.8,-.04,0,materials.wood,7,.1).rotation.z=Math.PI/2;mesh(g,new T.SphereGeometry(.19,10,10),skin,.15,1.15,0);const body=mesh(g,new T.ConeGeometry(.48,1.1,8),cloak,-.1,.55,0);body.rotation.z=-.3;rod(g,new T.Vector3(.15,.8,0),new T.Vector3(.8,.25,0),.065,cloak);for(let z of [-.17,.17]){rod(g,new T.Vector3(0,.15,z),new T.Vector3(.55,-.25,z),.09,cloak);rod(g,new T.Vector3(.55,-.25,z),new T.Vector3(.4,-.8,z),.065,materials.dark);}scene.add(g);return g;}

function buildHogsmeade(roots){
  const village=roots.get('hogsmeade');
  const facade=new T.MeshStandardMaterial({color:0x716c64,roughness:.95,map:stoneTex,bumpMap:stoneRelief,bumpScale:.2});
  const streetMat=new T.MeshStandardMaterial({color:0x87919a,roughness:.95});
  const green=new T.MeshStandardMaterial({color:0x385e4f,roughness:.8});
  function sign(g,label,w,x,y,z){const c=document.createElement('canvas');c.width=512;c.height=128;const ctx=c.getContext('2d');ctx.fillStyle='#20312d';ctx.fillRect(0,0,512,128);ctx.strokeStyle='#c7b38b';ctx.lineWidth=5;ctx.strokeRect(6,6,500,116);ctx.fillStyle='#f0ddaf';ctx.font='bold 38px serif';ctx.textAlign='center';ctx.fillText(label,256,79);const mat=new T.MeshStandardMaterial({map:new T.CanvasTexture(c),roughness:.8});mesh(g,new T.PlaneGeometry(w,w/4),mat,x,y,z);}
  function cottage(owner,x,z,w,d,h,rot,label,accent=materials.wood,shack=false){
    const g=new T.Group();g.position.set(x,-4,z);g.rotation.y=rot;owner.add(g);
    box(g,w,h,d,0,h/2,0,facade);box(g,w+.15,.3,d+.15,0,h*.52,0,materials.wood);
    const rise=w*(.95+(Math.sin(x)*.12));gable(g,w+.9,d+1,rise,0,h,0);
    // Thin independent snow sheets retain a dark slate border along the eaves.
    for(const side of [-1,1]){const slope=Math.hypot(w/2+.45,rise),snow=new T.Mesh(new T.PlaneGeometry(slope,d+.85),materials.snow);snow.position.set(side*(w/4+.225),h+rise/2+.18,0);snow.rotation.set(-Math.PI/2,side*Math.atan2(rise,w/2+.45),0);g.add(snow);}
    for(const x of [-w*.32,w*.32]){box(g,.16,h,.18,x,h/2,d/2+.07,materials.wood);for(const y of [1,h*.62])windowArch(g,1.35,2.3,x,y,d/2+.04,0,!shack);}
    for(const side of [-1,1])for(const zz of [-d*.25,d*.25])for(const yy of [1,h*.62])windowArch(g,.95,1.8,side*(w/2+.04),yy,zz,side*Math.PI/2,!shack);
    for(const xx of [-w*.25,w*.25])windowArch(g,1.1,2.1,xx,h*.62,-d/2-.04,Math.PI,!shack);
    windowArch(g,1.5,2.9,0,.1,d/2+.1,0,false);box(g,1.7,.25,.8,0,.1,d/2+.4);
    for(const xx of [-w*.24,w*.24]){box(g,1.5,2,1.3,xx,h+rise*.25,d/2-.1,facade);gable(g,2,1.8,1.7,xx,h+rise*.25+1,d/2);windowArch(g,.8,1.4,xx,h+rise*.25-.7,d/2+.62,0,!shack);}
    for(const side of [-1,1]){box(g,1,7,1.2,side*w*.33,h+rise*.52,side*d*.22);box(g,1.3,.35,1.5,side*w*.33,h+rise*.52+3.45,side*d*.22,materials.trim);}
    if(!shack){cyl(g,1.45,2.8,-w*.28,1.7,d/2+.15,accent,12);for(let a=-2;a<=2;a++){const angle=a*.42;windowArch(g,.65,2,-w*.28+Math.sin(angle)*1.48,.7,d/2+.15+Math.cos(angle)*1.48,angle,true);}cyl(g,1.6,.2,-w*.28,3.2,d/2+.15,materials.snow,12);}
    if(label)sign(g,label,w*.94,0,h*.5,d/2+.23);
    if(shack)for(const xx of [-w*.32,w*.32])for(const yy of [1.8,h*.62+.6])box(g,1.8,.17,.2,xx,yy,d/2+.18,materials.wood).rotation.z=.3;
  }
  const shops=[['broomsticks',-213,246,11,12,9,.22,'三把扫帚'],['honeydukes',-186,238,9,10,7,-Math.PI/2,'蜂蜜公爵'],['zonkos',-185,260,8,9,8,-Math.PI/2,'佐科笑话店'],['hogshead',-237,262,9,10,7,.8,'猪头酒吧'],['shack',-238,215,8,10,9,.3,'尖叫棚屋']];
  for(const[id,x,z,w,d,h,r,label]of shops)cottage(roots.get(id),x,z,w,d,h,r,label,id==='honeydukes'?green:materials.wood,id==='shack');
  for(let i=0;i<18;i++){const side=i%2?1:-1,k=Math.floor(i/2),z=219+k*7.7,x=-202+Math.sin(z*.045)*5+side*(13+(k%3)*6);if(shops.some(s=>Math.hypot(s[1]-x,s[2]-z)<13))continue;cottage(village,x,z,6+i%3,7+i%4,5.6+i%4,side<0?Math.PI/2:-Math.PI/2,'');}
  for(let i=0;i<85;i++){const z=208+i*1.02,x=-202+Math.sin(z*.045)*5;box(village,8,.12,1.2,x,-3.92,z,streetMat);for(const side of [-1,1])box(village,.6,.16,1.2,x+side*4.3,-3.88,z,materials.snow);}
  for(let i=0;i<40;i++){const x=-235+i*1.3;box(village,1.5,.13,5,x,-3.9,254+Math.sin(i*.08)*3,streetMat);}
  // A winding western shoreline road connects the village with the castle grounds.
  const route=[[-202,210],[-182,182],[-183,139],[-174,92],[-143,43],[-117,-3],[-84,-27],[-48,-27]];
  const roadVertices=[];for(let j=1;j<route.length;j++){const[a,b]=[route[j-1],route[j]],length=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.ceil(length),sx=(b[1]-a[1])/length*1.75,sz=-(b[0]-a[0])/length*1.75;for(let i=0;i<n;i++){const points=[];for(const[t,side]of [[i/n,-1],[i/n,1],[(i+1)/n,-1],[(i+1)/n,1]]){const x=a[0]+(b[0]-a[0])*t+sx*side,z=a[1]+(b[1]-a[1])*t+sz*side;points.push([x,terrainHeight(x,z)+.18,z]);}for(const k of [0,2,1,1,2,3])roadVertices.push(...points[k]);}}const roadGeo=new T.BufferGeometry();roadGeo.setAttribute('position',new T.Float32BufferAttribute(roadVertices,3));roadGeo.setAttribute('uv',new T.Float32BufferAttribute(roadVertices.flatMap((v,i)=>i%3===1?[]:[v/3]),2));roadGeo.computeVertexNormals();mesh(village,roadGeo,streetMat);
  for(let i=0;i<12;i++){const z=216+i*6.3,x=-202+Math.sin(z*.045)*5+(i%2?4:-4);cyl(village,.08,3,x,-2.4,z,materials.gold,8);mesh(village,new T.SphereGeometry(.22,8,6),materials.glass,x,-.75,z);roof(village,.36,.4,x,-.45,z,4);}
}
