# SHADOW SQUAD — Gemini Prompt Pack v2

Every image the game can use, written as ready-to-paste prompts. Each one gives:

- **▶ FILE**: where to save it (inside the game's `assets/` folder)
- **SIZE**: what to resize or crop it to
- the prompt itself

Drop the file in and reload. **Title → Art Slots** turns green for each filled slot. Missing files simply keep the built-in art, so go in any order.

---

## How to spend credits wisely

| Tier | What | Gens | Payoff |
|---|---|---|---|
| **1** | Title, campaign map, 6 portraits (2 sheets), snow, ice and water textures | **7** | Biggest visual jump: menus, dialogue, the whole floor |
| 2 | 5 mission banners | 5 | Briefings look like box art |
| 3 | 5 ground textures + 6 wall textures | 11 | The world stops looking flat |
| 4 | 13 props | 13 | Trees, towers, sub, rocket |
| 5 | 10 character reference sheets (to feed PixelLab) | 10 | Consistent animated characters |
| 6 | Optional extras (villain portraits, story panels) | 7 | For future dialogue and cutscenes |
| **7** | **Part II content: Wren portrait, 3 banners, 3 props, 2 reference sheets** | **9** | Needed for Missions 5–7 |

**Tips that save generations:**

1. **Start every new Gemini chat by pasting the STYLE LOCK below.** Gemini keeps it for the rest of that chat, so each later prompt can stay short.
2. **Group prompts by tier in one chat.** The style stays consistent and you don't re-explain it.
3. **Sheets beat singles.** Portraits come 3 to an image; crop them afterwards.
4. **Props:** ask for a **solid flat magenta (#FF00FF) background**, then remove it with any free background remover (remove.bg, Photopea's Magic Wand, or Canva). Gemini is unreliable at real transparency.
5. If something is close but not right, ask for **"same image, but [one change]"** in the same chat instead of rewriting the prompt.

---

## STYLE LOCK (paste first in every chat)

```
For this whole conversation, every image follows this STYLE LOCK unless I say otherwise:
Painted key art in the style of late-1990s isometric PC strategy box art and pre-rendered game backgrounds (think classic real-time-tactics games), but crisp and modern. Setting: 1962 alternate-history Cold War, frozen Arctic islands and harbors, a fictional regime called the Iron Directorate (charcoal greatcoats, fur ushanka hats, plain red armbands with no symbols). Palette: cold blue moonlight, deep navy shadows, warm sodium-orange lamp light, white snow, occasional red alarm light. Mood: tense, quiet, cinematic. Never include text, letters, numbers, logos, watermarks, real flags, real insignia, swastikas or real-world military emblems. No gore.
Reply "STYLE LOCKED" and wait for my image requests.
```

---

## TIER 1 — essentials (7 generations)

### 1.1 Title screen
▶ FILE: `assets/ui/title.png` · SIZE: 1920×1080
```
16:9 key art. High isometric 3/4 view looking down at a snowy concrete military compound at night during light snowfall: a tall red-and-white lattice radio mast with a glowing red beacon, a wooden watchtower sweeping a white searchlight beam across the snow, orange lamp posts making warm pools of light, long dark barracks with lit windows. In the bottom-left foreground, dark pine trees where three small commandos in winter camouflage crouch, barely visible, one with a long scoped rifle. Leave the top third as dark empty night sky with drifting snow (space for a logo). Painterly, cinematic, rich detail.
```

### 1.2 Campaign map
▶ FILE: `assets/ui/world_map.png` · SIZE: 1600×1200 (4:3)
```
4:3 vintage military planning map of a fictional frozen Arctic sea, seen from straight above, painted like a 1960s briefing-room map on a light table. Deep navy-blue sea with faint grid lines and subtle ice floes. Snow-covered islands and coastlines: a large landmass bottom-left (training grounds), a small rocky island center-left, a harbor coast center-right, a long narrow fjord cutting into land at the top center, and a big mountainous coast on the right edge with a walled fortress hinted in it. Faint pencil route lines, compass rose in a corner, coffee stain, paper texture at the edges. NO text, NO labels, NO numbers anywhere.
```

### 1.3 Portrait sheet A: Hawk, Ghost, Sparks
▶ FILES: crop into `assets/ui/portrait_hawk.png`, `portrait_ghost.png`, `portrait_sparks.png` · SIZE: each crop 256×256
```
3:1 wide image (1536x512) made of three equal square panels side by side with thin black gaps. Head-and-shoulders character portraits for a strategy game HUD, identical painted style and lighting in all three: cold blue rim light from the left, warm faint fill from the right, dark neutral background, each face turned slightly left, looking at the viewer.
Panel 1, HAWK: tough Latina woman sergeant in her mid-30s, dark green beret worn tilted, short dark hair, olive field jacket with a high collar, two thin face-camouflage streaks across the cheeks, steady and confident.
Panel 2, GHOST: lean Finnish man in his late 20s, white-and-grey winter camouflage hood pulled up, pale blue eyes, light stubble, calm patient sniper expression, a rifle sling strap across one shoulder.
Panel 3, SPARKS: young Black man in his early 20s, olive knit watch cap, orange-strapped demolition backpack straps over his shoulders, a smudge of soot on one cheek, a cheeky half-grin.
```

### 1.4 Portrait sheet B: Drift, Veil, Overlord
▶ FILES: crop into `assets/ui/portrait_drift.png`, `portrait_veil.png`, `portrait_overlord.png` · SIZE: each 256×256
```
Same style, lighting and layout as the previous portrait sheet: three square panels side by side, thin black gaps, 1536x512.
Panel 1, DRIFT: Native Hawaiian man in his early 30s, combat diver in a black neoprene drysuit hood, diving mask pushed up onto his forehead, water droplets on his face and eyebrows, a calm easy smile, a faint teal glow reflected on one cheek.
Panel 2, VEIL: elegant European woman in her early 30s, a spy wearing an enemy charcoal greatcoat with the collar up, dark hair pinned under a fur ushanka hat, a purple silk scarf at her throat, red lipstick, one eyebrow raised, knowing and amused.
Panel 3, OVERLORD: commanding British woman in her late 50s, Colonel Margaret Ashby, silver-grey hair in a neat bun under an olive officer's peaked cap, olive uniform with plain brass buttons and no insignia, stern but kind eyes, a briefing room with a dim map light behind her.
```

### 1.5 Snow ground texture
▶ FILE: `assets/tiles/snow.png` · SIZE: 1024×1024 (covers 4×4 tiles)
```
Square seamless tileable texture viewed straight from above: packed moonlit snow for a video game floor. Soft blue-grey tones, very low contrast, faint wind ripples and a few tiny ice crystals, no footprints, no objects, no shadows from objects, completely even lighting, tiles perfectly on all four edges.
```

### 1.6 Ice texture (frozen shoreline)
▶ FILE: `assets/tiles/ice.png` · SIZE: 1024×1024
```
Square seamless tileable top-down texture of a frozen shoreline ice shelf at night: pale cyan-white ice with thin cracks, patches of thin snow, subtle depth, low contrast, even lighting, no objects, tiles perfectly on all four edges.
```

### 1.7 Water texture
▶ FILE: `assets/tiles/water.png` · SIZE: 1024×1024
```
Square seamless tileable top-down texture of dark icy Arctic sea water at night: deep navy and black-teal, small wind ripples, a few tiny floating ice flecks, faint moonlight sparkle, low contrast, tiles perfectly on all four edges, no objects.
```

---

## TIER 2 — mission banners (5 generations)

All banners: ▶ SIZE: 1200×600 (2:1). They appear at the top of each briefing.

### 2.0 Proving Ground → `assets/ui/mission_0.png`
```
2:1 wide establishing shot, high isometric view: a snowy forest training camp at dusk. A walled wooden pen with stacked red fuel drums, a canvas-covered army truck, practice targets, a fence line, and instructors in greatcoats with paint-marker rifles. Long blue shadows, an orange sunset glow through the pines.
```

### 2.1 Black Lantern → `assets/ui/mission_1.png`
```
2:1 wide shot of a fortified radio station on a rocky Arctic island at night in a heavy snowstorm: a tall lattice mast with a red beacon, a searchlight tower, a concrete compound wall. In the foreground a black rubber assault boat lands at a small wooden dock with three silhouetted commandos stepping off. Dramatic sideways snow.
```

### 2.2 Cold Harbor → `assets/ui/mission_2.png`
```
2:1 wide shot of a frozen Arctic harbor at dawn: pink-and-orange sky, warehouses with snowy roofs, long wooden piers, a grey patrol boat sweeping a searchlight across the water, cranes, red fuel drums on the quay. A lone officer in a peaked cap and long coat walks the pier, with steam rising from his breath.
```

### 2.3 Silent Fjord → `assets/ui/mission_3.png`
```
2:1 wide shot of a narrow dark fjord at night in a blizzard: steep snowy cliffs, a long black submarine with a small conning tower moored at a concrete pier, a searchlight on a watchtower, a wooden bridge crossing the fjord, and a diver's head and mask just breaking the black water surface in the foreground with a teal glint.
```

### 2.4 Iron Citadel → `assets/ui/mission_4.png`
```
2:1 wide shot of a massive walled fortress at dusk in snow-covered mountains: thick concrete walls, corner watchtowers, and in the courtyard a tall white rocket on a launch gantry lit by floodlights. A purple-red dusk sky. A woman in an enemy greatcoat with a purple scarf walks calmly toward the gate as if she belongs.
```

---

## TIER 3 — textures (11 generations)

Ground (seamless, top-down, square, **no objects, even lighting, tiles on all four edges**):

| ▶ FILE | SIZE | Prompt (after the STYLE LOCK) |
|---|---|---|
| `assets/tiles/gravel.png` | 1024 | Seamless top-down texture of frozen gravel compound ground with a light dusting of snow and tire-flattened patches, grey-blue, low contrast. |
| `assets/tiles/road.png` | 1024 | Seamless top-down texture of a packed snowy dirt road with faint tire ruts running left-right, brown-grey under blue moonlight, low contrast. |
| `assets/tiles/dock.png` | 512 (covers 2×2) | Seamless top-down texture of weathered dark wooden dock planks running top-to-bottom with iron nails and thin snow in the gaps. |
| `assets/tiles/concrete.png` | 512 (covers 2×2) | Seamless top-down texture of a stained concrete launch pad with expansion joints and faint yellow hazard paint, cold grey. |
| `assets/tiles/extraction.png` | 256 (1 tile) | Top-down square of weathered wooden planks with a painted bright green border marking a pickup zone, no text. |

Walls (square 512×512, **seamless left-right**, straight-on, flat lighting):

| ▶ FILE | Prompt |
|---|---|
| `assets/walls/concrete_side.png` | Straight-on seamless texture of a weathered grey concrete bunker wall with horizontal form-board lines, water stains, frost at the bottom. |
| `assets/walls/concrete_top.png` | Top-down seamless texture of the snow-covered top of a concrete wall, mostly white snow with grey concrete showing at the edges. |
| `assets/walls/barracks_side.png` | Straight-on seamless texture of dark olive-green corrugated metal barracks siding with rivets and rust streaks, one small warm-lit window in the center. |
| `assets/walls/barracks_roof.png` | Top-down seamless texture of a dark corrugated metal roof partly covered in snow. |
| `assets/walls/hut_side.png` | Straight-on seamless texture of dark weathered horizontal wooden log-cabin planks with a small warm-lit window. |
| `assets/walls/hut_roof.png` | Top-down seamless texture of a wooden shingle roof heavily covered with snow. |

---

## TIER 4 — props (13 generations)

Add this line to **every** prop prompt: *"Single object, isometric 3/4 view from the upper left, the same angle as classic isometric strategy games, centered, on a solid flat magenta #FF00FF background, no shadow on the background, no ground plane."* Then remove the magenta and save as a transparent PNG at the listed size. The anchor in `assets/manifest.js` assumes the object's base sits centered near the bottom of the image.

| ▶ FILE | SIZE | Prompt |
|---|---|---|
| `props/pine.png` | 128×192 | A tall snow-laden dark green pine tree with a short brown trunk. |
| `props/bush.png` | 96×80 | A low round evergreen shrub heavily covered in snow. |
| `props/crate.png` | 128×112 | A wooden military supply crate with olive paint and a snowy lid. |
| `props/drums.png` | 128×112 | A cluster of three rusty red fuel drums with yellow hazard bands and snow on their lids. |
| `props/rocks.png` | 128×112 | A small pile of grey Arctic boulders with snow on top. |
| `props/lamp.png` | 64×256 | A tall thin iron lamp post with a single hooded sodium lamp glowing orange. |
| `props/watchtower.png` | 160×320 | A wooden military watchtower on four legs with cross-bracing, a railed platform, a small roof, and a searchlight mounted on the platform. |
| `props/mast.png` | 128×512 | A very tall red-and-white steel lattice radio mast with two dish antennas and a red beacon on top, on a small concrete base. |
| `props/wreck.png` | 128×112 | A smoldering pile of twisted blackened steel wreckage with small flames and embers. |
| `props/patrol_boat.png` | 192×128 | A small grey military patrol boat seen from the side, bow pointing right, with a searchlight on the cabin roof. |
| `props/rowboat.png` | 128×64 | A small wooden rowboat with two oars resting inside. |
| `props/submarine.png` | 256×160 | A long black 1960s diesel submarine with a small conning tower, mostly at the waterline, bow pointing right, a little frost on the hull. |
| `props/rocket.png` | 128×512 | A tall white Cold-War rocket with red bands, standing upright inside a dark steel launch gantry, on a concrete pad. |

---

## TIER 5 — character reference sheets (for PixelLab) (10 generations)

Gemini can't keep a character identical across 48 animation frames, but **PixelLab can** if you give it a good reference. Make one turnaround sheet per character with Gemini, then upload it to PixelLab as the reference image.

Template, which every sheet below uses:
```
Character turnaround reference sheet, full body, 4 poses side by side on a plain light grey background: front, side (facing right), back, and 3/4 view from above at the isometric game angle. Clean painted style, readable silhouette, no text. Character: [DESCRIPTION]
```

| Character | [DESCRIPTION] to paste into the template | Save as (reference only) |
|---|---|---|
| **Hawk** | Latina woman sergeant, athletic build, dark green beret, olive field jacket and trousers, webbing belt, knife sheath on the chest, combat boots, face-camo streaks. | `ref/hawk.png` |
| **Ghost** | Lean man in white-and-grey winter camouflage smock with hood up, long scoped bolt-action rifle with suppressor, white gaiters over boots. | `ref/ghost.png` |
| **Sparks** | Young Black man, olive fatigues, olive knit watch cap, big orange demolition backpack, coil of wire on his hip, tool pouches. | `ref/sparks.png` |
| **Drift** | Hawaiian man in a black neoprene drysuit, diving mask on the forehead, small rebreather on the chest, swim fins clipped to his back, short harpoon gun, yellow knife on the calf. | `ref/drift.png` |
| **Veil** | Woman spy in her own clothes: dark belted trench coat, black trousers, boots, a purple silk scarf, dark hair in a low bun. | `ref/veil.png` |
| **Veil (disguised)** | The same woman wearing an enemy charcoal greatcoat, fur ushanka, red armband, rifle slung, with the purple scarf still visible at her throat. | `ref/veil_uniform.png` |
| **Guard** | Iron Directorate soldier: long charcoal greatcoat, brown fur ushanka with flaps, plain red armband, rifle, felt boots. | `ref/guard.png` |
| **Officer** | Directorate officer: long dark blue-grey coat, peaked cap with a black visor, gold epaulettes, holstered pistol, gloves. | `ref/officer.png` |
| **General Kordov** | Older heavy-set general, long dark brown coat with a fur collar, peaked cap, row of plain gold medals, gaunt intense eyes. | `ref/general.png` |
| **Guard dog** | Large German-shepherd-type guard dog, dark brown and black coat, red collar, alert ears. | `ref/dog.png` |

**Then in PixelLab** (the exact settings the game expects are in `assets/manifest.js`):

- Canvas **128×128** (dog **96×96**), **8 directions**, isometric "high top-down" view, transparent background.
- Export each animation as one PNG: **rows = directions in the order S, SW, W, NW, N, NE, E, SE**; columns = frames.
- Animations and frame counts:
  - Commandos: idle 1, walk 6, run 6, crouch 1, crawl 6, attack 3–4 (knife, shoot, throw, harpoon or sedate), die 4.
  - Hawk also needs **carry 6**; Drift needs **swim 6** (head and shoulders above water).
  - Guard, officer and general: idle 1, walk 6, run 6, shoot 3, die 4.
  - Dog: idle 1, walk 6, run 6, bite 3, die 3.
- Save to `assets/actors/<name>_<anim>.png`, e.g. `hawk_walk.png`, `drift_swim.png`, `veil_uniform_walk.png`. Art Slots lists every expected filename.
- If you only make 5 directions (S, SE, E, NE, N), set `mirror:true` and `dirs:['S','SE','E','NE','N']` for that character in the manifest. The game flips them for the other side.

**PixelLab prompt line** (add each character's description):
`pixel art, isometric high top-down view, 1962 arctic cold war commando game, [DESCRIPTION], snowy night palette, crisp dark outline, readable at small size`

---

## TIER 6 — optional extras (7 generations; not used by the game yet)

The code doesn't use these yet. Make them only if you want a cutscene or villain dialogue pass later.

| ▶ FILE | SIZE | Prompt |
|---|---|---|
| `ui/portrait_varga.png` | 256 | Portrait panel, same style as the squad portraits: Colonel Varga, lean grey-bearded naval officer in a dark peaked cap and greatcoat, cold eyes, harbor lights behind him. |
| `ui/portrait_kordov.png` | 256 | Portrait panel: General Kordov, heavy-set, gaunt intense eyes, fur-collared coat, plain gold medals, a white rocket out of focus behind him. |
| `ui/story_1.png` | 1200×600 | Comic-style panel: Colonel Ashby pins a photo of a radio mast to a briefing board in a smoky room, with the squad silhouetted around a table. |
| `ui/story_2.png` | 1200×600 | Comic panel: a rubber boat crossing a black stormy sea toward a lonely island with a red beacon blinking. |
| `ui/story_3.png` | 1200×600 | Comic panel: a gloved hand opens a codebook stamped with a blank red seal; inside, a rocket diagram. |
| `ui/story_4.png` | 1200×600 | Comic panel: a diver beneath black ice, attaching a mine to a submarine hull, with teal light from his mask. |
| `ui/story_5.png` | 1200×600 | Comic panel: a rocket exploding on its pad at dusk while four commandos run toward a waiting plane. |


---

## TIER 7 — Part II: The Architect (9 generations)

These cover everything new in Missions 5–7. Paste the STYLE LOCK first, as always.

### 7.1 Portrait: Wren
▶ FILE: `assets/ui/portrait_wren.png` · SIZE: 256×256 (generate square, or crop from a 3-panel sheet)
```
Square head-and-shoulders portrait in the same painted style and lighting as the squad portraits (cold blue rim light, dark background, face turned slightly left). WREN: British woman in her mid-20s, auburn hair in a messy low bun, a bruise healing on one cheekbone, a borrowed oversized grey wool sweater under a plain dark jacket, tired but defiant eyes and a small brave smile. She clearly resembles an older stern woman colonel (her mother).
```

### 7.2 Mission banners
▶ SIZE: 1200×600 (2:1) each

`assets/ui/mission_5.png` · Iron Rail
```
2:1 wide shot at night: a single-track steel railway bridge crossing a deep snowy ravine, a small patrol locomotive with one bright headlamp on the near side, a wooden watchtower, and in the far distance the twin headlights of a huge black armored train approaching through the pines. Snow blowing across the gorge.
```
`assets/ui/mission_6.png` · White Silence
```
2:1 wide shot of a mountain-top observatory fortress at night: a large white telescope dome with its slit open, concrete walls, many orange lamps and two searchlight towers, a small cell block with barred windows, and a cable car line descending into the dark valley. Starry sky, thin snow.
```
`assets/ui/mission_7.png` · Polar Night
```
2:1 wide shot of a polar research station on a flat ice sheet under a huge green-and-violet aurora: an array of tall antenna masts, low huts with lit windows, a chain-link fence, black open-water cracks in the ice, a small propeller plane waiting on an ice runway, a woman in a white lab coat over a parka standing alone by the masts.
```

### 7.3 Props (magenta background → transparent, same rules as Tier 4)

| ▶ FILE | SIZE | Prompt |
|---|---|---|
| `props/generator.png` | 128×112 | A squat olive diesel generator with yellow-black hazard stripes, a small smoking exhaust pipe and a green status light, snow on top. |
| `props/observatory_dome.png` | 320×288 | A large white observatory dome on a short round concrete base, its slit open with a telescope barrel poking out, snow on the base. Should look 3 tiles wide. |
| `props/locomotive.png` | 192×128 | A compact black armored patrol locomotive seen from the side, facing right, with one bright headlamp, a red stripe, riveted plates and a small smokestack with steam. |

### 7.4 Textures

None needed. The game draws the rail track, rail bridge and ravine itself, so spend those credits on the props above.

### 7.5 Reference sheets for PixelLab (use the Tier 5 template)

| Character | [DESCRIPTION] | Save as |
|---|---|---|
| **Wren** | British woman, auburn hair in a messy bun, oversized grey sweater, dark jacket, trousers, scuffed boots, no weapon. | `ref/wren.png` |
| **Dr. Voss (scientist)** | Tall woman in her 50s, white lab coat over a fur-lined parka, round glasses, grey hair in a tight bun, clipboard. | `ref/scientist.png` |

PixelLab output names: `actors/wren_<anim>.png` (idle, walk, run, crouch, crawl, die) and `actors/scientist_<anim>.png` (idle, walk, run, ko).

---

## Updated checklist
- [ ] Tier 1 (7) · [ ] Tier 2 (5) · [ ] Tier 3 (11) · [ ] Tier 4 (13) · [ ] Tier 5 (10) · [ ] Tier 6 (7, optional) · [ ] **Tier 7 (9): Part II**
