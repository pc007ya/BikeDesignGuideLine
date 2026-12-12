// Optional. Load after market-bikes-trek-2020-2021.js.
(() => {
  const bikes = window.BIKE_GUIDE_DATA.marketBikes;
  const patches = [
  {
    "id": "2020-trek-fuel-ex-5",
    "sku": "590340",
    "market": "US",
    "sourceUrl": "https://api.trekbikes.com/occ/v2/us/products/590340?fields=FULL",
    "official": {
      "currencyIso": "USD",
      "formattedValue": "$2,099.99",
      "priceType": "BUY",
      "value": 2099.99
    },
    "before": {
      "priceDisplay": "USD $2,099.99（上市價）",
      "priceUsd": 2099.99,
      "analysis": "原廠料號 590340，零件表對應 M 尺碼。價格與重量依次級資料，未核實者留空。原價依 Bicycle Blue Book 的新車 MSRP。"
    },
    "after": {
      "priceDisplay": "USD $2,099.99",
      "priceUsd": 2099.99,
      "analysis": "原廠料號 590340，零件表對應 M 尺碼。價格依 Trek 美國新車 SKU 目錄標價，未確認為上市日價格。"
    }
  },
  {
    "id": "2020-trek-checkpoint-alr-5-wsd",
    "sku": "571502",
    "market": "US",
    "sourceUrl": "https://api.trekbikes.com/occ/v2/us/products/571502?fields=FULL",
    "official": {
      "currencyIso": "USD",
      "formattedValue": "$2,099.99",
      "priceType": "BUY",
      "value": 2099.99
    },
    "before": {
      "priceDisplay": "USD $2,099（上市價）",
      "priceUsd": 2099,
      "analysis": "原廠料號 571502，零件表對應 52 尺碼。價格與重量依次級資料，未核實者留空。原廠認證車稱 WSD，料號頁稱 Women’s。原價依 Gravel Bike Database。"
    },
    "after": {
      "priceDisplay": "USD $2,099.99",
      "priceUsd": 2099.99,
      "analysis": "原廠料號 571502，零件表對應 52 尺碼。價格依 Trek 美國新車 SKU 目錄標價，未確認為上市日價格。原廠認證車稱 WSD，料號頁稱 Women’s。"
    }
  },
  {
    "id": "2020-trek-checkpoint-sl-5",
    "sku": "571508",
    "market": "US",
    "sourceUrl": "https://api.trekbikes.com/occ/v2/us/products/571508?fields=FULL",
    "official": {
      "currencyIso": "USD",
      "formattedValue": "$2,899.99",
      "priceType": "BUY",
      "value": 2899.99
    },
    "before": {
      "priceDisplay": null,
      "priceUsd": null,
      "analysis": "原廠料號 571508，零件表對應 56 尺碼。價格與重量依次級資料，未核實者留空。Bike Archive 提供 56 碼重量。兩份次級來源分列 USD 2,899 和 2,900，價格留空。"
    },
    "after": {
      "priceDisplay": "USD $2,899.99",
      "priceUsd": 2899.99,
      "analysis": "原廠料號 571508，零件表對應 56 尺碼。價格依 Trek 美國新車 SKU 目錄標價，未確認為上市日價格。重量依 Bike Archive。"
    }
  },
  {
    "id": "2020-trek-madone-sl-6",
    "sku": "587016",
    "market": "US",
    "sourceUrl": "https://api.trekbikes.com/occ/v2/us/products/587016?fields=FULL",
    "official": {
      "currencyIso": "USD",
      "formattedValue": "$4,699.99",
      "priceType": "BUY",
      "value": 4699.99
    },
    "before": {
      "priceDisplay": "USD $4,699.99（上市價）",
      "priceUsd": 4699.99,
      "analysis": "原廠料號 587016，零件表對應 54 尺碼。價格與重量依次級資料，未核實者留空。美國 MSRP 依 Bicycle Blue Book，飛輪為其與原年式零售資料共同列出的 11–28，重量依次級資料。"
    },
    "after": {
      "priceDisplay": "USD $4,699.99",
      "priceUsd": 4699.99,
      "analysis": "原廠料號 587016，零件表對應 54 尺碼。價格依 Trek 美國新車 SKU 目錄標價，未確認為上市日價格。飛輪 11–28 依 Bicycle Blue Book 及原年式零售資料，重量依次級資料。"
    }
  },
  {
    "id": "2021-trek-fuel-ex-8-gx",
    "sku": "1044469",
    "market": "US",
    "sourceUrl": "https://api.trekbikes.com/occ/v2/us/products/1044469?fields=FULL",
    "official": {
      "currencyIso": "USD",
      "formattedValue": "$3,899.99",
      "priceType": "BUY",
      "value": 3899.99
    },
    "before": {
      "priceDisplay": "USD $3,900（上市價）",
      "priceUsd": 3900,
      "analysis": "原廠料號 1044469，零件表對應 S 27.5\" 尺碼。價格與重量依次級資料，未核實者留空。價格依 Bicycle Blue Book，重量及前後胎序依 Bike Archive。原配零件對應 S 27.5″，重量為 M。"
    },
    "after": {
      "priceDisplay": "USD $3,899.99",
      "priceUsd": 3899.99,
      "analysis": "原廠料號 1044469，零件表對應 S 27.5\" 尺碼。價格依 Trek 美國新車 SKU 目錄標價，未確認為上市日價格。重量及前後胎序依 Bike Archive，重量為 M。"
    }
  }
];
  for(const p of patches){
    const b=bikes.find(x=>x.id===p.id);
    if(b?.brand!=="Trek" || b.sku!==p.sku || b.market!==p.market || !b.sourceUrls?.includes(p.sourceUrl)) continue;
    if(Object.entries(p.before).every(([k,v])=>b[k]===v)) Object.assign(b,p.after);
  }
})();
