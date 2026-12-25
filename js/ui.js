/* Deep Stacks: page code. Draws the game and remembers progress in the browser. */
(function () {
  "use strict";

  var C = window.DSCore;
  var PROMPTS = window.DS_PROMPTS;
  var app = document.getElementById("app");
  if (!app) { return; }

  var MODE = document.body.getAttribute("data-mode") || "daily";
  var STORE = "deepstacks:";
  var VERSION = 2;              // saved dives from an older version of the game are dropped
  var TICK = 200;               // how often the clock redraws, in milliseconds
  var today = C.dateKey(new Date());
  var byId = Object.create(null);
  PROMPTS.forEach(function (p) { byId[p.id] = C.prepare(p); });

  /* A prompt that ends with nothing shelved: the clock ran out. */
  var MISS = { label: "Overdue", line: "Out of time", blurb: "The clock ran out before the catalog found a match." };
  var NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten", "eleven", "twelve"];

  var state = null;
  var ticker = null;            // the running interval: a prompt clock or the next-dive countdown
  var lastTyped = 0;            // the last letter key (or held-down key) seen while a result was showing

  /* A player still typing when a prompt ends must not dismiss the result with the next
     Space or Enter, and a held-down Enter must not run on into the next prompt. */
  document.addEventListener("keydown", function (e) {
    if (!state || !state.revealing) { return; }
    var letter = e.key && e.key.length === 1 && e.key !== " ";
    if (e.repeat || letter || e.key === "Backspace") { lastTyped = Date.now(); }
  }, true);

  /* ---------- storage ---------- */

  function load(key) {
    try { return JSON.parse(localStorage.getItem(STORE + key)); } catch (e) { return null; }
  }
  function save(key, value) {
    try { localStorage.setItem(STORE + key, JSON.stringify(value)); } catch (e) { /* private mode */ }
  }
  function persist() {
    if (MODE === "daily") { save("daily:" + state.key, state); }
  }

  /* Every change on this page is saved at once, so if the saved dive differs from the one
     in memory, something else moved it on: another tab, or a later page, while the browser
     had this one put away (the Back button brings such a page back exactly as it was).
     Follow the saved dive instead of acting on the stale one. True if the page caught up. */
  function follow() {
    if (MODE !== "daily" || !state) { return false; }
    var saved = load("daily:" + state.key);
    if (!usable(saved) || JSON.stringify(saved) === JSON.stringify(state)) { return false; }
    state = saved;
    render();
    return true;
  }
  function stats() {
    return load("stats") || { played: 0, streak: 0, maxStreak: 0, best: 0, lastKey: null };
  }

  /* ---------- helpers ---------- */

  function esc(text) {
    return String(text).replace(/[&<>"']/g, function (ch) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch];
    });
  }
  function breakable(text) {                           // escaped, and allowed to wrap after a slash
    return esc(text).replace(/\//g, "/<wbr>");
  }
  function word(n) {
    return NUMBER_WORDS[n] || String(n);
  }
  function capital(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
  }
  function total() {
    return state.results.reduce(function (sum, r) { return sum + r.points; }, 0);
  }
  function finished() {
    return state.results.length === state.ids.length && !state.revealing;
  }
  function currentPrompt() {
    return byId[state.ids[state.results.length]];
  }
  function labelOf(result) {
    return result.tier === "miss" ? MISS.label : C.TIERS[result.tier].label;
  }
  function setDescent() {
    var t = state && state.started ? total() : 0;
    document.documentElement.style.setProperty("--descent", Math.min(1, t / C.MAX_DEPTH).toFixed(3));
    var marker = document.getElementById("gauge-depth");
    if (marker) { marker.textContent = t + " ft"; }
  }
  function title() {
    return MODE === "daily" ? "Dive #" + C.dayNumber(state.key) : "Unlimited dive";
  }
  function prettyDate(key) {
    var p = key.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]).toLocaleDateString(undefined,
      { weekday: "long", month: "long", day: "numeric", year: "numeric" });
  }
  function clockText(ms) {
    var secs = Math.max(0, Math.ceil(ms / 1000));
    var s = secs % 60;
    return Math.floor(secs / 60) + ":" + (s < 10 ? "0" : "") + s;
  }
  function stopClock() {
    clearInterval(ticker);
    ticker = null;
  }

  /* ---------- recording guesses ---------- */

  function recording() {
    return !!(C.LOG && C.LOG.url && C.LOG.key && window.fetch && /^https?:$/.test(window.location.protocol)) &&
      !navigator.globalPrivacyControl && navigator.doNotTrack !== "1";     // respect a browser that asks not to be tracked
  }

  /* Sends what was typed on one prompt, and how it was scored, to the answer-list log.
     Nothing in it identifies the player, and a failure never gets in the way of play. */
  function recordGuesses(prompt, result, misses, leftInBox, secondsLeft) {
    if (!recording()) { return; }
    function row(guess, outcome, answered) {
      return {
        mode: MODE,
        dive: MODE === "daily" ? C.dayNumber(state.key) : null,
        prompt: prompt.id,
        guess: String(guess).slice(0, 80),
        outcome: outcome,                               // answer, typo, miss or timeout
        answer: answered ? result.name : null,
        tier: answered ? result.tier : null,
        seconds_left: answered ? secondsLeft : null
      };
    }
    var rows = misses.map(function (guess) { return row(guess, "miss", false); });
    if (result.name) { rows.push(row(result.guess, result.loose ? "typo" : "answer", true)); }
    else { rows.push(row(leftInBox || "", "timeout", false)); }
    try {
      window.fetch(C.LOG.url.replace(/\/+$/, "") + "/rest/v1/guesses", {
        method: "POST",
        keepalive: true,
        headers: {
          "apikey": C.LOG.key,
          "Authorization": "Bearer " + C.LOG.key,
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(rows)
      }).catch(function () { /* best effort */ });
    } catch (e) { /* best effort */ }
  }

  /* ---------- starting a dive ---------- */

  function newState() {
    return {
      v: VERSION,
      mode: MODE,
      key: today,
      ids: MODE === "daily" ? C.dailyIds(PROMPTS, today) : null,   // unlimited deals its hand at the start
      results: [],
      misses: [],          // guesses on the current prompt that were not in the catalog
      deadline: null,      // when the current prompt runs out (a timestamp), so a reload cannot reset the clock
      started: false,
      revealing: false,
      counted: false
    };
  }

  /* Is this saved dive one this version of the game can pick up? */
  function usable(saved) {
    return !!saved && saved.v === VERSION && Array.isArray(saved.results) && Array.isArray(saved.misses) &&
      Array.isArray(saved.ids) && saved.ids.length > 0 && saved.results.length <= saved.ids.length &&
      saved.ids.every(function (id) { return byId[id]; });
  }

  function init() {
    var saved = MODE === "daily" ? load("daily:" + today) : null;
    state = usable(saved) ? saved : newState();
    var floor = document.getElementById("gauge-max");
    if (floor) { floor.textContent = C.MAX_DEPTH + " ft"; }
    render();
  }

  function begin() {
    if (follow()) { return; }
    if (!state.ids) {
      var dealt = C.deal(PROMPTS, load("deck"));
      save("deck", dealt.deck);
      state.ids = dealt.hand;
    }
    state.started = true;
    persist();
    render();
    window.scrollTo(0, 0);
  }

  function render() {
    stopClock();
    setDescent();
    if (!state.started) { renderIntro(); }
    else if (finished()) { renderFinal(); }
    else { renderPlay(); }
  }

  /* ---------- intro ---------- */

  function renderIntro() {
    var s = stats();
    var count = word(C.PROMPTS_PER_DIVE);
    app.innerHTML =
      '<section class="intro">' +
        '<p class="eyebrow">' + esc(title()) + (MODE === "daily" ? " · " + esc(prettyDate(state.key)) : "") + '</p>' +
        '<h1>How deep do you know Harvard?</h1>' +
        '<p class="lede">' + capital(count) + ' prompts, ' + C.SECONDS_PER_PROMPT + ' seconds each. Name one thing that fits. ' +
          'The obvious answer barely moves you. The rare one drops you down the stacks.</p>' +
        '<ul class="rules">' +
          '<li>Guess as often as you like. A guess the catalog does not know costs nothing but time.</li>' +
          '<li>The first answer it does know is final, so reach for your deepest one first.</li>' +
          '<li>Small typos are forgiven.</li>' +
        '</ul>' +
        '<button class="btn primary" id="start">Start the descent</button>' +
        '<p class="fine">' + (MODE === "daily"
          ? 'Everyone gets the same ' + count + ' today.' + (s.streak > 1 && (s.lastKey === today || s.lastKey === C.previousKey(today)) ? ' You are on a ' + s.streak + '-day streak.' : '')
          : 'A fresh set every time, with no repeats until you have seen them all. Unlimited dives do not count toward your streak.') + '</p>' +
        (recording() ? '<p class="fine">Guesses are recorded anonymously to improve the answer lists.</p>' : '') +
      '</section>';
    document.getElementById("start").addEventListener("click", begin);
  }

  /* ---------- playing ---------- */

  function pips() {
    var html = "";
    for (var i = 0; i < state.ids.length; i++) {
      var r = state.results[i];
      var cls = r ? "pip t-" + r.tier : (i === state.results.length && !state.revealing ? "pip current" : "pip");
      html += '<span class="' + cls + '"></span>';
    }
    return '<div class="pips" aria-hidden="true">' + html + '</div>';
  }

  function statusBar() {
    return '<div class="status">' + pips() +
      '<div class="depth"><span class="depth-num">' + total() + '</span><span class="depth-unit"> ft down</span></div></div>';
  }

  function triedHtml() {
    var shown = state.misses.slice(-5);
    var more = state.misses.length - shown.length;
    return (more > 0 ? '<li class="more">+' + more + ' more</li>' : '') +
      shown.map(function (guess) { return '<li><s>' + esc(guess) + '</s></li>'; }).join("");
  }

  function renderPlay() {
    var index = state.revealing ? state.results.length - 1 : state.results.length;
    var prompt = byId[state.ids[index]];
    var limit = C.SECONDS_PER_PROMPT * 1000;

    if (!state.revealing && !state.deadline) {       // a new prompt: start its clock
      state.deadline = Date.now() + limit;
      persist();
    }

    var html = statusBar() +
      '<section class="card' + (state.revealing ? ' settled' : '') + '" aria-labelledby="prompt-text">' +
        '<div class="card-head">' +
          '<p class="card-label">Call no. ' + (index + 1) + ' / ' + state.ids.length + ' · ' + esc(prompt.short) + '</p>' +
          (state.revealing ? '' :
            '<p class="clock" role="timer" aria-label="Time left"><span class="clock-word">Due </span>' +
              '<span id="clock-num">' + clockText(limit) + '</span></p>') +
        '</div>' +
        '<div class="fuse" aria-hidden="true"><span id="fuse"></span></div>' +
        '<h2 id="prompt-text">' + esc(prompt.prompt) + '</h2>';

    if (state.revealing) {
      html += revealHtml(prompt, state.results[index], index);
    } else {
      html +=
        '<form id="guess-form" autocomplete="off">' +
          '<label class="sr" for="guess">Your answer</label>' +
          '<input id="guess" name="guess" type="text" maxlength="80" placeholder="type an answer" ' +
            'autocapitalize="off" autocorrect="off" spellcheck="false" enterkeyhint="go" aria-describedby="prompt-text">' +
          '<button class="btn dark" type="submit">Shelve it</button>' +
          '<p class="hint" id="hint" role="status">' + (state.misses.length
            ? 'Not in the catalog yet. Keep going.'
            : 'The first answer the catalog knows is final. Wrong guesses are free.') + '</p>' +
          '<ul class="tried" id="tried" aria-label="Guesses that were not in the catalog">' + triedHtml() + '</ul>' +
        '</form>' +
        '<p class="sr" id="clock-sr" role="status"></p>';
    }
    html += '<span class="punch" aria-hidden="true"></span></section>';
    app.innerHTML = html;

    if (state.revealing) {
      var next = document.getElementById("next");
      var result = state.results[index];
      /* Ignore the first moments after the reveal, so the Enter that sent a guess (or a
         key pressed as the clock ran out) cannot also skip past the result. */
      var readyAt = Date.now() + (result.how === "timeout" ? 900 : 350);
      next.addEventListener("click", function () {
        var now = Date.now();
        if (now >= readyAt && now - lastTyped >= 700) { advance(); }     // not while keys are still arriving
      });
      next.focus();
      return;
    }

    var input = document.getElementById("guess");
    document.getElementById("guess-form").addEventListener("submit", function (e) {
      e.preventDefault();
      submit(input.value);
    });
    input.focus();
    startClock(limit);
  }

  /* Runs the clock on the current prompt. It works from the saved deadline, not from a
     counter, so it stays right when the tab sleeps or the page is reloaded. */
  function startClock(limit) {
    var num = document.getElementById("clock-num");
    var fuse = document.getElementById("fuse");
    var card = app.querySelector(".card");
    var announce = document.getElementById("clock-sr");
    var said = {};

    function tick() {
      var left = state.deadline - Date.now();
      if (left <= 0) {
        var box = document.getElementById("guess");
        if (document.hidden && box && !box.value.trim()) { return; }
        timeUp();
        return;
      }
      if (left > limit) {                              // the device clock was set back
        state.deadline = Date.now() + limit;
        left = limit;
        persist();
      }
      var secs = Math.ceil(left / 1000);
      num.textContent = clockText(left);
      fuse.style.transform = "scaleX(" + (left / limit).toFixed(4) + ")";
      card.classList.toggle("hurry", secs <= 10);
      card.classList.toggle("last", secs <= 5);
      if ((secs === 10 || secs === 5) && !said[secs]) {
        said[secs] = true;
        announce.textContent = secs + " seconds left.";
      }
    }

    tick();
    if (!state.revealing) { ticker = setInterval(tick, TICK); }
  }

  /* The clock ran out. Whatever is sitting in the box gets one last look. */
  function timeUp() {
    if (follow()) { return; }
    var prompt = currentPrompt();
    var input = document.getElementById("guess");
    var typed = input ? input.value.trim() : "";
    var answer = typed ? C.findAnswer(prompt, typed) : null;
    if (answer) { record(prompt, typed, answer, "answer"); }
    else { record(prompt, typed || state.misses[state.misses.length - 1] || "", null, "timeout", typed); }
  }

  function submit(text) {
    var guess = text.trim();
    if (state.revealing || follow()) { return; }
    if (!guess) { document.getElementById("guess").focus(); return; }     // an empty Shelve it: back to the box
    if (Date.now() >= state.deadline) { timeUp(); return; }
    var prompt = currentPrompt();
    var answer = C.findAnswer(prompt, guess);
    if (answer) { record(prompt, guess, answer, "answer"); }
    else { miss(guess); }
  }

  /* A guess the catalog does not know: note it and let the player keep going. */
  function miss(guess) {
    var seen = state.misses.indexOf(guess);
    if (seen !== -1) { state.misses.splice(seen, 1); }
    state.misses.push(guess);
    if (state.misses.length > 40) { state.misses.shift(); }
    persist();
    var input = document.getElementById("guess");
    var card = app.querySelector(".card");
    document.getElementById("hint").textContent = "“" + guess + "” is not in the catalog. Keep going.";
    document.getElementById("tried").innerHTML = triedHtml();
    input.value = "";
    input.focus();
    card.classList.remove("shake");
    void card.offsetWidth;                             // lets the shake play again
    card.classList.add("shake");
  }

  function record(prompt, guess, answer, how, leftInBox) {
    stopClock();
    var secondsLeft = Math.max(0, Math.round((state.deadline - Date.now()) / 100) / 10);
    state.results.push({
      id: prompt.id,
      guess: guess,
      name: answer ? answer.name : null,
      tier: answer ? answer.tier : "miss",
      points: answer ? answer.points : 0,
      how: how,
      /* true when the guess only matched because a typo was forgiven */
      loose: !!answer && prompt.index[C.keyOf(guess, prompt.strip)] !== answer
    });
    recordGuesses(prompt, state.results[state.results.length - 1], state.misses, leftInBox, secondsLeft);
    state.misses = [];
    state.deadline = null;
    state.revealing = true;
    if (state.results.length === state.ids.length) { finish(); }         // counted even if the tab is closed here
    persist();
    setDescent();
    renderPlay();
  }

  function revealHtml(prompt, result, index) {
    var missed = result.tier === "miss";
    var last = index === state.ids.length - 1;
    var html = '<div class="reveal" role="status">' +
      '<div class="stamp t-' + result.tier + '" id="r-tier">' + esc(labelOf(result)) + '</div>' +
      '<p class="answer" id="r-answer">' + breakable(missed ? MISS.line : result.name) + '</p>' +
      '<p class="gain" id="r-gain">+' + result.points + ' ft</p>' +
      '<p class="blurb">' + esc(missed ? MISS.blurb : C.TIERS[result.tier].blurb) + '</p>';

    if (missed && result.guess) {
      html += '<p class="note">Your last guess, <s>' + esc(result.guess) + '</s>, is not in the catalog.</p>';
    }
    if (result.loose) {
      html += '<p class="note">You typed “' + esc(result.guess) + '”. Close enough.</p>';
    }
    if (!missed && result.tier !== "veritas") {
      var deeper = C.deeperCount(prompt, { points: result.points });
      html += '<p class="note">' + deeper + ' of ' + prompt.list.length + ' answers ' + (deeper === 1 ? 'runs' : 'run') + ' deeper.</p>';
    }
    if (prompt.veritas && result.tier === "veritas") {
      html += '<p class="note gem-note"><strong>Veritas.</strong> ' + esc(prompt.veritasNote || "") + '</p>';
    } else if (prompt.veritas) {                      // not handed over: the player has to ask for it
      html += '<details class="peek"><summary>Show the Veritas answer</summary>' +
        '<p class="note gem-note"><strong>' + esc(prompt.veritas.name) + (/[.!?]$/.test(prompt.veritas.name) ? '' : '.') + '</strong> ' +
        esc(prompt.veritasNote || "") + '</p></details>';
    }
    html += '<button class="btn dark" id="next" aria-describedby="r-tier r-answer r-gain">' +
      (last ? "See how deep you got" : "Next prompt") + '</button></div>';
    return html;
  }

  function advance() {
    if (follow()) { return; }
    state.revealing = false;
    if (finished()) { finish(); }
    persist();
    render();
    window.scrollTo(0, 0);
  }

  function finish() {
    if (MODE !== "daily" || state.counted) { return; }
    var s = stats();
    if (s.lastKey !== state.key) {                     // never count the same day twice
      s.played += 1;
      s.streak = s.lastKey === C.previousKey(state.key) ? s.streak + 1 : 1;
      s.maxStreak = Math.max(s.maxStreak, s.streak);
      s.lastKey = state.key;
    }
    s.best = Math.max(s.best, total());
    save("stats", s);
    state.counted = true;
  }

  /* ---------- results ---------- */

  /* Where friends can play: the site's own address, once it is on the web. */
  function siteUrl() {
    if (!/^https?:$/.test(window.location.protocol)) { return ""; }
    return window.location.origin + window.location.pathname.replace(/[^/]*$/, "");
  }

  function shareText() {
    var squares = state.results.map(function (r) { return C.TIERS[r.tier].emoji; }).join("");
    var url = siteUrl();
    return "Deep Stacks " + (MODE === "daily" ? "#" + C.dayNumber(state.key) : "(unlimited)") + "\n" +
      total() + " ft · " + C.rankOf(total(), state.ids.length) + "\n" + squares + (url ? "\n" + url : "");
  }

  /* Phones get their own share sheet; everything else copies to the clipboard. */
  function canShare() {
    return !!navigator.share && window.matchMedia && window.matchMedia("(pointer: coarse)").matches;
  }

  /* Every answer to a prompt, grouped by tier, with the player's own marked. */
  function allAnswersHtml(prompt, mine) {
    return C.ANSWER_TIERS.map(function (tier) {
      var answers = prompt.list.filter(function (a) { return a.tier === tier; });
      if (!answers.length) { return ""; }
      return '<li class="tier-head"><span class="dot t-' + tier + '"></span>' + esc(C.TIERS[tier].label) +
          '<span class="pts">' + C.TIERS[tier].points + ' ft</span></li>' +
        answers.map(function (a) {
          return '<li' + (a.name === mine ? ' class="mine"' : '') + '>' + esc(a.name) + '</li>';
        }).join("");
    }).join("");
  }

  function renderFinal() {
    var t = total();
    var s = stats();
    var rows = state.results.map(function (r) {
      var prompt = byId[r.id];
      return '<li class="result">' +
        '<div class="result-top">' +
          '<span class="result-prompt">' + esc(prompt.short) + '</span>' +
          '<span class="tag t-' + r.tier + '">' + esc(labelOf(r)) + '</span>' +
        '</div>' +
        '<div class="result-main">' +
          '<span class="result-answer' + (r.name ? '' : ' none') + '">' + breakable(r.name || MISS.line) + '</span>' +
          '<span class="result-pts">+' + r.points + ' ft</span>' +
        '</div>' +
        '<details><summary>All ' + prompt.list.length + ' answers</summary><ol class="all">' +
          allAnswersHtml(prompt, r.name) + '</ol></details>' +
      '</li>';
    }).join("");

    app.innerHTML =
      '<section class="final">' +
        '<p class="eyebrow">' + esc(title()) + ' · complete</p>' +
        '<h1 id="final-title" tabindex="-1"><span class="big">' + t + '</span> ft down</h1>' +
        '<p class="rank">Rank: <strong>' + esc(C.rankOf(t, state.ids.length)) + '</strong> <span class="of">of a possible ' +
          state.ids.length * C.TIERS.veritas.points + ' ft</span></p>' +
        '<div class="squares" aria-hidden="true">' + state.results.map(function (r) {
          return '<span class="sq t-' + r.tier + '"></span>'; }).join("") + '</div>' +
        '<div class="row center">' +
          '<button class="btn primary" id="share">' + (canShare() ? "Share result" : "Copy result") + '</button>' +
          (MODE === "daily"
            ? '<a class="btn ghost" href="unlimited.html">Play unlimited</a>'
            : '<button class="btn ghost" id="again">Dive again</button>') +
        '</div>' +
        '<p class="fine" id="share-note" role="status"></p>' +
        (MODE === "daily"
          ? '<dl class="stats">' +
              '<div><dt>Dives</dt><dd>' + s.played + '</dd></div>' +
              '<div><dt>Streak</dt><dd>' + s.streak + '</dd></div>' +
              '<div><dt>Best streak</dt><dd>' + s.maxStreak + '</dd></div>' +
              '<div><dt>Deepest</dt><dd>' + s.best + ' ft</dd></div>' +
            '</dl>' +
            '<p class="fine">Next dive in <span id="countdown">--:--:--</span></p>'
          : '') +
        '<ol class="results">' + rows + '</ol>' +
      '</section>';

    document.getElementById("share").addEventListener("click", function () {
      var note = document.getElementById("share-note");
      var text = shareText();
      function done() { note.textContent = "Copied. Paste it anywhere."; }
      function manual() { window.prompt("Copy your result:", text); }
      function copy() {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, manual);
        } else { manual(); }
      }
      if (canShare()) {
        navigator.share({ text: text }).then(function () { note.textContent = "Shared."; }, function (err) {
          if (!err || err.name !== "AbortError") { copy(); }     // closing the sheet is not a failure
        });
      } else { copy(); }
    });
    var again = document.getElementById("again");
    if (again) {
      again.addEventListener("click", function () {
        state = newState();
        begin();
      });
    }
    if (MODE === "daily") { startCountdown(); }
    if (document.activeElement === document.body) { document.getElementById("final-title").focus(); }
  }

  function startCountdown() {
    if (C.dateKey(new Date()) !== today) {             // finished after midnight: keep these results on screen
      document.getElementById("countdown").parentNode.innerHTML = '<a href="index.html">The next dive is ready.</a>';
      return;
    }
    function tick() {
      var el = document.getElementById("countdown");
      if (!el) { stopClock(); return; }
      var now = new Date();
      if (C.dateKey(now) !== today) { window.location.reload(); return; }
      var midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
      var secs = Math.max(0, Math.floor((midnight - now) / 1000));
      var h = Math.floor(secs / 3600), m = Math.floor((secs % 3600) / 60), sec = secs % 60;
      el.textContent = (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m + ":" + (sec < 10 ? "0" : "") + sec;
    }
    tick();
    ticker = setInterval(tick, 1000);
  }

  /* Catch up at once when the tab comes back, instead of waiting for a slowed-down timer. */
  function comeBack() {
    if (document.hidden || !state || follow()) { return; }
    if (MODE === "daily" && !state.started && C.dateKey(new Date()) !== today) {
      window.location.reload();                        // left open overnight: fetch the new day's dive
      return;
    }
    if (state.started && !state.revealing && state.deadline && !finished() && Date.now() >= state.deadline) {
      timeUp();
    }
  }
  document.addEventListener("visibilitychange", comeBack);
  window.addEventListener("pageshow", function (e) {
    if (e.persisted) { comeBack(); }                   // brought back by the Back or Forward button
  });

  /* The same dive open in another tab: follow whatever that tab just did, so the two
     can never disagree or overwrite each other. */
  window.addEventListener("storage", function (e) {
    if (MODE !== "daily" || !state || e.key !== STORE + "daily:" + state.key) { return; }
    var other = load("daily:" + state.key);
    if (usable(other)) {
      state = other;
      render();
    }
  });

  init();
})();
