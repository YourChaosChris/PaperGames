// games-catalog.js
// Single source of truth for every game's card data (name/description i18n
// keys plus their English fallback text, category, icon markup, and whether
// it's in the home page's curated "Popular Games" set) - shared by
// index.html's home-app.js (the Favorites section) and games.html's
// games-app.js (the full searchable/sortable list), so a new game only
// needs adding here once instead of duplicated across pages.
//
// `added` is when a game was published: "YYYY-MM-DDTHH:MM" (the time of
// the commit that brought it, so games of the same day keep the order in
// which they came; the original collection has the date only). The home page's
// "New Games" section (home-app.js) shows the newest games from the last
// 60 days, and games.html can sort by it - so a new game MUST get its
// `added` date here too, or it never shows up as new. The original
// collection shares one placeholder date well outside that window.
//
// `kids: true` marks a children's game on top of its category. `kidsPlay`
// is where the kids page's one-tap link leads (Mau Mau opens with animal
// cards). `noRead: true` adds the visual sign for games playable without
// reading sentence instructions or clues. Checked against each app's play
// flow: fourinarow, lightswitch, ludo, maumau, tictactoe, pairs,
// animalsudoku, shapesort, linkpairs, oldmaid, war, snakesladders,
// blockers, tenpairs and differences. Cake is deliberately excluded: its
// sentence clues and small room labels require reading.
//
// `family` groups games that have their own pages but are closely related
// (same roots, same material or the same kind of puzzle), for example
// Sudoku, Killer Sudoku and Animal Sudoku. games.html filters by it, every
// card of a family names it, and each game page lists the other members
// under "Related games" (game-switcher.js keeps the same family per slug;
// tests/game-families.js checks both agree). Games without relatives get
// no `family`; every family has at least two games. GAME_FAMILIES below
// is the order of the filter, its names are the i18n keys family_<id>.
//
// The basic rule for new ideas: first check whether the game, or something
// very close to it, already exists (all games, their rules and modes). A
// variant - same basic rules or same material - gets NO entry of its own
// but a "Variant" or "Theme" choice in the existing game (like the themes
// of Pairs, or 17 and 4 in Blackjack), and that game's description names
// it. Only a genuinely new game gets its own pages and an entry here.

const GAME_FAMILIES = ["chess", "draughts", "tafl", "hunt", "halma", "inarow", "ancientrace", "dicerace", "dicegames", "sudoku", "latin", "math", "tiling", "rings", "patience", "rummy", "tricks", "casino", "picturelogic"];

const GAMES_CATALOG = [
  {
    slug: "bingo", category: "party", nameKey: "game_bingo", nameText: "Bingo",
    descKey: "home_bingo_desc", descText: "Number and picture bingo for children and families, with printable cards and no time pressure.",
    popular: false, kids: true, noRead: true, added: "2026-10-16T09:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\"/><path d=\"M9 3v18M15 3v18M3 9h18M3 15h18\"/><circle cx=\"9\" cy=\"9\" r=\"2\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "chess",
    category: "strategy",
    family: "chess",
    nameKey: "game_chess",
    nameText: "Chess",
    descKey: "home_chess_desc",
    descText: "The classic game. Local 2-player, vs. the built-in engine, or online via Lichess.",
    popular: true,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 45 45\"><g fill=\"none\" fill-rule=\"evenodd\" stroke=\"#000\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.5\"><path fill=\"#000\" d=\"M22 10c10.5 1 16.5 8 16 29H15c0-9 10-6.5 8-21\"/><path fill=\"#000\" d=\"M24 18c.38 2.91-5.55 7.37-8 9-3 2-2.82 4.34-5 4-1.04-.94 1.41-3.04 0-3-1 0 .19 1.23-1 2-1 0-4 1-4-4 0-2 6-12 6-12s1.89-1.9 2-3.5c-.73-1-.5-2-.5-3 1-1 3 2.5 3 2.5h2s.78-2 2.5-3c1 0 1 3 1 3\"/><path fill=\"#ececec\" stroke=\"#ececec\" d=\"M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 1 1 1 0m5.43-9.75a.5 1.5 30 1 1-.86-.5.5 1.5 30 1 1 .86.5\"/><path fill=\"#ececec\" stroke=\"none\" d=\"m24.55 10.4-.45 1.45.5.15c3.15 1 5.65 2.49 7.9 6.75S35.75 29.06 35.25 39l-.05.5h2.25l.05-.5c.5-10.06-.88-16.85-3.25-21.34s-5.79-6.64-9.19-7.16z\"/></g></svg></span>"
  },
  {
    slug: "checkers",
    category: "strategy",
    family: "draughts",
    nameKey: "game_checkers",
    nameText: "Checkers",
    descKey: "home_checkers_desc",
    descText: "The classic jump-and-capture game. Local 2-player or vs. the built-in engine, three difficulty levels.",
    popular: true,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"12\" cy=\"12\" r=\"5.5\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "xiangqi",
    category: "strategy",
    family: "chess",
    nameKey: "game_xiangqi_short",
    nameText: "Xiangqi",
    descKey: "home_xiangqi_desc",
    descText: "Chinese chess: generals, elephants, cannons and more on a 9x10 grid. Local 2-player or vs. the built-in engine, with a toggle between classic characters and Western-style symbols.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><circle cx=\"12\" cy=\"12\" r=\"5.5\"/><path d=\"M12 8.5V15.5M9 12H15\"/></svg></span>"
  },
  {
    slug: "shogi",
    category: "strategy",
    family: "chess",
    nameKey: "game_shogi",
    nameText: "Shogi",
    descKey: "home_shogi_desc",
    descText: "Japanese chess, where captured pieces switch sides and rejoin the battle. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.5L18 5.5L20.5 21.5H3.5L6 5.5Z\"/><path d=\"M9 11H15M9 15.5H15\"/></svg></span>"
  },
  {
    slug: "cardtactics",
    category: "strategy",
    nameKey: "game_card_tactics",
    nameText: "Card Tactics",
    descKey: "home_card_tactics_desc",
    descText: "Race your stones across the board - each side plays its own move cards, three open, the rest face down.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"5\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"2\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"8.5\" cy=\"8\" r=\"1.5\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"15.5\" cy=\"8\" r=\"1.5\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"17\" r=\"1.5\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "hnefatafl",
    category: "strategy",
    family: "tafl",
    nameKey: "game_hnefatafl",
    nameText: "Hnefatafl (Viking Chess)",
    descKey: "home_hnefatafl_desc",
    descText: "An asymmetric Norse game: the king must escape, the attackers must trap him.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M7 16.5V9L9.5 11.5L12 7.5L14.5 11.5L17 9V16.5Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "go",
    category: "strategy",
    nameKey: "game_go",
    nameText: "Go",
    descKey: "home_go_desc",
    descText: "The ancient territory game. Local 2-player or vs. the built-in engine, three board sizes, three difficulty levels.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 8H21.5M2.5 16H21.5M8 2.5V21.5M16 2.5V21.5\"/><circle cx=\"8\" cy=\"8\" r=\"4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16\" cy=\"16\" r=\"4\" fill=\"#fff\"/></svg></span>"
  },
  {
    slug: "reversi",
    category: "strategy",
    nameKey: "game_reversi",
    nameText: "Reversi",
    descKey: "home_reversi_desc",
    descText: "Flip the board's colour by flanking your opponent's discs. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9.5\"/><path d=\"M12 2.5A9.5 9.5 0 0 1 12 21.5Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "fourinarow",
    category: "strategy",
    family: "inarow",
    nameKey: "game_four_in_a_row",
    nameText: "Four in a Row",
    descKey: "home_four_in_a_row_desc",
    descText: "Drop discs to make a line of four before your opponent does. Local 2-player or vs. the built-in engine.",
    popular: false,
    kids: true,
    noRead: true,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\" rx=\"2\"/><circle cx=\"7\" cy=\"17\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"10.3\" cy=\"13.7\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"13.7\" cy=\"10.3\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"17\" cy=\"7\" r=\"2\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "gomoku",
    category: "strategy",
    family: "inarow",
    nameKey: "game_gomoku",
    nameText: "Gomoku",
    descKey: "home_gomoku_desc",
    descText: "Get five stones in a row first, on a Go-sized board. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 12H21.5M7 2.5V21.5M17 2.5V21.5\"/><circle cx=\"4\" cy=\"20\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"8\" cy=\"16\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16\" cy=\"8\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"20\" cy=\"4\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "hex",
    category: "strategy",
    nameKey: "game_hex",
    nameText: "Hex",
    descKey: "home_hex_desc",
    descText: "Connect your two sides of a hexagonal board before your opponent connects theirs.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.5L20.5 7.25V16.75L12 21.5L3.5 16.75V7.25Z\"/><path d=\"M12 8L15.5 10V14L12 16L8.5 14V10Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "morris",
    category: "strategy",
    nameKey: "game_morris",
    nameText: "Morris",
    descKey: "home_morris_desc",
    descText: "A centuries-old strategy game of placing and sliding pieces to form mills. Local 2-player or vs. the built-in engine, with the classic flying endgame rule.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><rect x=\"7.5\" y=\"7.5\" width=\"9\" height=\"9\"/><path d=\"M12 2.5V7.5M12 16.5V21.5M2.5 12H7.5M16.5 12H21.5\"/><circle cx=\"12\" cy=\"2.5\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"21.5\" cy=\"12\" r=\"2\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "wallmaze",
    category: "strategy",
    nameKey: "game_wall_maze",
    nameText: "Wall Maze",
    descKey: "home_wall_maze_desc",
    descText: "Race to the far side of the board while building walls to block your opponent.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><rect x=\"8\" y=\"10.25\" width=\"13.5\" height=\"3.5\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"17\" r=\"2.5\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "halma",
    category: "strategy",
    family: "halma",
    nameKey: "game_halma",
    nameText: "Halma",
    descKey: "home_halma_desc",
    descText: "Race all your pieces across the board into your opponent's starting camp.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><circle cx=\"7\" cy=\"7\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"7\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"7\" cy=\"12\" r=\"2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"17\" cy=\"17\" r=\"2\"/></svg></span>"
  },
  {
    slug: "sternhalma",
    category: "strategy",
    family: "halma",
    nameKey: "game_sternhalma",
    nameText: "Chinese Checkers",
    descKey: "home_sternhalma_desc",
    descText: "Race all ten of your marbles across the star-shaped board into the point opposite yours.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M12 2.5L14.75 7.25H20.25L17.5 12L20.25 16.75H14.75L12 21.5L9.25 16.75H3.75L6.5 12L3.75 7.25H9.25Z\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "dotsandboxes",
    category: "strategy",
    nameKey: "game_dotsandboxes",
    nameText: "Dots and Boxes",
    descKey: "home_dotsandboxes_desc",
    descText: "Draw lines between dots to complete boxes and claim them - whoever completes a box goes again. Play on 4 × 4, 5 × 5, 6 × 6 or 8 × 8 boxes, local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 4H12V12H4Z\" fill=\"#141413\"/><path d=\"M12 4H20M12 12H20M4 12V20\"/><circle cx=\"4\" cy=\"4\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"4\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"20\" cy=\"4\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"4\" cy=\"12\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"4\" cy=\"20\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"20\" cy=\"20\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "amazons",
    category: "strategy",
    nameKey: "game_amazons",
    nameText: "Amazons",
    descKey: "home_amazons_desc",
    descText: "Move a queen-like amazon, then shoot a permanent arrow from its new square to slowly wall off the board.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3.5 20.5L15 9M15 9H10M15 9V14\"/><rect x=\"15\" y=\"15\" width=\"6\" height=\"6\" fill=\"#141413\" stroke=\"none\"/><path d=\"M13 3.5L15 6.5L17 4L19 6.5L21 3.5V8H13Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "backgammon",
    category: "race",
    family: "ancientrace",
    nameKey: "game_backgammon",
    nameText: "Backgammon",
    descKey: "home_backgammon_desc",
    descText: "The classic dice race game. Local 2-player or vs. the built-in engine, with the bar, bearing off, and blot-hitting.",
    popular: true,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 2.5L7 12L11 2.5M13 21.5L17 12L21 21.5\"/><circle cx=\"7\" cy=\"18\" r=\"3\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"17\" cy=\"6\" r=\"3\"/></svg></span>"
  },
  {
    slug: "ur",
    category: "race",
    family: "ancientrace",
    nameKey: "game_ur",
    nameText: "Ur",
    descKey: "home_ur_desc",
    descText: "A 4,600-year-old race game rediscovered from ancient Mesopotamia. Local 2-player or vs. the built-in engine, with rosette squares and capture-by-landing.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><circle cx=\"12\" cy=\"12\" r=\"5\"/><path d=\"M12 5V19M5 12H19\" stroke-width=\"2\"/><path d=\"M12 9.5L14.5 12L12 14.5L9.5 12Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "senet",
    category: "race",
    family: "ancientrace",
    nameKey: "game_senet",
    nameText: "Senet",
    descKey: "home_senet_desc",
    descText: "One of the oldest known board games, from ancient Egypt. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"5.5\" width=\"19\" height=\"13\"/><path d=\"M2.5 12H21.5M8.83 5.5V18.5M15.17 5.5V18.5\"/><path d=\"M5.6 7.2L7.2 10.3H4Z\" fill=\"#141413\"/><circle cx=\"18.3\" cy=\"15.2\" r=\"1.7\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "mancala",
    category: "race",
    nameKey: "game_mancala",
    nameText: "Mancala",
    descKey: "home_mancala_desc",
    descText: "One of the world's oldest game families: sow seeds around the board to fill your own store. Local 2-player or vs. the built-in engine, with captures and extra turns.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"6\" width=\"20\" height=\"12\" rx=\"6\"/><circle cx=\"8\" cy=\"10\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"10\" r=\"1.6\"/><circle cx=\"16\" cy=\"10\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"8\" cy=\"14\" r=\"1.6\"/><circle cx=\"12\" cy=\"14\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16\" cy=\"14\" r=\"1.6\"/></svg></span>"
  },
  {
    slug: "yatzy",
    category: "race",
    family: "dicegames",
    nameKey: "game_yatzy",
    nameText: "Yatzy",
    descKey: "home_yatzy_desc",
    descText: "The classic 5-dice scoring game. Roll up to three times a turn, hold the dice you want to keep, and fill in all 15 categories on the scoresheet for the highest total.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"3\"/><circle cx=\"8\" cy=\"8\" r=\"1.7\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16\" cy=\"8\" r=\"1.7\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.7\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"8\" cy=\"16\" r=\"1.7\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16\" cy=\"16\" r=\"1.7\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "sudoku",
    category: "puzzles",
    family: "sudoku",
    nameKey: "game_sudoku",
    nameText: "Sudoku",
    descKey: "home_sudoku_desc",
    descText: "Fill a 9x9 grid with digits so every row, column and 3x3 box contains 1-9 exactly once. Freshly generated with a unique solution, in three difficulty levels.",
    popular: true,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M8.83 2.5V21.5M15.17 2.5V21.5M2.5 8.83H21.5M2.5 15.17H21.5\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "minesweeper",
    category: "puzzles",
    nameKey: "game_minesweeper",
    nameText: "Minesweeper",
    descKey: "home_minesweeper_desc",
    descText: "Uncover every safe square using the number clues, without triggering a hidden mine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"5.5\" fill=\"#141413\" stroke=\"none\"/><path d=\"M12 2.5V6.5M12 17.5V21.5M2.5 12H6.5M17.5 12H21.5M5.3 5.3L8.1 8.1M15.9 15.9L18.7 18.7M18.7 5.3L15.9 8.1M8.1 15.9L5.3 18.7\"/></svg></span>"
  },
  {
    slug: "twenty48",
    category: "puzzles",
    nameKey: "game_2048",
    nameText: "2048",
    descKey: "home_2048_desc",
    descText: "Slide and merge numbered tiles to reach 2048 before the board fills up. Keep playing afterward to push your best score even higher.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"8.5\" height=\"8.5\" rx=\"1.5\"/><rect x=\"13\" y=\"2.5\" width=\"8.5\" height=\"8.5\" rx=\"1.5\"/><rect x=\"2.5\" y=\"13\" width=\"8.5\" height=\"8.5\" rx=\"1.5\"/><rect x=\"13\" y=\"13\" width=\"8.5\" height=\"8.5\" rx=\"1.5\"/><rect x=\"15.5\" y=\"15.5\" width=\"3.5\" height=\"3.5\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "freecell",
    category: "puzzles",
    family: "patience",
    nameKey: "game_freecell",
    nameText: "Four Cells Patience",
    descKey: "home_freecell_desc",
    descText: "The classic card solitaire where nearly every deal can be won with the right moves. Full supermoves and a one-click collect to the foundations.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"4\" width=\"11\" height=\"16\" rx=\"1.5\"/><rect x=\"10.5\" y=\"6\" width=\"11\" height=\"16\" rx=\"1.5\" fill=\"#fff\"/><path d=\"M16 9.5C14 12 12.5 13 12.5 14.6C12.5 16 14.5 16.6 16 15.2C17.5 16.6 19.5 16 19.5 14.6C19.5 13 18 12 16 9.5Z\" fill=\"#141413\" stroke=\"none\"/><path d=\"M16 15V18.5\"/></svg></span>"
  },
  {
    slug: "mahjong",
    category: "puzzles",
    nameKey: "game_mahjong_solitaire",
    nameText: "Mahjong Solitaire",
    descKey: "home_mahjong_solitaire_desc",
    descText: "Clear the layered tile layout by matching identical pairs. Every deal is generated to always have a solution.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"5.5\" width=\"12\" height=\"16\" rx=\"2\"/><rect x=\"8.5\" y=\"2.5\" width=\"13\" height=\"16\" rx=\"2\" fill=\"#fff\"/><circle cx=\"15\" cy=\"10.5\" r=\"3.5\"/><circle cx=\"15\" cy=\"10.5\" r=\"1.2\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "nonogram",
    category: "puzzles",
    nameKey: "game_nonograms",
    nameText: "Nonograms",
    descKey: "home_nonograms_desc",
    descText: "Use row and column number clues to reveal a hidden picture, one cell at a time. A fresh, uniquely-solvable puzzle in three sizes.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"8.5\" y=\"8.5\" width=\"13\" height=\"13\"/><path d=\"M15 8.5V21.5M8.5 15H21.5\" stroke-width=\"2\"/><rect x=\"8.5\" y=\"8.5\" width=\"6.5\" height=\"6.5\" fill=\"#141413\" stroke=\"none\"/><rect x=\"15\" y=\"15\" width=\"6.5\" height=\"6.5\" fill=\"#141413\" stroke=\"none\"/><path d=\"M3 11.75H5.5M3 18.25H5.5M11.75 3V5.5M18.25 3V5.5\"/></svg></span>"
  },
  {
    slug: "pegsolitaire",
    category: "puzzles",
    nameKey: "game_peg_solitaire",
    nameText: "Peg Solitaire",
    descKey: "home_peg_solitaire_desc",
    descText: "Jump pegs over each other until only one remains - on the English cross or one of several other boards, from a 6x6 square to Wiegleb's 45-hole cross.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 2.5H15.5V8.5H21.5V15.5H15.5V21.5H8.5V15.5H2.5V8.5H8.5Z\"/><circle cx=\"12\" cy=\"6\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"6\" cy=\"12\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"18\" cy=\"12\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"18\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"12\" r=\"1.4\"/></svg></span>"
  },
  {
    slug: "lightswitch",
    category: "puzzles",
    nameKey: "game_lightswitch",
    nameText: "Light Switch",
    descKey: "home_lightswitch_desc",
    descText: "Press a cell to toggle it and its neighbors on and off. Turn off every light to win - every puzzle is generated to always have a solution.",
    popular: false,
    kids: true,
    added: "2026-07-01",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M8.5 15.5C6.5 14 5.5 12 5.5 10A6.5 6.5 0 0 1 18.5 10C18.5 12 17.5 14 15.5 15.5V17.5H8.5Z\"/><path d=\"M9.5 20.5H14.5\"/><path d=\"M10.5 12L12 9.5L13.5 12\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "bullsandcows",
    category: "puzzles",
    nameKey: "game_bullsandcows",
    nameText: "Bulls and Cows",
    descKey: "home_bullsandcows_desc",
    descText: "Crack a hidden 4-shape code within a limited number of guesses, using black and white peg feedback. Repeats may be allowed, depending on the difficulty.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"7\" width=\"19\" height=\"10\" rx=\"2\"/><circle cx=\"6.5\" cy=\"12\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"10.2\" cy=\"12\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"13.8\" cy=\"12\" r=\"1.8\"/><circle cx=\"17.5\" cy=\"12\" r=\"1.8\"/></svg></span>"
  },
  {
    slug: "klondike",
    category: "puzzles",
    family: "patience",
    nameKey: "game_klondike",
    nameText: "Klondike",
    descKey: "home_klondike_desc",
    descText: "The best-known patience game: seven tableau columns, four foundations, and a stock pile to work through, with no redeal limit.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"11\" height=\"15\" rx=\"1.5\"/><rect x=\"6.5\" y=\"5\" width=\"11\" height=\"15\" rx=\"1.5\" fill=\"#fff\"/><rect x=\"10.5\" y=\"7.5\" width=\"11\" height=\"14\" rx=\"1.5\" fill=\"#fff\"/><path d=\"M16 11L18.5 14.5L16 18L13.5 14.5Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "spidersolitaire",
    category: "puzzles",
    family: "patience",
    nameKey: "game_spidersolitaire",
    nameText: "Spider Solitaire",
    descKey: "home_spidersolitaire_desc",
    descText: "Two decks, ten tableau columns, no foundations - build same-suit King-to-Ace runs to clear them. Choose 1, 2, or 4 suits for an easier or harder deal.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><ellipse cx=\"12\" cy=\"13\" rx=\"3.5\" ry=\"4.5\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"7\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><path d=\"M8.5 11L3 7.5M8.5 13L2.5 13M8.5 15L3.5 19M15.5 11L21 7.5M15.5 13L21.5 13M15.5 15L20.5 19\"/></svg></span>"
  },
  {
    slug: "kakuro",
    category: "puzzles",
    family: "math",
    nameKey: "game_kakuro",
    nameText: "Cross Sums",
    descKey: "home_kakuro_desc",
    descText: "Fill white cells with digits 1-9 so every run sums to its clue, with no digit repeated within a run. Freshly generated, in three difficulty levels.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M12 2.5V21.5M2.5 12H21.5\"/><path d=\"M2.5 2.5H12V12H2.5Z\" fill=\"#141413\"/><path d=\"M3.5 3.5L11 11\" stroke=\"#fff\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "fanorona",
    category: "strategy",
    family: "draughts",
    nameKey: "game_fanorona",
    nameText: "Fanorona",
    descKey: "home_fanorona_desc",
    descText: "Madagascar's national board game: slide pieces along a 5x9 grid of lines to capture by approach or withdrawal. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"6\" width=\"19\" height=\"12\"/><path d=\"M2.5 12H21.5M8.83 6V18M15.17 6V18M2.5 6L8.83 12L2.5 18M8.83 12L15.17 6M8.83 12L15.17 18M15.17 6L21.5 12L15.17 18\"/></svg></span>"
  },
  {
    slug: "baghchal",
    category: "strategy",
    family: "hunt",
    nameKey: "game_baghchal",
    nameText: "Bagh-Chal",
    descKey: "home_baghchal_desc",
    descText: "Nepal's traditional hunt game: 4 tigers vs. 20 goats on an alquerque-style 5x5 board of lines. Local 2-player or vs. the built-in engine, playing either side.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\"/><path d=\"M4 4L20 20M20 4L4 20M12 4V20M4 12H20\"/><path d=\"M4 8L1 2H7Z\" fill=\"#141413\"/><path d=\"M20 22L17 16H23Z\" fill=\"#141413\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\" fill=\"#fff\"/></svg></span>"
  },
  {
    slug: "tablut",
    category: "strategy",
    family: "tafl",
    nameKey: "game_tablut",
    nameText: "Tablut",
    descKey: "home_tablut_desc",
    descText: "The largest and best-documented Tafl game: a 9x9 board where the king must reach a corner and the attackers must trap him first.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><rect x=\"8.5\" y=\"8.5\" width=\"7\" height=\"7\" fill=\"#141413\"/><path d=\"M2.5 6.5H6.5V2.5M21.5 17.5H17.5V21.5\"/></svg></span>"
  },
  {
    slug: "marblepush",
    category: "strategy",
    nameKey: "game_marblepush",
    nameText: "Marble Brink",
    descKey: "home_marblepush_desc",
    descText: "Push 6 of your opponent's marbles off the hexagonal board to win. Local 2-player or vs. the built-in engine, with full rules for pushing and for sideways line moves.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 3H17L22 12L17 21H7L2 12Z\"/><circle cx=\"9\" cy=\"12\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"15\" cy=\"12\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"7.5\" r=\"2.2\"/><circle cx=\"12\" cy=\"16.5\" r=\"2.2\"/></svg></span>"
  },
  {
    slug: "pyramidsolitaire",
    category: "puzzles",
    family: "patience",
    nameKey: "game_pyramidsolitaire",
    nameText: "Pyramid Solitaire",
    descKey: "home_pyramidsolitaire_desc",
    descText: "Clear the 28-card pyramid by removing exposed pairs that add up to 13, or a lone King. A stock/waste pile with two redeals to work through.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"9\" y=\"2.5\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"5.5\" y=\"9\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"12.5\" y=\"9\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"2\" y=\"15.5\" width=\"6\" height=\"6\" rx=\"1\" fill=\"#141413\"/><rect x=\"9\" y=\"15.5\" width=\"6\" height=\"6\" rx=\"1\"/><rect x=\"16\" y=\"15.5\" width=\"6\" height=\"6\" rx=\"1\"/></svg></span>"
  },
  {
    slug: "surakarta",
    category: "strategy",
    nameKey: "game_surakarta",
    nameText: "Surakarta",
    descKey: "home_surakarta_desc",
    descText: "The Indonesian looping-track capture game: quiet steps never capture, only a slide that rides one of the board's 4 corner loop tracks does. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"7\" y=\"7\" width=\"10\" height=\"10\"/><path d=\"M12 7V17M7 12H17\"/><path d=\"M12 7A5 5 0 1 0 7 12M12 17A5 5 0 1 0 17 12\"/><circle cx=\"12\" cy=\"12\" r=\"2\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "hashi",
    category: "puzzles",
    nameKey: "game_hashi",
    nameText: "Hashiwokakero",
    descKey: "home_hashi_desc",
    descText: "Connect every numbered island with straight single or double bridges so the whole network joins together and every island's count matches its number. Freshly generated, in three difficulty levels.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"6\" cy=\"6\" r=\"3.5\"/><circle cx=\"18\" cy=\"6\" r=\"3.5\"/><circle cx=\"6\" cy=\"18\" r=\"3.5\" fill=\"#141413\"/><path d=\"M9.5 4.8H14.5M9.5 7.2H14.5M6 9.5V14.5\"/></svg></span>"
  },
  {
    slug: "admiralsgrid",
    category: "strategy",
    nameKey: "game_admiralsgrid",
    nameText: "Admiral's Grid",
    descKey: "home_admiralsgrid_desc",
    descText: "Sink the computer's hidden fleet before it sinks yours - classic grid-guessing naval combat, one shot per turn.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 14H21.5L18.5 20H5.5Z\" fill=\"#141413\"/><path d=\"M8 14V9H14V14M11 9V3.5M11 3.5L16 6.5L11 6.5\"/></svg></span>"
  },
  {
    slug: "skyscrapers",
    category: "puzzles",
    family: "latin",
    nameKey: "game_skyscrapers",
    nameText: "Skyscrapers",
    descKey: "home_skyscrapers_desc",
    descText: "Fill an NxN grid with building heights 1-N so every row and column has each height once, matching how many are visible from the numbered clues around the edge. Freshly generated, in three difficulty levels.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M2.5 21.5H21.5\"/><rect x=\"3.5\" y=\"13\" width=\"4.5\" height=\"8.5\"/><rect x=\"9.75\" y=\"4\" width=\"4.5\" height=\"17.5\" fill=\"#141413\"/><rect x=\"16\" y=\"9\" width=\"4.5\" height=\"12.5\"/></svg></span>"
  },
  {
    slug: "konane",
    category: "strategy",
    family: "draughts",
    nameKey: "game_konane",
    nameText: "Konane",
    descKey: "home_konane_desc",
    descText: "Hawaiian checkers: a full board of alternating stones and orthogonal jump chains, opening with a unique two-stone removal ritual. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"5.5\" cy=\"5.5\" r=\"3\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"5.5\" r=\"2.6\"/><circle cx=\"18.5\" cy=\"5.5\" r=\"3\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"5.5\" cy=\"12\" r=\"2.6\"/><circle cx=\"12\" cy=\"12\" r=\"3\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"18.5\" cy=\"12\" r=\"2.6\"/><circle cx=\"5.5\" cy=\"18.5\" r=\"3\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"18.5\" r=\"2.6\"/><circle cx=\"18.5\" cy=\"18.5\" r=\"3\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "slitherlink",
    category: "puzzles",
    nameKey: "game_slitherlink",
    nameText: "Slitherlink",
    descKey: "home_slitherlink_desc",
    descText: "Draw a single loop between the dots so every numbered cell has exactly that many edges on its sides. Freshly generated, in three difficulty levels.",
    popular: false,
    added: "2026-07-01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M4 4H12V12H20V20H4Z\"/><circle cx=\"20\" cy=\"4\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"20\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"4\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"4\" cy=\"12\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"20\" cy=\"12\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "ludo",
    category: "race",
    family: "dicerace",
    nameKey: "game_ludo",
    nameText: "Ludo",
    descKey: "home_ludo_desc",
    descText: "The classic cross-shaped race game descended from ancient Pachisi. Play one color yourself against computer opponents, or pass the device around in local hotseat: 2-4 players on the classic board, up to 6 on the six-arm board.",
    popular: false,
    kids: true,
    added: "2026-07-01",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><circle cx=\"7.25\" cy=\"7.25\" r=\"2.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16.75\" cy=\"7.25\" r=\"2.2\"/><path d=\"M7.25 14.5L9.8 19.2H4.7Z\" fill=\"#141413\" stroke=\"none\"/><rect x=\"14.6\" y=\"14.6\" width=\"4.3\" height=\"4.3\"/></svg></span>"
  },
  {
    slug: "categories",
    category: "party",
    nameKey: "game_categories",
    nameText: "Categories",
    descKey: "home_categories_desc",
    descText: "The classic pen-and-paper word game, with this device as the game master: it draws the letter, keeps time and adds up the points. For 1-8 players, each with paper and a pen.",
    popular: false,
    added: "2026-09-26T02:27",
    // A letter game needs an alphabet; Chinese has none, so the game is
    // left out of the lists there (its page still works, with pinyin
    // initials).
    hideInLangs: ["zh"],
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"2.5\" width=\"14\" height=\"19\" rx=\"1.5\"/><path d=\"M6.5 7.5H13.5M6.5 11.5H13.5M6.5 15.5H10.5\"/><path d=\"M20.5 9L14 19.5L13 22L15.5 20.5L22 10Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "domino",
    category: "strategy",
    nameKey: "game_domino",
    nameText: "Domino",
    descKey: "home_domino_desc",
    descText: "The classic draw game with a double-six set: match the pips on either open end, draw when you're stuck, and be the first to play your last tile. Against the computer or with 2-4 players on one device. Variants: classic, or triangles with three numbers each.",
    popular: false,
    added: "2026-09-26T11:28",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"6.5\" y=\"2.5\" width=\"11\" height=\"19\" rx=\"2\"/><path d=\"M6.5 12H17.5\"/><circle cx=\"12\" cy=\"7.25\" r=\"1.6\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"9.5\" cy=\"15\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"14.5\" cy=\"18.5\" r=\"1.4\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "maumau",
    category: "party",
    nameKey: "game_maumau",
    nameText: "Mau Mau",
    descKey: "home_maumau_desc",
    descText: "The traditional card game with a 32-card pack: follow suit or rank, use Sevens, Eights, Jacks and Aces to your advantage, and be the first to get rid of your cards. Against the computer or with 2-4 players on one device.",
    popular: false,
    kids: true,
    kidsPlay: "maumau.html?deck=kids",
    added: "2026-09-26T11:28",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"4.5\" width=\"11\" height=\"15\" rx=\"1.5\" transform=\"rotate(-10 8 12)\"/><rect x=\"10\" y=\"3.5\" width=\"11\" height=\"16\" rx=\"1.5\" fill=\"#fff\"/><path d=\"M15.5 7.5L18.5 11.5L15.5 15.5L12.5 11.5Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "calcudoku",
    category: "puzzles",
    family: "math",
    nameKey: "game_calcudoku",
    nameText: "Calcudoku",
    descKey: "home_calcudoku_desc",
    descText: "Fill the grid so every row and column holds each digit once and every cage hits its target with its operation. Sizes 4x4 to 7x7, three difficulty levels.",
    popular: false,
    added: "2026-09-27T21:03",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M10.25 2.5H13.75V13.75H2.5V10.25H10.25Z\" fill=\"#141413\" stroke=\"none\"/><path d=\"M15.5 6.5H19.5M17.5 4.5V8.5M15.5 17.5H19.5\"/></svg></span>"
  },
  {
    slug: "noneighbors",
    category: "puzzles",
    nameKey: "game_numberblocks",
    nameText: "No Neighbors",
    descKey: "home_numberblocks_desc",
    descText: "Fill each region with values 1 to its size. Equal values may never touch, even diagonally. Three difficulty levels; every puzzle has one solution.",
    popular: false,
    added: "2026-09-27T21:03",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M7.08 2.5H10.58V13.42H21.5V16.92H2.5V13.42H7.08Z\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "killersudoku",
    category: "puzzles",
    family: "sudoku",
    nameKey: "game_killersudoku",
    nameText: "Killer Sudoku",
    descKey: "home_killersudoku_desc",
    descText: "Sudoku with almost no givens: dashed cages show sums, and no digit repeats inside a cage. Three difficulty levels, unique solution.",
    popular: false,
    added: "2026-09-27T21:03",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M12 2.5V21.5M2.5 12H21.5\" stroke-width=\"2\"/><rect x=\"5\" y=\"5\" width=\"14\" height=\"4.5\" stroke-dasharray=\"2 1.6\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "schwimmen",
    category: "party",
    nameKey: "game_schwimmen",
    nameText: "Thirty-One",
    descKey: "home_schwimmen_desc",
    descText: "The card game also called Schwimmen or Schnauz: collect 31 in one suit with three cards, swap with the middle and knock at the right moment. 2-6 players or vs. the computer.",
    popular: false,
    added: "2026-09-27T21:48",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"2.5\" width=\"9\" height=\"13\" rx=\"1.5\"/><rect x=\"12\" y=\"2.5\" width=\"9\" height=\"13\" rx=\"1.5\"/><path d=\"M2.5 19C5 17 7 21 9.5 19S14 21 16.5 19S19.5 17.5 21.5 19\"/></svg></span>"
  },
  {
    slug: "durak",
    category: "strategy",
    nameKey: "game_durak",
    nameText: "Durak",
    descKey: "home_durak_desc",
    descText: "The Russian card game with 36 cards: attack, beat with higher cards or trumps, throw in more of the same ranks - and don't be the last one holding cards. 2-4 players or vs. the computer.",
    popular: false,
    added: "2026-09-27T21:48",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"3\" y=\"3.5\" width=\"10\" height=\"14\" rx=\"1.5\"/><rect x=\"11\" y=\"6.5\" width=\"10\" height=\"14\" rx=\"1.5\" transform=\"rotate(20 16 13.5)\" fill=\"#fff\"/><path d=\"M16.3 10L18.6 13.5L16.3 17L14 13.5Z\" fill=\"#141413\" transform=\"rotate(20 16 13.5)\"/></svg></span>"
  },
  {
    slug: "concan",
    category: "strategy",
    family: "rummy",
    nameKey: "game_concan",
    nameText: "Concan",
    descKey: "home_concan_desc",
    descText: "The old Mexican card game at the root of the rummy family: 40 cards, sets and runs, and a discard you must take if you can use it. First to lay out eleven cards wins. 2 players or vs. the computer.",
    popular: false,
    added: "2026-09-27T21:48",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"6\" width=\"6.5\" height=\"10\" rx=\"1\"/><rect x=\"8.75\" y=\"6\" width=\"6.5\" height=\"10\" rx=\"1\"/><rect x=\"15.5\" y=\"6\" width=\"6.5\" height=\"10\" rx=\"1\" fill=\"#141413\"/><path d=\"M2 20H22\"/></svg></span>"
  },
  {
    slug: "doppelkopf",
    category: "strategy",
    family: "tricks",
    nameKey: "game_doppelkopf",
    nameText: "Doppelkopf",
    descKey: "home_doppelkopf_desc",
    descText: "The German trick-taking game for four with 48 cards: the two Queens of Clubs play together, and nobody knows who they are. Normal game with marriage, you vs. three computer players or together on one device.",
    popular: false,
    added: "2026-09-27T22:36",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"12\" height=\"16\" rx=\"1.5\"/><rect x=\"9.5\" y=\"5.5\" width=\"12\" height=\"16\" rx=\"1.5\" fill=\"#fff\"/><circle cx=\"15.5\" cy=\"10.5\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"13.6\" cy=\"13.5\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"17.4\" cy=\"13.5\" r=\"1.8\" fill=\"#141413\" stroke=\"none\"/><path d=\"M15.5 13V17.5\"/></svg></span>"
  },
  {
    slug: "trix",
    category: "strategy",
    family: "tricks",
    nameKey: "game_trix",
    nameText: "Trix",
    descKey: "home_trix_desc",
    descText: "The card game of the Levant for four: four kingdoms of five contracts - avoid the King of Hearts, the Queens, the Diamonds and tricks, then race to empty your hand in Trix. You vs. three computer players or together on one device.",
    popular: false,
    added: "2026-09-27T23:03",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"12\" height=\"16\" rx=\"1.5\"/><rect x=\"9.5\" y=\"5.5\" width=\"12\" height=\"16\" rx=\"1.5\" fill=\"#fff\"/><path d=\"M15.5 17C15.5 17 12.5 14.5 12.5 12.6C12.5 11.4 13.4 10.6 14.3 10.6C14.9 10.6 15.3 10.9 15.5 11.4C15.7 10.9 16.1 10.6 16.7 10.6C17.6 10.6 18.5 11.4 18.5 12.6C18.5 14.5 15.5 17 15.5 17Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "cratepusher",
    category: "puzzles",
    nameKey: "game_cratepusher",
    nameText: "Crate Pusher",
    descKey: "home_cratepusher_desc",
    descText: "Push every crate onto a target - but crates can only be pushed, never pulled. Freshly generated levels, each one checked to be solvable, in three difficulty levels.",
    popular: false,
    added: "2026-09-28T19:39",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"8.5\" width=\"11\" height=\"11\"/><path d=\"M2.5 8.5L13.5 19.5M13.5 8.5L2.5 19.5\"/><circle cx=\"18.5\" cy=\"14\" r=\"3\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "tictactoe",
    category: "strategy",
    family: "inarow",
    nameKey: "game_tictactoe",
    nameText: "Tic-Tac-Toe",
    descKey: "home_tictactoe_desc",
    descText: "Three in a row on a 3x3 grid - the classic pencil-and-paper game. Local 2-player or vs. the built-in engine, which never loses on Hard.",
    popular: false,
    kids: true,
    added: "2026-10-03T12:38",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M9 2.5V21.5M15 2.5V21.5M2.5 9H21.5M2.5 15H21.5\"/><path d=\"M3.8 3.8L7.7 7.7M7.7 3.8L3.8 7.7\"/><circle cx=\"12\" cy=\"12\" r=\"1.9\"/></svg></span>"
  },
  {
    slug: "alquerque",
    category: "strategy",
    family: "draughts",
    nameKey: "game_alquerque",
    nameText: "Alquerque",
    descKey: "home_alquerque_desc",
    descText: "The medieval ancestor of checkers: 12 pieces each on a 5x5 board of lines, jump to capture, and capturing is compulsory. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-10-06T10:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"4\" y=\"4\" width=\"16\" height=\"16\"/><path d=\"M4 4L20 20M20 4L4 20M12 4V20M4 12H20\"/><circle cx=\"4\" cy=\"4\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"20\" cy=\"20\" r=\"2.2\" fill=\"#fff\"/></svg></span>"
  },
  {
    slug: "pairs",
    category: "party",
    nameKey: "game_pairs",
    nameText: "Pairs",
    descKey: "home_pairs_desc",
    descText: "Turn over two cards and find the pairs: the classic card-matching game with simple black-and-white shapes. Solo against the move count, two players on one device, or vs. the built-in engine.",
    popular: false,
    kids: true,
    added: "2026-10-06T10:17",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"4\" width=\"8.5\" height=\"12\" rx=\"1.5\"/><rect x=\"13\" y=\"8\" width=\"8.5\" height=\"12\" rx=\"1.5\"/><circle cx=\"6.75\" cy=\"10\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"17.25\" cy=\"14\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "futoshiki",
    category: "puzzles",
    family: "latin",
    nameKey: "game_futoshiki",
    nameText: "Futoshiki",
    descKey: "home_futoshiki_desc",
    descText: "Fill the grid so every row and column holds each number once - and every sign between two cells points to the smaller number. 4x4 to 6x6, freshly generated with a unique solution.",
    popular: false,
    added: "2026-10-06T10:37",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"7\" width=\"8\" height=\"8\"/><rect x=\"13.5\" y=\"7\" width=\"8\" height=\"8\"/><path d=\"M10.8 11L13.2 9V13Z\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "foxandgeese",
    category: "strategy",
    family: "hunt",
    nameKey: "game_foxandgeese",
    nameText: "Fox and Geese",
    descKey: "home_foxandgeese_desc",
    descText: "The medieval hunt game on the 33-point cross: one fox against 13 geese. Play either side, local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-10-06T09:34",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><path d=\"M37 8 H63 V37 H92 V63 H63 V92 H37 V63 H8 V37 H37 Z\" fill=\"none\" stroke=\"#000\" stroke-width=\"3\"/><path d=\"M50 28 L66 56 L34 56 Z\" fill=\"#fff\" stroke=\"#000\" stroke-width=\"5\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"78\" r=\"7\" fill=\"#111\"/><circle cx=\"62\" cy=\"78\" r=\"7\" fill=\"#111\"/><circle cx=\"20\" cy=\"70\" r=\"6\" fill=\"#111\"/><circle cx=\"80\" cy=\"70\" r=\"6\" fill=\"#111\"/></svg></span>"
  },
  {
    slug: "animalchess",
    category: "strategy",
    nameKey: "game_animalchess",
    nameText: "Animal Chess",
    descKey: "home_animalchess_desc",
    descText: "Eight animals a side race for the other den: the stronger takes the weaker, but the little rat beats the elephant. Two players or against the computer.",
    popular: false,
    added: "2026-12-24T00:10",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><circle cx=\"50\" cy=\"42\" r=\"32\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"5\"/><path d=\"M28 18L30 4L44 12M72 18L70 4L56 12\" fill=\"#111\" stroke=\"#111\" stroke-width=\"4\" stroke-linejoin=\"round\"/><circle cx=\"38\" cy=\"38\" r=\"5\" fill=\"#111\"/><circle cx=\"62\" cy=\"38\" r=\"5\" fill=\"#111\"/><path d=\"M43 54H57L50 61Z\" fill=\"#111\" stroke=\"#111\" stroke-width=\"3\" stroke-linejoin=\"round\"/><path d=\"M8 84q10-9 21 0t21 0t21 0t21 0M8 95q10-9 21 0t21 0t21 0t21 0\" fill=\"none\" stroke=\"#111\" stroke-width=\"4\"/></svg></span>"
  },
  {
    slug: "seega",
    category: "strategy",
    nameKey: "game_seega",
    nameText: "Seega",
    descKey: "home_seega_desc",
    descText: "An Egyptian game of placing and trapping on a 5x5 board: first both sides place their 12 stones, then capture by enclosing. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-10-06T09:56",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><g stroke=\"#000\" stroke-width=\"2.5\" fill=\"none\"><rect x=\"10\" y=\"10\" width=\"80\" height=\"80\"/><path d=\"M26 10V90M42 10V90M58 10V90M74 10V90M10 26H90M10 42H90M10 58H90M10 74H90\"/></g><circle cx=\"34\" cy=\"50\" r=\"6\" fill=\"#111\"/><circle cx=\"66\" cy=\"50\" r=\"6\" fill=\"#111\"/><circle cx=\"50\" cy=\"50\" r=\"5.5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"3\"/><circle cx=\"18\" cy=\"18\" r=\"5.5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"3\"/><circle cx=\"82\" cy=\"82\" r=\"6\" fill=\"#111\"/></svg></span>"
  },
  {
    slug: "romme",
    category: "strategy",
    family: "rummy",
    nameKey: "game_romme",
    nameText: "Rummy (Rommé)",
    descKey: "home_romme_desc",
    descText: "The German rummy with two packs and six jokers: lay out sets and runs, add to any meld on the table, and get rid of all your cards. 2 to 4 players, vs. the computer or on one device.",
    popular: false,
    added: "2026-10-06T14:46",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 100\"><rect x=\"8\" y=\"14\" width=\"40\" height=\"58\" rx=\"5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"3\"/><rect x=\"30\" y=\"20\" width=\"40\" height=\"58\" rx=\"5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"3\"/><rect x=\"52\" y=\"26\" width=\"40\" height=\"58\" rx=\"5\" fill=\"#fff\" stroke=\"#111\" stroke-width=\"3\"/><text x=\"72\" y=\"62\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#111\">7</text></svg></span>"
  },
  {
    slug: "cake",
    category: "puzzles",
    nameKey: "game_cake",
    nameText: "Who Took the Cake?",
    descKey: "home_cake_desc",
    descText: "A detective logic puzzle: one suspect in every room, never two side by side. Use the clues to place them all and find the only one standing right next to the cake.",
    popular: false,
    added: "2026-10-09T16:02",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><path d=\"M20 4C22 7 22 8.5 20 9.5C18 8.5 18 7 20 4Z\" fill=\"#141413\"/><path d=\"M20 10V15\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"11\" y=\"15\" width=\"18\" height=\"8\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><rect x=\"7\" y=\"23\" width=\"26\" height=\"11\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M7 27C10 30 12 25 15 28C18 31 20 25 23 28C26 31 28 25 33 28\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"1.8\"/></svg></span>"
  },
  {
    slug: "animalsudoku",
    category: "puzzles",
    family: "sudoku",
    nameKey: "game_animalsudoku",
    nameText: "Animal Sudoku",
    descKey: "home_animalsudoku_desc",
    descText: "Sudoku for children with animals instead of numbers: 4 x 4 or 6 x 6, every animal once in each row, column and box. Pick an animal, tap a cell - no reading needed.",
    popular: false,
    kids: true,
    added: "2026-10-10T09:01",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.4\"/><path d=\"M11.5 3V37M28.5 3V37M3 11.5H37M3 28.5H37\" stroke=\"#141413\" stroke-width=\"1\"/><path d=\"M20 3V37M3 20H37\" stroke=\"#141413\" stroke-width=\"2.4\"/><circle cx=\"8.5\" cy=\"9\" r=\"2.4\" fill=\"#141413\"/><circle cx=\"14.5\" cy=\"9\" r=\"2.4\" fill=\"#141413\"/><circle cx=\"11.5\" cy=\"13\" r=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.6\"/><path d=\"M24.5 28L25 23L27.5 25.5M32.5 28L32 23L29.5 25.5\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"28.5\" cy=\"30\" r=\"3.4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.6\"/></svg></span>"
  },
  {
    slug: "shapesort",
    category: "puzzles",
    nameKey: "game_shapesort",
    nameText: "Shape Sort",
    descKey: "home_shapesort_desc",
    descText: "A calm sorting puzzle: move the stones between tubes until every tube holds one shape only. 4 to 10 stones per tube. Shapes instead of colours, so it reads on black-and-white e-ink; undo as often as you like.",
    popular: false,
    kids: true,
    added: "2026-10-10T09:17",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"5\" y=\"4\" width=\"13\" height=\"32\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.4\"/><rect x=\"22\" y=\"4\" width=\"13\" height=\"32\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.4\"/><circle cx=\"11.5\" cy=\"30\" r=\"3.6\" fill=\"#141413\"/><polygon points=\"11.5,17.5 15.5,24.5 7.5,24.5\" fill=\"#141413\"/><circle cx=\"11.5\" cy=\"12\" r=\"3.6\" fill=\"#141413\"/><rect x=\"25.5\" y=\"26.5\" width=\"6\" height=\"6\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"25.5\" y=\"18\" width=\"6\" height=\"6\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "linkpairs",
    category: "puzzles",
    nameKey: "game_linkpairs",
    nameText: "Link the Pairs",
    descKey: "home_linkpairs_desc",
    descText: "Join each pair of equal symbols with a line - lines never cross, and every cell is used. Numbers or animals, 5 x 5 to 9 x 9, made for e-ink; draw by dragging or by tapping.",
    popular: false,
    kids: true,
    added: "2026-10-10T10:47",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><path d=\"M9 9H20V20H31V31\" fill=\"none\" stroke=\"#141413\" stroke-width=\"4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/><path d=\"M9 31H15\" fill=\"none\" stroke=\"#141413\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"9\" cy=\"9\" r=\"5.5\" fill=\"#141413\"/><circle cx=\"31\" cy=\"31\" r=\"5.5\" fill=\"#141413\"/><circle cx=\"9\" cy=\"31\" r=\"5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.4\"/><circle cx=\"20\" cy=\"31\" r=\"5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.4\"/></svg></span>"
  },
  {
    slug: "oldmaid",
    category: "party",
    nameKey: "game_oldmaid",
    nameText: "Old Maid",
    descKey: "home_oldmaid_desc",
    descText: "The classic children's card game with animal pictures: lay down pairs, draw a hidden card from your neighbour in turn - and don't be the one left with the Black Peter. No reading needed; against 1 to 3 computers.",
    popular: false,
    kids: true,
    added: "2026-10-10T14:04",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"7\" width=\"20\" height=\"28\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.4\" transform=\"rotate(-12 13 21)\"/><rect x=\"15\" y=\"4\" width=\"21\" height=\"30\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.4\"/><g transform=\"translate(16.5 7) scale(0.45)\"><path d=\"M9 31L10 18L17 22ZM31 31L30 18L23 22Z\" fill=\"#141413\"/><circle cx=\"20\" cy=\"28\" r=\"10.5\" fill=\"#141413\"/><ellipse cx=\"16\" cy=\"27\" rx=\"2.6\" ry=\"2.2\" fill=\"#fff\"/><ellipse cx=\"24\" cy=\"27\" rx=\"2.6\" ry=\"2.2\" fill=\"#fff\"/><path d=\"M16 25.4V28.6M24 25.4V28.6\" stroke=\"#141413\" stroke-width=\"1.3\"/><path d=\"M18.6 31.5H21.4L20 33Z\" fill=\"#fff\"/><path d=\"M3 30H13M3 34L13 32.5M37 30H27M37 34L27 32.5\" stroke=\"#141413\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><rect x=\"11\" y=\"15\" width=\"18\" height=\"3\" rx=\"1\" fill=\"#141413\"/><rect x=\"14.5\" y=\"2\" width=\"11\" height=\"14\" fill=\"#141413\"/><rect x=\"14.5\" y=\"11.5\" width=\"11\" height=\"2.3\" fill=\"#fff\"/></g></svg></span>"
  },
  {
    slug: "war",
    category: "party",
    nameKey: "game_war",
    nameText: "War",
    descKey: "home_war_desc",
    descText: "The simple card game of pure luck: both turn up a card, the higher one takes both - and on a tie it's war. 32 cards, against the computer, no decisions; a short game of 30 rounds or play to the end.",
    popular: false,
    kids: true,
    added: "2026-10-10T14:16",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"6\" width=\"17\" height=\"25\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" transform=\"rotate(-10 11 18)\"/><rect x=\"20\" y=\"9\" width=\"17\" height=\"25\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" transform=\"rotate(10 28 21)\"/><g transform=\"translate(5.5 13) scale(0.11)\"><path d=\"M50 4 C50 4 6 36 6 60 C6 73 16 81 27 81 C36 81 43 76 46 70 L41 96 L59 96 L54 70 C57 76 64 81 73 81 C84 81 94 73 94 60 C94 36 50 4 50 4 Z\" fill=\"#141413\"/></g><g transform=\"translate(23 16) scale(0.11)\"><path d=\"M50 90 C50 90 9 62 9 34 C9 20 19 11 30 11 C39 11 46 16 50 24 C54 16 61 11 70 11 C81 11 91 20 91 34 C91 62 50 90 50 90 Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"12\" stroke-linejoin=\"round\"/></g></svg></span>"
  },
  {
    slug: "snakesladders",
    category: "race",
    family: "dicerace",
    nameKey: "game_snakesladders",
    nameText: "Snakes and Ladders",
    descKey: "home_snakesladders_desc",
    descText: "The classic dice game for children: roll, move, climb up the ladders and slide down the snakes. Two boards - 100 fields, or 50 for small children - for 2 to 4 players on one device or against the computer.",
    popular: false,
    kids: true,
    added: "2026-10-10T14:36",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><path d=\"M10 32L20 8M17 34L27 10M12 27L19 29M14 21L21 23M16 15L23 17\" stroke=\"#141413\" stroke-width=\"2.2\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M31 9C24 13 34 18 27 22C21 26 31 29 26 33\" stroke=\"#141413\" stroke-width=\"3.4\" fill=\"none\" stroke-linecap=\"round\"/><circle cx=\"31\" cy=\"9\" r=\"3\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "arrowludo",
    category: "race",
    family: "dicerace",
    nameKey: "game_arrowludo",
    nameText: "Arrow Ludo",
    descKey: "home_arrowludo_desc",
    descText: "Ludo with arrows across the middle: every landing on an arrow square flies your token over the centre to the arrow square opposite - 26 squares ahead, or later in the lap 26 squares back. Race your four tokens home against computer opponents or on one device, 2 to 4 players.",
    popular: false,
    kids: true,
    added: "2026-11-07T15:00",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M5.5 18.5L18.5 5.5\"/><path d=\"M11.5 5.5H18.5V12.5\"/><circle cx=\"6.5\" cy=\"6.5\" r=\"1.9\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "yut",
    category: "race",
    family: "dicerace",
    nameKey: "game_yut",
    nameText: "Yut",
    descKey: "home_yut_desc",
    descText: "Yut Nori, the Korean stick-throwing race game: throw four sticks, bring your four pieces round the board, take shortcuts at the corners and capture opponents. 2 to 4 players on one device, computer opponents on two levels.",
    popular: false,
    kids: false,
    added: "2026-11-07T12:00",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"5\" y=\"5\" width=\"30\" height=\"30\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><path d=\"M5 5L35 35M35 5L5 35\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"35\" cy=\"35\" r=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"5\" cy=\"5\" r=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"35\" cy=\"5\" r=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"5\" cy=\"35\" r=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"20\" cy=\"20\" r=\"4.5\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "blockers",
    category: "race",
    family: "dicerace",
    nameKey: "game_blockers",
    nameText: "Blocked Path",
    descKey: "home_blockers_desc",
    descText: "A dice race to the goal at the top of the board for 2 to 6 players: blocks close the paths, and whoever lands on one puts it in the others' way. Against the computer or with friends on one device.",
    popular: false,
    kids: true,
    added: "2026-10-10T15:13",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><path d=\"M20 10V31M9 31H31M9 21H31M9 21V31M31 21V31\" stroke=\"#141413\" stroke-width=\"2.2\" fill=\"none\"/><circle cx=\"20\" cy=\"9\" r=\"3.6\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><rect x=\"15\" y=\"16\" width=\"10\" height=\"10\" rx=\"1\" fill=\"#141413\"/><rect x=\"16.8\" y=\"20.1\" width=\"6.4\" height=\"1.8\" fill=\"#fff\"/><circle cx=\"9\" cy=\"31\" r=\"3.2\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "blackjack",
    category: "party",
    family: "casino",
    nameKey: "game_blackjack",
    nameText: "Blackjack",
    descKey: "home_blackjack_desc",
    descText: "The card game of 21 against the bank: take cards or stand, but do not go over 21. Two variants: 17 and 4 with 32 cards and Blackjack with 52. Played with chips, which are only points in the game.",
    popular: false,
    added: "2026-10-10T15:49",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"6\" width=\"17\" height=\"25\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" transform=\"rotate(-10 11 18)\"/><rect x=\"20\" y=\"9\" width=\"17\" height=\"25\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" transform=\"rotate(10 28 21)\"/><text x=\"10.5\" y=\"21\" text-anchor=\"middle\" font-size=\"9\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\" transform=\"rotate(-10 11 18)\">A</text><g transform=\"translate(23 16) scale(0.11)\"><path d=\"M50 4 C50 4 6 36 6 60 C6 73 16 81 27 81 C36 81 43 76 46 70 L41 96 L59 96 L54 70 C57 76 64 81 73 81 C84 81 94 73 94 60 C94 36 50 4 50 4 Z\" fill=\"#141413\"/></g><text x=\"20\" y=\"39\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">21</text></svg></span>"
  },
  {
    slug: "poker",
    category: "party",
    family: "casino",
    nameKey: "game_poker",
    nameText: "Poker",
    descKey: "home_poker_desc",
    descText: "Texas Hold'em against 1 to 3 computers: two cards of your own, five shared cards, and fixed bet steps - fold, call or raise. The best five-card hand wins. Played with chips, which are only points in the game.",
    popular: false,
    added: "2026-10-10T16:16",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"6\" width=\"17\" height=\"25\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" transform=\"rotate(-10 11 18)\"/><rect x=\"20\" y=\"9\" width=\"17\" height=\"25\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" transform=\"rotate(10 28 21)\"/><g transform=\"translate(5.5 13) scale(0.11)\"><path d=\"M50 4 C50 4 6 36 6 60 C6 73 16 81 27 81 C36 81 43 76 46 70 L41 96 L59 96 L54 70 C57 76 64 81 73 81 C84 81 94 73 94 60 C94 36 50 4 50 4 Z\" fill=\"#141413\"/></g><g transform=\"translate(23 16) scale(0.11)\"><path d=\"M50 4 C50 4 6 36 6 60 C6 73 16 81 27 81 C36 81 43 76 46 70 L41 96 L59 96 L54 70 C57 76 64 81 73 81 C84 81 94 73 94 60 C94 36 50 4 50 4 Z\" fill=\"#141413\"/></g><circle cx=\"20\" cy=\"35\" r=\"3.6\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"35\" r=\"1.4\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "skat",
    category: "party",
    family: "tricks",
    nameKey: "game_skat",
    nameText: "Skat",
    descKey: "home_skat_desc",
    descText: "Germany's classic card game for three: you against two computers, with bidding, the skat, Hand games, Grand and Null, and game values worked out after the official rules. French or German cards; a score list over many games.",
    popular: false,
    added: "2026-10-10T16:54",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"2\" y=\"8\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(-14 9 19)\"/><rect x=\"12.5\" y=\"5\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"23\" y=\"8\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(14 31 19)\"/><g transform=\"translate(4.5 14) scale(0.09) rotate(-14 50 50)\"><circle cx=\"50\" cy=\"27\" r=\"21\" fill=\"#141413\"/><circle cx=\"26\" cy=\"59\" r=\"21\" fill=\"#141413\"/><circle cx=\"74\" cy=\"59\" r=\"21\" fill=\"#141413\"/><path d=\"M45 50 L39 96 L61 96 L55 50 Z\" fill=\"#141413\"/></g><g transform=\"translate(15.5 11) scale(0.09)\"><path d=\"M46 6 L54 6 L53 18 L47 18 Z\" fill=\"#141413\"/><path d=\"M18 40 C18 22 82 22 82 40 L82 46 L18 46 Z\" fill=\"#141413\"/><path d=\"M24 46 L76 46 C76 72 62 92 50 94 C38 92 24 72 24 46 Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"8\" stroke-linejoin=\"round\"/></g><g transform=\"translate(26.5 14) scale(0.09) rotate(14 50 50)\"><path d=\"M50 4 C50 4 6 36 6 60 C6 73 16 81 27 81 C36 81 43 76 46 70 L41 96 L59 96 L54 70 C57 76 64 81 73 81 C84 81 94 73 94 60 C94 36 50 4 50 4 Z\" fill=\"#141413\"/></g><text x=\"20\" y=\"38.5\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">18</text></svg></span>"
  },
  {
    slug: "schafkopf",
    category: "party",
    family: "tricks",
    nameKey: "game_schafkopf",
    nameText: "Schafkopf",
    descKey: "home_schafkopf_desc",
    descText: "The Bavarian card game for four with German cards: you against three computers in Sauspiel, Wenz and Solo, with Schneider, Schwarz, Laufende and a points list. Points only, no money.",
    popular: false,
    added: "2026-10-10T17:41",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"2\" y=\"9\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(-12 9 20)\"/><rect x=\"12.5\" y=\"6\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"23\" y=\"9\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(12 31 20)\"/><g transform=\"translate(4.5 15) scale(0.09) rotate(-12 50 50)\"><path d=\"M50 4 C82 22 88 58 50 84 C12 58 18 22 50 4 Z\" fill=\"#141413\"/><path d=\"M50 14 L50 76 M50 36 L36 26 M50 36 L64 26 M50 54 L34 44 M50 54 L66 44\" stroke=\"#fff\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M46 80 L54 80 L52 97 L48 97 Z\" fill=\"#141413\"/></g><g transform=\"translate(15.5 12) scale(0.09)\"><path d=\"M46 6 L54 6 L53 18 L47 18 Z\" fill=\"#141413\"/><path d=\"M18 40 C18 22 82 22 82 40 L82 46 L18 46 Z\" fill=\"#141413\"/><path d=\"M24 46 L76 46 C76 72 62 92 50 94 C38 92 24 72 24 46 Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"8\" stroke-linejoin=\"round\"/></g><g transform=\"translate(26.5 15) scale(0.09) rotate(12 50 50)\"><circle cx=\"50\" cy=\"14\" r=\"7\" fill=\"#141413\"/><circle cx=\"50\" cy=\"56\" r=\"36\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"8\"/><path d=\"M16 50 L84 50 L84 62 L16 62 Z\" fill=\"#141413\"/><path d=\"M50 74 L50 90\" stroke=\"#141413\" stroke-width=\"8\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"76\" r=\"5\" fill=\"#141413\"/></g><text x=\"20\" y=\"38.5\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">O U</text></svg></span>"
  },
  {
    slug: "canasta",
    category: "party",
    family: "rummy",
    nameKey: "game_canasta",
    nameText: "Canasta",
    descKey: "home_canasta_desc",
    descText: "The classic rummy game for two with 108 cards: melds of one rank, canastas of seven cards, wild jokers and Twos, red and black Threes. You against the computer, to 5000 points or a short game to 2000.",
    popular: false,
    added: "2026-10-10T18:44",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"2\" y=\"9\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(-12 9 20)\"/><rect x=\"12.5\" y=\"6\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"23\" y=\"9\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(12 31 20)\"/><text x=\"9\" y=\"19\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\" transform=\"rotate(-12 9 20)\">K</text><text x=\"20\" y=\"16\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">K</text><g transform=\"translate(26.5 13) scale(0.09) rotate(12 50 50)\"><path d=\"M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38 Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"9\" stroke-linejoin=\"round\"/><circle cx=\"50\" cy=\"52\" r=\"10\" fill=\"#141413\"/></g><text x=\"20\" y=\"38.5\" text-anchor=\"middle\" font-size=\"7\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">7</text></svg></span>"
  },
  {
    slug: "bridge",
    category: "party",
    family: "tricks",
    nameKey: "game_bridge",
    nameText: "Bridge",
    descKey: "home_bridge_desc",
    descText: "Contract bridge for four: you and your computer partner against two computers. Guided bidding with buttons, the dummy open on the table, scoring as Chicago (four deals) or rubber.",
    popular: false,
    added: "2026-10-10T19:35",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"4\" y=\"7\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(-10 11 18)\"/><rect x=\"21\" y=\"7\" width=\"15\" height=\"22\" rx=\"2.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(10 28 18)\"/><g transform=\"translate(6.5 12) scale(0.1) rotate(-10 50 50)\"><path d=\"M50 4 C50 4 6 36 6 60 C6 73 16 81 27 81 C36 81 43 76 46 70 L41 96 L59 96 L54 70 C57 76 64 81 73 81 C84 81 94 73 94 60 C94 36 50 4 50 4 Z\" fill=\"#141413\"/></g><g transform=\"translate(23.5 12) scale(0.1) rotate(10 50 50)\"><path d=\"M50 90 C50 90 9 62 9 34 C9 20 19 11 30 11 C39 11 46 16 50 24 C54 16 61 11 70 11 C81 11 91 20 91 34 C91 62 50 90 50 90 Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"12\" stroke-linejoin=\"round\"/></g><text x=\"20\" y=\"38\" text-anchor=\"middle\" font-size=\"8\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">N E S W</text></svg></span>"
  },
  {
    slug: "tenpairs",
    category: "puzzles",
    nameKey: "game_tenpairs",
    nameText: "Pairs to Ten",
    descKey: "home_tenpairs_desc",
    descText: "The pen-and-paper puzzle of crossing out digits: pairs that are equal or add up to 10 and see each other. Add the open digits when you are stuck. Classic start or random, three levels.",
    popular: false,
    kids: true,
    added: "2026-10-10T20:37",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"2\" y=\"4\" width=\"36\" height=\"32\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><text x=\"10\" y=\"18\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">3</text><text x=\"30\" y=\"18\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">4</text><text x=\"10\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">7</text><text x=\"30\" y=\"32\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" font-family=\"sans-serif\" fill=\"#141413\">1</text><path d=\"M5 22 L35 8\" stroke=\"#141413\" stroke-width=\"2.5\"/></svg></span>"
  },
  {
    slug: "rechengitter",
    category: "puzzles",
    family: "math",
    nameKey: "game_rechengitter",
    nameText: "Calculation Grid",
    descKey: "home_rechengitter_desc",
    descText: "Place the numbers 1 to 9 once each so every row and every column works out, worked from left to right. Three levels, always exactly one solution, solvable without guessing.",
    popular: false,
    added: "2026-10-11T16:10",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"27\" y=\"3\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"3\" y=\"27\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"27\" y=\"27\" width=\"10\" height=\"10\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><path d=\"M20 4V12M16 8H24M20 28V36M16 32H24M8 16V24M32 16V24M28 20H36\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.5\" stroke-linecap=\"round\"/></svg></span>"
  },
  {
    slug: "differences",
    category: "puzzles",
    nameKey: "game_differences",
    nameText: "Spot the Difference",
    descKey: "home_differences_desc",
    descText: "Two pictures that differ in 3, 5 or 7 places: something missing, another pattern, mirrored or moved. Tap a difference in either picture. No time limit, a hint when you are stuck. Or a picture search: find 5 to 10 things in a large picture of a room - kitchen, attic, garden and nine more.",
    popular: false,
    kids: true,
    added: "2026-10-11T16:18",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"2\" y=\"6\" width=\"16\" height=\"28\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"22\" y=\"6\" width=\"16\" height=\"28\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"10\" cy=\"15\" r=\"4\" fill=\"#141413\"/><circle cx=\"30\" cy=\"15\" r=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><path d=\"M5 29L10 22L15 29Z M25 29L30 22L35 29Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "pentomino",
    category: "puzzles",
    family: "tiling",
    nameKey: "game_pentomino",
    nameText: "Pentomino Puzzle",
    descKey: "home_pentomino_desc",
    descText: "Lay the twelve pieces of five squares into a rectangle - turn and flip them with a tap, no dragging. Free laying in four field sizes, or with start pieces given and exactly one solution.",
    popular: false,
    added: "2026-10-11T16:27",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><path d=\"M4 4H20V12H12V28H4Z\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M20 4H36V20H28V12H20Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M12 12H28V20H36V36H20V28H12Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M14 16H26M14 24H26\" stroke=\"#141413\" stroke-width=\"1.5\"/></svg></span>"
  },
  {
    slug: "cardduel",
    category: "party",
    nameKey: "game_cardduel",
    nameText: "Card Duel",
    descKey: "home_cardduel_desc",
    descText: "A fantasy card game for two mages: creatures and spells, four ready-made decks of forest, fire, water and stone. Against the computer in three levels or with two players on one device.",
    popular: false,
    added: "2026-10-11T22:21",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"7\" width=\"17\" height=\"25\" rx=\"2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(-10 11.5 19.5)\"/><path d=\"M11 12C11.6 15 14.5 16 14.5 19.6A3.6 3.6 0 0 1 7.3 19.6C7.3 17.3 9.1 16.7 9.1 14.3C10.3 15.5 10.3 16.7 10.3 17.3C11.5 16.1 11.5 13.8 11 12Z\" fill=\"#141413\" transform=\"rotate(-10 11.5 19.5)\"/><rect x=\"20\" y=\"8\" width=\"17\" height=\"25\" rx=\"2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" transform=\"rotate(10 28.5 20.5)\"/><path d=\"M28.5 13C30 15.7 32.4 17.8 32.4 20.5A3.9 3.9 0 0 1 24.6 20.5C24.6 17.8 27 15.7 28.5 13Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.6\" transform=\"rotate(10 28.5 20.5)\"/></svg></span>"
  },
  {
    slug: "villains",
    category: "strategy",
    nameKey: "game_villains",
    nameText: "Fairy-Tale Villains",
    descKey: "home_villains_desc",
    descText: "Each player is a villain from the Grimms' fairy tales with an own goal \u2013 the witch, the wolf, Rumpelstiltskin and more \u2013 and the others put heroes in the way. 2 to 4 players, against the computer or on one device.",
    popular: false,
    added: "2026-10-11T23:04",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><path d=\"M5 36L13 9L21 36Z\" fill=\"#141413\"/><path d=\"M8 14L2 19L14 17Z\" fill=\"#141413\"/><circle cx=\"29\" cy=\"17\" r=\"6\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><path d=\"M23 13L26 8L28 12L30 7L32 12L35 8L35 14Z\" fill=\"#141413\"/><path d=\"M21 36C21 28 37 28 37 36Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "forestvillage",
    category: "strategy",
    nameKey: "game_forestvillage",
    nameText: "Forest Village",
    descKey: "home_forestvillage_desc",
    descText: "Move a squirrel across a small forest map for clay, seeds and feathers and build a village of buildings and animals from five habitats. Everybody has 16 turns. 1–4 players, solo or against the computer.",
    popular: false,
    added: "2026-10-12T00:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><path d=\"M10 4L3 18H7L2 28H18L13 18H17Z\" fill=\"#141413\"/><rect x=\"9\" y=\"28\" width=\"2\" height=\"6\" fill=\"#141413\"/><path d=\"M21 22L29 14L37 22V36H21Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"27\" y=\"28\" width=\"4\" height=\"8\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "adventurebook",
    category: "strategy",
    nameKey: "game_adventurebook",
    nameText: "Adventure Book",
    descKey: "home_adventurebook_desc",
    descText: "A role-playing game for one: create a hero, explore a cave, a tower or a forest room by room, roll dice for checks and fights and bring back a lost treasure. Easy, Medium or Hard.",
    popular: false,
    added: "2026-10-12T00:30",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 40 40\"><path d=\"M6 8H19V34H6Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><path d=\"M21 8H34V34H21Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><path d=\"M19 8Q20 6 21 8V34Q20 36 19 34Z\" fill=\"#141413\"/><path d=\"M27 13L28.5 17H32.5L29.3 19.5L30.5 23.5L27 21L23.5 23.5L24.7 19.5L21.5 17H25.5Z\" fill=\"#141413\"/><path d=\"M9 14H16M9 19H16M9 24H14\" stroke=\"#141413\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "glidelanes",
    category: "puzzles",
    nameKey: "game_glidelanes",
    nameText: "Glide Lanes",
    descKey: "home_glidelanes_desc",
    descText: "Tap an arrow and it slides out of the field - if no other arrow is in its way. Clear the whole field; every puzzle can be solved, with undo and hints and no time limit. On Hard and Master, blocked arrows glide forward and can get stuck.",
    popular: false,
    added: "2026-10-12T15:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><path d=\"M9 30V12\" stroke=\"#141413\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M9 5L14 12H4Z\" fill=\"#141413\"/><path d=\"M15 20H28\" stroke=\"#141413\" stroke-width=\"3.5\" stroke-linecap=\"round\"/><path d=\"M35 20L28 15V25Z\" fill=\"#141413\"/><path d=\"M28 28H20V34\" stroke=\"#141413\" stroke-width=\"3.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"/></svg></span>"
  },
  {
    slug: "rings",
    category: "puzzles",
    family: "rings",
    nameKey: "game_rings",
    nameText: "Turn the Rings",
    descKey: "home_rings_desc",
    descText: "Three to five rings, one inside the other, with shapes on them. Turn the rings until every ray from the middle shows the same shape - on Hard a ring turns its neighbour along. Fewest moves shown, with a hint button.",
    popular: false,
    added: "2026-10-12T15:10",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><circle cx=\"20\" cy=\"20\" r=\"17\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"20\" r=\"11\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.5\"/><circle cx=\"20\" cy=\"20\" r=\"5\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.5\"/><circle cx=\"20\" cy=\"6\" r=\"2.4\" fill=\"#141413\"/><circle cx=\"20\" cy=\"12\" r=\"2.2\" fill=\"#141413\"/><path d=\"M31 23l3 4h-6z\" fill=\"#141413\"/><path d=\"M27 20l2 3h-4z\" fill=\"#141413\"/><rect x=\"5\" y=\"18\" width=\"4\" height=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.2\"/><rect x=\"11\" y=\"18.5\" width=\"3\" height=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.2\"/></svg></span>"
  },
  {
    slug: "tangram",
    category: "puzzles",
    family: "tiling",
    nameKey: "game_tangram",
    nameText: "Tangram",
    descKey: "home_tangram_desc",
    descText: "Fill an outline with the seven classic pieces - triangles, a square and a parallelogram. 90 outlines in four levels, each with a solution checked by computer. On Outline only you see just the outer line, and a piece lands where you tap it - you have to try. Tap a piece, turn it, tap where it goes - no dragging.",
    popular: false,
    added: "2026-10-12T15:20",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><path d=\"M4 4H36L20 20Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M4 4V36L20 20Z\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M36 4V20L28 12Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M20 20L28 12L36 20L28 28Z\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M20 20L28 28H12Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M4 36L12 28H28L20 36Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/><path d=\"M20 36H36V20Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\" stroke-linejoin=\"round\"/></svg></span>"
  },
  {
    slug: "matches",
    category: "puzzles",
    nameKey: "game_matches",
    nameText: "Matchstick Puzzles",
    descKey: "home_matches_desc",
    descText: "Move one or two matches so that a wrong sum becomes right, or so that the figure shows a given number of squares. 90 puzzles in three levels, each checked by computer; tap a match, then a free place - no dragging.",
    popular: false,
    added: "2026-10-12T15:30",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><g stroke-linecap=\"round\"><path d=\"M8 6V18\" stroke=\"#141413\" stroke-width=\"5\"/><path d=\"M8 6V18\" stroke=\"#fff\" stroke-width=\"2.4\"/><path d=\"M8 22V34\" stroke=\"#141413\" stroke-width=\"5\"/><path d=\"M8 22V34\" stroke=\"#fff\" stroke-width=\"2.4\"/><path d=\"M14 20H26\" stroke=\"#141413\" stroke-width=\"5\"/><path d=\"M14 20H26\" stroke=\"#fff\" stroke-width=\"2.4\"/><path d=\"M32 6V18\" stroke=\"#141413\" stroke-width=\"5\"/><path d=\"M32 6V18\" stroke=\"#fff\" stroke-width=\"2.4\"/><path d=\"M32 22V34\" stroke=\"#141413\" stroke-width=\"5\"/><path d=\"M32 22V34\" stroke=\"#fff\" stroke-width=\"2.4\"/></g><circle cx=\"8\" cy=\"17\" r=\"2.6\" fill=\"#141413\"/><circle cx=\"8\" cy=\"33\" r=\"2.6\" fill=\"#141413\"/><circle cx=\"25\" cy=\"20\" r=\"2.6\" fill=\"#141413\"/><circle cx=\"32\" cy=\"17\" r=\"2.6\" fill=\"#141413\"/><circle cx=\"32\" cy=\"33\" r=\"2.6\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "catplaces",
    category: "puzzles",
    nameKey: "game_catplaces",
    nameText: "Cat Places",
    descKey: "home_catplaces_desc",
    descText: "Every row, every column and every room gets exactly one cat - and no two cats may touch, not even at a corner. Logic puzzles in three sizes, each with exactly one solution, solvable without guessing.",
    popular: false,
    added: "2026-10-12T16:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><path d=\"M14.3 3V14.3H25.7V37M3 25.7H25.7\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.6\"/><path d=\"M14.3 25.7V37M25.7 14.3H37\" stroke=\"#141413\" stroke-width=\"0.8\" stroke-dasharray=\"1.5 2\"/><path d=\"M27 6.5L27.6 3.8L29.6 5.6H32L34 3.8L34.6 6.5Q34.6 10.6 30.8 10.6Q27 10.6 27 6.5Z\" fill=\"#141413\"/><ellipse cx=\"9\" cy=\"32\" rx=\"4.2\" ry=\"2.8\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.2\"/><path d=\"M4.3 26.8L4.6 24.6L6.3 26H8.3L10 24.6L10.3 26.8Q10.3 30.2 7.3 30.2Q4.3 30.2 4.3 26.8Z\" fill=\"#141413\"/><circle cx=\"20\" cy=\"20\" r=\"1.3\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "loosen",
    category: "puzzles",
    family: "rings",
    nameKey: "game_loosen",
    nameText: "Loosen the Rings",
    descKey: "home_loosen_desc",
    descText: "Rings hooked into each other, each with a gap: turn them - hooked rings turn along the other way - until one after the other slips off. Three levels, with the fewest moves, undo and hints.",
    popular: false,
    added: "2026-10-12T17:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><path d=\"M23.5 9.2A10 10 0 1 0 23.6 23.3\" fill=\"none\" stroke=\"#141413\" stroke-width=\"3.2\"/><path d=\"M16.5 30.8A10 10 0 1 0 16.4 16.7\" fill=\"none\" stroke=\"#141413\" stroke-width=\"3.2\"/><path d=\"M21.4 7.4L25.6 11M21.5 25.2L25.7 21.4M18.6 32.6L14.4 29M18.5 14.8L14.3 18.6\" stroke=\"#141413\" stroke-width=\"2\" stroke-linecap=\"round\"/></svg></span>"
  },
  {
    slug: "klappenkasten",
    category: "race",
    family: "dicegames",
    nameKey: "game_klappenkasten",
    nameText: "Klappenkasten",
    descKey: "home_klappenkasten_desc",
    descText: "A traditional dice game: roll two dice and close the numbered flaps that add up to your roll. When nothing fits, the flaps still open count against you - the fewest points win, and closing every flap wins at once. Against the computer or with up to four players on one device.",
    popular: false,
    added: "2026-10-17T01:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"12\" width=\"10\" height=\"16\" rx=\"2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><rect x=\"15\" y=\"12\" width=\"10\" height=\"16\" rx=\"2\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2.2\"/><rect x=\"27\" y=\"12\" width=\"10\" height=\"16\" rx=\"2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" stroke-dasharray=\"3 2\"/><circle cx=\"8\" cy=\"20\" r=\"1.8\" fill=\"#141413\"/><circle cx=\"32\" cy=\"20\" r=\"1.8\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "steckwuerfeln",
    category: "race",
    family: "dicegames",
    nameKey: "game_steckwuerfeln",
    nameText: "Steckwürfeln",
    descKey: "home_steckwuerfeln_desc",
    descText: "A traditional peg-and-dice game with eleven holes numbered 2 to 12: roll two dice and peg the hole of the total, or the two holes of the single dice. Keep rolling until nothing fits - the free holes count against you, the fewest points win. Variants: double six as a joker, or one shared board where whoever cannot peg is out.",
    popular: false,
    added: "2026-10-17T01:10",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><circle cx=\"9\" cy=\"12\" r=\"5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"20\" cy=\"12\" r=\"5\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"31\" cy=\"12\" r=\"5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"9\" cy=\"27\" r=\"5\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"20\" cy=\"27\" r=\"5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"31\" cy=\"27\" r=\"5\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2.2\"/></svg></span>"
  },
  {
    slug: "sternjagd",
    category: "strategy",
    family: "hunt",
    nameKey: "game_sternjagd",
    nameText: "Sternjagd",
    descKey: "home_sternjagd_desc",
    descText: "A chase game for two to four players with one die: the number rolled is the exact number of steps along the arrows of a star-shaped board. Stop on an opponent to take one of its three stars; passing over changes nothing. The last player with stars left wins.",
    popular: false,
    added: "2026-10-17T01:20",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><polygon points=\"20,3 24.5,14.5 37,15 27.5,23 30.5,35 20,28.5 9.5,35 12.5,23 3,15 15.5,14.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><circle cx=\"20\" cy=\"20\" r=\"4\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "patternrow",
    category: "puzzles",
    family: "picturelogic",
    nameKey: "game_patternrow",
    nameText: "Continue the Pattern",
    descKey: "home_patternrow_desc",
    descText: "A row of symbols follows a pattern - which symbol comes next? Six rows per game, three levels, shapes in black and white, big answer buttons. No time limit, a hint when you are stuck.",
    popular: false,
    kids: true,
    added: "2026-10-17T00:10",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><circle cx=\"5.5\" cy=\"11\" r=\"3.8\" fill=\"#141413\"/><rect x=\"11.7\" y=\"7.2\" width=\"7.6\" height=\"7.6\" fill=\"#141413\"/><circle cx=\"25.5\" cy=\"11\" r=\"3.8\" fill=\"#141413\"/><rect x=\"31.7\" y=\"7.2\" width=\"7.6\" height=\"7.6\" fill=\"#141413\"/><circle cx=\"5.5\" cy=\"29\" r=\"3.8\" fill=\"#141413\"/><rect x=\"11.7\" y=\"25.2\" width=\"7.6\" height=\"7.6\" fill=\"#141413\"/><circle cx=\"25.5\" cy=\"29\" r=\"3.8\" fill=\"#141413\"/><rect x=\"31.2\" y=\"24.7\" width=\"8.2\" height=\"8.2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.5\" stroke-dasharray=\"2.2 1.6\"/></svg></span>"
  },
  {
    slug: "shadowmatch",
    category: "puzzles",
    family: "picturelogic",
    nameKey: "game_shadowmatch",
    nameText: "Whose Shadow Is It?",
    descKey: "home_shadowmatch_desc",
    descText: "A picture and some black shadows: which shadow belongs to it? Six pictures per game, three levels - on Hard the same picture also appears turned or mirrored. Big buttons, no time limit, a hint when you are stuck.",
    popular: false,
    kids: true,
    added: "2026-10-17T00:20",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><path d=\"M3 22L11 12L19 22V33H3Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><rect x=\"7\" y=\"25\" width=\"5\" height=\"8\" fill=\"#141413\"/><path d=\"M21 22L29 12L37 22V33H21Z\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/></svg></span>"
  },
  {
    slug: "oddone",
    category: "puzzles",
    family: "picturelogic",
    nameKey: "game_oddone",
    nameText: "Find the Misfit",
    descKey: "home_oddone_desc",
    descText: "Several cards, all alike in one way except one: tap the one that does not belong. Drawings from the same group, or shapes that match in one feature. Six rounds per game, three levels, big buttons, no time limit, a hint when you are stuck.",
    popular: false,
    kids: true,
    added: "2026-10-17T00:30",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"10.5\" cy=\"10.5\" r=\"4.2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"22\" y=\"3\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"29.5\" cy=\"10.5\" r=\"4.2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"3\" y=\"22\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"10.5\" cy=\"29.5\" r=\"4.2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"22\" y=\"22\" width=\"15\" height=\"15\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"4\"/><rect x=\"26\" y=\"26\" width=\"7\" height=\"7\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "kleeberg",
    category: "strategy",
    family: "inarow",
    nameKey: "game_kleeberg",
    nameText: "Kleeberg",
    descKey: "home_kleeberg_desc",
    descText: "A building game for two on a pyramid of round fields: take turns putting hearts or clovers on free fields, but only on top of two filled fields. Three of your symbols in a straight line win.",
    popular: false,
    added: "2026-10-17T02:10",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><circle cx=\"20\" cy=\"7\" r=\"4.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"14\" cy=\"20\" r=\"4.5\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"26\" cy=\"20\" r=\"4.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"8\" cy=\"33\" r=\"4.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"20\" cy=\"33\" r=\"4.5\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"32\" cy=\"33\" r=\"4.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/></svg></span>"
  },
  {
    slug: "weidefreunde",
    category: "race",
    family: "dicegames",
    nameKey: "game_weidefreunde",
    nameText: "Pasture Friends",
    descKey: "home_weidefreunde_desc",
    descText: "A card-and-dice game for children: roll the animal die and collect the five farm animals - cow, sheep, pig, hen and horse - on your own pasture. Pictures only, no reading needed, no time limit. Against the computer or with up to four players on one device.",
    popular: false,
    kids: true,
    added: "2026-10-17T13:00",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"4\" width=\"15\" height=\"19\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"10.5\" cy=\"13\" r=\"4.5\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><circle cx=\"10.5\" cy=\"13\" r=\"1.4\" fill=\"#141413\"/><rect x=\"20\" y=\"4\" width=\"15\" height=\"19\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><path d=\"M24 15L27.5 9L31 15Z\" fill=\"#141413\"/><rect x=\"9\" y=\"26\" width=\"14\" height=\"12\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><circle cx=\"13\" cy=\"30\" r=\"1.4\" fill=\"#141413\"/><circle cx=\"19\" cy=\"34\" r=\"1.4\" fill=\"#141413\"/><path d=\"M26 33H36\" stroke=\"#141413\" stroke-width=\"2.2\" stroke-dasharray=\"3 2\"/></svg></span>"
  },
  {
    slug: "zoowurf",
    category: "race",
    family: "dicegames",
    nameKey: "game_zoowurf",
    nameText: "Zoo Toss",
    descKey: "home_zoowurf_desc",
    descText: "A dice game for children: roll the animal dice and fill the card with the animals it shows - lion, elephant, giraffe, monkey and penguin. Pictures only, no reading needed, no time limit. Against the computer or with up to four players on one device.",
    popular: false,
    kids: true,
    added: "2026-10-17T19:00",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" rx=\"7\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.6\"/><ellipse cx=\"20\" cy=\"26\" rx=\"8\" ry=\"6\" fill=\"#141413\"/><ellipse cx=\"10\" cy=\"19\" rx=\"3\" ry=\"4\" fill=\"#141413\"/><ellipse cx=\"16\" cy=\"12\" rx=\"3\" ry=\"4.5\" fill=\"#141413\"/><ellipse cx=\"24\" cy=\"12\" rx=\"3\" ry=\"4.5\" fill=\"#141413\"/><ellipse cx=\"30\" cy=\"19\" rx=\"3\" ry=\"4\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "pfotenwurf",
    category: "race",
    family: "dicegames",
    nameKey: "game_pfotenwurf",
    nameText: "Critter Roll",
    descKey: "home_pfotenwurf_desc",
    descText: "A dice game for children with animal dice: roll up to three times, keep the animals you want and fill your sheet - lions, elephants, two or more the same, all different. The paw is a joker. Pictures only, no sums. Alone, against the computer or with up to four players on one device.",
    popular: false,
    kids: true,
    added: "2026-10-25T18:00",
    noRead: true,
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" rx=\"7\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.6\"/><rect x=\"8\" y=\"8\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"21\" y=\"8\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><rect x=\"8\" y=\"21\" width=\"11\" height=\"11\" rx=\"2\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2\"/><ellipse cx=\"26.5\" cy=\"28.5\" rx=\"4\" ry=\"3\" fill=\"#141413\"/><circle cx=\"22.5\" cy=\"24\" r=\"1.6\" fill=\"#141413\"/><circle cx=\"26.5\" cy=\"22.5\" r=\"1.6\" fill=\"#141413\"/><circle cx=\"30.5\" cy=\"24\" r=\"1.6\" fill=\"#141413\"/><circle cx=\"13.5\" cy=\"13.5\" r=\"2.4\" fill=\"#141413\"/><circle cx=\"26.5\" cy=\"13.5\" r=\"2.4\" fill=\"#141413\"/><circle cx=\"13.5\" cy=\"26.5\" r=\"2.4\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "slidepuzzle",
    category: "puzzles",
    nameKey: "game_slidepuzzle",
    nameText: "Sliding Puzzle",
    descKey: "home_slidepuzzle_desc",
    descText: "Slide the numbered tiles into order with the gap at the bottom right. Every puzzle can be solved; 3 × 3, 4 × 4 or 5 × 5, with hints and no timer.",
    popular: false,
    added: "2026-10-25T19:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" rx=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.6\"/><g fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.8\"><rect x=\"7\" y=\"7\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"16\" y=\"7\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"25\" y=\"7\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"7\" y=\"16\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"16\" y=\"16\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"25\" y=\"16\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"7\" y=\"25\" width=\"8\" height=\"8\" rx=\"1.5\"/><rect x=\"16\" y=\"25\" width=\"8\" height=\"8\" rx=\"1.5\"/></g><path d=\"M27 29H32M30 27L32 29L30 31\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg></span>"
  },
  {
    slug: "hanoi",
    category: "puzzles",
    nameKey: "game_hanoi",
    nameText: "Tower of Hanoi",
    descKey: "home_hanoi_desc",
    descText: "Move the whole tower of discs to the right rod, one disc at a time, never a bigger disc on a smaller one. 3 to 8 discs, move counter, undo and hints.",
    popular: false,
    added: "2026-10-25T19:01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><path d=\"M4 34H36M10 34V10M20 34V10M30 34V10\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.2\" stroke-linecap=\"round\"/><rect x=\"4\" y=\"27\" width=\"12\" height=\"5\" rx=\"1.5\" fill=\"#141413\"/><rect x=\"5.5\" y=\"21\" width=\"9\" height=\"5\" rx=\"1.5\" fill=\"#141413\"/><rect x=\"7\" y=\"15\" width=\"6\" height=\"5\" rx=\"1.5\" fill=\"#141413\"/><path d=\"M30 6L31.2 8.6L34 8.8L31.9 10.6L32.6 13.4L30 11.9L27.4 13.4L28.1 10.6L26 8.8L28.8 8.6Z\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "nim",
    category: "strategy",
    nameKey: "game_nim",
    nameText: "Nim",
    descKey: "home_nim_desc",
    descText: "Take stones from the heaps in turn - whoever takes the last stone wins (or, in misère, loses). Against the computer at three levels or with two players.",
    popular: false,
    added: "2026-10-25T19:02",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" rx=\"4\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.6\"/><g fill=\"#141413\"><circle cx=\"11\" cy=\"11\" r=\"3.2\"/><circle cx=\"11\" cy=\"20\" r=\"3.2\"/><circle cx=\"20\" cy=\"20\" r=\"3.2\"/><circle cx=\"11\" cy=\"29\" r=\"3.2\"/><circle cx=\"20\" cy=\"29\" r=\"3.2\"/><circle cx=\"29\" cy=\"29\" r=\"3.2\"/></g></svg></span>"
  },
  {
    slug: "teufelsieben",
    category: "party",
    nameKey: "game_teufelsieben",
    nameText: "Devilish Seven",
    descKey: "home_teufelsieben_desc",
    descText: "A push-your-luck card game: reveal cards one by one, then stop in time. Repeating a number makes you bust; runs of four or more numbers earn a bonus. 2 to 6 players, against the computer or on one device.",
    popular: false,
    added: "2026-10-25T20:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"8\" y=\"3\" width=\"24\" height=\"34\" rx=\"3\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.6\"/><text x=\"20\" y=\"27\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"700\" font-size=\"17\" fill=\"#141413\">7</text><path d=\"M14 9V14M20 8V14M26 9V14M14 14H26\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg></span>"
  },
  {
    slug: "advent",
    category: "puzzles",
    family: "latin",
    nameKey: "game_advent",
    nameText: "Puzzle Advent Calendar",
    descKey: "home_advent_desc",
    descText: "24 doors, one small puzzle behind each: Light Switch, mini Sudoku, picture logic, Futoshiki, Skyscrapers and Calcudoku. A door opens on its day in December once the one before is solved.",
    popular: false,
    added: "2026-10-26T12:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"4\" y=\"4\" width=\"32\" height=\"32\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.6\"/><path d=\"M4 15H36M4 26H36M15 4V36M26 4V36\" stroke=\"#141413\" stroke-width=\"1.6\"/><rect x=\"15\" y=\"15\" width=\"11\" height=\"11\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "gipfelwurf",
    category: "race",
    family: "dicegames",
    nameKey: "game_gipfelwurf",
    nameText: "Ridge Roll",
    descKey: "home_gipfelwurf_desc",
    descText: "A push-your-luck dice game: roll three dice - two choose the ridge, the third the steps. Climb on or make camp; a roll that misses your ridge loses the climbing of the turn. Huts keep you safe, crevasses send you back. 2 to 4 players, against the computer or on one device.",
    popular: false,
    added: "2026-10-26T13:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><path d=\"M3 35L15 13L21 22L27 9L37 35Z\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.6\" stroke-linejoin=\"round\"/><path d=\"M27 9V2L33 4.5L27 7\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"1.6\" stroke-linejoin=\"round\"/><circle cx=\"16\" cy=\"29\" r=\"2.2\" fill=\"#141413\"/><circle cx=\"24\" cy=\"29\" r=\"2.2\" fill=\"#141413\"/></svg></span>"
  },
  {
    slug: "zahlenfaden",
    category: "puzzles",
    nameKey: "game_zahlenfaden",
    nameText: "Number Thread",
    descKey: "home_zahlenfaden_desc",
    descText: "Draw one line from number 1 upwards that goes through every square exactly once. A logic puzzle in three sizes, with one solution each, undo and hint.",
    popular: false,
    added: "2026-12-24T00:05",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><rect x=\"3\" y=\"3\" width=\"34\" height=\"34\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"2.2\"/><polyline points=\"11,11 29,11 29,20 11,20 11,29 29,29\" fill=\"none\" stroke=\"#141413\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"6\" y=\"6\" width=\"11\" height=\"11\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.8\"/><text x=\"11.5\" y=\"14.7\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"700\" font-size=\"9\" fill=\"#141413\">1</text><rect x=\"23\" y=\"23\" width=\"11\" height=\"11\" fill=\"#fff\" stroke=\"#141413\" stroke-width=\"1.8\"/><text x=\"28.5\" y=\"31.7\" text-anchor=\"middle\" font-family=\"sans-serif\" font-weight=\"700\" font-size=\"9\" fill=\"#141413\">2</text></svg></span>"
  },
  {
    slug: "zahlenbild",
    category: "puzzles",
    nameKey: "game_zahlenbild",
    nameText: "Dot Picture",
    descKey: "home_zahlenbild_desc",
    descText: "Join the numbered dots in order - 1, 2, 3 ... - and a picture appears. Easy with big dots for children, up to very hard with many dots close together for adults. Simple pictures drawn just for this game, undo, hint and a magnified view.",
    popular: false,
    kids: true,
    added: "2026-10-31T12:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><polyline points=\"8,32 8,18 20,7 32,18 32,32\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.2\" stroke-linejoin=\"round\"/><g fill=\"#141413\"><circle cx=\"8\" cy=\"32\" r=\"2.4\"/><circle cx=\"8\" cy=\"18\" r=\"2.4\"/><circle cx=\"20\" cy=\"7\" r=\"2.4\"/><circle cx=\"32\" cy=\"18\" r=\"2.4\"/><circle cx=\"32\" cy=\"32\" r=\"2.4\"/></g></svg></span>"
  },
  {
    slug: "irrgarten",
    category: "puzzles",
    nameKey: "game_irrgarten",
    nameText: "Maze",
    descKey: "home_irrgarten_desc",
    descText: "Find the way through a maze from the start to the goal. Easy with wide passages for children, up to very hard with a big grid. Every maze made by the program, tap or draw, hint and back. Also with two or three figures, each to its own goal.",
    popular: false,
    added: "2026-11-01T12:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><path d=\"M4 4H36V36H4Z M12 4V20 M4 28H20 M20 12V28 M28 12H36 M28 12V36\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.4\" stroke-linecap=\"square\"/><circle cx=\"8\" cy=\"8\" r=\"2.6\" fill=\"#141413\"/><path d=\"M31 33V24L35 26L31 28\" fill=\"#141413\" stroke=\"#141413\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/></svg></span>"
  },
  {
    slug: "suchbild",
    category: "puzzles",
    nameKey: "game_suchbild",
    nameText: "Hidden Odd Ones",
    descKey: "home_suchbild_desc",
    descText: "A page full of the same little sign - and a few that are different. Find them all. Easy with big faces for children, up to very hard with tiny mirrored letters. No time limit, hint and magnify.",
    popular: false,
    added: "2026-11-01T12:01",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg viewBox=\"0 0 40 40\"><g fill=\"none\" stroke=\"#141413\" stroke-width=\"2\"><circle cx=\"8\" cy=\"8\" r=\"4\"/><circle cx=\"20\" cy=\"8\" r=\"4\"/><circle cx=\"32\" cy=\"8\" r=\"4\"/><circle cx=\"8\" cy=\"20\" r=\"4\"/><rect x=\"16\" y=\"16\" width=\"8\" height=\"8\"/><circle cx=\"32\" cy=\"20\" r=\"4\"/><circle cx=\"8\" cy=\"32\" r=\"4\"/><circle cx=\"20\" cy=\"32\" r=\"4\"/><circle cx=\"32\" cy=\"32\" r=\"4\"/><circle cx=\"20\" cy=\"20\" r=\"8.5\" stroke-width=\"2.6\"/></g></svg></span>"
  },
  {
    slug: "viererzug",
    category: "strategy",
    family: "inarow",
    nameKey: "game_viererzug",
    nameText: "Four Moves",
    descKey: "home_viererzug_desc",
    descText: "Put four stones each on a small 5 x 5 board, then slide them one step at a time: four in a row or in a square wins. Local 2-player or vs. the built-in engine, three levels, hint and undo.",
    popular: false,
    added: "2026-11-18T12:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2.25\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\" rx=\"2\"/><circle cx=\"7.5\" cy=\"7.5\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"7.5\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"7.5\" cy=\"16.5\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"16.5\" cy=\"16.5\" r=\"2.2\" fill=\"#141413\" stroke=\"none\"/></svg></span>"
  },
  {
    slug: "zahlenschritt",
    category: "puzzles",
    family: "math",
    nameKey: "game_zahlenschritt",
    nameText: "Step Numbers",
    descKey: "home_zahlenschritt_desc",
    descText: "Write numbers into the middle of your sheet, then turn up cards and write each one next to its neighbour: one less on the left, one more on the right. Local 2-player or vs. the built-in engine, three levels with 0-5, 0-9 and 0-15, and a hint.",
    popular: false,
    added: "2026-11-18T18:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"1.5\" y=\"8\" width=\"6\" height=\"8\"/><rect x=\"9\" y=\"8\" width=\"6\" height=\"8\" fill=\"#141413\"/><rect x=\"16.5\" y=\"8\" width=\"6\" height=\"8\"/><path d=\"M4.5 4.5v1.5M12 4.5v1.5M19.5 4.5v1.5M4.5 19v1.5M12 19v1.5M19.5 19v1.5\"/></svg></span>"
  },
  {
    slug: "poch",
    category: "party",
    family: "casino",
    nameKey: "game_poch",
    nameText: "Poch",
    descKey: "home_poch_desc",
    descText: "Poch, the old German card game, against 1 to 3 computers: every hand starts with chips on nine pools, the cards of the pay suit win them, then you bet on your best pair or set and finally play your cards out in runs. Six hands, three levels, and a hint. Played with chips that are only points.",
    popular: false,
    added: "2026-11-21T14:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2\" y=\"2\" width=\"6\" height=\"6\" rx=\"1.2\"/><rect x=\"9\" y=\"2\" width=\"6\" height=\"6\" rx=\"1.2\"/><rect x=\"16\" y=\"2\" width=\"6\" height=\"6\" rx=\"1.2\"/><rect x=\"2\" y=\"9\" width=\"6\" height=\"6\" rx=\"1.2\"/><circle cx=\"12\" cy=\"12\" r=\"2.6\" fill=\"#141413\"/><rect x=\"16\" y=\"9\" width=\"6\" height=\"6\" rx=\"1.2\"/><rect x=\"2\" y=\"16\" width=\"6\" height=\"6\" rx=\"1.2\"/><rect x=\"9\" y=\"16\" width=\"6\" height=\"6\" rx=\"1.2\"/><rect x=\"16\" y=\"16\" width=\"6\" height=\"6\" rx=\"1.2\"/></svg></span>"
  },
  {
    slug: "dreitafeln",
    category: "strategy",
    family: "inarow",
    nameKey: "game_dreitafeln",
    nameText: "Three Grids",
    descKey: "home_dreitafeln_desc",
    descText: "Noughts and crosses on three boards at once: take one of three face-up number cards and put your mark on that field of a board. Win two boards first. Local 2-player or vs. the built-in engine, three levels, a hint and undo.",
    popular: false,
    added: "2026-11-26T12:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"1\" y=\"8\" width=\"6.5\" height=\"6.5\"/><rect x=\"8.75\" y=\"8\" width=\"6.5\" height=\"6.5\"/><rect x=\"16.5\" y=\"8\" width=\"6.5\" height=\"6.5\"/><path d=\"M2.8 9.8l2.9 2.9M5.7 9.8l-2.9 2.9\"/><circle cx=\"12\" cy=\"11.25\" r=\"1.7\"/><path d=\"M18.3 9.8l2.9 2.9M21.2 9.8l-2.9 2.9\"/><path d=\"M4 18v2.5M12 18v2.5M20 18v2.5\"/></svg></span>"
  },
  {
    slug: "maeusekreis",
    category: "strategy",
    family: "hunt",
    nameKey: "game_maeusekreis",
    nameText: "Mouse Ring",
    descKey: "home_maeusekreis_desc",
    descText: "A cat chases a mouse around a circle of points. The mouse keeps to the circle, the cat may cut across the dashed lines, and it has only so many steps. Local 2-player or vs. the built-in engine as cat or mouse, three boards, a hint and undo.",
    popular: false,
    added: "2026-11-26T13:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M3.6 9.2L20.4 14.8\" stroke-dasharray=\"2 2\"/><circle cx=\"12\" cy=\"3\" r=\"2.4\" fill=\"#141413\" stroke=\"none\"/><circle cx=\"12\" cy=\"21\" r=\"2.2\" fill=\"#ffffff\"/></svg></span>"
  },
  {
    slug: "zahlenschloss",
    category: "puzzles",
    nameKey: "game_zahlenschloss",
    nameText: "Lock Logic",
    descKey: "home_zahlenschloss_desc",
    descText: "Find the secret code of a lock from a few fixed clues: which digits are right, and which are at the right place. Every puzzle has exactly one solution. Three levels with three or four digits, notes and a hint.",
    popular: false,
    added: "2026-11-26T14:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 10V7a5 5 0 0 1 10 0v3\"/><rect x=\"3\" y=\"10\" width=\"18\" height=\"12\" rx=\"2\"/><path d=\"M8 14v4M12 14v4M16 14v4\"/></svg></span>"
  },
  {
    slug: "wuerfelspur",
    category: "race",
    family: "dicegames",
    nameKey: "game_wuerfelspur",
    nameText: "Dice Drift",
    descKey: "home_wuerfelspur_desc",
    descText: "Roll the die and draw one line from your last dot in the direction the table shows. Who reaches the bottom row first wins. Local 2-player or vs. the built-in engine.",
    popular: false,
    added: "2026-12-12T03:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"1.8\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M5 3v6l5 5v7\"/><path d=\"M19 3v5l-3 4 3 3v6\" stroke-dasharray=\"2.6 2\"/><circle cx=\"5\" cy=\"3\" r=\"1.6\" fill=\"#141413\"/><circle cx=\"19\" cy=\"3\" r=\"1.6\" fill=\"#fff\"/></svg></span>"
  },
  {
    slug: "linienwaechter",
    category: "puzzles",
    nameKey: "game_linienwaechter",
    nameText: "Line Guards",
    descKey: "home_linienwaechter_desc",
    descText: "Put one guard in every area so that no two guards share a row, column or diagonal - not even far apart. Three sizes; every puzzle has one solution.",
    popular: false,
    added: "2026-12-22T03:00",
    icon: "<span class=\"game-select-icon-svg\" aria-hidden=\"true\"><svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#141413\" stroke-width=\"2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><rect x=\"2.5\" y=\"2.5\" width=\"19\" height=\"19\"/><path d=\"M9 2.5V15H2.5M15 21.5V9H21.5\"/><circle cx=\"5.5\" cy=\"5.5\" r=\"1.6\" fill=\"#141413\"/><circle cx=\"12\" cy=\"18\" r=\"1.6\" fill=\"#141413\"/><circle cx=\"18.5\" cy=\"12\" r=\"1.6\" fill=\"#141413\"/></svg></span>"
  }
];

// Search vocabulary is kept with the catalogue instead of being repeated in
// each translation file. Entries are deliberately broad and multilingual.
const SEARCH_TERMS = {
  cards: ["cards", "card game", "card games", "karten", "kartenspiel", "kartenspiele", "cartes", "cartas", "carte", "kaarten", "karty", "карти", "карты", "карточные игры", "カード", "纸牌", "أوراق اللعب"],
  solitaire: ["solitaire", "solitär", "solitaer", "patience", "пасьянс", "ソリティア", "纸牌接龙", "سوليتير"],
  dice: ["dice", "würfel", "wuerfel", "würfelspiel", "wuerfelspiel", "dados", "dé", "des", "dadi", "dobbel", "kostki", "кубики", "кости", "サイコロ", "骰子", "نرد"],
  kids: ["kids", "children", "childrens", "kinder", "kinderspiele", "enfants", "niños", "bambini", "kinderen", "dzieci", "діти", "дети", "子ども", "儿童", "أطفال"],
  two: ["two players", "two player", "2 players", "zu zweit", "deux joueurs", "dos jugadores", "due giocatori", "twee spelers", "dwóch graczy", "удвох", "два игрока", "二人", "两人", "لاعبان"]
};
const CARD_GAMES = new Set(["durak", "doppelkopf", "trix", "romme", "skat", "bridge", "poker", "canasta", "klondike", "freecell", "spidersolitaire", "maumau", "schwimmen", "cardduel", "cardtactics", "pairs", "war", "oldmaid", "concan", "blackjack", "schafkopf", "pyramidsolitaire"]);
const SOLITAIRE_GAMES = new Set(["klondike", "freecell", "spidersolitaire", "pyramidsolitaire", "pegsolitaire"]);
// Former names (task 287): still found by the search, shown nowhere.
const OLD_NAMES = {
  freecell: ["freecell", "free cell", "フリーセル", "空当接龙", "свободная ячейка", "вільна комірка"],
  kakuro: ["kakuro", "какуро", "卡库罗", "كاكورو"]
};
const MORE_POPULAR = new Set(["go", "sudoku", "ludo", "yatzy", "mahjong", "klondike", "poker", "pairs"]);
GAMES_CATALOG.forEach((game) => {
  if (MORE_POPULAR.has(game.slug)) game.popular = true;
  game.keywords = [];
  if (CARD_GAMES.has(game.slug)) game.keywords.push(...SEARCH_TERMS.cards);
  if (SOLITAIRE_GAMES.has(game.slug)) game.keywords.push(...SEARCH_TERMS.solitaire);
  if (OLD_NAMES[game.slug]) game.keywords.push(...OLD_NAMES[game.slug]);
  if (game.category === "race" || game.slug === "yatzy") game.keywords.push(...SEARCH_TERMS.dice);
  if (game.kids === true) game.keywords.push(...SEARCH_TERMS.kids);
  if (/two players|local 2-player|two-player/i.test(game.descText)) game.keywords.push(...SEARCH_TERMS.two);
});

// Store apps (task 248): games that are not in the apps yet leave the
// catalog (home page, categories, search, related games); the list itself
// is PGStore.HIDDEN_GAMES in store.js.
if (typeof window !== "undefined" && window.PGStore && window.PGStore.isHidden) {
  for (let i = GAMES_CATALOG.length - 1; i >= 0; i--) if (window.PGStore.isHidden(GAMES_CATALOG[i].slug)) GAMES_CATALOG.splice(i, 1);
}
