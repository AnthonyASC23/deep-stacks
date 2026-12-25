/* Deep Stacks: game rules with no page code, so they can be tested on their own. */
(function (root) {
  "use strict";

  var PROMPTS_PER_DIVE = 7;
  var SECONDS_PER_PROMPT = 25;  // the clock on every prompt
  var EPOCH = [2026, 11, 24];   // 24 Dec 2026 is dive #1 (month is zero-based)

  /* Where guesses are recorded, so the answer lists can be improved from what people
     really type: a Supabase project's address and its public ("publishable" or "anon")
     key. Only the prompt, the guess and how it was scored are sent. Leave both empty to
     record nothing. */
  var LOG = { url: "https://kqcdtymhaymbqetgoxfx.supabase.co", key: "sb_publishable_oeFk44PfhfrSYFtAHrSwKg_sBdMKjKE" };

  /* Every tier is worth a fixed number of feet. Change a number here and the whole site follows. */
  var TIERS = {
    miss:         { points: 0,   label: "Miss",         emoji: "⬛", blurb: "Nothing shelved for this one." },
    clever:       { points: 10,  label: "Too Clever",   emoji: "🟧", blurb: "The pick everyone thinks is obscure. It is not." },
    tourist:      { points: 10,  label: "Tourist",      emoji: "⬜", blurb: "You could get this from the tour." },
    firstyear:    { points: 25,  label: "First-Year",   emoji: "🟦", blurb: "Solid. You have been here a semester." },
    concentrator: { points: 50,  label: "Concentrator", emoji: "🟥", blurb: "Now you are below street level." },
    deepcut:      { points: 75,  label: "Deep Cut",     emoji: "🟪", blurb: "Few people come down this far." },
    veritas:      { points: 100, label: "Veritas",      emoji: "🟨", blurb: "The gem. The one answer picked for this prompt." }
  };

  /* The tier lists a prompt can have in the data file, deepest first. */
  var ANSWER_TIERS = ["veritas", "deepcut", "concentrator", "firstyear", "tourist", "clever"];

  var MAX_DEPTH = PROMPTS_PER_DIVE * TIERS.veritas.points;

  /* Ranks go by average feet per prompt, so they still fit if a dive gets longer or shorter. */
  var RANKS = [
    [85, "Veritas"],
    [65, "Tenured"],
    [50, "Thesis Writer"],
    [30, "Concentrator"],
    [15, "First-Year"],
    [0,  "Yard Tourist"]
  ];

  /* ---------- matching a guess to an answer ---------- */

  var ALWAYS_IGNORED = ["the", "and"];
  var PLAIN_LETTERS = { "ø": "o", "æ": "ae", "œ": "oe", "ß": "ss", "đ": "d", "ð": "d", "ł": "l", "þ": "th", "ı": "i" };

  /* Lowercase, drop accents and punctuation, and remove filler words. */
  function normalize(text, strip) {
    var s = String(text).toLowerCase()
      .normalize("NFD").replace(/[\u0300-\u036f]/g, "")
      .replace(/[øæœßđðłþı]/g, function (ch) { return PLAIN_LETTERS[ch]; })
      .replace(/&/g, " and ")
      .replace(/['’‘`.]/g, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
    if (!s) { return ""; }
    var kept = s.split(" ").filter(function (w) {
      return ALWAYS_IGNORED.indexOf(w) === -1 && !(strip && strip.indexOf(w) !== -1);
    });
    return kept.length ? kept.join(" ") : s;
  }

  /* The form answers are looked up by: normalized, with the spaces closed up,
     so "mass ave", "massave" and "Mass. Ave" are all the same key. */
  function keyOf(text, strip) {
    return normalize(text, strip).replace(/ /g, "");
  }

  /* Edit distance between two strings. Swapping two neighbouring letters counts as one edit. */
  function distance(a, b) {
    if (a === b) { return 0; }
    var before = null, prev = [], i, j;
    for (j = 0; j <= b.length; j++) { prev[j] = j; }
    for (i = 1; i <= a.length; i++) {
      var cur = [i];
      for (j = 1; j <= b.length; j++) {
        var cost = a.charCodeAt(i - 1) === b.charCodeAt(j - 1) ? 0 : 1;
        var d = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost);
        if (i > 1 && j > 1 &&
            a.charCodeAt(i - 1) === b.charCodeAt(j - 2) && a.charCodeAt(i - 2) === b.charCodeAt(j - 1)) {
          d = Math.min(d, before[j - 2] + 1);
        }
        cur[j] = d;
      }
      before = prev;
      prev = cur;
    }
    return prev[b.length];
  }

  /* How many typos are forgiven in an answer with this many letters. */
  function typosAllowed(length) {
    return length >= 15 ? 3 : length >= 9 ? 2 : length >= 5 ? 1 : 0;
  }

  /* Numbers, with a letter stuck to the end if there is one: "math21a" gives "21a".
     These have to match exactly, so Stat 111 is never read as a typo of Stat 110. */
  function numbersIn(key) {
    return (key.match(/[0-9]+[a-z]?/g) || []).join(" ");
  }

  /* Doubled letters are the easiest thing to get wrong in a name. A guess that differs
     from an answer only in its doubled letters is a match: "Elliott" finds "Eliot". */
  function undoubled(key) {
    return key.replace(/([a-z])\1+/g, "$1");
  }

  /* Text in parentheses is a label for the reader, not part of the answer:
     "Penguin (Quincy)" is matched as "Penguin". */
  function plainName(name) {
    return name.replace(/\s*\([^)]*\)/g, " ").trim() || name;
  }

  /* Turn the tier lists in the data file into answer objects plus a lookup table. */
  function prepare(prompt) {
    if (prompt._ready) { return prompt; }
    var list = [];
    ANSWER_TIERS.forEach(function (tier) {
      (prompt.answers[tier] || []).forEach(function (entry) {
        var names = typeof entry === "string" ? [entry] : entry;
        list.push({
          name: names[0], aliases: names.slice(1), tier: tier, points: TIERS[tier].points,
          words: normalize(plainName(names[0])).split(" "),
          initials: (plainName(names[0]).match(/\b[A-Z](?=\.)/g) || []).join("").toLowerCase()
        });
      });
    });
    var index = Object.create(null), isName = Object.create(null), words = Object.create(null);
    function file(text, a, asName) {
      var spaced = normalize(text, prompt.strip), k = spaced.replace(/ /g, "");
      if (!k || isName[k]) { return; }                                   // real names win over aliases
      if (asName || !index[k] || index[k].points > a.points) {           // a shared alias goes to the shallower answer
        index[k] = a;
        words[k] = spaced.split(" ");
        if (asName) { isName[k] = true; }
      }
    }
    list.forEach(function (a) { file(plainName(a.name), a, true); });
    list.forEach(function (a) { file(a.name, a, true); });               // the name typed out label and all
    list.forEach(function (a) {
      a.aliases.forEach(function (alias) { file(alias, a, false); });
    });
    prompt.list = list;
    prompt.index = index;
    prompt.keys = Object.keys(index);
    prompt.loose = prompt.keys.map(function (k) { return undoubled(k); });   // these two run in step with keys
    prompt.words = prompt.keys.map(function (k) { return words[k]; });
    prompt.veritas = list.filter(function (a) { return a.tier === "veritas"; })[0] || null;
    prompt._ready = true;
    return prompt;
  }

  /* Little words carry a lot: "Harvard Man" against "Harvard Mass", "Holmes Jr." against
     "Holmes Sr." When a guess has as many words as an answer, the answer's words of three
     letters or fewer have to be typed exactly. */
  function shortWordsAgree(guessWords, answerWords) {
    if (guessWords.length !== answerWords.length) { return true; }
    return answerWords.every(function (w, i) { return w.length > 3 || w === guessWords[i]; });
  }

  /* Jr., Sr. and initials are never typos: "Holmes Sr." is not "Holmes Jr.", and "George
     H. W. Bush" is not "George W. Bush". A Jr. or Sr. in the guess has to be in the answer's
     own name. And when that name is written with initials, a one- or two-letter word in the
     guess has to be one of the name's words or be made of those initials. */
  var GENERATIONS = ["jr", "sr", "ii", "iii", "iv"];
  function samePerson(guessWords, keyWords, answer) {
    return guessWords.every(function (w) {
      if (keyWords.indexOf(w) !== -1 || answer.words.indexOf(w) !== -1) { return true; }
      if (GENERATIONS.indexOf(w) !== -1) { return false; }
      if (w.length > 2 || !answer.initials || /[0-9]/.test(w)) { return true; }
      return w.split("").every(function (ch) { return answer.initials.indexOf(ch) !== -1; });
    });
  }

  /* A filler word typed with a slip ("libary", "stret", "teh") is still filler. */
  function isNearFiller(word, fillers) {
    return fillers.some(function (f) {
      if (undoubled(f) === undoubled(word)) { return true; }
      if (f.length >= 4) { return distance(word, f) <= 1; }
      return f.length === 3 && word.length === 3 && distance(word, f) === 1 &&
        word.split("").sort().join("") === f.split("").sort().join("");      // two letters swapped
    });
  }

  /* Find the answer a guess refers to, forgiving small typos. How many depends on the
     length of the answer:
       5 to 8 letters    one typo, and the first letter has to be right
       9 to 14 letters   two typos
       15 or more        three typos
     In a longer answer the first letter may be wrong only if it is the one and only slip
     ("forzheimer"), so that "Houghton" is not read as "Stoughton". Answers of four letters
     or fewer have to be spelled right, and numbers are never guessed at. If a guess is
     equally close to two answers, the shallower one wins. */
  function findAnswer(prompt, guess) {
    prepare(prompt);
    var spaced = normalize(guess, prompt.strip);
    var hit = lookUp(prompt, spaced);
    if (hit || !spaced) { return hit; }
    var fillers = ALWAYS_IGNORED.concat(prompt.strip || []);
    var words = spaced.split(" ");
    var kept = words.filter(function (w) { return !isNearFiller(w, fillers); });
    return kept.length && kept.length < words.length ? lookUp(prompt, kept.join(" ")) : null;
  }

  function lookUp(prompt, spaced) {
    var g = spaced.replace(/ /g, "");
    if (!g) { return null; }
    if (prompt.index[g]) { return prompt.index[g]; }
    var guessWords = spaced.split(" "), loose = undoubled(g), numbers = numbersIn(g);
    var best = null, bestD = Infinity;
    prompt.keys.forEach(function (k, i) {
      var allowed = typosAllowed(k.length);
      if (!allowed || numbersIn(k) !== numbers) { return; }
      var d = loose === prompt.loose[i] ? 0 : distance(g, k);
      if (d > allowed) { return; }
      if (k.charAt(0) !== g.charAt(0) && (allowed === 1 || d > 1)) { return; }
      if (d && !shortWordsAgree(guessWords, prompt.words[i])) { return; }
      var a = prompt.index[k];
      if (!samePerson(guessWords, prompt.words[i], a)) { return; }
      if (d < bestD || (d === bestD && a.points < best.points)) { best = a; bestD = d; }
    });
    return best;
  }

  function deeperCount(prompt, answer) {
    prepare(prompt);
    return prompt.list.filter(function (a) { return a.points > answer.points; }).length;
  }

  function rankOf(total, count) {
    var average = total / (count || PROMPTS_PER_DIVE);
    for (var i = 0; i < RANKS.length; i++) {
      if (average >= RANKS[i][0]) { return RANKS[i][1]; }
    }
    return RANKS[RANKS.length - 1][1];
  }

  /* ---------- dates ---------- */

  function pad(n) { return n < 10 ? "0" + n : "" + n; }

  /* Local calendar date as YYYY-MM-DD. */
  function dateKey(d) {
    return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate());
  }

  function keyToUTC(key) {
    var p = key.split("-");
    return Date.UTC(+p[0], +p[1] - 1, +p[2]);
  }

  function dayNumber(key) {
    return Math.round((keyToUTC(key) - Date.UTC(EPOCH[0], EPOCH[1], EPOCH[2])) / 86400000) + 1;
  }

  function previousKey(key) {
    var d = new Date(keyToUTC(key) - 86400000);
    return d.getUTCFullYear() + "-" + pad(d.getUTCMonth() + 1) + "-" + pad(d.getUTCDate());
  }

  /* ---------- choosing prompts ---------- */

  /* Small seeded random number generator (mulberry32). */
  function rng(seed) {
    var t = seed >>> 0;
    return function () {
      t = (t + 0x6D2B79F5) >>> 0;
      var r = Math.imul(t ^ (t >>> 15), 1 | t);
      r = (r + Math.imul(r ^ (r >>> 7), 61 | r)) ^ r;
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  function shuffled(items, random) {
    var a = items.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(random() * (i + 1));
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a;
  }

  /* Sorted, so the schedule depends on which prompts exist and not on their order in the file. */
  function sortedIds(prompts) {
    return prompts.map(function (p) { return p.id; }).sort();
  }

  /* One full trip through the pool, in a shuffled order that is the same for everyone.
     The opening stretch of a trip never reuses the prompts that closed the trip before it,
     so a prompt cannot turn up two days running. Only the opening stretch is ever
     rearranged, which is why the trip before can be read off without its own fix-up. */
  function tripOrder(ids, trip) {
    function seeded(t) { return rng(Math.imul(t + 1, 0x9E3779B1) ^ 0x85EBCA6B); }
    var n = ids.length;
    var edge = Math.min(2 * PROMPTS_PER_DIVE, Math.floor(n / 3));
    var random = seeded(trip);
    var order = shuffled(ids, random);
    if (!edge) { return order; }
    var justSeen = shuffled(ids, seeded(trip - 1)).slice(n - edge);
    var middle = n - 2 * edge;
    for (var i = 0; i < edge; i++) {
      if (justSeen.indexOf(order[i]) === -1) { continue; }
      var j = edge + Math.floor(random() * middle);
      while (justSeen.indexOf(order[j]) !== -1) { j = edge + (j - edge + 1) % middle; }
      var held = order[i]; order[i] = order[j]; order[j] = held;
    }
    return order;
  }

  /* The same prompt ids for everyone on a given date. The days read straight along an
     endless line of trips through the pool, a dive's worth each day, so every prompt is
     used once before any prompt comes back. */
  function dailyIds(prompts, key) {
    var ids = sortedIds(prompts);
    if (!ids.length) { return []; }
    var per = Math.min(PROMPTS_PER_DIVE, ids.length);
    var trips = {}, dive = [];
    for (var slot = (dayNumber(key) - 1) * per; dive.length < per; slot++) {
      var trip = Math.floor(slot / ids.length);
      var order = trips[trip] || (trips[trip] = tripOrder(ids, trip));
      var id = order[slot - trip * ids.length];
      if (dive.indexOf(id) === -1) { dive.push(id); }            // only ever skips in a very small pool
    }
    return dive;
  }

  /* Unlimited mode deals from a shuffled deck, so prompts do not repeat until the deck
     runs out. `deck` is whatever was left last time. Returns the hand and the rest. */
  function deal(prompts, deck, random) {
    var ids = sortedIds(prompts);
    var per = Math.min(PROMPTS_PER_DIVE, ids.length);
    var left = (Array.isArray(deck) ? deck : []).filter(function (id, i, all) {
      return ids.indexOf(id) !== -1 && all.indexOf(id) === i;
    });
    if (left.length < per) {
      var fresh = ids.filter(function (id) { return left.indexOf(id) === -1; });
      left = left.concat(shuffled(fresh, random || Math.random));
    }
    return { hand: left.slice(0, per), deck: left.slice(per) };
  }

  var api = {
    PROMPTS_PER_DIVE: PROMPTS_PER_DIVE, SECONDS_PER_PROMPT: SECONDS_PER_PROMPT, MAX_DEPTH: MAX_DEPTH,
    TIERS: TIERS, ANSWER_TIERS: ANSWER_TIERS, RANKS: RANKS, LOG: LOG,
    normalize: normalize, keyOf: keyOf, plainName: plainName, distance: distance, typosAllowed: typosAllowed,
    prepare: prepare, findAnswer: findAnswer, deeperCount: deeperCount, rankOf: rankOf,
    dateKey: dateKey, dayNumber: dayNumber, previousKey: previousKey,
    dailyIds: dailyIds, deal: deal
  };

  if (typeof module !== "undefined") { module.exports = api; }
  root.DSCore = api;
})(typeof window !== "undefined" ? window : globalThis);
