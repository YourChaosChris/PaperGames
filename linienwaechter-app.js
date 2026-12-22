// linienwaechter-app.js
// Wires the Line Guards core to linienwaechter.html through the shared
// RegionPuzzle page logic (region-puzzle.js): pick a size and press "New
// puzzle". Areas are told apart by thick lines. A tap sets or clears a guard;
// a guard that shares a row, column, diagonal or area with another is marked.

(function () {
  function readOptions() {
    const levelEl = document.getElementById("linienwaechter-level-inline");
    return { difficulty: levelEl ? levelEl.value : "medium" };
  }

  function applyOptions(options) {
    const levelEl = document.getElementById("linienwaechter-level-inline");
    if (levelEl && options.difficulty) levelEl.value = options.difficulty;
  }

  function init() {
    RegionPuzzle.init({
      prefix: "linienwaechter",
      saveKey: "einkchess_save_linienwaechter",
      statsKey: "linienwaechter",
      startButtonId: "start-linienwaechter-game",
      statusId: "offline-linienwaechter-status",
      readOptions,
      applyOptions,
      daily: { buttonId: "daily-linienwaechter-button", options: { difficulty: "medium" } },
      generate(options, done, rng) {
        let p = null;
        while (!p) p = LinienwaechterCore.generatePuzzle(options.difficulty, rng);
        done({
          rows: p.rows,
          cols: p.cols,
          maxDigit: 1,
          regions: p.regions,
          labels: p.regions.map(() => ""),
          givens: new Array(p.rows * p.cols).fill(0),
          solution: p.solution,
          symbol: "●",
          toggle: true,
          style: "solid",
          boxes: false
        });
      },
      simpleHint: true,
      findConflicts: (p, grid) => LinienwaechterCore.findConflicts(p.rows, p.cols, p.regions, grid),
      isComplete: (p, grid) => LinienwaechterCore.isComplete(p.rows, p.cols, p.regions, grid),
      regionAria: (p, region) => "area " + (region + 1)
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
