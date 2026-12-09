'use strict';
/* ============================================================
   MAIN — boot + game loop
   ============================================================ */
let NOW=0,last=performance.now();
AUDIO.settings.sound=SETTINGS.sound;AUDIO.settings.music=SETTINGS.music;AUDIO.settings.haptics=SETTINGS.haptics;

/* the menus sit on top of a live view of Kravny at night */
function menuBackdrop(){startMission(1,'veteran');G.demo=true;UI.mode=UI.mode==='play'?'menu':UI.mode;cam.zoom=VW<700?.72:1;centerOn(26,10);}

function frame(t){
  const dt=Math.min(.05,(t-last)/1000);last=t;NOW+=dt;
  if(G){
    if(UI.mode==='play'&&UI.tour){updateTour(dt);updateParticles(dt);updateHUD();}
    else if(UI.mode==='play'){panInput(dt);let wdt=dt;if(RS.slowT>0){RS.slowT-=dt;wdt=dt*.3;}if(!G.plan.on&&!G.over)updateWorld(wdt);updateParticles(wdt);updateHUD();updateDialogue(dt);}
    else if(G.demo){G.time+=dt;for(const g of G.guards){RS.rays[g.idn]=null;updateGuard(g,dt);}updateParticles(dt);
      const[X,Y]=P(26,11);cam.x=X+Math.sin(NOW*.1)*260;cam.y=Y+Math.cos(NOW*.08)*100;}
    else if(UI.mode==='end')updateParticles(dt);
    render(UI.mode==='pause'?0:dt);
  }
  requestAnimationFrame(frame);
}
setHUD(false);
menuBackdrop();
showTitle();
loadArt(()=>{RS.dirtyGfx=true;if(UI.mode==='title')showTitle();});
requestAnimationFrame(frame);
