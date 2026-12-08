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

## Still to do

- [ ] **Fix first:** on desktop at the Finish stop, "MAY THE BEST HOUSE WIN" is cut off on the left and partly hidden behind the Finish board.
  - Make the sky text smaller, or move it and the statue towards the screen centre-left. The setting is `msgMesh` in `scene.js`.
  - Otherwise this stop works: the statue, the ball landing in the bowl, the bottom bar showing 17/17 and the Matches tab were all checked, with no script errors. The only console error is the expected missing `song.mp3`.
- [ ] Check all of the above in the browser on desktop and phone:
  - finale framing;
  - the bottom bar overlapping boards or the sport panel on phones;
  - the Match centre views.
- [ ] Performance check. Draw calls rose from about 189 to about 268 at a sport stop. Far-away people are already hidden. Keep it smooth on phones.
- [ ] Get Azi's OK, then republish:
  - slug and title as above;
  - base version = the current live version (check with `get_artifact`);
  - `shared_live: "public"`.
- [ ] Add the song once Azi sends it:
  - save it as `build3d/song.mp3`;
  - publish it alongside index.html as `song.mp3`;
  - the song plays publicly, so the rights must allow that.
- [ ] Azi to add the `Standings` tab to the sheet.

## Rules from Azi

- Navigation must be easy and interactive. This is the top priority.
- It must look polished and feel smooth.
- Purple is the main colour, gold the accent.
- No muted-by-default wording. It starts with music.
- No secrets anywhere.
- Don't publish without an explicit yes.
