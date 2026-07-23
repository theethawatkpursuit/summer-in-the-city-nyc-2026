var BEACHES = [
  {
    id: 1,
    name: "Coney Island Beach",
    borough: "Brooklyn",
    vibe: "Boardwalk, food, rides, classic NYC summer energy",
    crowdLevel: "High",
    lastUpdated: "10:42 AM",
    tip: "Arrive before 11 AM if you want a calmer spot near the boardwalk.",
    badge: "Boardwalk Boss",
    difficulty: "Easy",
    points: 500,
    image: "images/Coney Island.png",
    imageLabel: "CONEY",
    water: {
      temperature: "72°F",
      waves: "2 ft",
      wind: "Light breeze",
      tide: "Rising",
      swim: "Good with lifeguards"
    },
    weather: {
      condition: "Sunny",
      temperature: 86,
      windSpeed: 8
    },
    transit: [
      "Take the D, F, N, or Q train to Coney Island-Stillwell Av.",
      "Walk south toward the boardwalk and beach entrance.",
      "Allow extra time on weekends because trains and platforms can be crowded."
    ],
    accessARide: [
      "Access-A-Ride drop-off is generally available near the boardwalk access points.",
      "Use Stillwell Avenue or Surf Avenue as helpful nearby destination points.",
      "Check NYC Parks accessibility updates before traveling."
    ],
    parking: "Limited and often expensive nearby. Street parking fills quickly on hot weekends.",
    events: [
      "Boardwalk performers and live summer entertainment",
      "Luna Park seasonal events",
      "Friday night fireworks during parts of the summer"
    ],
    reports: [
      {
        crowd: "High",
        text: "Boardwalk is packed but the beach has small open spots farther from Stillwell.",
        time: "10:35 AM"
      },
      {
        crowd: "Medium",
        text: "Food lines are getting long. Bring water before you arrive.",
        time: "9:50 AM"
      }
    ],
    activities: [
      {
        name: "Walk the boardwalk",
        bestFor: "Sunny",
        priority: 5
      },
      {
        name: "Visit Luna Park",
        bestFor: "Sunny",
        priority: 4
      },
      {
        name: "Try a classic boardwalk snack",
        bestFor: "Hot",
        priority: 5
      },
      {
        name: "Swim near lifeguards",
        bestFor: "Sunny",
        priority: 4
      },
      {
        name: "Take sunset photos by the pier",
        bestFor: "Clear",
        priority: 3
      }
    ],
    quests: [
      "Take a boardwalk photo",
      "Try one classic beach snack",
      "Find the Wonder Wheel",
      "Check the crowd tracker before choosing your spot"
    ]
  },
  {
    id: 2,
    name: "Rockaway Beach",
    borough: "Queens",
    vibe: "Surfing, tacos, beach blocks, relaxed local energy",
    crowdLevel: "Medium",
    lastUpdated: "10:28 AM",
    tip: "Go earlier for surfing and stay later for food after the beach.",
    badge: "Wave Rider",
    difficulty: "Medium",
    points: 600,
    imageLabel: "ROCKAWAY",
    image: "images/Rockaway Beach.png",
    water: {
      temperature: "70°F",
      waves: "3 ft",
      wind: "Moderate ocean breeze",
      tide: "Low tide",
      swim: "Use caution near surf zones"
    },
    weather: {
      condition: "Sunny",
      temperature: 84,
      windSpeed: 14
    },
    transit: [
      "Take the A train to Broad Channel, then transfer to the Rockaway Park Shuttle.",
      "For Beach 90s and Beach 100s, use nearby Rockaway shuttle stops.",
      "The NYC Ferry to Rockaway can also be a scenic option."
    ],
    accessARide: [
      "Access-A-Ride users should choose a specific beach entrance or food destination as the drop-off.",
      "Some boardwalk access points are more accessible than others.",
      "Confirm accessible entrances with NYC Parks before leaving."
    ],
    parking: "Street parking varies by block. It can be difficult on sunny weekends but easier than Coney Island in some areas.",
    events: [
      "Surf meetups and lessons",
      "Beach block food pop-ups",
      "Outdoor music near local bars and restaurants"
    ],
    reports: [
      {
        crowd: "Medium",
        text: "Busy near food spots but still room on the sand near Beach 97.",
        time: "10:20 AM"
      },
      {
        crowd: "Low",
        text: "Early morning was calm with lots of surfers.",
        time: "8:15 AM"
      }
    ],
    activities: [
      {
        name: "Watch surfers",
        bestFor: "Windy",
        priority: 5
      },
      {
        name: "Try tacos after the beach",
        bestFor: "Hot",
        priority: 5
      },
      {
        name: "Take the ferry ride",
        bestFor: "Clear",
        priority: 4
      },
      {
        name: "Swim only in designated areas",
        bestFor: "Sunny",
        priority: 4
      },
      {
        name: "Walk the boardwalk",
        bestFor: "Cloudy",
        priority: 3
      }
    ],
    quests: [
      "Watch surfers for five minutes",
      "Try a local food spot",
      "Take a wave photo",
      "Read one beach safety sign"
    ]
  },
  {
    id: 3,
    name: "Brighton Beach",
    borough: "Brooklyn",
    vibe: "Food, culture, calmer boardwalk walks, neighborhood feel",
    crowdLevel: "Medium",
    lastUpdated: "10:17 AM",
    tip: "Walk farther from the busiest entrances for a quieter setup.",
    badge: "Snack Scout",
    difficulty: "Easy",
    points: 450,
    imageLabel: "BRIGHTON",
    image: "images/Brighton Beach.png",
    water: {
      temperature: "71°F",
      waves: "2 ft",
      wind: "Light breeze",
      tide: "Rising",
      swim: "Good with lifeguards"
    },
    weather: {
      condition: "Partly Cloudy",
      temperature: 82,
      windSpeed: 7
    },
    transit: [
      "Take the B or Q train to Brighton Beach.",
      "Walk south toward the boardwalk.",
      "You can also walk from Coney Island along the boardwalk."
    ],
    accessARide: [
      "Use Brighton Beach Avenue or boardwalk-adjacent destinations for drop-off planning.",
      "Confirm accessible beach entrances before traveling.",
      "Sidewalks and boardwalk access may be busy during peak times."
    ],
    parking: "Street parking is limited and competitive. Public transit is strongly recommended.",
    events: [
      "Neighborhood food exploring",
      "Boardwalk walks toward Coney Island",
      "Small summer music and community events"
    ],
    reports: [
      {
        crowd: "Medium",
        text: "Boardwalk is active but beach is manageable.",
        time: "10:05 AM"
      }
    ],
    activities: [
      {
        name: "Try a new food nearby",
        bestFor: "Cloudy",
        priority: 5
      },
      {
        name: "Walk to Coney Island",
        bestFor: "Partly Cloudy",
        priority: 5
      },
      {
        name: "Find a quieter beach spot",
        bestFor: "Sunny",
        priority: 4
      },
      {
        name: "Take boardwalk photos",
        bestFor: "Clear",
        priority: 3
      }
    ],
    quests: [
      "Try one new snack",
      "Walk part of the boardwalk",
      "Find a quiet beach spot",
      "Rate the beach vibe"
    ]
  },
  {
    id: 4,
    name: "Orchard Beach",
    borough: "Bronx",
    vibe: "Family beach, picnic energy, Bronx summer classic",
    crowdLevel: "Low",
    lastUpdated: "9:58 AM",
    tip: "Best for a planned family day. Bring snacks, shade, and water.",
    badge: "Bronx Beach Champ",
    difficulty: "Medium",
    points: 550,
    imageLabel: "ORCHARD",
    image: "images/Orchard Beach.jpg",
    water: {
      temperature: "73°F",
      waves: "1 ft",
      wind: "Calm",
      tide: "High tide",
      swim: "Calm conditions"
    },
    weather: {
      condition: "Sunny",
      temperature: 85,
      windSpeed: 5
    },
    transit: [
      "Take the 6 train to Pelham Bay Park.",
      "Transfer to the Bx12 or local bus service toward Orchard Beach when available.",
      "Check current MTA schedules because beach-season service can vary."
    ],
    accessARide: [
      "Access-A-Ride can be planned with Orchard Beach or Pelham Bay Park destinations.",
      "Choose a specific entrance or parking lot destination for easier pickup and drop-off.",
      "Confirm current accessible entrance information before traveling."
    ],
    parking: "Large parking area available, but it can fill during peak summer weekends. Parking fees may apply.",
    events: [
      "Family beach days",
      "Picnics at Pelham Bay Park",
      "Bronx summer community events"
    ],
    reports: [
      {
        crowd: "Low",
        text: "Plenty of space this morning. Calm water and lots of families arriving.",
        time: "9:45 AM"
      }
    ],
    activities: [
      {
        name: "Plan a family picnic",
        bestFor: "Sunny",
        priority: 5
      },
      {
        name: "Swim in calm water near lifeguards",
        bestFor: "Sunny",
        priority: 5
      },
      {
        name: "Explore Pelham Bay Park",
        bestFor: "Cloudy",
        priority: 4
      },
      {
        name: "Bring beach games",
        bestFor: "Clear",
        priority: 3
      }
    ],
    quests: [
      "Pack a picnic item",
      "Find a shady rest spot",
      "Take a family or group beach photo",
      "Learn one water safety rule"
    ]
  },
  {
    id: 5,
    name: "Jacob Riis Park Beach",
    borough: "Queens",
    vibe: "Historic, stylish, relaxed, LGBTQ+ friendly, oceanfront hangout",
    crowdLevel: "Medium",
    lastUpdated: "10:11 AM",
    tip: "Arrive early if driving. Bring extra water because the walk can feel hot.",
    badge: "Riis Ranger",
    difficulty: "Medium",
    points: 600,
    imageLabel: "RIIS",
    image: "images/Jacob Riis Park.jpg",
    water: {
      temperature: "70°F",
      waves: "3 ft",
      wind: "Moderate breeze",
      tide: "Low tide",
      swim: "Moderate surf, swim near lifeguards"
    },
    weather: {
      condition: "Sunny",
      temperature: 84,
      windSpeed: 12
    },
    transit: [
      "Take the 2 or 5 train to Flatbush Av-Brooklyn College, then transfer to the Q35 bus.",
      "You can also connect from Rockaway routes depending on your starting point.",
      "Allow extra time because bus service can be crowded on beach days."
    ],
    accessARide: [
      "Use Jacob Riis Park or the bathhouse area as a destination reference.",
      "Confirm accessible entrances and beach mat availability before traveling.",
      "Pickup and drop-off may be easier near main paved areas."
    ],
    parking: "Large paid parking lot available, but it can fill on sunny weekends and holidays.",
    events: [
      "Riis beach bazaar-style food and music",
      "Community beach gatherings",
      "Sunset hangouts near the bathhouse"
    ],
    reports: [
      {
        crowd: "Medium",
        text: "Lots of people arriving but still decent space if you walk farther down.",
        time: "10:00 AM"
      }
    ],
    activities: [
      {
        name: "Explore the historic bathhouse area",
        bestFor: "Cloudy",
        priority: 4
      },
      {
        name: "Try food near the beach bazaar",
        bestFor: "Hot",
        priority: 5
      },
      {
        name: "Swim near lifeguards",
        bestFor: "Sunny",
        priority: 4
      },
      {
        name: "Stay for sunset",
        bestFor: "Clear",
        priority: 5
      }
    ],
    quests: [
      "Find the historic bathhouse",
      "Try a beach snack",
      "Take a sunset photo",
      "Check transportation before leaving"
    ]
  },
  {
    id: 6,
    name: "Fort Tilden Beach",
    borough: "Queens",
    vibe: "Hidden gem, quiet, nature, old military ruins, adventure feel",
    crowdLevel: "Low",
    lastUpdated: "9:40 AM",
    tip: "Bring everything you need. Services are limited compared with larger beaches.",
    badge: "Hidden Gem Hunter",
    difficulty: "Hard",
    points: 750,
    imageLabel: "TILDEN",
    image: "images/Fort Tilden Beach.png",
    water: {
      temperature: "70°F",
      waves: "3 ft",
      wind: "Breezy",
      tide: "Low tide",
      swim: "Use caution and check lifeguard areas"
    },
    weather: {
      condition: "Sunny",
      temperature: 83,
      windSpeed: 13
    },
    transit: [
      "Take the 2 or 5 train to Flatbush Av-Brooklyn College, then the Q35 bus toward the Rockaways.",
      "Be prepared for additional walking depending on your stop.",
      "Biking can be a good option for experienced riders."
    ],
    accessARide: [
      "Access-A-Ride planning may be more challenging because Fort Tilden has spread-out entrances.",
      "Use a specific nearby landmark or entrance for pickup and drop-off.",
      "Confirm accessibility conditions before visiting because paths can vary."
    ],
    parking: "Limited parking. Some areas may require permits or have restrictions. Check current rules before driving.",
    events: [
      "Nature walks",
      "Photography outings",
      "Quiet beach exploration"
    ],
    reports: [
      {
        crowd: "Low",
        text: "Very quiet this morning. Bring water because there are limited services.",
        time: "9:30 AM"
      }
    ],
    activities: [
      {
        name: "Explore old military ruins",
        bestFor: "Cloudy",
        priority: 5
      },
      {
        name: "Take nature photos",
        bestFor: "Clear",
        priority: 5
      },
      {
        name: "Have a quiet beach day",
        bestFor: "Sunny",
        priority: 4
      },
      {
        name: "Pack a full picnic and extra water",
        bestFor: "Hot",
        priority: 5
      }
    ],
    quests: [
      "Find a quiet viewpoint",
      "Take a nature photo",
      "Pack out all trash",
      "Complete the Hidden Gem checklist"
    ]
  }
];

var DAILY_TIPS = [
  "Arrive before 11 AM for easier parking, shorter food lines, and a calmer beach setup.",
  "Bring a reusable water bottle. NYC beach days get hot fast.",
  "Swim only when lifeguards are on duty.",
  "Check transit before you leave. Beach trains and buses can change on weekends.",
  "Bring shade if you plan to stay past noon.",
  "If the crowd level is high, walk farther from the main entrance for more space."
];

function getCrowdClass(level) {
  if (level === "Low") {
    return "low";
  } else if (level === "Medium") {
    return "medium";
  } else {
    return "high";
  }
}

function getCrowdPillClass(level) {
  if (level === "Low") {
    return "pill-low";
  } else if (level === "Medium") {
    return "pill-medium";
  } else {
    return "pill-high";
  }
}

function sortActivitiesForWeather(beach) {
  var activities = beach.activities.slice();
  var condition = beach.weather.condition;
  var temperature = beach.weather.temperature;
  var windSpeed = beach.weather.windSpeed;

  for (var i = 0; i < activities.length; i++) {
    activities[i].weatherScore = activities[i].priority;

    if (activities[i].bestFor === condition) {
      activities[i].weatherScore = activities[i].weatherScore + 3;
    }

    if (temperature >= 85 && activities[i].bestFor === "Hot") {
      activities[i].weatherScore = activities[i].weatherScore + 3;
    }

    if (windSpeed >= 12 && activities[i].bestFor === "Windy") {
      activities[i].weatherScore = activities[i].weatherScore + 3;
    }

    if (condition === "Sunny" && activities[i].name.indexOf("Swim") !== -1) {
      activities[i].weatherScore = activities[i].weatherScore + 2;
    }

    if (condition === "Sunny" && activities[i].name.indexOf("water") !== -1) {
      activities[i].weatherScore = activities[i].weatherScore + 2;
    }
  }

  activities.sort(function(a, b) {
    return b.weatherScore - a.weatherScore;
  });

  return activities;
}