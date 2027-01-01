# Tests

A small, dependency-light regression suite covering the checks that were
otherwise being re-run by hand from a scratch script before every change
to this project. There's no build step and no test framework - just
plain Node scripts, matching the rest of the codebase.

## Prerequisites

- Node.js.
- [Playwright](https://playwright.dev/) with a Chromium browser, for
  `css-check.js`, `board-sweep.js`, `interaction-sweep.js` and
  `i18n-runtime-sweep.js` (not needed for `static-checks.js` or
  `i18n-messages.js`). If it isn't already installed:

  ```
  npm install -g playwright
  npx playwright install chromium
  ```
- `python3`, for the throwaway web server that `run-all.sh`
  starts. Not needed when running a single check by hand.

## Running everything

```
PORT=8010 bash tests/run-all.sh > log 2>&1
```

The checks are listed in `tests/test-list.txt` (weight, file, arguments;
a new check must be added there). `run-all.sh` spreads them over several
parts that run in parallel, each with its own port (`PORT`, `PORT + 1`, ...)
and its own throwaway `python3 -m http.server`, then merges the output of
all parts back into one log in list order. The last line is exactly
`ALL CHECKS PASS` only if every part passed; otherwise the exit code is 1.

- Number of parts: `SHARDS` if set; otherwise cores / 2 (`nproc` or
  `sysctl -n hw.ncpu`), at least 1, at most 6, and at most one part per 2 GB
  of free memory (`/proc/meminfo` on Linux, `vm_stat` on macOS). `SHARDS=1`
  runs everything one after another.
- `bash tests/run-all.sh --plan` prints the split without running anything.
- The three checks that start their own server use `PORT + 21` (offline-install),
  `PORT + 22` (offline-update) and `PORT + 23` (update-banner); override with
  `OFFLINE_TEST_PORT`, `OFFLINE_UPDATE_PORT`, `BANNER_TEST_PORT`.
- The parts use `tests/serve.py` instead of `python3 -m http.server`: HTTP/1.1 keep-alive and a
  longer listen queue. With one connection per file the Mac ran out of ports in a serial run
  (`ERR_CONNECTION_TIMED_OUT`, `page.goto` timeouts in the sweeps). Measured on the Mac
  (99y, `interaction-sweep.js` alone): `http.server` leaves 16948 sockets in TIME_WAIT (the
  port range holds 16384) and 2 games time out; `serve.py` leaves 408 and 0 games fail.
  Run the sweeps by hand against `python3 tests/serve.py PORT`, not `http.server`.
- Tests that list caches (`caches.keys()`) must not call `caches.open(name)` on a name that
  the new worker may delete at that moment: `open` creates an empty cache again and it stays
  (this was the `"papergames-cache-v256":0` failure of `offline-install.js`, 99y). Open only
  the cache of the current version.
- Before the start every port is checked with `curl`; a busy port aborts the run.
- The weights in `test-list.txt` are rough seconds. Every section of the merged
  log ends with its real duration (`(Dauer: N s)`); adjust the weights from there.
- Retry (Christopher, 19.10.2026): a check that fails is run exactly once more, never the
  whole series (`RETRY=0` turns it off). The log keeps the first output, then the line
  `WIEDERHOLT: <test> ...` and the second output; before the last line stands
  `N Test(s) wiederholt: <names>`. If the second try fails too, the series stays red. The last
  line is exactly `ALL CHECKS PASS` on success. Reason: on the Mac, browser checks sometimes
  fail under load (connection timeouts). `run-all-shards.js` tests this logic with a fake list
  (`TEST_LIST`, `TESTS_DIR`).
- Works with bash 3.2 (macOS) and Linux. `KEEP_WORK=1` keeps the part logs.
- `node tests/run-all-shards.js` checks the split (every check in exactly one
  part for 1 to 6 parts, none missing).

## Running a single check

- `node tests/run-all-shards.js` - no server or browser needed. See above.
- `node tests/split-check.js` - no server or browser needed. The page
  split has no build step, so this guards it: every page links
  `base.css` plus its own `css/<game>.css`, no rule in a game sheet could
  be needed by another game's page, and `sw.js` knows every `css/` and
  `text/` file. Rules and history texts live in `text/<lang>/<slug>.js`
  (one file per game and language, named in `<html data-i18n-text>`).
- `node tests/split-pages.js` - needs a browser and a running server
  (`BASE_URL`). Opens every game page and its rules and history page in
  several languages (`SPLIT_LANGS`, default en,de,ar; `run-all.sh` uses
  de,ar) and fails on script errors, failed requests (a missing
  `css/` or `text/` file), a raw i18n key anywhere on the page, or a
  language that is not fully loaded.
- `node tests/static-checks.js` - no server or browser needed. JS
  syntax on every file, HTML well-formedness on every real page, i18n
  key parity across all 12 languages (`i18n.js` for English,
  `lang/*.js` for the rest), and no
  `data-i18n`/`data-i18n-attr` reference anywhere (static markup or
  markup a script builds at runtime) pointing at a key that doesn't
  exist. Also that every `APP_SHELL` entry in `sw.js` appears once, its
  file exists, and its checksum in `FILE_HASHES` matches the file (after
  changing any file, run `node tools/sw-hashes.js`). And that the
  version in `CACHE_NAME` has its entry in `release-notes.js`, every
  entry with its sentence in all 12 languages.
- `node tests/ui-names.js` - no server or browser needed. Checks that
  game controls use the shared mode and start names in all 12 languages,
  two-player mode is not duplicated in level lists, and legacy mode keys
  retain the same translated wording.
- `node tests/ui-status.js` - no server or browser needed. Checks that all
  computer-opponent games use the shared four localized turn and winner
  status keys (now in the shared `ui-status.js`); documents the
  simultaneous-round exception in War.
- `node tests/howto.js` - no server or browser needed. Checks that the eight
  games with the shared picture explanation (`howto.js`) load it before
  their app, call `Howto.init` with four steps, and have all step
  sentences in 12 languages; for Link Pairs, Old Maid and Snakes and
  Ladders each sentence has at most 8 words (24 characters in Japanese and
  Chinese).
- `node tests/howto-ui.js` - needs the server and Playwright. Link Pairs,
  Old Maid and Snakes and Ladders, German page at 360 px: the explanation
  is open on the first visit with four picture steps, fits on one screen,
  hides after the first game action, the button opens it again, and it
  stays closed after a reload.
- `node tests/undo.js` - no server or browser needed. Checks Undo coverage for
  every computer-opponent game, verifies the shared localized button and
  enabled/disabled source behavior, exercises one-ply hotseat and paired
  computer-turn history restoration, checks saved history compatibility
  (last 50 snapshots; older saves load without history), and lists
  rule-based exceptions.
- `node tests/game-frame.js` - no server or browser needed. Checks that
  every real game page from `game-switcher.js` loads the shared frame,
  which adds a visible, localized Home link before the game controls and
  marks the existing title, mode, start, status and result elements
  without replacing their IDs. Also checks its 44 px black-and-white
  styling, RTL spacing, and service-worker shell entry. No exceptions.
- `node tests/seo-index-texts.js` - no server or browser needed. Home page
  title and description exist in all 12 languages, name Kindle, Kobo,
  Tolino and Boox, and the static English copies in `index.html` (title,
  description, og:, twitter:, JSON-LD) match.
- `node tests/i18n-messages.js` - no server or browser needed. Runs a
  sample of every runtime status/result message shape through
  `I18n.msg()` in all 10 non-English languages and fails on anything
  left untranslated, unfilled placeholders, or (for uk/ru/ja/zh)
  leftover English words; also checks `msg_t_*` template placeholders
  match across languages.
- `node tests/cake-core.js` - no server or browser needed. Generates
  500 "Who Took the Cake?" puzzles per level from fixed seeds (rules 3
  since task 146: 5x5 with 3 rooms, 6x6 with 4, 7x7 with 5, one animal
  per room, animals never next to each other, the cake given on the
  board, exactly one animal next to it) and fails unless each obeys the
  rules (checked by the test's own code), every clue is true, it has
  exactly one solution, is solvable by deduction alone at its level, has
  the needed clues plus 2 (easy) / 1 (medium) extra ones, and can be
  played to the end with the hint button (mistakes first, animals in the
  order of reasoning). For the first 200 per level every hint's reason is
  checked against the board. Prints per level how many need deduction
  level 2 or 3, clue counts and generating time. Also a fixed board for
  every rule, old saves (rules 1 and 2) not current, every reason and
  rule text in 12 languages, no old keys left, and every theme's drawings
  and texts.
- `BASE_URL=... node tests/cake-ui.js` - Playwright, German page at
  360 x 640: old saves (rules 1 and 2) are dropped quietly (new puzzle on
  the saved level, statistics kept), the cake shown on its cell from the
  start and not changeable, no furniture or window, cells and buttons at
  least 44 px, the four rules and German clues, hints and the last animal
  solve the puzzle and count a win, family theme says "Personen", no
  horizontal scrolling at 360 and 600 px (7x7 too), no page errors.
- `node tests/bingo-core.js` - no server or browser needed. 1,000 decks (3 x 3 / 5 x 5, numbers / pictures), every item called exactly once, all win patterns against a brute-force check, wrong marks, 1,000 games against computer cards.
- `node tests/store-core.js` - no server needed. store.js and store-bridge.js in a fake window (task 241): website without purchases, placeholder never buys, simulated tips only thank, the supporter pack unlocks the extras, restore, prices, hint rule (20 games, 30 days), counter; no other file buys, asks for the supporter pack or locks anything, and only the known files read the store switch.
- `node tests/store-ui.js` - needs the local server (BASE_URL) and Playwright. German pages (task 241): the website has no store code, purchase button, hint or support link; with `window.PAPERGAMES_STORE = 1` (purchases simulated) footer and settings link to support.html, the hint shows on the home page after 20 finished games exactly once and never on a game page, tips thank, the supporter pack unlocks card backs, the letters motif in Pairs and the stats badge, restore works, nothing is locked for non-supporters; no horizontal scrolling at 360 and 600 px. `STORE_SHOTS=<folder>` saves screenshots.
- `node tests/card-letters.js` - no server. Card faces use the letters customary in the page language (German D and B, French R D V, ...).
- `node tests/reader-layout.js` - needs the local server (BASE_URL) and Playwright. Phones, tablet and 7 inch black and white: no text under 14 px, no tap area under 44 px, start page rows aligned and opening their game, no sideways scrolling, no animation. REPORT=1 lists every finding.
- `node tests/tolino.js` - needs the local server, Playwright and acorn. What can be checked without an old reader: scripts parse as ES2017, newer CSS has a fallback, pages work with newer JavaScript functions removed, timeline jump links arrive, the long history page starts and jumps without hanging at CPU 10x.
- `node tests/timeline.js` - no server. The timeline (history.html, data in timeline-data.js, written by tools/timeline.js): every game exactly once, sorted by origin, date wording in all 12 languages, exact years named on the game's history page.
- `node tests/store-app.js` - needs the local server (BASE_URL) and Playwright. Store version (task 248), German pages: with `window.PAPERGAMES_STORE = 1` no online chess (no button, no Lichess text, no Lichess request possible), no request to any other server, the games of `PGStore.HIDDEN_GAMES` are neither in the catalog, the game menu or the timeline nor reachable directly, the privacy page shows the app section instead of hosting and Lichess, the calm page the tip line instead of the donation line; without it the website is unchanged.
- `node tests/bingo-ui.js` - needs the local server (BASE_URL) and Playwright. German page at 360 x 640 against two computers (task 168): their cards shown small under your own, cell for cell as in the saved game; the status line names which computer marked the call (or that none has it), the called cell is framed; the switch hides and shows the cards, is 44 px high and comes back with the game after a reload; small numbers at least 12 px, no overlap, no sideways scroll; a computer bingo is named and its winning cells are black.
- `node tests/sudoku-seeds.js` - no server or browser needed. 20 Sudoku
  and 20 Killer Sudoku puzzles per level from fixed seeds; each must have
  exactly one solution, and a fingerprint of all of them must equal the
  one from before the faster solvers (Aufgabe 104): same seed, same puzzle.
- `node tests/animalsudoku-core.js` - no server or browser needed.
  Generates 60 "Animal Sudoku" puzzles per size and level from fixed
  seeds and fails unless each has exactly one solution, can be solved
  with the two simple steps alone, and can be played to the end with
  the hint only.
- `node tests/shapesort-core.js` - no server or browser needed. Deals
  40 "Shape Sort" puzzles per level from fixed seeds and fails unless
  each starts with two empty tubes and no finished one, is solved by its
  own solution, and can be played to the end with the hint only - also
  after a few random moves (unless the solver finds no way out).
- `node tests/linkpairs-core.js` - no server or browser needed. Checks
  all stored "Link the Pairs" puzzles (`linkpairs-puzzles.js`): lines
  through every cell, exactly one solution, and the first 100 per level
  solvable with the hint alone, also after some wrong lines.
- `node tests/oldmaid-core.js` - no server or browser needed. Plays 500
  "Old Maid" games each with 2, 3 and 4 players (random draws) and fails
  unless every game ends with exactly one player holding only the Black
  Peter and the card count stays the pack size.
- `node tests/war-core.js` - no server or browser needed. Plays 1000
  "War" games to the end and 1000 short ones and fails unless each ends
  (short: within 30 rounds; full: within 2000, else a draw) and all 32
  cards stay in play after every round.
- `node tests/snakesladders-core.js` - no server or browser needed.
  Checks both "Snakes and Ladders" boards and plays 1000 computer games
  per board and finishing rule; every game must end with no token
  outside the board.
- `node tests/yut-core.js` and `node tests/yut-ai.js` - no server or browser needed. Rules of Yut (path, shortcuts, the choice home or straight on when a piece stops on the centre after diagonal A (task 192), captures, stacks, backdo, extra throws), 3000 random games, the first player (task 193) and a computer-versus-computer series in which level 2 must beat level 1.
- `node tests/yut-ui.js` - Yut in the browser at 360 px: taps, computer answers, language switch, a backdo on the first field (target on the start field, the piece waits again, no error; task 191), the safety net after a broken move, the centre choice with a capture straight on, the translated corner labels, the reason shown when only home is possible (task 192), the choice of side (A to D) and of who starts, also after a reload (task 193), a won game and the statistics.
- `node tests/blockers-core.js` - no server or browser needed. Plays
  500 "Blocked Path" games each for 2, 3 and 4 players with mixed
  computer levels and fails unless every move uses the full roll, steps
  only between joined fields, never visits a field twice or passes a
  stone, and every game ends with 6 stones and 5 tokens per player.
- `node tests/blockers-quick.js` - no server or browser needed. The quick
  board of Blocked Path (task 110): connected, every house 9 steps from the
  goal, 6 blocks and 4 tokens per player at the start, four rest fields
  (no sending back, one token only, no block there), no safe half;
  computer games (`GAMES`, default 200) with 2, 3 and 4 players with all
  rules checked and the game length against the normal board (must be
  clearly shorter); "all" on the quick board.
- `node tests/blockers-quick-ui.js` - needs the server and Playwright.
  German page: "Brett: Schnell" starts the quick board (four houses, 4
  tokens, rest fields labelled and drawn), a move, saved with board
  "quick" and back after a reload, the block prompt names the rest
  fields, "Normal" starts the normal board again.
- `node tests/blockers-six.js` - no server or browser needed. Blocked Path
  with 5 and 6 players (task 111): houses and shapes all different (ring
  and cross added), turn order, sending back, a block taken and put back,
  the ranking with 6 places, save and load; computer games (`GAMES`,
  default 200) with 5 and 6 players for "one" and "all"; fairness over
  `FAIR` (default 600) games with 6 Medium computers - every house within
  5 percentage points of 1/6; game lengths printed.
- `node tests/blockers-six-ui.js` - needs the server and Playwright. 5 and
  6 players only on the normal board, 6 shapes only for 5-6 players, six
  player rows readable and at least 28 px high at 360 and 600 px, the game
  back after a reload, "all" with 6 players uses 3 tokens.
- `node tests/blockers-blocks.js` - no server or browser needed. Number of
  blocks (task 123): "normal" unchanged (6, also without the option),
  "few" 4, "many" 11 (normal board, 2 to 4 players only), none near the
  goal with "all"; from every house the fewest blocks on a way to the goal
  are equal and at most 3; save and load; computer games (`GAMES`,
  default 200) per choice and number of players without a hang, game
  lengths printed.
- `node tests/blockers-blocks-ui.js` - needs the server and Playwright.
  German page at 360 x 640: the choice "Sperrklötze" (Wenige/Normal/Viele),
  "Viele" starts 11 blocks and is back after a reload, hidden on the quick
  board, not available with 5 players, an old save loads with "Normal".
- `node tests/blockers-ui.js` - needs a local server (default port 8000)
  and Playwright. Task 113: German and English page at 360 x 640 name
  the game "Wegesperre" / "Blocked Path" and show no old name; a new
  game starts, rolls and moves and is saved under
  `einkchess_save_blockers`; a save in the old format loads again, its
  "put the block" phase asks with the new word, and the block goes back
  on the board. No page error, no sideways scroll.
- `node tests/blackjack-core.js` - no server or browser needed. Checks 20
  fixed "17 and 4" / "Blackjack" hands, then plays 10000 rounds per
  variant with a random player and fails unless the points are counted
  right (Ace 1 or 11), the bank draws below 17 and stands from 17, no
  card is dealt twice, the chips change by the bet as the result says
  and never go below 0.
- `node tests/poker-core.js` - no server or browser needed (about 40
  seconds). Checks 200 fixed Texas Hold'em hands (20 per hand category)
  and 30 fixed pairs of hands, compares 3000 random hands with a separate
  reference, then plays 2000 games between computers (2 to 4 players,
  levels mixed) and fails unless every action is legal, the chips always
  add up to the same total, no stack goes below 0 and every pot is shared
  out in full.
- `node tests/skat-core.js` - no server or browser needed (about 50
  seconds). Checks 33 fixed Skat game values and results (matadors,
  Hand, Schneider, Schwarz, announcements, Ouvert, Null, lost and overbid
  games), then plays 1000 games between computers and fails unless every
  bid is a game value and rising, every card follows suit when it can,
  the 32 cards and 120 points are all there and the game value and
  result match a separate calculation.
- `node tests/schafkopf-core.js` - no server or browser needed (about
  40 seconds). Checks 19 fixed Schafkopf scores (tariff with Schneider,
  Schwarz and Laufende) and 8 examples of counting the Laufende, then
  plays 1000 games between computers and fails unless every trick goes to
  the right card (checked separately), every card follows suit when it
  can, the called Sow is played when its suit is led and not thrown away
  before, the 120 points are all counted and the score matches a separate
  calculation and adds up to 0.
- `node tests/canasta-core.js` - no server or browser needed (about 70
  seconds). Checks fixed Canasta examples (card values, minimum for the
  first meld, valid melds, taking the pile frozen and not frozen, black
  Threes, going out only with two canastas, scores of a hand), then plays
  500 games between computers (every fifth the short game to 2000) and
  fails unless every game ends, all 108 cards stay in play after every
  move, every meld is valid and the score of every hand matches a
  separate calculation.
- `node tests/romme-core.js [GAMES]` - no server or browser needed (a few
  seconds). Checks the joker at the chosen end of a run (task 106: low end,
  then the next card; high end; Ace on top only low; sets unchanged; house
  rule "add the swapped joker"; the computer picks the end a hand card can
  follow), Hand-Rommé (task 107: everything at once plus one discard,
  refused otherwise, no minimum, joker in a meld, penalties doubled, the
  computer goes out that way) and knocking (task 108: who may knock, keep
  or give, the knocker only discards, the players in between miss their
  turn, no knocking with 2 players or the discard variant, together with
  "take cards from melds"), then plays GAMES (default 200) computer rounds
  with every option and fails unless each ends and all 110 cards stay in
  play.
- `node tests/romme-ui.js` - needs the server and Playwright. On the German
  page at 600 and 360 px: the two "Unten/Oben anlegen (als …)" buttons for a
  joker, the "Klopfen auf …" button only when allowed and the turn order
  after a knock, "Alle Karten auslegen" with "x2 Hand-Rommé" in the round
  list; the knocking option is off on one device and with one computer.
- `node tests/bridge-core.js` - no server or browser needed (about 70
  seconds). Checks 60 fixed bridge examples (contract points, overtricks,
  doubled and redoubled contracts, slams, undertricks, honours, Chicago
  vulnerability and bonuses, part-scores adding up to a game, passed-out
  deals, rubber bonuses, auction rules), then plays 500 deals between
  computers (Chicago and rubber) and fails unless every call is allowed,
  the declarer is right, every card follows suit when it can, 13 tricks
  are played with each card once, the trick goes to the right card and
  the score matches a separate calculation.
- `node tests/tenpairs-core.js` - no server or browser needed (a few
  seconds). Checks 45 fixed Pairs to Ten examples (seeing each other
  across, down, diagonally, over crossed-out cells and over the end of a
  row; equal or 10; vanishing rows; Add; win and loss), then plays 1000
  games only with Hint and Add and fails unless every crossed-out pair is
  valid (checked separately) and every game ends.
- `node tests/new-games-order.js` - no server or browser needed. Checks
  that the home page's "New Games" (8 games) and games.html's "Newest
  first" put the newest game first, also among games of the same day
  (`added` carries the time of the commit that brought the game).
- `node tests/kids-games.js` - needs a running server and a browser.
  Checks that games-kids.html shows all games marked `kids: true` at once
  with one-tap links, and that games.html's "Children's Games" filter
  shows the same set,
  the home page's tile and the old addresses leading there, that all
  their links answer, that Mau Mau opens with the animal cards from
  there, the link on calm.html, and no sideways scrolling.
- `node tests/move-hints.js` - needs a running server and a browser.
  Setting "Show move suggestions": off by default, so Domino (Triangles),
  Mau Mau and Card duel mark nothing and refuse a wrong move with a line;
  switched on in the Settings menu they mark again; on by default for
  Mau Mau with the animal cards; the checkbox only on games that mark
  moves; no sideways scrolling at 600 and 360 px.
- `node tests/domino-core.js` - no server or browser needed. 500
  computer games per number of players (2-4) for classic Domino and for
  the triangles variant: every game ends, every move is legal, no tile is
  lost or doubled, and on the triangle board every corner keeps one
  number for all tiles meeting there and every legal move has exactly one
  laying (the game turns the tile, task 119).
- `node tests/domino-ui.js` - needs the server and Playwright. German page
  at 360 x 640 and 412 x 915 with touch, classic and triangles: the stock
  button is shown on every human turn, at least 44 px high, labelled
  "Vorrat (N Steine)"; with a fitting tile a tap draws nothing and says so
  below the button, without one it draws; every offered triangle place
  gives a valid move.
- `node tests/hex-core.js` - no server or browser needed. The swap rule
  (task 115): only right after Red's first stone, once, board and win
  condition unchanged, off in old saves; the computer's fixed swap rule;
  100 computer games without and 100 with the swap rule, each with one
  correct winner, and the share won by the first mover.
- `node tests/ludo-core.js` - no server or browser needed. Ludo rules on the
  classic board (numbers unchanged, no `board` field in a classic state)
  and on the six-arm board (78 squares, starts 0/13/26/39/52/65, finish
  82): capture across the seam 77 -> 0, blocks, the own home column, exact
  finish, a win; save and load through JSON; computer against computer
  (`GAMES`, default 200) with 6 and with 4 colors, every move legal, no
  hang, never two colors on one unsafe square.
- `node tests/ludo-ui.js` - needs the server and Playwright. German page at
  360 px: classic board still the default; "6 Spieler" builds 78 track
  cells, 30 home-column cells and six bases, offers 5-6 players and purple
  and orange only there; a six-player hotseat game moves a token; the game
  is back after a reload; large view cells at least 28 px.
- `node tests/arrowludo-core.js` - no server or browser needed. Arrow Ludo
  (`state.arrows`, task 191): arrow squares 4/17/30/43 (the 4th square after
  each start), every landing on any arrow square flies 26 squares across the
  middle - ahead on the first half of the lap, back on the second - also in
  a later lap, no second flight on arrival, passing or stopping short does
  not fly, plain Ludo unchanged, captures on the arrow square and at the
  target, a block at the target refuses the move, flights never reach the
  path into the finish, a v285 save plays on, Medium and Hard take a flight
  forward and avoid one back, 300 computer games.
- `node tests/arrowludo-ui.js [--base URL]` - needs the server and
  Playwright. German page at 360 px: no board choice, players 2-4, four
  arrow squares and two flight lines, a tapped token flies forward and back,
  the message says so, takeoff and landing square and the flight line are
  marked, the Hint button, own save key and reload, Ludo has no arrows.
- `node tests/backgammon-ui.js [--base URL]` - needs the server and
  Playwright (task 191). Starting position at 360/384/600/800 px: no
  checker cut off, 15 per side, the 5-stacks carry their number; a saved
  game shows the notice with Continue playing / New game and the computer
  waits until Continue; a new visitor sees no notice.
- `node tests/hex-ui.js` - needs the server and Playwright. German page at
  360 px: the "Tauschen" button with two players and its texts, the
  computer swapping a central first stone, Undo over a swap, no button
  without the rule.
- `node tests/minesweeper-ui.js` - needs the server and Playwright. German
  page at 360 px: no once-a-second interval and no clock by default, the
  result still names the seconds; "Zeit anzeigen" shows the clock and is
  remembered; more flags than mines gives "Flaggen: 2 mehr als Minen.".
- `node tests/rechengitter-core.js` - no server or browser needed. 500
  "Math Cross" puzzles per level: worked from left to right with whole
  numbers above 0, only the level's operators, exactly one solution,
  solvable by deduction alone, and playable to the end with the hint.
- `node tests/differences-core.js` - no server or browser needed. 500
  "Spot the Difference" picture pairs per level: 3 / 5 / 7 differences,
  each in an area of its own, every difference changes the drawing and
  nothing else differs; and 200 search pictures per room (12 rooms) and
  level: 5 / 7 / 10 things to find, all things of the room, each in the
  picture exactly once (no other drawing has its type, pattern and
  direction), the room's background drawn; names of all drawings and
  rooms in 12 languages.
- `node tests/pentomino-core.js` - no server or browser needed. 500
  "Pentomino Puzzle" puzzles per mode and level: every stored solution
  fills the board legally, the free fields have the right sizes, the
  start-pieces puzzles have exactly one solution, and the first 50 of
  each can be finished with the hint alone. Also 1000 "Fit the Pattern"
  patterns per level (3 / 4 / 5 pieces): a connected shape of the right
  area that fits the screen, the stored solution fills it exactly, a
  separate search finds a filling too, the first 50 per level can be
  finished with the hint alone. Also "Blocked squares" (task 245): puzzle
  numbers 1 to 500, same number same puzzle, 7 x 7 with 9 distinct
  blocked squares, the ten pieces of 1-5 squares, the stored solution
  replayed piece by piece fills every free square, the first 50 solved by
  hint alone. About 45 seconds.
- `node tests/pentomino-ui.js [base url]` - "Fit the Pattern" in the
  browser (German, 360 x 640): mode in the list, blocked squares drawn
  black and labelled, a blocked square refuses a piece, Hint marks cells,
  save and load after a reload, laying the stored solution shows the
  message "pattern is full", no sideways scroll, no page error.
- `node tests/pentomino-blocks-ui.js [base url]` - "Sperrfelder" in the
  browser (German, 360 x 740 and 600 x 800): level hidden and number field
  shown, number 1234 gives the same 7 x 7 board twice, empty field a
  random number, real clicks on piece, Turn, Flip and board, tapping the
  laid piece takes it back, Hint marks one piece, controls 44 px, no
  sideways scroll, reload keeps the game, the solved message.
- `node tests/glidelanes-core.js` - no server or browser needed. 500
  "Glide Lanes" puzzles per level: every arrow a line of neighbouring cells
  with its head pointing the way of its last step, no overlaps, the
  level's field and arrow lengths, nesting of at least 3 / 5 / 7 rounds;
  played with the hint alone each field is cleared in exactly the fewest
  moves (one per arrow). Hard and Master (11 x 11, gliding arrows with at
  most two corners): the solver finds a way out and replaying it clears
  the field, so does the gliding hint alone; a random player gets stuck
  in at least 60 % of all tries (share printed). Easy and Medium make the
  same puzzles as before (fingerprint). About 3 minutes.
- `node tests/rings-ui.js` - needs the server and Playwright. Turn the
  Rings: every shape has a painted area (the moon once had none), a tap on
  the left or right half of a ring and its two buttons turn that ring by one
  field on all three levels.
- `node tests/rings-core.js` - no server or browser needed. 500 "Turn the
  Rings" puzzles per level: 3 / 4 / 5 rings with 4 / 6 / 8 shapes,
  coupling only on Hard, the fewest moves in the level's range and
  confirmed by an independent search, the hint solves each in exactly
  that many moves. About 30 seconds.
- `node tests/tangram-core.js` - no server or browser needed. "Tangram":
  the seven pieces and all 90 outlines (29 of them "Outline only": drawn
  as one line along the edge, nothing inside, pieces may be laid
  sticking out) - each one connected area of 8,
  solvable (the found solution is checked on its own), filled with the
  hint alone even after a wrongly laid piece. Under a second.
- `node tests/catplaces-core.js` - no server or browser needed. 500
  "Cat Places" fields per level (5 x 5, 7 x 7, 8 x 8): n connected rooms,
  exactly one solution (counted by a search of its own), solved by
  deduction alone with the level's rules, finished with the hint alone
  after a wrongly placed cat. About two minutes.
- `node tests/hints-solo.js` - no server needed. Hint buttons of Mahjong,
  Peg Solitaire and Minesweeper (task 181): hints are always legal; the Peg
  Solitaire hints end with one peg on every board; 200 Minesweeper games with
  thousands of hints, none wrong.
- `node tests/hints-solo-ui.js` - Mahjong, Peg Solitaire and Minesweeper hint
  buttons in the browser (360 x 640, touch), framed hint, status line, German.
- `node tests/app-mode.js` - App mode and cream theme (task 186): donation
  block hidden and cream background with ?app=ios, white on the website, the
  choice in Settings kept after a reload, contrast of black text on cream,
  German texts; task 191: at 384 and 800 px cards, buttons and select fields
  are cream too (white on the website by default, white again with high
  contrast).
- `node tests/move-link.js` - Move link (task 187): for each of the 28
  two-player games without chance, a game saved for two players on one device
  becomes a link, opens in an empty browser as the same game with the message
  "It is your turn"; broken, foreign, too long, tampered and computer-mode
  codes are refused; a running different game is asked about first. The
  button and its hint show only in the mode "two players, one device" and
  follow every change of mode (task 219).
- `node tests/kindle-confirm.js` - Confirmations on a Kindle (task 217):
  `safeConfirm` uses the browser's dialog normally and a Yes/No panel with a
  Kindle user agent (stats reset, Resign, new game, draughts rules, move
  link, German labels, 44 px); every page
  that asks loads `browser-compat.js` before the scripts that use it.
  Task 218: no `window.prompt` either; the move link without share and
  clipboard appears in a field with Copy/Close, the Lichess token is typed
  into a field with OK/Cancel.
- `node tests/grid-lines.js` - needs the server and Playwright. Task 222:
  Sudoku, Animal Sudoku, Killer Sudoku, Calcudoku, Nonogram and Cake keep
  lines of two widths (thin inside a box, thick around it), normally, with
  high contrast and with high contrast plus 150 % text; in Sudoku the box
  line is 3 px and the cell line 1 px.
- `node tests/computer-levels.js` - no server or browser needed. Kleeberg,
  Klappenkasten, Steckwuerfeln and Pfotenwurf (task 181): the computer plays
  itself at Easy, Medium and Hard (400 games each, seat swapped); every game
  ends, a higher level wins clearly more often, and an old save without a
  level plays as Hard.
- `node tests/catplaces-start.js` - no server or browser needed. 750 random
  "Cat Places" board states (all levels, with and without wrong cats): the
  "Where to start?" cell is always a cell of the solution, and the named
  reason (row, column, room) is true. A few seconds.
- `node tests/loosen-core.js` - no server or browser needed. 500 "Loosen
  the Rings" puzzles per level (3 / 4-5 / 6-7 rings): one group without
  closed loops, nothing free at the start, the solver clears each in
  exactly the stored fewest moves (confirmed by a second search for the
  first 40 per level); a random player fails (not clear after twice the
  fewest moves) in most tries on Hard (share printed). About 40 seconds.
- `node tests/klappenkasten-core.js` - no server or browser needed. Rules of
  Klappenkasten (shut the box): legal and refused closings, the one-die rule
  (flap 7 and above closed), points, rounds, draw, box shut as an instant
  win, the computer's choices (high flaps first) and 1000 computer games
  (2-4 players, 9 or 12 flaps, 1/3/5 rounds) that all end without an
  error. A few seconds.
- `node tests/steckwuerfeln-ui.js` - needs the server and Playwright (task
  167). German page at 360 x 640 against two computers: your last roll stays
  with "Weiter", each computer turn on "Weiter" with all its rolls in the
  status line, the result only on "Ergebnis", save and load while a
  computer waits and at the end, ring on the holes a computer pegged on the
  shared board, an old save.
- `node tests/steckwuerfeln-core.js` - no server or browser needed. Rules of
  Steckwuerfeln (pegs and two dice): the total or the two single dice,
  refused pegs, the double-six joker (roll again / turn ends / hole 12),
  points and rounds, all eleven holes pegged as an instant win, the shared
  board (who cannot peg is out), the computer's choice and 1000 computer
  games in both ways to play that all end without an error. A few seconds.
- `node tests/sternjagd-core.js` - no server or browser needed. The board of
  Sternjagd (twelve fields, two arrows from each, the same from every
  corner), the exact steps of the die, catching only where a move ends,
  stars and the return to a free corner, the last player left wins, the
  draw after 600 moves, the computer's capture and 1000 computer games
  (2-4 players) that all end without an error. A few seconds.
- `node tests/sternjagd-level.js` - no server or browser needed. Computer level of Sternjagd (default hard, hard beats easy).
- `node tests/sternjagd-start.js` - no server or browser needed. Who starts
  (task 128): `GAMES` (default 1000) computer games each with 2, 3 and 4
  players, seat 1 always starting and a random starter; with the random
  starter every seat within 5 percentage points of the mean (3 players sit
  against the arrows, corners 1, 0, 2). Win rates printed.
- `node tests/sternjagd-balance.js` - no server or browser needed. Balance
  for the second player (task 130): with 2 players the one who does not
  start has two turns in a row the first time. `GAMES` (default 1000)
  computer games with 2 players, the starter changing seats, without and
  with the balance; with it the starter must win 45-55 % (both rates
  printed). Also the turn order, 3 and 4 players without the balance, and
  an old state without `balance`/`bonus`. A few seconds.
- `node tests/sternjagd-ui.js` - needs the server and Playwright. German
  page at 360 x 640: "Du beginnst." / "Computer beginnt.", both happen, the
  line goes after the first roll, save and load, an old 3-player save
  without `homes` keeps its corners. Task 130: the choice "Ausgleich für den
  Zweiten" (2 players only, on by default), the starter line names the
  double turn, your second move after the computer started, off and 3
  players without it, `balance`/`bonus` saved and loaded, an old 2-player
  save without them, remembered settings (quick-rules.js). Task 165:
  against three computers, computer 1 plays right after you, computers 2 and
  3 each wait for "Weiter" (`#sj-next`, at least 44 px), the field of the last
  computer move has a dashed ring (`.sj-mark`), the status line names the
  move, a reload while a computer waits keeps both.
- `node tests/trix-ai-games.js` - no server or browser needed. 60 Trix games
  computer against computer (all three levels and mixed seats, fixed seeds)
  that must reach the end of the fourth kingdom without a refused move:
  twenty deals, five contracts and one owner per kingdom, every kingdom
  adding up to zero. A few seconds.
- `node tests/kleeberg-core.js` - no server or browser needed. The pyramid of
  Kleeberg (15 fields, 18 lines of three), fields open only above two filled
  fields, three in a line along the row and both slopes, the draw on a full
  board, refused moves, the computer's choices (complete a line, stop the
  opponent's line, do not open a winning field) and 1000 computer games that
  all end without an error. A few seconds.
- `node tests/patternrow-core.js` - no server or browser needed. 200 games
  of "Continue the Pattern" per level (6 rows each): every row has exactly
  one symbol that continues it (no repeating part of at most half the row
  gives another), the unit is shown at least twice, the answer sits among
  distinct options and at every position, rows fit in 10 cells. Under a
  second.
- `node tests/shadowmatch-core.js` - no server or browser needed. The 20
  drawings of kidspics.js (4 groups of 5, picture and shadow differ, every
  shadow in every turn different from all others), then 200 games of "Whose
  Shadow Is It?" per level (6 pictures each, all different): exactly one
  unturned shadow of the picture among distinct options; easy takes shadows
  from other groups, medium from the same group, hard two turned shadows of
  the same drawing plus one from the group. Under a second.
- `node tests/oddone-core.js` - no server or browser needed. 200 games of
  "Find the Misfit" per level (6 rounds each): in every round exactly
  one card is the odd one (checked by brute force over all rules); easy has
  group rounds with 4 drawings, medium and hard mix group rounds with
  attribute rounds (shape, filling, number) with 5 and 6 cards. Under a
  second.
- `node tests/weidefreunde-core.js` - no server or browser needed. "Pasture
  Friends": every rule with fixed rolls (take, farmer, send back, refused
  moves), then 1000 games computer against computer for each of 2, 3 and 4
  players: one full pasture ends the game, the 35 cards are always all there,
  the yard keeps 5 cards, the pile never runs out, every computer step is
  legal; the strategy beats random choices in 2000 games. A few seconds.
- `node tests/pfotenwurf-core.js` - no server or browser needed. Critter Roll
  (task 112): the points of every field with the paw as a joker, rolling
  and keeping dice, at most three rolls, striking a field with 0, the end
  after every field, a tie, 1 to 4 players; computer games (`GAMES`,
  default 200) with save and load in the middle.
- `node tests/pfotenwurf-ui.js` - needs the server and Playwright. German
  page at 360 px: a game against the computer, roll, keep a die, the
  possible points on the sheet, a field written, the computer's panel and
  "Weiter", the game back after a reload, a whole game to the result; rows
  at least 44 px, no sideways scroll, no key names in the page.
- `node tests/viererzug-core.js` - no server or browser needed (task 224).
  Four Moves: the 44 winning sets (28 lines, 16 squares) win for both
  colours and three stones do not; placing (25 fields at the start, four
  stones each), moving (only to a free neighbour, diagonals too), square
  and line wins with their cells, the third repetition is a draw, a side
  without a move is skipped, random games never pass; the computer on all
  three levels always answers with a legal move and takes a win, Hard beats
  Easy (about one minute).
- `node tests/viererzug-ui.js` - needs the server and Playwright. German page
  at 360 x 640: eight stones placed (status names the side and "n von 4"),
  a stone picked up (marked, its fields marked), moved, undo, a square of
  four ends the game with the four stones marked, save and load after a
  reload, Hint (one mark while placing, two while moving, tapping the marks
  plays the move), a whole game against the computer on each level; fields
  at least 44 px, no sideways scroll, no key names in the page.
- `node tests/zahlenschritt-core.js` - no server or browser needed (task 226).
  Step Numbers: the three levels (0-5 with 4 rows, 0-9 with 7, 0-15 with 10),
  setting up the middle column (numbers out of range refused, repeats allowed,
  take back the last number, Black then White), blocked edge fields, which
  fields a card fits (one less on the left, one more on the right), a card
  that fits nowhere is out and the turn passes, an empty stack is shuffled
  again, the win with the last open field, 300 whole computer games on the
  three levels (every move legal, every game ends), Hard's middle column
  costs less than Easy's.
- `node tests/zahlenschritt-ui.js` - needs the server and Playwright. German
  page at 360 x 640: numbers tapped (status "n von 7"), take back, random
  numbers, highlighted and enabled fields for a card, a card that fits
  nowhere, the field written is marked, game back after a reload, Hint
  (draw button, fitting field), the last open field wins, a whole game
  against the computer on each level; fields at least 44 px, no sideways
  scroll on the hard level, no key names in the page.
- `node tests/poch-core.js` - no server or browser needed (task 227). Poch:
  the deck and the deal (2 to 4 players, 31 cards dealt, one face up), the
  ante and chips plus pools kept constant, the first-stage payouts (King and
  Queen of the pay suit take the Marriage pool, 7-8-9 the Sequence pool, a
  pool whose card lies face up stays), the best set and its tie-break (pay
  suit, suit order), the betting round (check, call, raise by one up to 4,
  fold, the one who cannot pay a call may only fold, all check: the pool
  stays), the chains of the next higher card (face-up card and Ace stop them),
  going out (centre pot plus one chip per card left), the end after six hands
  or when somebody cannot pay the 9 chips, and 300 whole computer games on
  the three levels (every move legal, chips kept, every game ends).
- `node tests/poch-ui.js` - needs the server and Playwright. German page at
  360 x 640: the board of nine pools, the pay card, your cards, the log in
  German, a fixed lead position (the chain 8, 9, 10 of clubs), the game back
  after a reload, Hint (one mark, a legal move), a whole game against 1, 2
  and 3 computers on Easy, Medium and Hard up to the result; cards and
  buttons at least 44 px, no sideways scroll with the longest hand, no key
  names in the page.
- `node tests/dreitafeln-core.js` - no server or browser needed (task 229).
  Three Grids: the stack of 27 cards (1 to 9 three times), every face-up card
  fits somewhere, a board is won for good by the first line, two boards win,
  the end after 27 cards with counting or a draw, marks on a won board are
  allowed, illegal moves are refused; 100 computer games each for Hard
  against Easy, Hard against Medium and Medium against Easy (sides swapped)
  and the share of the first player at equal levels.
- `node tests/dreitafeln-ui.js` - needs the server and Playwright. Card
  choice, highlighted fields, a direct tap on a field, a won board, two
  boards win, Undo (the hidden stack is shuffled again), the game back after
  a reload, Hint, the random side, 360 and 600 px without sideways scroll,
  fields at least 44 px, a whole game against the computer on each level.
- `node tests/maeusekreis-core.js` - no server or browser needed (task 230).
  Mouse Ring: neighbours (the mouse only on the circle, the cat also across
  the lines), catching, the mouse may not step onto the cat, the end after
  the cat's steps, the backward search: per board the starts and their step
  counts, with best play the cat always wins with the limit and the mouse
  always gets away with one step less, and with mistakes both sides win
  (100 games each).
- `node tests/maeusekreis-ui.js` - needs the server and Playwright. Boards
  with 8, 10 and 12 points, the lines across, marked targets, catching and
  getting away, Undo, save and load, Hint, cat and mouse against the
  computer on three levels, points at least 44 px, 360 and 600 px.
- `node tests/zahlenschloss-core.js` - no server or browser needed (task
  231). Lock Logic: the example of the source (983, 914, 309, 728, 780) has
  the one solution 043, also when digits may repeat; 100 puzzles per level
  with exactly one solution and no clue too many, different digits, a clue
  with no right digit on Easy and none on Medium, four digits on Hard, the
  same number gives the same puzzle, the hint chain leads to the code and
  every hint is true; the slowest puzzle in ms.
- `node tests/zahlenschloss-ui.js` - needs the server and Playwright. The
  puzzle starts at once, clue sentences, notes (strike a digit) and Undo,
  used digits locked on the keys, Delete, mistakes, Hint, the same state
  after a reload, one puzzle solved on each level and the next numbers,
  360 and 600 px without sideways scroll, keys at least 44 px.
- `node tests/wuerfelspur-core.js` - no server or browser needed (task 259).
  Dice Drift: the direction table (mirror-symmetric, never up), edges, used
  dots, crossing diagonals, a lost blocked step, the bottom row with the last
  roll of the second player, the draw, a stuck player, resign, and a
  simulation (2000 games, `SIM=20000` for the long run): every game ends and
  the first player wins 46-54 % of the decided games.
- `node tests/wuerfelspur-ui.js` - needs the server and Playwright. The grid
  and the table under it, scripted rolls, a blocked step, the last roll, the
  draw, the game back after a reload, a whole game against the computer,
  resign, the roll button at least 44 px, 360 and 600 px.
- `node tests/marblepush-ui.js` - needs the server and Playwright (task 265).
  Marble Brink: a push-off names row and position in the status line and
  marks the cell on the board until the next move; the colour choice; no
  sideways scroll at 360 and 600 px.
- `node tests/backgammon-variants.js [RUNS]` - no server or browser needed
  (tasks 267/268). Tawla 31 and Mahbousa: stacked start, closed points, pin
  and release, bearing off with a pinned checker, scores; then RUNS (default
  100) rounds per variant with the computer on both sides: every round ends,
  no checker lost.
- `node tests/backgammon-variants-ui.js` - needs the server and Playwright.
  The "Version" choice, round points, set at 31 / 3, "Next round", reload
  between rounds, the pinned checker, 360 and 600 px.
- `node tests/dotsandboxes-preset.js [GAMES]` - needs the server and Playwright
  for the browser part (`BASE_URL`; without it only the core runs). Task 269:
  the normal game is unchanged, preset lines (few / many) never give a box more
  than 2 sides, the seed gives the same board, GAMES (default 100) computer
  games with presets end; in the browser the lines are drawn thicker with a
  dot, the board is the same after a reload, 360 and 600 px.
- `node tests/klappenkasten-ui.js` - needs the server and Playwright (task
  270). One person against one computer: after the computer's turn the status
  line at the person's roll names what it did; 360 and 600 px.
- `node tests/linienwaechter-core.js` - no server or browser needed (task 262).
  Line Guards: the known placement counts (4, 92, 724), the line rule, and
  100 puzzles per size (`PUZZLES=n` for more): connected areas, exactly one
  solution, the stored solution valid.
- `node tests/linienwaechter-ui.js` - needs the server and Playwright. An 8 x 8
  board with area borders, tap sets and clears a guard, a conflict is marked,
  Hint (wrong guard first, then a new one), the save after a reload, a solved
  puzzle with one stats entry, 360 and 600 px without sideways scroll.
- `node tests/zahlenbild-core.js` - no server or browser needed (task 166).
  Every picture of every level: dots numbered from 1 without gaps, no two
  at one place, at least 4 board units apart, inside the board, no crossing
  in the closed line, dot counts per level, at least 5 pictures per level
  with a name in 12 languages; no number covers another number or a dot at
  the tap-target scale (closest dots 44 px apart); easy on a 324 px and a
  560 px board with dots 44 px apart; from medium on (task 169) the whole
  picture fitted to 324, 352, 560 and 636 px boards, numbers from 8 px up,
  none covering another number or a dot and all inside the board, the same
  at the "Magnify" scale (closest dots 30 px), the closest distances per
  level and board printed; taps between two close dots count for the dot
  looked for; play, wrong dots, undo, saved state.
- `node tests/zahlenbild-ui.js` - needs the server and Playwright. German
  page at 360 x 640: wrong dot named, an easy picture tapped through to the
  end with its name; very hard (task 169) with the whole picture by
  default, taps that neither build the board again nor change its scale, a
  tap between two close dots, save and load (also an old save with
  "zoom"), undo, hint, "Vergrößern" with a fixed part that does not move
  with taps, "Zum nächsten Punkt", "Ganzes Bild"; every picture of every
  level on 384 x 752 and on a 600 x 800 reader screen, no number
  overlapping or cut off. Second report of task 169: per tap no element
  added or removed and at most 14 changes on the page (MutationObserver),
  no rebuild on a "resize" with the same width, no tap highlight; "Linie
  ziehen" (remembered): one mouse stroke through an easy picture, taps
  still work, a finger (touch events) on 384 x 752 draws dots 1 to 6
  without scrolling the page.
- `node tests/zahlenfaden-core.js` - no server or browser needed (task 284).
  100 puzzles per size (`COUNT=n` for more or fewer): exactly one solution
  with a much larger work limit than the generator, 1 at the start and the
  highest number at the end, the same seed gives the same puzzle, taps,
  wrong order and gaps refused, hint, broken saves.
- `node tests/zahlenfaden-ui.js` - needs the server and Playwright. German
  page at 360 and 600 px: taps only, cut back, undo, hint, reload, solved
  with one stats entry, a stroke drawn with the mouse, cells 44 px.
- `node tests/irrgarten-core.js` - no server or browser needed (task 170).
  All 20 mazes (5 per level, 6 x 6 to 20 x 20): walls match on both sides,
  perfect (n * n - 1 passages, every cell reachable, so exactly one way
  between any two cells), start and goal joined, the same maze from a
  freshly loaded core, the five mazes of a level differ; solved by single
  steps and by straight taps; walls, back, tap on the own way, drawing up
  to three cells, hint out of a dead end, broken saves refused.
- `node tests/irrgarten-ui.js` - needs the server and Playwright. German
  page at 360 x 640: wall note, the right way by real taps to the flag
  (result, no save after the end), per tap no element added or removed,
  back, hint rings, save and load; "Mit dem Finger ziehen" (remembered) with
  touch events on medium, the page does not scroll; very hard cells at least
  16 px, on the 600 x 800 reader at least 28 px; buttons 44 px, no tap flash.
- `node tests/suchbild-core.js` - no server or browser needed (task 171).
  All 20 rounds: grid size, 1 to 10 odd ones as the level says, two
  different signs, every sign inside its own cell (sign size plus move below
  half a cell, so no overlap), the same round from a freshly loaded core,
  rounds differ; a normal sign is counted wrong, an odd one twice counts
  once, all found solves; itemAt, hint area holds an odd one, saves.
- `node tests/suchbild-ui.js` - needs the server and Playwright. German page
  at 360 x 640 and 600 x 800: drawn sign boxes never overlap on any level
  and round; wrong tap only a note, a find adds one ring and nothing else,
  "Gefunden: n von m", hint box, save and load, all found; very hard cells
  at least 16 px; "Vergrößern" doubles the board, stays with taps, is saved.
- `node tests/slidepuzzle-core.js`, `node tests/hanoi-core.js`,
  `node tests/nim-core.js` - no server or browser needed (task 118).
  Sliding puzzle: 1000 mixed 3 x 3 and 4 x 4 puzzles (100 of 5 x 5) all
  solvable by parity and never solved, 4 x 4 mixed with at least 80
  moves, single and multi-tile slides, the exact 3 x 3 solution in taps,
  hints. Tower of Hanoi: 2^n - 1 moves from the start for n = 3..8, refused
  moves with their reason, undo, shortest ways from 300 random positions.
  Nim: the xor rule (and misère) against a full search for all positions
  up to 3 heaps of 6, Hard wins 100 games each from winning positions.
- `node tests/teufelsieben-core.js` - no server or browser needed. Devilish
  Seven (rules 2): the 60-card deck, number mix, bust and Courage, Strike,
  Pass, Bridge, Collector and Peek, run and round scoring, targets, ties and
  seat rotation; `GAMES` computer games with 2 to 6 players, card conservation,
  AI levels, open-card odds and save validation. Task 133: the cards "Wild
  Chain" (mode extreme, 72 cards): numbers 11-14 twice each, Link and
  Mirror (15 - n, nothing if the hand has that number, strike and round end
  put the real card back), rows up to 14, no plus/minus/storm cards,
  targets 250/500, old states without `mode`; `GAMES` extreme games with 2
  to 6 players (card conservation, wins per level and seat, rounds for 250
  and 500).
- `node tests/teufelsieben-ui.js` - needs the server and Playwright. German
  page at 360 x 640: two people and one computer, stop disabled before the
  first card, paced computer turns, round end and next round, deterministic
  bust, game result, save/load, legacy-save rejection, 44 px buttons and no
  sideways scroll; the cards "Wild Chain" with only 250/500 as targets,
  their special cards in the rows, save and load.
- `node tests/cardtactics-core.js` - no server or browser needed. Card
  Tactics (rules 4, task 151): 7 x 6 board, six stones each, twelve cards
  (six per side: three open, three in the own pile), own card cycle, captures, crossing home, the
  opening rule (starter: first move one row at most, second not two rows straight), pass, move limit and save
  validation; computer games per level pairing and first-move balance
  (`--games N` or `GAMES=N`, default 40; with 200 or more the starter's
  share must stay within 5 points of 50 %; `--seat-only` skips the levels).
- `node tests/cardtactics-ui.js` - needs the server and Playwright. German
  page at 360 x 640: three own open cards, own pile, the other side's cards named, 44 px cards, squares
  and buttons, tap flow card - stone - square, computer reply, save/load,
  win with two stones home, legacy save of the first rules dropped, two
  players on one device, rules page, no sideways scroll.
- `node tests/advent-core.js` - no server or browser needed. Puzzle Advent
  calendar (task 122): each of the 24 puzzles has exactly one solution,
  counted again with the games' own solvers (Light Switch 3 x 3: one set of
  presses); fixed seeds (a fresh copy of the modules gives the same
  puzzles); the kinds take turns, small in the first week, bigger in the
  last; unlocking on 30 November, 1, 5 (with and without door 4 solved), 10
  and 25 December and with "open all doors"; broken and old saves.
- `node tests/advent-ui.js` - needs the server and Playwright. German page
  at 360 x 640: 24 doors (at least 44 px, closed ones dashed and striped),
  the line before 1 December, door 1 open and door 2 waiting on 5 December,
  door 1 solved by tapping with its text, door 2 opening after it, a digit
  kept over a reload, "Open all doors" from the menu, cells of the biggest
  puzzles at least 40 px, every door open after 24 December, broken and old
  saves, no sideways scroll.
- `node tests/gipfelwurf-core.js` - no server or browser needed. Ridge Roll
  / Gipfelwurf (rules of task 136): the ways of three dice (step die, ridge
  by the sum of the other two), one ridge per turn, a lost turn, the hut
  and the crevasse, stopping and camps, summit points (first and later), the
  end after a full round, a tie, save and load, old states rejected;
  `GAMES` (default 500, or `--games N`) computer games each with 2, 3 and 4
  players without a hang (game length, wins per level: Hard clearly beats
  Easy), wins per seat with the first player by lot (within 5 points of the
  fair share); `FAIR` (default 1000, or `--fair N`) games: every ridge
  reached at the top within 20 % of the mean.
- `node tests/gipfelwurf-ui.js` - needs the server and Playwright. German
  page at 360 x 640: three pip dice, the ways as buttons ("Grat 6: 3
  hoch"), stop and make camp, a lost turn with its panel and "Weiter", save
  and load, an old save of the first rules dropped, the end of the game with
  the result, buttons at least 44 px, no sideways scroll.
- `node tests/small-games-ui.js` - needs the server and Playwright. The
  three games of task 118 at 360 px in German: sliding puzzle (taps, the
  note outside row and column, hint, solved with the fewest moves, 5 x 5,
  save and load), Tower of Hanoi (refused move, undo, solved with the
  hints in 15 moves), Nim (start line, a move, the computer's answer,
  undo, misère to the end).
- `node tests/zoowurf-ui.js` - needs the server and Playwright. "Zoo Toss"
  (rules 2, task 145) at 600 x 800 with 2 players and 360 x 640 with 3: a
  full game against the computers; one roll per turn on the own card, the
  paw is put on the card by tapping a free place (at least 48 px), a new
  open card after a full one, the panel with the own roll first and then
  each computer turn and its "Next" button (at least 44 px), save and load
  in the middle, a saved game of the first rules is dropped without an
  error, no sideways scroll. About 20 seconds.
- `node tests/zoowurf-core.js` - no server or browser needed. "Zoo Toss"
  (rules 2): every rule with fixed rolls (own card from the pile at the
  start, one roll per turn, dice that fit go onto the card, the paw, one
  point per animal of a full card, choosing an open card, the round is
  finished after someone reaches 12, most points win, equal points share
  the win, refused moves, old states are not current), the 30 different
  cards, the expected turns against a simulation, then computer games for 2,
  3 and 4 players (default 1000 each, `--games N`): every game ends, no card
  lost, every step legal; wins per seat at most 5 points from a fair share,
  the level "normal" against beginners clearly above a fair share, rounds
  per game. A few seconds.
- `node tests/matches-ui.js` - needs the server and Playwright. Two
  crossing matchsticks can both be tapped at 320, 360 and 600 px.
- `node tests/matches-core.js` - no server or browser needed. All 90
  "Matchstick Puzzles": the start is wrong (sums) or lacks the asked
  number of squares, a full search finds a solution with exactly 1 or 2
  moved matches and none with fewer, sums have exactly one solution, the
  hint solves each in the stated number of moves. About 3 seconds.
- `node tests/cardduel-core.js` - no server or browser needed. "Card
  Duel" (rules of task 149): 4 decks of 20 cards, at most 6 abilities,
  every card and ability named in 12 languages; 500 computer games (medium
  against medium) for each of the 16 deck pairings - every game ends,
  every move is legal, no card gets lost, each deck wins 40-60 % in every
  pairing, the starter 45-55 % -, the levels (200 games each: hard beats
  medium at least 60 %, medium beats easy 70 %, hard beats easy 80 %), and
  single rules (power store 3 a turn up to 9, start life 17 / 20, attack
  at once, Warden, Ranged, Thick Skin, hand limit 7, discard pile as new
  deck, 6 creatures, old saves not current); every card has its own
  picture in cardduel-art.js (none missing, none shared by two cards, a
  portrait per mage, the file under 300 KB; the size is printed). About
  60 seconds.
- `node tests/cardduel-ui.js` - needs the server and Playwright. German
  page at 360 x 640: new game with rules 2 and start life 17, a creature
  attacks in the turn it is played, a Warden strikes the attacker first,
  computer turn, stored power, 44 px buttons, save/load, an old save is
  dropped, the rules page names Warden and Ranged; no sideways scroll, no
  page errors.
- `node tests/villains-core.js` - no server or browser needed.
  "Fairy-Tale Villains" (rules version 3, heroes are events from the
  deck): six villains with three places
  each (one per sign) and plans of three or four steps, 36 spell cards,
  all names in 12 languages; 3000 computer games (level 3) for each
  number of players (2, 3, 4) with random villains - every game ends,
  every move is legal, no card lost or doubled, each villain wins within
  +/- 8 points of its fair share and each seat within +/- 5 -; 3000 games
  per number of players with one player of level 3 against level 2 and
  one of level 2 against level 1 (the higher level wins at least 5
  points over its fair share); single rules (paying, heroes, final step,
  no scheme, a hero from the deck appears at the active player's place of
  its sign or moves on, start cards, dropping cards, end of the round and
  shared wins, old states of rules 1 and 2). About 45 seconds.
- `node tests/villains-ui.js` - needs the local server (BASE_URL) and
  Playwright. "Fairy-Tale Villains" at 360 x 640 in German: start against
  the computer (level 3), collect from the market, a step, no button to
  send heroes, a hero drawn from the deck appears in the own domain and
  is logged, the computer's turn, dropping cards over 6, finishing the
  plan (the round is played to its end, result, save cleared), save and
  resume, old saves (rules 1 and 2) dropped without an error, the rules page;
  buttons at least 44 px, no sideways scrolling, no console errors.
- `node tests/forestvillage-core.js` - no server or browser needed.
  "Forest Village" (rules 3): 50 different cards (25 buildings, 25
  animals) in five habitats with 5 of each kind, all names in 12
  languages; 500 computer games for each number of players (1 to 4),
  levels mixed - every game ends after 16 turns each, every move is legal,
  resources never below 0, wins rise with the level (printed per level,
  with points and cards) -; 500 games per number of players (2 to 4) with
  Hard on every seat, each seat within 5 points of its fair share, with 2
  players the starting player wins 45-55 %; Hard beats Easy in at least
  75 %, Hard beats Medium and Medium beats Easy in more than 50 % of 400
  two-player games; single rules of version 4 (3 x 3 map, moves of 1-2
  steps without diagonals, shared fields give less, build phase, income
  on every second own turn and not when built, home ranges, end bonuses
  by habitat, tasks, game end, old saves not current). `GAMES=100` for a
  short run. About two minutes.
- `node tests/forestvillage-ui.js` - needs the server (`BASE_URL` or
  `--base`). German page at 360 x 640: rules 4, 9 fields with alone and
  shared amounts, only fields in reach usable, move the squirrel, build
  or end the turn, the computer moves, a whole game to its result after
  16 turns, save and reload, old saves (rules 3 and the first key)
  dropped silently, buttons and fields at least 44 px, no horizontal
  scrolling on the game and rules page, no console errors.
- `node tests/adventurebook-core.js` - no server or browser needed.
  "Adventure Book": at least 60 room texts, 20 enemies and 30 items, all
  in 12 languages; creating a hero (6 points, at most 4 each); 1000
  generated places per difficulty (12-20 rooms, every room and the goal
  reachable, every way both directions, at most 3 choices per room);
  1000 runs with random choices for every class and difficulty - every
  run ends without an illegal step, Easy above 75 % -, and single rules
  (checks, backpack, levels, flight, bringing the treasure back). About
  half a minute.
- `node tests/game-families.js` - needs a running server and a browser.
  Checks the game families (`family` in games-catalog.js): each has at
  least two games, no game is in the catalog twice, game-switcher.js
  agrees, all names exist in 12 languages, games.html's family filter
  shows exactly the family, and each game page lists its relatives
  under "Related games".
- `node tests/home-categories.js` - needs a running server and a
  browser. The short home page (height at 600 x 800 at most one screen
  without data and two with 3 started games and 6 favorites; heights at
  360 x 640 printed; compact entries; the category tiles with their
  counts), every category page (12 games per page, each game of the
  category exactly once over all pages, page number kept in the address,
  back link on top), games.html's paging with search and filters, the
  old addresses (index.html#section-popular and the others,
  games.html?category=...) and no sideways scrolling.
- `node tests/offline-install.js` - needs a browser; starts its own
  server on a copy of the site. Checks the offline install of `sw.js`
  and the home page's status line: progress "X of Y files", a broken
  download retried and an interrupted install carried on, an update
  that downloads only the changed file, every game page loading
  with the server off, and the rules texts: the install stores English,
  the language in use (German here) follows in the background, a new
  version carries it over, and offline the rules are there in German and
  English while Arabic shows the English rules with a note. `THROTTLE=1` runs a first visit over a slow line
  (500 kbit/s, 300 ms per request) instead; that takes several minutes.
- `node tests/offline-update.js` - needs a browser; starts its own server
  (port 8032, `OFFLINE_UPDATE_PORT`) on a copy of the site that can drop
  every request from one moment on. A: a stored version, a new one starts
  to load and the network drops; offline the home page still opens from the
  old, complete version (also after a patchy connection where only the home
  page got through: never new HTML over old scripts), says "Offline bereit.
  Die neue Version wird geladen, sobald wieder Internet da ist.", has no
  disabled buttons, a game opens; when the network is back the update is
  stored completely. B: first install broken off; offline the home page
  says "Noch nicht vollständig … Schalte das Internet ein", no disabled
  buttons; with the network back the install ends with "Offline bereit".
- `node tests/update-banner.js` - needs a browser; starts its own server
  on a copy of the site and makes updates by raising `CACHE_NAME` in the
  copy's `sw.js`. Checks the "what's new" lines of the update banner: a
  device that last saw v222 with 80 games is shown exactly the games
  added since then and the sentences of `release-notes.js` since v222
  (German and English), a
  second update without anything new shows the main line alone, and no
  sideways scrolling at 360 and 600 px. `SHOT=<file.png>` saves a
  screenshot at 360 px.
- `node tests/old-browser.js` - needs a running server (`BASE_URL`), a
  browser and `acorn` (test helper only, from `NODE_PATH`). The
  old-browser check `tools/old-browser.js` is ES5 (acorn, `ecmaVersion: 5`),
  under 1 KB, and the first script in the `<head>` of every real page.
  In Chromium the home page, Sudoku and Chess start as before without the
  note; with `Promise` and `fetch` removed by an init script the note
  (English and German) shows on the home page, Sudoku and the devices
  page, no other script element exists, no page or console error, no
  sideways scrolling at 360 px.
- `node tests/i18n-runtime-sweep.js` - needs a running server
  (`BASE_URL` env var, default `http://localhost:8000/`) and a browser.
  Plays every game in Russian, 2-player and vs-computer, with random
  clicks (`CLICKS`, default 60), then fails on any status line, result
  popup, info line, screen-reader label, native dialog (`alert`,
  `confirm`, `prompt`) or other visible text still containing an English
  word. Takes a few minutes. `SWEEP_LANG=ar` runs it in another non-Latin
  language (Arabic, Ukrainian, Japanese ...).
- `node tests/dialog-texts.js` - same prerequisites. Playwright closes
  native dialogs silently, so no other sweep sees their text. This test
  triggers every native dialog the site still has (resign and new-game
  confirm in Chess and Backgammon, Lichess token prompt (the fallback
  for old browsers, shown by blocking `lichess-auth.js`; since task 218 a
  field on the page, its text is read from the panel), stats reset,
  Crate Pusher restart/new level, Shape Sort new game) in all eleven
  languages except English, records type, language and text, dismisses
  it, and fails when a text is the English one from `lang/en.js` or is
  recognisably English (non-Latin scripts: any Latin word the language's
  own texts do not use; Latin scripts: English words the language's own
  texts do not use, names like Lichess excluded that way). It also fails
  when an expected dialog no longer appears, and checks first that its
  own rule catches the English texts. A new native dialog needs a new
  scenario here.
- `node tests/css-check.js` - needs a browser only (no server): loads
  `base.css` and every `css/<game>.css` in a real page and confirms each
  parses cleanly.
- `node tests/rtl-spacing.js` - needs a running server (`BASE_URL`) and a
  browser. Opens Mau Mau, Chess and the games list in Arabic at 360 px
  and fails if two buttons or links in the same row touch (gap under 1 px).
- `node tests/direct-start.js` - same prerequisites. Opens every game page
  on a first visit at 360 px and checks that the board is visible without
  a further tap (no placeholder, no rules box) and that a "New game"
  control stands next to it.
- `node tests/board-fit.js [--table] [--min N]` - same prerequisites. Opens
  every game after the start at 600x800 and 360x740 and counts how many
  boards end inside the first screen; `--table` lists the bottom edge of
  each, `--min 80` fails when fewer than 80 fit at 600x800.
- `node tests/tap-targets.js` - same prerequisites. On every category page
  (games*.html) at 360 px, links and buttons must be at least 44 px high
  (links in running text excepted) and the page must not scroll sideways.
- `node tests/cell-size.js` - same prerequisites. Starts Marble Brink, Hashi,
  Gomoku, Chinese Checkers and Ludo at 360 px with "Large board" on and
  requires every cell to be at least 28 px, a visible switch next to "New
  game", and no sideways scrolling of the page.
- `node tests/board-sweep.js` - needs a running server (`BASE_URL` env
  var, default `http://localhost:8000/`) and a browser. Loads every
  game, starts it, and checks for JS errors, a rendered board, no
  horizontal overflow, and no illegibly small text - all at the Tolino
  Vision 6's viewport (632x840 CSS px), the smallest real device this
  app targets.
- `node tests/interaction-sweep.js` - same prerequisites as
  `board-sweep.js`. Loads every game, starts it, and clicks a couple of
  plausible interactive targets to simulate "make one move", checking
  only that nothing throws.

- `node tests/eink-sim.js [outDir]` - same prerequisites. Not part of
  `run-all.sh` (about 15 minutes). Plays every game on a simulated weak
  e-reader: CPU throttled 10x (`CPU=`), a slow Wi-Fi link for the cold
  first load with no cache or service worker, a 758x1024 touch viewport,
  reduced motion and greyscale rendering, with the page in German
  (`LANG_CODE=`). Per page it reports load time, main-thread work,
  longest task, bytes downloaded, the time from a tap on the board to
  the next frame, and whether English text was painted before the
  page's language arrived. Screenshots and `results.json` go to
  `outDir` (default `eink-sim-out/`, ignored by git). `PAGES=chess,go`
  limits the run; `TAPS=0` measures only the start (no game, no
  screenshot).
- `node tests/startup-limits.js` - same prerequisites, part of
  `run-all.sh` (about 40 s; it runs alone after the parallel parts,
  `ALONE_TESTS` in `run-all.sh`, because their load makes the times
  swing by a factor of up to 3). Loads the five heaviest game pages from
  `tests/startup-limits.json` once each with `eink-sim.js` at CPU 10 and
  fails when the start script time is more than 50 % above the value
  measured on the Mac mini (date per page in the file). A page over the
  limit is loaded two more times and the median of three decides. Off
  macOS it is skipped (`STARTUP_LIMITS=1` forces it), because the values
  only fit the Mac mini. New values only on purpose, with a new
  measurement.

The game list for the sweeps comes from `games-catalog.js` (this
project's own single source of truth for which games exist), not a
hardcoded list here - a new game needs nothing added to this directory
to be covered.

## What this doesn't catch

These are layout/wiring/crash checks, not gameplay correctness checks -
they don't play a full game to a win/loss, don't verify move legality,
and don't test on real E-Ink hardware. Passing here is a strong signal
nothing is obviously broken, not a replacement for actually trying a
change on a real device before shipping it.

- `node tests/search-keywords.js` - pure Node check of catalogue keyword search,
  multilingual query terms and accent/umlaut normalization; prints German and
  English hits for every checked query.

- `node tests/ludo-hint.js`, `backgammon-hint.js`, `senet-hint.js`, `ur-hint.js` - need the server and Playwright. The Hint button of the four dice games (marks the computer-level-3 move, disabled before the roll).
- `node tests/move-hint-games.js [slug ...]` - needs the server and Playwright. The Hint button of 18 strategy games (move-hint.js): marks 1 to 3 cells, marks stay while nothing moves.
- `node tests/card-hint.js` - needs the server and Playwright. The Hint button of Schwimmen, Concan and Card Tactics: enabled on the human turn, marks 1 to 4 elements, marks stay.
- `node tests/checkers-variants.js` - engine only. Italian, Brazilian, Russian and Spanish draughts: man can't take a king, majority rule, crowning in the middle of a chain, Spanish flying kings with forward-only men, random games.
- `node tests/checkers-variants-ui.js` - needs the server and Playwright. The four rule sets in the settings, label above the board, kept after a reload.
- `node tests/mancala-oware.js` - engine only. Mancala rule set Oware (task 213): sowing past the stores, capturing 2 and 3 backwards, grand slam, hunger rule, end; computer games at every level only play legal moves, 48 seeds, every game ends.
- `node tests/morris-twelve.js` - engine only. Twelve Men's Morris (task 213): 12 pieces, corner diagonals as lines and mills, full board is a draw, Nine Men's Morris unchanged; computer games only play legal moves.
- `node tests/update-once.js` - needs Playwright, starts its own server (`UPDATE_ONCE_PORT`, default 8033). Task 215: one update gives one banner and one reload; a reload with the same version gives nothing; when the server hands out the older sw.js again (GitHub Pages right after a release), the older version does not install, the newer stays active, no banner.
- `node tests/variants-213-ui.js` - needs the server and Playwright. Oware and Twelve Men's Morris chosen in the settings, named above the board, the computer answers, kept after a reload.
- `node tests/daily-ask.js` - needs the server and Playwright. Every "puzzle of the day" link (`?daily=1`): no save or an untouched one starts today's puzzle, a begun game is asked about first, a begun daily puzzle goes on. `ONLY=slug,slug` limits it.
- `node tests/sudoku-daily-keep.js` - needs the server and Playwright. The Sudoku Daily Challenge keeps its entries after a normal puzzle in between and after a reload.
- `node tests/press-school.js` - needs the server and Playwright. Press page, school page with its worksheets, printable guide, the downloads stay out of APP_SHELL, aria-live on every game status line. Task 207: press link in every site footer, screenshots also in 1072 x 1448, five device sections in the guide, link to them on the home page. Task 221: every PDF link opens in a new window (target="_blank", rel="noopener"), with a visible note in the page language; a click opens a new page and leaves the app page where it was.
- `node tests/level-medium.js` - engine only, fixed random numbers. The Medium level of Yut, Zoowurf, Sternjagd and Pairs plays between Easy and Hard (win shares, Pairs: what it remembers).
- `node tests/catplaces-animals.js` - needs the server and Playwright. Katzenplätzchen offers nine animals, each with its own drawing, kept over a reload, names translated.
- `node tests/move-hint-legal.js [slug ...]` - needs the server and Playwright. In all 21 games with the shared Hint button (move-hint.js, also Chess, Nim and Kleeberg since task 209) the hint is a legal move by the game's own rules, in up to four positions per game; the hint itself makes no move.
- `node tests/pegsolitaire-solve.js [board ...]` - engine only. Every Peg Solitaire board's start can be solved to one peg: a search finds a solution (English, European, 6x6, both triangles), the two big boards (Wiegleb 45, diamond 41) replay a stored solution; every solution is played again by the game's own rules. The seven boards of task 239 (square25, cross20, rect24, octagon24, heart27, castle30, rect32) replay stored solutions too.
- `node tests/pegsolitaire-ui.js` - needs the server. The board choice shows every board; on each: start with the right holes, one jump by tapping, Undo, Hint; the boards of task 239 have taps of at least 44 px at 360 px; no sideways scroll at 360 and 600 px.
- `node tests/a11y-settings.js` - needs the server and Playwright. Text size 125 % and 150 %, high contrast (black text, 3 px borders), no sideways scroll on any main page at 360 px with 150 % and high contrast, board summary for screen readers in Chess, Checkers, Sudoku, Mill and Four in a Row.
- `node tests/yut-side.js` - needs the server and Playwright. Yut keeps the side chosen in the menu, also with the Random start setting on.
- `node tests/linkpairs-new.js` - needs the server and Playwright. Link the Pairs: by default a puzzle from the collection (300 per level); with "New random puzzle" a new puzzle with one solution made on the device, kept over a reload, the choice kept too.
- `node tests/animalchess-core.js` - no server or browser needed (task 285).
  All capture rules, water, river jumps (also blocked by a rat), traps,
  dens, the three draws; 100 computer games (`AI_GAMES=n`) without an
  illegal move, the hard level beats the easy one, time per move measured.
- `node tests/animalchess-ui.js` - needs the server and Playwright. German
  page at 360 and 600 px: a game against the computer by taps, the last
  move named and marked, hint, undo, reload, resign with one stats entry,
  two players on one device, black pieces at the bottom when playing Black.

## Die Testreihe auf GitHub Actions

`.github/workflows/tests.yml` laesst die ganze Reihe auf GitHub laufen: zehn
Teile nebeneinander, dazu Teil 0 (Zeitmessungen) allein, am Ende der Auftrag
`result`.

- **Start:** den Stand auf einen Zweig `ci/...` schieben:
  `git push -f origin HEAD:ci/tests`. Nicht `wip/...`, das startet zusaetzlich
  den Testdienst am Mac mini. "Run workflow" bzw. `gh workflow run tests`
  geht erst, wenn die Datei auf `main` liegt. Ein neuer Push auf denselben
  Zweig bricht den laufenden Lauf ab.
- **Ergebnis:** `gh run list --workflow tests`, `gh run watch <id>`,
  `gh run view <id> --log --job <job>`. Gruen ist der Lauf nur, wenn die
  letzte Zeile von `result` `ALL CHECKS PASS` lautet: jeder Test der Liste
  lief genau einmal und bestand (`tools/ci-verify.sh`). Dort steht auch die
  Dauer je Test. Die Protokolle liegen 5 Tage als Artefakt `part-<n>` am Lauf
  (`gh run download <id>`).
- **Wiederholen:** `gh run rerun <id> --failed`.
- **Unterschied zum Mac:** `startup-limits.js` ueberspringt sich ausserhalb
  des Mac selbst, weil die Grenzwerte dort gemessen sind. Die Startzeiten
  prueft also nur ein Lauf auf dem Mac.

- `app-leftovers.js`: Store-Apps: auf keiner Seite, in keiner Sprache Web-Reste (E-Reader, Browser ...) oder Links auf nicht mitgelieferte Seiten (`--list` zeigt alle Treffer).
