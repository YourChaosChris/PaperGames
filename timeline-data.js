/* Origin dates for the timeline on history.html. One source: tools/timeline.js
   writes the list from it, history-timeline.js words the dates in the reader's
   language, tests/timeline.js checks it against the history texts.
   [slug, sort year (negative = BCE), date kind, value]
   kinds: year, about (circa year), before, decade, century, early (century),
   late (century), antiquity, millennium. "unknown": no reliable date.
   "own": PaperGames' own game, with what it grew from. */
var TIMELINE = [
  ["senet", -3100, "about"], ["ur", -2600, "about"], ["morris", -1400, "about"], ["irrgarten", -1000, "antiquity"],
  ["go", -350, "century", -4], ["tictactoe", -50, "century", -1],
  ["hnefatafl", 400, "about"], ["mancala", 500, "millennium", 1], ["chess", 550, "century", 6],
  ["xiangqi", 950, "century", 10], ["shogi", 1000, "about"], ["checkers", 1150, "century", 12], ["domino", 1250, "century", 13],
  ["alquerque", 1283, "year"], ["foxandgeese", 1350, "century", 14], ["poch", 1450, "century", 15],
  ["bingo", 1530, "about"], ["fanorona", 1550, "century", 16], ["backgammon", 1650, "century", 17], ["pegsolitaire", 1697, "year"],
  ["tablut", 1732, "year"], ["blackjack", 1750, "century", 18], ["schafkopf", 1782, "year"],
  ["skat", 1810, "about"], ["tangram", 1813, "year"], ["poker", 1820, "early", 19], ["oldmaid", 1821, "year"], ["war", 1833, "year"],
  ["seega", 1836, "year"], ["concan", 1850, "century", 19], ["durak", 1851, "century", 19], ["doppelkopf", 1852, "century", 19],
  ["klondike", 1853, "century", 19], ["zahlenbild", 1854, "century", 19], ["slidepuzzle", 1880, "year"], ["dotsandboxes", 1881, "decade", 1880],
  ["reversi", 1882, "decade", 1880], ["hanoi", 1883, "year"], ["halma", 1883, "year"], ["bridge", 1886, "year"],
  ["sternhalma", 1892, "year"], ["matches", 1893, "year"], ["ludo", 1896, "year"], ["linkpairs", 1897, "year"],
  ["animalchess", 1900, "about"], ["nim", 1901, "year"], ["pentomino", 1907, "year"], ["pairs", 1910, "early", 20],
  ["gomoku", 1911, "early", 20], ["spidersolitaire", 1920, "early", 20], ["admiralsgrid", 1930, "decade", 1930],
  ["canasta", 1939, "about"], ["hex", 1942, "year"], ["kakuro", 1950, "year"], ["trix", 1951, "century", 20],
  ["suchbild", 1952, "century", 20], ["yatzy", 1956, "year"], ["bullsandcows", 1969, "before", 1970], ["fourinarow", 1974, "year"],
  ["freecell", 1978, "year"], ["sudoku", 1979, "year"], ["animalsudoku", 1979, "year"], ["cratepusher", 1981, "year"],
  ["mahjong", 1981, "year"], ["nonogram", 1987, "year"], ["amazons", 1988, "year"], ["slitherlink", 1989, "year"],
  ["minesweeper", 1990, "year"], ["killersudoku", 1991, "decade", 1990], ["lightswitch", 1995, "year"], ["wallmaze", 1997, "late", 20],
  ["marblepush", 1999, "late", 20], ["noneighbors", 2001, "year"], ["catplaces", 2003, "year"], ["calcudoku", 2004, "about"],
  ["futoshiki", 2005, "decade", 2000], ["zahlenfaden", 2006, "decade", 2000], ["twenty48", 2014, "year"],

  ["baghchal", 0, "unknown"], ["surakarta", 0, "unknown"], ["konane", 0, "unknown"], ["yut", 0, "unknown"],
  ["snakesladders", 0, "unknown"], ["klappenkasten", 0, "unknown"], ["steckwuerfeln", 0, "unknown"],
  ["schwimmen", 0, "unknown"], ["maumau", 0, "unknown"], ["romme", 0, "unknown"], ["pyramidsolitaire", 0, "unknown"],
  ["categories", 0, "unknown"], ["tenpairs", 0, "unknown"], ["differences", 0, "unknown"], ["rechengitter", 0, "unknown"],
  ["hashi", 0, "unknown"], ["skyscrapers", 0, "unknown"], ["shapesort", 0, "unknown"],

  // PaperGames' own games; the third field names what they grew from.
  ["dreitafeln", 2026, "own", "row"], ["kleeberg", 2026, "own", "row"], ["viererzug", 2026, "own", "morris"],
  ["sternjagd", 2026, "own", "dicechase"], ["arrowludo", 2026, "own", "ludo"], ["blockers", 2026, "own", "dicechase"],
  ["cardtactics", 2026, "own", "halma"], ["maeusekreis", 2026, "own", "foxandgeese"], ["linienwaechter", 2026, "own", "queens"],
  ["rings", 2026, "own", "alberti"], ["loosen", 2026, "own", "chineserings"], ["glidelanes", 2026, "own", "slidepuzzle"],
  ["cake", 2026, "own", "zebra"], ["zahlenschloss", 2026, "own", "bullsandcows"], ["wuerfelspur", 2026, "own", "dots"],
  ["zahlenschritt", 2026, "own", "paper"], ["shadowmatch", 2026, "own", "silhouettes"], ["patternrow", 2026, "own", "matrices"],
  ["oddone", 2026, "own", "tests"], ["weidefreunde", 2026, "own", "dicepictures"], ["zoowurf", 2026, "own", "dicepictures"],
  ["pfotenwurf", 2026, "own", "yacht"], ["teufelsieben", 2026, "own", "risk"], ["gipfelwurf", 2026, "own", "pig"],
  ["adventurebook", 2026, "own", "roleplay"], ["forestvillage", 2026, "own", "workers"], ["villains", 2026, "own", "grimm"],
  ["cardduel", 2026, "own", "collectible"], ["advent", 2026, "own", "calendar"]
];
// Section of an entry, in page order.
var TIMELINE_EPOCHS = ["ancient", "middle", "early", "c19", "c20a", "c20b", "now", "unknown", "own"];
function timelineEpoch(e) {
  if (e[2] === "unknown" || e[2] === "own") return e[2];
  var y = e[1];
  return y < 500 ? "ancient" : y < 1500 ? "middle" : y < 1800 ? "early" : y < 1900 ? "c19" : y < 1970 ? "c20a" : y < 2000 ? "c20b" : "now";
}
if (typeof module !== "undefined") module.exports = { TIMELINE: TIMELINE, TIMELINE_EPOCHS: TIMELINE_EPOCHS, timelineEpoch: timelineEpoch };
