/* ==========================================================
   CRYSTALS
   ----------------------------------------------------------------
   Shared "Guardian Crystal" counter for the whole journey
   (Quiz -> Puzzle -> Something -> Finale).

   Include on every page:
     <link rel="stylesheet" href="../shared/crystals.css">
     <script src="../shared/crystals.js"></script>

   Usage from any game's own JS:
     YevaCrystals.award('quiz-q3', 1);   // id must be unique & stable
   Calling award() twice with the same id only counts once, so it's
   safe even if a page is reloaded or a round is replayed.

   Everything lives in localStorage under one key, so the count
   carries over as Yeva moves from folder to folder.
   ========================================================== */
(function (global) {
  var STORAGE_KEY = "yevaJourneyCrystals_v1";
  var TOTAL_TARGET = 100;

  function load() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return { crystals: 0, awarded: {} };
      var data = JSON.parse(raw);
      if (typeof data.crystals !== "number" || isNaN(data.crystals)) data.crystals = 0;
      if (!data.awarded || typeof data.awarded !== "object") data.awarded = {};
      return data;
    } catch (e) {
      return { crystals: 0, awarded: {} };
    }
  }

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* private-mode / storage unavailable — journey still works within the page */
    }
  }

  var state = load();
  var listeners = [];

  function render() {
    var countEl = document.getElementById("yeva-crystal-count");
    if (countEl) countEl.textContent = state.crystals;
  }

  function floatGain(amount) {
    var wrap = document.getElementById("yeva-crystal-widget");
    if (!wrap) return;
    var gain = document.createElement("span");
    gain.className = "yeva-crystal-gain";
    gain.textContent = "+" + amount;
    wrap.appendChild(gain);
    wrap.classList.remove("yeva-pulse");
    void wrap.offsetWidth; /* restart animation */
    wrap.classList.add("yeva-pulse");
    setTimeout(function () {
      gain.remove();
    }, 1200);
  }

  function injectWidget() {
    if (document.getElementById("yeva-crystal-widget")) {
      render();
      return;
    }
    var wrap = document.createElement("div");
    wrap.id = "yeva-crystal-widget";
    wrap.setAttribute("aria-live", "polite");
    wrap.innerHTML =
      '<span class="yeva-crystal-icon">\u25C6</span>' +
      '<span class="yeva-crystal-count" id="yeva-crystal-count">' + state.crystals + "</span>" +
      '<span class="yeva-crystal-max">/ ' + TOTAL_TARGET + "</span>";
    document.body.appendChild(wrap);
  }

  function award(id, amount) {
    if (!id || state.awarded[id]) return false;
    state.awarded[id] = true;
    state.crystals = Math.min(TOTAL_TARGET, state.crystals + amount);
    save();
    render();
    floatGain(amount);
    for (var i = 0; i < listeners.length; i++) {
      try { listeners[i](state.crystals); } catch (e) {}
    }
    return true;
  }

  function total() {
    return state.crystals;
  }

  function onChange(fn) {
    if (typeof fn === "function") listeners.push(fn);
  }

  function reset() {
    state = { crystals: 0, awarded: {} };
    save();
    render();
  }

  global.YevaCrystals = {
    award: award,
    total: total,
    onChange: onChange,
    reset: reset,
    TOTAL_TARGET: TOTAL_TARGET,
    init: injectWidget,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", injectWidget);
  } else {
    injectWidget();
  }
})(window);
