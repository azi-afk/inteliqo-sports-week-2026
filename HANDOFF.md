# Inteliqo Sports Week 2026 · The Course: handover

Saved 8 December 2026. Use this note to pick the work up again in a new session.

## What it is

The page is a 3D running-track website for Inteliqo Sports Week (8–26 December 2026, Lahore). It's styled after mohitsharma.net. Purple is the main colour and gold is the accent.

Visitors "run" the course one stop at a time. Each scroll, swipe or key press moves exactly one stop. The course has 17 stops:

| Stops | Content |
|---|---|
| 1 | Start (the race bib and the Start the run button) |
| 2–5 | Boards: How it works, Dates, Venues, The competitions |
| 6–13 | Eight sports, each with its own 3D scene: Football, Cricket, Badminton, Table Tennis, Chess, Carrom, Snakes & Ladders, Tug of War |
| 14 | Escalation Desk |
| 15 | House Cup |
| 16 | Live Standings board |
| 17 | Finish |

- **Public link:** https://claude.ai/artifact/XGroPDhDTGR7Ukc2A8Q92s
- **Artifact slug:** `f52901aa-aa09-4577-bd9a-a99bdae2a7f4`
- **Artifact title:** `Inteliqo Sports Week 2026 · The Course`
- **Live version when this note was saved:** `1796691343-5a08`

The page is public. Every update must:
- get Azi's OK first;
- be published with `shared_live: "public"` and the artifact title above.

## Files (this folder)

**`build3d/`** holds the 3D site source.
- `make.py` builds `build3d/index.html`. Run it from this folder: `python3 -I build3d/make.py`.
  - It is a Python f-string, so any `{ }` in inline markup or JS must be doubled.
  - JS lives in separate files and is injected, so it doesn't need doubled braces.
- `scene.js` holds the Three.js scene:
  - track, stops and camera spring;
  - people, crowds and the sport sets;
  - sky, hills, floating lights and string lights;
  - the finale statue and fireworks;
  - one-stop stepping;
  - music (`song.mp3`).
- `shell.css` and `bib.css` hold the styles:
  - `bib.css` covers the race bib, tabs, Standings board, phone fixes, the bottom bar and the Match centre.
- `std.js` builds the live House standings. It reads the sheet tab `Standings`, with columns House | Points | Played | Won.
- `mc.js` builds the Match centre and the bottom Back/Next bar. It reads the sheet tabs Schedule, Line-ups, Results and Live.
- `*.bak*` files are earlier backups.
- `index.html` is the built page that gets published.

**`build/index.html`** is the original 2D guide. `make.py` pulls the logo, the sport icons and the full-guide content from it.

**`tools/`** holds the one-off patch scripts used in this session. They have already been applied.

### Build on Windows

`make.py` opens files without an encoding, so on Windows run `python -I -X utf8 build3d/make.py` from the repo root. (`-I` ignores `PYTHONUTF8`.)

### Preview locally

```bash
cd ~/Documents/Inteliqo-Sports-Week-2026/build3d && python3 -m http.server 8766 --bind 127.0.0.1
```

Then open http://127.0.0.1:8766/index.html.

## Data: Google Sheet

Sheet ID: `1ETUkCyewpOHez6MwWZ0XEc1JFV7ixPPKWekJcwGwgrw`. It must stay shared as "Anyone with the link can view".

| Tab | State | Used by |
|---|---|---|
| Schedule | filled in (dates, events, times, venues) | Match centre |
| Line-ups | empty | Match centre |
| Results | empty | Match centre |
| Live | set to Off | Match centre |
| Standings | **does not exist yet** | Standings board |

To fill the Standings board, add a `Standings` tab with the columns House | Points | Played | Won.

## Done and published (up to version 1796691343-5a08)

- 3D course, sport scenes, tabs at the top, Sports drop-down menu.
- Redesigned race bib and Start the run button.
- Exactly one stop per scroll or swipe.
- Pace, time and stage counter removed.
- Live Standings board.
- Phone layout fixed.
- "Starts with music · mute any time" line removed.

## Built but NOT yet published (in `build3d/index.html` now)

1. **Sharper signs.** The banners over each sport are now high-resolution and unlit.
2. **Natural-looking people.** People now have legs, arms, hands, a neck, a head and hair. They also move:
   - football players run;
   - tug-of-war teams pull;
   - spectators cheer;
   - everyone else sways gently.

   Crowd figures in the stands are smoother.
3. **Nicer surroundings:**
   - glowing gradient sky;
   - mountain silhouettes;
   - layered pine trees;
   - golden floating lights;
   - string lights along the track.
4. **The bib no longer overlaps the logo.** It is hidden once the run starts.
5. **Finale.** At the Finish stop:
   - the gold ball flies onto an Inteliqo logo statue;
   - fireworks burst;
   - "MAY THE BEST HOUSE WIN · You've run the whole course · See you on the field" appears in the sky.

   Scrolling back makes the ball return to its spot and the show stops.
6. **Match centre.** It opens from a new gold "Matches" tab, from the Standings board and from the Finish board. It has four views:
   - Live & next
   - Schedule
   - Results
   - Line-ups, filtered by House

   A red dot shows on the Matches tab while a match is live.
7. **Bottom navigation bar:**
   - Back and Next buttons;
   - the current stop's name and number;
   - 17 dots you can tap to jump anywhere.

   On phones it runs full width.

## Phase 1 redesign (7 Dec, built, not published)

Azi's rules for this work: keep the purple company theme (no new colours per zone), no "slop", super smooth on phone and desktop, easy navigation, use attention psychology.

- **Zones.** The 17 stops are grouped into 5 zones (`ZONES` in `make.py`, one source of truth): Warm-up (1-6), The Arena (7-14), Escalation Desk (15), House Cup (16), Finish (17). (Numbers updated after the Phase 2 reorder.)
- **Mood transitions (`scene.js`, "zones" block).** Sky, fog, light and sparkle colours blend as you run between zones. They stay purple throughout: the Arena gets brighter, as if the lights came on, and the House Cup and Finish get a gold horizon. All colours are set per frame from uniforms, so it costs nothing extra.
- **Zone title card (`ui.js`, `ui.css`).** A small "Zone 2 of 5 · The Arena" card under the tabs for about 2 seconds, with a soft two-note sound. It uses transform and opacity only.
- **Whole-course map.** The map now has numbered pins you can tap to fly to a stop, the list is grouped by zone, and a "Visited 5 / 17" progress bar counts up (stamps are stored on the device only). Opens with the M key; Esc closes it. The Map button shows a visited badge.
- **Next-match pill** in the header: a countdown to the next game, "On now", or a red LIVE score. It reads the sheet through the existing Match centre fetch (`window.__mcData` hook in `mc.js`). On phones it shows only when a match is live.
- **Bottom bar.** Dots are grouped by zone and show the stop name on hover. If someone sits at one stop for 9 seconds, the Next button pulses, up to 3 times per visit; on desktop a "Scroll, swipe or tap Next" hint also appears.
- Checked in headless Chrome at 1440x900, 1280x720 and 390x844, with no script errors. Headless rendering is too slow to judge smoothness: check on a real phone.

## Phase 2 (7 Dec, built, not published)

- **New order: what people want first comes first.** Standings ("Who's winning") is now stop 2, straight after Start. Then How it works, Dates, Venues, Competitions, the 8 sports, Escalation Desk, House Cup and Finish. Changed in `STOPS`/`STAGES`/`GANTRIES` (`scene.js`) and `tabdef`/`spk`/`NAVT`/`ZONES` (`make.py`); board labels renumbered (Stage 01 to 09). `STOPLIST`/`ml_old` in `make.py` are unused leftovers.
- **Contact up front.** A **Help** button sits in the header (also the `?` or `H` key). It opens a sheet: Muhammad Owais, HR, with a one-tap call button (0309 6674613); six quick jumps (Who's winning, Today's matches, Dates, Venues, Rulebook, Course map); and a three-line "Getting around". On phones it is a bottom sheet. The first screen has three quick links under Start the run: Who's winning, Today's matches, Questions?. The Start stop panel also shows the contact line on desktop.
- **Bars.** The header buttons, tab strip and bottom nav share one solid surface (no live blur over the 3D). The Standings tab is tinted gold so it is easy to find.
- **Scene modernised** (Azi: "the space looks old"). The pine trees and carnival string lights are gone. In their place: thin LED edge lines either side of the track, low bollards with gold caps every 9 m, and modern towers with floor bands of light and lit roof edges (gold or purple, one instanced draw).
- **Opening title card replaces the race-bib coupon** (Azi: the coupon overlapped the tab bar). Markup is `.ttl` in `make.py`, styles at the end of `ui.css` ("opening title card"). It reads Inteliqo presents / SPORTS WEEK / 2026 / dates and city / the four House colours, then Start the run and the three quick links. It always starts below the tab bar and is sized by both width and height, so it fits short laptop screens and phones. Don't name anything `.hero`: an old full-screen `.hero` rule from the first page still sits in the CSS. The old `.xbib` styles in `bib.css` are now unused.
- **Mascots removed** (Azi didn't like them). The gold pacer dot is the only runner again. The House picker on the bib is back to the plain four colours.
- Also in this phase: crisp fireworks (point shader, purple/gold/white only), HTML finale headline, synthesised sound effects for taps, panels, stops and zones, an automatic light mode for weak devices, and the course stops drawing while a full-screen panel is open.
- **Artifact limits (checked on the live frame's CSP):** a published artifact can only fetch from itself and Google Fonts, so the Match centre and Standings **cannot read the Google Sheet once published**. Media must be self-hosted (`song.mp3`), and YouTube/Spotify embeds are blocked. GitHub Pages would fix the sheet; that needs Azi's yes.
- Checked in headless Chrome at 1440x900 and 390x844: the new order, tabs, HUD, Help sheet and quick links, with no script errors (only the expected `song.mp3` 404).

## Still to do

- **Sport scenes reworked (7 Dec).** Each sport sits off the track by its own size (`HALF` table in `scene.js`), so cricket no longer runs onto the track. Players are jointed people with faces, kits, numbers, socks and boots. Football: Messi (purple 10) against Ronaldo (gold 7), with name tags, real goals, net bulge, keeper dives and their own celebrations (sky point; jump, spin and SIU), and a live scoreboard. Cricket: bowler run-up and arm, the batter hits a six over the rope, the keeper and fielder react.
- **Quieter celebrations.** Cheers, fireworks, fanfare and bells are turned well down; the crowd ducks further while music plays.
- **Smoother (7 Dec).** Things that never move (ground, stands, barriers, posts, gantries, floodlights) are baked into a handful of meshes at load, the 120 towers are one mesh with one window texture, and the far crowd uses simpler shapes. Draw calls at Start went from about 715 to about 305, and triangles from about 670k to about 280k. People animate only near the camera. Objects that move or change colour are marked `userData.keep`.
- [ ] **Song.** `build3d/song.mp3` is a 50-second cut of BTS's "Dreamers" (146 to 195.5 s, faded, loudness-matched) that Azi supplied. It is **not in git** (`.gitignore`), because a public repo or site would republish a commercial track. Without the file the site runs silently, with no errors. Add it only once there's a right to use it.
- [x] **Finale message fixed (7 Dec, not published).** It is no longer pinned to the statue. Each frame, `placeMsg()` in `scene.js` measures the Finish board and the tab bar, then puts the message flat to the camera in the biggest free gap. On desktop that is the sky left of the board, above the statue; on phones, the strip between the tabs and the board. There are three text layouts, and the one whose small line reads largest wins. Checked at 1440×900, 1280×720 and 390×844 with no script errors; stepping back hides it.
- [x] **Navigation bug fixed (7 Dec, not published; also in the live version).** The tab-sync code in `make.py` called `scrollIntoView` on the active tab. In Chrome that cancels the page's smooth scroll, so a jump stopped part-way (Start to Finish stopped at stop 5) and Back from Finish slid back to stop 1. It now scrolls only the `.tw` tab strip sideways. Retested: Start to Finish in one jump, and Back/Next move exactly one stop on desktop and phone.
- [ ] Check all of the above in the browser on desktop and phone:
  - finale framing;
  - the bottom bar overlapping boards or the sport panel on phones;
  - the Match centre views.
- [ ] Get Azi's OK, then republish:
  - slug and title as above;
  - base version = the current live version (check with `get_artifact`);
  - `shared_live: "public"`.
- [ ] Azi to add the `Standings` tab to the sheet.

## Rules from Azi

- Navigation must be easy and interactive. This is the top priority.
- It must look polished and feel smooth.
- Purple is the main colour, gold the accent.
- No muted-by-default wording. It starts with music.
- No secrets anywhere.
- Don't publish without an explicit yes.
