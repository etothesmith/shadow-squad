/* =====================================================================
   SHADOW SQUAD — ART MANIFEST
   ---------------------------------------------------------------------
   Every visual in the game has a "slot" here. Drop a PNG at the listed
   path and the game uses it automatically. If a file is missing, the
   game draws its built-in placeholder, so you can add art one piece at
   a time. Open  Title → Art Slots  in the game to see which slots are
   filled.

   COORDINATES: the world uses 64x32 isometric diamonds. A character
   about 40 world-px tall looks right next to a 64x32 tile.
   ===================================================================== */
window.SS_ASSET_MANIFEST = {
  basePath: 'assets/',

  /* ---------- CHARACTERS (8-direction sprite sheets) ----------
     One PNG per animation. Each sheet: ROWS = directions, COLUMNS = frames.
     frame:  pixel size of one frame
     anchor: the pixel (inside a frame) where the feet touch the ground
     scale:  world px per sprite px (0.42 makes a 128px frame ~54 px tall)
     dirs:   row order of directions in the sheet. S = facing the camera.
             Give only 5 rows (S,SE,E,NE,N) and set mirror:true to flip
             them for the W side. */
  actorDefaults: { frame:[128,128], anchor:[64,118], scale:0.42,
                   dirs:['S','SW','W','NW','N','NE','E','SE'], mirror:false },
  actors: {
    hawk:   { anims:{ idle:{file:'actors/hawk_idle.png',frames:1,fps:1},   walk:{file:'actors/hawk_walk.png',frames:6,fps:10},
                      run:{file:'actors/hawk_run.png',frames:6,fps:14},    crouch:{file:'actors/hawk_crouch.png',frames:1,fps:1},
                      crawl:{file:'actors/hawk_crawl.png',frames:6,fps:8}, attack:{file:'actors/hawk_knife.png',frames:4,fps:14,once:true},
                      carry:{file:'actors/hawk_carry.png',frames:6,fps:8}, die:{file:'actors/hawk_die.png',frames:4,fps:8,once:true} } },
    ghost:  { anims:{ idle:{file:'actors/ghost_idle.png',frames:1,fps:1},  walk:{file:'actors/ghost_walk.png',frames:6,fps:10},
                      run:{file:'actors/ghost_run.png',frames:6,fps:14},   crouch:{file:'actors/ghost_crouch.png',frames:1,fps:1},
                      crawl:{file:'actors/ghost_crawl.png',frames:6,fps:8},attack:{file:'actors/ghost_shoot.png',frames:3,fps:12,once:true},
                      die:{file:'actors/ghost_die.png',frames:4,fps:8,once:true} } },
    sparks: { anims:{ idle:{file:'actors/sparks_idle.png',frames:1,fps:1}, walk:{file:'actors/sparks_walk.png',frames:6,fps:10},
                      run:{file:'actors/sparks_run.png',frames:6,fps:14},  crouch:{file:'actors/sparks_crouch.png',frames:1,fps:1},
                      crawl:{file:'actors/sparks_crawl.png',frames:6,fps:8},attack:{file:'actors/sparks_throw.png',frames:4,fps:12,once:true},
                      die:{file:'actors/sparks_die.png',frames:4,fps:8,once:true} } },
    guard:  { anims:{ idle:{file:'actors/guard_idle.png',frames:1,fps:1},  walk:{file:'actors/guard_walk.png',frames:6,fps:9},
                      run:{file:'actors/guard_run.png',frames:6,fps:14},   attack:{file:'actors/guard_shoot.png',frames:3,fps:12,once:true},
                      die:{file:'actors/guard_die.png',frames:4,fps:8,once:true} } },
    drift:  { anims:{ idle:{file:'actors/drift_idle.png',frames:1,fps:1},  walk:{file:'actors/drift_walk.png',frames:6,fps:10},
                      run:{file:'actors/drift_run.png',frames:6,fps:14},   crouch:{file:'actors/drift_crouch.png',frames:1,fps:1},
                      crawl:{file:'actors/drift_crawl.png',frames:6,fps:8},swim:{file:'actors/drift_swim.png',frames:6,fps:8},
                      attack:{file:'actors/drift_harpoon.png',frames:3,fps:12,once:true}, die:{file:'actors/drift_die.png',frames:4,fps:8,once:true} } },
    veil:   { anims:{ idle:{file:'actors/veil_idle.png',frames:1,fps:1},   walk:{file:'actors/veil_walk.png',frames:6,fps:10},
                      run:{file:'actors/veil_run.png',frames:6,fps:14},    crouch:{file:'actors/veil_crouch.png',frames:1,fps:1},
                      crawl:{file:'actors/veil_crawl.png',frames:6,fps:8}, attack:{file:'actors/veil_sedate.png',frames:4,fps:12,once:true},
                      die:{file:'actors/veil_die.png',frames:4,fps:8,once:true} } },
    /* VEIL while disguised: a Directorate uniform with her purple scarf so the player can still pick her out */
    veil_uniform:{ anims:{ idle:{file:'actors/veil_uniform_idle.png',frames:1,fps:1}, walk:{file:'actors/veil_uniform_walk.png',frames:6,fps:9},
                      run:{file:'actors/veil_uniform_run.png',frames:6,fps:14}, attack:{file:'actors/veil_uniform_sedate.png',frames:4,fps:12,once:true},
                      die:{file:'actors/veil_uniform_die.png',frames:4,fps:8,once:true} } },
    general:{ anims:{ idle:{file:'actors/general_idle.png',frames:1,fps:1},walk:{file:'actors/general_walk.png',frames:6,fps:8},
                      run:{file:'actors/general_run.png',frames:6,fps:12}, attack:{file:'actors/general_shoot.png',frames:3,fps:12,once:true},
                      die:{file:'actors/general_die.png',frames:4,fps:8,once:true} } },
    /* guard dog: smaller frame is fine; keep feet anchor accurate */
    dog:    { frame:[96,96], anchor:[48,86], scale:0.42,
              anims:{ idle:{file:'actors/dog_idle.png',frames:1,fps:1}, walk:{file:'actors/dog_walk.png',frames:6,fps:10},
                      run:{file:'actors/dog_run.png',frames:6,fps:16}, attack:{file:'actors/dog_bite.png',frames:3,fps:12,once:true},
                      die:{file:'actors/dog_die.png',frames:3,fps:8,once:true} } },
    wren:   { anims:{ idle:{file:'actors/wren_idle.png',frames:1,fps:1},   walk:{file:'actors/wren_walk.png',frames:6,fps:10},
                      run:{file:'actors/wren_run.png',frames:6,fps:14},    crouch:{file:'actors/wren_crouch.png',frames:1,fps:1},
                      crawl:{file:'actors/wren_crawl.png',frames:6,fps:8}, die:{file:'actors/wren_die.png',frames:4,fps:8,once:true} } },
    scientist:{ anims:{ idle:{file:'actors/scientist_idle.png',frames:1,fps:1}, walk:{file:'actors/scientist_walk.png',frames:6,fps:8},
                      run:{file:'actors/scientist_run.png',frames:6,fps:12}, die:{file:'actors/scientist_ko.png',frames:4,fps:8,once:true} } },
    officer:{ anims:{ idle:{file:'actors/officer_idle.png',frames:1,fps:1},walk:{file:'actors/officer_walk.png',frames:6,fps:9},
                      run:{file:'actors/officer_run.png',frames:6,fps:14}, attack:{file:'actors/officer_shoot.png',frames:3,fps:12,once:true},
                      die:{file:'actors/officer_die.png',frames:4,fps:8,once:true} } }
  },

  /* ---------- PROPS (single images standing on a tile) ----------
     anchor: pixel in the image that sits on the tile's centre point on the ground. */
  props: {
    pine:     { file:'props/pine.png',      anchor:[64,180], scale:0.5 },   // 128x192, snowy pine
    bush:     { file:'props/bush.png',      anchor:[48,64],  scale:0.5 },   // 96x80, low snowy shrub
    crate:    { file:'props/crate.png',     anchor:[64,100], scale:0.5 },   // 128x112
    drums:    { file:'props/drums.png',     anchor:[64,100], scale:0.5 },   // 128x112, fuel barrels
    rocks:    { file:'props/rocks.png',     anchor:[64,96],  scale:0.5 },
    lamp:     { file:'props/lamp.png',      anchor:[32,250], scale:0.5 },   // 64x256 lamp post
    tower:    { file:'props/watchtower.png',anchor:[80,300], scale:0.5 },   // 160x320
    mast:     { file:'props/mast.png',      anchor:[64,500], scale:0.5 },   // 128x512 radio mast
    wreck:    { file:'props/wreck.png',     anchor:[64,90],  scale:0.5 },
    boat:     { file:'props/patrol_boat.png',anchor:[96,80], scale:0.5 },   // 192x128 side view facing right; flipped when heading left
    rowboat:  { file:'props/rowboat.png',   anchor:[64,48],  scale:0.5 },
    sub:      { file:'props/submarine.png', anchor:[128,90], scale:0.5 },   // 256x160, whole sub; drawn once at its west-most tile, bow pointing screen-right
    rocket:   { file:'props/rocket.png',    anchor:[64,500], scale:0.5 },   // 128x512 rocket on its gantry
    generator:{ file:'props/generator.png', anchor:[64,100], scale:0.5 },   // 128x112 diesel generator
    dome:     { file:'props/observatory_dome.png', anchor:[160,250], scale:0.5 }, // 320x288, covers 3x3 tiles, drawn at the centre tile
    train:    { file:'props/locomotive.png', anchor:[96,90], scale:0.5 }    // 192x128 side view facing right; flipped when heading left
  },

  /* ---------- GROUND TEXTURES (seamless, square) ----------
     Drawn flat onto the isometric grid. tiles: how many map tiles one copy of the image covers. */
  tiles: {
    snow:       { file:'tiles/snow.jpg',   tiles:4 },
    gravel:     { file:'tiles/gravel.png', tiles:4 },
    road:       { file:'tiles/road.png',   tiles:4 },
    dock:       { file:'tiles/dock.png',   tiles:2 },
    water:      { file:'tiles/water.jpg',  tiles:4 },
    extraction: { file:'tiles/extraction.png', tiles:1 },
    ice:        { file:'tiles/ice.jpg',      tiles:4 },
    concrete:   { file:'tiles/concrete.png', tiles:2 }
  },

  /* ---------- WALL TEXTURES (square, mapped onto each wall face) ---------- */
  walls: {
    concrete: { side:'walls/concrete_side.png', top:'walls/concrete_top.png' },
    barracks: { side:'walls/barracks_side.png', top:'walls/barracks_roof.png' },
    hut:      { side:'walls/hut_side.png',      top:'walls/hut_roof.png' }
  },

  /* ---------- UI ---------- */
  ui: {
    title:           'ui/title.jpg',          // 1920x1080 key art (empty sky at top for the logo)
    portrait_hawk:   'ui/portrait_hawk.png',  // 256x256 square
    portrait_ghost:  'ui/portrait_ghost.png',
    portrait_sparks: 'ui/portrait_sparks.png',
    portrait_drift:  'ui/portrait_drift.png',
    portrait_veil:   'ui/portrait_veil.png',
    portrait_overlord:'ui/portrait_overlord.png',
    portrait_wren:   'ui/portrait_wren.png', // Col. Margaret Ashby, the HQ voice in radio dialogue
    world_map:       'ui/world_map.jpg',      // 1600x1200 campaign map (mission pins are placed by the game)
    mission_0:       'ui/mission_0.png',      // 1200x600 briefing banners
    mission_1:       'ui/mission_1.png',
    mission_2:       'ui/mission_2.png',
    mission_3:       'ui/mission_3.png',
    mission_4:       'ui/mission_4.png',
    mission_5:       'ui/mission_5.png',
    mission_6:       'ui/mission_6.png',
    mission_7:       'ui/mission_7.png'
  },

  /* ---------- AUDIO (optional .mp3 / .ogg; synth sounds are used if missing) ---------- */
  audio: {
    music_menu:'audio/music_menu.mp3', music_mission:'audio/music_mission.mp3', wind:'audio/wind_loop.mp3',
    knife:'audio/knife.mp3', rifle:'audio/rifle_silenced.mp3', guardShot:'audio/guard_shot.mp3', explosion:'audio/explosion.mp3',
    alarm:'audio/alarm.mp3', whistle:'audio/whistle.mp3', noise:'audio/noisemaker.mp3', hurt:'audio/hurt.mp3', smoke:'audio/smoke.mp3',
    train:'audio/train_horn.mp3', bark:'audio/dog_bark.mp3', radio:'audio/radio_click.mp3', splash:'audio/splash.mp3'
  }
};
