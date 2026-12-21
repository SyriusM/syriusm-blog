(function () {
  "use strict";

  var api = document.querySelector('meta[name="ratings-api"]').content;
  var grid = document.getElementById("gallery-grid");
  var statusLine = document.getElementById("gallery-status");
  var viewer = document.getElementById("viewer");
  var content = document.getElementById("viewer-content");
  var memory = {};
  var totals = {};
  var current = 0;

  // localStorage bywa zablokowany (tryb prywatny), wtedy pamiętamy do zamknięcia karty
  function load(key) {
    try { return localStorage.getItem(key); } catch (e) { return memory[key] || null; }
  }
  function save(key, value) {
    memory[key] = value;
    try { localStorage.setItem(key, value); } catch (e) { /* only this tab */ }
  }
  function newId() {
    var bytes = crypto.getRandomValues(new Uint8Array(16));
    return Array.from(bytes, function (b) { return b.toString(16).padStart(2, "0"); }).join("");
  }

  var voter = load("gallery-voter");
  if (!/^[0-9a-f]{32}$/.test(voter || "")) { voter = newId(); save("gallery-voter", voter); }
  var mine = {};
  try { mine = JSON.parse(load("gallery-ratings")) || {}; } catch (e) { mine = {}; }

  // Losowa kolejność: inaczej pierwsze obrazy zbierałyby najwięcej głosów
  var items = Array.from(grid.querySelectorAll(".gallery-item"));
  for (var i = items.length - 1; i > 0; i--) {
    var j = Math.floor(Math.random() * (i + 1));
    var swap = items[i]; items[i] = items[j]; items[j] = swap;
  }
  items.forEach(function (item) { grid.appendChild(item); });

  function votes(count) {
    var tail = count % 10, teen = count % 100;
    if (count === 1) return "1 głos";
    return count + (tail >= 2 && tail <= 4 && (teen < 12 || teen > 14) ? " głosy" : " głosów");
  }

  function paint(id) {
    document.querySelectorAll('.rating[data-id="' + id + '"]').forEach(function (box) {
      box.querySelectorAll(".star").forEach(function (star, index) {
        star.classList.toggle("on", index < (mine[id] || 0));
        star.setAttribute("aria-pressed", String(index + 1 === mine[id]));
      });
      var line = box.querySelector(".average");
      line.classList.remove("error");
      var total = totals[id];
      line.textContent = mine[id] && total
        ? "średnia " + total.avg.toFixed(1).replace(".", ",") + " · " + votes(total.count) : "";
    });
    var done = items.filter(function (item) { return mine[item.dataset.id]; }).length;
    statusLine.textContent = done ? "Ocenione: " + done + " z " + items.length : "";
  }

  async function rate(id, stars) {
    var boxes = document.querySelectorAll('.rating[data-id="' + id + '"]');
    var lock = function (on) {
      boxes.forEach(function (box) {
        box.querySelectorAll(".star").forEach(function (star) { star.disabled = on; });
      });
    };
    lock(true);
    try {
      var response = await fetch(api + "/rate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ image: id, stars: stars, voter: voter })
      });
      if (!response.ok) throw new Error("HTTP " + response.status);
      totals[id] = await response.json();
      mine[id] = stars;
      save("gallery-ratings", JSON.stringify(mine));
      paint(id);
    } catch (error) {
      console.error("rating failed", error);
      boxes.forEach(function (box) {
        var line = box.querySelector(".average");
        line.textContent = "Nie zapisano oceny. Spróbuj za chwilę.";
        line.classList.add("error");
      });
    } finally {
      lock(false);
    }
  }

  function ratingBox(id) {
    var box = document.createElement("div");
    box.className = "rating";
    box.dataset.id = id;
    var row = document.createElement("div");
    row.className = "stars";
    row.setAttribute("role", "group");
    row.setAttribute("aria-label", "Twoja ocena");
    for (let n = 1; n <= 5; n++) {
      var star = document.createElement("button");
      star.type = "button";
      star.className = "star";
      star.textContent = "★";
      star.setAttribute("aria-label", "Ocena " + n + " z 5");
      star.addEventListener("click", function () { rate(id, n); });
      row.appendChild(star);
    }
    var line = document.createElement("p");
    line.className = "average";
    line.setAttribute("aria-live", "polite");
    box.append(row, line);
    return box;
  }

  function show(index) {
    current = (index + items.length) % items.length;
    var item = items[current];
    var image = document.createElement("img");
    image.src = item.querySelector("a").getAttribute("href");
    image.alt = item.querySelector("img").alt;
    var caption = document.createElement("p");
    caption.textContent = image.alt;
    content.replaceChildren(image, caption, ratingBox(item.dataset.id));
    paint(item.dataset.id);
  }

  items.forEach(function (item, index) {
    item.appendChild(ratingBox(item.dataset.id));
    paint(item.dataset.id);
    item.querySelector("a").addEventListener("click", function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey) return;
      event.preventDefault();
      show(index);
      viewer.showModal();
    });
  });

  document.getElementById("viewer-close").addEventListener("click", function () { viewer.close(); });
  document.getElementById("viewer-prev").addEventListener("click", function () { show(current - 1); });
  document.getElementById("viewer-next").addEventListener("click", function () { show(current + 1); });
  viewer.addEventListener("close", function () { content.replaceChildren(); });
  viewer.addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") show(current - 1);
    else if (event.key === "ArrowRight") show(current + 1);
    else if (/^[1-5]$/.test(event.key)) rate(items[current].dataset.id, Number(event.key));
  });

  var touchX = null;
  content.addEventListener("touchstart", function (event) {
    touchX = event.touches.length === 1 ? event.touches[0].clientX : null;
  }, { passive: true });
  content.addEventListener("touchend", function (event) {
    if (touchX === null) return;
    var moved = event.changedTouches[0].clientX - touchX;
    if (Math.abs(moved) > 60) show(current + (moved < 0 ? 1 : -1));
    touchX = null;
  });

  fetch(api + "/ratings").then(function (response) {
    if (!response.ok) throw new Error("HTTP " + response.status);
    return response.json();
  }).then(function (data) {
    // Głos oddany w trakcie ładowania jest świeższy, więc go nie nadpisujemy
    totals = Object.assign(data, totals);
    items.forEach(function (item) { paint(item.dataset.id); });
  }).catch(function (error) {
    console.error("ratings unavailable", error);
    statusLine.textContent = "Oceny są chwilowo niedostępne, ale obrazy możesz oglądać.";
  });
})();
