'use strict';
/* ============================================================
   UI — touch-first input, HUD, action ring, Plan Mode, screens.
   Phone:  tap = select / move / act    double-tap ground = run
           drag = pan    pinch = zoom   long-press guard = watch
   Keys:   1-3 select · C crouch · R run · Q/E/F skills · Space plan/GO
           V cones · Z rewind · F5 save · F9 load · P/Esc pause · WASD pan
   ============================================================ */
const UI={mode:'title',dirty:true,ring:null,lastTap:null};
const $=id=>document.getElementById(id);
const ICON={
  rewind:'M11 18l-6-6 6-6M19 18l-6-6 6-6', save:'M5 4h11l3 3v13H5zM8 4v5h7V4M8 20v-6h8v6', eye:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  menu:'M5 7h14M5 12h14M5 17h14', crouch:'M14 6.5a1.8 1.8 0 1 0 0 .1M7 19h4l2-4 3 4h3M9 12l4-2 3 3', run:'M14 4.5a1.8 1.8 0 1 0 0 .1M6 20l3.5-5 3 2 2.5 3M7 10l4-3 3 2 2 3h3M11 7l-1 6',
  knife:'M5 19l8-8M13 11l6-7 1 1-5 8zM5 19l-1 1', carry:'M8 8h8v4H8zM6 20l2-8M18 20l-2-8M12 4v4', drop:'M12 4v12M7 11l5 5 5-5M5 20h14',
  whistle:'M3 13h9a4 4 0 1 1-4 4M12 13l5-4M16 7l3 2M19 5v2', shoot:'M12 3v5M12 16v5M3 12h5M16 12h5M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  smoke:'M6 17a4 4 0 0 1 0-8 5 5 0 0 1 9.5-1.5A4 4 0 0 1 18 17zM9 20h6', noise:'M4 10h4l5-4v12l-5-4H4zM16 9a4 4 0 0 1 0 6M19 6.5a7.5 7.5 0 0 1 0 11',
  charge:'M10 21a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM13 9l3-3M16 6l1-2 2 1', take:'M7 12V6a1.5 1.5 0 0 1 3 0v5M10 10V5a1.5 1.5 0 0 1 3 0v5M13 10V6a1.5 1.5 0 0 1 3 0v6c0 4-2 7-6 7s-5-2-6-5l-1-3a1.5 1.5 0 0 1 3-1l1 2',
  watch:'M2 12s4-6 10-6 10 6 10 6-4 6-10 6S2 12 2 12zM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5z',
  harpoon:'M3 21l14-14M17 7l1-4 3 3-4 1M14 6l4 4M6 18l-2-2', limpet:'M5 15a7 4 0 0 0 14 0zM12 11V6M9 6h6M4 19h16',
  distract:'M4 5h12v8H9l-4 3v-3H4zM15 9h5v7h-1v3l-3-3h-3', sedate:'M5 19l4-4M8 12l4 4M10 10l6-6 4 4-6 6zM15 5l4 4',
  uniform:'M8 4l-4 3 2 4 2-1v10h8V10l2 1 2-4-4-3-2 2h-4z', interact:'M14 6a4 4 0 0 0-5 5l-5 5 3 3 5-5a4 4 0 0 0 5-5l-3 2-2-2z', intel:'M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7'
};
const icon=k=>`<svg class="i" viewBox="0 0 24 24"><path d="${ICON[k]}"/></svg>`;
const SKILLS={
  hawk:[{k:'knife',label:'Knife',key:'Q',target:'guard'},{k:'carry',label:'Carry',key:'E',target:'body'},{k:'whistle',label:'Whistle',key:'F',instant:true}],
  ghost:[{k:'shoot',label:'Shoot',key:'Q',target:'guard',count:'ammo'},{k:'smoke',label:'Smoke',key:'E',target:'ground',count:'smoke'}],
  sparks:[{k:'noise',label:'Noise',key:'Q',target:'ground',count:'noise'},{k:'charge',label:'Charge',key:'E',target:'objective',count:'charges'}],
  drift:[{k:'shoot',label:'Harpoon',icon:'harpoon',key:'Q',target:'guard',count:'ammo'},{k:'charge',label:'Limpet',icon:'limpet',key:'E',target:'objective',count:'charges'}],
  wren:[],
  veil:[{k:'distract',label:'Distract',key:'Q',target:'guard'},{k:'sedate',label:'Sedate',key:'E',target:'guard',count:'sedate'},{k:'uniform',label:'Uniform',key:'F',target:'body'}]
};
const HINTS={knife:'Tap a guard: HAWK sneaks up and knifes him',carry:'Tap a body to pick it up',shoot:'Tap a guard within 9 tiles with a clear shot',
  smoke:'Tap the ground (7 tiles max) to throw smoke, which blocks sight',noise:'Tap the ground (7 tiles max) to throw a noisemaker',charge:'Tap the target to plant the explosive',
  distract:'Tap a rifleman: VEIL walks over and keeps him talking (he turns his back)',sedate:'Tap a guard next to VEIL: silent, but witnesses blow her cover',uniform:'Tap a body to take its uniform'};

/* ---------- toasts ---------- */
function toast(msg,color='#fff'){const el=document.createElement('div');el.className='toast';el.style.borderColor=color;el.textContent=msg;
  const box=$('toasts');box.appendChild(el);while(box.children.length>3)box.firstChild.remove();setTimeout(()=>el.remove(),3000);}
function hudDirty(){UI.dirty=true;}

/* ---------- squad cards ---------- */
function drawPortrait(canvas,key,dead){
  const c=canvas.getContext('2d'),w=canvas.width,h=canvas.height;c.clearRect(0,0,w,h);
  const im=ART.ui['portrait_'+key];
  if(im)c.drawImage(im,0,0,w,h);
  else{const P_=PORTRAIT_LOOK[key]||PORTRAIT_LOOK.hawk,g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,P_.bg||'#1c2a3c');g.addColorStop(1,'#0a0f16');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.save();c.scale(w/60,h/60);
    c.fillStyle=P_.uniform;ell(c,30,64,26,18);c.fill();c.fillStyle=shade(P_.uniform,-.3);c.fillRect(24,40,12,10);
    if(P_.hair){c.fillStyle=P_.hair;ell(c,30,27,14,15);c.fill();}
    c.fillStyle=P_.skin;ell(c,30,30,12,14);c.fill();c.fillStyle='#111';c.fillRect(24,29,3,2.4);c.fillRect(33,29,3,2.4);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(27,38,6,1.6);
    c.fillStyle=P_.hatColor;
    if(P_.hat==='beret'){c.beginPath();c.ellipse(32,18,15,6,-.2,0,TAU);c.fill();c.fillStyle='#c9a227';c.fillRect(20,18,3,3);c.fillStyle='rgba(30,40,20,.4)';c.fillRect(21,33,7,1.5);c.fillRect(33,34,6,1.5);}
    else if(P_.hat==='hood'){c.beginPath();c.ellipse(30,28,18,20,0,0,TAU);c.fill();c.fillStyle=P_.skin;ell(c,30,32,10,12);c.fill();c.fillStyle='#4a7aa0';c.fillRect(25,30,2.4,2);c.fillRect(33,30,2.4,2);}
    else if(P_.hat==='watch'){c.beginPath();c.ellipse(30,22,13,10,0,PI,0);c.fill();c.fillStyle=shade(P_.hatColor,.15);c.fillRect(17,19,26,5);c.fillStyle='#c4661c';c.fillRect(8,46,6,14);c.fillRect(46,46,6,14);}
    else if(P_.hat==='mask'){c.beginPath();c.ellipse(30,24,14,12,0,PI,0);c.fill();c.fillRect(16,23,28,3);c.fillStyle='rgba(120,200,220,.55)';rr(c,20,24,20,9,3);c.fill();c.strokeStyle='#0c1418';c.lineWidth=1.5;c.stroke();
      c.fillStyle='#e6c23a';c.fillRect(44,30,3,14);}
    else if(P_.hat==='scarf'){c.fillStyle='#2a1f12';c.beginPath();c.ellipse(30,22,14,9,0,PI,0);c.fill();c.fillStyle=P_.hatColor;c.fillRect(18,40,24,6);c.fillStyle='#b0303c';c.fillRect(27,35,6,2);}
    else if(P_.hat==='officer'){c.beginPath();c.ellipse(30,18,16,5,0,0,TAU);c.fill();c.fillRect(19,10,22,8);c.fillStyle='#111';c.beginPath();c.ellipse(30,21,12,3,0,0,TAU);c.fill();c.fillStyle='#d9b23a';c.fillRect(28,11,4,3);c.fillStyle='#d9b23a';c.fillRect(8,48,10,3);c.fillRect(42,48,10,3);}
    c.restore();}
  if(dead){c.fillStyle='rgba(120,0,0,.5)';c.fillRect(0,0,w,h);}
}
const PORTRAIT_LOOK={
  hawk:{uniform:'#55663a',skin:'#c8946a',hat:'beret',hatColor:'#2d5a2a'},ghost:{uniform:'#c9d1d8',skin:'#e7c3a6',hat:'hood',hatColor:'#e9eef2'},
  sparks:{uniform:'#5a653c',skin:'#7a4f33',hat:'watch',hatColor:'#3e4a2a'},drift:{uniform:'#22343c',skin:'#a8724e',hat:'mask',hatColor:'#16242a',bg:'#123038'},
  veil:{uniform:'#2c2633',skin:'#e2b896',hat:'scarf',hatColor:'#8a3fa8',hair:'#2a1f12',bg:'#2a1830'},
  wren:{uniform:'#5a4a44',skin:'#e8c4a8',hat:'bare',hatColor:'#7a4a2a',hair:'#7a4a2a',bg:'#30202a'},
  overlord:{uniform:'#3f4a3a',skin:'#e0bca0',hat:'officer',hatColor:'#3a4636',hair:'#c9c9c9',bg:'#2b2418'}
};
const SPEAKER={overlord:{name:'OVERLORD',full:'Col. Margaret Ashby',color:'#ffcf6a'}};
const speaker=k=>SQUAD_DEFS[k]?{name:SQUAD_DEFS[k].name,color:SQUAD_DEFS[k].color}:SPEAKER[k]||{name:k.toUpperCase(),color:'#fff'};
function buildCards(){
  const box=$('cards');box.innerHTML='';box.classList.toggle('many',G.squad.length>=5);
  for(const c of G.squad){const s=SQUAD_DEFS[c.key],d=document.createElement('div');d.className='card';d.dataset.id=c.id;d.style.setProperty('--c',s.color);
    d.innerHTML=`<canvas width="108" height="108"></canvas><div class="nm" style="color:${s.color}">${s.name}</div><div class="hp">${'<i></i>'.repeat(c.maxHp)}</div><div class="ord">ORDER</div><div class="st"></div>`;
    d.addEventListener('click',()=>{if(UI.mode!=='play')return;ac();if(G.sel===c.id&&!c.dead){cam.follow=c.id;centerOn(c.x,c.y);}select(c.id);});box.appendChild(d);}
  for(const d of box.children)drawPortrait(d.querySelector('canvas'),G.squad[+d.dataset.id].key,false);
  cardsState();resize();
}
function cardsState(){document.querySelectorAll('.card').forEach(d=>{const c=G.squad[+d.dataset.id];if(!c)return;
  d.classList.toggle('sel',G.sel===c.id);if(c.dead&&!d.classList.contains('dead')){d.classList.add('dead');drawPortrait(d.querySelector('canvas'),c.key,true);}
  d.querySelectorAll('.hp i').forEach((i,n)=>i.classList.toggle('x',n>=c.hp));
  d.classList.toggle('hasord',!!(G.plan.on&&G.plan.orders[c.id]));
  d.style.opacity=c.freed===false?.55:'';
  const st=d.querySelector('.st');st.textContent=c.freed===false?'CAPTIVE':c.dead?'':c.carrying>=0?'BODY':c.distract>=0?'TALK':c.swim?'SWIM':c.gait==='crouch'?'LOW':c.gait==='run'?'RUN':c.disguised?'DISG':'';});}
function flashCard(id){const d=document.querySelector(`.card[data-id="${id}"]`);if(d){d.classList.remove('hurt');void d.offsetWidth;d.classList.add('hurt');}cardsState();}
function select(i){const c=G.squad[i];if(!c||c.dead)return;if(c.freed===false){toast('Free her first: pick the cell lock.');return;}if(G.sel!==i){sfx('select');if(Math.random()<.45)cbark(c,QUIPS[c.key]);}G.sel=i;G.skill=null;closeRing();cardsState();refreshSkills();}
/* ---------- skill bar ---------- */
function refreshSkills(){
  const box=$('skills');box.innerHTML='';const c=sel();if(!c)return;
  const mk=(ic,label,key,on,fn,dis,cnt)=>{const b=document.createElement('button');b.className='sk'+(on?' on':'');b.disabled=!!dis;
    b.innerHTML=`${icon(ic)}${label}${cnt!=null?` <span class="n">${cnt}</span>`:''}<small>${key}</small>`;b.addEventListener('click',e=>{e.stopPropagation();ac();fn();});box.appendChild(b);};
  mk('crouch','Crouch','C',c.gait==='crouch',()=>setGait('crouch'),c.dead||c.carrying>=0);
  mk('run','Run','R',c.gait==='run',()=>setGait('run'),c.dead||c.carrying>=0);
  for(const s of SKILLS[c.key]){let label=s.label,ic=s.icon||s.k,dis=c.dead,cnt=s.count?c[s.count]:null;
    if(s.k==='uniform'&&c.disguised)dis=true;if(s.k==='distract'&&!c.disguised)dis=true;
    if(s.k==='shoot'&&c.key==='ghost'&&G.skill==='shoot')label='Shoot';
    if(s.k==='carry'&&c.carrying>=0){label='Drop';ic='drop';}
    if(cnt!=null&&cnt<=0)dis=true;
    if(s.k==='charge'&&MISSION.objectives.every(o=>o.type!=='destroy'||G.obj[o.id].done))dis=true;
    mk(ic,label,s.key,G.skill===s.k,()=>useSkill(s.k),dis,cnt);}
  const h=$('hint');if(G.skill&&HINTS[G.skill]){h.textContent=HINTS[G.skill]+' · tap the button again to cancel';h.style.display='block';}else h.style.display='none';
  cardsState();
}
function setGait(g){const c=sel();if(!c||c.dead)return;if(c.carrying>=0){toast("Can't do that while carrying a body.");return;}c.gait=c.gait===g?'walk':g;sfx('ui');refreshSkills();}
function useSkill(k){
  const c=sel();if(!c||c.dead)return;closeRing();
  if(k==='carry'&&c.carrying>=0){issue(c,{t:'drop'});return;}
  if(k==='whistle'){issue(c,{t:'whistle'});return;}
  if(G.skill===k){G.skill=null;refreshSkills();return;}
  if(k==='knife'&&c.carrying>=0){toast('Drop the body first.');return;}
  if(k==='charge'){const targets=MISSION.objectives.filter(o=>o.type==='destroy'&&!G.obj[o.id].done);if(targets.length===1&&!G.plan.on&&false){issue(c,{t:'charge',oi:targets[0].id});return;}}
  G.skill=k;sfx('ui');refreshSkills();
}

/* ---------- HUD ---------- */
function updateHUD(){
  if(!UI.dirty&&(G.time*10|0)===UI._t)return;UI._t=G.time*10|0;UI.dirty=false;
  const objs=MISSION.objectives,main=objs.filter(o=>!o.optional),done=main.filter(o=>G.obj[o.id].done).length;
  const next=main.find(o=>!G.obj[o.id].done&&(o.needs||[]).every(id=>G.obj[id].done))||main.find(o=>!G.obj[o.id].done);
  $('objText').innerHTML=`<b>OBJECTIVE</b>${next?next.text:'Complete'}`;$('objCount').textContent=`${done}/${main.length} ▾`;
  $('objList').innerHTML=objs.map(o=>`<div class="${G.obj[o.id].done?'done':''} ${o.optional?'opt':''}"><span class="ck">${G.obj[o.id].done?'✓':'○'}</span><span>${o.text}${o.type==='timer'&&G.timer&&!G.obj[o.id].done?` (${fmtT(Math.ceil(G.timer.t))})`:''}</span></div>`).join('')
    +`<div class="opt" style="font-size:12px"><span class="ck"></span><span>${DIFFS[G.diff].name} · alarms raised: ${G.stats.alarms}</span></div>`;
  const wx=$('wx');if(G.wx){wx.className=G.wx.phase==='gust'?'on gust':'on';wx.textContent=G.wx.phase==='gust'?'❄ GUST: THEY CAN\'T SEE FAR':G.wx.phase==='warn'?'❄ GUST INCOMING':'❄ BLIZZARD';}else wx.className='';
  document.body.classList.toggle('alarmed',G.alarm.t>0);
  const tm=$('timer');if(G.timer&&!G.obj[G.timer.id].done){tm.style.display='block';tm.textContent='⏱ '+fmtT(Math.ceil(G.timer.t));tm.classList.toggle('low',G.timer.t<60);}else tm.style.display='none';
  const al=$('alarm');if(G.alarm.t>0){al.style.display='block';al.textContent=(VW<520?'⚠ ':'ALARM ')+Math.ceil(G.alarm.t);}else al.style.display='none';
  const t=Math.floor(G.time);$('clock').textContent=Math.floor(t/60)+':'+String(t%60).padStart(2,'0');
  $('bCones').classList.toggle('on',G.showCones);$('bRewind').disabled=RS.hist.length<2;
  const tut=MISSION.tutorial&&MISSION.tutorial[G.tut.step];
  if(tut&&UI.mode==='play'){$('tut').style.display='block';$('tutStep').textContent=`TRAINING ${G.tut.step+1}/${MISSION.tutorial.length} · ${tut.title}`;$('tutText').innerHTML=tut.text;}
  else $('tut').style.display='none';
  let tb=$('tut').style.display==='block'?$('tut').getBoundingClientRect().bottom:($('top').getBoundingClientRect().bottom||50);
  for(const id of['alarm','timer']){const e=$(id);if(e.style.display==='block'&&VW<=520)tb=Math.max(tb,e.getBoundingClientRect().bottom);}
  $('toasts').style.top=(tb+6)+'px';$('tut').style.marginTop=(VW<=520&&(G.alarm.t>0||(G.timer&&!G.obj[G.timer.id].done)))?'34px':'0';
  cardsState();
}
function planChanged(){document.body.classList.toggle('planning',!!G.plan.on);cardsState();refreshSkills();}
function setHUD(show){for(const id of['top','bottom'])$(id).style.display=show?'':'none';if(!show){$('wx').className='';document.body.classList.remove('alarmed');closeDialogue();$('hint').style.display='none';$('tut').style.display='none';$('objList').classList.remove('open');closeRing();document.body.classList.remove('planning');}else resize();}
function onRestored(){G.skill=null;buildCards();refreshSkills();planChanged();hudDirty();closeRing();}

/* ---------- picking ---------- */
function pickAt(sx,sy){
  const k=1.35;let best=null,bd=1e9;
  const test=(kind,o,x,y,z,w,h,flat)=>{const[px,py]=toScreen(x,y,z);const zw=w*cam.zoom*k,zh=h*cam.zoom*k;
    if(Math.abs(sx-px)<zw&&sy<py+(flat?8:6)*cam.zoom*k&&sy>py-zh){const d=Math.hypot(sx-px,sy-(py-(flat?0:h*cam.zoom/2)));if(d<bd){bd=d;best={kind,o};}}};
  for(const c of G.squad)if(!c.dead)test('cmd',c,c.x,c.y,0,12,36);
  for(const g of G.guards){if(g.carriedBy>=0)continue;if(g.dead)test('body',g,g.x,g.y,g.z,15,9,true);else test('guard',g,g.x,g.y,g.z,g.dog?14:13,g.dog?22:40);}
  for(const it of G.items)if(!it.taken)test('item',it,it.x,it.y,0,14,14,true);
  if(!best)for(const o of MISSION.objectives){if((o.type!=='destroy'&&o.type!=='interact')||G.obj[o.id].done)continue;const[px,py]=toScreen(o.x,o.y);const t=tileAtF(o.x,o.y),tall=t==='R'||t==='M';
    if(Math.abs(sx-px)<30*cam.zoom&&sy<py+14*cam.zoom&&sy>py-(tall?175:30)*cam.zoom)best={kind:'target',o};}
  if(!best){for(const dy of[0,10,20]){const w=toGrid(sx,sy+dy*cam.zoom),tx=Math.floor(w.x),ty=Math.floor(w.y);if(tileAt(tx,ty)==='o'){best={kind:'drums',o:{x:tx+.5,y:ty+.5}};break;}}}
  return best;
}
/* ---------- action ring ---------- */
function openRing(sx,sy,opts){
  const r=$('ring');r.innerHTML=`<div class="rc" style="left:${sx}px;top:${sy}px"></div>`;
  const R=72,n=opts.length,start=-PI/2-(n-1)*.45;
  opts.forEach((o,i)=>{let a=start+i*.9,x=sx+Math.cos(a)*R,y=sy+Math.sin(a)*R;x=clamp(x,40,VW-40);y=clamp(y,90,VH-40);
    const b=document.createElement('button');b.className='rb'+(o.cls?' '+o.cls:'');b.style.left=x+'px';b.style.top=y+'px';b.innerHTML=icon(o.icon)+o.label;
    b.addEventListener('pointerup',e=>{e.stopPropagation();closeRing();o.fn();});r.appendChild(b);});
  r.classList.add('open');UI.ring=true;
}
function closeRing(){const r=$('ring');r.classList.remove('open');r.innerHTML='';UI.ring=false;}
$('ring').addEventListener('pointerup',e=>{if(e.target.id==='ring')closeRing();});
function contextActions(hit,c){
  const opts=[];
  if(hit.kind==='target'&&hit.o.type==='interact'){opts.push({icon:'interact',label:hit.o.verb||'Use',fn:()=>issue(c,{t:'interact',oi:hit.o.id})});return opts;}
  if(hit.kind==='guard'){const g=hit.o;
    if(c.key==='hawk'&&c.carrying<0&&!isUnreachable(g))opts.push({icon:'knife',label:g.vip?'Subdue':'Knife',fn:()=>issue(c,{t:'knife',g:g.idn})});
    if(c.key==='ghost'||c.key==='drift'){const why=G.plan.on?null:shotProblem(c,g);const nm=c.key==='drift'?'Harpoon':'Shoot';
      opts.push({icon:c.key==='drift'?'harpoon':'shoot',label:c.ammo>0?`${nm} ${c.ammo}`:'Empty',cls:why?'bad':'',fn:()=>{if(c.ammo<=0){toast(why||'Empty.');return;}if(!G.plan.on&&why){toast(why);return;}issue(c,{t:'shoot',g:g.idn});}});}
    if(c.key==='veil'){
      if(c.disguised&&!g.officer&&!g.dog&&!isUnreachable(g))opts.push({icon:'distract',label:'Distract',fn:()=>issue(c,{t:'distract',g:g.idn})});
      if(c.sedate>0&&!isUnreachable(g))opts.push({icon:'sedate',label:`Sedate ${c.sedate}`,fn:()=>issue(c,{t:'sedate',g:g.idn})});}
    opts.push({icon:'watch',label:g.focus?'Unwatch':'Watch',cls:'watch',fn:()=>toggleWatch(g)});}
  else if(hit.kind==='body'){const b=hit.o;
    if(c.key==='hawk'&&!isUnreachable(b))opts.push({icon:'carry',label:'Carry',fn:()=>issue(c,{t:'carry',g:b.idn})});
    if(c.key==='veil'&&!c.disguised&&!b.stripped&&!b.dog&&!isUnreachable(b))opts.push({icon:'uniform',label:'Uniform',fn:()=>issue(c,{t:'uniform',g:b.idn})});}
  else if(hit.kind==='target'){if((c.key==='sparks'||c.key==='drift')&&c.charges>0)opts.push({icon:c.key==='drift'?'limpet':'charge',label:c.key==='drift'?'Limpet':'Plant',fn:()=>issue(c,{t:'charge',oi:hit.o.id})});
    if(c.key==='ghost'&&c.ammo>0&&tileAtF(hit.o.x,hit.o.y)==='o')opts.push({icon:'shoot',label:'Shoot',fn:()=>issue(c,{t:'shootDrum',x:hit.o.x,y:hit.o.y})});}
  else if(hit.kind==='drums'){if(c.key==='ghost'&&c.ammo>0)opts.push({icon:'shoot',label:'Detonate',fn:()=>issue(c,{t:'shootDrum',x:hit.o.x,y:hit.o.y})});}
  else if(hit.kind==='item')opts.push({icon:hit.o.kind==='intel'?'intel':'take',label:'Take',fn:()=>issue(c,{t:'pickup',item:hit.o.id})});
  return opts;
}
function toggleWatch(g){g.focus=!g.focus;sfx('ui');if(g.focus)toast(g.route?'Showing his cone and patrol route.':'Showing his cone. He stands guard here.','#ffe9a0');}

/* ---------- taps ---------- */
function onTap(sx,sy,btn){
  if(UI.dlg&&sy>VH-($('bottom').offsetHeight||150)-120&&sy<VH-($('bottom').offsetHeight||150)){advanceDialogue();return;}
  for(const e of RS.edge||[])if(Math.hypot(sx-e.x,sy-e.y)<22){select(e.id);const c=G.squad[e.id];centerOn(c.x,c.y);return;}
  const hit=pickAt(sx,sy),w=toGrid(sx,sy),c=sel();
  if(btn===2){if(G.skill){G.skill=null;refreshSkills();return;}if(hit&&hit.kind==='cmd'){select(hit.o.id);return;}if(c&&!c.dead)issue(c,{t:'move',x:w.x,y:w.y});return;}
  if(G.skill&&c&&!c.dead){const sk=G.skill,def=(SKILLS[c.key]||[]).find(q=>q.k===sk)||{},tg=def.target;
    if(tg==='guard'){if(sk==='shoot'&&hit&&(hit.kind==='drums'||(hit.kind==='target'&&tileAtF(hit.o.x,hit.o.y)==='o'))&&c.key==='ghost'){issue(c,{t:'shootDrum',x:hit.o.x,y:hit.o.y});G.skill=null;refreshSkills();return;}
      if(!(hit&&hit.kind==='guard')){toast('Tap a guard.');return;}const g=hit.o;
      if((sk==='knife'||sk==='sedate'||sk==='distract')&&isUnreachable(g)){toast("Can't reach him.");return;}
      if(sk==='distract'&&(g.officer||g.dog)){toast(g.dog?'Dogs don\'t do small talk.':'Officers see straight through her.');return;}
      if(sk==='shoot'&&!G.plan.on){const why=shotProblem(c,g);if(why){toast(why);return;}}
      issue(c,{t:sk,g:g.idn});G.skill=null;}
    else if(tg==='body'){if(!(hit&&hit.kind==='body')){toast('Tap a body.');return;}if(isUnreachable(hit.o)){toast("Can't reach that body.");return;}issue(c,{t:sk==='uniform'?'uniform':'carry',g:hit.o.idn});G.skill=null;}
    else if(tg==='ground'){issue(c,{t:sk,x:w.x,y:w.y});if(G.plan.on)G.skill=null;}
    else if(tg==='objective'){let tgt=hit&&hit.kind==='target'?hit.o:MISSION.objectives.find(o=>o.type==='destroy'&&!G.obj[o.id].done&&Math.hypot(o.x-w.x,o.y-w.y)<2.5);
      if(tgt){issue(c,{t:'charge',oi:tgt.id});G.skill=null;}else{toast('Tap the target.');return;}}
    refreshSkills();return;}
  if(hit&&hit.kind==='cmd'){select(hit.o.id);UI.lastTap=null;return;}
  if(hit&&c&&!c.dead){const opts=contextActions(hit,c);
    if(hit.kind==='guard'&&opts.length===1){toggleWatch(hit.o);return;}
    if(opts.length){openRing(sx,sy,opts);return;}
    if(hit.kind==='body'){toast(c.key==='veil'?(c.disguised?'VEIL is already in uniform.':'That uniform is taken.'):'Only HAWK can carry bodies. VEIL can take a uniform.');return;}
    if(hit.kind==='target'){toast(c.charges>0?'':'Only SPARKS (charges) or DRIFT (limpets) can blow that up.');return;}
    if(hit.kind==='drums'){toast('Fuel drums: GHOST can detonate them from range.');return;}}
  if(!c||c.dead)return;
  const now=performance.now(),lt=UI.lastTap;
  if(lt&&now-lt.t<340&&Math.hypot(sx-lt.x,sy-lt.y)<40&&lt.id===c.id){issue(c,{t:'move',x:w.x,y:w.y,run:true});UI.lastTap=null;toast('Running (loud!)','#ffb24a');return;}
  issue(c,{t:'move',x:w.x,y:w.y,run:c.gait==='run'});UI.lastTap={t:now,x:sx,y:sy,id:c.id};
}
function onLongPress(sx,sy){const hit=pickAt(sx,sy);if(hit&&hit.kind==='guard'){toggleWatch(hit.o);vib(20);}}

/* ---------- pointer / gestures ---------- */
const pointers=new Map();let drag=null,pinch=null,mouse=null,lpTimer=null;
cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('pointerdown',e=>{ac();if(UI.ring)closeRing();cv.setPointerCapture(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pointers.size===2){const[a,b]=[...pointers.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:cam.zoom};drag=null;clearTimeout(lpTimer);}
  else if(pointers.size===1){drag={x:e.clientX,y:e.clientY,moved:false,btn:e.button,lp:false};
    if(e.pointerType!=='mouse'&&UI.mode==='play'){clearTimeout(lpTimer);lpTimer=setTimeout(()=>{if(drag&&!drag.moved){drag.lp=true;onLongPress(drag.x,drag.y);}},480);}}});
cv.addEventListener('pointermove',e=>{
  if(e.pointerType==='mouse')mouse={x:e.clientX,y:e.clientY};
  if(!pointers.has(e.pointerId))return;const prev=pointers.get(e.pointerId);pointers.set(e.pointerId,{x:e.clientX,y:e.clientY});
  if(pinch&&pointers.size===2){const[a,b]=[...pointers.values()];const d=Math.hypot(a.x-b.x,a.y-b.y);cam.zoom=clamp(pinch.z*d/pinch.d,.45,2.4);return;}
  if(drag){const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.moved&&Math.hypot(dx,dy)>10){drag.moved=true;clearTimeout(lpTimer);cam.follow=-1;}
    if(drag.moved){cam.x-=(e.clientX-prev.x)/cam.zoom;cam.y-=(e.clientY-prev.y)/cam.zoom;clampCam();}}});
function endPointer(e){
  if(!pointers.has(e.pointerId))return;pointers.delete(e.pointerId);clearTimeout(lpTimer);
  if(pinch){if(pointers.size<2){pinch=null;drag=null;}return;}
  if(drag&&!drag.moved&&!drag.lp&&UI.mode==='play')onTap(e.clientX,e.clientY,drag.btn);
  drag=null;}
cv.addEventListener('pointerup',endPointer);
cv.addEventListener('pointercancel',e=>{pointers.delete(e.pointerId);drag=null;pinch=null;clearTimeout(lpTimer);});
cv.addEventListener('pointerleave',e=>{if(e.pointerType==='mouse')mouse=null;});
cv.addEventListener('wheel',e=>{e.preventDefault();const before=toGrid(e.clientX,e.clientY);cam.zoom=clamp(cam.zoom*Math.exp(-e.deltaY*.0015),.45,2.4);
  const after=toGrid(e.clientX,e.clientY),[bx,by]=P(before.x,before.y),[ax,ay]=P(after.x,after.y);cam.x+=bx-ax;cam.y+=by-ay;clampCam();},{passive:false});
const keys=new Set();
addEventListener('keydown',e=>{
  const k=e.key.toLowerCase();keys.add(k);
  if(UI.mode==='pause'&&(k==='p'||k==='escape')){resume();return;}
  if(UI.mode!=='play')return;
  if(k>='1'&&k<='4')select(+k-1);
  else if(k==='c')setGait('crouch');else if(k==='r')setGait('run');
  else if(k==='q'||k==='e'||k==='f'){const s=SKILLS[sel().key][k==='q'?0:k==='e'?1:2];if(s)useSkill(s.k);}
  else if(k==='enter'){advanceDialogue();}
  else if(k===' '){e.preventDefault();togglePlan();}
  else if(k==='v')toggleCones();else if(k==='z')doRewind();
  else if(k==='f5'){e.preventDefault();quickSave();}else if(k==='f9'){e.preventDefault();quickLoad();}
  else if(k==='p'||k==='escape'){if(G.skill){G.skill=null;refreshSkills();}else if(UI.ring)closeRing();else pause();}
});
addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function panInput(dt){
  let dx=0,dy=0;const sp=700*dt/cam.zoom;
  if(keys.has('w')||keys.has('arrowup'))dy-=sp;if(keys.has('s')||keys.has('arrowdown'))dy+=sp;
  if(keys.has('a')||keys.has('arrowleft'))dx-=sp;if(keys.has('d')||keys.has('arrowright'))dx+=sp;
  if(mouse&&document.hasFocus()){const m=12;if(mouse.x<m)dx-=sp;if(mouse.x>VW-m)dx+=sp;if(mouse.y<m)dy-=sp;}
  if(dx||dy){cam.x+=dx;cam.y+=dy;cam.follow=-1;clampCam();}
  if(cam.follow>=0){const c=G.squad[cam.follow];if(c&&!c.dead){const[X,Y]=P(c.x,c.y);cam.x+=(X-cam.x)*Math.min(1,dt*4);cam.y+=(Y-cam.y)*Math.min(1,dt*4);}}
}

/* ---------- top buttons ---------- */
$('bRewind').innerHTML=icon('rewind');$('bSave').innerHTML=icon('save');$('bCones').innerHTML=icon('eye');$('bMenu').innerHTML=icon('menu');
$('bRewind').onclick=()=>doRewind();$('bSave').onclick=()=>quickSave();$('bCones').onclick=()=>toggleCones();$('bMenu').onclick=()=>pause();
$('objChip').onclick=()=>$('objList').classList.toggle('open');
$('bPlan').onclick=()=>{ac();togglePlan();};$('bGo').onclick=()=>{planGo();};
$('bPlanX').onclick=()=>{if(Object.keys(G.plan.orders).length){G.plan.orders={};toast('Orders cleared');planChanged();}else{G.plan.on=false;planChanged();}};
function togglePlan(){if(UI.mode!=='play')return;if(G.plan.on){planGo();return;}G.plan.on=true;G.skill=null;sfx('plan');closeRing();planChanged();}
function toggleCones(){G.showCones=!G.showCones;toast(G.showCones?'All vision cones shown':'Cones hidden. Tap a guard and choose Watch to see his.');hudDirty();}
function doRewind(){if(UI.mode!=='play'&&UI.mode!=='end')return;if(rewind(5)){toast('Rewound 5 seconds','#8fd2ff');if(UI.mode==='end'){UI.mode='play';$('overlay').className='hidden';setHUD(true);onRestored();}}else toast('Nothing to rewind yet.');}

/* ---------- screens ---------- */
const OV=$('overlay');
function screen(html,bg){OV.className='';OV.style.backgroundImage=bg||'';OV.innerHTML=html;OV.scrollTop=0;}
function btn(id,fn){const b=$(id);if(b)b.onclick=()=>{ac();sfx('ui');fn();};}
function progress(){return store.get('progress',{});}
function starStr(n,max){return'<span class="stars">'+'★'.repeat(n)+'<i>'+'★'.repeat(max-n)+'</i></span>';}
function showTitle(){
  UI.mode='title';setHUD(false);
  screen(`<div class="panel" style="text-align:center;background:#0a1019b0;max-width:480px">
    <div class="title">SHADOW<br>SQUAD</div><div class="sub">OPERATION IRON DAWN</div>
    <p>Real-time stealth tactics. Three specialists, frozen islands, no second chances. Well, a few.</p>
    <div class="row" style="flex-direction:column"><button class="btn big" id="tPlay">Campaign</button>
    <div class="row" style="margin:0"><button class="btn wide" id="tHelp">How to play</button><button class="btn wide" id="tSet">Settings</button></div>
    <button class="btn" id="tDos">Dossier</button><button class="btn" id="tArt">Art slots (${ART.count}/${ART.slots.length} filled)</button></div></div>`,
    ART.ui.title?`linear-gradient(#0003,#000b),url(${ART.ui.title.src})`:'');
  btn('tPlay',showMissions);btn('tHelp',()=>showHelp(showTitle));btn('tSet',()=>showSettings(showTitle));btn('tArt',()=>showArtSlots(showTitle));btn('tDos',()=>showDossier(showTitle));
}
function showMissions(){
  UI.mode='menu';const pr=progress();
  screen(`<div class="panel"><h2>CAMPAIGN</h2><p>New to the squad? Start with training. It teaches everything in about ten minutes.</p>
    ${MISSIONS.map((m,i)=>{const p=pr[m.id]||{},max=m.training?1:3;return`<button class="mcard" data-i="${i}"><div class="no">${m.no}</div><div><b>${m.name}</b><span>${m.sub}</span><br>${starStr(p.stars||0,max)} ${p.best?`<span>· best ${fmtT(p.best)}</span>`:''}</div></button>`;}).join('')}
    <div class="row"><button class="btn" id="mBack">Back</button></div></div>`);
  OV.querySelectorAll('.mcard').forEach(b=>b.onclick=()=>{ac();sfx('ui');showBriefing(+b.dataset.i);});btn('mBack',showTitle);
}
const fmtT=t=>{t=Math.floor(t);return Math.floor(t/60)+':'+String(t%60).padStart(2,'0');};
function showBriefing(i){
  const m=MISSIONS[i],banner=ART.ui['mission_'+m.no];
  screen(`<div class="panel">${banner?`<img src="${banner.src}" alt="" style="width:100%;border-radius:6px;margin-bottom:10px">`:''}
    <h2>${m.name.toUpperCase()}</h2><p style="color:#8fa3b8;margin-top:-6px">${m.sub}</p>${m.brief}
    <h3>OBJECTIVES</h3>${m.objectives.map(o=>`<p style="margin:3px 0">${o.optional?'◇':'◆'} ${o.text}</p>`).join('')}
    <h3>SQUAD</h3><div class="sq">${m.squad.map(s=>`<canvas width="96" height="96" data-k="${s.key}"></canvas><div><b style="color:${SQUAD_DEFS[s.key].color}">${SQUAD_DEFS[s.key].name}</b> · ${SQUAD_DEFS[s.key].role}<br><span style="font-size:13px;color:#9fb0c2">${SQUAD_DEFS[s.key].desc}</span></div>`).join('')}</div>
    <h3>DIFFICULTY</h3><div class="seg" id="diffSeg">${Object.entries(DIFFS).map(([k,d])=>`<button data-k="${k}" class="${SETTINGS.diff===k?'on':''}">${d.name}</button>`).join('')}</div>
    <p id="diffDesc" style="font-size:12px;color:#9fb0c2">${DIFFS[SETTINGS.diff].desc}</p>
    <div class="row"><button class="btn big wide" id="bDeploy">Deploy</button><button class="btn" id="bBack">Back</button></div></div>`);
  OV.querySelectorAll('canvas[data-k]').forEach(cn=>drawPortrait(cn,cn.dataset.k,false));
  OV.querySelectorAll('#diffSeg button').forEach(b=>b.onclick=()=>{SETTINGS.diff=b.dataset.k;saveSettings();OV.querySelectorAll('#diffSeg button').forEach(x=>x.classList.toggle('on',x===b));$('diffDesc').textContent=DIFFS[b.dataset.k].desc;sfx('ui');});
  btn('bDeploy',()=>deploy(i));btn('bBack',showMissions);
}
function deploy(i){
  closeDialogue();startMission(i,SETTINGS.diff);G.showCones=SETTINGS.cones;UI.mode='play';OV.className='hidden';OV.style.backgroundImage='';
  setHUD(true);buildCards();refreshSkills();planChanged();hudDirty();
  cam.zoom=VW<700?.85:1.1;cam.follow=-1;const cc=MISSION.cam||[MISSION.squad[0].x,MISSION.squad[0].y];centerOn(cc[0],cc[1]);
  startAmbience(MISSION.light.dark>.5?.05:.035);
  if(SETTINGS.tour!==false&&!MISSION.training)startTour();
  if(MISSION.id==='m1'){toast('Tap a commando, then tap where to go.','#8fd2ff');setTimeout(()=>{if(UI.mode==='play'&&G.time<8)toast('PLAN freezes time so you can give orders. ↺ rewinds 5 seconds.','#8fd2ff');},3800);}
}
function pause(){
  if(UI.mode!=='play')return;UI.mode='pause';setHUD(false);
  screen(`<div class="panel" style="max-width:420px;text-align:center"><h2>PAUSED</h2><p>${MISSION.name} · ${DIFFS[G.diff].name} · ${fmtT(G.time)}</p>
    <div class="row" style="flex-direction:column"><button class="btn big" id="pR">Resume</button>
    <div class="row" style="margin:0"><button class="btn wide" id="pW">Rewind 5 s</button><button class="btn wide" id="pL">Load save</button></div>
    <div class="row" style="margin:0"><button class="btn wide" id="pC">Last checkpoint</button><button class="btn wide" id="pX">Restart</button></div>
    <div class="row" style="margin:0"><button class="btn wide" id="pH">Controls</button><button class="btn wide" id="pS">Settings</button></div>
    <button class="btn" id="pQ">Quit to campaign</button></div></div>`);
  btn('pR',resume);btn('pW',()=>{resume();doRewind();});btn('pL',()=>{if(quickLoad())resume();});btn('pC',()=>{restore(RS.cp);resume();toast('Back to the last checkpoint','#8fd2ff');});
  btn('pX',()=>deploy(G.mi));btn('pH',()=>showHelp(()=>{UI.mode='play';pause();}));btn('pS',()=>showSettings(()=>{UI.mode='play';pause();}));btn('pQ',()=>{stopAmbience();menuBackdrop();showMissions();});
}
function resume(){UI.mode='play';OV.className='hidden';setHUD(true);refreshSkills();planChanged();hudDirty();}
function endMission(win){
  if(G.over)return;G.over=true;const gRef=G;
  setTimeout(()=>{if(G!==gRef||UI.mode!=='play')return;
    UI.mode='end';setHUD(false);stopAmbience();if(win)sfx('win');
    let starsHtml='',stars=0;
    if(win){const st=computeStars();stars=st.stars.filter(Boolean).length;const pr=progress(),p=pr[MISSION.id]||{};
      pr[MISSION.id]={stars:Math.max(p.stars||0,stars),best:p.best?Math.min(p.best,G.time):G.time};store.set('progress',pr);
      starsHtml=`<div style="font-size:30px">${starStr(stars,st.stars.length)}</div>${st.labels.map((l,i)=>`<div style="font-size:13px;color:${st.stars[i]?'#ffcf6a':'#6d7f92'}">${st.stars[i]?'★':'☆'} ${l}</div>`).join('')}`;}
    const nxt=win&&MISSIONS[G.mi+1];
    screen(`<div class="panel" style="text-align:center;max-width:460px">
      <h2 style="color:${win?'#7fe06b':'#ff5a4a'};font-size:30px">${win?'MISSION COMPLETE':'MISSION FAILED'}</h2>
      <p>${win?(MISSION.debrief||'Mission accomplished.'):'The squad was caught out. Rewind a few seconds, or go back to your last save or checkpoint.'}</p>
      ${starsHtml}
      ${win&&!MISSION.training?`<div style="margin-top:8px">Rank</div><div class="rank">${rankTitle()[0]}</div><div style="font-size:12px;color:#9fb0c2">${rankTitle()[1]}</div>`:''}
      <div class="stat"><span>Time</span><b>${fmtT(G.time)}</b><span>Guards neutralized</span><b>${G.stats.kills}</b><span>Silent takedowns</span><b>${G.stats.silent}</b><span>Best silent chain</span><b>×${G.stats.chain||0}</b><span>Alarms raised</span><b>${G.stats.alarms}</b><span>Shots fired</span><b>${G.stats.shots}</b><span>Intel found</span><b>${G.stats.intel}/${(MISSION.items||[]).filter(i=>i.kind==='intel').length}</b><span>Rewinds used</span><b>${RS.rewinds}</b></div>
      <div class="row" style="flex-direction:column">
      ${win?(nxt?`<button class="btn big" id="eN">Next: ${nxt.name}</button>`:''):`<button class="btn big" id="eW">Rewind 5 seconds</button><div class="row" style="margin:0"><button class="btn wide" id="eC">Last checkpoint</button><button class="btn wide" id="eL">Load save</button></div>`}
      <div class="row" style="margin:0"><button class="btn wide" id="eA">Restart</button><button class="btn wide" id="eM">Campaign</button></div></div></div>`);
    btn('eN',()=>showBriefing(G.mi+1));btn('eW',()=>{G.over=false;G.failT=0;if(!rewind(5)){toast('Nothing to rewind.');return;}UI.mode='play';OV.className='hidden';setHUD(true);onRestored();startAmbience();});
    btn('eC',()=>{restore(RS.cp);G.over=false;UI.mode='play';OV.className='hidden';setHUD(true);onRestored();startAmbience();});
    btn('eL',()=>{if(quickLoad()){G.over=false;UI.mode='play';OV.className='hidden';setHUD(true);onRestored();startAmbience();}});
    btn('eA',()=>deploy(G.mi));btn('eM',()=>{menuBackdrop();showMissions();});
  },win?900:1200);
}
function showHelp(back){
  screen(`<div class="panel"><h2>HOW TO PLAY</h2>
  <h3>ON A PHONE</h3><table>
  <tr><td><b>Select</b></td><td>Tap a commando or his portrait. Tap the portrait again to follow him with the camera.</td></tr>
  <tr><td><b>Move</b></td><td>Tap the ground. <b>Double-tap</b> to run (fast but loud).</td></tr>
  <tr><td><b>Act</b></td><td>Tap a guard, body, target or item to open the action ring.</td></tr>
  <tr><td><b>Watch</b></td><td>Long-press a guard to see his cone and patrol route.</td></tr>
  <tr><td><b>Camera</b></td><td>Drag to pan, pinch to zoom. Arrows at the screen edge point to off-screen commandos; tap one to jump there.</td></tr>
  <tr><td><b>PLAN</b></td><td>Freezes time. Give each commando one order, then tap <b>GO</b> and they all act at once.</td></tr>
  <tr><td><b>↺</b></td><td>Rewinds 5 seconds. Use it freely, there's no penalty except your pride.</td></tr></table>
  <h3>STEALTH RULES</h3><p>• <b>Bright cone</b> = near: sees everyone. <b>Pale cone</b> = far: only sees soldiers standing up.<br>• Crouched in a <b>bush</b> = invisible unless a guard is almost on top of you.<br>• Running is heard within 3 tiles. Fresh footprints in snow get followed.<br>• Bodies get found, so hide them in bushes. Officers raise the alarm the moment they see one.<br>• Every alarm brings out reinforcements.<br>• The path line turns <b>red</b> wherever you'd be seen right now.</p>
  <h3>KEYBOARD</h3><p style="font-size:13px">1–3 select · click to move · C crouch · R run · Q/E/F skills · Space Plan/GO · Z rewind · F5 save · F9 load · V cones · WASD/arrows/edges pan · wheel zoom · P pause</p>
  <div class="row"><button class="btn big" id="hB">Back</button></div></div>`);btn('hB',back);
}
function showSettings(back){
  const tg=(k,l,d)=>`<label class="toggle"><span>${l}<br><small style="color:#7d8ea0">${d}</small></span><input type="checkbox" data-k="${k}" ${SETTINGS[k]?'checked':''} style="width:24px;height:24px"></label>`;
  screen(`<div class="panel" style="max-width:480px"><h2>SETTINGS</h2>
    ${tg('cones','Show all vision cones','Off: only alert guards, or guards you Watch')}${tg('danger','Red danger path','Mark where a planned path would be seen')}
    ${tg('dialogue','Radio dialogue','Story chatter from HQ and the squad')}${tg('tour','Mission flyover','Camera tour of the objectives at mission start')}${tg('sound','Sound effects','')}${tg('music','Music','Plays only if music files are added')}${tg('haptics','Vibration','Android phones')}
    <h3>DEFAULT DIFFICULTY</h3><div class="seg" id="dS">${Object.entries(DIFFS).map(([k,d])=>`<button data-k="${k}" class="${SETTINGS.diff===k?'on':''}">${d.name}</button>`).join('')}</div>
    <div class="row"><button class="btn big" id="sB">Done</button><button class="btn" id="sR">Reset progress</button></div></div>`);
  OV.querySelectorAll('input[data-k]').forEach(i=>i.onchange=()=>{SETTINGS[i.dataset.k]=i.checked;saveSettings();AUDIO.settings.sound=SETTINGS.sound;AUDIO.settings.music=SETTINGS.music;AUDIO.settings.haptics=SETTINGS.haptics;setSoundOn(SETTINGS.sound);if(G&&i.dataset.k==='cones')G.showCones=i.checked;});
  OV.querySelectorAll('#dS button').forEach(b=>b.onclick=()=>{SETTINGS.diff=b.dataset.k;saveSettings();OV.querySelectorAll('#dS button').forEach(x=>x.classList.toggle('on',x===b));});
  btn('sB',back);btn('sR',()=>{store.set('progress',{});toast('Progress reset');});
}
function showArtSlots(back){
  const groups={};for(const s of ART.slots)(groups[s.group]=groups[s.group]||[]).push(s);
  screen(`<div class="panel"><h2>ART SLOTS</h2><p>Drop a file at the path shown (inside the game's <code>assets/</code> folder) and it replaces the built-in placeholder. Sizes and anchors are in <code>assets/manifest.js</code>. <b>${ART.count}</b> of ${ART.slots.length} slots are filled.</p>
    ${Object.entries(groups).map(([g,l])=>`<h3>${g.toUpperCase()} · ${l.filter(s=>s.ok).length}/${l.length}</h3><table class="art">${l.map(s=>`<tr><td class="${s.ok?'ok':'miss'}">${s.ok?'✓':'○'} ${s.key}</td><td><code>${s.file}</code><br><small style="color:#7d8ea0">${s.spec}</small></td></tr>`).join('')}</table>`).join('')}
    <div class="row"><button class="btn big" id="aB">Back</button></div></div>`);btn('aB',back);
}

/* ---------- radio dialogue ---------- */
UI.dlgQ=[];UI.dlg=null;
function queueDialogue(lines){if(!SETTINGS.dialogue)return;UI.dlgQ.push(...lines);if(!UI.dlg)nextDialogue();}
function nextDialogue(){
  const l=UI.dlgQ.shift();const box=$('dlg');if(!l){closeDialogue();return;}
  const sp=speaker(l.who);UI.dlg={l,t:0,dur:Math.max(3.2,l.text.length*.055+1.2),shown:0};
  box.style.setProperty('--spk',sp.color);$('dlgName').textContent=sp.name;$('dlgText').textContent='';drawPortrait(box.querySelector('canvas'),l.who,false);
  box.classList.add('open');sfx('radio');
}
function closeDialogue(){UI.dlg=null;UI.dlgQ=[];$('dlg').classList.remove('open');}
function advanceDialogue(){if(!UI.dlg)return;if(UI.dlg.shown<UI.dlg.l.text.length){UI.dlg.shown=UI.dlg.l.text.length;$('dlgText').textContent=UI.dlg.l.text;UI.dlg.t=Math.max(UI.dlg.t,UI.dlg.dur-1.5);}else nextDialogue();}
function updateDialogue(dt){const d=UI.dlg;if(!d)return;d.t+=dt;const n=Math.min(d.l.text.length,Math.floor(d.t*48));if(n!==d.shown){d.shown=n;$('dlgText').textContent=d.l.text.slice(0,n);}if(d.t>d.dur)nextDialogue();}
$('dlg').addEventListener('click',e=>{e.stopPropagation();advanceDialogue();});

/* ---------- campaign map ---------- */
function drawWorldMap(cn){
  const c=cn.getContext('2d'),w=cn.width,h=cn.height;
  if(ART.ui.world_map){c.drawImage(ART.ui.world_map,0,0,w,h);}
  else{const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#0b1724');g.addColorStop(1,'#13283a');c.fillStyle=g;c.fillRect(0,0,w,h);
    c.strokeStyle='rgba(120,160,200,.08)';c.lineWidth=1;for(let i=1;i<12;i++){c.beginPath();c.moveTo(i*w/12,0);c.lineTo(i*w/12,h);c.stroke();c.beginPath();c.moveTo(0,i*h/9);c.lineTo(w,i*h/9);c.stroke();}
    const blob=(cx,cy,r,seed,col)=>{c.fillStyle=col;c.beginPath();for(let a=0;a<=40;a++){const t=a/40*TAU,rr=r*(1+.28*Math.sin(t*3+seed)+.14*Math.sin(t*7+seed*2)+.06*Math.sin(t*13+seed));const x=cx*w+Math.cos(t)*rr*w,y=cy*h+Math.sin(t)*rr*h*1.1;a?c.lineTo(x,y):c.moveTo(x,y);}c.closePath();c.fill();};
    blob(.12,.84,.16,1,'#d9e2ea');blob(.3,.6,.07,2,'#e6edf3');blob(.52,.78,.09,3,'#d5dfe8');blob(.42,.32,.08,4,'#e1e9f0');blob(.86,.52,.12,5,'#cfd9e2');blob(.68,.28,.08,6,'#dde6ee');blob(.12,.45,.08,7,'#e3eaf0');blob(.6,.08,.08,8,'#eef3f7');
    c.fillStyle='rgba(255,255,255,.35)';for(let i=0;i<60;i++){c.fillRect(hash(i,1,9)*w,hash(i,2,9)*h,2,2);}
    c.font=`bold ${w*.022}px Impact,'Arial Black',sans-serif`;c.fillStyle='rgba(160,190,220,.45)';c.textAlign='center';c.fillText('ARCTIC SEA',.5*w,.92*h);c.fillText('IRON DIRECTORATE',.82*w,.86*h);}
  c.setLineDash([6,6]);c.strokeStyle='rgba(255,178,74,.75)';c.lineWidth=2.5;c.beginPath();MISSIONS.forEach((m,i)=>{const[x,y]=m.mapPos;i?c.lineTo(x*w,y*h):c.moveTo(x*w,y*h);});c.stroke();c.setLineDash([]);
}
function showMissions(){
  UI.mode='menu';const pr=progress();
  const unlocked=i=>i===0||i<=1||!!(pr[MISSIONS[i-1].id]);
  screen(`<div class="panel"><h2>CAMPAIGN</h2>
    <p style="margin-top:-4px">Tap a mission. Training first if you're new. Each mission unlocks the next.</p>
    <div class="map"><canvas width="800" height="600"></canvas>${MISSIONS.map((m,i)=>{const p=pr[m.id]||{};const st=unlocked(i)?(p.stars?'done':''):'locked';
      return`<button class="pin ${st}" data-i="${i}" style="left:${m.mapPos[0]*100}%;top:${m.mapPos[1]*100}%">${m.no}<span>${m.name} ${p.stars?'★'.repeat(p.stars):''}</span></button>`;}).join('')}</div>
    ${MISSIONS.map((m,i)=>{const p=pr[m.id]||{},max=m.training?1:3,ok=unlocked(i);const hdr=(i===0||MISSIONS[i-1].arc!==m.arc)?`<h3>${m.arc==='II'?'PART II · THE ARCHITECT':'PART I · IRON DAWN'}</h3>`:'';return hdr+`<button class="mcard" data-i="${i}" ${ok?'':'style="opacity:.5"'}><div class="no">${m.no}</div><div><b>${m.name}${ok?'':' 🔒'}</b><span>${m.sub}</span><br>${starStr(p.stars||0,max)} ${p.best?`<span>· best ${fmtT(p.best)}</span>`:''} ${(m.items||[]).some(it=>it.kind==='intel')?`<span>· intel ${(m.items||[]).filter(it=>it.kind==='intel'&&store.get('dossier',{})[it.id]).length}/${(m.items||[]).filter(it=>it.kind==='intel').length}</span>`:''}</div></button>`;}).join('')}
    <div class="row"><button class="btn" id="mBack">Back</button><button class="btn" id="mDos">Dossier</button></div></div>`);
  drawWorldMap(OV.querySelector('.map canvas'));
  OV.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{ac();const i=+b.dataset.i;if(!unlocked(i)){toast('Finish the previous mission first.');return;}sfx('ui');showBriefing(i);});
  btn('mBack',showTitle);btn('mDos',()=>showDossier(showMissions));
}
function showDossier(back){
  const dos=store.get('dossier',{});const all=MISSIONS.flatMap(m=>(m.items||[]).filter(i=>i.kind==='intel').map(i=>({...i,m})));
  screen(`<div class="panel"><h2>DOSSIER · IRON DAWN</h2><p>Intel recovered in the field: <b>${all.filter(i=>dos[i.id]).length}/${all.length}</b>. Find it in the missions. It glows faintly.</p>
    ${all.map(i=>dos[i.id]?`<div class="dos"><b>${i.title}</b><br><small style="color:#7d8ea0">${i.m.name}</small><p>${i.text}</p></div>`:`<div class="dos lock">??? · ${i.m.name}<br><small>Not yet recovered</small></div>`).join('')}
    <div class="row"><button class="btn big" id="dB">Back</button></div></div>`);btn('dB',back);
}

/* ---------- mission flyover ---------- */
function startTour(){
  const stops=[];
  for(const o of MISSION.objectives){
    if(o.x!=null)stops.push({x:o.x,y:o.y,label:o.text});
    else if(o.type==='kill'||o.type==='capture'){const g=G.guards.find(q=>q.tag===o.tag);if(g)stops.push({x:g.x,y:g.y,label:o.text});}
    else if(o.type==='pickup'){const it=G.items.find(i=>i.id===o.item);if(it)stops.push({x:it.x,y:it.y,label:o.text});}
    else if(o.type==='extract'){let f=null;for(let y=0;y<MAP.h&&!f;y++)for(let x=0;x<MAP.w;x++)if(MAP.t[y][x]===o.tile){f={x:x+1,y:y+.5};break;}if(f)stops.push({x:f.x,y:f.y,label:'Extraction: '+o.text});}}
  const c0=MISSION.cam||[G.squad[0].x,G.squad[0].y];stops.push({x:c0[0],y:c0[1],label:'Your squad. Good luck.'});
  UI.tour={stops,i:0,t:0};$('tour').classList.add('open');
}
function updateTour(dt){
  const T=UI.tour;if(!T)return false;T.t+=dt;const st=T.stops[T.i];
  const[X,Y]=P(st.x,st.y);cam.x+=(X-cam.x)*Math.min(1,dt*3.2);cam.y+=(Y-cam.y)*Math.min(1,dt*3.2);
  $('tourText').textContent=st.label;$('tourStep').textContent=`${T.i+1}/${T.stops.length} · tap to skip`;
  if(T.t>1.9){T.i++;T.t=0;if(T.i>=T.stops.length)endTour();}
  return true;
}
function endTour(){if(!UI.tour)return;UI.tour=null;$('tour').classList.remove('open');const c0=MISSION.cam||[G.squad[0].x,G.squad[0].y];centerOn(c0[0],c0[1]);}
$('tour').addEventListener('click',e=>{e.stopPropagation();endTour();});
