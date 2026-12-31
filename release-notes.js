// release-notes.js
// What changed in each version, for the "new version available" banner
// (update-banner.js). Every bump of CACHE_NAME in sw.js MUST get an entry
// here - tests/static-checks.js fails otherwise:
//   version  the number in CACHE_NAME ("papergames-cache-v223" -> "v223")
//   date     "YYYY-MM-DD"
//   key      i18n key of one short sentence on what changed, in all 12
//            languages (i18n.js and every lang/xx.js)
//   text     the same sentence in English, the fallback while a page still
//            runs an older i18n.js
// Newest entry first. New games need no sentence here: the banner takes
// them from games-catalog.js (`added`) and names them itself.

const RELEASE_NOTES = [
  { version: "v336", date: "2027-01-01", key: "release_v336", text: "Rules of many games are now shorter, with pictures. In Ludo you can clearly see which pieces you can move." },
  { version: "v335", date: "2026-12-31", key: "release_v335", text: "Rummy: laying out your whole hand in one turn now always scores the round double, also without the Hand-Rommé button." },
  { version: "v334", date: "2026-12-30", key: "release_v334", text: "“Puzzle of the day” now starts the puzzle, and asks first if you have a game going." },
  { version: "v333", date: "2026-12-30", key: "release_v333", text: "Tidier start page with larger text and buttons, and the history page is now a timeline of all games. Cards show the letters of your language." },
  { version: "v332", date: "2026-12-29", key: "release_v332", text: "Airier pages: no boxes, game lists in two columns grouped by kind, and rare buttons behind More. The Skat computer no longer gets stuck." },
  { version: "v331", date: "2026-12-28", key: "release_v331", text: "New: picture guides for every game, more daily puzzles and hint buttons, and more board sizes and rules in several games. Statistics now list only games you have played." },
  { version: "v330", date: "2026-12-27", key: "release_v330", text: "New: a colour look, switched on under Settings, Display. Paper stays the default. Arabic text is easier to read on iPhones." },
  {
    version: "v329",
    date: "2026-12-26",
    key: "release_v329",
    text: "Two games have new names: Four Cells Patience and Cross Sums. Saved games are kept."
  },
  {
    version: "v328",
    date: "2026-12-25",
    key: "release_v328",
    text: "Card backs (in the settings) and the letters motif for Pairs are now there for everyone."
  },
  {
    version: "v327",
    date: "2026-12-24",
    key: "release_v327",
    text: "Flap Box and Peg Dice: the computer's turn now runs roll by roll; tap Continue, or skip the turn."
  },
  {
    version: "v326",
    date: "2026-12-23",
    key: "release_v326",
    text: "Backgammon: the versions Tawla 31 and Mahbousa. Dots and Boxes: optional preset lines. Rummy: Hand-Rommé can be switched on for one round. Marble Brink: the marble pushed off is marked. Dice Drift: sideways step. Flap Box names what the computer did. The Advent doors stay open until 31 January."
  },
  {
    version: "v325",
    date: "2026-12-22",
    key: "release_v325",
    text: "Security: every page now carries a content security policy; only the chess server may be contacted."
  },
  {
    version: "v324",
    date: "2026-12-22",
    key: "release_v324",
    text: "New game: Line Guards, a puzzle with one guard in every area. Rummy: a tap on a card that cannot be taken now says why. Dice Drift: choose the start points, crossing diagonals, a larger board, your side and steps with a choice."
  },
  {
    version: "v323",
    date: "2026-12-14",
    key: "release_v323",
    text: "In the store apps the footer no longer links to Quillwild and to the tested devices."
  },
  {
    version: "v322",
    date: "2026-12-13",
    key: "release_v322",
    text: "Menu, close and game-switch symbols are drawn by the page itself and no longer depend on the device font."
  },
  {
    version: "v321",
    date: "2026-12-13",
    key: "release_v321",
    text: "Apps: no version line in the settings, new sentence on the start page."
  },
  {
    version: "v320",
    date: "2026-12-12",
    key: "release_v320",
    text: "New game: Dice Drift, a dice race on a sheet of dots."
  },
  {
    version: "v319",
    date: "2026-12-08",
    key: "release_v319",
    text: "Puzzle Advent calendar: with high contrast, the cages of the Calcudoku doors are visible again."
  },
  {
    version: "v318",
    date: "2026-12-08",
    key: "release_v318",
    text: "Puzzle Advent calendar: the doors open again on older e-readers such as the Tolino."
  },
  {
    version: "v317",
    date: "2026-12-05",
    key: "release_v317",
    text: "The CalmGames apps no longer show the website's offline notice."
  },
  {
    version: "v316",
    date: "2026-12-05",
    key: "release_v316",
    text: "Card Duel can now also be played in the CalmGames apps."
  },
  {
    version: "v315",
    date: "2026-12-05",
    key: "release_v315",
    text: "Who Took the Cake? now has a crumb trail: the culprit is in the room where it ends. In Card Duel, creatures attack only creatures while the other side has any. Games saved under the old rules start anew."
  },
  {
    version: "v314",
    date: "2026-12-05",
    key: "release_v314",
    text: "In Skyscrapers the numbers around the edge are visible again."
  },
  {
    version: "v313",
    date: "2026-12-03",
    key: "release_v313",
    text: "Until Christmas the home page links to the Advent calendar, Pentomino pieces can be laid by tapping any of their squares, and the picture puzzle is explained better."
  },
  {
    version: "v312",
    date: "2026-12-03",
    key: "release_v312",
    text: "The news now use the game names of your language."
  },
  {
    version: "v311",
    date: "2026-12-02",
    key: "release_v311",
    text: "Xiangqi and Shogi have newly drawn pieces, Pentomino has a new variant “Blocked squares”, and Forest Village has new rules: everyone moves one squirrel across a small forest map."
  },
  {
    version: "v310",
    date: "2026-12-01",
    key: "release_v310",
    text: "Behind the scenes: preparations for the coming PaperGames apps. The website stays exactly as it is."
  },
  {
    version: "v309",
    date: "2026-11-28",
    key: "release_v309",
    text: "Lock Logic: the button is now called Unlock, a new Show solution button gives the puzzle up, and Easy puzzles need only direct conclusions. Peg Solitaire has seven new boards, among them a heart, a house and a small square."
  },
  {
    version: "v308",
    date: "2026-11-27",
    key: "release_v308",
    text: "Checkers: the computer on Hard now thinks at most five seconds per move. Hint, Undo and a few other buttons are bigger, and puzzles show “New puzzle” instead of “New game”. Steckwürfeln no longer marks the allowed holes unless move suggestions are on. In Card Duel, Fairy-Tale Villains, Forest Village, Card Tactics and Skat, cards you have just drawn are marked."
  },
  {
    version: "v307",
    date: "2026-11-26",
    key: "release_v307",
    text: "Three new games: Three Grids, noughts and crosses on three boards with number cards; Mouse Ring, a cat chasing a mouse around a circle; and Lock Logic, a code to work out from fixed clues."
  },
  {
    version: "v306",
    date: "2026-11-21",
    key: "release_v306",
    text: "New game: Poch, the old card game with nine pools. Win pools with the cards of the pay suit, bet on your best set and play your cards out in runs."
  },
  {
    version: "v305",
    date: "2026-11-18",
    key: "release_v305",
    text: "New game: Step Numbers. Write numbers into the middle of your sheet, turn up cards and write each one next to its neighbour: the first with every field filled wins."
  },
  {
    version: "v304",
    date: "2026-11-18",
    key: "release_v304",
    text: "New game: Four Moves. Put four stones each on a 5 x 5 board, then slide them: four in a row or in a square wins. Pentomino has a new mode, Fit the Pattern: fill a random shape with a few pieces."
  },
  {
    version: "v303",
    date: "2026-11-12",
    key: "release_v303",
    text: "With high contrast switched on, Sudoku and the other grid puzzles show thin lines inside a box and thick lines around it again."
  },
  {
    version: "v302",
    date: "2026-11-11",
    key: "release_v302",
    text: "The worksheets and the guide to print now open in a new window, so you can get back to PaperGames from the installed app on a tablet too."
  },
  {
    version: "v301",
    date: "2026-11-11",
    key: "release_v301",
    text: "In Klondike the Hint button now marks the card and its place with a thick black frame that is easy to see on small phone screens too."
  },
  {
    version: "v300",
    date: "2026-11-11",
    key: "release_v300",
    text: "On Kindle, copying a move link and entering a Lichess token now work too, and Send move only appears when two players share one device. Thanks to Brandon Ooi for reporting this."
  },
  {
    version: "v299",
    date: "2026-11-11",
    key: "release_v299",
    text: "Kindle browsers now ask with Yes and No buttons, so resigning, restarting, resetting statistics, changing draughts rules and opening move links work there. Thanks to Brandon Ooi for reporting this and contributing a fix."
  },
  {
    version: "v298",
    date: "2026-11-10",
    key: "release_v298",
    text: "Marble Brink, Wall Maze, Poker, Fairy-Tale Villains and Forest Village now have a Hint button too."
  },
  {
    version: "v297",
    date: "2026-11-10",
    key: "release_v297",
    text: "New rule variants: Spanish draughts, Oware for Mancala and Twelve Men's Morris with diagonals. More games have a Hint button, and the settings offer text at 125 or 150 % and high contrast. In Rummy you choose which card a joker at the end of a new run stands for, and an update now loads only once."
  },
  {
    version: "v296",
    date: "2026-11-10",
    key: "release_v296",
    text: "New pages: Press (texts, screenshots, logo) and For schools (free worksheets on Nim, Towers of Hanoi, Sudoku and Checkers). The guide has a one-page version to print. Screen readers now announce the status line in every game."
  },
  {
    version: "v295",
    date: "2026-11-10",
    key: "release_v295",
    text: "The Sudoku Daily Challenge now keeps your entries when you play something else in between."
  },
  {
    version: "v294",
    date: "2026-11-10",
    key: "release_v294",
    text: "Checkers has three more rule sets to choose from: Russian, Brazilian and Italian rules."
  },
  {
    version: "v293",
    date: "2026-11-10",
    key: "release_v293",
    text: "Swimming, Concan and Card Tactics now have a Hint button that shows the best move."
  },
  {
    version: "v292",
    date: "2026-11-10",
    key: "release_v292",
    text: "Peg Solitaire has a new board, the large triangle with 21 holes. Link the Pairs now makes a new puzzle for every game, so it never runs out."
  },
  {
    version: "v291",
    date: "2026-11-10",
    key: "release_v291",
    text: "Hint button for 18 strategy games against the computer: Go, Hex, Reversi, Gomoku, Nine Men's Morris, Fanorona, Surakarta, Four in a Row, Halma, Hnefatafl, Tablut, Sternhalma, Xiangqi, Amazons, Mancala, Dots and Boxes, Shogi and Konane."
  },
  {
    version: "v290",
    date: "2026-11-10",
    key: "release_v290",
    text: "Ludo, Backgammon, Senet and Ur: new Hint button that shows the move the computer would make."
  },
  {
    version: "v289",
    date: "2026-11-10",
    key: "release_v289",
    text: "Yut, Zoowurf and Sternjagd: the computer now has a Medium level. Sternjagd has a level choice for the first time."
  },
  {
    version: "v288",
    date: "2026-11-10",
    key: "release_v288",
    text: "Yut: you can now choose your side (A, B, …) and who starts: you, the computer or chance."
  },
  {
    version: "v287",
    date: "2026-11-10",
    key: "release_v287",
    text: "Yut: a piece that stops on the centre after the first shortcut may now go home or straight on to the next corner. The way choices at the corners are labelled properly, and when a throw can only bring a piece home, the game says why."
  },
  {
    version: "v286",
    date: "2026-11-09",
    key: "release_v286",
    text: "Arrow Ludo: the arrow squares are now the 4th square after the start, every landing on an arrow square flies, also later in the game, and the flight stays marked. Cream now also colours cards, buttons and fields. Backgammon shows every checker on stacks of five and says when a saved game is loaded. Yut: a backdo on the first field no longer stops the game."
  },
  {
    version: "v285",
    date: "2026-11-08",
    key: "release_v285",
    text: "New game: Arrow Ludo, Ludo with arrow squares that fly your token across the middle. New setting: a cream background. In 27 two-player games without dice you can send your move to the other player as a link."
  },
  {
    version: "v284",
    date: "2026-11-07",
    key: "release_v284",
    text: "New game: Yut, the Korean stick-throwing race game. Checkers marks captured pieces and has a stronger Medium level. Cat Places has nine animals to choose from. Kleeberg, Klappenkasten, Steckwürfeln and Critter Roll have Easy, Medium and Hard. Hint buttons in Mahjong, Peg Solitaire, Minesweeper, FreeCell, Klondike, Pyramid, Spider and Admirals Grid."
  },
  {
    version: "v283",
    date: "2026-11-05",
    key: "release_v283",
    text: "Checkers: a new Hint button marks a good move; when you must capture, it marks the piece that captures and the square where the capture ends. Clearer messages when a capture is mandatory or a multiple capture goes on. The computer now waits a moment before it moves, and its move stays framed."
  },
  {
    version: "v282",
    date: "2026-11-04",
    key: "release_v282",
    text: "Checkers: in the settings you can now choose German rules, with kings that move and capture any distance and men that also capture backward. English rules stay the default."
  },
  {
    version: "v281",
    date: "2026-11-03",
    key: "release_v281",
    text: "Dot Picture is now among the children's games. Bingo shows the called number large and on its own again, without a figure beside it."
  },
  {
    version: "v280",
    date: "2026-11-02",
    key: "release_v280",
    text: "Bingo now runs from 1 to 90, each number next to a person of that age. Maze: two or three ways leave the start, start and goal can be anywhere, and a new game with several figures. Japanese: own names instead of trademarked puzzle names."
  },
  {
    version: "v279",
    date: "2026-11-01",
    key: "release_v279",
    text: "Steckwürfeln shows the last roll and the computers' rolls; Bingo shows the computers' cards; Dot Picture no longer flickers, and you can draw the line with your finger."
  },
  {
    version: "v278",
    date: "2026-10-31",
    key: "release_v278",
    text: "Sternjagd: the computers now move one at a time - tap Continue for the next one; a dashed ring shows where the computer went."
  },
  {
    version: "v277",
    date: "2026-10-28",
    key: "release_v277",
    text: "Blocked Path: when the computer begins, the Continue button is now as big as the other buttons."
  },
  {
    version: "v276",
    date: "2026-10-28",
    key: "release_v276",
    text: "Fixes: Resign against the computer now always counts as your loss, also while the computer is still thinking. Undo right after the computer's first move lets it move again instead of stopping the game. Nim keeps rule, heaps and who starts after a reload. Backgammon for two asks about a double with buttons on the page. Bigger buttons and footer links; the report link now also names browser and screen size."
  },
  {
    version: "v275",
    date: "2026-10-27",
    key: "release_v275",
    text: "Go: above the board you now always see which color you play and why. Black or White stays as you chose it, also after a new game or a reload. Fixed: after reloading a game against the computer, New game started a game for two players."
  },
  {
    version: "v274",
    date: "2026-10-27",
    key: "release_v274",
    text: "Go: board size and your color (Black, White or Random) are now chosen right under the board. Forest Village has its own card names; a game saved before this version starts anew."
  },
  {
    version: "v273",
    date: "2026-10-27",
    key: "release_v273",
    text: "Card Duel has new rules: the Warden now takes 1 damage off every hit on its own mage, and creatures no longer have effects when played; drawing and direct damage come only from spells. A game saved under the old rules starts anew."
  },
  {
    version: "v272",
    date: "2026-10-27",
    key: "release_v272",
    text: "Who Took the Cake? has new rules: fewer animals, and the cake lies fixed on the floor plan. In Card Tactics each side now plays only its own cards. A game saved under the old rules starts anew."
  },
  {
    version: "v271",
    date: "2026-10-27",
    key: "release_v271",
    text: "Devilish Seven: new cards Wild Chain to choose (numbers up to 14, Link and Mirror, play to 250 or 500) and clearer messages for Bridge and Pass. Arrows is now Glide Lanes and counts misses instead of hearts; Fleet Battle is now Admiral's Grid, and Which One Is Different? is Find the Misfit."
  },
  {
    version: "v270",
    date: "2026-10-27",
    key: "release_v270",
    text: "Forest Village and Fairy-Tale Villains have new rules of their own; in Fairy-Tale Villains the heroes now turn up from the deck. A game saved under the old rules starts anew."
  },
  {
    version: "v269",
    date: "2026-10-27",
    key: "release_v269",
    text: "Lucky Chain is called Devilish Seven again; the rules stay the same. Animal Yatzy is now called Critter Roll. Rummy says more clearly that a card taken from the table cannot be added to a meld on the table. Bigger buttons in the result window; after a round no raw placeholder shows any more."
  },
  {
    version: "v268",
    date: "2026-10-27",
    key: "release_v268",
    text: "Zoo Toss has new rules of its own. A game saved under the old rules starts anew."
  },
  {
    version: "v267",
    date: "2026-10-26",
    key: "release_v267",
    text: "Devilish Seven is now Lucky Chain, with its own rules: numbers 1 to 10, a bonus for numbers in a row, six new special cards and targets of 60, 90 or 120 points. A game saved under the old rules starts anew."
  },
  {
    version: "v266",
    date: "2026-10-26",
    key: "release_v266",
    text: "Sternjagd: with 2 players the second player has two turns in a row the first time; you can switch this off. 15 more history pages checked and corrected."
  },
  {
    version: "v265",
    date: "2026-10-25",
    key: "release_v265",
    text: "Blocked Path: choose few, normal or many blocks. Small buttons are now big enough to tap, and three more games have a large board. Picture help for War and Pairs. Sternjagd names who starts. Ludo texts and 15 history pages checked and corrected."
  },
  {
    version: "v264",
    date: "2026-10-25",
    key: "release_v264",
    text: "Ludo: a board for 6 players. Blocked Path: a quick board with rest fields, and up to 6 players. Hex: Black and White with a clear colour choice. Picture help for Link the Pairs, Old Maid and Snakes and Ladders. Licence notes, privacy policy and three history pages updated."
  },
  {
    version: "v263",
    date: "2026-10-25",
    key: "release_v263",
    text: "The dice race game with blocks on the paths has a new name: “Blocked Path”. Rules, saved games and statistics stay the same."
  },
  {
    version: "v262",
    date: "2026-10-25",
    key: "release_v262",
    text: "Minesweeper: the clock stays hidden unless you switch on “Show time”, and too many flags are named clearly. Hex: new swap rule (on by default). Domino: the stock button is always shown and big enough to tap. Chess: a note that the online mode needs internet and a Lichess account."
  },
  {
    version: "v261",
    date: "2026-10-24",
    key: "release_v261",
    text: "Rummy: a joker that fits at both ends of a run now goes where you choose, and there are two new options - Hand-Rommé (lay out all cards at once, the others' penalty points count double) and knocking on a discarded card against two or three computers."
  },
  {
    version: "v260",
    date: "2026-10-22",
    key: "release_v260",
    text: "Every game now has a link “Report an idea or bug” at the bottom that opens your email program with game, version and language filled in. In Rummy the note on swapping a joker now names the house rule."
  },
  {
    version: "v259",
    date: "2026-10-21",
    key: "release_v259",
    text: "Sudoku and Killer Sudoku start and make new puzzles faster on slow e-readers, and pages no longer show English text for a moment before your language."
  },
  {
    version: "v258",
    date: "2026-10-20",
    key: "release_v258",
    text: "On a browser that is too old for PaperGames (for example the older Kindle browser), every page now shows a short note instead of a broken or blank page."
  },
  {
    version: "v257",
    date: "2026-10-19",
    key: "release_v257",
    text: "Home page title and description now name Kindle, Kobo, Tolino and Boox (search results and link previews)."
  },
  {
    version: "v256",
    date: "2026-10-19",
    key: "release_v256",
    text: "Offline: when the internet drops during an update, the old version now stays complete and keeps working, and the home page says in plain words what is missing and what to do."
  },
  {
    version: "v255",
    date: "2026-10-19",
    key: "release_v255",
    text: "Forest Village: the game description and the rules now name clay, seeds and feathers and the Clearing everywhere."
  },
  {
    version: "v254",
    date: "2026-10-18",
    key: "release_v254",
    text: "The license changed: PaperGames may now be used for noncommercial purposes only (PolyForm Noncommercial 1.0.0). Nothing changes for playing."
  },
  {
    version: "v253",
    date: "2026-10-17",
    key: "release_v253",
    text: "Zoo Toss: you now put the paws on the card yourself, and after the computer's turn you see its card, dice and paws and tap Next."
  },
  {
    version: "v252",
    date: "2026-10-17",
    key: "release_v252",
    text: "Bingo, Steckwürfeln, Klappenkasten, Zoo Toss and Pasture Friends now explain themselves with pictures, Zoo Toss has a beginner level, and the cake board names its rooms with numbers and has larger squares."
  },
  {
    version: "v251",
    date: "2026-10-17",
    key: "release_v251",
    text: "New game: Zoo Toss. Pasture Friends now explains itself with pictures, Schwimmen shows the right player's turn, the Kleeberg board is no longer cut off, and link previews show no game count."
  },
  {
    version: "v250",
    date: "2026-10-17",
    key: "release_v250",
    text: "In Steckwürfeln you can tap the holes, Klappenkasten shows what the computer closed, and Bingo allows up to four computer opponents. Durak and Skat buttons work again."
  },
  {
    version: "v249",
    date: "2026-10-17",
    key: "release_v249",
    text: "Pages load faster because they need less data. New games: Kleeberg and Pasture Friends."
  },
  {
    version: "v248",
    date: "2026-10-17",
    key: "release_v248",
    text: "Seven new games (Bingo, three dice games and three children's puzzles), a new hardest level in Arrows, a hint button in Cat Places, better search and a Card Games page."
  },
  {
    version: "v247",
    date: "2026-10-16",
    key: "release_v247",
    text: "All games use the same names and status texts (Against the computer, Two players, one device, New game, Your turn); every game page has a Home button; Undo takes back your move and the computer's answer in 32 games."
  },
  {
    version: "v246",
    date: "2026-10-16",
    key: "release_v246",
    text: "Game cards on all category pages are big tap targets; the kids page shows every kids game on one page with large icons; Large board makes tiny boards easier to tap; Cake is no longer listed as a kids game."
  },
  {
    version: "v245",
    date: "2026-10-16",
    key: "release_v245",
    text: "Game pages have a one-row header and no site navigation; Settings moved into the menu; the control panel closes after the start, so more boards fit on the screen."
  },
  {
    version: "v244",
    date: "2026-10-16",
    key: "release_v244",
    text: "Games open ready to play; the result window offers Play again; New game stays next to the board; Chess has its own two-player button."
  },
  {
    version: "v243",
    date: "2026-10-16",
    key: "release_v243",
    text: "Offline storage reloads less; Arabic spacing is fixed, active buttons are black, Shuffle asks first, and rules pages have a back link at the top."
  },
  {
    version: "v242",
    date: "2026-10-15",
    key: "release_v242",
    text: "The game has a new name and address; old addresses now redirect."
  },
  {
    version: "v241",
    date: "2026-10-15",
    key: "release_v241",
    text: "Forest Village has new rules, a renamed game, and revised descriptions; old Forest Village saves are discarded."
  },
  {
    version: "v240",
    date: "2026-10-15",
    key: "release_v240",
    text: "Game names have changed in all 12 languages."
  },
  {
    version: "v239",
    date: "2026-10-15",
    key: "release_v239",
    text: "Removed protected game names from rules and history page descriptions."
  },
  {
    version: "v238",
    date: "2026-10-15",
    key: "release_v238",
    text: "Quick rules now match the selected cake theme and picture search mode."
  },
  {
    version: "v237",
    date: "2026-10-12",
    key: "release_v237",
    text: "New Games now shows the 10 newest games."
  },
  {
    version: "v236",
    date: "2026-10-12",
    key: "release_v236",
    text: "Picture search with bathroom, cellar and bedroom; Who Took the Cake? with five more rooms and seven new pieces of furniture."
  },
  {
    version: "v235",
    date: "2026-10-12",
    key: "release_v235",
    text: "Picture search with nine rooms and over 40 new drawings; Who Took the Cake? with a family and with children and a treasure."
  },
  {
    version: "v234",
    date: "2026-10-12",
    key: "release_v234",
    text: "Tangram has a new level, Outline only, with 29 new figures."
  },
  {
    version: "v233",
    date: "2026-10-12",
    key: "release_v233",
    text: "Arrows on Hard: gliding arrows, 11 × 11 squares, and a new Master level with three hearts."
  },
  {
    version: "v232",
    date: "2026-10-12",
    key: "release_v232",
    text: "Move suggestions can be switched off in the Settings, and “Who Took the Cake?” has three new themes."
  },
  {
    version: "v231",
    date: "2026-10-12",
    key: "release_v231",
    text: "Spot the Difference has a new mode: picture search."
  },
  {
    version: "v230",
    date: "2026-10-12",
    key: "release_v230",
    text: "Card Duel: every card has a picture now."
  },
  {
    version: "v229",
    date: "2026-10-12",
    key: "release_v229",
    text: "The home page is shorter now; the categories have pages of their own."
  },
  {
    version: "v228",
    date: "2026-10-12",
    key: "release_v228",
    text: "A small link in the footer of the home page leads to Quillwild, a new project in progress."
  },
  {
    version: "v227",
    date: "2026-10-12",
    key: "release_v227",
    text: "Adventure Book: a role-playing game for one – create a hero and explore a cave, a tower or a forest."
  },
  {
    version: "v226",
    date: "2026-10-12",
    key: "release_v226",
    text: "New: Forest Village, a card game with squirrels for 1 to 4 players."
  },
  {
    version: "v225",
    date: "2026-10-11",
    key: "release_v225",
    text: "Fairy-Tale Villains: six villains from the Grimms' tales with goals of their own, for 2 to 4 players."
  },
  {
    version: "v224",
    date: "2026-10-11",
    key: "release_v224",
    text: "Card Duel: four decks of equal strength, against the computer or with two players on one device."
  },
  {
    version: "v223",
    date: "2026-10-11",
    key: "release_v223",
    text: "Saving for offline use is more robust, games are grouped into families, Domino has the variant “Triangles”, and “Who Took the Cake?” has the theme “Cats and fish” and gives more hints."
  }
];

if (typeof module !== "undefined" && module.exports) {
  module.exports = RELEASE_NOTES;
}
