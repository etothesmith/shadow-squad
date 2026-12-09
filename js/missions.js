'use strict';
/* ============================================================
   MISSIONS — maps, guards, objectives, tutorial scripts.
   Map legend:  . snow   , gravel   r road   D dock   e extraction
                ~ water  g bush     # concrete wall  B barracks  H hut
                T pine   c crate    o fuel drums   X rocks   f fence
                L lamp   W watchtower   R transmitter mast
   Guard fields: route (waypoints) + loop, or post + a1/a2 sweep angles
                 (radians, grid space: 0 = +x, PI/2 = +y).
   ============================================================ */

/* ---------- Mission 0: training ---------- */
function buildTrainingMap(){
  const g=gridNew(30,22,'.');
  gridBox(g,0,0,29,21,'T');
  gridRect(g,1,12,18,12,'T');gridRect(g,11,12,13,12,'.');       // tree line with a gap
  gridRect(g,19,12,19,20,'T');                                     // trees east of the clearing
  gridRect(g,19,2,19,11,'f');                                      // fence, open at the north end
  gridBox(g,20,13,28,20,'#');g[13][24]=',';                        // walled pen + gate
  gridRect(g,21,14,27,19,',');
  gridSet(g,[[21,14],[27,14]],'c');gridSet(g,[[26,19]],'o');
  gridSet(g,[[9,10],[10,10],[9,11],[10,11],[4,5],[5,5],[4,6],[5,6],[6,6],[17,3],[17,4],[17,5]],'g');
  gridSet(g,[[2,2],[3,2],[2,3],[16,2],[7,8],[3,9],[15,15],[16,14],[5,14]],'T');
  gridRect(g,24,2,27,3,'e');gridSet(g,[[22,2]],'L');
  gridRect(g,20,12,28,12,'.');
  return gridRows(g);
}
const anyIn=(G,x,y,r)=>G.squad.some(c=>!c.dead&&Math.hypot(c.x-x,c.y-y)<r);
const sqIn=(G,key,x0,y0,x1,y1)=>{const c=G.squad.find(s=>s.key===key);return c&&!c.dead&&c.x>=x0&&c.x<=x1+1&&c.y>=y0&&c.y<=y1+1;};
const guardDead=(G,tag)=>{const g=G.guards.find(q=>q.tag===tag);return g&&g.dead;};
const bodyHidden=(G,tag)=>{const g=G.guards.find(q=>q.tag===tag);return g&&g.dead&&g.carriedBy<0&&inBush(g.x,g.y);};

const MISSIONS=[
{
  id:'m0', arc:'I', debrief:'Training complete. Colonel Ashby signs your transfer papers without a word, which from her is a standing ovation. Kravny is next.', no:'0', name:'Proving Ground', sub:'Training · Camp Halvard',
  training:true, light:{dark:.5}, snow:.6, par:0,
  brief:`<p>Two weeks before Kravny. The instructors at Camp Halvard fire <b>paint rounds</b>: if one spots you, the exercise rewinds to the last checkpoint. Nobody gets hurt.</p>
         <p>This course teaches every tool you'll need: cones, crouching, bushes, the knife, hiding bodies, the rifle, noisemakers, <b>Plan Mode</b> and demolition.</p>`,
  map:buildTrainingMap(),
  squad:[{key:'hawk',x:2.5,y:19.5},{key:'ghost',x:3.5,y:19.5},{key:'sparks',x:2.5,y:18.5}],
  loadout:{ghost:{ammo:3,smoke:1},sparks:{noise:3,charges:1}},
  guards:[
    {tag:'g1',post:[15.5,19.5],a1:.88*PI,a2:1.12*PI},
    {tag:'g2',route:[[14.5,4.5],[14.5,10.5]],waits:[2.5,2.5]},
    {tag:'g3',post:[22.5,3.5],a1:.85*PI,a2:1.15*PI},
    {tag:'g4',post:[24.5,11.5],a1:1.5*PI,a2:1.7*PI},
    {tag:'g5',post:[22.5,16.5],a1:-.05,a2:.05},
    {tag:'g6',post:[26.5,16.5],a1:.95*PI,a2:1.05*PI}
  ],
  objectives:[
    {id:'dump',type:'destroy',x:26.5,y:19.5,text:'Blow up the fuel dump'},
    {id:'out',type:'extract',tile:'e',needs:['dump'],text:'Get all three to the truck'}
  ],
  cam:[6,17], mapPos:[.12,.82],
  dialogue:{
    start:[{who:'overlord',text:'Morning, squad. Colonel Ashby here. Camp Halvard is yours for the day. Show me you can move like ghosts.'},
           {who:'hawk',text:'Paint rounds, Colonel? You spoil us.'}],
    obj_dump:[{who:'sparks',text:'Ha! Did everyone see that? Tell me everyone saw that.'},{who:'overlord',text:'Noted, Banks. Now get to the truck.'}],
    extract:[{who:'overlord',text:'Good work. Pack your thermals. Kravny is colder than this.'}]
  },
  tutorial:[
    {title:'MOVE',text:'Tap <b>HAWK</b> (or his portrait), then tap near the yellow flag to walk there. <b>Double-tap</b> to run: faster, but guards hear running.',flag:[6.5,16.5],check:G=>anyIn(G,6.5,16.5,1.6)},
    {title:'VISION CONES',text:'The <b>bright</b> part of a cone sees everything. The <b>pale</b> part only sees soldiers who are standing. Tap <b>Crouch</b> and sneak to the flag. Your path line turns <b>red</b> wherever you would be seen.',flag:[12.5,16.5],check:G=>anyIn(G,12.5,16.5,1.4),tip:'Tip: ↺ at the top rewinds 5 seconds if anything goes wrong.'},
    {title:'BUSHES + KNIFE',text:'Go north through the gap. Crouch in the <b>bushes</b>, where you can\'t be seen. When the patrol turns his back, tap him and choose <b>Knife</b> (HAWK).',flag:[10,10.5],check:G=>guardDead(G,'g2')},
    {title:'HIDE THE BODY',text:'A guard who finds a body raises the alarm. Tap the body and choose <b>Carry</b>, take it into the bushes to the west, then tap <b>Drop</b>.',flag:[5,5.5],check:G=>bodyHidden(G,'g2')},
    {title:'MARKSMAN',text:'Bring <b>GHOST</b> to the fence. The bushes there hide him. Guards can see through fences, and so can Ghost\'s rifle: tap the guard and choose <b>Shoot</b>.',flag:[17.5,4],check:G=>guardDead(G,'g3')},
    {title:'LURE + STRIKE',text:'Go round the north end of the fence. With <b>SPARKS</b>, tap <b>Noise</b> and throw it <b>east</b> of the gate guard. While he goes to check it, bring <b>HAWK</b> up behind him with the knife. Then get SPARKS into the pen.',flag:[24.5,15],check:G=>guardDead(G,'g4')&&sqIn(G,'sparks',21,14,27,19)},
    {title:'PLAN MODE',text:'These two guards watch each other, so if you drop one, the other sees it. Bring HAWK and GHOST in, then tap <b>PLAN</b> to freeze time. Give HAWK a <b>Knife</b> order and GHOST a <b>Shoot</b> order, then tap <b>GO</b>.',check:G=>guardDead(G,'g5')&&guardDead(G,'g6')},
    {title:'DEMOLITION',text:'Tap the fuel drums with <b>SPARKS</b> and choose <b>Plant charge</b>, then get clear. After that, move all three to the truck in the green zone.',flag:[26.5,19.5],check:G=>false}
  ]
},
{
  id:'m1', arc:'I', debrief:'Black Lantern is rubble, and the squad rows out into the storm. Radar is clear across the sector, and a torn map on the boat points to Port Velsk.', no:'1', name:'Black Lantern', sub:'Kravny Island · 1962 · Night',
  light:{dark:.68}, snow:1, par:540,
  brief:`<p>The Iron Directorate has switched on <b>Black Lantern</b>, a jamming transmitter that blinds every ship and plane within 400 miles. You land by rubber boat at the southwest dock, under cover of a snowstorm.</p>
         <p>The compound has a chain-link fence on its west side. Guards see through it, and so does Ghost's rifle. A searchlight tower covers the yard, and the barracks will send out <b>reinforcements every time an alarm sounds</b>.</p>`,
  map:(()=>{const rows=[
 "TTTTTTTTTTTTTTTTTTTTT"+"TTTTTTTTTTTTTTTTTT"+"T",
 "T....TT.......TT....."+".................."+"T",
 "T...TTT.............."+"##################"+"T",
 "T....T..............."+"f................#"+"T",
 "T...................."+"f.........BBBBBB.#"+"T",
 "T......TT............"+"f.........BBBBBB.#"+"T",
 "T.....TTTT..........."+"f....R....BBBBBB.#"+"T",
 "T......TT............"+"f....c....BBBBBB.#"+"T",
 "T..........TTT......."+"f.cc......c......#"+"T",
 "T.........TTTTT......"+"f................#"+"T",
 "T..TT.....TTTTT......"+"f..........cc....#"+"T",
 "T..TT......TTT......."+"f..L.........L.W.#"+"T",
 "T...................."+"f................#"+"T",
 "T...................."+"#######rr#########"+"T",
 "T......TT............"+".......rr........."+"T",
 "T.....TTTT..........."+".......rr..TT....."+"T",
 "T......TT............"+".......rr.TTTT...."+"T",
 "T...................."+".......rr..TT....."+"T",
 "T.......TT..........."+".......rr........."+"T",
 "T......TTTT.........."+".......rr........."+"T",
 "T........rrrrrrrrrrrr"+"rrrrrrrrr........."+"T",
 "T........rr.........."+"......TT.........."+"T",
 "T........rr....TT...."+".....TTTT........."+"T",
 "T........rr...TTTT..."+"......TT......TT.."+"T",
 "T........rr....TT...."+".............TTTT."+"T",
 "~~~~~DDDDrr.........."+"..............TT.."+"T",
 "~~~~~DDDD~~~~~~~~~~~~"+"~~~~~~~~~~~~~~~~~~"+"~",
 "~~~~~~~~~~~~~~~~~~~~~"+"~~~~~~~~~~~~~~~~~~"+"~",
];
    const g=rows.map(r=>r.split(''));
    gridSet(g,[[20,5],[20,6],[20,9],[12,19],[13,19],[12,18],[19,14],[20,14],[25,15],[26,15],[31,19],[32,19],[3,22],[4,22],[3,23],[17,3],[16,4]],'g');
    gridRect(g,22,3,37,12,',');gridSet(g,[[26,6]],'R');gridSet(g,[[26,7],[23,8],[24,8],[31,8],[32,10],[33,10]],'c');
    gridSet(g,[[24,11],[34,11]],'L');gridSet(g,[[36,11]],'W');gridRect(g,31,4,36,7,'B');
    return gridRows(g);})(),
  squad:[{key:'hawk',x:6.5,y:25.5},{key:'ghost',x:7.5,y:25.5},{key:'sparks',x:7.5,y:26.5}],
  loadout:{ghost:{ammo:4,smoke:2},sparks:{noise:3,charges:1}},
  guards:[
    {tag:'west',route:[[18.5,3.5],[18.5,12.5]]},
    {tag:'road',route:[[28.5,19.5],[14.5,20.5]]},
    {tag:'gateW',post:[27.5,14.5],a1:.45*PI,a2:.95*PI},
    {tag:'gateE',post:[30.5,14.5],a1:.05*PI,a2:.55*PI},
    {tag:'yard',route:[[23.5,4.5],[23.5,10.5],[29.5,10.5],[29.5,4.5]],loop:true},
    {tag:'tower',type:'tower',post:[36.5,11.5],a1:.92*PI,a2:1.45*PI},
    {tag:'mast',post:[27.5,7.5],a1:.6*PI,a2:1.3*PI},
    {tag:'east',route:[[31.5,22.5],[37.5,17.5],[34.5,14.5]]}
  ],
  reinforce:{x:33.5,y:8.5,max:3},
  objectives:[
    {id:'mast',type:'destroy',x:26.5,y:6.5,text:'Destroy the Black Lantern mast',wreck:true},
    {id:'out',type:'extract',tile:'D',needs:['mast'],text:'Get all three back to the boat'}
  ],
  onDone:{mast:(W)=>{W.raiseAlarm(26.5,6.5,40,true);W.spawnReinforcement(true);W.spawnReinforcement(true);W.toast('BLACK LANTERN IS DOWN! Everyone back to the boat!','#7fe06b');}},
  items:[{id:'m1med',kind:'medkit',x:12.5,y:23.5,label:'Dressing'},{id:'m1ammo',kind:'ammo',x:9.5,y:2.5,label:'Ammo'},
         {id:'i1a',kind:'intel',x:2.5,y:1.5,label:'Torn map',title:'A torn supply map',text:'A Directorate supply map with Port Velsk circled three times, and a note: "V. insists the books stay with him."'},
         {id:'i1b',kind:'intel',x:37.5,y:3.5,label:'Logbook',title:'Radio operator\'s logbook',text:'"Black Lantern is only the first step. When the Iron Dawn rises, no one will see it coming." The entry is signed K.'}],
  zones:[{id:'fence',x:19.5,y:7,r:2.5},{id:'gate',x:28.5,y:16,r:3}],
  dialogue:{
    start:[{who:'overlord',text:'Kravny Island. That mast is jamming every radar from here to Norway. Knock it down and come home.'},
           {who:'ghost',text:'Snow\'s coming in sideways. Good. Nobody looks up in weather like this.'}],
    zone_fence:[{who:'ghost',text:'Chain-link fence. They can see through it, and so can my rifle.'}],
    zone_gate:[{who:'hawk',text:'Two on the gate, a tower behind them. We go around, or we go quiet.'}],
    alarm:[{who:'overlord',text:'They\'re onto you! Break line of sight and wait for it to blow over.'}],
    kill:[{who:'hawk',text:'One down. Hide him before somebody trips over him.'}],
    body:[{who:'sparks',text:'They found a body. This is gonna get loud.'}],
    reinf:[{who:'overlord',text:'Barracks are emptying out. Every alarm costs you, people.'}],
    intel:[{who:'overlord',text:'Good find. Send it back with the boat. Intelligence will want that.'}],
    obj_mast:[{who:'sparks',text:'TIMBER!'},{who:'overlord',text:'Lantern\'s dark! Radar is clear across the whole sector. Now get OUT of there.'}],
    lowhp:[{who:'hawk',text:'I\'m hit bad. Need to get out of sight.'}],
    extract:[{who:'overlord',text:'Boat\'s waiting. Everyone aboard.'}]
  },
  cam:[9,22], mapPos:[.3,.58]
},
{
  id:'m2', arc:'I', debrief:'The codebook is in Allied hands. Inside: OPERATION IRON DAWN, a submarine called U-7, and a general named Kordov.', no:'2', name:'Cold Harbor', sub:'Port Velsk · 1962 · Dawn',
  light:{dark:.42,tint:'40,25,60'}, snow:.35, par:660,
  brief:`<p><b>Colonel Varga</b> commands the Directorate's Arctic fleet from Port Velsk. At dawn he walks his rounds between the harbor office and the east pier. He keeps the fleet <b>codebook</b> in a satchel on the office porch.</p>
         <p>Eliminate Varga, take the codebook, and reach the rowboat on the west shore. Officers notice a body instantly and keep the alarm going longer. A patrol boat sweeps the water with a searchlight.</p>
         <p><i>Bonus:</i> blow up the fuel dump on the quay.</p>`,
  map:(()=>{const g=gridNew(40,30,'.');
    gridRect(g,0,22,39,29,'~');gridRect(g,36,0,39,29,'~');
    gridRect(g,0,0,35,0,'T');gridRect(g,0,0,0,21,'T');
    for(let y=1;y<=8;y++)for(let x=1;x<=35;x++)if(hash(x,y,77)<.2)g[y][x]='T';
    gridRect(g,1,1,6,4,'.');gridRect(g,2,4,3,9,'.');gridRect(g,1,9,35,9,'.');
    gridRect(g,7,10,29,10,'f');
    gridRect(g,1,11,35,21,',');gridRect(g,30,10,35,10,',');gridRect(g,1,10,6,10,',');
    gridRect(g,14,10,15,19,'r');gridRect(g,1,18,35,19,'r');
    gridRect(g,3,12,7,15,'B');gridRect(g,17,12,21,15,'B');gridRect(g,24,12,27,15,'B');gridRect(g,30,12,34,15,'H');
    gridRect(g,9,22,11,27,'D');gridRect(g,21,22,23,27,'D');gridRect(g,30,22,31,25,'D');
    gridRect(g,2,22,4,23,'e');
    gridSet(g,[[12,20],[13,20],[18,21],[26,20],[27,21],[25,16],[9,16]],'c');gridSet(g,[[19,20]],'o');gridSet(g,[[20,21]],'o');
    gridSet(g,[[10,17],[16,17],[23,17],[29,17]],'L');gridSet(g,[[7,20]],'W');
    gridSet(g,[[8,9],[9,9],[20,9],[21,9],[27,9],[28,9],[2,16],[2,17],[3,16],[11,11],[12,11],[34,20],[35,20],[1,21]],'g');
    gridSet(g,[[1,20],[5,21]],'X');
    return gridRows(g);})(),
  squad:[{key:'hawk',x:2.5,y:2.5},{key:'ghost',x:3.5,y:2.5},{key:'sparks',x:2.5,y:3.5}],
  loadout:{ghost:{ammo:3,smoke:2},sparks:{noise:3,charges:1}},
  guards:[
    {tag:'varga',type:'officer',name:'Col. Varga',route:[[32.5,16.5],[28.5,19.5],[22.5,19.5],[22.5,26.5]],waits:[4,1,1,4]},
    {tag:'hq',post:[35.5,16.5],a1:.85*PI,a2:1.15*PI},
    {tag:'gateW',post:[13.5,11.5],a1:1.35*PI,a2:1.65*PI},
    {tag:'gateE',post:[16.5,11.5],a1:1.35*PI,a2:1.65*PI},
    {tag:'quay',route:[[9.5,17.5],[28.5,17.5]]},
    {tag:'yard',route:[[1.5,11.5],[10.5,11.5],[10.5,16.5]]},
    {tag:'pier',post:[10.5,26.5],a1:.3*PI,a2:.8*PI},
    {tag:'tower',type:'tower',post:[7.5,20.5],a1:.55*PI,a2:1.1*PI},
    {tag:'boat',type:'boat',route:[[16.5,24.5],[26.5,28.5],[34.5,27.5],[37.5,20.5],[37.5,11.5]]},
    {tag:'forest',route:[[6.5,9.5],[30.5,9.5]]}
  ],
  items:[{id:'codebook',x:32.5,y:16.5,kind:'codebook',label:'Codebook'},{id:'m2med',kind:'medkit',x:4.5,y:16.5,label:'Dressing'},{id:'m2ammo',kind:'ammo',x:28.5,y:21.5,label:'Ammo'},
         {id:'i2a',kind:'intel',x:1.5,y:12.5,label:'Telegram',title:'Telegram to Varga',text:'"Sub U-7 departs the Silent Fjord with cargo when the ice breaks. Iron Dawn proceeds on schedule. Burn this." Nobody burned it.'},
         {id:'i2b',kind:'intel',x:34.5,y:21.5,label:'Photograph',title:'Photo of a rocket',text:'A blurred photograph of a white rocket on a launch pad, with snow-covered walls behind it. Written on the back: "Citadel, Pad 2".'}],
  zones:[{id:'gate',x:14.5,y:11,r:3},{id:'quay',x:20,y:19,r:3}],
  dialogue:{
    start:[{who:'overlord',text:'Port Velsk. Colonel Varga runs their Arctic fleet, and his codebook will tell us what they\'re planning next.'},
           {who:'hawk',text:'Dawn already. Less dark to hide in.'},{who:'ghost',text:'And more light to aim by. Don\'t complain.'}],
    zone_gate:[{who:'sparks',text:'Two on the gate. A noisemaker in the right spot and they\'ll look the wrong way.'}],
    zone_quay:[{who:'ghost',text:'Fuel drums on the quay. One round and that whole pier lights up. Just saying.'}],
    alarm:[{who:'overlord',text:'Harbor\'s alerted. Varga will keep them hunting longer than usual. Go to ground.'}],
    obj_varga:[{who:'hawk',text:'Varga\'s down. His men won\'t know for a while.'},{who:'overlord',text:'Good. Now get that codebook.'}],
    obj_book:[{who:'overlord',text:'Codebook secured. Heavens, there\'s a lot in here… "Iron Dawn". Get home and we\'ll read it together.'}],
    obj_dump:[{who:'sparks',text:'I didn\'t do it! …Okay, it was me.'}],
    intel:[{who:'overlord',text:'Interesting. Keep anything with "Iron Dawn" on it.'}],
    body:[{who:'ghost',text:'Body\'s been found. Officers here don\'t investigate, they just ring the bell.'}],
    extract:[{who:'overlord',text:'The rowboat is on the west shore. Bring everyone home.'}]
  },
  mapPos:[.52,.76],
  reinforce:{x:34.5,y:17.5,max:3},
  objectives:[
    {id:'varga',type:'kill',tag:'varga',text:'Eliminate Colonel Varga'},
    {id:'book',type:'pickup',item:'codebook',text:'Take the codebook from the office porch'},
    {id:'dump',type:'destroy',x:19.5,y:20.5,text:'Bonus: blow up the fuel dump',optional:true},
    {id:'out',type:'extract',tile:'e',needs:['varga','book'],text:'Reach the rowboat on the west shore'}
  ],
  cam:[4,4]
},{
  id:'m3', arc:'I', debrief:"U-7 is on the bottom of the Hollow Fjord with Kordov's cargo. The seaplane banks east toward the last stop: the Iron Citadel.", no:'3', name:'Silent Fjord', sub:'Hollow Fjord · 1962 · Night · Blizzard',
  light:{dark:.72}, snow:1.4, weather:'blizzard', par:780, mapPos:[.42,.3],
  brief:`<p>Varga's telegram led us here. Submarine <b>U-7</b> is moored at the south pier of the Hollow Fjord, ready to carry Iron Dawn's cargo out under the ice. Our new diver, <b>DRIFT</b>, can swim the fjord where nobody is watching.</p>
         <p>Sink the sub with a <b>limpet mine</b>, destroy the fuel depot (GHOST can set the drums off from range), and get everyone to the seaplane in the northeast.</p>
         <p><b>Blizzard:</b> gusts sweep through every 20–30 seconds and cut how far guards can see for a few seconds. Time your moves. <b>Dogs</b> smell anyone close by, bushes or not, and follow fresh tracks.</p>`,
  map:(()=>{const g=gridNew(44,34,'.');
    gridRect(g,0,0,43,0,'T');gridRect(g,0,0,0,33,'T');gridRect(g,43,0,43,33,'T');gridRect(g,0,33,43,33,'T');
    for(let y=1;y<=11;y++)for(let x=1;x<=42;x++)if(hash(x,y,31)<.16)g[y][x]='T';
    for(let y=27;y<=32;y++)for(let x=1;x<=42;x++)if(hash(x,y,32)<.22)g[y][x]='T';
    gridRect(g,0,13,43,20,'~');
    gridRect(g,1,7,6,11,'.');gridRect(g,1,12,42,12,'i');gridRect(g,1,21,42,21,'i');
    gridRect(g,6,10,29,10,'r');gridRect(g,30,5,31,12,'r');gridRect(g,30,5,41,5,'r');
    gridRect(g,36,2,42,4,'.');gridRect(g,39,2,42,3,'e');
    gridRect(g,16,3,21,8,'.');gridRect(g,17,4,20,6,'H');gridSet(g,[[22,11]],'W');
    gridRect(g,30,13,31,20,'D');
    gridRect(g,2,22,42,26,',');gridRect(g,2,23,42,23,'r');gridRect(g,30,21,31,22,'r');
    gridRect(g,8,21,17,21,'D');gridRect(g,11,20,14,20,'U');gridSet(g,[[6,22]],'W');
    gridRect(g,30,26,37,30,',');gridRect(g,32,27,34,28,'o');
    gridRect(g,36,24,41,26,'B');gridRect(g,18,25,22,27,'H');
    gridSet(g,[[10,22],[16,22],[29,22],[33,25],[24,24]],'L');
    gridSet(g,[[19,22],[20,22],[26,24],[27,24],[35,29]],'c');
    gridSet(g,[[3,24],[4,24],[25,26],[26,26],[14,25],[15,25],[28,11],[27,11],[12,11],[13,11],[38,10],[39,10],[24,4],[25,4]],'g');
    gridRect(g,30,24,31,25,'r');
    return gridRows(g);})(),
  squad:[{key:'drift',x:3.5,y:9.5},{key:'ghost',x:4.5,y:9.5},{key:'sparks',x:3.5,y:10.5}],
  loadout:{drift:{ammo:3,charges:2},ghost:{ammo:4,smoke:2},sparks:{noise:3,charges:1}},
  guards:[
    {tag:'north',route:[[8.5,10.5],[26.5,10.5]]},
    {tag:'battery',type:'tower',post:[22.5,11.5],a1:.3*PI,a2:.8*PI},
    {tag:'hut',post:[18.5,7.5],a1:.3*PI,a2:.7*PI},
    {tag:'bridgeN',post:[29.5,11.5],a1:1.3*PI,a2:1.7*PI},
    {tag:'bridgeS',post:[32.5,21.5],a1:1.35*PI,a2:1.65*PI},
    {tag:'pier',route:[[8.5,21.5],[17.5,21.5]]},
    {tag:'pierTower',type:'tower',post:[6.5,22.5],a1:1.6*PI,a2:2.1*PI},
    {tag:'dog',type:'dog',route:[[4.5,23.5],[41.5,23.5]]},
    {tag:'handler',route:[[41.5,22.5],[4.5,22.5]]},
    {tag:'depot',post:[31.5,28.5],a1:.9*PI,a2:1.3*PI},
    {tag:'barracks',post:[35.5,27.5],a1:.2*PI,a2:.7*PI},
    {tag:'yard',route:[[18.5,24.5],[28.5,25.5]]},
    {tag:'boat',type:'boat',route:[[2.5,15.5],[27.5,17.5],[14.5,14.5]],loop:true}
  ],
  items:[{id:'m3med',kind:'medkit',x:2.5,y:22.5,label:'Dressing'},{id:'m3ammo',kind:'ammo',x:27.5,y:10.5,label:'Ammo'},
         {id:'i3a',kind:'intel',x:19.5,y:7.5,label:'Manifest',title:'U-7 cargo manifest',text:'"6 crates, LEAD-LINED, handle by gloves only. Destination: Citadel. Authorized: Gen. Kordov." Lead-lined crates are never good news.'},
         {id:'i3b',kind:'intel',x:38.5,y:28.5,label:'Diary',title:'A guard\'s diary',text:'"The general came through again. He doesn\'t speak to anyone, only to the rocket. The men call it his bride. Nobody laughs."'}],
  reinforce:{x:36.5,y:27.5,max:3,dog:true},
  objectives:[
    {id:'sub',type:'destroy',x:12.5,y:20.5,text:'Sink submarine U-7 (limpet mine)',wreck:true},
    {id:'depot',type:'destroy',x:33.5,y:27.5,text:'Destroy the fuel depot'},
    {id:'out',type:'extract',tile:'e',needs:['sub','depot'],text:'All aboard the seaplane (northeast)'}
  ],
  zones:[{id:'water',x:6,y:14,r:2.5,who:'drift'},{id:'bridge',x:30.5,y:12,r:3},{id:'depotz',x:33,y:27,r:7,who:'ghost'}],
  dialogue:{
    start:[{who:'overlord',text:'The Hollow Fjord. Meet Petty Officer Mahoe. DRIFT. He swims where the rest of you would freeze solid.'},
           {who:'drift',text:'Water\'s two degrees. I\'ve had worse baths.'},
           {who:'ghost',text:'Blizzard\'s gusting. When it blows, they can\'t see past their own noses. Use it.'}],
    zone_water:[{who:'drift',text:'Guards barely see a head in the water. The searchlights are another story.'}],
    zone_bridge:[{who:'sparks',text:'The bridge is the only dry way across. Two guards. Wait for a gust.'}],
    zone_depotz:[{who:'ghost',text:'I can see the depot drums. One round and they all go up, and anyone standing next to them.'}],
    gust:[{who:'overlord',text:'Gust! Their visibility just dropped. Move NOW.'}],
    alarm:[{who:'overlord',text:'Alarm! And they have dogs. Dogs follow your tracks, so keep moving.'}],
    body:[{who:'drift',text:'Tip: drop a body in the water and it\'s gone.'}],
    obj_sub:[{who:'drift',text:'U-7 is going down. Shame. She was pretty.'},{who:'overlord',text:'Excellent! Whatever Kordov was shipping is on the bottom of the fjord now.'}],
    obj_depot:[{who:'sparks',text:'Now THAT is a fireworks show.'}],
    intel:[{who:'overlord',text:'Kordov again. I want everything we can find on him.'}],
    extract:[{who:'overlord',text:'The seaplane is warming up in the northeast. Everyone aboard. Mahoe, don\'t drip on the pilot.'}]
  },
  cam:[6,11]
},
{
  id:'m4', arc:'I', debrief:'The Iron Dawn rocket burns on its pad, Kordov is gone, and the launch codes are in your pocket. Somewhere, Colonel Ashby almost smiles. Operation complete.', no:'4', name:'Iron Citadel', sub:'Kordov Citadel · 1962 · Dusk',
  light:{dark:.5,tint:'50,20,40'}, snow:.5, par:900, mapPos:[.84,.5],
  brief:`<p>This is it. <b>General Kordov</b> is preparing to launch the <b>Iron Dawn</b> rocket from his citadel. The launch codes sit in a case on the west side of his headquarters, under the watch of the northwest tower.</p>
         <p>Meet <b>VEIL</b>, who is already in Directorate uniform. <b>Riflemen ignore her. Officers within 4 tiles and dogs see right through her</b>, and so does any guard who sees her sedate someone. She can <b>Distract</b> a guard (he turns his back on everything) and <b>Sedate</b> one silently. If she loses the disguise, she can take a new uniform from any body.</p>
         <p>Take the codes, destroy the rocket, eliminate Kordov, and reach the plane in the northeast.</p>`,
  map:(()=>{const g=gridNew(46,40,'.');
    gridBox(g,0,0,45,39,'T');
    for(let y=1;y<=38;y++)for(let x=1;x<=44;x++){if(x>=12&&x<=38&&y>=6&&y<=32)continue;if(hash(x,y,41)<.14)g[y][x]='T';}
    gridRect(g,12,6,38,7,'.');gridRect(g,12,31,38,32,'.');gridRect(g,12,6,13,32,'.');gridRect(g,37,6,38,32,'.');
    gridBox(g,14,8,36,30,'#');gridRect(g,15,9,35,29,',');
    gridRect(g,24,30,25,30,'r');g[18][14]=',';
    gridRect(g,24,31,25,37,'r');gridRect(g,4,37,25,37,'r');gridRect(g,37,3,44,4,'r');gridRect(g,38,4,38,6,'r');
    gridRect(g,40,1,44,3,'.');gridRect(g,41,1,43,2,'e');
    gridRect(g,3,32,9,36,'.');
    gridRect(g,17,10,23,14,'B');gridRect(g,28,10,33,13,'B');gridRect(g,16,23,21,26,'H');
    gridSet(g,[[29,20]],'M');gridRect(g,27,18,31,22,'k');g[20][29]='M';
    gridSet(g,[[31,24],[32,24],[27,25]],'o');
    gridSet(g,[[15,9],[35,29]],'W');
    gridSet(g,[[18,17],[26,16],[33,17],[24,28],[19,28]],'L');
    gridSet(g,[[25,12],[26,12],[22,20],[33,26],[34,26]],'c');
    gridSet(g,[[11,17],[11,18],[12,19],[10,18],[20,34],[21,34],[39,15],[39,16],[22,5],[23,5]],'g');
    return gridRows(g);})(),
  squad:[{key:'hawk',x:5.5,y:33.5},{key:'ghost',x:6.5,y:33.5},{key:'veil',x:5.5,y:34.5},{key:'sparks',x:6.5,y:34.5}],
  loadout:{ghost:{ammo:4,smoke:2},sparks:{noise:3,charges:1},veil:{sedate:3,disguised:true}},
  guards:[
    {tag:'general',type:'general',name:'Gen. Kordov',route:[[20.5,16.5],[27.5,16.5],[26.5,23.5],[22.5,23.5]],loop:true,waits:[5,2,4,2]},
    {tag:'gate1',post:[23.5,31.5],a1:.3*PI,a2:.7*PI},
    {tag:'gate2',type:'officer',name:'Capt. Orlov',post:[26.5,31.5],a1:.3*PI,a2:.7*PI},
    {tag:'twrNW',type:'tower',post:[15.5,9.5],a1:.05*PI,a2:.45*PI},
    {tag:'twrSE',type:'tower',post:[35.5,29.5],a1:1.05*PI,a2:1.45*PI},
    {tag:'hq',post:[19.5,15.5],a1:-.25*PI,a2:.3*PI},
    {tag:'pad1',route:[[26.5,17.5],[32.5,17.5],[32.5,22.5]]},
    {tag:'pad2',post:[28.5,23.5],a1:1.35*PI,a2:1.65*PI},
    {tag:'yard',route:[[16.5,20.5],[16.5,28.5],[22.5,28.5]]},
    {tag:'barr',post:[30.5,14.5],a1:.3*PI,a2:.7*PI},
    {tag:'postern',post:[15.5,18.5],a1:.85*PI,a2:1.15*PI},
    {tag:'dog1',type:'dog',route:[[12.5,6.5],[37.5,6.5],[37.5,31.5],[12.5,31.5]],loop:true},
    {tag:'outer',route:[[37.5,31.5],[12.5,31.5],[12.5,6.5],[37.5,6.5]],loop:true}
  ],
  items:[{id:'codes',x:16.5,y:12.5,kind:'codes',label:'Launch codes'},{id:'m4med',kind:'medkit',x:8.5,y:30.5,label:'Dressing'},{id:'m4ammo',kind:'ammo',x:39.5,y:24.5,label:'Ammo'},
         {id:'i4a',kind:'intel',x:18.5,y:27.5,label:'Blueprint',title:'Iron Dawn blueprint',text:'A cross-section of the rocket. The payload bay is marked "U-7 delivery". Thanks to Drift, that delivery never came. The rocket is carrying nothing but fuel.'},
         {id:'i4b',kind:'intel',x:40.5,y:16.5,label:'Letter',title:'Kordov\'s last letter',text:'"If Iron Dawn fails, they will say I was mad. Let them. A man who stares at the dark long enough wants to light it." The letter was never sent.'}],
  reinforce:{x:30.5,y:14.5,max:3,dog:true},
  objectives:[
    {id:'codes',type:'pickup',item:'codes',text:'Take the launch codes (west side of HQ)'},
    {id:'rocket',type:'destroy',x:29.5,y:20.5,text:'Destroy the Iron Dawn rocket',wreck:true},
    {id:'general',type:'kill',tag:'general',text:'Eliminate General Kordov'},
    {id:'out',type:'extract',tile:'e',needs:['codes','rocket','general'],text:'Reach the plane (northeast)'}
  ],
  zones:[{id:'postern',x:12.5,y:18.5,r:3},{id:'gate',x:24.5,y:33,r:3.5},{id:'inside',x:22,y:20,r:4}],
  onDone:{rocket:(W)=>{W.raiseAlarm(29.5,20.5,45,true);}},
  dialogue:{
    start:[{who:'overlord',text:'The Citadel. Kordov\'s rocket goes up at midnight. It does NOT go up.'},
           {who:'veil',text:'Evening, darlings. I\'ve been inside for three weeks. The coffee is dreadful.'},
           {who:'veil',text:'The riflemen think I\'m one of them. Keep the officers and the dogs away from me.'},
           {who:'hawk',text:'Good to finally have someone on the inside.'}],
    zone_postern:[{who:'veil',text:'Small gate on the west wall, one guard. Let me chat him up, and someone slips past while he\'s busy.'}],
    zone_gate:[{who:'veil',text:'Captain Orlov is on the main gate. He knows every face. I\'m not walking past him.'}],
    zone_inside:[{who:'ghost',text:'Kordov walks a loop through the yard. Towers on two corners. Pick your moment.'}],
    blown:[{who:'veil',text:'Well. That\'s my cover gone. Find me a body my size.'}],
    alarm:[{who:'overlord',text:'Citadel alarm! They\'ll double the launch guard. Get out of sight.'}],
    obj_codes:[{who:'veil',text:'Codes in hand. Kordov can\'t launch anything now. Not even on his birthday.'}],
    obj_general:[{who:'hawk',text:'Kordov\'s down.'},{who:'overlord',text:'Then Iron Dawn has no father. Finish it.'}],
    obj_rocket:[{who:'sparks',text:'Iron Dawn just became Iron Dusk!'},{who:'overlord',text:'Rocket destroyed! The whole citadel is coming for you. RUN.'}],
    intel:[{who:'overlord',text:'Keep it. Somebody will want to write a book about this.'}],
    extract:[{who:'overlord',text:'The plane is on the northeast airstrip. All of you, home. That\'s an order.'}],
    lowhp:[{who:'veil',text:'Someone\'s bleeding on my uniform. Find cover!'}]
  },
  cam:[8,32]
},{
  id:'m5', arc:'II', no:'5', name:'Iron Rail', sub:'Varna Ravine · 1963 · Night', debrief:'The Black Bear went into the ravine with Kordov\'s last shipment aboard. In the wreckage: crates addressed to "THE ARCHITECT, Glass Observatory." And a prisoner manifest with one name circled: N. ASHBY.',
  light:{dark:.66}, snow:.8, par:330, mapPos:[.68,.26],
  brief:`<p>Kordov is gone, but his war isn't over. The armored train <b>Black Bear</b> is carrying the last Iron Dawn hardware east, and it has to cross the <b>Varna Ravine</b> on a single rail bridge.</p>
         <p><b>Blow the bridge before the train arrives.</b> The clock is running from the moment you land. A <b>patrol locomotive</b> shuttles along the west track with a headlamp. It sees like a searchlight, and it <b>flattens anyone on the rails</b>. Cross behind it, never in front.</p>
         <p>Field dressings (+1 HP) and rifle ammo are hidden around the map. Walk over them to pick them up.</p>`,
  map:(()=>{const g=gridNew(48,34,'.');gridBox(g,0,0,47,33,'T');
    for(let y=1;y<=32;y++)for(let x=1;x<=21;x++)if(hash(x,y,51)<.13)g[y][x]='T';
    for(let y=1;y<=32;y++)for(let x=26;x<=46;x++)if(hash(x,y,52)<.22)g[y][x]='T';
    gridRect(g,22,1,25,32,'v');
    gridRect(g,1,10,21,14,'.');gridRect(g,26,10,46,14,'.');
    gridRect(g,1,12,46,12,'h');gridRect(g,22,12,25,12,'j');
    gridRect(g,1,26,8,32,'.');gridRect(g,1,1,7,5,'.');gridRect(g,2,2,4,3,'e');
    gridRect(g,4,4,4,11,'r');gridRect(g,5,13,5,26,'r');
    gridRect(g,11,3,20,9,',');gridRect(g,12,4,15,6,'B');gridRect(g,18,4,20,5,'H');
    gridRect(g,8,15,9,16,'H');gridSet(g,[[19,15]],'W');
    gridSet(g,[[14,16],[15,16],[16,16]],'o');gridSet(g,[[12,10],[13,10],[17,9]],'c');
    gridSet(g,[[10,14],[16,10],[19,9],[6,11]],'L');
    gridSet(g,[[17,14],[18,14],[20,9],[20,10],[11,20],[12,20],[11,21],[2,8],[3,8],[14,24],[15,24]],'g');
    gridRect(g,1,15,4,25,'.');
    return gridRows(g);})(),
  squad:[{key:'hawk',x:3.5,y:28.5},{key:'ghost',x:4.5,y:28.5},{key:'veil',x:3.5,y:29.5},{key:'sparks',x:4.5,y:29.5}],
  loadout:{ghost:{ammo:3,smoke:1},sparks:{noise:3,charges:1},veil:{sedate:2,disguised:true}},
  guards:[
    {tag:'train',type:'train',route:[[2.5,12.5],[20.5,12.5]],waits:[5,5]},
    {tag:'bridgeA',post:[21.5,11.5],a1:.85*PI,a2:1.15*PI},
    {tag:'bridgeB',type:'officer',name:'Lt. Brenko',post:[21.5,13.5],a1:.55*PI,a2:.95*PI},
    {tag:'tower',type:'tower',post:[19.5,15.5],a1:.95*PI,a2:1.35*PI},
    {tag:'qm',route:[[13.5,8.5],[19.5,8.5]]},
    {tag:'campN',post:[17.5,3.5],a1:.3*PI,a2:.7*PI},
    {tag:'south',route:[[6.5,20.5],[17.5,22.5]]},
    {tag:'dog',type:'dog',route:[[3.5,14.5],[18.5,14.5]]},
    {tag:'signal',post:[9.5,17.5],a1:1.3*PI,a2:1.7*PI},
    {tag:'north',route:[[5.5,6.5],[10.5,9.5]]}
  ],
  items:[{id:'m5med',kind:'medkit',x:11.5,y:24.5,label:'Dressing'},{id:'m5ammo',kind:'ammo',x:16.5,y:20.5,label:'Ammo'},
         {id:'i5a',kind:'intel',x:14.5,y:3.5,label:'Waybill',title:'Black Bear waybill',text:'"Car 4: navigation gyroscopes, 12 crates. Car 5: one (1) sealed case, NOT TO BE OPENED BEFORE THE OBSERVATORY. Signed for: THE ARCHITECT."'},
         {id:'i5b',kind:'intel',x:2.5,y:20.5,label:'Note',title:'A scribbled note',text:'"The prisoner taken at Velsk will not talk. The Architect says the cold will make her talk. Moving her to the Glass Observatory on Thursday."'}],
  reinforce:{x:14.5,y:7.5,max:3},
  objectives:[
    {id:'bridge',type:'destroy',x:23.5,y:12.5,text:'Blow the rail bridge',collapse:true},
    {id:'clock',type:'timer',t:360,until:'bridge',text:'…before the Black Bear arrives',fail:'The Black Bear thunders across the bridge. Mission failed.',
      crash:{delay:10,dur:4,x1:46.5,x2:26,y:12.5}},
    {id:'out',type:'extract',tile:'e',needs:['bridge'],text:'Reach the truck (northwest)'}
  ],
  zones:[{id:'rails',x:8,y:12.5,r:2.2},{id:'bridge',x:20,y:12.5,r:3},{id:'drums',x:15,y:17,r:4,who:'ghost'}],
  dialogue:{
    start:[{who:'overlord',text:'The Black Bear is an armored train, and it\'s six minutes out. That bridge goes down before it arrives, or everything Kordov built rolls east.'},
           {who:'sparks',text:'Six minutes? I\'ve rigged bridges in four. Usually without an audience.'},
           {who:'veil',text:'The officer on the bridge sees through uniforms, darlings. Find another way past him.'}],
    zone_rails:[{who:'hawk',text:'That patrol engine runs the line with a headlamp. Cross behind it, never in front.'}],
    zone_bridge:[{who:'sparks',text:'I need to be ON the bridge to set the charge. Get those two off it.'}],
    zone_drums:[{who:'ghost',text:'Fuel drums right below the tower. One round and the tower has a very bad night.'}],
    timer30:[{who:'overlord',text:'Thirty seconds! I can hear it on the radio!'}],
    obj_bridge:[{who:'sparks',text:'Bridge is OUT!'},{who:'overlord',text:'Now get to the truck. And maybe stay to watch.'}],
    crash:[{who:'ghost',text:'Headlights. East side. It\'s not stopping…'},{who:'hawk',text:'It can\'t stop.'}],
    alarm:[{who:'overlord',text:'They know you\'re there. The clock doesn\'t care. Keep moving!'}],
    intel:[{who:'overlord',text:'"The Architect"… and a prisoner from Velsk. I need to see that note the moment you\'re back.'}],
    extract:[{who:'overlord',text:'Truck\'s in the northwest. Go.'}]
  },
  cam:[5,26]
},
{
  id:'m6', arc:'II', no:'6', name:'White Silence', sub:'Glass Observatory · 1963 · Night', debrief:'Wren is safe, and the first thing she says over the radio is "Hi, Mum." Colonel Ashby takes a long moment before she answers. Wren brought out one more thing: the Architect has gone north, to a polar station called Aurora.',
  light:{dark:.62}, snow:.5, par:840, mapPos:[.12,.44],
  brief:`<p>The prisoner from Velsk is <b>Lt. Nora Ashby</b>, call sign <b>WREN</b>, a radio operator and Colonel Ashby's daughter. She's held in the cell block of the <b>Glass Observatory</b>, a mountain-top fortress lit like a stage.</p>
         <p><b>Cut the power</b> at the generator (stand next to it and hold <b>Sabotage</b> for 3 seconds). That kills the lamps and halves the searchlight range, but it brings guards running to check. Then <b>pick the cell lock</b> to free Wren. Once she's free, she's yours to control: 2 HP, no weapons, and she has to reach the cable car with everyone else.</p>`,
  map:(()=>{const g=gridNew(44,40,'.');gridBox(g,0,0,43,39,'X');
    for(let y=1;y<=38;y++)for(let x=1;x<=42;x++){if(x>=9&&x<=34&&y>=7&&y<=25)continue;const h=hash(x,y,61);if(h<.07)g[y][x]='X';else if(h<.15)g[y][x]='T';}
    gridRect(g,2,10,5,30,'v');gridRect(g,38,14,41,32,'v');
    gridRect(g,9,6,35,6,'.');gridRect(g,9,26,35,27,'.');gridRect(g,9,6,9,27,'.');gridRect(g,35,6,35,27,'.');
    gridBox(g,10,7,34,25,'#');gridRect(g,11,8,33,24,',');g[25][21]='r';g[25][22]='r';
    gridRect(g,21,26,22,35,'r');gridRect(g,18,34,25,37,'.');
    gridRect(g,36,2,41,5,'.');gridRect(g,38,2,40,3,'e');gridRect(g,35,4,35,6,'r');gridRect(g,36,4,37,4,'r');
    gridRect(g,18,11,20,13,'O');gridRect(g,24,9,30,12,'B');gridRect(g,12,16,16,19,'B');
    gridBox(g,26,17,30,21,'#');gridRect(g,27,18,29,20,'k');g[21][28]='Y';
    gridSet(g,[[13,10]],'P');gridSet(g,[[14,9]],'c');gridSet(g,[[11,8],[33,24]],'W');
    gridSet(g,[[15,14],[22,15],[31,15],[17,22],[25,22],[22,9],[12,23]],'L');
    gridSet(g,[[23,18],[24,18],[19,21],[32,9]],'c');
    gridSet(g,[[8,15],[8,16],[7,16],[36,20],[36,21],[20,30],[23,30],[24,30],[31,28]],'g');
    return gridRows(g);})(),
  squad:[{key:'hawk',x:20.5,y:35.5},{key:'ghost',x:21.5,y:35.5},{key:'veil',x:22.5,y:35.5},{key:'sparks',x:23.5,y:35.5},{key:'wren',x:28.5,y:19.5,npc:true}],
  loadout:{ghost:{ammo:4,smoke:2},sparks:{noise:3,charges:1},veil:{sedate:3,disguised:true}},
  guards:[
    {tag:'twrNW',type:'tower',post:[11.5,8.5],a1:.05*PI,a2:.45*PI},
    {tag:'twrSE',type:'tower',post:[33.5,24.5],a1:1.05*PI,a2:1.45*PI},
    {tag:'gateW',post:[20.5,26.5],a1:.3*PI,a2:.7*PI},
    {tag:'gateE',type:'officer',name:'Maj. Stahl',post:[23.5,26.5],a1:.3*PI,a2:.7*PI},
    {tag:'yard',route:[[13.5,21.5],[24.5,21.5],[24.5,14.5],[13.5,14.5]],loop:true},
    {tag:'lab',route:[[24.5,13.5],[32.5,13.5]]},
    {tag:'cell',post:[28.5,22.5],a1:.3*PI,a2:.7*PI},
    {tag:'gen',post:[14.5,11.5],a1:.1*PI,a2:.6*PI},
    {tag:'barr',post:[17.5,17.5],a1:-.2*PI,a2:.2*PI},
    {tag:'dog',type:'dog',route:[[9.5,6.5],[35.5,6.5],[35.5,26.5],[9.5,26.5]],loop:true},
    {tag:'road',route:[[21.5,33.5],[21.5,28.5]]},
    {tag:'cable',post:[37.5,5.5],a1:.8*PI,a2:1.2*PI}
  ],
  items:[{id:'m6med',kind:'medkit',x:31.5,y:28.5,label:'Dressing'},{id:'m6med2',kind:'medkit',x:12.5,y:9.5,label:'Dressing'},{id:'m6ammo',kind:'ammo',x:8.5,y:20.5,label:'Ammo'},
         {id:'i6a',kind:'intel',x:32.5,y:10.5,label:'Star chart',title:'Annotated star chart',text:'Not stars: orbits. Someone has drawn a satellite path over the pole in red pencil, and written in the margin: "AURORA sees everything. Then AURORA speaks."'},
         {id:'i6b',kind:'intel',x:16.5,y:23.5,label:'Interrogation log',title:'Interrogation log',text:'"Day 9. Prisoner sang the same song for six hours. Day 10. Prisoner taught the guard the song. Day 11. Guard requested a transfer."'}],
  reinforce:{x:14.5,y:20.5,max:3,dog:true},
  objectives:[
    {id:'power',type:'interact',x:13.5,y:10.5,dur:3,verb:'Sabotage',effect:'power',text:'Cut the power at the generator'},
    {id:'rescue',type:'interact',x:28.5,y:21.5,dur:3,verb:'Pick lock',effect:'free',door:[28,21],text:'Pick the cell lock and free WREN'},
    {id:'out',type:'extract',tile:'e',needs:['power','rescue'],text:'Everyone, Wren included, to the cable car'}
  ],
  zones:[{id:'gate',x:21.5,y:29,r:3},{id:'cell',x:28.5,y:22.5,r:3}],
  dialogue:{
    start:[{who:'overlord',text:'Glass Observatory. They\'re holding one of ours in the cell block. Her call sign is WREN.'},{who:'hawk',text:'Colonel… your voice just changed.'},
           {who:'overlord',text:'Her name is Nora. She\'s my daughter. Bring her home, Sergeant.'}],
    zone_gate:[{who:'veil',text:'A major on the gate. Majors read faces. Let\'s not give him mine.'}],
    zone_cell:[{who:'wren',text:'(through the door) Took your time! There\'s a guard right outside, by the way.'}],
    obj_power:[{who:'sparks',text:'Lights out!'},{who:'ghost',text:'The searchlights are down to half. They\'re running around blind.'}],
    obj_rescue:[{who:'wren',text:'Oh, thank God. Hi! Who are you lot? Never mind. Which way is out?'},{who:'overlord',text:'Nora. …Stay close to them.'}],
    alarm:[{who:'wren',text:'That\'s the alarm. They\'ll check my cell first!'}],
    lowhp:[{who:'overlord',text:'Get her out of the line of fire!'}],
    intel:[{who:'wren',text:'They kept saying "Aurora". I don\'t think they meant the lights.'}],
    extract:[{who:'overlord',text:'Cable car, northeast. All of you. All of you.'}]
  },
  cam:[21,33]
},
{
  id:'m7', arc:'II', no:'7', name:'Polar Night', sub:'Aurora Station · 1963 · Polar night · Blizzard', debrief:'The Aurora array is twisted wreckage under the northern lights, and the Architect, Dr. Elena Voss, is handcuffed in the back of the plane, complaining about the coffee. Shadow Squad flies home through the aurora. Operation complete. For now.',
  light:{dark:.72,tint:'10,30,30'}, snow:1.1, weather:'blizzard', aurora:true, par:1020, mapPos:[.6,.07],
  brief:`<p>The man behind everything is a woman: <b>Dr. Elena Voss, "the Architect."</b> At <b>Aurora Station</b> on the polar ice she has built a transmitter array to talk to a satellite that shouldn't exist.</p>
         <p><b>Destroy the array</b> and <b>take Voss ALIVE</b>. Riflemen and dogs are fine to kill, but Voss has to be <b>sedated (VEIL) or subdued (HAWK's knife does it non-lethally on her)</b>, then <b>carried</b> by Hawk to the plane. If she dies, the mission fails. Shooting her is blocked, but explosions don't check who's nearby.</p>
         <p>Open-water leads cut through the ice, which is DRIFT's territory. Bonus: cut the station power.</p>`,
  map:(()=>{const g=gridNew(48,40,'i');gridBox(g,0,0,47,39,'X');
    for(let y=1;y<=38;y++)for(let x=1;x<=46;x++){const h=hash(x,y,71);if(h<.05)g[y][x]='X';}
    for(let t=0;t<60;t++){const x=Math.round(6+t*.62),y=Math.round(30-t*.38+Math.sin(t*.4)*2);gridRect(g,x,y,x+1,y+1,'~');}
    for(let t=0;t<26;t++){const x=Math.round(30+Math.sin(t*.3)*2),y=14+t;gridRect(g,x,y,x+1,y,'~');}
    gridRect(g,1,17,6,23,'.');
    gridRect(g,14,14,26,24,',');gridRect(g,16,16,20,19,'H');gridRect(g,22,20,25,22,'B');
    gridRect(g,32,6,40,13,',');gridSet(g,[[36,9]],'R');gridSet(g,[[34,8],[38,8],[34,11],[38,11]],'L');
    gridBox(g,13,13,27,25,'f');g[19][13]=',';g[25][20]=',';g[13][22]=',';
    gridSet(g,[[15,15]],'P');gridSet(g,[[24,15],[25,15]],'o');gridSet(g,[[14,24],[26,24]],'W');gridSet(g,[[17,23],[18,23]],'c');
    gridRect(g,38,33,45,35,'.');gridRect(g,40,34,44,34,'e');
    gridSet(g,[[16,22],[21,15],[23,23]],'L');
    gridSet(g,[[9,18],[9,19],[10,19],[29,12],[30,12],[41,15],[42,15],[36,28],[37,28],[11,30],[12,30]],'g');
    gridRect(g,36,14,40,16,',');
    return gridRows(g);})(),
  squad:[{key:'hawk',x:2.5,y:19.5},{key:'ghost',x:3.5,y:19.5},{key:'sparks',x:2.5,y:20.5},{key:'drift',x:3.5,y:20.5},{key:'veil',x:2.5,y:21.5}],
  loadout:{ghost:{ammo:4,smoke:2},sparks:{noise:3,charges:1},drift:{ammo:3,charges:1},veil:{sedate:3,disguised:true}},
  guards:[
    {tag:'voss',type:'civ',name:'Dr. Voss',vip:true,route:[[21.5,20.5],[21.5,14.5],[33.5,10.5],[36.5,12.5]],waits:[6,1,2,6]},
    {tag:'vossguard',type:'officer',name:'Col. Rusk',route:[[20.5,21.5],[20.5,15.5],[32.5,11.5],[35.5,13.5]],waits:[6,1,2,6]},
    {tag:'twrW',type:'tower',post:[14.5,24.5],a1:1.05*PI,a2:1.45*PI},
    {tag:'twrE',type:'tower',post:[26.5,24.5],a1:1.55*PI,a2:1.95*PI},
    {tag:'arrayN',post:[36.5,7.5],a1:1.3*PI,a2:1.7*PI},
    {tag:'arrayS',route:[[33.5,12.5],[39.5,12.5],[39.5,7.5]]},
    {tag:'gen',post:[16.5,14.5],a1:.1*PI,a2:.5*PI},
    {tag:'lab',route:[[15.5,20.5],[25.5,17.5]]},
    {tag:'dog1',type:'dog',route:[[12.5,12.5],[28.5,12.5],[28.5,26.5],[11.5,26.5]],loop:true},
    {tag:'dog2',type:'dog',route:[[33.5,15.5],[44.5,20.5],[40.5,31.5]]},
    {tag:'plane',post:[41.5,32.5],a1:.8*PI,a2:1.4*PI},
    {tag:'boat',type:'boat',route:[[30.5,16.5],[28.5,30.5]]},
    {tag:'ice',route:[[8.5,26.5],[22.5,32.5]]}
  ],
  items:[{id:'m7med',kind:'medkit',x:11.5,y:24.5,label:'Dressing'},{id:'m7med2',kind:'medkit',x:44.5,y:24.5,label:'Dressing'},{id:'m7ammo',kind:'ammo',x:27.5,y:33.5,label:'Ammo'},
         {id:'i7a',kind:'intel',x:40.5,y:8.5,label:'Transmission',title:'Aurora transmission log',text:'"Contact. The satellite answered on 21.4 MHz. It is not one of ours. It is not one of theirs." The page has been torn out and put back in.'},
         {id:'i7b',kind:'intel',x:6.5,y:33.5,label:'Photo',title:'An old photograph',text:'Two young women in lab coats, laughing, Cambridge 1947. One is Elena Voss. The other is unmistakably a young Margaret Ashby.'}],
  reinforce:{x:24.5,y:23.5,max:3,dog:true},
  objectives:[
    {id:'array',type:'destroy',x:36.5,y:9.5,text:'Destroy the Aurora array'},
    {id:'voss',type:'capture',tag:'voss',tile:'e',text:'Take Dr. Voss ALIVE and carry her to the plane'},
    {id:'power',type:'interact',x:15.5,y:15.5,dur:3,verb:'Sabotage',effect:'power',text:'Bonus: cut the station power',optional:true},
    {id:'out',type:'extract',tile:'e',needs:['array','voss'],text:'Everyone to the plane (southeast)'}
  ],
  zones:[{id:'water',x:10,y:26,r:3,who:'drift'},{id:'station',x:20,y:19,r:6},{id:'array',x:36,y:10,r:5}],
  dialogue:{
    start:[{who:'overlord',text:'Aurora Station. Dr. Elena Voss. I want her alive, and I want her array in pieces.'},
           {who:'veil',text:'Alive is harder than dead, darlings. Don\'t let Sparks near her.'},{who:'sparks',text:'Hey!'},
           {who:'drift',text:'Open water in the ice. That\'s my road.'}],
    zone_station:[{who:'hawk',text:'Voss walks between the lab and the array with a colonel at her shoulder. He\'s an officer, so keep Veil clear of him.'}],
    zone_array:[{who:'sparks',text:'One charge at the base and that array is scrap. Mind the blast if Voss is nearby.'}],
    zone_water:[{who:'drift',text:'Patrol boat in the eastern lead. I\'ll time it.'}],
    obj_array:[{who:'overlord',text:'Aurora is silent. Whatever was listening up there just lost its friend.'}],
    obj_voss:[{who:'veil',text:'One Architect, gift-wrapped.'},{who:'overlord',text:'…Hello, Elena.'}],
    obj_power:[{who:'ghost',text:'Station\'s dark. Only the aurora now.'}],
    alarm:[{who:'overlord',text:'Alarm! If they move Voss to a bunker, we lose her. Stay on her!'}],
    intel:[{who:'overlord',text:'…Where did you find that? Never mind. Keep moving.'}],
    extract:[{who:'overlord',text:'The plane\'s on the southeast runway. Bring everyone home. That includes her.'}]
  },
  cam:[5,20]
}];
