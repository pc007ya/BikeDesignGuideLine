// Same-ID manufacturer specifications. Load after the original catalog and transmission data.
(() => {
  const updates = {
    "2025-aventon-ramblas": {
      "image": "assets/bikes/archive/aventon/2025-aventon-ramblas.webp",
      "weightSize": "L，原廠 54 lb，無踏板",
      "fitRangesCm": {
        "S": [
          155,
          165
        ],
        "M": [
          165,
          176
        ],
        "L": [
          177,
          188
        ],
        "XL": [
          188,
          195
        ]
      },
      "checkedAt": "2026-12-12"
    },
    "2025-aventon-level-3": {
      "image": "assets/bikes/archive/aventon/2025-aventon-level-3.webp",
      "market": "US",
      "weightSize": "原廠 67 lb，未列尺碼",
      "geometryNotes": "R = Regular，L = Large。",
      "fitRangesCm": {
        "R": [
          160,
          175
        ],
        "L": [
          175,
          195
        ]
      },
      "checkedAt": "2026-12-12"
    },
    "2026-aventon-aventure-3": {
      "image": "assets/bikes/archive/aventon/2026-aventon-aventure-3.webp",
      "market": "US",
      "weightSize": "原廠 76 lb，未列尺碼",
      "geometryNotes": "R = Regular，L = Large。",
      "fitRangesCm": {
        "R": [
          160,
          175
        ],
        "L": [
          175,
          195
        ]
      },
      "checkedAt": "2026-12-12"
    },
    "2022-aventon-level-2": {
      "weightKg": 28.12,
      "summarySpecs": {
        "motor": "500 W rear hub motor"
      },
      "detailedSpecs": {
        "motor": "500 W rear hub motor"
      },
      "defaultSize": "R",
      "geometry": {
        "R": {
          "topTube": 579,
          "headTube": 150,
          "wheelbase": 1097,
          "reach": 364,
          "standover": 662
        },
        "L": {
          "topTube": 603,
          "headTube": 160,
          "wheelbase": 1122,
          "reach": 385,
          "standover": 695
        }
      },
      "market": "US",
      "weightSize": "原廠 62 lb，含電池，未列尺碼",
      "geometryNotes": "R = Regular，L = Large。R 5′3″–5′10″，L 5′10″–6′4″。",
      "checkedAt": "2026-12-12"
    },
    "2025-aventon-aventure-3-step-through": {
      "summarySpecs": {
        "drivetrain": "8-speed chain"
      },
      "defaultSize": "R",
      "geometry": {
        "R": {
          "seatTube": 400,
          "topTube": 602.5,
          "bbDrop": 65,
          "headTube": 130,
          "headTubeAngle": 67,
          "seatTubeAngle": 72,
          "chainstay": 470,
          "frontCenter": 689.8,
          "wheelbase": 1152.2,
          "reach": 390,
          "stack": 653.9,
          "rake": 43,
          "trail": 102.5,
          "wheels": "26\""
        },
        "L": {
          "seatTube": 480,
          "topTube": 640.5,
          "bbDrop": 65,
          "headTube": 130,
          "headTubeAngle": 67,
          "seatTubeAngle": 72,
          "chainstay": 470,
          "frontCenter": 727.6,
          "wheelbase": 1190.2,
          "reach": 428,
          "stack": 653.9,
          "rake": 43,
          "trail": 102.5,
          "wheels": "26\""
        }
      },
      "market": "US",
      "weightSize": "原廠 77 lbs，未列尺碼",
      "geometryNotes": "R = Regular，L = Large。",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "R": [
          150,
          170
        ],
        "L": [
          170,
          185
        ]
      }
    },
    "2025-aventon-level-3-step-through": {
      "summarySpecs": {
        "motor": "36V, 500W (sustained), 864W (peak) · 60Nm · Rear Hub",
        "wheelSize": "27.5\"",
        "drivetrain": "8-speed chain"
      },
      "detailedSpecs": {
        "motor": "36V, 500W (sustained), 864W (peak) · Rear Hub"
      },
      "defaultSize": "R",
      "geometry": {
        "R": {
          "seatTube": 400,
          "topTube": 607,
          "bbDrop": 50,
          "headTube": 130,
          "headTubeAngle": 70,
          "seatTubeAngle": 74,
          "chainstay": 480,
          "frontCenter": 675,
          "wheelbase": 1150,
          "reach": 423,
          "stack": 610,
          "rake": 43,
          "trail": 81,
          "standover": 442,
          "wheels": "27.5\""
        },
        "L": {
          "seatTube": 480,
          "topTube": 634,
          "bbDrop": 50,
          "headTube": 130,
          "headTubeAngle": 70,
          "seatTubeAngle": 74,
          "chainstay": 480,
          "frontCenter": 701,
          "wheelbase": 1176.8,
          "reach": 450,
          "stack": 610,
          "rake": 43,
          "trail": 81,
          "standover": 442,
          "wheels": "27.5\""
        }
      },
      "market": "US",
      "weightSize": "原廠 67lbs，未列尺碼",
      "geometryNotes": "R = Regular，L = Large。",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "R": [
          150,
          170
        ],
        "L": [
          170,
          185
        ]
      }
    },
    "2026-aventon-current-ltd": {
      "summarySpecs": {
        "wheelSize": "29\""
      },
      "checkedAt": "2026-12-12"
    },
    "2026-aventon-level-4-adv-step-over": {
      "summarySpecs": {
        "drivetrain": "10-speed chain"
      },
      "geometry": {
        "M": {
          "standover": 699,
          "wheels": "27.5\""
        },
        "L": {
          "standover": 743,
          "wheels": "27.5\""
        },
        "XL": {
          "standover": 766,
          "wheels": "27.5\""
        }
      },
      "weightSize": "原廠 61lbs，未列尺碼",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "M": [
          162,
          179
        ],
        "L": [
          180,
          189
        ],
        "XL": [
          190,
          195
        ]
      }
    },
    "2026-aventon-level-4-adv-step-through": {
      "summarySpecs": {
        "drivetrain": "10-speed chain"
      },
      "geometry": {
        "S/M": {
          "standover": 417,
          "wheels": "27.5\""
        },
        "L": {
          "standover": 417,
          "wheels": "27.5\""
        }
      },
      "weightSize": "原廠 61lbs，未列尺碼",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "S/M": [
          161,
          175
        ],
        "L": [
          176,
          185
        ]
      }
    },
    "2026-aventon-level-4-rec-step-over": {
      "summarySpecs": {
        "drivetrain": "8-speed chain"
      },
      "geometry": {
        "S/M": {
          "standover": 687,
          "wheels": "27.5\""
        },
        "L": {
          "standover": 695,
          "wheels": "27.5\""
        }
      },
      "weightSize": "原廠 68.5lbs，未列尺碼",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "S/M": [
          160,
          175
        ],
        "L": [
          175,
          195
        ]
      }
    },
    "2026-aventon-level-4-rec-step-through": {
      "summarySpecs": {
        "drivetrain": "8-speed chain"
      },
      "geometry": {
        "S/M": {
          "standover": 442,
          "wheels": "27.5\""
        },
        "L": {
          "standover": 442,
          "wheels": "27.5\""
        }
      },
      "weightSize": "原廠 68.5lbs，未列尺碼",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "S/M": [
          150,
          170
        ],
        "L": [
          170,
          185
        ]
      }
    },
    "2026-aventon-pace-5-rec-step-through": {
      "summarySpecs": {
        "drivetrain": "8-speed chain"
      },
      "geometry": {
        "S/M": {
          "standover": 423.9,
          "wheels": "27.5\""
        },
        "L": {
          "standover": 423.9,
          "wheels": "27.5\""
        }
      },
      "weightSize": "原廠 60.48lbs，未列尺碼",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "S/M": [
          152,
          175
        ],
        "L": [
          175,
          190
        ]
      }
    },
    "2026-aventon-ramblas-adv": {
      "summarySpecs": {
        "wheelSize": "29\"",
        "drivetrain": "12-speed chain"
      },
      "geometry": {
        "M": {
          "standover": 702
        },
        "L": {
          "standover": 712
        },
        "XL": {
          "standover": 719.5
        }
      },
      "market": "US",
      "weightSize": "原廠 54 lbs，未列尺碼",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "M": [
          165,
          176
        ],
        "L": [
          177,
          188
        ],
        "XL": [
          188,
          195
        ]
      }
    },
    "2026-aventon-soltera-3-adv": {
      "summarySpecs": {
        "motor": "36v, 250W · 40Nm · Rear Hub"
      },
      "detailedSpecs": {
        "chain": null,
        "motor": "36v, 250W · Rear Hub",
        "belt": "Gates Carbon Belt Drive 122T CDN"
      },
      "geometry": {
        "S": {
          "seatTube": 390,
          "topTube": 560,
          "bbDrop": 65,
          "headTube": 150,
          "chainstay": 440,
          "frontCenter": 624,
          "wheelbase": 1048,
          "reach": 390,
          "stack": 580,
          "rake": 43,
          "trail": 74,
          "standover": 740
        },
        "M": {
          "seatTube": 450,
          "topTube": 575,
          "bbDrop": 65,
          "headTube": 150,
          "chainstay": 440,
          "frontCenter": 639,
          "wheelbase": 1063,
          "reach": 405,
          "stack": 605,
          "rake": 43,
          "trail": 74,
          "standover": 770
        },
        "L": {
          "seatTube": 510,
          "topTube": 585,
          "bbDrop": 65,
          "headTube": 150,
          "chainstay": 440,
          "frontCenter": 649,
          "wheelbase": 1074,
          "reach": 420,
          "stack": 620,
          "rake": 43,
          "trail": 74,
          "standover": 810
        },
        "XL": {
          "seatTube": 570,
          "topTube": 600,
          "bbDrop": 65,
          "headTube": 150,
          "chainstay": 440,
          "frontCenter": 660,
          "wheelbase": 1085,
          "reach": 435,
          "stack": 640,
          "rake": 43,
          "trail": 74,
          "standover": 850
        }
      },
      "weightSize": "原廠 37lbs，未列尺碼",
      "checkedAt": "2026-12-12",
      "fitRangesCm": {
        "S": [
          155,
          165
        ],
        "M": [
          165,
          175
        ],
        "L": [
          175,
          187
        ],
        "XL": [
          187,
          200
        ]
      }
    }
  };
  for (const bike of window.BIKE_GUIDE_DATA.marketBikes) {
    const fields = updates[bike.id];
    if (!fields) continue;
    const {summarySpecs, detailedSpecs, geometry, sourceUrls, ...other} = fields;
    Object.assign(bike, other);
    if (sourceUrls) bike.sourceUrls = [...new Set([...(bike.sourceUrls || []), ...sourceUrls])];
    if (summarySpecs) Object.assign(bike.summarySpecs, summarySpecs);
    if (detailedSpecs) Object.assign(bike.detailedSpecs, detailedSpecs);
    if (geometry) {
      for (const [size, values] of Object.entries(geometry)) {
        Object.assign(bike.geometry[size] ||= {}, values);
      }
    }
  }
})();
