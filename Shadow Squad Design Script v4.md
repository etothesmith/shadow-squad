# SHADOW SQUAD — Design Script v4

*The build bible. v4 adds **Part II: The Architect** (Missions 5–7) and new mission systems: countdown objectives, patrol trains, sabotage and lockpicking, rescuing a playable ally, capturing a VIP alive, power cuts, health and ammo pickups, and a mission-start flyover. Art prompts live in **Shadow Squad Gemini Prompt Pack v2.md**.*

---

## 1. Story bible

**1962, alternate Cold War.** The Iron Directorate, a fictional Arctic regime, is building **Iron Dawn**: a rocket that General Kordov intends to launch from his mountain citadel. HQ (codename **OVERLORD**, Col. Margaret Ashby) sends Shadow Squad to take the plan apart one piece at a time.

| # | Mission | What happens | Story beat |
|---|---|---|---|
| 0 | **Proving Ground** | Training at Camp Halvard | Ashby tests the squad |
| 1 | **Black Lantern** | Destroy a radar-jamming mast on Kravny Island | Intel points to Port Velsk |
| 2 | **Cold Harbor** | Kill Col. Varga, steal his codebook | The codebook reveals *Iron Dawn*, sub U-7 and Kordov |
| 3 | **Silent Fjord** | DRIFT sinks U-7 and Ghost blows the fuel depot | Kordov's cargo is lost; the plane turns toward the Citadel |
| 4 | **Iron Citadel** | VEIL is already inside; take the codes, destroy the rocket, kill Kordov | Part I is complete |
| 5 | **Iron Rail** | Blow the Varna rail bridge before the armored train *Black Bear* arrives | The wreck points to "the Architect" and a prisoner, N. Ashby |
| 6 | **White Silence** | Cut the observatory power, pick a cell lock, rescue WREN | WREN is Col. Ashby's daughter; the Architect has gone north |
| 7 | **Polar Night** | Destroy the Aurora array and capture Dr. Elena Voss alive | Voss and Ashby knew each other at Cambridge, which sets up Part III |

**Cast**

| | Who | Personality (shows up in radio lines and selection quips) |
|---|---|---|
| HAWK | Sgt. Dana Reyes | Dry, steady, the squad's center |
| GHOST | Cpl. Mika Laine | Calm, patient, points out tactical openings |
| SPARKS | Pvt. Theo Banks | Joker who loves explosions |
| DRIFT | PO2 Kai Mahoe | Easygoing, unbothered by freezing water |
| VEIL | Lt. Sofia Weiss | Theatrical, says "darling," fearless |
| OVERLORD | Col. Margaret Ashby | Stern, dry wit, rarely praises. Her voice cracks only once, about her daughter |
| WREN | Lt. Nora Ashby | Ally rescued in Mission 6. Plucky and chatty; taught her guard a song |
| THE ARCHITECT | Dr. Elena Voss | The Part II villain: brilliant, unhurried, complains about the coffee |

**Intel:** 2 hidden documents per mission (14 in total) build the lore and fill the **Dossier** screen.

---

## 2. What players disliked about the genre, and our fixes

| Complaint | Fix |
|---|---|
| Trial and error, difficulty spikes | Rewind 5 s, quick save/load, auto-checkpoints, 3 difficulty levels |
| No tutorial | 8-step Training mission; getting spotted rewinds you |
| Clunky controls and ports | Touch-first design: tap, double-tap to run, action ring, thumb-zone buttons |
| Too fast to coordinate | Plan Mode (freeze time, queue orders, then GO) |
| Untrustworthy cones | Cones and the red danger path use the exact detection code |
| Dumb or glitchy AI | Clear guard states with spoken barks; dogs follow tracks |
| Little story or reason to replay | Campaign map, radio dialogue, intel, ranks, 3 stars per mission |

---

## 3. Squad

| | Skills | Rules |
|---|---|---|
| **HAWK** | Knife · Carry/Drop · Whistle | Fast crouched approach when knifing |
| **GHOST** | Rifle (9 tiles) · Smoke | Shoots through fences; **detonates fuel drums** from range |
| **SPARKS** | Noisemaker · Demolition charge | 6 s fuse; the blast kills commandos too |
| **DRIFT** | Harpoon (6 tiles, silent) · Limpet mine | **Swims** (2.3 tiles/s). In water, guards only see him up close; searchlights see him at full range. Drop a body in water and it sinks for good |
| **VEIL** | Distract · Sedate (×3) · Uniform | **Disguised:** riflemen ignore her. Officers within 4 tiles, dogs, and running all break it. **Distract** makes a rifleman turn his back for up to 12 s, as long as she stays within 2.5 tiles. **Sedate** is silent, but if anyone sees it her cover is blown. **Uniform** re-disguises her from any body |

Everyone can walk (2.6), run (4.2, loud), or crouch (1.35, hidden in the pale far part of cones). HP is 4/3/2 by difficulty.

---

## 4. Enemies

| Type | Sight (near/far) | Behavior |
|---|---|---|
| Rifleman | 3.5 / 8 | Patrols or stands post; investigates; walks to bodies, then raises the alarm |
| Officer | 4 / 9 | Detects faster; **sees through Veil within 4 tiles**; raises the alarm instantly on seeing a body; keeps alarms running 10 s longer |
| General | 4 / 9 | Officer rules; Mission 4 target |
| Tower | 4.5 / 11, narrow beam | Fixed searchlight; sees swimmers at full range |
| Patrol boat | 4 / 9.5 | Water route with a searchlight |
| **Dog** | 2.5 / 5.5, almost 360° | **Smells anyone within 2.2 tiles** (bushes don't help, water does); follows tracks up to 25 s old; bites in melee; can't be distracted |

Every **new alarm releases one reinforcement** (max 3; the second can be a dog where the mission allows it).

---

## 5. Systems that make it entertaining

- **Silent takedown slow-motion:** knife, harpoon, rifle or sedate kills slow time briefly and show "SILENT TAKEDOWN." Chain them within 8 s for "SILENT ×2/×3…"; the best chain is shown on the debrief.
- **Chain reactions:** fuel drums explode when shot or caught in a blast and set off any drums within 2.6 tiles. Guards in range die and the alarm sounds nearby. It's a loud but legitimate way to complete fuel-depot objectives.
- **Blizzard** (Silent Fjord): calm for 18–25 s, a 3 s warning, then a 7 s **gust**. During a gust every guard's far sight drops to 55% (searchlights to 75%), the screen whites out and the cones visibly shrink. Time your crossings to the gusts.
- **Alarm atmosphere:** a red pulsing vignette, lamps flash red, a siren and guard barks.
- **Barks and quips:** guards think out loud ("Footprints… fresh ones," "*sniff sniff*"); commandos quip when selected.
- **Radio dialogue:** a comic-style panel with portraits and a typewriter effect. It's triggered by mission start, entering zones, first alarm, first kill, bodies, objectives, intel, low HP and extraction. Tap to advance; you can turn it off in Settings.
- **Ranks:** PHANTOM (no alarms, no kills), SHADOW (no alarms), OPERATIVE (≤2 alarms), LOUD.
- **Stars:** complete · no alarms · under par time. Missions unlock in order.

---

## 6. Mission specs

| # | Map | Light / weather | Squad | Objectives | Par |
|---|---|---|---|---|---|
| 0 | 30×22 | Dusk | Hawk, Ghost, Sparks | 8 tutorial steps → fuel dump → truck | — |
| 1 | 40×28 | Night, snow | Hawk, Ghost, Sparks | Mast → boat | 9:00 |
| 2 | 40×30 | Dawn | Hawk, Ghost, Sparks | Varga · codebook · (bonus) fuel dump → rowboat | 11:00 |
| 3 | 44×34 | Night, **blizzard** | Drift, Ghost, Sparks | Sink U-7 · fuel depot → seaplane | 13:00 |
| 4 | 46×40 | Dusk | Hawk, Ghost, Veil, Sparks | Codes · rocket · Kordov → plane | 15:00 |

**Intended solutions, so the levels stay puzzle-like:**

- **M3:** Drift swims the west fjord between the boat's passes and limpets U-7 from the water. Ghost and Sparks cross the bridge during a gust. Ghost detonates the depot from the yard (stand at least 3 tiles away). Watch the dog on the south road.
- **M4:**
  - Veil distracts the west postern guard so Hawk can knife him.
  - Veil walks in disguised and takes the codes from the west side of HQ (the NW tower is a rifleman, so he ignores her).
  - Kordov's loop passes near the courtyard; avoid him with Veil, since he's an officer.
  - Ghost or Hawk handles Kordov.
  - Sparks charges the rocket.
  - Then everyone runs for the northeast plane while the citadel goes on full alert.

---

## 7. Controls (phone first)

Tap to select or move, **double-tap to run**, tap a guard, body, target, drums or item to open the **action ring**, long-press to **Watch** a guard, drag to pan, pinch to zoom, **PLAN** then **GO**, ↺ to rewind 5 s, 💾 to save, ☰ for the menu. Tap the dialogue panel to advance it. Edge arrows jump to off-screen commandos.

Keyboard: 1–4 select · C crouch · R run · Q/E/F skills · Space plan/GO · Z rewind · F5/F9 save/load · V cones · Enter advances dialogue · P pause.

---

## 8. Art and audio

See **Shadow Squad Gemini Prompt Pack.md**: 53 prompts in 6 tiers with the exact file paths, plus PixelLab settings. Every slot is also listed in `assets/manifest.js` and on the in-game **Art Slots** screen.

New slots in v3:

- **Actors:** drift (incl. swim), veil, veil_uniform, general, dog
- **Props:** submarine, rocket
- **Tiles:** ice, concrete
- **UI:** portraits for drift, veil and overlord; world_map; mission_3; mission_4
- **Audio:** dog_bark, radio_click, splash

---

## 9. Code map

| File | Contents |
|---|---|
| `js/core.js` | Grid, line of sight, A* (on foot, boat, amphibious), map helpers |
| `js/world.js` | State, guard AI (incl. dogs, officers, distraction), squad actions, explosions and chains, weather, story triggers, saves |
| `js/missions.js` | Five missions: maps, guards, items, objectives, zones, dialogue, debriefs, campaign-map positions |
| `js/render.js` | Isometric renderer: lighting, weather, swimmers, dogs, sub, rocket, FX |
| `js/ui.js` | Touch input, action ring, Plan Mode, HUD, dialogue panel, campaign map, dossier, all screens |
| `js/audio.js` | Synth sounds (incl. bark, radio, splash), file overrides, ambience |
| `assets/manifest.js` | Every art and audio slot |


---

## 10. New in v4: mission systems

| System | How it plays | Where |
|---|---|---|
| **Countdown objective** | A timer badge counts down (Recruit ×1.3 time, Commando ×0.85). If it runs out before the linked objective is done, the mission fails. Finishing early triggers a payoff: the armored train arrives 10 s later, can't stop, and goes into the ravine ("DERAILED!") | M5 |
| **Patrol train** | A locomotive shuttles along the rails with a 10-tile headlamp cone and stops 5 s at each end. It **kills anyone it runs over**. It can't be knifed or shot (armored cab), so cross behind it | M5 |
| **Rail bridge collapse** | Destroying a bridge objective turns the bridge into chasm. Trains, and anyone else, can no longer cross | M5 |
| **Sabotage / Pick lock** (interact) | Any commando taps the target and stands next to it for 3 s while a progress ring fills. Moving cancels it | M6, M7 |
| **Power cut** | The lamps and lit windows go dark, the scene gets darker, searchlight towers drop to 50% range, and nearby guards come to check the generator | M6, M7 (bonus) |
| **Rescue ally** | WREN is a captive (guards ignore her). Picking her lock opens the cell and **she becomes a playable 5th unit** (2 HP, no weapons). Extraction needs her on the pad, and losing her fails the mission | M6 |
| **Capture VIP alive** | Dr. Voss is marked "VIP · ALIVE." Rifles and harpoons refuse to target her. HAWK's knife **subdues** her (non-lethal) and VEIL can sedate her. Then Hawk **carries** her to the plane. Any explosion that kills her fails the mission | M7 |
| **Pickups** | **Field dressing**: +1 HP to whoever picks it up, or to the most injured commando if that one is at full health. **Ammo**: +2 rounds to Ghost or Drift. You pick them up by walking over them. Placed in Missions 1–7 | All |
| **Mission flyover** | At mission start the camera tours each objective and the extraction point with captions; tap to skip, or turn it off in Settings | All but training |
| **Campaign parts** | The campaign map and list are split into Part I · Iron Dawn and Part II · The Architect | Menu |

### Mission specs (Part II)

| # | Map | Light | Squad | Objectives | Par / limit |
|---|---|---|---|---|---|
| 5 | 48×34 | Night, snow | Hawk, Ghost, Veil, Sparks | Bridge **within 6:00** → truck | Par 5:30 |
| 6 | 44×40 | Night, power on | Hawk, Ghost, Veil, Sparks + **Wren** | Power cut · free Wren → cable car | 14:00 |
| 7 | 48×40 | Polar night, aurora, **blizzard** | All five | Array · **capture Voss alive** · (bonus) power → plane | 17:00 |

### Intended solutions

- **M5:** Veil distracts the rifleman on the bridge (the officer beside him sees through her, so approach from his blind side). Hawk times the dog's patrol and slips past it behind the signal box. Ghost detonates the drums under the tower. Sparks runs onto the bridge, plants, and everyone crosses the rails *behind* the patrol engine on the way to the truck.
- **M6:** Ghost or Hawk takes the generator guard. Sabotage the power (the searchlights drop to half range). Veil walks past the rifleman at the cell and distracts him, and Hawk picks the lock. Wren follows Hawk out through the east side, away from the major on the gate.
- **M7:** Drift swims the western lead to scout. Wait for the blizzard gust and for Voss's loop to bring her away from Col. Rusk (an officer). Hawk subdues her and carries her east along the fence. Sparks charges the array only once Voss is clear of the blast. Bonus: cut the power first so the towers are half-blind.


---

## 11. Roadmap
1. Art passes in tier order (Prompt Pack v2, Tier 7 for Part II).
2. Playtest Part II: timer length, train speed, Voss's loop timing.
3. Part III teaser: who was the satellite answering? (Intel i7a, i7b.)
4. Ideas: vehicle stealing (snow truck), climbing ropes for vertical maps, a co-op hot-seat mode.
5. GitHub Pages hosting plus home-screen install (PWA).
