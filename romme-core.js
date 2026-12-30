// romme-core.js
// Rules engine for Rommé (German rummy) - no DOM here; the page is
// romme-app.js, the computer player romme-ai.js.
//
// Version played here, as decided for PaperGames on 06.10.2026 after the
// German Wikipedia article "Rommé" (https://de.wikipedia.org/wiki/Romm%C3%A9):
//   - 110 cards: two packs of 52 plus 6 jokers. 2 to 4 players.
//   - The dealer gets 14 cards, everyone else 13. No card starts face up:
//     the dealer begins and ends that first turn by discarding.
//   - A turn: draw the top card of the stock or take the top discard;
//     lay out new melds and/or add cards to melds on the table; discard
//     one card. (The dealer's first turn starts without drawing.)
//   - Melds: sets of three or four cards of one rank in different suits
//     (no suit twice, even with two packs), and runs of at least three
//     cards of one suit in order. The Ace goes after the King (Q-K-A) or
//     before the Two (A-2-3), never round the corner (K-A-2).
//   - Jokers stand for any card.
//   - First meld ("Erstauslage"): at least `threshold` points (30, 40 or
//     51, default 40) laid out in one turn. Before it a player may not
//     add to melds on the table.
//   - Card values: Jack, Queen, King 10; Two to Ten their number; Ace 11,
//     but 1 in a run A-2-3 when counting the first meld. A joker counts as
//     the card it stands for in the first meld, and 20 in a hand.
//   - After their first meld a player may add cards to ANY meld on the
//     table, whoever laid it out (unlike Concan).
//   - Joker swap: a player who has made the first meld and holds the card
//     a joker on the table stands for may exchange them; the joker must be
//     laid out again at once in a new meld (so the swap is only allowed
//     when such a meld is possible).
//   - Whoever has no cards left ends the round. The others count the
//     cards in their hands as penalty points.
// PaperGames rules (not from the source, marked on the rules page):
//   - Only a player who has made the first meld may swap a joker.
//   - If the stock runs out, the discard pile except its top card is
//     shuffled and becomes the new stock.
// Settings (06.10.2026, players' wishes):
//   - rounds: 1, 3, 5, 10, 20 or 25 (default 1). Penalty points add up
//     over the rounds; after the last one the fewest points win, a tie at
//     the top is a draw (matchResult).
//   - takeRule, a house rule (default off, not usual Rommé): after the
//     first meld a player may take a natural card from any meld on the
//     table as long as at least three cards stay there as a valid meld -
//     from a run only the first or the last card, from a set of four any
//     one; never a joker. The taken card must go into a NEW meld in the
//     same turn; while one is still in hand the player may not discard.
//     "Take back" (cancelPending) puts table and hand back as they were
//     before the first take of the turn.
//     A taken card may also be swapped for a joker on the table (asked
//     for by a player on 07.10.2026); the duty then passes to the joker:
//     it must go into a NEW meld in the same turn - it may not be added
//     to a meld, not even with jokerLayoffRule - so the swap is only
//     allowed when the joker can form such a meld.
//   - discardRule, a variant (default off; Wikipedia, "Rommé"): the top
//     discard may only be taken to be laid out in a meld in the same turn
//     (before the first meld it belongs to the first meld). Until it lies
//     on the table the player may not discard. PaperGames rule: if that
//     doesn't work out, "returnDiscard" puts it back on the discard pile
//     (dissolving staged melds that hold it) and draws from the stock.
//   - splitRule, a house rule (default off, not usual Rommé; asked for by a
//     player on 06.10.2026): after the first meld a player may split a run
//     on the table, their own or another player's, with a hand card of the
//     same rank and suit as a natural card in it (the second pack makes
//     that possible). The first run ends with the card already there, the
//     second starts with the new one; both need at least three cards and
//     both belong to the owner of the old run. Not where a joker stands
//     for that card; sets are never split. Like adding a card, a split is
//     allowed several times per turn.
//   - jokerLayoffRule, a house rule (default off; asked for by a player on
//     06.10.2026): a joker won by a swap must still go on the table in the
//     same turn, but it may also be added to any meld on the table, own or
//     another player's, the one it came from included. The swap is then
//     allowed when the joker fits into a new meld or onto at least one
//     meld on the table. Until it lies there, nothing else may be added
//     and no card discarded; it can't be used to split a run.
//   - A joker added to a run with room at both ends goes to the end the
//     player chooses (move "extend" with `end`; task 106, 24.10.2026).
//     So does a joker left over in a new run, e.g. Q, K and a joker as
//     J-Q-K or Q-K-A (move "meld" with `low`; task 214, 10.11.2026).
//   - handRule, "Hand-Rommé" (default off; asked for by a player on
//     24.10.2026, after pagat.com "Rummy"; the sources differ in detail,
//     PaperGames fixed it like this): nobody lays out or adds to melds
//     during the round and there is no minimum for the first meld. A
//     player may lay out only when ALL their hand cards go into melds in
//     one turn (staged like a first meld); one last card may go on the
//     discard pile. That ends the round and the losers' penalty points
//     count double.
//   - Laying out from the hand (30.12.2026): whoever had not laid out
//     before and goes out in the turn of the first meld (one last card may
//     be discarded) always counts the round double, with or without
//     handRule. The minimum of the first meld stays.
//   - knockRule, "knocking" (default off, 3 or 4 players; asked for by a
//     player on 24.10.2026): after a discard a player who is neither the
//     discarder nor next to move may knock on that card before the next
//     player draws. The player to move decides: take the card themselves
//     (as from the discard pile) or leave it to the knocker, who
//     discards a card at once; then the player after the knocker moves,
//     the players in between miss this turn. Only the first knock counts.
//
// Card: { id, rank 1..13, suit "C"|"S"|"H"|"D" } or { id, joker: true }.
// Meld on the table: { owner, type: "set"|"run", entries: [{ card, rank,
// suit }] } - for a run in order, with rank 1 for a low Ace and 14 for a
// high one; a joker's entry says which card it stands for (in a set its
// suit is null: any suit the set does not have yet).

const RommeCore = (function () {
  const SUITS = ["C", "S", "H", "D"];
  const JOKERS = 6;
  const THRESHOLDS = [30, 40, 51];
  const DEFAULT_THRESHOLD = 40;
  const ROUND_CHOICES = [1, 3, 5, 10, 20, 25];

  function shuffle(arr, rng) {
    const random = rng || Math.random;
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(random() * (i + 1));
      const t = arr[i]; arr[i] = arr[j]; arr[j] = t;
    }
    return arr;
  }

  function clone(s) { return JSON.parse(JSON.stringify(s)); }

  function makeDeck() {
    const deck = [];
    let id = 0;
    for (let pack = 0; pack < 2; pack++) {
      SUITS.forEach((suit) => { for (let rank = 1; rank <= 13; rank++) deck.push({ id: id++, rank, suit }); });
    }
    for (let j = 0; j < JOKERS; j++) deck.push({ id: id++, joker: true });
    return deck;
  }

  // Value of a card in a hand (penalty).
  function handValue(card) {
    if (card.joker) return 20;
    if (card.rank === 1) return 11;
    return card.rank >= 11 ? 10 : card.rank;
  }

  // Value of a meld entry for the first meld.
  function entryValue(e, type) {
    const r = e.rank;
    if (type === "run") {
      if (r === 1) return 1;
      if (r === 14) return 11;
      return r >= 11 ? 10 : r;
    }
    if (r === 1) return 11;
    return r >= 11 ? 10 : r;
  }

  function meldValue(meld) {
    return meld.entries.reduce((t, e) => t + entryValue(e, meld.type), 0);
  }

  // The meld these cards form, or null. Jokers in a run fill gaps first,
  // then extend upwards, then downwards. Task 214: `low` (optional) is the
  // number of the remaining jokers that go below the lowest card, the
  // others go above (null if they don't fit there); see runJokerChoices.
  function buildMeld(cards, low) {
    if (cards.length < 3) return null;
    const naturals = cards.filter((c) => !c.joker);
    const jokers = cards.filter((c) => c.joker);
    if (!naturals.length) return null;
    // Set
    if (naturals.every((c) => c.rank === naturals[0].rank)) {
      const suits = new Set(naturals.map((c) => c.suit));
      if (suits.size === naturals.length && cards.length <= 4) {
        const rank = naturals[0].rank;
        return {
          type: "set",
          entries: naturals.sort((a, b) => SUITS.indexOf(a.suit) - SUITS.indexOf(b.suit))
            .map((c) => ({ card: c, rank, suit: c.suit }))
            .concat(jokers.map((c) => ({ card: c, rank, suit: null })))
        };
      }
    }
    // Run
    if (!naturals.every((c) => c.suit === naturals[0].suit)) return null;
    const suit = naturals[0].suit;
    const aces = naturals.filter((c) => c.rank === 1);
    const tries = aces.length ? [1, 14] : [0];
    for (const aceAs of tries) {
      const placed = naturals.map((c) => ({ card: c, rank: c.rank === 1 ? (aceAs || 1) : c.rank }));
      placed.sort((a, b) => a.rank - b.rank);
      let ok = true;
      for (let i = 1; i < placed.length; i++) if (placed[i].rank === placed[i - 1].rank) ok = false;
      if (!ok) continue;
      let gaps = 0;
      for (let i = 1; i < placed.length; i++) gaps += placed[i].rank - placed[i - 1].rank - 1;
      if (gaps > jokers.length) continue;
      const entries = [];
      let j = 0;
      for (let i = 0; i < placed.length; i++) {
        if (i > 0) for (let r = placed[i - 1].rank + 1; r < placed[i].rank; r++) entries.push({ card: jokers[j++], rank: r, suit });
        entries.push({ card: placed[i].card, rank: placed[i].rank, suit });
      }
      let bottom = placed[0].rank, high = placed[placed.length - 1].rank;
      if (typeof low === "number") {
        const rest = jokers.length - j;
        if (low < 0 || low > rest || low > bottom - 1 || rest - low > 14 - high) continue;
        for (let k = 0; k < rest - low; k++) { high++; entries.push({ card: jokers[j++], rank: high, suit }); }
        for (let k = 0; k < low; k++) { bottom--; entries.unshift({ card: jokers[j++], rank: bottom, suit }); }
      }
      while (j < jokers.length && high < 14) { high++; entries.push({ card: jokers[j++], rank: high, suit }); }
      while (j < jokers.length && bottom > 1) { bottom--; entries.unshift({ card: jokers[j++], rank: bottom, suit }); }
      if (j < jokers.length) continue;
      if (entries.length > 13) continue;
      return { type: "run", entries };
    }
    return null;
  }

  // Task 214: the different runs these cards can form when jokers are
  // left over after filling the gaps and could go below or above, e.g.
  // Q, K and a joker: [{ low: 1, meld: J-Q-K }, { low: 0, meld: Q-K-A }],
  // lowest run first. Fewer than two entries: nothing to choose.
  function runJokerChoices(cards) {
    const out = [];
    const n = cards.filter((c) => c.joker).length;
    for (let low = n; low >= 0; low--) {
      const meld = buildMeld(cards, low);
      if (!meld || meld.type !== "run") continue;
      if (out.some((o) => o.meld.entries[0].rank === meld.entries[0].rank)) continue;
      out.push({ low, meld });
    }
    out.sort((a, b) => a.meld.entries[0].rank - b.meld.entries[0].rank);
    return out;
  }

  // The jokers of `meld` standing at its low or high end (for labels):
  // [{ rank, suit }, ...].
  function endJokers(meld) {
    return meld.entries.filter((e, i) => e.card.joker &&
      (meld.entries.slice(0, i).every((x) => x.card.joker) || meld.entries.slice(i + 1).every((x) => x.card.joker)))
      .map((e) => ({ rank: e.rank, suit: e.suit }));
  }

  // The ends of a run a joker may be added to: [{ end: "low"|"high",
  // rank, suit }], "low" first. Empty for sets and full runs. (Task 106:
  // with room at both ends the player chooses.)
  function jokerEnds(meld) {
    if (!meld || meld.type !== "run" || meld.entries.length >= 13) return [];
    const suit = meld.entries[0].suit;
    const low = meld.entries[0].rank, high = meld.entries[meld.entries.length - 1].rank;
    const out = [];
    if (low > 1) out.push({ end: "low", rank: low - 1, suit });
    if (high < 14) out.push({ end: "high", rank: high + 1, suit });
    return out;
  }

  // The meld after adding `card` at the fitting end/slot, or null. For a
  // joker on a run `end` ("low" or "high") picks the end; without it the
  // joker goes to the high end if there is room, else to the low end.
  function extendMeld(meld, card, end) {
    const m = clone(meld);
    if (m.type === "set") {
      if (m.entries.length >= 4) return null;
      const rank = m.entries[0].rank;
      if (card.joker) { m.entries.push({ card, rank, suit: null }); return m; }
      if (card.rank !== rank) return null;
      if (m.entries.some((e) => e.suit === card.suit)) return null;
      m.entries.splice(m.entries.filter((e) => e.suit).length, 0, { card, rank, suit: card.suit });
      return m;
    }
    const suit = m.entries[0].suit;
    const low = m.entries[0].rank, high = m.entries[m.entries.length - 1].rank;
    if (m.entries.length >= 13) return null;
    if (card.joker) {
      if (end === "low") {
        if (low <= 1) return null;
        m.entries.unshift({ card, rank: low - 1, suit });
      } else if (end === "high") {
        if (high >= 14) return null;
        m.entries.push({ card, rank: high + 1, suit });
      } else if (high < 14) m.entries.push({ card, rank: high + 1, suit });
      else if (low > 1) m.entries.unshift({ card, rank: low - 1, suit });
      else return null;
      return m;
    }
    if (card.suit !== suit) return null;
    const r = card.rank;
    if (high < 14 && (r === high + 1 || (r === 1 && high === 13))) { m.entries.push({ card, rank: high + 1, suit }); return m; }
    if (low > 1 && (r === low - 1 || (r === 1 && low === 2))) { m.entries.unshift({ card, rank: low - 1, suit }); return m; }
    return null;
  }

  // Index of the joker in `meld` that `card` may replace, or -1.
  function jokerSlotFor(meld, card) {
    if (card.joker) return -1;
    if (meld.type === "set") {
      if (card.rank !== meld.entries[0].rank) return -1;
      if (meld.entries.some((e) => e.suit === card.suit)) return -1;
      return meld.entries.findIndex((e) => e.card.joker);
    }
    return meld.entries.findIndex((e) => e.card.joker && e.suit === card.suit &&
      (e.rank === card.rank || (card.rank === 1 && e.rank === 14)));
  }

  // Can `joker` form a new meld with two or more of these hand cards?
  function jokerUsable(hand, joker) {
    const others = hand.filter((c) => c.id !== joker.id);
    for (let a = 0; a < others.length; a++) {
      for (let b = a + 1; b < others.length; b++) {
        if (buildMeld([joker, others[a], others[b]])) return true;
      }
    }
    return false;
  }

  // House rule "add the swapped joker": could `joker` be added to some
  // meld on the table once `card` has taken its place in melds[mi]?
  function jokerFitsTable(melds, mi, slot, card, joker) {
    return melds.some((m, i) => {
      if (i !== mi) return !!extendMeld(m, joker);
      const after = clone(m);
      const e = after.entries[slot];
      after.entries[slot] = { card, rank: e.rank, suit: card.suit };
      if (after.type === "set") after.entries = after.entries.filter((x) => !x.card.joker).concat(after.entries.filter((x) => x.card.joker));
      return !!extendMeld(after, joker);
    });
  }

  function createInitialState(opts) {
    const o = opts || {};
    const n = Math.max(2, Math.min(4, o.players || 2));
    return startRound({
      n,
      threshold: THRESHOLDS.indexOf(o.threshold) !== -1 ? o.threshold : DEFAULT_THRESHOLD,
      rounds: ROUND_CHOICES.indexOf(o.rounds) !== -1 ? o.rounds : 1,
      takeRule: !!o.takeRule,
      discardRule: !!o.discardRule,
      splitRule: !!o.splitRule,
      jokerLayoffRule: !!o.jokerLayoffRule,
      handRule: !!o.handRule,
      handHouse: !!o.handRule,
      knockRule: !!o.knockRule && n >= 3,
      scores: new Array(n).fill(0),
      round: 0,
      dealer: o.dealer !== undefined ? o.dealer : 0
    }, o.rng);
  }

  // Deals a new round; `base` carries n, threshold, rounds, takeRule,
  // scores, round, dealer.
  function startRound(base, rng) {
    const deck = shuffle(makeDeck(), rng);
    const n = base.n;
    const players = [];
    for (let i = 0; i < n; i++) players.push({ hand: [], opened: false });
    for (let k = 0; k < 13; k++) for (let i = 0; i < n; i++) players[(base.dealer + 1 + i) % n].hand.push(deck.pop());
    players[base.dealer].hand.push(deck.pop());
    return {
      n,
      threshold: base.threshold,
      rounds: base.rounds || 1,
      takeRule: !!base.takeRule,
      discardRule: !!base.discardRule,
      splitRule: !!base.splitRule,
      jokerLayoffRule: !!base.jokerLayoffRule,
      handRule: !!base.handRule,
      handHouse: !!base.handHouse,   // Hand-Rommé chosen at the start: the whole game; else a round switch (task 266)
      knockRule: !!base.knockRule && n >= 3,
      scores: base.scores.slice(),
      round: base.round + 1,
      dealer: base.dealer,
      players,
      melds: [],
      stock: deck,
      discard: [],
      seen: [],          // every card ever discarded (for the hard computer)
      reshuffles: 0,     // how often the discard pile became the stock
      turn: base.dealer,
      phase: "play",     // the dealer starts without drawing
      firstTurn: true,
      pending: [],       // melds staged this turn by a player before the first meld
      pendingJoker: null, // id of a swapped joker that must be laid out again
      takenIds: [],      // house rule: cards taken from the table, still to be laid out
      takeUndo: null,    // house rule: { melds, hand, pendingJoker } before the first take
      discardTakenId: null, // variant: id of the discard taken this turn, to be laid out
      knockable: null,   // knocking: { id, from } - the discard others may knock on
      knocker: null,     // knocking: who knocked (phase "knocked"), or null
      opening: false,    // the player to move made the first meld in this turn
      doubled: false,    // the penalties of this round count double
      over: false,
      winner: null,
      penalties: null,
      lastEvent: null
    };
  }

  // A game saved before task 266 has no handHouse: its handRule was the house rule.
  function handHouseOf(s) { return s.handHouse === undefined ? !!s.handRule : !!s.handHouse; }

  function nextRound(s, rng) {
    return startRound({ n: s.n, threshold: s.threshold, rounds: s.rounds || 1, takeRule: !!s.takeRule, discardRule: !!s.discardRule, splitRule: !!s.splitRule, jokerLayoffRule: !!s.jokerLayoffRule, handRule: handHouseOf(s), handHouse: handHouseOf(s), knockRule: !!s.knockRule, scores: s.scores,
      round: s.round, dealer: (s.dealer + 1) % s.n }, rng);
  }

  // After a finished round: { over: false } while rounds are left, else
  // { over: true, winner } - the player with the fewest penalty points,
  // or null when several share the fewest.
  function matchResult(s) {
    if (!s.over || s.round < (s.rounds || 1)) return { over: false, winner: null };
    const best = Math.min.apply(null, s.scores);
    const leaders = s.scores.map((v, i) => (v === best ? i : -1)).filter((i) => i !== -1);
    return { over: true, winner: leaders.length === 1 ? leaders[0] : null };
  }

  // Variant: does the discard taken this turn still have to be laid out?
  function discardCardOpen(s) {
    const id = s.discardTakenId;
    if (id === null || id === undefined) return false;
    return !s.melds.some((m) => m.entries.some((e) => e.card.id === id));
  }

  // House rule: may the natural card at `index` be taken out of `meld`?
  // At least three cards must stay as a valid meld of the same kind.
  function canTakeFrom(meld, index) {
    const e = meld.entries[index];
    if (!e || e.card.joker || meld.entries.length < 4) return false;
    if (meld.type === "run" && index !== 0 && index !== meld.entries.length - 1) return false;
    const rest = meld.entries.filter((_, i) => i !== index);
    return rest.some((x) => !x.card.joker);
  }

  // House rule: where `card` would split `meld` - the index of the natural
  // card of the same rank and suit that ends the first run - or -1.
  function splitIndex(meld, card) {
    if (!meld || meld.type !== "run" || !card || card.joker) return -1;
    const n = meld.entries.length;
    for (let i = 0; i < n; i++) {
      const e = meld.entries[i];
      if (e.suit !== card.suit) continue;
      if (!(e.rank === card.rank || (card.rank === 1 && e.rank === 14))) continue;
      // A joker standing for this card: no split here.
      if (e.card.joker) return -1;
      // First run entries 0..i, second the new card plus entries i+1..
      if (i + 1 < 3 || n - i < 3) return -1;
      return i;
    }
    return -1;
  }

  // The two runs a split makes: [first, second], both owned like `meld`.
  function splitMeld(meld, card, i) {
    const first = { owner: meld.owner, type: "run", entries: clone(meld.entries.slice(0, i + 1)) };
    const e = meld.entries[i];
    const second = { owner: meld.owner, type: "run", entries: [{ card, rank: e.rank, suit: e.suit }].concat(clone(meld.entries.slice(i + 1))) };
    return [first, second];
  }

  // Every card the side to move may take now: [{ meld, id }].
  function takeOptions(s) {
    const pl = s.players[s.turn];
    if (!s.takeRule || !pl.opened || s.phase !== "play" || s.pendingJoker !== null) return [];
    const out = [];
    s.melds.forEach((m, mi) => m.entries.forEach((e, ei) => { if (canTakeFrom(m, ei)) out.push({ meld: mi, id: e.card.id }); }));
    return out;
  }

  // Task 266: may the player to move switch Hand-Rommé for this round? Not
  // when it is a house rule of the whole game, and only before anybody has
  // laid out, taken or swapped anything (a drawn or staged card is fine).
  function canSwitchHand(s) {
    if (s.over || handHouseOf(s)) return false;
    if (s.phase !== "draw" && s.phase !== "play") return false;
    if (s.players.some((p) => p.opened) || s.melds.length) return false;
    if ((s.takenIds && s.takenIds.length) || s.pendingJoker !== null || discardCardOpen(s)) return false;
    return true;
  }

  function topDiscard(s) { return s.discard.length ? s.discard[s.discard.length - 1] : null; }

  function findInHand(hand, id) { return hand.findIndex((c) => c.id === id); }

  function takeFromHand(hand, ids) {
    const out = [];
    for (const id of ids) {
      const i = findInHand(hand, id);
      if (i === -1) return null;
      out.push(hand.splice(i, 1)[0]);
    }
    return out;
  }

  function pendingValue(s) {
    return s.pending.reduce((t, m) => t + meldValue(m), 0);
  }

  function endRound(s, winner) {
    s.over = true;
    s.phase = "over";
    s.winner = winner;
    // A round won by laying out everything in one turn counts double.
    s.doubled = winner !== null && (!!s.handRule || !!s.opening);
    const factor = s.doubled ? 2 : 1;
    s.penalties = s.players.map((p, i) => (i === winner ? 0 : factor * p.hand.reduce((t, c) => t + handValue(c), 0)));
    s.penalties.forEach((v, i) => { s.scores[i] += v; });
    s.knockable = null;
    s.knocker = null;
    return s;
  }

  // Knocking: may player `k` knock on the top discard now?
  function canKnock(s, k) {
    if (!s || !s.knockRule || s.over || s.phase !== "draw" || !s.knockable) return false;
    if (k === s.turn || k === s.knockable.from || k < 0 || k >= s.n) return false;
    // With the variant "take the discard only to lay it out" the knocker,
    // who must discard at once, could never lay the card out.
    if (s.discardRule) return false;
    const top = topDiscard(s);
    return !!top && top.id === s.knockable.id;
  }

  // PaperGames rule (not from the source): the discard pile becomes the
  // new stock at most MAX_RESHUFFLES times per round. Without a limit a
  // round could go on for ever - e.g. everyone holds one card and every
  // meld on the table is full, so nobody can ever go out.
  const MAX_RESHUFFLES = 2;

  function canRefill(s) {
    return s.discard.length >= 2 && (s.reshuffles || 0) < MAX_RESHUFFLES;
  }

  function refillStock(s) {
    if (s.stock.length || !canRefill(s)) return;
    s.reshuffles = (s.reshuffles || 0) + 1;
    const top = s.discard.pop();
    s.stock = shuffle(s.discard, null);
    s.discard = [top];
    s.lastEvent = { type: "reshuffle" };
  }

  // Applies one step for s.turn. Moves:
  //   { type: "draw" } | { type: "takeDiscard" }           phase "draw"
  //   { type: "meld", ids }       new meld (staged before the first meld)
  //   { type: "confirmOpen" }     lay out the staged melds (>= threshold)
  //   { type: "cancelPending" }   take the staged melds back
  //   { type: "extend", meld, id } add a hand card to any table meld
  //   { type: "swapJoker", meld, id } exchange a table joker for the card
  //   { type: "take", meld, id }  house rule: take a card from a table meld
  //   { type: "returnDiscard" }   variant: put the taken discard back, draw
  //   { type: "split", meld, id } house rule: split a run with a hand card
  //   { type: "discard", id }     end the turn (also phase "knockDiscard")
  //   { type: "knock", player }   knocking: another player knocks (phase "draw")
  //   { type: "knockGive" }       knocking: leave the card to the knocker
  //                               (or "takeDiscard" to keep it; phase "knocked")
  // "extend" takes an optional `end` ("low"|"high") for a joker on a run.
  // Returns { ok, state, reason }.
  function applyMove(state, move) {
    if (state.over) return { ok: false, state, reason: "over" };
    const s = clone(state);
    const p = s.turn;
    const pl = s.players[p];

    if (move.type === "handRule") {
      // Task 266: the player to move switches Hand-Rommé on or off for this
      // round, as long as nobody has laid out anything.
      if (!canSwitchHand(s)) return { ok: false, state, reason: "hand-switch-locked" };
      s.handRule = !!move.on;
      s.lastEvent = { type: "handSwitch", player: p, on: s.handRule };
      return { ok: true, state: s };
    }

    if (move.type === "knock") {
      // Knocking: someone other than the player to move knocks on the discard.
      const k = move.player;
      if (!canKnock(s, k)) return { ok: false, state, reason: "no-knock" };
      s.phase = "knocked";
      s.knocker = k;
      s.lastEvent = { type: "knock", player: k, card: topDiscard(s) };
      return { ok: true, state: s };
    }

    if (move.type === "knockGive") {
      // The player to move leaves the knocked card to the knocker, who
      // must discard at once.
      if (s.phase !== "knocked" || s.knocker === null) return { ok: false, state, reason: "not-now" };
      const k = s.knocker;
      const card = s.discard.pop();
      s.players[k].hand.push(card);
      s.lastEvent = { type: "knockGive", player: p, knocker: k, card };
      s.turn = k;
      s.phase = "knockDiscard";
      s.knocker = null;
      s.knockable = null;
      return { ok: true, state: s };
    }

    if (move.type === "draw" || move.type === "takeDiscard") {
      // In phase "knocked" the player to move may still take the card.
      const knocked = s.phase === "knocked";
      if (s.phase !== "draw" && !(knocked && move.type === "takeDiscard")) return { ok: false, state, reason: "not-now" };
      s.knockable = null;
      s.knocker = null;
      let card;
      if (move.type === "takeDiscard") {
        if (!s.discard.length) return { ok: false, state, reason: "no-discard" };
        card = s.discard.pop();
      } else {
        refillStock(s);
        if (!s.stock.length) return { ok: false, state, reason: "no-stock" };
        card = s.stock.pop();
      }
      pl.hand.push(card);
      s.phase = "play";
      s.discardTakenId = move.type === "takeDiscard" && s.discardRule ? card.id : null;
      s.lastEvent = { type: move.type, player: p, card: move.type === "takeDiscard" ? card : null, knocked };
      return { ok: true, state: s };
    }

    // Knocking: the knocker got the card and only discards.
    if (s.phase === "knockDiscard" && move.type !== "discard") return { ok: false, state, reason: "knock-discard" };
    if (s.phase !== "play" && s.phase !== "knockDiscard") return { ok: false, state, reason: "draw-first" };

    if (move.type === "meld") {
      const cards = move.ids.map((id) => pl.hand.find((c) => c.id === id));
      if (cards.some((c) => !c)) return { ok: false, state, reason: "not-in-hand" };
      // Task 214: `low` places left-over jokers of a run (runJokerChoices).
      const meld = buildMeld(cards, typeof move.low === "number" ? move.low : undefined);
      if (!meld) return { ok: false, state, reason: "not-a-meld" };
      if (s.pendingJoker !== null && !move.ids.includes(s.pendingJoker)) return { ok: false, state, reason: "joker-first" };
      takeFromHand(pl.hand, move.ids);
      meld.owner = p;
      if (!pl.opened) {
        s.pending.push(meld);
        s.lastEvent = { type: "stage", player: p };
        return { ok: true, state: s };
      }
      s.melds.push(meld);
      if (s.pendingJoker !== null && move.ids.includes(s.pendingJoker)) s.pendingJoker = null;
      if (s.takenIds && s.takenIds.length) {
        s.takenIds = s.takenIds.filter((id) => !move.ids.includes(id));
        if (!s.takenIds.length) s.takeUndo = null;
      }
      s.lastEvent = { type: "meld", player: p, cards };
      if (!pl.hand.length) return { ok: true, state: endRound(s, p) };
      return { ok: true, state: s };
    }

    if (move.type === "confirmOpen") {
      if (pl.opened || !s.pending.length) return { ok: false, state, reason: "nothing-staged" };
      if (s.handRule) {
        // Hand-Rommé: everything at once, one last card may be discarded.
        if (pl.hand.length > 1) return { ok: false, state, reason: "hand-all" };
        if (pl.hand.length && pl.hand[0].id === s.discardTakenId) return { ok: false, state, reason: "discard-card-first" };
        const laidOut = s.pending;
        s.pending = [];
        laidOut.forEach((m) => s.melds.push(m));
        pl.opened = true;
        const last = pl.hand.length ? pl.hand.pop() : null;
        if (last) { s.discard.push(last); s.seen.push(last); }
        s.discardTakenId = null;
        s.lastEvent = { type: "handOut", player: p, card: last, melds: laidOut.length };
        return { ok: true, state: endRound(s, p) };
      }
      if (pendingValue(s) < s.threshold) return { ok: false, state, reason: "below-threshold" };
      const laid = s.pending;
      s.pending = [];
      laid.forEach((m) => s.melds.push(m));
      pl.opened = true;
      s.opening = true;
      s.lastEvent = { type: "open", player: p, points: laid.reduce((t, m) => t + meldValue(m), 0), melds: laid.length };
      if (!pl.hand.length) return { ok: true, state: endRound(s, p) };
      return { ok: true, state: s };
    }

    if (move.type === "cancelPending") {
      if (s.takeUndo) {
        // House rule: table and hand as before the first take this turn.
        s.melds = s.takeUndo.melds;
        pl.hand = s.takeUndo.hand;
        s.pendingJoker = s.takeUndo.pendingJoker;
        s.takenIds = [];
        s.takeUndo = null;
        s.lastEvent = { type: "untake", player: p };
        return { ok: true, state: s };
      }
      s.pending.forEach((m) => m.entries.forEach((e) => pl.hand.push(e.card)));
      s.pending = [];
      s.lastEvent = { type: "unstage", player: p };
      return { ok: true, state: s };
    }

    if (move.type === "returnDiscard") {
      // Variant, PaperGames rule: put the discard back and draw instead.
      if (!discardCardOpen(s)) return { ok: false, state, reason: "not-now" };
      const id = s.discardTakenId;
      let card = null;
      const hi = findInHand(pl.hand, id);
      if (hi !== -1) card = pl.hand.splice(hi, 1)[0];
      const keep = [];
      s.pending.forEach((m) => {
        if (m.entries.some((e) => e.card.id === id)) {
          m.entries.forEach((e) => { if (e.card.id === id) card = e.card; else pl.hand.push(e.card); });
        } else keep.push(m);
      });
      s.pending = keep;
      if (!card) return { ok: false, state, reason: "not-in-hand" };
      s.discard.push(card);
      refillStock(s);
      if (!s.stock.length) return { ok: false, state, reason: "no-stock" };
      const drawn = s.stock.pop();
      pl.hand.push(drawn);
      s.discardTakenId = null;
      s.lastEvent = { type: "returnDiscard", player: p, card };
      return { ok: true, state: s };
    }

    if (move.type === "take") {
      if (!s.takeRule) return { ok: false, state, reason: "bad-move" };
      if (!pl.opened) return { ok: false, state, reason: "open-first" };
      if (s.pendingJoker !== null) return { ok: false, state, reason: "joker-first" };
      const meld = s.melds[move.meld];
      const idx = meld ? meld.entries.findIndex((e) => e.card.id === move.id) : -1;
      if (idx === -1) return { ok: false, state, reason: "not-in-meld" };
      if (meld.entries[idx].card.joker) return { ok: false, state, reason: "take-joker" };
      if (!canTakeFrom(meld, idx)) return { ok: false, state, reason: "take-breaks-meld" };
      if (!s.takeUndo) s.takeUndo = { melds: clone(s.melds), hand: clone(pl.hand), pendingJoker: s.pendingJoker };
      const card = meld.entries.splice(idx, 1)[0].card;
      pl.hand.push(card);
      s.takenIds = (s.takenIds || []).concat([card.id]);
      s.lastEvent = { type: "take", player: p, card, owner: meld.owner };
      return { ok: true, state: s };
    }

    if (move.type === "extend") {
      if (!pl.opened) return { ok: false, state, reason: "open-first" };
      // House rule: the swapped joker itself may be added to a meld.
      const layoff = s.pendingJoker !== null && s.jokerLayoffRule && move.id === s.pendingJoker;
      if (s.pendingJoker !== null && !layoff) return { ok: false, state, reason: "joker-first" };
      if ((s.takenIds || []).includes(move.id)) return { ok: false, state, reason: "taken-new-meld" };
      const meld = s.melds[move.meld];
      const i = findInHand(pl.hand, move.id);
      if (!meld || i === -1) return { ok: false, state, reason: "not-in-hand" };
      const grown = extendMeld(meld, pl.hand[i], move.end);
      if (!grown) return { ok: false, state, reason: "doesnt-fit" };
      const card = pl.hand.splice(i, 1)[0];
      s.melds[move.meld] = grown;
      if (layoff) s.pendingJoker = null;
      s.lastEvent = { type: "extend", player: p, card, owner: meld.owner };
      if (!pl.hand.length) return { ok: true, state: endRound(s, p) };
      return { ok: true, state: s };
    }

    if (move.type === "split") {
      if (!s.splitRule) return { ok: false, state, reason: "bad-move" };
      if (!pl.opened) return { ok: false, state, reason: "open-first" };
      if (s.pendingJoker !== null) return { ok: false, state, reason: "joker-first" };
      if ((s.takenIds || []).includes(move.id)) return { ok: false, state, reason: "taken-new-meld" };
      const meld = s.melds[move.meld];
      const i = findInHand(pl.hand, move.id);
      if (!meld || i === -1) return { ok: false, state, reason: "not-in-hand" };
      const card = pl.hand[i];
      if (meld.type !== "run") return { ok: false, state, reason: "split-set" };
      const at = splitIndex(meld, card);
      if (at === -1) {
        const twin = card.joker ? -1 : meld.entries.findIndex((e) => e.suit === card.suit && (e.rank === card.rank || (card.rank === 1 && e.rank === 14)));
        if (twin !== -1 && meld.entries[twin].card.joker) return { ok: false, state, reason: "split-joker" };
        if (twin !== -1) return { ok: false, state, reason: "split-short" };
        return { ok: false, state, reason: "doesnt-fit" };
      }
      pl.hand.splice(i, 1);
      const parts = splitMeld(meld, card, at);
      s.melds.splice(move.meld, 1, parts[0], parts[1]);
      s.lastEvent = { type: "split", player: p, card, owner: meld.owner };
      if (!pl.hand.length) return { ok: true, state: endRound(s, p) };
      return { ok: true, state: s };
    }

    if (move.type === "swapJoker") {
      if (!pl.opened) return { ok: false, state, reason: "open-first" };
      if (s.pendingJoker !== null) return { ok: false, state, reason: "joker-first" };
      const taken = (s.takenIds || []).includes(move.id);
      if (taken && !s.takeRule) return { ok: false, state, reason: "taken-new-meld" };
      const meld = s.melds[move.meld];
      const i = findInHand(pl.hand, move.id);
      if (!meld || i === -1) return { ok: false, state, reason: "not-in-hand" };
      const card = pl.hand[i];
      const slot = jokerSlotFor(meld, card);
      if (slot === -1) return { ok: false, state, reason: "no-joker-for-card" };
      const joker = meld.entries[slot].card;
      const handAfter = pl.hand.filter((c) => c.id !== card.id).concat([joker]);
      // Freed by a taken card, the joker must go into a new meld.
      if (taken && !jokerUsable(handAfter, joker)) return { ok: false, state, reason: "taken-joker-unusable" };
      if (!jokerUsable(handAfter, joker) && !(s.jokerLayoffRule && jokerFitsTable(s.melds, move.meld, slot, card, joker))) {
        return { ok: false, state, reason: "joker-unusable" };
      }
      pl.hand.splice(i, 1);
      const e = meld.entries[slot];
      meld.entries[slot] = { card, rank: e.rank, suit: card.suit };
      if (meld.type === "set") {
        // keep the natural cards first
        const nat = meld.entries.filter((x) => !x.card.joker), jok = meld.entries.filter((x) => x.card.joker);
        meld.entries = nat.concat(jok);
      }
      pl.hand.push(joker);
      s.pendingJoker = joker.id;
      if (taken) s.takenIds = s.takenIds.filter((id) => id !== card.id).concat([joker.id]);
      s.lastEvent = { type: "swap", player: p, card, owner: meld.owner };
      return { ok: true, state: s };
    }

    if (move.type === "discard") {
      if (s.pending.length) return { ok: false, state, reason: "staged-open" };
      if (s.pendingJoker !== null) return { ok: false, state, reason: "joker-first" };
      if ((s.takenIds || []).length) return { ok: false, state, reason: "taken-first" };
      if (discardCardOpen(s)) return { ok: false, state, reason: "discard-card-first" };
      const i = findInHand(pl.hand, move.id);
      if (i === -1) return { ok: false, state, reason: "not-in-hand" };
      const card = pl.hand.splice(i, 1)[0];
      s.discard.push(card);
      s.seen.push(card);
      s.discardTakenId = null;
      s.lastEvent = { type: "discard", player: p, card, afterKnock: s.phase === "knockDiscard" };
      s.firstTurn = false;
      if (!pl.hand.length) return { ok: true, state: endRound(s, p) };
      s.turn = (p + 1) % s.n;
      s.phase = "draw";
      s.opening = false;
      s.knockable = s.knockRule ? { id: card.id, from: p } : null;
      s.knocker = null;
      if (!s.stock.length && !canRefill(s)) {
        // Nothing left to draw: the round ends without a winner.
        s.over = true; s.phase = "over"; s.winner = null;
        s.penalties = s.players.map((x) => x.hand.reduce((t, c) => t + handValue(c), 0));
        s.penalties.forEach((v, k) => { s.scores[k] += v; });
      }
      return { ok: true, state: s };
    }
    return { ok: false, state, reason: "bad-move" };
  }

  function cardCount(s) {
    return s.stock.length + s.discard.length + s.players.reduce((t, p) => t + p.hand.length, 0) +
      s.melds.reduce((t, m) => t + m.entries.length, 0) + s.pending.reduce((t, m) => t + m.entries.length, 0);
  }

  return {
    SUITS, JOKERS, THRESHOLDS, DEFAULT_THRESHOLD, ROUND_CHOICES, MAX_RESHUFFLES, makeDeck, handValue, entryValue, meldValue, buildMeld,
    extendMeld, jokerEnds, runJokerChoices, endJokers, canKnock, jokerSlotFor, jokerUsable, jokerFitsTable, createInitialState, nextRound, matchResult, canTakeFrom, takeOptions, canSwitchHand, splitIndex, discardCardOpen, topDiscard, pendingValue,
    applyMove, cardCount, clone
  };
})();

if (typeof module !== "undefined" && module.exports) {
  module.exports = RommeCore;
}
if (typeof window !== "undefined") {
  window.RommeCore = RommeCore;
}
