(() => {
  const bikes = window.BIKE_GUIDE_DATA.marketBikes;
  const additions = [
  {
    "id": "2020-cube-stereo-120-youth",
    "year": 2020,
    "yearKind": "model",
    "brand": "Cube",
    "model": "Stereo 120 Youth",
    "family": "Stereo",
    "category": "mtb",
    "subcategory": "MTB",
    "audience": "青少年",
    "sku": "359100",
    "market": "UK",
    "priceUsd": null,
    "priceDisplay": "£1,699（英國 Cycle Sprog 年式報價）",
    "weightKg": 13.9,
    "weightSize": null,
    "specLevel": null,
    "electric": false,
    "geometry": {
      "13.5": {
        "wheels": "27.5\"",
        "seatTube": 350,
        "topTube": 547,
        "seatTubeAngle": 75.3,
        "headTubeAngle": 67.5,
        "chainstay": 417,
        "headTube": 100,
        "wheelbase": 1096,
        "bbDrop": 20,
        "standover": 699,
        "reach": 405,
        "stack": 567,
        "crank": 170,
        "handlebar": 720
      },
      "16": {
        "wheels": "27.5\"",
        "seatTube": 360,
        "topTube": 562,
        "seatTubeAngle": 75.3,
        "headTubeAngle": 67.5,
        "chainstay": 417,
        "headTube": 100,
        "wheelbase": 1111,
        "bbDrop": 20,
        "standover": 718,
        "reach": 420,
        "stack": 567,
        "crank": 170,
        "handlebar": 720
      }
    },
    "checkedAt": "2026-12-12",
    "archiveStatus": "verified",
    "brandUrl": "https://info.cube.eu/product?a=359100&h=en&pt=1",
    "yearSourceUrl": "https://file.cube.eu/azwesc1xfg346/media/a7/57/25/1657882349/Dropouts_Schaltaugen_2020.pdf?ts=1657882349#page=7",
    "frameMaterial": "鋁合金",
    "defaultSize": "16",
    "imageSourceUrl": "https://connect-api.cube.eu/resources/api/v2/GetFileCubeConnect/359100_00.png?containerName=product-images",
    "geometryNotes": "原廠標示尺碼以英吋為單位。",
    "analysis": "CUBE MY2020 料號 359100，actionteam。原廠未列秤重尺碼。Youth 青少年版。27.5 吋輪徑由同年次級來源核對。",
    "maxTireClearanceMm": 62,
    "sourceUrls": [
      "https://info.cube.eu/product?a=359100&h=en&pt=1",
      "https://file.cube.eu/azwesc1xfg346/media/a7/57/25/1657882349/Dropouts_Schaltaugen_2020.pdf?ts=1657882349#page=7",
      "https://www.cube.eu/support/help-faq",
      "https://www.sram.com/en/service/models/sl-sx-1-a1",
      "https://mtbdatabase.com/bikes/2020/cube/stereo-120/2020-cube-stereo-120-youth/",
      "https://www.cyclesprog.co.uk/bikes/cube-kids-bikes-2020/",
      "https://www.vitalmtb.com/product/guide/Bikes%2C3/Cube/Stereo-120-Youth%2C28437"
    ],
    "detailedSpecs": {
      "frame": "HPA Ultralight, Advanced Hydroform, Triple Butted, ETC 4-Link, ISCG Mount",
      "fork": "SR Suntour XCR34 Air, Tapered, 15x110mm, 120mm",
      "brakes": "Magura MT Thirty, Hydr. Disc Brake (180/180)",
      "rearDerailleur": "Sram NX Eagle™, 12-Speed",
      "crank": "Sram X1 1000 Eagle™ DUB 30T, Boost, 170mm",
      "cassette": "Sram PG-1210 Eagle™, 11-50T",
      "chain": "Sram SX Eagle™",
      "tires": "Schwalbe Hans Dampf, APerfL, 2.35\"",
      "handlebar": "CUBE Rise Trail Bar, 720mm",
      "saddle": "Natural Fit Venec Lite",
      "seatpost": "CUBE Performance Post, 31.6mm",
      "headset": "FSA Orbit 1.5B ZS-1, Semi-Integrated, Top 1 1/8\" Bottom 1 1/2\"",
      "shock": "SR Suntour Edge R 190x45mm",
      "shifters": "Sram SX Eagle™ Trigger, 機械變速",
      "rims": "CUBE MD23, 32H, Disc, Tubeless Ready",
      "grips": "CUBE Race SL Grip 29.5mm, 1-Clamp",
      "frontHub": "Shimano HB-MT400-B, 15mm, Boost, Centerlock",
      "rearHub": "Shimano FH-MT400-B, 12mm , Boost, Centerlock"
    },
    "summarySpecs": {
      "frame": "HPA Ultralight, Advanced Hydroform, Triple Butted, ETC 4-Link, ISCG Mount",
      "fork": "SR Suntour XCR34 Air, Tapered, 15x110mm, 120mm",
      "shock": "SR Suntour Edge R 190x45mm",
      "brakes": "Magura MT Thirty, Hydr. Disc Brake (180/180)",
      "drivetrain": "1×12 · Chain",
      "groupset": "Sram NX Eagle™, 12-Speed",
      "wheels": "CUBE MD23, 32H, Disc, Tubeless Ready",
      "wheelSize": "27.5\"",
      "frontTravel": "120 mm",
      "rearTravel": "120 mm"
    },
    "gearing": {
      "cassette": [
        11,
        50
      ],
      "chainrings": [
        30
      ]
    },
    "image": "assets/bikes/archive/cube/2020-cube-stereo-120-youth.webp"
  }
];
  const ids = new Set(bikes.map(bike => bike.id));
  for (const bike of additions) {
    if (!ids.has(bike.id)) bikes.push(bike);
  }
})();
