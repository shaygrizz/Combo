(function () {
  // ---------- starfield ----------
  var starsWrap = document.getElementById("stars");
  for (var i = 0; i < 70; i++) {
    var s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 3 + "s";
    starsWrap.appendChild(s);
  }

  // ---------- stages ----------
  var stageOne = document.getElementById("stage-one");
  var stageTwo = document.getElementById("stage-two");
  var wishBtn = document.getElementById("wishBtn");
  var burstLayer = document.getElementById("burstLayer");

  stageOne.classList.add("active");

  // ---------- crystal count-up ----------
  var totalEl = document.getElementById("crystalTotal");
  var target = (window.YevaCrystals ? YevaCrystals.total() : 100) || 100;
  var shown = 0;
  var step = Math.max(1, Math.round(target / 60));

  function tick() {
    shown = Math.min(target, shown + step);
    totalEl.textContent = shown;
    if (shown < target) {
      requestAnimationFrame(tick);
    }
  }
  requestAnimationFrame(tick);

  // ---------- wish reveal ----------
  wishBtn.addEventListener("click", function () {
    stageOne.classList.remove("active");
    stageTwo.classList.add("active");
    launchBurst();
  });

  function launchBurst() {
    var symbols = ["✦", "✧", "⋆", "✩", "💛"];
    for (var i = 0; i < 26; i++) {
      var star = document.createElement("span");
      star.className = "burst-star";
      star.textContent = symbols[Math.floor(Math.random() * symbols.length)];
      var angle = Math.random() * Math.PI * 2;
      var dist = 90 + Math.random() * 160;
      star.style.setProperty("--bx", Math.cos(angle) * dist + "px");
      star.style.setProperty("--by", Math.sin(angle) * dist + "px");
      star.style.animationDelay = Math.random() * 0.15 + "s";
      burstLayer.appendChild(star);
      (function (el) {
        setTimeout(function () { el.remove(); }, 1400);
      })(star);
    }
  }
})();
