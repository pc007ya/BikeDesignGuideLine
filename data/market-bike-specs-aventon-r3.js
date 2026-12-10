// Same-ID enrichment; the original vehicle list stays intact.
(() => {
  const patch = {
  "2022-aventon-level-2": {
    "sourceUrls": [
      "https://www.aventon.com/blogs/aventon_bikes/meet-level-2-aventons-first-electric-bike-with-a-torque-sensor",
      "https://www.aventon.com/products/aventon-level-commuter-ebike"
    ],
    "summarySpecs": {
      "frame": "Step-over",
      "battery": "整合式可拆電池"
    },
    "detailedSpecs": {
      "display": "彩色 LCD"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2022-aventon-level-2.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/products/Level2-Traditional-Clay-01.jpg?v=1755057587"
  },
  "2022-aventon-pace-350-2": {
    "summarySpecs": {
      "battery": "下管內置可拆電池"
    },
    "detailedSpecs": {
      "display": "背光彩色 LCD"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。"
  },
  "2022-aventon-pace-500-2": {
    "summarySpecs": {
      "battery": "下管內置可拆電池"
    },
    "detailedSpecs": {
      "display": "背光彩色 LCD"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。"
  },
  "2022-aventon-soltera-7-speed": {
    "summarySpecs": {
      "drivetrain": "7 速外變速"
    },
    "detailedSpecs": {},
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。"
  },
  "2022-aventon-soltera-single-speed": {
    "summarySpecs": {
      "drivetrain": "單速，無後變速器"
    },
    "detailedSpecs": {},
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。"
  },
  "2023-aventon-aventure-2": {
    "summarySpecs": {
      "battery": "720 Wh 可拆式鋰電池"
    },
    "detailedSpecs": {
      "display": "彩色 LCD"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。"
  },
  "2023-aventon-pace-500-3": {
    "summarySpecs": {
      "battery": "614 Wh 可拆式鋰電池"
    },
    "detailedSpecs": {
      "display": "彩色 LCD"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。"
  },
  "2023-aventon-sinch-2": {
    "weightKg": 30.84,
    "weightSize": "原廠 68 lb；未列尺碼",
    "summarySpecs": {
      "frame": "折疊車架",
      "fork": "45 mm 避震",
      "frontTravel": "45 mm",
      "motor": "48 V / 500 W",
      "battery": "48 V / 14 Ah / 672 Wh",
      "brakes": "機械碟煞",
      "wheelSize": "20 吋"
    },
    "detailedSpecs": {
      "tires": "20 × 4 吋",
      "display": "彩色 LCD",
      "charger": "48 V / 3 A"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2023-aventon-sinch-2.webp",
    "imageSourceUrl": "https://www.aventon.com/cdn/shop/articles/unnamed_7ef3078f-55a8-4c97-8cdd-0aa7f68f3f8f_1024x1024.jpg?v=1722271913"
  },
  "2023-aventon-soltera-2": {
    "summarySpecs": {
      "battery": "345.6 Wh 可拆式鋰電池",
      "wheelSize": "700C"
    },
    "detailedSpecs": {
      "tires": "Kenda 700 × 38C",
      "rotors": "180 mm",
      "display": "彩色 LCD"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2023-aventon-soltera-2.webp",
    "imageSourceUrl": "https://www.aventon.com/cdn/shop/articles/unnamed_fc177b00-a59d-46bc-937a-9959b58ca460_1024x1024.jpg?v=1722272358"
  },
  "2025-aventon-aventure-3-step-through": {
    "weightKg": 34.93,
    "weightSize": "原廠 77 lbs",
    "summarySpecs": {
      "frame": "6061 Aluminum, Gravity Cast Front Triangle",
      "fork": "Aventon/Zoom Suspension Fork, 80mm travel, with lockout",
      "motor": "36V, 750W Hub Drive · 80Nm · 750W (1440W under Boost Mode)",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "brakes": "Tektro HD-E3520 hydraulic disc brakes w/ EJ1 quick disconnect wire",
      "groupset": "Shimano Altus 8-Speed",
      "wheels": "前：26\", 36 hole, 13g, Double Wall Aluminum Fat Tire Rim, Nutted Axle, Schrader Valve；後：26\", 36 hole, 12g, Double Wall Aluminum Fat Tire Rim, Nutted Hub Drive, Schrader Valve",
      "wheelSize": "26\"",
      "frontTravel": "80 mm"
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum, Gravity Cast Front Triangle",
      "fork": "Aventon/Zoom Suspension Fork, 80mm travel, with lockout",
      "saddle": "Aventon Saddle",
      "seatpost": "Aventon Suspension Seatpost, Ø 30.9mm, 350mm Length. 50mm travel",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "Shimano Altus 8-Speed",
      "crank": "3pc, 170mm crank arm · 48T",
      "shifters": "Shimano 8-Speed Trigger",
      "cassette": "12-32T / 8 Speed Shimano CS HG200-8",
      "chain": "7/8 Speed 118L",
      "brakes": "Tektro HD-E3520 hydraulic disc brakes w/ EJ1 quick disconnect wire",
      "rims": "前：26\", 36 hole, 13g, Double Wall Aluminum Fat Tire Rim, Nutted Axle, Schrader Valve；後：26\", 36 hole, 12g, Double Wall Aluminum Fat Tire Rim, Nutted Hub Drive, Schrader Valve",
      "tires": "Inova 26x4.0 puncture resistant",
      "rotors": "Tektro 180mm 6 bolt",
      "motor": "36V, 750W Hub Drive",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "display": "Aventon BC280",
      "charger": "36V Output: 42V/ 4A"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2025-aventon-aventure-3-step-through.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/01_Aventure-3_Java_Side_1.jpg?v=1746639685"
  },
  "2025-aventon-level-3-step-through": {
    "weightKg": 30.39,
    "weightSize": "原廠 67lbs",
    "summarySpecs": {
      "frame": "6061 Aluminum, Gravity Cast Front Triangle",
      "fork": "Aventon Suspension Fork, 80mm travel, w/ lockout,coil spring. 15x100mm thru-axle, 43mm offset",
      "motor": "36V, 500W (sustained), 864W (peak) · 60Nm",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "brakes": "Magura AT-2 Hydraulic disc brake / Tektro HD-E3520 hydraulic disc brakes w/ EJ1 quick disconnect wire",
      "groupset": "Shimano Altus RD-M310",
      "wheels": "前：27.5in, 13g, 36hole, double wall Aluminum, Thru axle, Schrader Valve, black；後：27.5in, 12g, 36hole, double wall Aluminum, Nutted Hub Drive Motor, Scharder Valve, black",
      "frontTravel": "80 mm"
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum, Gravity Cast Front Triangle",
      "fork": "Aventon Suspension Fork, 80mm travel, w/ lockout,coil spring. 15x100mm thru-axle, 43mm offset",
      "saddle": "Aventon Saddle",
      "seatpost": "30.9mm Aventon Suspension Seatpost with 50mm travel",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "Shimano Altus RD-M310",
      "crank": "3pc, 170mm crank arm · 48T",
      "shifters": "Shimano 8 Speed Trigger SL-M315-8R",
      "cassette": "12-32T / 8 Speed Shimano CS HG200-8",
      "chain": "7/8 speed 120L",
      "brakes": "Magura AT-2 Hydraulic disc brake / Tektro HD-E3520 hydraulic disc brakes w/ EJ1 quick disconnect wire",
      "rims": "前：27.5in, 13g, 36hole, double wall Aluminum, Thru axle, Schrader Valve, black；後：27.5in, 12g, 36hole, double wall Aluminum, Nutted Hub Drive Motor, Scharder Valve, black",
      "tires": "Kenda Kwick Seven-5 Sport K1052-006 27.5 x 2.20",
      "rotors": "Magura MDR-A 180mm 6 Bolt Rotor / Tektro 180mm 6 Bolt Rotor",
      "motor": "36V, 500W (sustained), 864W (peak)",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "display": "Aventon BC280",
      "charger": "36V Output: 42V/ 4A"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2025-aventon-level-3-step-through.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/01_Level.3_Sand-Stone_Side_1-bike-2.jpg?v=1739400504"
  },
  "2026-aventon-current-adv": {
    "weightKg": 25.4,
    "weightSize": "原廠 56lbs（M）w/o pedals. tubes installed",
    "geometry": {
      "S": {
        "seatTube": 381,
        "topTube": 571.3,
        "bbDrop": 26.6,
        "headTube": 105,
        "headTubeAngle": 64.3,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 750.8,
        "wheelbase": 1196.2,
        "reach": 425.5,
        "stack": 611,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "M": {
        "seatTube": 410,
        "topTube": 598.5,
        "bbDrop": 26.6,
        "headTube": 110,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 780,
        "wheelbase": 1225.4,
        "reach": 450.4,
        "stack": 620.3,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "L": {
        "seatTube": 442,
        "topTube": 626.6,
        "bbDrop": 26.6,
        "headTube": 125,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 811.4,
        "wheelbase": 1256.8,
        "reach": 475.3,
        "stack": 634,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "XL": {
        "seatTube": 472,
        "topTube": 654.9,
        "bbDrop": 26.6,
        "headTube": 140,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 842.7,
        "wheelbase": 1288.1,
        "reach": 500.2,
        "stack": 647.8,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      }
    },
    "defaultSize": "M",
    "summarySpecs": {
      "frame": "6061 Aluminum",
      "fork": "Rockshox Psylo Gold 150mm (44mm Offset)",
      "shock": "Rockshox Deluxe Select+ (210x55)",
      "motor": "Aventon Ultro X · 110Nm (120NM in BOOST Mode) · 750W Peak (850W Peak in BOOST Mode)",
      "battery": "800Wh Integrated Battery",
      "brakes": "SRAM DB8 Stealth",
      "groupset": "SRAM Eagle 70 Transmission (12-SPD)",
      "wheels": "29\", Double-Wall Aluminum, Tubeless Compatible, 32 Hole",
      "wheelSize": "29\""
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum",
      "fork": "Rockshox Psylo Gold 150mm (44mm Offset)",
      "shock": "Rockshox Deluxe Select+ (210x55)",
      "stem": "50mm Length, 35mm Clamp",
      "saddle": "Selle Royal SRX",
      "seatpost": "31.6mm XFusion Manic Dropper Seatpost. S/M: 150mm, L/XL: 170mm",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "SRAM Eagle 70 Transmission (12-SPD)",
      "crank": "6061 Aluminum, ISIS splined, 160mm · SRAM 34T",
      "shifters": "SRAM Eagle 70 Transmission",
      "cassette": "SRAM XS-1270 T-Type 10-52T",
      "chain": "SRAM Eagle 70 Transmission",
      "brakes": "SRAM DB8 Stealth",
      "rims": "29\", Double-Wall Aluminum, Tubeless Compatible, 32 Hole",
      "tires": "Front: Maxxis Minion DHF 29x2.5\" EXO (Tubeless Ready), Rear: Maxxis Minion DHR II, 29x2.4\" EXO (Tubeless Ready)；Maxxis Minion DHF 29x2.5\" EXO (Tubeless Ready)；Maxxis Minion DHR II, 29x2.4\" EXO (Tubeless Ready)",
      "rotors": "SRAM Centerline 200mm 6-Bolt",
      "motor": "Aventon Ultro X",
      "battery": "800Wh Integrated Battery",
      "display": "Integrated Top Tube Display with Touch Screen",
      "charger": "42V 4A charger"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-current-adv.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Current-ADV-Blue-Onyx-01.jpg?v=1772491012"
  },
  "2026-aventon-current-exp": {
    "weightKg": 23.9,
    "weightSize": "原廠 52.7lbs (M）w/o pedals. tubes installed",
    "geometry": {
      "S": {
        "seatTube": 380,
        "topTube": 571.3,
        "bbDrop": 26.6,
        "headTube": 100,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 750.8,
        "wheelbase": 1196.2,
        "reach": 425.5,
        "stack": 611,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "M": {
        "seatTube": 410,
        "topTube": 598.5,
        "bbDrop": 26.6,
        "headTube": 110,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 780,
        "wheelbase": 1225.4,
        "reach": 450.4,
        "stack": 620.3,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "L": {
        "seatTube": 440,
        "topTube": 626.6,
        "bbDrop": 26.6,
        "headTube": 125,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 811.4,
        "wheelbase": 1256.8,
        "reach": 475.3,
        "stack": 634,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "XL": {
        "seatTube": 470,
        "topTube": 654.9,
        "bbDrop": 26.6,
        "headTube": 140,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 842.7,
        "wheelbase": 1288.1,
        "reach": 500.2,
        "stack": 647.8,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      }
    },
    "defaultSize": "M",
    "summarySpecs": {
      "frame": "Carbon Front Triangle, 6061 Aluminum Rear Triangle",
      "fork": "Rockshox Lyrik Select 150mm (44mm Offsett)",
      "shock": "Rockshox Super Deluxe Select+ (210x55)",
      "motor": "Aventon Ultro X · 110Nm (120NM in BOOST Mode) · 750W Peak (850W Peak in BOOST Mode)",
      "battery": "800Wh Integrated Battery",
      "brakes": "SRAM Maven Base (Hydraulic, 4-Piston)",
      "groupset": "SRAM S1000 Transmission (12-SPD)",
      "wheels": "29\", Double-Wall Aluminum, Tubeless Compatible, 32 Hole",
      "wheelSize": "29\""
    },
    "detailedSpecs": {
      "frame": "Carbon Front Triangle, 6061 Aluminum Rear Triangle",
      "fork": "Rockshox Lyrik Select 150mm (44mm Offsett)",
      "shock": "Rockshox Super Deluxe Select+ (210x55)",
      "stem": "50mm Length, 35mm Clamp",
      "saddle": "Selle Royal SRX",
      "seatpost": "31.6mm XFusion Manic Dropper Seatpost. S/M: 150mm, L/XL: 170mm",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "SRAM S1000 Transmission (12-SPD)",
      "crank": "ISIS 160mm · SRAM T-Type 34T",
      "shifters": "SRAM AXS Transmission Shift Pod",
      "cassette": "SRAM XS-1270 T-Type 10-52T",
      "chain": "SRAM Eagle 70 Transmission",
      "brakes": "SRAM Maven Base (Hydraulic, 4-Piston)",
      "rims": "29\", Double-Wall Aluminum, Tubeless Compatible, 32 Hole",
      "tires": "Front: Maxxis Minion DHF 29x2.5\" EXO (Tubeless Ready), Rear: Maxxis Minion DHR II, 29x2.4\" EXO (Tubeless Ready)；Maxxis Minion DHF 29x2.5\" EXO (Tubeless Ready)；Maxxis Minion DHR II, 29x2.4\" EXO (Tubeless Ready)",
      "rotors": "SRAM Centerline 200mm 6-Bolt",
      "motor": "Aventon Ultro X",
      "battery": "800Wh Integrated Battery",
      "display": "Integrated Top Tube Display with Touch Screen",
      "charger": "42V 4A charger"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-current-exp.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Current-EXP-Midnight-Black-01.jpg?v=1773332668"
  },
  "2026-aventon-current-ltd": {
    "weightKg": 23.13,
    "weightSize": "原廠 51.0lbs (M) w/o pedals",
    "geometry": {
      "S": {
        "seatTube": 380,
        "topTube": 571.3,
        "bbDrop": 26.6,
        "headTube": 100,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 750.8,
        "wheelbase": 1196.2,
        "reach": 425.5,
        "stack": 611,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "M": {
        "seatTube": 410,
        "topTube": 598.5,
        "bbDrop": 26.6,
        "headTube": 110,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 780,
        "wheelbase": 1225.4,
        "reach": 450.4,
        "stack": 620.3,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "L": {
        "seatTube": 440,
        "topTube": 626.6,
        "bbDrop": 26.6,
        "headTube": 125,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 811.4,
        "wheelbase": 1256.8,
        "reach": 475.3,
        "stack": 634,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      },
      "XL": {
        "seatTube": 470,
        "topTube": 654.9,
        "bbDrop": 26.6,
        "headTube": 140,
        "headTubeAngle": 64.6,
        "seatTubeAngle": 76.6,
        "chainstay": 445,
        "frontCenter": 842.7,
        "wheelbase": 1288.1,
        "reach": 500.2,
        "stack": 647.8,
        "rake": 44,
        "trail": 127,
        "wheels": "29\"",
        "standover": 829.2
      }
    },
    "defaultSize": "M",
    "summarySpecs": {
      "frame": "Carbon Front Triangle, 6061 Aluminum Rear Triangle",
      "fork": "Rockshox Lyrik Ultimate 150mm (44mm Offset)",
      "shock": "RockShox Super Deluxe Ultimate (210 × 55 mm)",
      "motor": "Aventon Ultro X · 110Nm (120NM in BOOST Mode) · 750W Peak (850W Peak in BOOST Mode)",
      "battery": "800Wh Integrated Battery",
      "brakes": "SRAM Maven Ultimate Hydraulic 4-Piston Disc Brakes with Carbon Brake Levers",
      "groupset": "SRAM X0 Eagle AXS T-Type (12-SPD)",
      "wheels": "Crankbrothers Enduro Synthesis Alloy 2.0, Industry 9 1/1 hubs"
    },
    "detailedSpecs": {
      "frame": "Carbon Front Triangle, 6061 Aluminum Rear Triangle",
      "fork": "Rockshox Lyrik Ultimate 150mm (44mm Offset)",
      "shock": "RockShox Super Deluxe Ultimate (210 × 55 mm)",
      "stem": "SRAM Decendant 35mm clamp, 0mm rise, 50mm length",
      "saddle": "fizik Terra Aidon X3-145mm",
      "seatpost": "31.6mm SRAM Reverb AXS Dropper Seatpost. S/M: 150mm, L/XL: 175mm",
      "grips": "HL-G253A Lock-on Grips",
      "rearDerailleur": "SRAM X0 Eagle AXS T-Type (12-SPD)",
      "crank": "6061 Aluminum, ISIS splined, 160mm · SRAM T-Type 34T",
      "shifters": "SRAM AXS Pod (Eagle Transmission)",
      "cassette": "SRAM XS-1295 T-Type 10-52T",
      "chain": "SRAM X0 T-Type",
      "brakes": "SRAM Maven Ultimate Hydraulic 4-Piston Disc Brakes with Carbon Brake Levers",
      "rims": "Crankbrothers Enduro Synthesis Alloy 2.0, Industry 9 1/1 hubs",
      "tires": "Maxxis Assegai 29x2.5\" EXO+ (Tubeless Ready)；Maxxis Minion DHR II, 29x2.4\" EXO+ (Tubeless Ready)",
      "rotors": "SRAM Centerline 200mm 6-Bolt",
      "motor": "Aventon Ultro X",
      "battery": "800Wh Integrated Battery",
      "display": "Integrated Top Tube Display with Touch Screen",
      "charger": "Aventon Fast Charger 42.0V / 12.15A max(Included)"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-current-ltd.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Current-LTD-Magma-01-Studio.jpg?v=1790980449"
  },
  "2026-aventon-level-4-adv-step-over": {
    "weightKg": 27.67,
    "weightSize": "原廠 61lbs",
    "geometry": {
      "M": {
        "seatTube": 425,
        "topTube": 614,
        "bbDrop": 65,
        "headTube": 120,
        "headTubeAngle": 69,
        "seatTubeAngle": 74,
        "chainstay": 480,
        "frontCenter": 704,
        "wheelbase": 1176,
        "reach": 430,
        "stack": 642,
        "rake": 46,
        "trail": 84.3
      },
      "L": {
        "seatTube": 450,
        "topTube": 632,
        "bbDrop": 65,
        "headTube": 130,
        "headTubeAngle": 69,
        "seatTubeAngle": 74,
        "chainstay": 480,
        "frontCenter": 722,
        "wheelbase": 1195,
        "reach": 445,
        "stack": 652,
        "rake": 46,
        "trail": 84.3
      },
      "XL": {
        "seatTube": 520,
        "topTube": 649,
        "bbDrop": 65,
        "headTube": 140,
        "headTubeAngle": 69,
        "seatTubeAngle": 74,
        "chainstay": 480,
        "frontCenter": 741,
        "wheelbase": 1214,
        "reach": 460,
        "stack": 661,
        "rake": 46,
        "trail": 84.3
      }
    },
    "defaultSize": "M",
    "summarySpecs": {
      "frame": "6061 Aluminum",
      "fork": "100 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, 15x100 mm Thru Axle, 43 mm Offset, Tapered Steerer Tube",
      "motor": "Aventon Ultro S Mid-drive Motor, 100Nm Motor Torque, 750W Peak Power · 100Nm · 750W Peak",
      "battery": "Removable Lithium-Ion. 36V, 20Ah, 800Wh, Samsung 21700 58E cells",
      "brakes": "Tektro HD-M3120 2-Piston Hydraulic Disc Brakes",
      "groupset": "Shimano Cues 10-Speed",
      "wheels": "27.5\" Double Wall Aluminum, 36H",
      "wheelSize": "27.5\""
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum",
      "fork": "100 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, 15x100 mm Thru Axle, 43 mm Offset, Tapered Steerer Tube",
      "saddle": "Aventon Saddle",
      "seatpost": "Aventon Suspension Post, 30.9mm, 50mm Travel, 400mm Length",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "Shimano Cues 10-Speed",
      "crank": "165mm ISIS Splined · 48T",
      "shifters": "E-Shifter",
      "cassette": "Shimano Cues 10-Speed 11-39T",
      "chain": "9/10/11 speed 126L",
      "brakes": "Tektro HD-M3120 2-Piston Hydraulic Disc Brakes",
      "rims": "27.5\" Double Wall Aluminum, 36H",
      "tires": "Kenda K1052, 27.5x2.2\"",
      "rotors": "180mm 6 bolt",
      "motor": "Aventon Ultro S Mid-drive Motor, 100Nm Motor Torque, 750W Peak Power",
      "battery": "Removable Lithium-Ion. 36V, 20Ah, 800Wh, Samsung 21700 58E cells",
      "display": "A280 Center Display",
      "charger": "42V 4A charger"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-level-4-adv-step-over.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Level-4-ADV-Matte-Black-01.jpg?v=1773859153"
  },
  "2026-aventon-level-4-adv-step-through": {
    "weightKg": 27.67,
    "weightSize": "原廠 61lbs",
    "geometry": {
      "S/M": {
        "seatTube": 420,
        "topTube": 609,
        "bbDrop": 65,
        "headTube": 120,
        "headTubeAngle": 69,
        "seatTubeAngle": 74,
        "chainstay": 480,
        "frontCenter": 699,
        "wheelbase": 1171,
        "reach": 425,
        "stack": 642,
        "rake": 46,
        "trail": 84.3
      },
      "L": {
        "seatTube": 480,
        "topTube": 637,
        "bbDrop": 65,
        "headTube": 130,
        "headTubeAngle": 69,
        "seatTubeAngle": 74,
        "chainstay": 480,
        "frontCenter": 727,
        "wheelbase": 1200,
        "reach": 450,
        "stack": 652,
        "rake": 46,
        "trail": 84.3
      }
    },
    "defaultSize": "S/M",
    "summarySpecs": {
      "frame": "6061 Aluminum",
      "fork": "100 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, 15x100 mm Thru Axle, 43 mm Offset, Tapered Steerer Tube",
      "motor": "Aventon Ultro S Mid-drive Motor, 100Nm Motor Torque, 750W Peak Power · 100Nm · 750W Peak",
      "battery": "Removable Lithium-Ion. 36V, 20Ah, 800Wh, Samsung 21700 58E cells",
      "brakes": "Tektro HD-M3120 2-Piston Hydraulic Disc Brakes",
      "groupset": "Shimano Cues 10-Speed",
      "wheels": "27.5\" Double Wall Aluminum, 36H",
      "wheelSize": "27.5\""
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum",
      "fork": "100 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, 15x100 mm Thru Axle, 43 mm Offset, Tapered Steerer Tube",
      "saddle": "Aventon Saddle",
      "seatpost": "Aventon Suspension Post, 30.9mm, 50mm Travel, 400mm Length",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "Shimano Cues 10-Speed",
      "crank": "165mm ISIS Splined · 48T",
      "shifters": "E-Shifter",
      "cassette": "Shimano Cues 10-Speed 11-39T",
      "chain": "9/10/11 speed 126L",
      "brakes": "Tektro HD-M3120 2-Piston Hydraulic Disc Brakes",
      "rims": "27.5\" Double Wall Aluminum, 36H",
      "tires": "Kenda K1052, 27.5x2.2\"",
      "rotors": "180mm 6 bolt",
      "motor": "Aventon Ultro S Mid-drive Motor, 100Nm Motor Torque, 750W Peak Power",
      "battery": "Removable Lithium-Ion. 36V, 20Ah, 800Wh, Samsung 21700 58E cells",
      "display": "A280 Center Display",
      "charger": "42V 4A charger"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-level-4-adv-step-through.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Level-4-ADV-Purple-Haze-01_1.jpg?v=1774559990"
  },
  "2026-aventon-level-4-rec-step-over": {
    "weightKg": 31.07,
    "weightSize": "原廠 68.5lbs",
    "geometry": {
      "S/M": {
        "seatTube": 440,
        "topTube": 605,
        "bbDrop": 50,
        "headTube": 140,
        "headTubeAngle": 70,
        "seatTubeAngle": 74,
        "chainstay": 480,
        "frontCenter": 675,
        "wheelbase": 1150,
        "reach": 420,
        "stack": 620,
        "rake": 43,
        "trail": 81
      },
      "L": {
        "seatTube": 500,
        "topTube": 635,
        "bbDrop": 50,
        "headTube": 140,
        "headTubeAngle": 70,
        "seatTubeAngle": 74,
        "chainstay": 480,
        "frontCenter": 705,
        "wheelbase": 1180.7,
        "reach": 450,
        "stack": 618,
        "rake": 43,
        "trail": 81
      }
    },
    "defaultSize": "S/M",
    "summarySpecs": {
      "frame": "6061 Aluminum",
      "fork": "80 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, Nutted Axle",
      "motor": "Hub Motor, 80Nm (96Nm in Boost Mode), 1188W Peak (1440W in Boost Mode) · 80Nm · 750W (1188W Peak)",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "brakes": "Tektro HD-E3520 2-Piston Hydraulic Disc w/ E-Cutoff",
      "groupset": "Shimano Altus RD-M310",
      "wheels": "前：27.5\" Double Wall Aluminum, 36 Hole, 15x100mm Thru Axle；後：27.5\" Double Wall Aluminum, 750W Nutted Axle Hub Motor",
      "wheelSize": "27.5\""
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum",
      "fork": "80 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, Nutted Axle",
      "stem": "Aluminum, 31.8mm Clamp, 60mm Length, 90 Degree Adjustable w/ Internal Routing",
      "saddle": "Aventon Saddle",
      "seatpost": "30.9mm Aventon Suspension Seatpost with 50mm travel",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "Shimano Altus RD-M310",
      "crank": "165mm · 48T",
      "shifters": "Shimano 8-Speed Trigger",
      "cassette": "Shimano CS-HG200-8 8 speed Cassette, 12-32T",
      "chain": "7/8 speed 120L",
      "brakes": "Tektro HD-E3520 2-Piston Hydraulic Disc w/ E-Cutoff",
      "rims": "前：27.5\" Double Wall Aluminum, 36 Hole, 15x100mm Thru Axle；後：27.5\" Double Wall Aluminum, 750W Nutted Axle Hub Motor",
      "tires": "Kenda Kwick Seven-5 Sport 27.5\"x2.2\"",
      "rotors": "180mm 6 bolt",
      "motor": "Hub Motor, 80Nm (96Nm in Boost Mode), 1188W Peak (1440W in Boost Mode)",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "display": "Aventon A280",
      "charger": "42V 4A charger"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-level-4-rec-step-over.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Level-4-SO-REC-Mate-Black-01.jpg?v=1774046241"
  },
  "2026-aventon-level-4-rec-step-through": {
    "weightKg": 31.07,
    "weightSize": "原廠 68.5lbs",
    "geometry": {
      "S/M": {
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
        "trail": 81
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
        "trail": 81
      }
    },
    "defaultSize": "S/M",
    "summarySpecs": {
      "frame": "6061 Aluminum",
      "fork": "80 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, Nutted Axle",
      "motor": "Hub Motor, 80Nm (96Nm in Boost Mode), 1188W Peak (1440W in Boost Mode) · 80Nm · 750W (1188W Peak)",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "brakes": "前：Tektro HD-E3120 hydraulic disc brakes w/ EJ1 quick disconnect wire (850mm)；後：Tektro HD-E3520 2-Piston Hydraulic Disc w/ E-Cutoff",
      "groupset": "Shimano Altus RD-M310",
      "wheels": "前：27.5\" Double Wall Aluminum, 36 Hole, 15x100mm Thru Axle；後：27.5\" Double Wall Aluminum, 750W Nutted Axle Hub Motor",
      "wheelSize": "27.5\""
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum",
      "fork": "80 mm Travel, Adjustable Coil Spring with Preload Adjustment and Lockout, Nutted Axle",
      "stem": "Aluminum, 31.8mm Clamp, 60mm Length, 90 Degree Adjustable w/ Internal Routing",
      "saddle": "Aventon Saddle",
      "seatpost": "30.9mm Aventon Suspension Seatpost with 50mm travel",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "Shimano Altus RD-M310",
      "crank": "165mm · 48T",
      "shifters": "Shimano 8-Speed Trigger",
      "cassette": "Shimano CS-HG200-8 8 speed Cassette, 12-32T",
      "chain": "7/8 speed 120L",
      "brakes": "前：Tektro HD-E3120 hydraulic disc brakes w/ EJ1 quick disconnect wire (850mm)；後：Tektro HD-E3520 2-Piston Hydraulic Disc w/ E-Cutoff",
      "rims": "前：27.5\" Double Wall Aluminum, 36 Hole, 15x100mm Thru Axle；後：27.5\" Double Wall Aluminum, 750W Nutted Axle Hub Motor",
      "tires": "Kenda Kwick Seven-5 Sport 27.5\"x2.2\"",
      "rotors": "180mm 6 bolt",
      "motor": "Hub Motor, 80Nm (96Nm in Boost Mode), 1188W Peak (1440W in Boost Mode)",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "display": "Aventon A280",
      "charger": "42V 4A charger"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-level-4-rec-step-through.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Level-4-REC-Glacier-Mint-01.jpg?v=1773937137"
  },
  "2026-aventon-pace-5-rec-step-through": {
    "weightKg": 27.43,
    "weightSize": "原廠 60.48lbs",
    "geometry": {
      "S/M": {
        "seatTube": 420,
        "topTube": 645,
        "bbDrop": 70,
        "headTube": 220,
        "headTubeAngle": 67,
        "seatTubeAngle": 69.5,
        "chainstay": 480,
        "frontCenter": 700,
        "wheelbase": 1171.3,
        "reach": 402.2,
        "stack": 649.3,
        "rake": 44,
        "trail": 100.2
      },
      "L": {
        "seatTube": 470,
        "topTube": 695,
        "bbDrop": 70,
        "headTube": 240,
        "headTubeAngle": 68,
        "seatTubeAngle": 69.5,
        "chainstay": 480,
        "frontCenter": 738.3,
        "wheelbase": 1209.9,
        "reach": 434.4,
        "stack": 672.9,
        "rake": 44,
        "trail": 93.4
      }
    },
    "defaultSize": "S/M",
    "summarySpecs": {
      "frame": "6061 Aluminum, Gravity Cast Front Triangle",
      "fork": "Aventon Rigid Alloy",
      "motor": "36V, 750W Hub Drive · 80Nm (96Nm in Boost Mode) · 750W, 1188 Watt Peak (1440 watt peak in boost mode)",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "brakes": "Tektro HD-E3120 hydraulic disc",
      "groupset": "Shimano Altus RD-M310 8 Speed",
      "wheels": "前：27.5\" Double Wall Aluminum rim, 36 13g spokes, 15x100mm Thru Axle, Schrader Valve；後：27.5\" Double Wall Aluminum rim, 36 12g spokes, 750W Nutted Axle Hub Motor, Schrader Valve",
      "wheelSize": "27.5\""
    },
    "detailedSpecs": {
      "frame": "6061 Aluminum, Gravity Cast Front Triangle",
      "fork": "Aventon Rigid Alloy",
      "stem": "60mm length, Adjustable rise, 31.8 handlebar clamp",
      "saddle": "Aventon 250mm wide Saddle",
      "seatpost": "Aventon Seatpost, 30.9Ø, Length: 300 mm (Size R) / 350 mm (Size L)",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "Shimano Altus RD-M310 8 Speed",
      "crank": "3pc, 165mm crank arm · 48T",
      "shifters": "Shimano 8 Speed Trigger SL-M315-8R",
      "cassette": "Shimano CS-HG200-8 8 speed Cassette, 12-32T",
      "chain": "7/8 speed 122L",
      "brakes": "Tektro HD-E3120 hydraulic disc",
      "rims": "前：27.5\" Double Wall Aluminum rim, 36 13g spokes, 15x100mm Thru Axle, Schrader Valve；後：27.5\" Double Wall Aluminum rim, 36 12g spokes, 750W Nutted Axle Hub Motor, Schrader Valve",
      "tires": "27.5x2.1 33TPI",
      "rotors": "180mm 6 bolt",
      "motor": "36V, 750W Hub Drive",
      "battery": "Removable Internal Lithium-ion. 36V, 20Ah, 733Wh, LG 21700 cells",
      "display": "Aventon A280",
      "charger": "36V Output: 42V/ 4A"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-pace-5-rec-step-through.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Pace-5-REC-Anvil-01_e42b56cd-32b9-4bdc-bc52-c7a16b132112_jpg.png?v=1779776538"
  },
  "2026-aventon-ramblas-adv": {
    "weightKg": 24.49,
    "weightSize": "原廠 54 lbs",
    "geometry": {
      "M": {
        "wheels": "29\"",
        "seatTube": 410,
        "topTube": 616.5,
        "bbDrop": 55,
        "headTube": 125,
        "headTubeAngle": 66.5,
        "seatTubeAngle": 74.5,
        "chainstay": 465,
        "frontCenter": 744,
        "wheelbase": 1203,
        "reach": 432.5,
        "stack": 656.5,
        "rake": 44,
        "trail": 117
      },
      "L": {
        "wheels": "29\"",
        "seatTube": 450,
        "topTube": 642,
        "bbDrop": 55,
        "headTube": 135,
        "headTubeAngle": 66.5,
        "seatTubeAngle": 74.5,
        "chainstay": 465,
        "frontCenter": 770.5,
        "wheelbase": 1230,
        "reach": 455,
        "stack": 665,
        "rake": 44,
        "trail": 117
      },
      "XL": {
        "wheels": "29\"",
        "seatTube": 490,
        "topTube": 668,
        "bbDrop": 55,
        "headTube": 135,
        "headTubeAngle": 66.5,
        "seatTubeAngle": 74.5,
        "chainstay": 465,
        "frontCenter": 796,
        "wheelbase": 1256,
        "reach": 481,
        "stack": 665,
        "rake": 44,
        "trail": 117
      }
    },
    "defaultSize": "M",
    "summarySpecs": {
      "frame": "6061 Single-Butted Aluminum Alloy",
      "fork": "Rockshox Psylo Silver R, 35mm Stanchions, coil, 44mm offset, 15x110mm BOOST, 1.5\"tapered steerer tube, Rebound adjust",
      "motor": "Aventon a100 mid-drive. 36v, 250W (sustained), 750W (peak), 100NM torque. IP67 rating · 100Nm · 250W (750W Peak)",
      "battery": "Aventon 708 WH. 36V LG 21700 cells",
      "brakes": "SRAM DB6 4-Piston Hydraulic Disc Brakes",
      "groupset": "SRAM NX 12-Speed",
      "wheels": "29in, 32hole, BOOST Thru Axle, Presta Valve, Tubeless Ready"
    },
    "detailedSpecs": {
      "frame": "6061 Single-Butted Aluminum Alloy",
      "fork": "Rockshox Psylo Silver R, 35mm Stanchions, coil, 44mm offset, 15x110mm BOOST, 1.5\"tapered steerer tube, Rebound adjust",
      "saddle": "Aventon Saddle",
      "seatpost": "Manic LC 150mm travel for size M-XL. 31.6mm ø. 395mm length",
      "grips": "Aventon Lock on grips",
      "rearDerailleur": "SRAM NX 12-Speed",
      "crank": "165mm ISIS Splined · SRAM 34T",
      "shifters": "SRAM NX",
      "cassette": "SRAM SX 12-Speed 10-50T",
      "chain": "SRAM 12-Speed",
      "brakes": "SRAM DB6 4-Piston Hydraulic Disc Brakes",
      "rims": "29in, 32hole, BOOST Thru Axle, Presta Valve, Tubeless Ready",
      "tires": "Maxxis Rekon 29\"x2.4\" Tubeless Ready",
      "rotors": "前：SRAM G2 200mm；後：SRAM G2 180mm",
      "motor": "Aventon a100 mid-drive. 36v, 250W (sustained), 750W (peak), 100NM torque. IP67 rating",
      "battery": "Aventon 708 WH. 36V LG 21700 cells",
      "display": "Aventon BC201",
      "charger": "42V 4A charger"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-ramblas-adv.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/Ramblas-ADV-Cerulean-01_a38db7db-92f3-4d40-929e-2edca64f8b2a.jpg?v=1773177217"
  },
  "2026-aventon-soltera-3-adv": {
    "weightKg": 16.78,
    "weightSize": "原廠 37lbs",
    "geometry": {
      "S": {
        "headTubeAngle": 71,
        "seatTubeAngle": 74,
        "wheels": "700x38c"
      },
      "M": {
        "headTubeAngle": 71,
        "seatTubeAngle": 74,
        "wheels": "700x38c"
      },
      "L": {
        "headTubeAngle": 71,
        "seatTubeAngle": 74,
        "wheels": "700x38c"
      },
      "XL": {
        "headTubeAngle": 71,
        "seatTubeAngle": 74,
        "wheels": "700x38c"
      }
    },
    "defaultSize": "M",
    "summarySpecs": {
      "frame": "6061 Double-Butted Aluminum Alloy with Internal Battery",
      "fork": "Rigid Aluminum Fork",
      "motor": "36v, 250W · 40Nm",
      "battery": "Integrated Lithium-ion 36.9V, 9.94Ah, 366.8Wh",
      "brakes": "Tektro HD-T3020 Hydraulic Disc Brake (w/o e-cutoff)",
      "drivetrain": "Gates Carbon Belt Drive 122T CDN",
      "wheels": "前：700c, 32-spoke, Double Wall Aluminum Rim, Thru Axle；後：700c, 36-spoke, Double Wall Aluminum Rim, Nutted Hub Drive Motor",
      "wheelSize": "700c"
    },
    "detailedSpecs": {
      "frame": "6061 Double-Butted Aluminum Alloy with Internal Battery",
      "fork": "Rigid Aluminum Fork",
      "stem": "31.8mm, 70mm Length, 15°",
      "saddle": "Aventon Saddle",
      "seatpost": "Aventon 27.2",
      "grips": "Aventon Lock on grips",
      "crank": "3pc, 165mm crank arm · 60T",
      "chain": "Gates Carbon Belt Drive 122T CDN",
      "brakes": "Tektro HD-T3020 Hydraulic Disc Brake (w/o e-cutoff)",
      "rims": "前：700c, 32-spoke, Double Wall Aluminum Rim, Thru Axle；後：700c, 36-spoke, Double Wall Aluminum Rim, Nutted Hub Drive Motor",
      "tires": "Kenda K1085 700x38C",
      "rotors": "Tektro 180mm 6 bolt",
      "motor": "36v, 250W",
      "battery": "Integrated Lithium-ion 36.9V, 9.94Ah, 366.8Wh",
      "display": "Aventon BC147",
      "charger": "36V Output: 42V/ 4A"
    },
    "analysis": "資料依此上市配置的原廠規格核對；未公布欄位不以其他世代代填。",
    "image": "assets/bikes/archive/aventon/2026-aventon-soltera-3-adv.webp",
    "imageSourceUrl": "https://cdn.shopify.com/s/files/1/1520/2468/files/01_Soltera_3_Matte_Midnight_Black_Side_1.png?v=1772703749"
  }
};
  for (const row of window.BIKE_GUIDE_DATA.marketBikes) {
    if (Object.hasOwn(patch, row.id)) Object.assign(row, patch[row.id]);
  }
})();
