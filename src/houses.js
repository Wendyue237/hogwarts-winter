export const houses = [
  { id: 'gryffindor', name: '格兰芬多', english: 'GRYFFINDOR', subtitle: '炉火长明，勇气归处', location: '上行 · 格兰芬多塔楼', entry: '胖夫人肖像后的入口', accent: '#d6a16b', description: '猩红与金色的温暖塔楼。绒面沙发围着壁炉，旧书、挂毯与木梁把夜色挡在窗外。', source: 'https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms' },
  { id: 'slytherin', name: '斯莱特林', english: 'SLYTHERIN', subtitle: '黑湖之下，静听深水', location: '下行 · 黑湖水面下的地牢', entry: '地下石墙后的隐秘入口', accent: '#8cbeb1', description: '银绿与深色石拱构成湖底休息室。鱼影经过高窗，水光缓缓爬过石地板，壁炉留住一小片温暖。', source: 'https://www.harrypotter.com/features/everything-we-know-about-the-hogwarts-common-rooms' },
  { id: 'hufflepuff', name: '赫奇帕奇', english: 'HUFFLEPUFF', subtitle: '泥土芬芳，万物生长', location: '下行 · 厨房附近的半地下', entry: '厨房走廊的木桶入口', accent: '#dec777', description: '蜂蜜色木拱、柔软黄椅与圆形门洞。藤蔓顺着梁柱生长，吊盆和绿叶让这间亲近土地的休息室充满生命。', source: 'https://www.harrypotter.com/writing-by-jk-rowling/hufflepuff-common-room' },
  { id: 'ravenclaw', name: '拉文克劳', english: 'RAVENCLAW', subtitle: '越过云层，思想自由', location: '上行 · 拉文克劳塔顶', entry: '螺旋楼梯尽头的鹰形门环', accent: '#9ebcde', description: '蓝色与青铜的圆形高塔书房。拱窗望向群山和天空，星图穹顶、藏书与天文仪器陪伴每一次思考。', source: 'https://www.harrypotter.com/fact-file/locations/the-ravenclaw-common-room' },
];
export const encounters = [
  { id:'potions', name:'魔药教室', english:'THE POTIONS CLASSROOM', subtitle:'石拱之下，药香与低语', location:'地窖 · 斯内普的课堂', entry:'沿城堡下层石廊进入', accent:'#91b9b0', description:'在幽深石拱下拜访斯内普。材料架、实验笔记与冒着蒸汽的坩埚，组成一堂安静的魔药课。' },
  { id:'office', name:'邓布利多办公室', english:'THE HEADMASTER’S OFFICE', subtitle:'星辰运转，炉光温存', location:'高塔 · 校长办公室', entry:'顺着高塔向上，拜访校长', accent:'#d3b682', description:'邓布利多站在雕花书桌旁。藏书延伸向高拱，黄铜天文仪器徐徐转动，凤凰福克斯栖在桌侧。' },
];
export function getHouse(id) { return [...houses,...encounters].find(house => house.id === id); }
