var params = new URLSearchParams(window.location.search);
var id = parseInt(params.get("id"), 10);

var beach = null;

for (var i = 0; i < BEACHES.length; i++) {
  if (BEACHES[i].id === id) {
    beach = BEACHES[i];
  }
}

if (beach === null) {
  beach = BEACHES[0];
}

function listToHTML(items) {
  var html = "";

  for (var i = 0; i < items.length; i++) {
    html = html + "<li>" + items[i] + "</li>";
  }

  return html;
}

function reportsToHTML(reports) {
  var html = "";

  for (var i = 0; i < reports.length; i++) {
    html = html +
      '<div class="report-box">' +
        '<p><strong>' + reports[i].crowd + ' Crowd:</strong> ' + reports[i].text + '</p>' +
        '<span class="report-time">Updated ' + reports[i].time + '</span>' +
      '</div>';
  }

  return html;
}

function activitiesToHTML(beach) {
  var sortedActivities = sortActivitiesForWeather(beach);
  var html = "";

  for (var i = 0; i < sortedActivities.length; i++) {
    html = html +
      "<li>" +
        sortedActivities[i].name +
        ' <span style="font-size:0.8rem;color:#6B3F24;">' +
        "(best for " + sortedActivities[i].bestFor + ")" +
        "</span>" +
      "</li>";
  }

  return html;
}

function submitCrowdReport() {
  var crowd = document.getElementById("crowdReportLevel").value;
  var text = document.getElementById("crowdReportText").value;

  if (text === "") {
    alert("Please write a short crowd report before submitting.");
    return;
  }

  var now = new Date();
  var time = now.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit"
  });

  var reportHTML =
    '<div class="report-box">' +
      '<p><strong>' + crowd + ' Crowd:</strong> ' + text + '</p>' +
      '<span class="report-time">Updated ' + time + '</span>' +
    '</div>';

  document.getElementById("crowdReports").innerHTML =
    reportHTML + document.getElementById("crowdReports").innerHTML;

  document.getElementById("crowdReportText").value = "";

  alert("Thanks! Your crowd report was added.");
}

var crowdClass =
getCrowdClass(beach.crowdLevel);
var pillClass = getCrowdPillClass(beach.crowdLevel);

var detailHTML = "";

detailHTML = detailHTML +
  '<section class="detail-hero">' +
    '<div>' +
      '<p class="eyebrow">' + beach.borough + ' Beach Guide</p>' +
      '<h1>' + beach.name + '</h1>' +
      '<p>' + beach.vibe + '</p>' +

      '<div class="beach-meta">' +
        '<span class="pill ' + pillClass + '">' + beach.crowdLevel + ' Crowd</span>' +
        '<span class="pill pill-blue">Updated ' + beach.lastUpdated + '</span>' +
        '<span class="pill pill-orange">' + beach.badge + '</span>' +
      '</div>' +
    '</div>' +
  '</section>' +

  '<section class="detail-layout">' +

    '<div class="detail-main">' +

      '<div class="info-grid">' +

        '<article class="info-card">' +
          '<h2>Current Water Conditions</h2>' +
          '<div class="condition-grid">' +
            '<div class="condition-box">' +
              '<div class="label">Water Temp</div>' +
              '<div class="value">' + beach.water.temperature + '</div>' +
            '</div>' +
            '<div class="condition-box">' +
              '<div class="label">Waves</div>' +
              '<div class="value">' + beach.water.waves + '</div>' +
            '</div>' +
            '<div class="condition-box">' +
              '<div class="label">Wind</div>' +
              '<div class="value">' + beach.water.wind + '</div>' +
            '</div>' +
            '<div class="condition-box">' +
              '<div class="label">Tide</div>' +
              '<div class="value">' + beach.water.tide + '</div>' +
            '</div>' +
          '</div>' +
          '<p style="margin-top:16px;"><strong>Swim Forecast:</strong> ' + beach.water.swim + '</p>' +
        '</article>' +

        '<article class="info-card">' +
          '<h2>Beach Crowd Tracker</h2>' +
          '<div class="crowd-strip crowd-' + crowdClass + '"></div>' +
          '<p><strong>Current crowd level:</strong> ' + beach.crowdLevel + '</p>' +
          '<p><strong>Color meaning:</strong> Green = calm, Yellow = busy, Red = packed.</p>' +
          '<p><strong>Last updated:</strong> ' + beach.lastUpdated + '</p>' +
          '<p><strong>Tip:</strong> ' + beach.tip + '</p>' +
        '</article>' +

        '<article class="info-card">' +
          '<h2>Public Transportation</h2>' +
          '<ul class="info-list">' + listToHTML(beach.transit) + '</ul>' +
        '</article>' +

        '<article class="info-card">' +
          '<h2>Access-A-Ride Access</h2>' +
          '<ul class="info-list">' + listToHTML(beach.accessARide) + '</ul>' +
        '</article>' +

        '<article class="info-card">' +
          '<h2>Parking Conditions</h2>' +
          '<p>' + beach.parking + '</p>' +
        '</article>' +

        '<article class="info-card">' +
          '<h2>Interesting Events Nearby</h2>' +
          '<ul class="info-list">' + listToHTML(beach.events) + '</ul>' +
        '</article>' +

        '<article class="info-card">' +
          '<h2>Activities Sorted By Current Weather</h2>' +
          '<p style="margin-bottom:14px;">Current weather: <strong>' + beach.weather.condition + ', ' + beach.weather.temperature + '°F</strong></p>' +
          '<ol class="activity-list">' + activitiesToHTML(beach) + '</ol>' +
        '</article>' +

        '<article class="info-card">' +
          '<h2>Beach Quest</h2>' +
          '<p><strong>Badge:</strong> ' + beach.badge + '</p>' +
          '<p><strong>Difficulty:</strong> ' + beach.difficulty + '</p>' +
          '<p><strong>Reward:</strong> ' + beach.points + ' points</p>' +
          '<ul class="info-list">' + listToHTML(beach.quests) + '</ul>' +
        '</article>' +

      '</div>' +

    '</div>' +

    '<aside class="report-card">' +
      '<h2>User Crowd Reports</h2>' +
      '<div id="crowdReports">' + reportsToHTML(beach.reports) + '</div>' +

      '<form class="report-form" onsubmit="event.preventDefault(); submitCrowdReport();">' +
        '<label for="crowdReportLevel">Crowd level</label>' +
        '<select id="crowdReportLevel">' +
          '<option value="Low">Low - calm</option>' +
          '<option value="Medium">Medium - busy</option>' +
          '<option value="High">High - packed</option>' +
        '</select>' +

        '<label for="crowdReportText">Your report</label>' +
        '<textarea id="crowdReportText" placeholder="Example: Lots of space near the far end, but food lines are long."></textarea>' +

        '<button class="small-btn" type="submit">Submit Report</button>' +
      '</form>' +
    '</aside>' +

  '</section>';

document.getElementById("beachDetail").innerHTML = detailHTML;