# Plan: information first, then light games

Written 8 December 2026. Read this alongside HANDOFF.md, which covers what's built and the publish rules.

**Goal:** keep the 3D course everyone likes, and make every practical answer one or two taps away. That covers what's on today, when my House plays, where to go and who's in the team. After that, add House-against-House games that don't slow the page down.

---

## Part A: Information (priority)

Everything in Part A reads the Google Sheet the site already uses (`1ETUk…wgrw`). Organisers keep updating the sheet, and the page refreshes itself.

### A1. Today bar

A slim bar under the tabs, visible at every stop.

**What it shows:**
- **On a game day:** today's date, today's event, its time and venue, and a countdown to the next match.
- **During a live match:** the bar turns red and shows the score, for example "LIVE · Football · White 2–1 Black". This comes from the Live tab.
- **On a day with nothing scheduled:** "Next: Women's Table Tennis · Wed 16 Dec · in 7 days".
- **Notices:** these scroll through the bar, from the Notices tab. Pinned notices come first.

**How it works:**
- Tapping the bar opens the Match centre on "Live & next".
- On phones it shrinks to one line, and you tap to expand it.
- **Data:** the Schedule, Live and Notices tabs.

### A2. Calendar

A new "Calendar" view, in the Match centre and as its own tab at the top.

- **The grid:** 8 to 26 December, one cell per day.
  - Colours: build-up days are muted, game days purple, and Finale day gold.
  - Today has a ring around it.
  - Small sport icons show what's on each day.
- **Opening a day:** tap a day to see its events, with times, venue and a "Maps" link for Common Grounds. On a phone this opens as a panel from the bottom of the screen; on desktop it opens to the side.
- **Filters:** "All" or "My House only" (see A3), and individual sports.
- **"Add to my calendar"** on each event:
  - It downloads a small `.ics` file, which works with iPhone, Android and Google Calendar.
  - I need to check that downloads work inside the Claude app. If they don't, the button falls back to an "Add to Google Calendar" link.
- **A "Go there" button** on each sport flies the 3D camera to that sport's stop.

### A3. "My House", set once

- On first visit, after Start, the page asks "Which House are you in?" with 4 colour buttons and a "Skip" option.
- The answer is remembered on that device only. It's never sent anywhere.
- **How it changes the site:**
  - The Today bar shows "Your House plays next: …".
  - The calendar highlights your House's games.
  - The Standings board highlights your row.
  - Line-ups open on your House.
  - "Your House lead" shows in A5.
- You can change it any time from a small House-colour dot in the header.

### A4. Search

- Open it with a 🔍 button in the header, or the `/` key on a computer.
- It searches everything:
  - sports and their rules,
  - dates,
  - venues,
  - people's names in line-ups,
  - House leads and coordinators.
- Results appear instantly as you type. Each result has a short answer line (for example "Chess · Thu 17 Dec · 12–3 AM · Smoke Area") and buttons for **Go there**, **Calendar** and **Rules**.
- It runs entirely on the device: no server and no extra download.

### A5. Who to ask

A contact card in the Match centre, which the Finish board also links to.

- The 4 House colour leads, with your House first.
- The sports coordinators, by role.
- HR's number, tap to call (already on the site).
- **Data:** the Leads tab.

### A6. Quick view, plus a light mode for slow phones

- **Quick view:** a toggle in the header switches between "3D course" and "Quick view".
  - Quick view is a fast, clean, scrolling page with: Today, Calendar, Matches & results, Standings, Line-ups, Rules, and Who to ask.
  - It reuses the Full guide content, made smarter with the parts above.
  - It switches on by itself if a phone can't keep the 3D smooth (measured in the first few seconds), or if the person has "reduce motion" turned on.
- **Light mode for 3D:** on weaker phones the 3D course stays, but uses:
  - about half the trees and string lights,
  - fewer floating lights,
  - a lower drawing resolution.

  On laptops it stays exactly as rich as now.

### A7. Fixes going out with Part A

- Fix the finale "MAY THE BEST HOUSE WIN" message, which is cut off on the left and hidden behind the Finish board on desktop.
- Check the Back/Next bar on phones, so it doesn't cover boards or the sport panel.
- Publish all the work built so far that isn't live yet: people, sky, Match centre, Back/Next bar and finale.

**Release 1 = A1 to A5 plus A7. Release 2 = A6.** Each release goes live only after Azi says yes.

---

## Part B: Games (second), designed to stay light

### Why they won't slow the page down

1. **Nothing loads until someone taps Play.** The games live in a separate small file (`games.js`, target under 40 KB) that the page fetches only on demand. People who never play download nothing extra, and the first load stays exactly as fast as now.
2. **They're flat 2D games, not 3D.** They're drawn with simple shapes in the House colours: no images, no models, no music files. Sound reuses the page's existing small tone generator.
3. **The 3D course pauses while you play.** The 3D course stops drawing completely while a game is open, so a phone only runs one thing at a time. It resumes exactly where you left it.
4. **Short rounds and one-touch controls.** Each round lasts 15 to 30 seconds and uses taps or swipes. The resolution adjusts on weak phones.
5. **The games work in Quick view too,** because they don't need the 3D at all.

**Budget:** first page load stays about the same as now (about 340 KB). `games.js` is under 40 KB and loads only on Play. Target: smooth on a mid-range phone.

### Where they live

- A gold "Play" tab at the top, and a "Play a House Duel" button on the Finish board and after the fireworks.
- The games open in a full-screen panel with a "← Back to the course" button, like the Match centre.

### The games (build 2 first, then 2 more)

| # | Game | How it plays | Build |
|---|---|---|---|
| 1 | **Penalty shoot-out** | 5 kicks each. Swipe to aim and shoot; when defending, tap left, centre or right to dive. | First |
| 2 | **Tug of War tap battle** | Tap as fast as you can for 15 seconds, with the rope moving to the winner. | First |
| 3 | Cricket timing | 6 balls; tap when the ball reaches the bat, and better timing scores more runs. | Later |
| 4 | Shuttle rally | Tap in rhythm to keep the badminton rally alive, and the longest rally wins. | Later |

Every game starts with "Playing for: [your House]", using the House from A3.

### Playing against people

**B1. Challenge a friend (no server, works straight away)**
- **Sending a challenge:** after a game, tap "Challenge someone". This makes a link with your House, your score and the same random setup, which you share on WhatsApp or Slack.
- **Playing it:** your friend opens the link and plays the same round, and both screens show who won, for example "Purple beat Gold 4–3".
- Nothing is stored anywhere. This works for everyone, signed in or not.

**B2. Live matching plus a "Fan Cup" leaderboard (optional, needs Azi's yes)**
- **What it adds:**
  - "Find a match" pairs you with someone online right now from another House, and you both play the same round live.
  - The Fan Cup leaderboard shows House points from games, live for everyone. It stays separate from the official Standings.
- **Why it needs an outside service:** Claude pages' built-in shared data only works for signed-in Claude users with edit access, so public visitors can't use it. A free real-time service is needed. Supabase is already connected and free at this size.
- **What it stores:** only a nickname, a House and scores. No emails or personal details.
- **Security:** the database is locked so people can only add their own scores.
- **Loading:** like the games, the live-matching code loads only when someone taps "Find a match".

**Release 3 = B (games 1 and 2) plus B1. Release 4 (optional) = games 3 and 4 plus B2.**

---

## Order of work and checkpoints

| Release | What's in it | Publish |
|---|---|---|
| 1 | Today bar, Calendar, My House, Search, Who to ask, finale fix, plus everything already built | After Azi's yes |
| 2 | Quick view and the light mode for slow phones | After Azi's yes |
| 3 | Penalty shoot-out and Tug of War tap battle, plus challenge links | After Azi's yes |
| 4 (optional) | Cricket and Shuttle, plus live matching and Fan Cup via Supabase | Needs a yes to Supabase first |

Each release is tested on desktop and on a phone-size screen before asking to publish. Each one also gets a load-and-smoothness check against the current version.

## Needed from Azi

- **The song file:** music at the start.
- **A `Standings` tab in the sheet,** with the columns House | Points | Played | Won.
- **Notices and Leads tabs filled in:** these feed the Today bar and the Who to ask card.
- **Later:** a yes or no on Supabase for live matching (B2).
