"""Merge verified historical models without editing or duplicating the original catalog."""
from __future__ import annotations
import argparse, collections, json, re, unicodedata
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
CAT = {"emtb":"E-MTB","mtb":"MTB","urban-ebike":"Urban E-Bike","road":"Road"}
BRANDS = ("Amflow","Aventon","BH","Canyon","Cannondale","Cube","Norco","Orbea","Santa Cruz","Scott","Specialized","Unno","Trek","Yeti")
GEO = {"wheels":"輪徑","stack":"堆高","reach":"前伸量","topTube":"上管水平長","seatTube":"立管長","seatTubeAngle":"座管角","headTube":"頭管長","headTubeAngle":"頭管角","bbDrop":"五通下沉","bbHeight":"五通離地高","frontCenter":"前中心距","chainstay":"後下叉長","wheelbase":"軸距","rake":"前叉偏移","trail":"拖曳距","standover":"跨高","stem":"龍頭長","crank":"曲柄長","handlebar":"車把寬"}
SUMMARY = {"frame":"車架","fork":"前叉","shock":"後避震","wheels":"輪組","wheelSize":"輪徑","brakes":"煞車","motor":"電機","battery":"電池","groupset":"變速套件","drivetrain":"傳動","suspension":"避震結構","frontTravel":"前行程","rearTravel":"後行程"}
DETAIL = {"frame":"車架","fork":"前叉","shock":"後避震","stem":"龍頭","handlebar":"車把","saddle":"座墊","seatpost":"座管","grips":"把套／把帶","rearDerailleur":"後變","crank":"曲柄大盤","shifters":"變把","cassette":"飛輪","chain":"鏈條／皮帶","brakes":"煞車卡鉗","rims":"輪組","tires":"外胎","rotors":"碟盤","motor":"電機","battery":"電池","display":"顯示器","charger":"充電器"}
MISSING = (None, "", "—", "-")

def read_js(path: Path):
    s=path.read_text()
    return json.JSONDecoder().raw_decode(s.split('marketBikes',1)[1].split('=',1)[1].lstrip())[0]

def slug(s):
    s=re.sub('[^a-z0-9]+','-',unicodedata.normalize('NFKD',s).encode('ascii','ignore').decode().lower()).strip('-')
    return s

def make_id(row):return f"{row['year']}-{slug(row['brand'])}-{slug(row['model'])}"
def key(row):return (row['year'],slug(row['brand']),re.sub('[^a-z0-9]','',unicodedata.normalize('NFKD',row['model']).lower()))
def txt(v):
    if v in MISSING:return None
    if not isinstance(v,str):return str(v) if isinstance(v,(int,float)) and not isinstance(v,bool) else None
    v=' '.join(v.split())
    return None if not v or re.fullmatch(r'(?:未知|未公布|未查得|not available|n/?a|none|unknown)',v,re.I) else v
def num(v):
    return v if isinstance(v,(int,float)) and not isinstance(v,bool) and abs(v)<10**9 else None
def safe_url(s):
    if not isinstance(s,str) or re.search(r'[\s<>"\x00-\x1f]',s):return None
    x=urlsplit(s)
    return s if x.scheme=='https' and x.hostname and not x.username and not x.password else None
def geometry(g):
    if not isinstance(g,dict):return {}
    result={}
    for size, vals in g.items():
        if not isinstance(size,str) or not isinstance(vals,dict) or not re.fullmatch(r'[a-zA-Z0-9 .+/"()_-]{1,34}',size):continue
        row={}
        for field in GEO:
            value=txt(vals.get(field)) if field=='wheels' else num(vals.get(field))
            if value is not None:row[field]=value
        if row:result[size]=row
    return result

def normalize(c):
    brand=next((b for b in BRANDS if b.lower()==str(c.get('brand')).lower()),None)
    aliases={"urban":"urban-ebike","urban e-bike":"urban-ebike","e-mtb":"emtb"}
    cat=aliases.get(str(c.get('category')).lower(),str(c.get('category')).lower())
    year=c.get('year'); model=txt(c.get('model'))
    sources=list(dict.fromkeys(url for v in [c.get('brandUrl'),*(c.get('sourceUrls') or []),c.get('yearSourceUrl')] if (url:=safe_url(v))))
    if not brand or not isinstance(year,int) or not 2022<=year<=2027 or cat not in CAT or not model or not sources:
        raise ValueError('missing verified identifying fields / unsupported category')
    if c.get('verification')=='candidate':
        raise ValueError('unverified candidate')
    official=safe_url(c.get('brandUrl'))
    images=safe_url(c.get('imageSourceUrl')) or safe_url(c.get('image'))
    sizes=geometry(c.get('geometry'))
    size=c.get('defaultSize') if c.get('defaultSize') in sizes else ('M' if 'M' in sizes else next(iter(sizes),None))
    # Preserve source currency; only an actual USD quote participates in USD charts.
    price=num(c.get('priceUsd')); shown=txt(c.get('priceDisplay'))
    if price is not None and not 100<=price<=100_000:price=None
    if price is not None and shown and not re.search(r'(?:USD|US\s*\$|^\$)',shown,re.I):price=None
    weight=num(c.get('weightKg'));rating=num(c.get('specLevel'))
    if weight is not None and not 3<=weight<=60:weight=None
    if not (rating is not None and 1<=rating<=10 and txt(c.get('specLevelMethod'))):rating=None
    specs=lambda k,fields:{key:txt((c.get(k) or {}).get(key)) for key in fields if txt((c.get(k) or {}).get(key)) is not None}
    row={"year":year,"brand":brand,"model":model,"category":cat,"subcategory":txt(c.get('subcategory')) or CAT[cat],
       "priceUsd":price,"priceDisplay":shown or (f"USD ${price:,}" if price else None),"weightKg":weight,"specLevel":rating,
       "image":images,"imageSourceUrl":images,"brandUrl":official,"sourceUrls":sources,
       "summarySpecs":specs('summarySpecs',SUMMARY),"detailedSpecs":specs('detailedSpecs',DETAIL),
       "defaultSize":size,"geometry":sizes,"analysis":txt(c.get('analysis')) or '以此年式、配置的來源資料為準；缺項不使用其他配置代填。',
       "archiveStatus":"verified","yearKind":"launch" if c.get("yearKind")=="launch" else "model",
       "family":txt(c.get('family')),"market":txt(c.get('market')),"weightSize":txt(c.get('weightSize')),
       "yearSourceUrl":safe_url(c.get('yearSourceUrl')) or sources[0],"geometryNotes":txt(c.get('geometryNotes')),
       "checkedAt":txt(c.get('checkedAt')) or '2026-12-10'}
    row["id"]=make_id(row)
    return row

def pipe(v): return (str(v) if v is not None else '—').replace('|','\\|')
def md(b):
    title=f"{b['year']} {b['brand']} {b['model']}"
    s=[f"# {title}","",
       f"- **品牌 (Brand)**：{b['brand']}",f"- **年式／上市年 (Year)**：{b['year']}{'（上市年，非原廠 MY）' if b['yearKind']=='launch' else ''}",
       f"- **車款分類 (Category)**：{CAT[b['category']]} — {b['subcategory']}",
       f"- **建議售價 (MSRP)**：{b['priceDisplay'] or '未查得該市場同年式建議售價'}",
       f"- **整車重量 (Weight)**：{str(b['weightKg'])+' kg' if b['weightKg'] else '未查得'}{('（'+b['weightSize']+'）') if b['weightSize'] else ''}",
       f"- **配置等級評分 (Spec Level)**：{str(b['specLevel'])+' / 10' if b['specLevel'] else '尚未評級'}",
       f"- **官方產品頁**：{b['brandUrl'] or '未查得仍公開的原廠車款頁'}",f"- **資料核對日**：{b['checkedAt']}",
       "","## 1. 工程定位與配置分析 (Engineering Analysis)","",b['analysis'],""]
    for k,title,labels in [('summarySpecs','2. 核心配置摘要 (Key Specs Overview)',SUMMARY),('detailedSpecs','3. 完整零件明細 (Detailed Component Specs)',DETAIL)]:
        s.extend([f"## {title}","","| 項目 | 規格 |","| :--- | :--- |"])
        s.extend(f"| {labels[x]} | {pipe(value)} |" for x,value in b[k].items())
        if not b[k]:s.append("| 本配置資料 | 未查得 |")
        s.append('')
    s.extend(["## 4. 車架幾何表 (Geometry Table)",""])
    if b['geometry']:
        sizes=list(b['geometry'])
        s.extend(['| 幾何參數 | '+' | '.join(sizes)+' |','| :--- | '+' | '.join([':---:']*len(sizes))+' |'])
        for k,label in GEO.items():
            if any(k in g for g in b['geometry'].values()):
                unit='' if k=='wheels' else '°' if k.endswith('Angle') else ' mm'
                s.append('| '+label+' | '+' | '.join((pipe(b['geometry'][size][k])+unit) if k in b['geometry'][size] else '—' for size in sizes)+' |')
    else:s.append('未查得此年式、此配置的官方幾何表。')
    if b['geometryNotes']:s.extend(['',b['geometryNotes']])
    s.extend(["","## 5. 來源與素材 (Sources)",""]+[f"- {u}" for u in b['sourceUrls']])
    if b['imageSourceUrl']:s.append(f"- 圖片來源：{b['imageSourceUrl']}")
    else:s.append("- 此配置未核得原照；不以同車系其他配置的圖片代替。")
    return '\n'.join(s)+'\n'

def render(args):
    baseline=read_js(ROOT/'data/market-bikes.js')
    seen={key(x) for x in baseline};ids={x['id'] for x in baseline};out=[]
    for p in args.inputs:
        data=json.loads(p.read_text())
        rows=data if isinstance(data,list) else data.get('rows') or data.get('models') or data.get('bikes') or []
        for c in rows:
            try:b=normalize(c)
            except (ValueError,TypeError) as e:
                print('REJECT',p.name,c.get('model','?'),e);continue
            if key(b) in seen or b['id'] in ids:
                print('SKIP DUP',b['id']);continue
            seen.add(key(b));ids.add(b['id']);out.append(b)
    out.sort(key=lambda b:(b['year'],b['brand'],b['model'].casefold()))
    if not out:raise SystemExit('No source-verified candidate rows')
    (ROOT/'data/market-bikes-archive.js').write_text('// Verified additions; original 51 rows remain in market-bikes.js.\nwindow.BIKE_GUIDE_DATA.marketBikes.push(...'+json.dumps(out,ensure_ascii=False,indent=2)+');\n')
    if args.archive:
        args.archive.mkdir(parents=True,exist_ok=True)
        for b in out:
            safe=re.sub(r'[/\\:]+','-',f"{b['year']} {b['brand']} {b['model']}")
            folder=args.archive/safe;folder.mkdir(exist_ok=True)
            (folder/(safe+'.md')).write_text(md(b))
        (args.archive/'_verified-records.json').write_text(json.dumps(out,ensure_ascii=False,indent=2))
    print('ADDED',len(out),'TOTAL',len(out)+len(baseline))
    print('NEW BY YEAR',dict(collections.Counter(b['year'] for b in out)))
    print('NEW BY BRAND',dict(collections.Counter(b['brand'] for b in out)))

if __name__=='__main__':
    p=argparse.ArgumentParser();p.add_argument('inputs',type=Path,nargs='+');p.add_argument('--archive',type=Path);render(p.parse_args())
