# Golden Hour changelog

## 2.0

- Added the **ANVIL-7** rocket launcher (1 loaded + 3 reserve, 185 direct / 125 splash with 1.7 m 1-shot radius and 5.2 m outer falloff, 38 m/s velocity with gravity drop, 1.1× self-damage, and scaled 3.3 s reload animation).
- Rebuilt **Timber Camp's** atmosphere and lighting: switched ground fog to true pitch-black night darkness (`0x020305`) with zero shadow lift, matched the sky dome horizon, distant ridges, pond, and waterfall shaders, added ground-mist + exp2 fog and night-time ambient lighting to all particles (RPG/frag explosions, bullet dust clouds, tracers, flashes, and smoke), tuned fog start distance (`2.75 m`) and moonlight intensity, and hung warm camp lanterns on both spawn shelters and the Lookout Tower.
- Rebuilt **Timber Camp's** minimap so it accurately draws the playable boundary, dirt trails, curved pond shoreline, pine trees, terrain-relative boulders/fences/cabins/cover, spawn shelters, campfire, and Lookout Tower platform + stairs (including upper-deck floor highlight and fog-capped passive radar range).
- Scaled bot Timber Camp fog perception across difficulty tiers (Recruit shortest-sighted up to Veteran matching human visibility) and improved bot spotting and accuracy against enemy Recon Beacons.
- Enabled **K9 Unit** and **Recon Beacon** Field Upgrades in 1v1 and all team sizes, scaling K9 health (`100`–`220 HP`) and Recon Beacon duration (`12`–`28 s`) by team size, and scaled match score limits by team size (`1v1: 10`, `2v2: 20`, `3v3: 30`, `4v4: 40`, `5v5 / Solo: 50`).
- Made supply pickups from dead enemy bodies check all 16 ragdoll joints with a wider radius (`1.05 m`) so walking over sprawled legs, torso, or head triggers resupply reliably.
- Overhauled **Solstice Hotel** lighting, props, and kitchen ceiling: eliminated overhead room ceiling hotspots and fake indoor god-ray beams (half-res sky-depth mask), added full 3D OBB player-vs-prop and prop-vs-prop physics collision with solid surface settling, and fixed kitchen falling ceiling tiles to carve real recessed plenum holes cleanly on a 0.6 m grid (up to 760 holes, rocket/grenade blast support, and smooth 6 s + 1.2 s fade-out on the floor).
- Polished Main Menu & Multiplayer UI: renamed LAN Multiplayer to Multiplayer, fixed Weapon Mastery row alignment and hover gradient fade, stopped the profile XP bar from re-animating on map/difficulty switches, fixed `<select>` dropdown chevrons in the Multiplayer dialog, and fixed the Multiplayer `"Waiting for players…"` map-cycling race condition.

- Bots now use the same fog you see: Timber Camp's thick ground mist (and Hotel's lighter fog) cuts how far they can notice you, how quickly they open fire, and how tight their aim is. It is much milder than smoke. A still target in the Timber mist is only spotted at mid range; moving or firing still gives you away, and gunshots can reveal you through the fog if they already have a clear line of sight. Hotel's lighter fog barely changes them.
- Opposing bots will now shoot a Recon Beacon after they have had it in sight for about a second. They still prefer a visible enemy player, then fire on the scanner in short bursts with normal spread. The beacon has 80 health, can be destroyed by bullets and grenades (the host is authoritative on LAN), and pops with a short spark when it goes down.

- Timber Camp's cabin doorways and windows no longer flicker: the wall openings are cut under the frames so the jambs, lintels and siding don't share a face with the wall, and the window casings now run through like the door.
- Timber Camp's boulders now use a cluster of tight boxes fitted to each rock's mesh, instead of one loose rectangle, so bullets and movement follow the visible stone.

- The Random field-upgrade dice is now a solid off-white cube with see-through pips and edge lines, sized and centred like the Recon and K9 badges.

- When Random is selected, the loadout card field-upgrade badge is a single centred dice icon instead of the split Recon/K9 badge.

- Nudged the Random field-upgrade icons up and left, and recut them along the slash so they clear the white line.

- The Random field-upgrade badge slash now runs bottom-left to top-right, in the same off-white as the icons, and stops short of the orange ring so it no longer joins the outer circle.

- Tightened the Random field-upgrade badge: each icon is smaller and centred in its own half of the circle so the Recon and K9 both show clearly, neither crossing the slash, in the same off-white as a single badge.

- Your own frag now deals the same damage as it does to enemies: full 200 within 1.5 m, then the same falloff to 7 m. Teammates are still safe, and spawn protection is unchanged.
- When Random is selected, the loadout card field-upgrade badge is split on a diagonal: Recon on the top-left and the K9 on the bottom-right, with a thin slash through the middle. Timber and Hotel still show a single icon.

- Field upgrades are now set by the map instead of the Armoury: Recon Beacon on Timber Camp, K9 Unit on Hotel, for every player and bot, solo and LAN. The equipment menu no longer has a field-upgrade picker, and the loadout card shows the upgrade for the selected map, or "set by map" when Random is selected. Saved and networked choices are ignored so older settings and LAN peers do not break.
- The K9 Unit now hunts for 30 seconds, down from 40. Charge time is unchanged.
- Frag grenades now kill anyone in the open within 1.5 m of the blast (200 damage, including your own nade). Damage then falls off smoothly to zero at the same 7 m outer radius, and cover still blocks the blast.
- The default map selection is now Random, for new settings and the LAN host lobby.

- Recoloured the new grenade models: the flashbang is brushed silver with a darker steel spoon, and the smoke grenade is a darker grey.

- Softened the flashbang and smoke grenade materials so they read as painted metal like the frag, instead of going almost black in the dark.

- Replaced the plain flashbang and smoke grenade models with the Sketchfab meshes, using flat colours sampled from each part and the same generated normal and roughness maps as the frag. The official textures are not used, so they stay consistent with the rest of the gear. Credits are in CREDITS.md.

- The loading bar now moves with the work instead of jumping. The old 47% to 80% leap was the Armoury step sitting still for about 12 seconds; that step is split into smaller updates, and the later combat-effects warm-up (which used to hold 93% for about 16 seconds) is split into warming each map. Percentages follow how long each stage actually takes, including the hotel light bake, which used to barely move the bar.
- The Armoury load step now yields between each icon and card paint so the loading kicker keeps playing, instead of freezing the screen for the whole bake. The weapons, icons and the live Armoury view are unchanged.

- Grounded the Timber Camp sitting logs on the slope so they no longer float. The east log was the one sitting half in the air; both now follow the ground and sit a little into the dirt, with matching collision.
- Smoke grenade clouds now fade with the scene fog on both maps, including Timber Camp's low ground mist, so they no longer sit crisp in the distance. Nearby bursts stay solid, and the smoke still blocks vision and bot sight the same way.

- Moved the Timber Camp sitting logs further back, about 2.4 m from the fire, onto the open east and south sides of the clearing so you can sit without burning your toes.

- Rotated the Timber Camp sitting logs so they sit as benches, tangent to the fire about 1.5 m out on the north and west sides, instead of pointing at it like spokes.

- Timber Camp's campfire now has two sitting logs, a nearby pine, and plants around a 2 m clear ring. A warm flickering light fills the clearing, and the old glow sprite is gone because it looked poor on high graphics. High and Ultra shadow acne on rock and tree walls is eased with a better moonlight bias, and volumetric shafts now fade with the ground fog. Ambient occlusion (Ultra only) is off on Timber Camp, because it drew black streaks on the trees and rock walls through the mist; the hotel still uses it.

- The Solstice Hotel hearth now burns you like the Timber Camp campfire: 10 HP per second if you stand in the flames. Fire hazards are a per-map list that swaps with the arena, so each fire stays on its own map.

- Moved the Timber Camp campfire to a cleared southeast-corner pad, with the perimeter path curving around its south and east sides. The stone ring, logs and 10 HP-per-second heat are unchanged.
- Timber Camp now uses a larger pool of spawn points around the sides, corners and edges. Mid-match respawns already used the hotel's safest-spawn picker; the extra points, including a few neutral pads, give that picker more of the map to work with.

- Timber Camp map fixes: stump tops no longer flicker (the cut face was sitting on the cylinder cap), the lookout stair-landing posts end under the deck instead of clipping it, and the south-rail posts that sat off the bottom-left of the top deck are now a flush toeboard along the railing. Removed the lantern that was lighting one corner of the log den.
- Removed the stray hotel fireplace that was still burning on the northern Timber Camp path at about (-15, 17). Particle emitters now swap with the arena, like the other effects. Added a small campfire with a stone ring and logs in the clearing east of the log den, off the trails. Standing in the fire deals 10 HP per second to the local player and, in solo or as the LAN host, to bots as well, using the normal damage path.
- Thickened Timber Camp's ground fog (denser and a little taller, still clear when you look up) and raised the distance fog slightly.

- The LAN host map selector now includes Random. The unchanged v4 server only accepts a real map name, so Random stays a host-side choice. At Start the host picks Solstice Hotel or Timber Camp, alternating after the first roll, and sends that real name. If the map change would reset ready, guests who were already ready re-ready automatically so the start still goes through. The host lobby keeps showing Random; other players see the resolved map when the match starts.
- The host's row in the LAN lobby now says Host instead of Ready.
- Starting a LAN match closes the lobby and goes straight in, with no Starting-map popup. Cancel and the three-minute timeout still run in the background. If the handoff actually takes a moment, a small on-screen status with Cancel appears.

- Removed the Compact LAN layout. Solo and LAN now play the same full Solstice Hotel and Timber Camp maps, which are already built at startup, so a LAN start is only an in-place swap. The Compact/Full tag is gone from the LAN lobby. The existing LAN server may still send a compact token in the handshake; the game echoes it back and always plays the full map.
- The startup loading headings now crossfade with a pure CSS animation (Hotel and Timber, five seconds each) so the swap keeps running even while the game is busy building. Heavy map-build work yields briefly between chunks so the progress bar can keep updating, without adding a noticeable amount to the load time. Menu and loading fades still run when Windows animation effects are off.

- Dimmed the light strips and visor glow on every operator to a fifth of their previous brightness on Timber Camp only, including bots, LAN players and the first-person arms. Solstice Hotel keeps the full glow, and Vanguard cyan and Ember orange are still easy to tell apart.
- Made Timber Camp darker and spookier, with a darker sky, dimmer moonlight, and a thick, low-lying ground fog that hangs around head height but leaves the sky, moon and treetops clear. The pond and waterfall are toned down to match. Smoke clouds on Timber Camp are now dark grey to suit the night. Bushes now sit flush on slopes instead of floating, and added more undergrowth, tall grass and reeds around the pond. Fixed pines near the camera sometimes showing only bare branches; their needle detail level is now chosen from the view that is actually being drawn. Recon Beacon range is down from 24 m to 20 m, and each pulse now shows enemies fully for 0.5 seconds and fades out by 1.5 seconds, down from 1 second and 2.5 seconds.
- Fixed Timber Camp's pines, which had turned into a black row of oversized trees down the middle of the map. Pines in the logging yard are now scattered with gaps between them, bark no longer stretches along the tree trunks and logs, and fallen trunks and mushroom clusters dress the forest floor. Stumps sit flush on slopes, and tactical sprint holds through brief losses of footing when running downhill.
- Set Timber Camp at night with moonlight, stars, fog, and warm cabin and den lanterns. Added pines to the logging yard, reworked the trunks and cut timber, and replaced generic furniture with logging supplies and branches. Individual logs now have rounded shot hitboxes, downhill movement stays grounded on gradual slopes, and the waterfall has bluer water and more spray.
- Gave the Timber Camp pond a rounded, irregular shoreline that follows the rock bank, with splash droplets below the waterfall. Narrowed trails, moved benches and supplies off them, and added more pines and three denser bush shapes. Spread starting positions out, textured the fence boards, and rebuilt the log den supports and the lookout tower's two stairways.
- Blended Timber Camp's trails into the terrain, with continuous bends and irregular edges. Rebuilt the cabins with level walk-in entrances, framed windows, and ribbed roofs. Reworked the waterfall with a rock shelf, curved streams, and animated foam, and removed the dirt blocks around the corner boulders.
- Includes the shared 1.7 Armoury, grenade types, team field upgrades, combat fixes, and LAN message handling.
- Dense shrub patches conceal crouched targets from bot sight without stopping shots or movement. Standing head-height checks and close-range detection remain available to bots. Added rock cover for exposed tower-to-spawn angles and collision along both tower stair handrails.
- Rebuilt Timber Camp scenery around tall, layered pine canopies, bark and ground normal maps, the hotel's detailed leaf atlas, fern and shrub clusters, leaf litter, uneven terrain and a rounded ridge. Reused the hotel water shader for the pond and added a rock bank and animated waterfall.
- Added twenty movable camp objects, including timber supply crates, seats, books and supplies. Terrain height now participates in player movement, bullet impacts and loose-object physics. Raised spawn shelter roofs to keep every starting position clear.
- Added Timber Camp with a wooded logging yard, two cabins, a wadeable pond and waterfall, and a ridge. Outer trails and a two-stair lookout tower are part of the map. Solo and LAN both use this full layout.
- Added a MAP row to the main menu, styled like DIFFICULTY, with Solstice Hotel, Timber Camp and Random. The choice is remembered. The live arena behind the menu follows it, and Random alternates between both maps and picks one at random on Deploy. The top-left menu heading names the arena currently behind the menu. The host picks the LAN map.
- Both maps now load once at startup behind the 1.7 loading screen, with shaders, textures and shadows warmed for each. The 1.7 menu returns unchanged, with the live arena behind it, the live Armoury studio and grenade models, and the 1.7 menu music. Deploying, returning to the menu and switching maps all swap the already-built arena in place without reloading the page, and nothing carries over from one map to the other.
- The minimap readout now shows only the zone name, without the constant map name.
- The top-left menu heading now crossfades when the map changes, and the startup loading screen cycles between the Solstice Hotel and Timber Camp headings every five seconds.
- Starting a LAN match no longer flashes the loading screen. Both arenas are already built, so the match can start from the lobby without a reload. Bot difficulty sits next to the display name again, with the map selector below.
- Fixed the 3D view rendering almost black after both arenas were prepared at startup; the post-processing chain is rebuilt after warm-up.
- Added seat-preserving LAN handoffs for loading and results. They happen within the page, and the arena is swapped in place. The countdown waits for every connected player to load, with cancellation and a three-minute timeout. Results award XP and return players to the lobby.
- Grouped foliage by area with three distance-based tree meshes and cached shadow silhouettes. The standalone Windows release includes the Python-free launcher.

## 1.7

- Renamed Gunsmith to Armoury and added an Equipment tab. Choose Frag, Flashbang, or Smoke and either K9 Unit or Recon Beacon. Equipment changes apply on the next spawn, with the same G and B controls.
- Flashbangs blind and muffle targets based on facing and cover. A strong hit can hold the view at full white for up to a second and take up to 4.6 seconds to fade completely. The detonation has a white burst and sparks. Smoke lasts 10 seconds including its fade, covers glass and light effects in its path, blocks bot vision, and lets bullets pass through. Supply pickups can refill the equipped grenade up to two.
- Added rendered flashbang and smoke models to the main menu loadout card. Moved the Armoury view buttons to the lower left and made attachment labels appear together when switching back to Weapons.
- Recon Beacon sticks to surfaces and can be shot down. It scans within 24 m once every four seconds for up to 28 seconds, starting on impact. Each scan reveals enemies to allies for 2.5 seconds, fading after the first second. The beacon recharges in 80 seconds after it expires or is destroyed.
- Bots roll one grenade type each match. Each team shares a single field upgrade and meter, starting at 50%. A field upgrade change applies to the team on the operator's next spawn and resets the team's charge to zero.
- Matched K9 lighting and HUD markers to Vanguard and Ember. Grenade warnings use the opposing color and appear for enemy and self-damaging grenades.
- Buffered dive input across brief losses of ground contact during a sprint. A dive takes priority over a queued slide and ends prone while sprint is held.
- Reduced standard melee damage from 150 to 25 HP. The strike used to knock a pinning K9 off still deals 150 HP.
- Increased the LAN message limit from 32 KiB to 128 KiB. Fixed WebSocket framing at 64 KiB and above, and an old parsing bug that rejected ordinary messages exactly 127 bytes long. The terminal now reports the actual size and limit when a message is too large. The same fix is included in 2.0.

## 1.6

- Packaged the completed hotel game from before Timber Camp as a separate, Python-free release. Includes the ten-player LAN lobby, leaning, water and prop interactions, combat and difficulty updates, and the accumulated playtest fixes listed below.

## 1.5

### Playtest fixes

- Restored chandelier impact damage in the clean release and removed the floor glow that appeared before the chandelier fell.
- Added a server-side LAN heartbeat and disconnect logging. Remote vault animations follow the transmitted traversal pose and suspend local foot planting during the vault.
- Awarded match XP and weapon eliminations to LAN players. Completed matches display earned XP in the lobby.
- Anchored operator tags to their animated heads and used team colors for tags and the eliminator card.
- Aligned LAN player hitboxes with the animated operator pose, including crouch. The duel HUD shows the ten-elimination score limit.
- Let grenades pass through the pool’s water surface and restored moving dives with X. Dives end prone even when sprint stays held, and stationary X toggles prone.
- Updated the loading-bar glint and added a static highlight for reduced motion.

### LAN multiplayer

- The LAN lobby supports up to ten human players, with five slots each for Vanguard and Ember. The host can move or swap operators, add and remove bots, and pick the lobby’s bot difficulty. Teams can have different sizes.
- The host can use arrow keys, arrow buttons, or drag operators onto the other team's roster to move them. Dropping on an occupied slot swaps operators. Each team has its own Add bot button. Remove clears the selected bot or disconnects the selected guest, who can refresh to rejoin.
- A two-human match with one operator per side and no bots is a first-to-10 Duel. Other rosters play first-to-40 Team Deathmatch. Both use eight minutes and Sudden Death on a tie.
- Guests can set their display name and ready up. The host’s start button shows how many humans are ready. An individual guest disconnect only ends the match if it leaves a team empty.
- Enabled K9 field upgrades in LAN Team Deathmatch and synced deployment and active K9s between players.
- Kept Vanguard and Ember consistent across players’ screens. Your team appears on the left of the match HUD and pause summary. The LAN pause menu keeps updating its score, timer, and scoreboard.
- Added the Windows launcher `Start-LAN.bat` and bundled the host runtime in `Solstice-LAN.exe`. The host runs the launcher from the game folder without installing Python. Guests open the join address in a browser and receive the game files from the host.

### Graphics and performance

- Set the default graphics preset to Medium and motion blur to Off.
- Added Minimal at **55%** scene resolution, with fewer particles and simpler post-processing. Minimal turns off shadows, reflections, and bloom.
- Thinned the scene fog. Low uses softer, single-sided window beams for clearer balcony sightlines. Medium, High, and Ultra keep more of the lobby’s volumetric atmosphere.
- Disabled bloom on Low and reduced its sun shadow map to 1024 × 1024.
- Cached the fixed hotel’s sun shadows on Low through Ultra. Each preset uses its own shadow resolution and reuses the map across frames. Moving characters and props skip sun-shadow casting.
- Removed the extra scene render for live floor reflections on Medium. Materials use environment reflections, and Medium keeps volumetric light shafts.
- Disabled screen-space ambient occlusion on High and reduced its sun shadow map to 3072 × 3072. High keeps full scene resolution, 4× MSAA, floor reflections, bloom, and volumetric light shafts.
- Removed a redundant canvas resize when switching from Low to Minimal and added an **Applying graphics settings…** status during preset changes.
- Moved combat sound generation to a background worker. K9 models and combat graphics are prepared while the game loads to reduce first-use hitches.
- Reduced audio load in busy fights by skipping out-of-range sounds, prioritizing nearby combat cues, and simplifying background effects when the mixer is under pressure.
- Reduced collision checks for gameplay rays by using the map’s spatial grid. Operator meshes use pose-based bounds so the renderer can skip them outside the camera view.
- Indexed static hotel meshes so the GPU can reuse identical vertices across triangles.
- Shared one world transform update per frame across the main view, floor reflections, and other render passes.
- Rendered particles and heat distortion in a small effects scene to avoid traversing the hotel and resetting its lighting state during each effect pass.

### Menus

- Renamed the browser tab to **Golden Hour** and added a gold stopwatch favicon.
- Fixed inverted colors caused by a browser dark-theme stylesheet.
- Fixed Settings flicker and lingering controls. Inactive screens stop drawing and taking input when you leave them. Settings uses a steady dim background.
- Made the five main menu buttons highlight on hover before the first click and appear together when the menu opens. Weapon Mastery also appears immediately.
- Fixed mouse highlights lingering on menu buttons after moving to the loadout card, Weapon Mastery, or empty space. Keyboard navigation still highlights its selected button.
- Reworked the main menu spacing so the location and match details each fit on one line and the desktop menu fits in shorter windows. Aligned the keyboard hints with the **Golden Hour 1.5** label along the bottom.
- Enlarged the main menu title in taller windows.

### Controls

- Added Q and E leaning in solo and LAN, with Toggle as the default and Hold available in Mouse & View. G and middle-click throw grenades. Right-click aims, and 1, 2, or scrolling swap weapons. Q and E still switch tabs in menus.

- Set the default field of view to 90° and ADS sensitivity multiplier to 0.85×.
- Kept C as the primary crouch and slide key and added either Ctrl key as an alternative. In supported browsers, the in-game fullscreen setting lets the game capture gameplay shortcuts while the mouse is captured.
- Hold forward and jump to vault balcony and stair rails with space beyond them. The vault keeps you low and drops you naturally onto the other side. Climbing onto a ledge also requires forward input.
- Smoothed the first-person view when vaulting from a walk or sprint.

### Combat

- Set the regulation clock to eight minutes in every mode. Tied matches go to sudden death, where the next scoring elimination wins.
- Normal landings deal 6 HP of fall damage per 1 m/s above 11 m/s. LAN hosts apply the same damage for guests.
- Removed the “Out of bounds” heading from gravity deaths.
- Added reload cancelling. Firing, aiming down sights, throwing a grenade, or using melee interrupts the reload. The weapon briefly returns to its ready position before the action begins.
- Mantling and vaulting also interrupt reloads. The weapon keeps the rounds already loaded.
- Reduced starting reserves to 80 rounds for the KR-7 Carbine, 90 for the Vesper 9, 15 shells for the M12 Breacher, and 45 rounds for the Strix 9.
- Added supply pickups to gun, melee, and grenade eliminations in solo and LAN. Walk over the body before it disappears after 6.5 seconds to collect one magazine or tube of reserve ammo for each carried weapon. Each pickup also has a 50% chance to refill one grenade, up to two carried.
- Added a **Supplies refilled** confirmation in the reload-style HUD box and a loading-screen Field Note about supplies. The first eligible kill shows a pickup hint and outlines the body in white when Control Hints are enabled.
- Made the grenade warning diamond drain with the remaining fuse, then shrink and fade between 6 and 8 metres, one metre past the blast damage radius. Your own grenades have a thin white silhouette outline that fades between 9 and 18 metres and a team-colored minimap marker. Grenade impacts have a clearer clink in solo and LAN.
- Deepened the pool. Players float back up, movement slows in water, the view turns blue when submerged, and grenades slow down below the surface.
- Turned the pool ring and beach ball into floating physics props with hitboxes that follow their motion. They pop with a small splash when shot. Shots crack TV screens. LAN clients see the floats move or pop and the screens crack.
- Player health regenerates at 35 HP per second after five seconds without damage in solo and LAN.
- Added rectangular collision to the atrium cubbies and the Ember Bar shelving.
- Made the weapon bar show loaded ammo. It fills toward the amount being loaded during a reload and returns to actual ammo as soon as the reload is interrupted.
- Gave the terrace heaters and umbrella poles round shot hitboxes sized to their shafts, bases, and tops, so shots through the open space beside them can reach targets behind them.
- Made the three terrace fireplace chairs movable physics props with cushions that move with them. The LAN host shares their position and rotation with the guest.
- Updated the lobby and poolside stairs so bullets can pass between the railing bars. The solid stair walls and metal pieces still block shots, and the railings still block movement.
- Fixed the atrium chandelier's fall. It crashes onto the planter, stays visible after impact, and damages players and bots beneath it. LAN guests see the drop.

### Map

- Moved the reception pillars, desk and fittings, and piano setup 40 cm toward the atrium. The pillars clear the ceiling light strip and there's room to walk around the desk.
- Made the piano bench and its book stack separate physics props. Both sync in LAN matches.
- Matched the hitboxes on all six lobby pillars to their round shafts and stepped bases and tops.

### Debugging

- Added a hidden debug overlay toggled with F3. It shows nearby shot hitboxes during a match, plus FPS, frame timings, the likely bottleneck, and the GPU and WebGL renderer details the browser exposes.
- Added a stats-only view with Shift+F3. Hitbox geometry updates at 15 Hz, and frame timings include the cost of drawing it.
- Added a Ctrl+F3 third-person camera in the debug build. It follows from behind the player and shows the character's lean.

### Bot difficulty

- On Hardened and Veteran, friendly bots use Regular in solo and same-team LAN. Enemy bots use the selected difficulty. In opposite-team LAN, both teams’ bots use the host’s selected difficulty.
- Moved the previous Hardened bot preset to Veteran. Hardened keeps its faster reaction time and matches Regular’s aim and bullet damage. Regular now uses Recruit’s burst multiplier.
- Halved the range of the per-bot skill roll around 1.0, which reduces variation in reaction time and aim wobble. Narrowed the random rolls for automatic burst length and the pause between bursts.
- Shortened the first enemy K9 timer by 15 seconds on Recruit and 10 seconds on the other presets.

| Difficulty | Base reaction time | Aim error | Bullet damage | Burst length |
| --- | ---: | ---: | ---: | ---: |
| Recruit | 0.55 s | 2.30 | 0.55× | 0.70× |
| Regular | 0.36 s | 1.55 | 0.80× | 0.70× |
| Hardened | 0.24 s | 1.55 | 0.80× | 0.85× |
| Veteran | 0.24 s | 1.05 | 1.00× | 1.00× |
