function createBeachCard(beach) {
  var crowdClass = getCrowdClass(beach.crowdLevel);
  var pillClass = getCrowdPillClass(beach.crowdLevel);

  var html = "";

  html = html +
    '<article class="beach-card">' +
      // THIS IS THE LINE THAT WAS MISSING THE IMAGE:
      '<div class="beach-img" style="background-image: url(\'' + beach.image + '\');">' +
        '<span>' + beach.imageLabel + '</span>' +
      '</div>' +
      '<div class="beach-card-body">' +
        '<h3>' + beach.name + '</h3>' +
        '<p>' + beach.vibe + '</p>' +

        '<div class="beach-meta">' +
          '<span class="pill pill-blue">' + beach.borough + '</span>' +
          '<span class="pill ' + pillClass + '">' + beach.crowdLevel + ' Crowd</span>' +
          '<span class="pill pill-orange">' + beach.badge + '</span>' +
        '</div>' +

        '<div class="crowd-strip crowd-' + crowdClass + '"></div>' +

        '<div class="card-row">' +
          '<span><strong>Water:</strong> ' + beach.water.temperature + '</span>' +
          '<span><strong>Waves:</strong> ' + beach.water.waves + '</span>' +
        '</div>' +

        '<div class="card-row">' +
          '<span><strong>Updated:</strong> ' + beach.lastUpdated + '</span>' +
          '<span><strong>Points:</strong> ' + beach.points + '</span>' +
        '</div>' +

        '<p style="margin-top:14px;"><strong>Tip:</strong> ' + beach.tip + '</p>' +

        '<a href="beach.html?id=' + beach.id + '" class="btn primary-btn" style="margin-top:18px;">View Beach</a>' +
      '</div>' +
    '</article>';

  return html;
}

function renderFeaturedBeaches() {
  var container = document.getElementById("featuredBeaches");

  if (container === null) {
    return;
  }

  var html = "";

  for (var i = 0; i < 3; i++) {
    html = html + createBeachCard(BEACHES[i]);
  }

  container.innerHTML = html;
}

function renderAllBeaches(filter) {
  var container = document.getElementById("allBeaches");

  if (container === null) {
    return;
  }

  var html = "";

  for (var i = 0; i < BEACHES.length; i++) {
    var beach = BEACHES[i];

    if (filter !== "all" && beach.crowdLevel !== filter) {
      continue;
    }

    html = html + createBeachCard(beach);
  }

  if (html === "") {
    html = '<p>No beaches match this filter right now.</p>';
  }

  container.innerHTML = html;
}

function setupFilters() {
  var buttons = document.querySelectorAll(".filter-btn");

  if (buttons.length === 0) {
    return;
  }

  for (var i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", function() {
      for (var j = 0; j < buttons.length; j++) {
        buttons[j].classList.remove("active");
      }

      this.classList.add("active");

      var filter = this.getAttribute("data-filter");
      renderAllBeaches(filter);
    });
  }
}

function renderDailyTip() {
  var tipElement = document.getElementById("dailyTip");

  if (tipElement === null) {
    return;
  }

  var index = new Date().getDay();
  tipElement.textContent = DAILY_TIPS[index];
}

function renderQuests() {
  var container = document.getElementById("questList");

  if (container === null) {
    return;
  }

  var html = "";

  for (var i = 0; i < BEACHES.length; i++) {
    var beach = BEACHES[i];

    var questItems = "";
    for (var j = 0; j < beach.quests.length; j++) {
      questItems = questItems + "<li>" + beach.quests[j] + "</li>";
    }

    html = html +
      '<article class="quest-card">' +
        '<div class="badge-icon">🏖️</div>' +
        '<h3>' + beach.badge + '</h3>' +
        '<p><strong>Beach:</strong> ' + beach.name + '</p>' +
        '<p><strong>Difficulty:</strong> ' + beach.difficulty + '</p>' +
        '<p><strong>Reward:</strong> ' + beach.points + ' points</p>' +
        '<ul>' + questItems + '</ul>' +
        '<button class="small-btn" onclick="completeQuest(' + beach.points + ', \'' + beach.badge + '\')">Complete Quest</button>' +
      '</article>';
  }

  container.innerHTML = html;
}

function getSavedPoints() {
  var saved = localStorage.getItem("beachQuestPoints");

  if (saved === null) {
    return 0;
  }

  return parseInt(saved, 10);
}

function getSavedBadges() {
  var saved = localStorage.getItem("beachQuestBadges");

  if (saved === null || saved === "") {
    return [];
  }

  return saved.split(",");
}

function updateQuestDashboard() {
  var pointsElement = document.getElementById("userPoints");
  var badgeElement = document.getElementById("userBadges");
  var levelElement = document.getElementById("userLevel");

  if (pointsElement === null || badgeElement === null || levelElement === null) {
    return;
  }

  var points = getSavedPoints();
  var badges = getSavedBadges();

  pointsElement.textContent = points;
  badgeElement.textContent = badges.length + " unlocked";

  if (points >= 2500) {
    levelElement.textContent = "Level 5 Summer Legend";
  } else if (points >= 1800) {
    levelElement.textContent = "Level 4 Shoreline Pro";
  } else if (points >= 1000) {
    levelElement.textContent = "Level 3 Wave Chaser";
  } else if (points >= 500) {
    levelElement.textContent = "Level 2 Beach Explorer";
  } else {
    levelElement.textContent = "Level 1 Explorer";
  }
}

function completeQuest(points, badge) {
  var currentPoints = getSavedPoints();
  var badges = getSavedBadges();

  currentPoints = currentPoints + points;

  var alreadyHasBadge = false;

  for (var i = 0; i < badges.length; i++) {
    if (badges[i] === badge) {
      alreadyHasBadge = true;
    }
  }

  if (alreadyHasBadge === false) {
    badges.push(badge);
  }

  localStorage.setItem("beachQuestPoints", currentPoints);
  localStorage.setItem("beachQuestBadges", badges.join(","));

  updateQuestDashboard();

  alert("Quest complete! You earned " + points + " points and unlocked: " + badge);
}

function renderHeroCarousel() {
  var container = document.getElementById("heroBeachCarousel");

  if (container === null) {
    return;
  }

  var html = "";

  for (var i = 0; i < BEACHES.length; i++) {
    var beach = BEACHES[i];
    var crowdClass = getCrowdClass(beach.crowdLevel);

    html = html +
      '<a class="hero-carousel-card" href="beach.html?id=' + beach.id + '" style="background-image: url(\'' + beach.image + '\');">' +
        '<div class="hero-carousel-card-content">' +
          '<h3>' + beach.name + '</h3>' +
          '<p>' + beach.vibe + '</p>' +

          '<div class="hero-carousel-meta">' +
            '<span class="hero-carousel-pill">' + beach.borough + '</span>' +
            '<span class="hero-carousel-pill ' + crowdClass + '">' + beach.crowdLevel + '</span>' +
            '<span class="hero-carousel-pill">' + beach.water.waves + '</span>' +
          '</div>' +
        '</div>' +
      '</a>';
  }

  container.innerHTML = html;
}

renderFeaturedBeaches();
renderAllBeaches("all");
setupFilters();
renderDailyTip();
renderQuests();
updateQuestDashboard();
renderHeroCarousel();