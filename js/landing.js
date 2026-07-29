(function () {
  var stars = document.getElementById("stars");
  for (var i = 0; i < 50; i++) {
    var s = document.createElement("span");
    s.style.left = Math.random() * 100 + "%";
    s.style.top = Math.random() * 100 + "%";
    s.style.animationDelay = Math.random() * 3 + "s";
    stars.appendChild(s);
  }

  var sparkleChars = ["✦", "✧", "⋆", "✩"];
  var sparkles = document.getElementById("sparkles");
  for (var j = 0; j < 20; j++) {
    var sp = document.createElement("span");
    sp.textContent = sparkleChars[Math.floor(Math.random() * sparkleChars.length)];
    sp.style.left = Math.random() * 100 + "%";
    sp.style.bottom = Math.random() * 40 + "%";
    sp.style.animationDelay = Math.random() * 7 + "s";
    sp.style.animationDuration = 6 + Math.random() * 4 + "s";
    sparkles.appendChild(sp);
  }
})();
