const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const ink = '#102330', mint = '#74ffd4', gold = '#ffca63', red = '#ff624e';
const r = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}"/>`;
const at = (x,y,body) => `<g transform="translate(${x} ${y})">${body}</g>`;
const fx = (name,body) => `<g class="sim-${name}">${body}</g>`;
const text = (x,y,value,c=mint,size=8) => `<text x="${x}" y="${y}" fill="${c}" font-family="monospace" font-weight="bold" font-size="${size}">${value}</text>`;
const box = (x,y,w,h,c) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${c}" stroke-width="2"/>`;
const steel = (x,y,w,h) => r(x,y,w,h,ink)+r(x+2,y+2,w-4,h-5,'#547381')+r(x+2,y+2,w-4,3,'#9fbac0')+r(x+w-5,y+5,3,h-8,'#324955');
const caution = n => repeat(n,i=>at(i*12,0,'<path d="M0 7L5 0H11L6 7Z" fill="#f9b850"/>'));
const panels = repeat(8,i=>at(i*40,0,steel(0,0,40,170)+r(4,9,30,154,'#304958')+repeat(5,j=>r(7,15+j*7,24,3,'#1b323f'))+r(7,58,24,5,'#749094')));
const plant = panels + repeat(4,i=>at(i*80,0,r(4,48,70,6,ink)+r(7,49,64,3,'#ffe6ab')+'<path d="M7 52H71L95 155H-17Z" fill="#ffedb710"/>'))
  + r(0,157,320,83,'#425765')+repeat(9,i=>`<path d="M${i*40} 157l${(i-4)*12} 80" stroke="#293c4b"/>`)+repeat(4,i=>r(0,159+i*i*5,320,2,'#293c4b'));
const crate = steel(0,0,49,39)+r(4,6,40,26,'#aa583d')+repeat(5,i=>r(6+i*8,6,4,25,'#dc8752'))+r(5,10,16,9,'#ffe5a9')+r(7,12,11,3,ink);
function fire() {
  const flames = repeat(9,i=>at(i*6,0,fx(i%2?'flare':'spark',r(0,-18-i*7%23,7,42,red)+r(1,-10-i*5%17,5,30,gold)+r(2,0,4,16,'#fff8be'))));
  return plant + repeat(3,i=>at(13+i*101,0,steel(0,72,89,87)+r(6,80,76,73,ink)+repeat(6,j=>r(9,82+j*11,70,9,'#486170'))+text(28,107,'0'+(i+1),'#aec1bf',21)))
    + at(14,149,crate)+at(57,155,crate)+at(235,140,crate)+at(235,102,crate)
    + at(133,140,fx('smoke',repeat(8,i=>r(i*13%36,-i*7,26,19,'#8292a0ab')))+flames)
    + at(111,149,crate)+at(157,149,crate)+fx('alarm',box(119,78,84,74,red)+r(118,63,85,14,red)+text(123,73,'FIRE   98%',ink,10))
    + at(0,201,caution(27));
}
function inspection() {
  const board = steel(0,0,76,53)+r(4,5,67,43,'#147063')+repeat(7,i=>r(8+i*9,8,3,36,'#5ab694')+r(7+i*9,43,5,4,gold))
    + repeat(5,i=>r(24+i*6,12,3,27,'#c3dadd'))+r(21,15,33,21,ink)+text(27,28,'M04')+repeat(3,i=>r(58,11+i*10,9,6,'#dbb479'));
  return plant+steel(0,118,320,78)+r(0,124,320,60,ink)
    + fx('belt',repeat(6,i=>at(i*100-78,128,board)))+at(0,194,caution(27))
    + steel(135,20,50,42)+r(142,53,36,16,ink)+r(149,68,22,4,mint)+r(143,30,10,5,gold)
    + '<path d="M149 72H171L213 183H107Z" fill="#60ffdf33"/>'
    + fx('scan',r(110,119,100,3,mint))+box(118,122,84,65,mint)+fx('pass',r(201,106,54,15,mint)+text(207,117,'PASS',ink,11));
}
function drone() {
  const roof = steel(0,0,86,73)+repeat(10,i=>r(5+i*8,6,4,62,'#8daeba'))+r(4,37,78,30,'#19374855')
    +repeat(3,i=>at(9+i*23,12,steel(0,0,19,19)+r(5,6,9,8,ink)+r(7,8,5,4,'#6e8a95')));
  const trees = repeat(48,i=>at(i*37%365,i*13%22,r(2,5,17,15,'#193f3c')+r(0,1,15,14,'#388059')+r(2,0,9,6,'#90b95c')));
  return fx('fly',r(0,0,370,280,'#597c60')+at(0,15,trees)+at(0,222,trees)
    +repeat(4,i=>at(i*96-10,49,roof+at(0,96,roof)))+r(0,123,370,20,'#324355')+repeat(19,i=>r(i*20,132,10,2,'#ffdf9e'))
    +r(151,96,20,14,'#df7148')+r(154,99,11,6,gold)+box(143,89,36,28,gold)+text(141,85,'HOTSPOT',gold))
    +r(148,119,24,2,'white')+r(159,108,2,24,'white')+box(12,37,296,166,'#ffffff66');
}
function safety() {
  const person = r(4,68,42,5,'#15293699')+r(12,44,10,25,ink)+r(27,44,10,25,ink)+r(8,65,14,6,ink)+r(27,65,14,6,ink)
    +r(5,19,39,26,ink)+r(11,18,27,31,'#ed783f')+r(15,19,4,26,gold)+r(30,19,4,26,gold)+r(11,38,27,4,gold)
    +r(15,2,19,17,ink)+r(18,8,16,9,'#ffb57e')+r(15,0,19,9,gold)+r(11,7,27,4,'#ed9630')+r(19,1,4,6,'#fff4bc');
  return plant+at(0,142,crate)+at(0,104,crate)+at(263,139,crate)+at(263,101,crate)
    +r(92,130,136,68,'#ff874544')+box(92,130,136,68,gold)+at(92,191,caution(11))
    +fx('worker',person+box(-4,-5,57,81,mint)+text(55,5,'ID 07'))
    +fx('zone',box(92,130,136,68,red)+r(100,67,120,16,red)+text(109,79,'ZONE BREACH',ink,11));
}
const feeds = {fire:[fire,'EHS  /  CAM 06','THERMAL ALERT'],inspection:[inspection,'VISION  /  LINE 02','PCB INSPECTION'],drone:[drone,'UAV  /  ALT 84 M','ROOF SURVEY'],safety:[safety,'EHS  /  CAM 03','ZONE TRACKING']};
export function projectSimulation(scene) {
  const feed = feeds[scene];
  if (!feed) return null;
  const [draw,title,status] = feed;
  return `<svg class="project-simulation" viewBox="0 0 320 240" shape-rendering="crispEdges" aria-hidden="true">${draw()}
    ${repeat(60,i=>r(0,i*4,320,1,'#04182822'))}
    ${r(0,0,320,25,ink)+text(12,17,title,'#eef5df',11)+fx('alarm',r(265,10,6,6,red))+text(277,17,'LIVE',mint,10)}
    ${r(0,215,320,25,ink)+text(12,231,status,gold,10)+repeat(12,i=>r(245+i*5,230-i%5*2,3,3+i%5*2,mint))}
  </svg>`;
}
