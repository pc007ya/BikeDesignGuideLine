// Manufacturer product pages and Canyon's MY24 press kit.
(() => {
  const bikes = window.BIKE_GUIDE_DATA.marketBikes;
  const luxSources = [
  "https://d21buns5ku92am.cloudfront.net/69671/documents/53365-1698662782-231030_Canyon_Presskit_Lux_Trail_MY24_EN_ROW-245039.pdf",
  "https://d21buns5ku92am.cloudfront.net/69671/documents/53404-1699284451-MY23_24_Lux_Trail_Spec_Geo-b23143.xlsx"
];
  const updates = {
  "2024-canyon-lux-trail-cf-6": {
    "image": "assets/bikes/archive/canyon/2024-canyon-lux-trail-cf-6.webp",
    "imageSourceUrl": "https://d21buns5ku92am.cloudfront.net/69671/images/509568-full_2023_3513_lux-trail-cf-6_P01_P5-f9e70f-original-1698309797.png",
    "market": "ROW (EUR)"
  },
  "2024-canyon-lux-trail-cf-7": {
    "image": "assets/bikes/archive/canyon/2024-canyon-lux-trail-cf-7.webp",
    "imageSourceUrl": "https://d21buns5ku92am.cloudfront.net/69671/images/509561-full_2023_3442_lux-trail-cf-7_P01_P5-c2b52b-original-1698309767.png",
    "market": "ROW (EUR) / US (USD)"
  },
  "2024-canyon-lux-trail-cf-8": {
    "image": "assets/bikes/archive/canyon/2024-canyon-lux-trail-cf-8.webp",
    "imageSourceUrl": "https://d21buns5ku92am.cloudfront.net/69671/images/509565-full_2023_3443_lux-trail-cf-8_M138_P01_P5-17faaa-original-1698309768.png",
    "market": "ROW (EUR) / US (USD)"
  },
  "2024-canyon-lux-trail-cf-9": {
    "image": "assets/bikes/archive/canyon/2024-canyon-lux-trail-cf-9.webp",
    "imageSourceUrl": "https://d21buns5ku92am.cloudfront.net/69671/images/509563-full_2023_3444_lux-trail-cf-9_P01_P5-7a58ff-original-1698309768.png",
    "market": "ROW (EUR) / US (USD)"
  },
  "2024-canyon-lux-trail-cfr": {
    "image": "assets/bikes/archive/canyon/2024-canyon-lux-trail-cfr.webp",
    "imageSourceUrl": "https://d21buns5ku92am.cloudfront.net/69671/images/509566-full_2023_3445_lux-trail-cfr_P02_P5-be08ae-original-1698309768.png",
    "market": "ROW (EUR)"
  },
  "2024-canyon-lux-trail-cfr-ltd": {
    "image": "assets/bikes/archive/canyon/2024-canyon-lux-trail-cfr-ltd.webp",
    "imageSourceUrl": "https://d21buns5ku92am.cloudfront.net/69671/images/509567-full_2023_3446_lux-trail-cfr-ltd_P01_P5-bf17fb-original-1698309768.png",
    "market": "ROW (EUR)",
    "summarySpecs": {
      "shock": "RockShox SIDLuxe Ultimate 3-Pos RMT"
    },
    "detailedSpecs": {
      "shock": "RockShox SIDLuxe Ultimate 3-Pos RMT"
    }
  },
  "2026-unno-mith-race-rs": {
    "market": "US"
  }
};
  for (const bike of bikes) {
    if (!Object.hasOwn(updates, bike.id)) continue;
    const { summarySpecs, detailedSpecs, ...fields } = updates[bike.id];
    Object.assign(bike, fields);
    if (summarySpecs) Object.assign(bike.summarySpecs, summarySpecs);
    if (detailedSpecs) Object.assign(bike.detailedSpecs, detailedSpecs);
    if (bike.brand === 'Canyon') {
      bike.sourceUrls = [...new Set([...bike.sourceUrls, ...luxSources])];
    }
  }

  const additions = [
  {
    "id": "2027-canyon-exceed-cf-7",
    "year": 2027,
    "yearKind": "model",
    "brand": "Canyon",
    "model": "Exceed CF 7",
    "sku": "4398",
    "category": "mtb",
    "subcategory": "XC 硬尾 MTB",
    "specLevel": null,
    "market": "DE",
    "brandUrl": "https://www.canyon.com/en-de/mountain-bikes/cross-country-bikes/exceed/exceed-cf/exceed-cf-7/4398.html",
    "yearSourceUrl": "https://www.canyon.com/en-de/mountain-bikes/cross-country-bikes/exceed/exceed-cf/exceed-cf-7/4398.html",
    "sourceUrls": [
      "https://www.canyon.com/en-de/mountain-bikes/cross-country-bikes/exceed/exceed-cf/exceed-cf-7/4398.html",
      "https://dma.canyon.com/image/upload/v1782807472/2027_FULL_exceed_cf-7_4398_M160_P01_otpke3"
    ],
    "image": "assets/bikes/archive/canyon/2027-canyon-exceed-cf-7.webp",
    "imageSourceUrl": "https://dma.canyon.com/image/upload/v1782807472/2027_FULL_exceed_cf-7_4398_M160_P01_otpke3",
    "electric": false,
    "weightKg": 11.5,
    "weightSize": "M",
    "priceUsd": null,
    "priceDisplay": "€1,999（德國）",
    "frameMaterial": "碳纖",
    "defaultSize": "M",
    "geometry": {
      "XS": {
        "seatTube": 350,
        "topTube": 569,
        "headTube": 90,
        "headTubeAngle": 67,
        "seatTubeAngle": 75,
        "chainstay": 425,
        "wheelbase": 1111,
        "stack": 600,
        "reach": 408,
        "standover": 769,
        "bbDrop": 58,
        "wheels": "29\""
      },
      "S": {
        "seatTube": 415,
        "topTube": 587,
        "headTube": 95,
        "headTubeAngle": 67,
        "seatTubeAngle": 75,
        "chainstay": 425,
        "wheelbase": 1130,
        "stack": 604,
        "reach": 425,
        "standover": 794,
        "bbDrop": 58,
        "wheels": "29\""
      },
      "M": {
        "seatTube": 455,
        "topTube": 611,
        "headTube": 105,
        "headTubeAngle": 67,
        "seatTubeAngle": 75,
        "chainstay": 425,
        "wheelbase": 1156,
        "stack": 613,
        "reach": 447,
        "standover": 820,
        "bbDrop": 58,
        "wheels": "29\""
      },
      "L": {
        "seatTube": 495,
        "topTube": 634,
        "headTube": 125,
        "headTubeAngle": 67,
        "seatTubeAngle": 75,
        "chainstay": 430,
        "wheelbase": 1186,
        "stack": 632,
        "reach": 465,
        "standover": 850,
        "bbDrop": 58,
        "wheels": "29\""
      },
      "XL": {
        "seatTube": 535,
        "topTube": 658,
        "headTube": 140,
        "headTubeAngle": 67,
        "seatTubeAngle": 75,
        "chainstay": 435,
        "wheelbase": 1217,
        "stack": 646,
        "reach": 485,
        "standover": 877,
        "bbDrop": 58,
        "wheels": "29\""
      }
    },
    "fitRangesCm": {
      "XS": [
        null,
        166
      ],
      "S": [
        166,
        175
      ],
      "M": [
        175,
        183
      ],
      "L": [
        183,
        192
      ],
      "XL": [
        192,
        null
      ]
    },
    "summarySpecs": {
      "frame": "Canyon Exceed CF",
      "fork": "RockShox SID 2P",
      "brakes": "Shimano BR-MT600",
      "wheelSize": "29\"",
      "wheels": "XC 25 AL + TC500 / Iridium 25/ Shimano MT410 S12",
      "drivetrain": "鏈條",
      "groupset": "Shimano M8200 後變 / M6200 指撥，1×12",
      "frontTravel": "100 mm",
      "suspension": "Hardtail"
    },
    "detailedSpecs": {
      "frame": "Canyon Exceed CF",
      "fork": "RockShox SID 2P",
      "rearDerailleur": "Shimano M8200",
      "cassette": "Shimano M6200（10-51T）",
      "crank": "Shimano MT620，32T",
      "chain": "Shimano Deore M6100",
      "brakes": "Shimano BR-MT600",
      "rotors": "Shimano SM-RT64，180 / 160 mm",
      "frontWheel": "XC 25 AL + TC500",
      "rearWheel": "Iridium 25/ Shimano MT410 S12",
      "tires": "Schwalbe Rocket Ron 2.25''",
      "saddle": "VELO VL1C28 Trail",
      "seatpost": "Canyon SP0083-01",
      "stem": "Canyon ST0039",
      "grips": "Ergon GXR",
      "handlebar": "Canyon HB0072",
      "bb": "BSA 73",
      "shifters": "Shimano M6200"
    },
    "archiveStatus": "verified",
    "checkedAt": "2026-12-12",
    "analysis": "前叉以零件表的 RockShox SID 2P 為準，行銷文另寫 SID SL。",
    "geometryNotes": "依 Canyon 德國產品頁的各尺碼幾何表。"
  },
  {
    "id": "2027-canyon-aeroad-cf-slx-7-axs",
    "year": 2027,
    "yearKind": "model",
    "brand": "Canyon",
    "model": "Aeroad CF SLX 7 AXS",
    "sku": "4530",
    "category": "road",
    "subcategory": "Aero Road",
    "specLevel": null,
    "market": "DE",
    "brandUrl": "https://www.canyon.com/en-de/road-bikes/aero-bikes/aeroad/cf-slx/aeroad-cf-slx-7-axs/4530.html",
    "yearSourceUrl": "https://www.canyon.com/en-de/road-bikes/aero-bikes/aeroad/cf-slx/aeroad-cf-slx-7-axs/4530.html",
    "sourceUrls": [
      "https://www.canyon.com/en-de/road-bikes/aero-bikes/aeroad/cf-slx/aeroad-cf-slx-7-axs/4530.html",
      "https://dma.canyon.com/image/upload/v1784624285/2027_FULL_aeroad_cf-slx-7-axs_4530_R107_P12_hdvcbp"
    ],
    "image": "assets/bikes/archive/canyon/2027-canyon-aeroad-cf-slx-7-axs.webp",
    "imageSourceUrl": "https://dma.canyon.com/image/upload/v1784624285/2027_FULL_aeroad_cf-slx-7-axs_4530_R107_P12_hdvcbp",
    "electric": false,
    "weightKg": 7.9,
    "weightSize": "M",
    "priceUsd": null,
    "priceDisplay": "€4,799（德國）",
    "frameMaterial": "碳纖",
    "defaultSize": "M",
    "geometry": {
      "2XS": {
        "seatTube": 441,
        "topTube": 520,
        "headTube": 88,
        "headTubeAngle": 70,
        "seatTubeAngle": 73.5,
        "chainstay": 410,
        "wheelbase": 975,
        "stack": 498,
        "reach": 372,
        "standover": 720,
        "bbDrop": 70,
        "wheels": "28\""
      },
      "XS": {
        "seatTube": 471,
        "topTube": 532,
        "headTube": 107,
        "headTubeAngle": 71.2,
        "seatTubeAngle": 73.5,
        "chainstay": 410,
        "wheelbase": 979,
        "stack": 520,
        "reach": 378,
        "standover": 748,
        "bbDrop": 70,
        "wheels": "28\""
      },
      "S": {
        "seatTube": 501,
        "topTube": 549,
        "headTube": 121,
        "headTubeAngle": 72.8,
        "seatTubeAngle": 73.5,
        "chainstay": 410,
        "wheelbase": 982,
        "stack": 539,
        "reach": 390,
        "standover": 775,
        "bbDrop": 70,
        "wheels": "28\""
      },
      "M": {
        "seatTube": 531,
        "topTube": 559,
        "headTube": 142,
        "headTubeAngle": 73.25,
        "seatTubeAngle": 73.5,
        "chainstay": 410,
        "wheelbase": 988,
        "stack": 560,
        "reach": 393,
        "standover": 801,
        "bbDrop": 70,
        "wheels": "28\""
      },
      "L": {
        "seatTube": 561,
        "topTube": 572,
        "headTube": 162,
        "headTubeAngle": 73.3,
        "seatTubeAngle": 73.5,
        "chainstay": 413,
        "wheelbase": 1003,
        "stack": 580,
        "reach": 401,
        "standover": 828,
        "bbDrop": 70,
        "wheels": "28\""
      },
      "XL": {
        "seatTube": 591,
        "topTube": 598,
        "headTube": 188,
        "headTubeAngle": 73.5,
        "seatTubeAngle": 73.5,
        "chainstay": 415,
        "wheelbase": 1029,
        "stack": 606,
        "reach": 419,
        "standover": 851,
        "bbDrop": 70,
        "wheels": "28\""
      },
      "2XL": {
        "seatTube": 621,
        "topTube": 613,
        "headTube": 206,
        "headTubeAngle": 73.8,
        "seatTubeAngle": 73.5,
        "chainstay": 415,
        "wheelbase": 1042,
        "stack": 624,
        "reach": 429,
        "standover": 874,
        "bbDrop": 70,
        "wheels": "28\""
      }
    },
    "fitRangesCm": {
      "2XS": [
        null,
        166
      ],
      "XS": [
        166,
        172
      ],
      "S": [
        172,
        178
      ],
      "M": [
        178,
        184
      ],
      "L": [
        184,
        190
      ],
      "XL": [
        190,
        196
      ],
      "2XL": [
        196,
        null
      ]
    },
    "summarySpecs": {
      "frame": "Canyon Aeroad CF SLX",
      "fork": "Canyon FK0137 CF Disc",
      "brakes": "SRAM Rival AXS HRD",
      "wheelSize": "28\"",
      "wheels": "DT Swiss ARC 1600 / DT Swiss ARC 1600 Dicut",
      "drivetrain": "鏈條",
      "groupset": "SRAM Rival AXS 2×12"
    },
    "detailedSpecs": {
      "frame": "Canyon Aeroad CF SLX",
      "fork": "Canyon FK0137 CF Disc",
      "rearDerailleur": "SRAM Rival AXS Groupset",
      "cassette": "SRAM Rival XG-1250, 12-speed, 10-36",
      "crank": "SRAM Rival AXS Crankset with Powermeter，48/35T",
      "chain": "SRAM Rival E1",
      "brakes": "SRAM Rival AXS HRD",
      "rotors": "SRAM Paceline，2XS–XS 140/140、S–L 160/140、XL–2XL 160/160 mm",
      "frontWheel": "DT Swiss ARC 1600",
      "rearWheel": "DT Swiss ARC 1600 Dicut",
      "tires": "Continental Grand Prix 5000 S TR, 28mm / Continental Aero 111",
      "saddle": "Selle Italia SLR Advan Saddle",
      "seatpost": "Canyon SP0077",
      "bb": "SRAM DUB Pressfit",
      "frontDerailleur": "SRAM Rival AXS E1",
      "handlebar": "CP0048 PACE T-Bar"
    },
    "archiveStatus": "verified",
    "checkedAt": "2026-12-12",
    "analysis": "功率計曲柄 48/35T，飛輪 10–36T。碟盤依尺碼不同。",
    "geometryNotes": "依 Canyon 德國產品頁的各尺碼幾何表。"
  },
  {
    "id": "2027-canyon-grail-cf-slx-8-axs",
    "year": 2027,
    "yearKind": "model",
    "brand": "Canyon",
    "model": "Grail CF SLX 8 AXS",
    "sku": "4505",
    "category": "gravel",
    "subcategory": "Race Gravel",
    "specLevel": null,
    "market": "DE",
    "brandUrl": "https://www.canyon.com/en-de/gravel-bikes/race/grail/cf-slx/grail-cf-slx-8-axs/4505.html",
    "yearSourceUrl": "https://www.canyon.com/en-de/gravel-bikes/race/grail/cf-slx/grail-cf-slx-8-axs/4505.html",
    "sourceUrls": [
      "https://www.canyon.com/en-de/gravel-bikes/race/grail/cf-slx/grail-cf-slx-8-axs/4505.html",
      "https://dma.canyon.com/image/upload/v1788242445/2027_FULL_grail_cf-slx-8-axs_4505_R140_P01_pjth3m"
    ],
    "image": "assets/bikes/archive/canyon/2027-canyon-grail-cf-slx-8-axs.webp",
    "imageSourceUrl": "https://dma.canyon.com/image/upload/v1788242445/2027_FULL_grail_cf-slx-8-axs_4505_R140_P01_pjth3m",
    "electric": false,
    "weightKg": 8.92,
    "weightSize": "M",
    "priceUsd": null,
    "priceDisplay": "€4,999（德國）",
    "frameMaterial": "碳纖",
    "defaultSize": "M",
    "geometry": {
      "2XS": {
        "seatTube": 432,
        "topTube": 522,
        "headTube": 98,
        "headTubeAngle": 68.5,
        "seatTubeAngle": 74.1,
        "chainstay": 435,
        "wheelbase": 1034,
        "stack": 525,
        "reach": 372,
        "standover": 763,
        "bbDrop": 75,
        "wheels": "28\""
      },
      "XS": {
        "seatTube": 462,
        "topTube": 543,
        "headTube": 103,
        "headTubeAngle": 70,
        "seatTubeAngle": 73.6,
        "chainstay": 435,
        "wheelbase": 1037,
        "stack": 537,
        "reach": 385,
        "standover": 784,
        "bbDrop": 75,
        "wheels": "28\""
      },
      "S": {
        "seatTube": 492,
        "topTube": 556,
        "headTube": 120,
        "headTubeAngle": 71.5,
        "seatTubeAngle": 73.9,
        "chainstay": 435,
        "wheelbase": 1039,
        "stack": 558,
        "reach": 394,
        "standover": 809,
        "bbDrop": 75,
        "wheels": "28\""
      },
      "M": {
        "seatTube": 522,
        "topTube": 578,
        "headTube": 138,
        "headTubeAngle": 71.5,
        "seatTubeAngle": 73.8,
        "chainstay": 435,
        "wheelbase": 1062,
        "stack": 575,
        "reach": 411,
        "standover": 832,
        "bbDrop": 75,
        "wheels": "28\""
      },
      "L": {
        "seatTube": 552,
        "topTube": 600,
        "headTube": 162,
        "headTubeAngle": 71.5,
        "seatTubeAngle": 73.8,
        "chainstay": 435,
        "wheelbase": 1085,
        "stack": 598,
        "reach": 427,
        "standover": 858,
        "bbDrop": 75,
        "wheels": "28\""
      },
      "XL": {
        "seatTube": 582,
        "topTube": 614,
        "headTube": 182,
        "headTubeAngle": 71.8,
        "seatTubeAngle": 73.8,
        "chainstay": 435,
        "wheelbase": 1097,
        "stack": 618,
        "reach": 435,
        "standover": 882,
        "bbDrop": 75,
        "wheels": "28\""
      },
      "2XL": {
        "seatTube": 612,
        "topTube": 640,
        "headTube": 205,
        "headTubeAngle": 71.8,
        "seatTubeAngle": 73.8,
        "chainstay": 435,
        "wheelbase": 1123,
        "stack": 640,
        "reach": 454,
        "standover": 907,
        "bbDrop": 75,
        "wheels": "28\""
      }
    },
    "fitRangesCm": {
      "2XS": [
        null,
        166
      ],
      "XS": [
        166,
        172
      ],
      "S": [
        172,
        178
      ],
      "M": [
        178,
        184
      ],
      "L": [
        184,
        190
      ],
      "XL": [
        190,
        196
      ],
      "2XL": [
        196,
        null
      ]
    },
    "summarySpecs": {
      "frame": "Canyon Grail CF SLX",
      "fork": "Canyon FK0166",
      "brakes": "SRAM Force AXS HRD",
      "wheelSize": "28\"",
      "wheels": "DT Swiss GRC 1400 Spline / DT Swiss GRC 1400 50mm",
      "drivetrain": "鏈條",
      "groupset": "SRAM Force XPLR AXS 1×13"
    },
    "detailedSpecs": {
      "frame": "Canyon Grail CF SLX",
      "fork": "Canyon FK0166",
      "rearDerailleur": "SRAM Force XPLR Etap AXS E1 46t",
      "cassette": "SRAM Force XPLR XG-1371 E1 10-46t",
      "crank": "SRAM FORCE，40T",
      "chain": "SRAM Force E1",
      "brakes": "SRAM Force AXS HRD",
      "rotors": "SRAM Paceline，160 / 160 mm",
      "frontWheel": "DT Swiss GRC 1400 Spline",
      "rearWheel": "DT Swiss GRC 1400 50mm",
      "tires": "Schwalbe G-One R Performance TLE",
      "saddle": "Fizik Vento Argo X3",
      "seatpost": "SP0093 VCLS Aero",
      "bb": "SRAM Pressfit DUB Wide",
      "handlebar": "CP0048 80 mm"
    },
    "archiveStatus": "verified",
    "checkedAt": "2026-12-12",
    "analysis": "Force XPLR 40T，飛輪 10–46T。",
    "geometryNotes": "依 Canyon 德國產品頁的各尺碼幾何表。"
  },
  {
    "id": "2025-canyon-neuron-onfly-cf-9",
    "year": 2025,
    "yearKind": "model",
    "brand": "Canyon",
    "model": "Neuron:ONfly CF 9",
    "sku": "4062",
    "category": "emtb",
    "subcategory": "Trail E-MTB",
    "specLevel": null,
    "market": "DE",
    "brandUrl": "https://www.canyon.com/en-de/outlet-bikes/e-bikes/neuron-onfly-cf-9/4062.html",
    "yearSourceUrl": "https://www.canyon.com/en-de/outlet-bikes/e-bikes/neuron-onfly-cf-9/4062.html",
    "sourceUrls": [
      "https://www.canyon.com/en-de/outlet-bikes/e-bikes/neuron-onfly-cf-9/4062.html",
      "https://dma.canyon.com/image/upload/v1757493137/2025_FULL_neuron-on-fly_cf-9_4062_M166_P01_xp8fqe"
    ],
    "image": "assets/bikes/archive/canyon/2025-canyon-neuron-onfly-cf-9.webp",
    "imageSourceUrl": "https://dma.canyon.com/image/upload/v1757493137/2025_FULL_neuron-on-fly_cf-9_4062_M166_P01_xp8fqe",
    "electric": true,
    "weightKg": 20.1,
    "weightSize": "M",
    "priceUsd": null,
    "priceDisplay": "€6,499（德國 Outlet 所列原價，折後 €4,999）",
    "frameMaterial": "碳纖",
    "defaultSize": "M",
    "geometry": {
      "XS": {
        "seatTube": 392,
        "topTube": 556,
        "headTube": 110,
        "headTubeAngle": 64.5,
        "seatTubeAngle": 76.5,
        "chainstay": 450,
        "wheelbase": 1179,
        "stack": 608,
        "reach": 410,
        "standover": 757,
        "bbDrop": 36,
        "wheels": "29\""
      },
      "S": {
        "seatTube": 405,
        "topTube": 585,
        "headTube": 120,
        "headTubeAngle": 64.5,
        "seatTubeAngle": 76.5,
        "chainstay": 450,
        "wheelbase": 1213,
        "stack": 626,
        "reach": 435,
        "standover": 767,
        "bbDrop": 36,
        "wheels": "29\""
      },
      "M": {
        "seatTube": 415,
        "topTube": 612,
        "headTube": 130,
        "headTubeAngle": 64.5,
        "seatTubeAngle": 76.5,
        "chainstay": 450,
        "wheelbase": 1242,
        "stack": 635,
        "reach": 460,
        "standover": 770,
        "bbDrop": 36,
        "wheels": "29\""
      },
      "L": {
        "seatTube": 445,
        "topTube": 640,
        "headTube": 140,
        "headTubeAngle": 64.5,
        "seatTubeAngle": 76.5,
        "chainstay": 450,
        "wheelbase": 1271,
        "stack": 644,
        "reach": 485,
        "standover": 775,
        "bbDrop": 36,
        "wheels": "29\""
      },
      "XL": {
        "seatTube": 455,
        "topTube": 667,
        "headTube": 150,
        "headTubeAngle": 64.5,
        "seatTubeAngle": 76.5,
        "chainstay": 450,
        "wheelbase": 1301,
        "stack": 653,
        "reach": 510,
        "standover": 779,
        "bbDrop": 36,
        "wheels": "29\""
      }
    },
    "fitRangesCm": {
      "XS": [
        null,
        166
      ],
      "S": [
        166,
        175
      ],
      "M": [
        175,
        183
      ],
      "L": [
        183,
        192
      ],
      "XL": [
        192,
        null
      ]
    },
    "summarySpecs": {
      "frame": "Canyon Neuron:ONfly CF",
      "fork": "RockShox Pike",
      "brakes": "SRAM Code Bronze Stealth",
      "motor": "Bosch Performance Line SX",
      "battery": "Bosch CompactTube 400Wh",
      "shock": "RockShox Deluxe Select+",
      "wheelSize": "29\"",
      "wheels": "DT Swiss H1900 29 / DT Swiss H1900 LS29 12x148 CL XD",
      "drivetrain": "鏈條",
      "groupset": "SRAM S1000 Eagle AXS Transmission，12 速",
      "frontTravel": "140 mm",
      "rearTravel": "130 mm（XS）／140 mm（S–XL）"
    },
    "detailedSpecs": {
      "frame": "Canyon Neuron:ONfly CF",
      "fork": "RockShox Pike",
      "rearDerailleur": "SRAM S1000 Eagle AXS Transmission",
      "cassette": "SRAM XS-1275（10-52T）",
      "crank": "FSA CK-745 170mm，SRAM XX 34T",
      "chain": "SRAM GX Eagle Transmission",
      "brakes": "SRAM Code Bronze Stealth",
      "rotors": "SRAM HS2，200 / 200 mm",
      "frontWheel": "DT Swiss H1900 29",
      "rearWheel": "DT Swiss H1900 LS29 12x148 CL XD",
      "tires": "Schwalbe Hans Dampf / Schwalbe Nobby Nic",
      "saddle": "Fizik Terra Aidon X5",
      "seatpost": "Canyon SP0070-01",
      "motor": "Bosch Performance Line SX",
      "shock": "RockShox Deluxe Select+",
      "stem": "Canyon:ON ST0031",
      "grips": "Canyon Lock-On",
      "handlebar": "Canyon:ON HB0056",
      "shifters": "SRAM AXS Pod",
      "battery": "Bosch CompactTube 400Wh"
    },
    "archiveStatus": "verified",
    "checkedAt": "2026-12-12",
    "analysis": "SKU 4062 採 SRAM S1000 Eagle AXS Transmission。後輪行程依尺碼。此為德國 Outlet 配置。",
    "geometryNotes": "依 Canyon 德國產品頁的各尺碼幾何表。"
  }
];
  for (const bike of additions) {
    if (!bikes.some(b => b.id === bike.id)) bikes.push(bike);
  }
})();
