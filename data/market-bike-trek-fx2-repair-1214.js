// Trek US MY2023 FX+ 2, SKU 5268348. Do not infer conflicting wheel size or MSRP.
(() => {
  const id = "2023-trek-fx-2";
  const row = window.BIKE_GUIDE_DATA.marketBikes.find(b => b.id === id);
  if (!row || row.year !== 2023 || row.brand !== 'Trek' || row.market !== 'US') return;
  const verified = {
  "year": 2023,
  "brand": "Trek",
  "model": "FX+ 2",
  "category": "urban-ebike",
  "subcategory": "Urban E-Bike",
  "priceUsd": null,
  "priceDisplay": null,
  "weightKg": null,
  "specLevel": null,
  "image": "assets/bikes/archive/trek/2023-trek-fx-2.webp",
  "imageSourceUrl": "https://res.cloudinary.com/trekbikes/image/upload/FXPlus2_23_35842_B_Primary",
  "brandUrl": "https://www.trekbikes.com/us/en_US/pre-owned-bikes/pre-owned-electric-bikes/fx-2--2023-large/a/46488/",
  "sourceUrls": [
    "https://www.trekbikes.com/us/en_US/pre-owned-bikes/pre-owned-electric-bikes/fx-2--2023-large/a/46488/",
    "https://api.trekbikes.com/occ/v2/us/products/5268348?fields=FULL",
    "https://api.trekbikes.com/occ/v2/us/products/5268348/specifications",
    "https://api.trekbikes.com/occ/v2/us/products/5268348/sizing",
    "https://res.cloudinary.com/trekbikes/image/upload/FXPlus2_23_35842_B_Primary"
  ],
  "summarySpecs": {
    "frame": "Alpha Gold Aluminum, internal cable routing, internal battery, rack & fender mounts, post mount disc, kickstand mount, 144.5mm OLD hub motor spacing",
    "fork": "FX+ alloy, internal brake routing, fender mounts, rack mounts, ThruSkew 5mm bolt-on skewer",
    "brakes": "Shimano hydraulic disc, MT200 lever, UR300 caliper",
    "motor": "Hyena hub drive motor, 40Nm, 250W",
    "battery": "250Wh, integrated in down tube",
    "groupset": "Shimano Altus",
    "drivetrain": "鏈條"
  },
  "detailedSpecs": {
    "chain": "KMC X9",
    "frame": "Alpha Gold Aluminum, internal cable routing, internal battery, rack & fender mounts, post mount disc, kickstand mount, 144.5mm OLD hub motor spacing",
    "fork": "FX+ alloy, internal brake routing, fender mounts, rack mounts, ThruSkew 5mm bolt-on skewer",
    "rearDerailleur": "Shimano Altus M2000, long cage",
    "cassette": "Shimano HG200, 11-36, 9 speed",
    "battery": "250Wh, integrated in down tube",
    "rotors": "Shimano RT26, 6-bolt, 160mm",
    "shifters": "Shimano Altus M2010, 9 speed",
    "brakes": "Shimano hydraulic disc, MT200 lever, UR300 caliper",
    "motor": "Hyena hub drive motor, 40Nm, 250W"
  },
  "defaultSize": "L",
  "geometry": {
    "S": {
      "stack": 604,
      "reach": 382,
      "headTubeAngle": 70,
      "seatTubeAngle": 73.5,
      "chainstay": 468,
      "wheelbase": 1092,
      "bbDrop": 70,
      "forkOffset": 50,
      "standover": 739
    },
    "M": {
      "stack": 620,
      "reach": 385,
      "headTubeAngle": 70.5,
      "seatTubeAngle": 73,
      "chainstay": 468,
      "wheelbase": 1095,
      "bbDrop": 70,
      "forkOffset": 50,
      "standover": 780
    },
    "L": {
      "stack": 650,
      "reach": 393,
      "headTubeAngle": 71,
      "seatTubeAngle": 73,
      "chainstay": 468,
      "wheelbase": 1109,
      "bbDrop": 70,
      "forkOffset": 50,
      "standover": 820
    },
    "XL": {
      "stack": 672,
      "reach": 407,
      "headTubeAngle": 71.5,
      "seatTubeAngle": 73,
      "chainstay": 468,
      "wheelbase": 1123,
      "bbDrop": 70,
      "forkOffset": 50,
      "standover": 857
    }
  },
  "analysis": "美國 2023 FX+ 2 原廠型錄料號 5268348。配備為紅色 L 樣本；二手檔案僅辨認年式，不採其價格。缺秤重及可驗上市 MSRP。",
  "archiveStatus": "verified",
  "yearKind": "model",
  "family": null,
  "market": "US",
  "weightSize": null,
  "yearSourceUrl": "https://www.trekbikes.com/us/en_US/pre-owned-bikes/pre-owned-electric-bikes/fx-2--2023-large/a/46488/",
  "geometryNotes": "依 Trek MY2023 幾何表。幾何表輪徑與實裝輪胎標示不一致，不採輪徑作比較。",
  "checkedAt": "2026-12-14",
  "id": "2023-trek-fx-2",
  "electric": true,
  "motorBrand": "Hyena",
  "driveType": "chain"
};
  for (const [key, value] of Object.entries(verified)) {
    if (value == null) continue;
    if (['sourceUrls', 'analysis', 'geometryNotes', 'checkedAt'].includes(key)) row[key] = value;
    else if (row[key] == null || (typeof row[key] === 'object' && Object.keys(row[key]).length === 0)) row[key] = value;
  }
})();
