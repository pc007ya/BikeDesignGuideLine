const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function modelYears(rows) {
  const valid=rows.map(b=>Number(b.year)).filter(y=>Number.isInteger(y)&&y>=1900&&y<=2099);
  const first=Math.min(2022,...valid),last=Math.max(2027,...valid);
  return Array.from({length:last-first+1},(_,i)=>first+i);
}
const palette = ['#ed365c','#57bfc6','#8caf31','#7c2799','#f16d52','#2d7bb9','#a57142','#646b80'];
const text = (...v) => v.filter(x=>typeof x==='string').join(' ');
const sizeKey=(b,req)=>Object.keys(b.geometry||{}).find(k=>k.trim().toUpperCase()===req);
const range=(n,a,b)=>typeof n==='number'&&Number.isFinite(n)&&n>=a&&n<=b?n:null;
const fit=(field,a,z)=>(b,s,d,size)=>range(b.geometry?.[sizeKey(b,size)]?.[field],a,z);
function wheel(b,s,d,size) {
  const g=b.geometry?.[sizeKey(b,size)];
  // A model-level wheel specification never establishes that the selected size exists.
  if(!g)return null;
  // If OEM supplies size-specific wheel data anywhere, do not fill another size from the summary.
  const v=g.wheels || (Object.values(b.geometry).some(other=>other.wheels) ? null : s.wheelSize||b.wheelConfiguration);
  if(!v || /compatible|相容|size split|\b(?:xs|s|m|l|xl)\s*[:–]|\bor\b/i.test(v))return null;
  const label=String(v).replace(/\b700\s*[x×]\s*\d{2}c?\b/gi,'700C').replace(/\b29er\b/gi,'29');
  if(/^700c\s*\/\s*29["″]?$/i.test(label))return '700C';
  const w=[...new Set((label.match(/(?<![\d.])(?:700\s*c|650\s*b|29|28|27\.5|26|24|20)(?![\d.])/gi)||[]).map(x=>x.replace(/\s/g,'').toUpperCase()))];
  if(/\b(?:mullet|mx)\b/i.test(v)||w.length===2&&w.includes('29')&&w.includes('27.5'))return '混輪 29 / 27.5';
  return w.length===1?w[0]+(/^\d+(?:\.\d+)?$/.test(w[0])?' 吋':''):null;
}
function rearCenter(b) {
  const all=Object.values(b.geometry||{});
  const known=all.map(g=>range(g.chainstay,250,700)).filter(x=>x!==null);
  if(new Set(known).size>1)return '隨尺碼變化';
  return known.length>=2&&known.length===all.length?'各標示尺碼相同':null;
}
const material=[[/\b(?:carbon|composite|oclv)\b|碳纖/i,'碳纖'],[/\b(?:alumini?um|alloy|alu|aluxx)\b|鋁合金/i,'鋁合金'],[/\b(?:steel|chromoly|crmo|cr-mo)\b|鋼/i,'鋼'],[/\btitanium\b|鈦/i,'鈦'],[/\bmagnesium\b|鎂/i,'鎂']];
const motorCategories=new Set(['emtb','urban-ebike']);
const motorBrands=[
  [/\bavinox\b/i,'Avinox'],[/\bbosch\b/i,'Bosch'],[/\bshimano\b/i,'Shimano'],
  [/\bavent[oó]n\b/i,'Aventon'],[/\bspecialized\b/i,'Specialized'],[/\btq\b/i,'TQ'],
  [/\bfazua\b/i,'FAZUA'],[/\bmahle\b/i,'MAHLE'],[/\bbrose\b/i,'Brose'],
  [/\byamaha\b/i,'Yamaha'],[/\bbafang\b/i,'Bafang'],[/\bpanasonic\b/i,'Panasonic'],
  [/\bpinion\b/i,'Pinion'],[/\bsram\s+powertrain\b/i,'SRAM'],[/\bhpr\s?(?:50|60)\b/i,'TQ']
];
function motorBrand(b,s,d) {
  if(!electric(b))return b.electric===false?na:null;
  const v=text(b.motorBrand,s.motor,d.motor).trim();
  if(!v||/compatible with|可搭配|選配/i.test(v))return null;
  const names=[...new Set(motorBrands.filter(([re])=>re.test(v)).map(([,name])=>name))];
  return agree(names);
}
// Keep missing, conflicting and explicitly inapplicable evidence out of chart values.
const conflict=Symbol('conflict'),na=Symbol('not applicable');
const agree=values=>{
  const choices=new Set(values.filter(v=>v!=null));
  return choices.size>1?conflict:choices.values().next().value??null;
};
const classify=(v,options)=>agree(options.filter(([re])=>re.test(v)).map(([,label])=>label));
const specText=(s,d,keys)=>text(...keys.flatMap(k=>[s[k],d[k]]));
const shiftFields=['groupset','drivetrain','rearDerailleur','shifters','frontDerailleur'];
const gearText=(s,d)=>specText(s,d,shiftFields);
const single=/\bsingle[ -]?speed\b|單速/i;
const internal=/\b(?:gearbox|igh|internal(?:ly)?(?:[ -]gear(?:ed)?)?[ -]hub|pinion|enviolo|nexus|alfine|cvt|\d+[ -]speed hub)\b|內變速|內變花鼓/i;
function speeds(b,s,d) {
  const cassette=specText(s,d,['cassette']);
  const v=text(gearText(s,d),cassette);
  const excluded=single.test(v)||internal.test(v);
  // Remove compatibility ranges before scanning. Chain models, tooth ranges and
  // hub speeds do not specify the number of sprockets on a cassette.
  function counts(source) {
    const clean=source.replace(/\b\d{1,2}\s*[/–-]\s*\d{1,2}\s*[- ]?(?:speeds?|spd|sp|s\b|速)/gi,' ')
      .replace(/\b\d+\s*[- ]?(?:speeds?|spd|sp|s)\s+chain\b/gi,' ');
    if(/compatible|optional|相容|選配/i.test(clean))return [];
    return [...clean.matchAll(/\b([5-9]|1[0-4])\s*[- ]?(?:(?:speeds?|spd|sp|s)\b|速)|\b[123]\s*[x×]\s*([5-9]|1[0-4])\b(?!\s*[-–/]\s*\d)/gi)]
      .map(m=>(m[1]||m[2])+' 片');
  }
  const explicit=counts(cassette);
  if(excluded)return explicit.length&&!internal.test(cassette)?conflict:na;
  return agree([...explicit,...shiftFields.filter(k=>k!=='frontDerailleur').flatMap(k=>counts(specText(s,d,[k])))]);
}
function rings(b,s,d) {
  const found=[];
  const structured=b.gearing?.chainrings;
  if(Array.isArray(structured)&&structured.length>=1&&structured.length<=3&&
    structured.every(t=>Number.isInteger(t)&&t>=18&&t<=65)&&new Set(structured).size===structured.length)found.push(structured.length);
  const crank=specText(s,d,['chainrings','chainring','crank']);
  for(const spec of [s.drivetrain,d.drivetrain,s.groupset,d.groupset,crank]){
    if(/compatible|optional|相容|選配/i.test(spec))continue;
    for(const m of text(spec).matchAll(/\b([123])\s*[x×](?:\s*(?:[5-9]|1[0-4])\b|(?=\s*(?:$|[^\d\w]))|(?=\s+[a-z]))/gi))found.push(+m[1]);
  }
  // Only read complete front specifications in crank/ring fields. A bare
  // cassette range or crank-arm length does not identify chainrings.
  for(const k of ['chainrings','chainring','crank'])for(const v of [s[k],d[k]]) {
    if(typeof v!=='string'||/compatible|optional|links?|chain length|相容|選配|鏈節|鏈條長度|\d\s*[-–]\s*\d{2}T\b/i.test(v))continue;
    const rest=v.replace(/\b(\d{2})\s*[/×x]\s*(\d{2})(?:\s*[/×x]\s*(\d{2}))?\s*T?\b(?![.]\d|\s*mm)/gi,(_,a,z,t)=>{
      if(+a<=65&&+a>+z&&+z>=18&&(!t||(+z>+t&&+t>=18)))found.push(t?3:2);
      return ' ';
    });
    const teeth=[...new Set([...rest.matchAll(/\b(\d{2})\s*T\b/gi)].map(m=>Number(m[1])))];
    if(teeth.length===1&&teeth[0]>=18&&teeth[0]<=65)found.push(1);
  }
  return agree(found.map(n=>n+'×'));
}
function brakeKind(b,s,d) {
  const v=specText(s,d,['brakes','rearBrake','frontBrake']);
  const disc=/\bdisc\b|碟/i.test(v)||/\d{3}\s*mm|\brotor\b|碟盤/i.test(text(d.rotors,s.rotors));
  return agree([
    disc&&/\bhydr(?:aulic)?\b|油壓|液壓|\bHRD\b/i.test(v)?'油壓碟煞':null,
    /mechanical\s*disc|機械碟/i.test(v)?'機械碟煞':null,
    /\brim brakes?\b|v-brake|rim caliper|圈煞/i.test(v)?'圈煞':null
  ]);
}
function groupset(b,s,d) {
  const primary=specText(s,d,['groupset','rearDerailleur']);
  const v=gearText(s,d);
  if(single.test(v))return na;
  const brands=[[/\bShimano\b|\bdi2\b/i,'Shimano'],[/\bSRAM\b|\b(?:axs|etap)\b/i,'SRAM'],[/\bCampagnolo\b/i,'Campagnolo'],[/microshift/i,'microSHIFT'],[/\bTRP\b/,'TRP'],[/\bPinion\b/i,'Pinion'],[/\bEnviolo\b/i,'Enviolo'],[/\bAmflow\b/i,'Amflow']];
  // A cassette or chain brand alone is not evidence of the shifting brand.
  const drive=specText(s,d,['drivetrain']).split(/飛輪|cassette|chain\b|鏈條/i)[0];
  return classify(text(primary,/後變|內變|enviolo|di2|axs|\bt-type\s+(?:70|90)\b/i.test(drive)?drive:''),brands)??classify(specText(s,d,['shifters']),brands);
}
function shifting(b,s,d) {
  const v=gearText(s,d).replace(/mechanical\s+(?:dropper|brake|disc)/gi,'');
  if(single.test(v))return na;
  return classify(v,[[/\b(?:axs|etap|di2|eps|electronic|electrically shifted|wireless shifting)\b|電子變速|電控.{0,6}變速/i,'電子'],[/\bmechanical\b|cable[- ]actuated|機械變速|拉線變速/i,'機械']]);
}
function forkBrand(b,s,d) {
  const brand=classify(specText(s,d,['fork']),[
    [/\bfox\b/i,'FOX'],[/rock\s*shox|\bzeb\b|\blyrik\b|\bpike\b|\brecon\b|\bsid\b/i,'RockShox'],
    [/suntour/i,'SR Suntour'],[/marzocchi/i,'Marzocchi'],[/manitou/i,'Manitou'],[/\bdvo\b/i,'DVO'],[/öhlins|ohlins/i,'Öhlins'],
    [/\bcube\b/i,'CUBE'],[/\bcanyon\b/i,'Canyon'],[/\borbea\b/i,'Orbea'],[/\b(?:specialized|s-works)\b/i,'Specialized'],
    [/\bamflow\b/i,'Amflow'],[/\baventon\b/i,'Aventon'],[/\bzoom\b/i,'Zoom'],[/\bx[- ]?fusion\b/i,'X-Fusion'],[/\bcannondale\b/i,'Cannondale']
  ]);
  const rst=[s.fork,d.fork].some(v=>typeof v==='string'&&/^\s*RST(?=\s|[,，]|$)/i.test(v)
    &&!/[?？]|相容|選配|可選|未確認|非原配|\b(?:compatible|optional|option|upgrade|not|unknown)\b/i.test(v));
  return rst?agree([brand,'RST']):brand;
}
function frontTire(b,s,d) {
  let v=text(d.frontTire||d.tires||s.tires).trim().replace(/(\d),(\d)/g,'$1.$2');
  if(/clearance|相容|最大|optional|選配/i.test(v))v='';
  // Keep the front section only when the side is explicit.
  v=v.split(/\brear\b|[（(]R[）)]\s+(?=\w)|後(?:輪|胎)?\s*[：:\s]/i)[0].split(/\(F\)/i).filter(Boolean)[0]||'';
  v=v.split(/\bfront\s*[/,]|w\/\s*\d+mm\s+(?:Presta|valve)/i)[0];
  if(/\(R\)|\d\.\d+\s*\/\s*\d\.\d+/i.test(v))v='';
  const mm=range(b.stockTireWidthMm,18,130);
  const values=mm?[mm+' mm']:[];
  for(const m of v.matchAll(/\b(?:700|650)\s*[cb]?\s*[x×]\s*(\d{2})(?:\s*(?:c|mm))?\b|\b(\d{2})-(?:622|584|559)\b|\b(\d{2})\s*mm\b/gi)){
    const n=Number(m[1]||m[2]||m[3]);
    if(n>=18&&n<=99)values.push(n+' mm');
  }
  for(const m of v.matchAll(/\b(?:29|27\.5|26|24|20)\s*["″]?\s*[x×]\s*([1-5](?:\.\d{1,2})?)(?![\d.])|\b([1-5]\.\d{1,2})\s*["″]/gi))values.push(Number(m[1]||m[2])+' 吋');
  if(/^(?:前|front\b)/i.test(v))for(const m of v.matchAll(/\b([1-4]\.\d{1,2})\b/g))values.push(Number(m[1])+' 吋');
  return agree(values);
}

function frameKind(b,s,d) {
  const v=text(b.frameMaterial,s.frame,d.frame).replace(/\b(?:alloy|magnesium|alumini?um) rocker link/gi,'');
  const kind=classify(v,material);
  if(kind===conflict&&/(?:carbon|碳纖).{0,100}(?:(?:alloy|alumini?um|鋁合金)\s*(?:rear|ss|cs|sst|chainstay|後)|rear.{0,25}(?:alloy|alumini?um))/i.test(v))return '碳纖＋鋁合金';
  return kind;
}
function dropper(b,s,d) {
  const v=specText(s,d,['seatpost']);
  if(/compatible|ready|選配|相容|no dropper|無升降|未列升降/i.test(v))return null;
  return agree([/rigid seatpost|fixed seatpost|固定座管|non[- ]dropper/i.test(v)?'固定座管':null,
    /\b(?:dropper|transfer|reverb|oneup v[23])\b|升降座管/i.test(v.replace(/(?:non[- ]|no )dropper/gi,''))?'有升降座管':null]);
}
function hanger(b,s,d) {
  const v=specText(s,d,['frame','derailleurHanger']).replace(/\budh[ -](?:compatible|ready)\b|compatible with udh/gi,'');
  const negative=/non[- ]udh|no udh|不支援\s*udh|非\s*udh/gi;
  return agree([negative.test(v)?'非 UDH':null,/\budh\b|universal derailleur hanger/i.test(v.replace(negative,''))?'UDH':null]);
}
const usdQuote=b=>globalThis.window?.BIKE_MARKET_FILTERS?.usdQuote(b)??null;
const fields={
  frame:['frame'],brakes:['brakes','rearBrake','frontBrake'],dropper:['seatpost'],udh:['frame','derailleurHanger'],
  groupset:shiftFields,shifting:shiftFields,speeds:[...shiftFields,'cassette'],drive:['chain','belt','drivetrain','groupset'],
  rings:['crank','chainring','chainrings','groupset','drivetrain'],motor:['motor'],fork:['fork'],tire:['frontTire','tires']
};
const geometryMetrics=new Set(['wheel','head','stay','reach','stack']);
const electric=b=>b.electric===true||(b.electric!==false&&motorCategories.has(b.category));
function gap(id,b,size,value) {
  if(value===conflict){
    const v=b.detailedSpecs||{};
    if(id==='fork'&&/aventon\s*\/\s*zoom/i.test(text(v.fork,b.summarySpecs?.fork)))return '同列多個品牌';
    if(id==='tire'&&/[/／；]|Europe/i.test(text(v.tires,b.summarySpecs?.tires)))return '多種寬度或單位待核對';
    return '資料不一致';
  }
  if(value===na)return '已確認不適用';
  if(geometryMetrics.has(id)||id==='rearCenter'){
    const keys=Object.keys(b.geometry||{});
    if(!keys.length)return '未列幾何';
    if(id==='rearCenter')return keys.length<2?'僅列單一尺碼':'後下叉數值不足';
    if(!sizeKey(b,size))return '未列 '+size+' 碼';
    return size+' 碼缺值或不明';
  }
  if(id==='price')return b.priceDisplay||b.priceUsd?'未列可核實原生美元':'未列價格';
  if(id==='weight')return b.weightKg==null?'未列重量':'重量待核實';
  const s=b.summarySpecs||{},d=b.detailedSpecs||{};
  if(id==='udh'&&/\budh[ -](?:compatible|ready)\b|compatible with udh/i.test(specText(s,d,fields.udh)))return '僅標相容';
  if(id==='drive'&&text(s.belt,d.belt)&&text(s.chain,d.chain)&&!/\bgates\b|\bbelt\b|皮帶/i.test(text(s.chain,d.chain)))return '資料不一致';
  return specText(s,d,fields[id]||[]).trim()?'描述不足或有歧義':'未列相關欄位';
}

const readers = [
 ['frame','車架材質','配備',frameKind],
 ['brakes','煞車形式','配備',brakeKind],
 ['dropper','升降座管','配備',dropper],
 ['udh','UDH 吊耳','配備',hanger],
 ['groupset','變速品牌','傳動',groupset],
 ['motor','電輔車馬達品牌','配備',motorBrand],
 ['rings','齒盤片數','傳動',rings],
 ['speeds','後飛輪片數','傳動',speeds],
 ['shifting','電子／機械變速','傳動',shifting],
 ['drive','鏈條／皮帶','傳動',(b,s,d,size,transmission)=>transmission(b)],
 ['wheel','輪徑配置','幾何與輪胎',wheel],
 ['tire','原配前胎寬','幾何與輪胎',frontTire],
 ['fork','前叉品牌','配備',forkBrand],
 ['head','平均頭管角度','幾何與輪胎',fit('headTubeAngle',50,85),'°'],
 ['rearCenter','後下叉是否隨尺碼變化','幾何與輪胎',rearCenter],
 ['stay','後下叉長度','幾何與輪胎',fit('chainstay',250,700),' mm'],
 ['reach','Reach','幾何與輪胎',fit('reach',250,700),' mm'],
 ['stack','Stack','幾何與輪胎',fit('stack',400,850),' mm'],
 ['weight','標示整車重量','價格與重量',b=>range(b.weightKg,3,70),' kg'],
 ['price','美元標示售價','價格與重量',b=>usdQuote(b)?.amount??null,' USD']
];
const valid=v=>v!=null&&v!==''&&v!==na&&v!==conflict;
const rawReaders=new Map();
export const metrics=readers.map(([key,label,section,read,...units])=>{
  const value=(...args)=>{const v=read(...args);return valid(v)?v:null;};
  rawReaders.set(value,read);
  return [key,label,section,value,...units];
});
const median = sorted => sorted.length?(sorted[(sorted.length-1)>>1]+sorted[sorted.length>>1])/2:null;
export function summarize(rows, metric, size='M', transmission=()=>null, lo, hi) {
  const [, , , read, unit]=metric;
  const years=modelYears(rows),from=Math.max(1900,lo??years[0]),to=Math.min(2099,hi??years.at(-1));
  return Array.from({length:Math.max(0,to-from+1)},(_,i)=>from+i).map(year=>{
    const group=rows.filter(b=>Number(b.year)===year);
    const facts=[],gaps=new Map();
    const raw=rawReaders.get(read)||read;
    for(const b of group){
      const value=raw(b,b.summarySpecs||{},b.detailedSpecs||{},size,transmission);
      if(valid(value)){
        const status=metric[0]==='price'?usdQuote(b)?.status:undefined;
        facts.push({b,value,status});
      }else{
        const reason=gap(metric[0],b,size,value);
        gaps.set(reason,(gaps.get(reason)||0)+1);
      }
    }
    const counts = new Map();
    if(!unit) facts.forEach(({value})=>counts.set(value,(counts.get(value)||0)+1));
    const values=unit?facts.map(x=>x.value).sort((a,b)=>a-b):[];
    return {year,total:group.length,n:facts.length,facts,counts,gaps,median:median(values),mean:values.length?values.reduce((a,b)=>a+b,0)/values.length:null,min:values[0],max:values.at(-1)};
  });
}
const fmt=(v,unit)=>v==null?'—':new Intl.NumberFormat('zh-TW',{maximumFractionDigits:unit==='°'||unit===' kg'?2:1}).format(v)+(unit||'');
const pct=(n,d)=>d?100*n/d:0;
const percent=(n,d)=>fmt(pct(n,d),'%');
const option=(id,label)=>`<option value="${h(id)}">${h(label)}</option>`;
const styles={
  'Bosch':palette[0],'Shimano':palette[1],'Avinox':palette[2],'Specialized':palette[3],'Aventon':palette[4],'TQ':palette[5],'FAZUA':palette[6],'MAHLE':palette[7],
  '鋁合金':palette[0],'碳纖':palette[1],'鎂':palette[2],'鋼':palette[3],'鈦':palette[4],
  '林道 Trail':palette[0],'越野 XC':palette[1],'Enduro':palette[2],'下坡 DH':palette[3]
};
const usageLabels={xc:'越野 XC',trail:'林道 Trail',enduro:'Enduro',dh:'下坡 DH',race:'競賽 Race',endurance:'耐力 Endurance',cx:'越野公路 Cyclocross',tri:'三鐵 Triathlon',gravel:'Gravel'};
function usage(b) {
  const sub=b.subcategory||'';
  if (b.category==='gravel') return 'gravel';
  if (b.category==='mtb'||b.category==='emtb') {
    if (/downhill|\bdh\b|下坡/i.test(sub))return 'dh';
    if (/enduro/i.test(sub))return 'enduro';
    if (/cross[- ]?country|\bxc\b/i.test(sub))return 'xc';
    if (/trail|all[- ]mountain|林道/i.test(sub))return 'trail';
  }
  if (b.category==='road') {
    if (/cyclocross/i.test(sub))return 'cx';
    if (/triathlon/i.test(sub))return 'tri';
    if (/endurance/i.test(sub))return 'endurance';
    if (/\brace\b/i.test(sub))return 'race';
  }
  return null;
}
const rolePanels={
  brakes:['race','endurance','cx'],rings:['trail','endurance','cx'],speeds:['trail','endurance','cx'],
  wheel:['xc','trail','enduro','dh'],tire:['xc','trail','gravel','enduro','endurance','tri','cx'],
  shifting:['trail','enduro','race','endurance']
};
const multiLines={dropper:['xc','trail','enduro'],udh:['trail','enduro','gravel','xc'],head:['trail','xc','enduro','dh'],rearCenter:['trail','xc','enduro','dh']};
const positive={dropper:'有升降座管',udh:'UDH',rearCenter:'隨尺碼變化'};
const requiresBothSides=m=>m[0]==='udh'||m[0]==='dropper';
const hasBothSides=points=>new Set(points.flatMap(p=>[...p.counts.keys()])).size>=2;
const stat=(p,m)=>m[0]==='head'?p.mean:p.median;
const labelsFor=points=>{
  const counts=new Map();
  points.forEach(p=>p.counts.forEach((n,k)=>counts.set(k,(counts.get(k)||0)+n)));
  return [...counts].sort((a,b)=>{
    const i=k=>Object.keys(styles).indexOf(k);
    return (i(a[0])<0?99:i(a[0]))-(i(b[0])<0?99:i(b[0]))||b[1]-a[1]||a[0].localeCompare(b[0],undefined,{numeric:true});
  });
};
const colorFor=(k,i)=>styles[k]||palette[i]||`hsl(${(i*137.508)%360} 49% 43%)`;
function lineSeries(points,m,label) {
  const unit=m[4];
  if(unit) return [{label,color:palette[0],values:points.map(p=>p.n?stat(p,m):null),refs:points}];
  if(positive[m[0]])return [{label,color:palette[0],values:points.map(p=>p.n?pct(p.counts.get(positive[m[0]])||0,p.n):null),refs:points}];
  return labelsFor(points).map(([k],i)=>({label:k,color:colorFor(k,i),values:points.map(p=>p.n?pct(p.counts.get(k)||0,p.n):null),refs:points}));
}
// Match the reference's composition charts; measures and separate cohort rates remain lines.
const areaMetrics=new Set(['groupset','motor','rings','speeds','wheel','tire','fork','drive']);
const areaColors={groupset:{Shimano:0,SRAM:1,Campagnolo:2,microSHIFT:3,TRP:4,Pinion:5,Enviolo:6},fork:{FOX:0,RockShox:1,'SR Suntour':2,Marzocchi:3,Manitou:4,DVO:5,'Öhlins':6}};

export function stackedShareBands(lines) {
  if(!lines.length)return [];
  const totals=lines[0].values.map((_,i)=>{
    const values=lines.map(line=>line.values[i]);
    return values.every(v=>Number.isFinite(v)&&v>=0)?values.reduce((sum,v)=>sum+v,0):0;
  });
  const bottoms=totals.map(()=>0);
  return lines.map(line=>({
    ...line,band:line.values.map((share,i)=>{
      if(!totals[i])return null; // do not connect across an unobserved year
      const lo=bottoms[i],hi=Math.min(100,lo+100*share/totals[i]);
      bottoms[i]=hi;
      return {lo,hi};
    })
  }));
}
function stackedArea(bands,x,y,left,right) {
  return bands.map(line=>{
    const runs=[];
    let run=[];
    line.band.forEach((sample,i)=>{
      if(sample)run.push({...sample,i});
      else if(run.length){runs.push(run);run=[];}
    });
    if(run.length)runs.push(run);
    return runs.filter(r=>r.some(v=>v.hi-v.lo>1e-8)).map(run=>{
      const point=(s,key)=>`${x(s.i)} ${y(s[key])}`;
      const last=run.at(-1);
      if(run.length===1){
        const a=Math.max(left,x(last.i)-6),b=Math.min(right,x(last.i)+6);
        return `<path class="mt-stack-area" d="M${a} ${y(last.hi)}H${b}V${y(last.lo)}H${a}Z" fill="${line.color}" fill-opacity=".75"/>`;
      }
      const outline='M'+run.map(v=>point(v,'hi')).join('L');
      const polygon=outline+'L'+run.slice().reverse().map(v=>point(v,'lo')).join('L')+'Z';
      return `<path class="mt-stack-area" d="${polygon}" fill="${line.color}" fill-opacity=".75"/><path class="mt-series mt-stack-edge" d="${outline}" stroke="${line.color}" style="stroke-width:1.5px"/>`;
    }).join('');
  }).join('');
}
function orderedAreaLines(lines,metric) {
  const colors=areaColors[metric[0]];
  return colors?lines.map(l=>({...l,color:palette[colors[l.label]]||l.color})).sort((a,b)=>(colors[a.label]??99)-(colors[b.label]??99)):lines;
}
function graph(points,lines,metric,selected,panel) {
  const unit=metric[4],stacked=!unit&&areaMetrics.has(metric[0]),W=640,H=315,left=64,right=25,top=20,bottom=38;
  if(stacked)lines=orderedAreaLines(lines,metric);
  const x=i=>points.length===1?(W+left-right)/2:left+(W-left-right)*i/(points.length-1);
  const allLines=lines;
  if(requiresBothSides(metric))lines=lines.filter(line=>hasBothSides(line.refs));
  const caveat=allLines.length>lines.length&&points.some(p=>p.n)?'<p class="mt-note">缺少另一種已確認配置，未繪製該組占比；不能視為 100% 普及。</p>':'';
  if(caveat&&!lines.length)return caveat+`<ul class="mt-breakdown-values" aria-label="已確認樣本數">${points.map(p=>`<li>${p.year} <b>${p.n}／${p.total}</b></li>`).join('')}</ul>`;
  const nums=lines.flatMap(s=>s.values).filter(Number.isFinite);
  if(!nums.length)return '<p class="mt-empty">這組篩選沒有可用資料。</p>';
  const span=Math.max(...nums)-Math.min(...nums);
  const steps=unit==='°'?[.5,1,2,5,10]:unit===' kg'?[.5,1,2,5,10]:unit===' USD'?[100,250,500,1000,2000,5000,10000]:[2,5,10,20,50,100,200];
  const step=steps.find(v=>v>=span/4)||steps.at(-1);
  const low=unit?Math.floor(Math.min(...nums)/step)*step:0;
  const high=unit?Math.max(low+step*2,Math.ceil(Math.max(...nums)/step)*step):100;
  const rows=unit?Math.round((high-low)/step):5;
  const y=v=>H-bottom-(v-low)/(high-low)*(H-top-bottom);
  const axis=Array.from({length:rows+1},(_,i)=>{
    const v=low+(high-low)*i/rows;
    return `<path class="mt-grid" d="M${left} ${y(v)}H${W-right}"/><path class="mt-tick" d="M${left-38} ${y(v)}h26"/><text x="${left-13}" y="${y(v)-5}" text-anchor="end">${h(fmt(v,unit===' USD'?'':unit||'%'))}</text>`;
  }).join('');
  const plot=stacked?stackedArea(stackedShareBands(lines),x,y,left,W-right):lines.map(line=>{
    let d='',connected=false;
    line.values.forEach((v,i)=>{if(v===null){connected=false;return;} d+=`${connected?'L':'M'}${x(i)} ${y(v)}`;connected=true;});
    const isolated=line.values.map((v,i)=>v!==null&&(line.values[i-1]??null)===null&&(line.values[i+1]??null)===null?`<circle cx="${x(i)}" cy="${y(v)}" r="3.5" fill="${line.color}"/>`:'').join('');
    return `<path class="mt-series" d="${d}" stroke="${line.color}"/>${isolated}`;
  }).join('');
  const hover=points.map((p,i)=>{
    const l=i?(x(i-1)+x(i))/2:0,r=i<points.length-1?(x(i)+x(i+1))/2:W;
    return `<rect data-chart-index="${i}" data-chart-x="${x(i)}" x="${l}" y="0" width="${r-l}" height="${H}" fill="transparent"/>`;
  }).join('');
  const dots=panel==='0'?points.map((p,i)=>p.year===selected?`<path class="mt-marker" d="M${x(i)} ${top}V${H-bottom}"/>`:'').join(''):'';
  const ruler=stacked?`<g class="mt-ruler" data-top="${top}" data-bottom="${H-bottom}" data-left="${left}" data-right="${W-right}" visibility="hidden" aria-hidden="true"><line class="mt-ruler-x" y1="${top}" y2="${H-bottom}"/><g class="mt-ruler-mark" visibility="hidden"><line class="mt-ruler-y"/><circle class="mt-ruler-dot" r="4.5"/><text class="mt-ruler-value" text-anchor="end"/></g></g>`:'';
  return `<div class="mt-plot" data-panel="${panel}"${stacked?' tabindex="0" role="group" aria-label="堆疊圖，左右方向鍵切換年份，上下方向鍵切換色帶"':''}><svg class="mt-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(metric[1])}年度${stacked?'100% 堆疊面積圖':'折線圖'}" data-chart-type="${stacked?'stacked-area':'line'}">${axis}${plot}${dots}${points.map((p,i)=>`<text x="${x(i)}" y="${H-13}" text-anchor="middle">${p.year}</text>`).join('')}${ruler}${hover}</svg><div class="mt-tooltip" hidden></div></div>
  <ul class="mt-legend">${lines.map(l=>`<li><i style="--mt-key:${l.color}"></i>${h(l.label)}</li>`).join('')}</ul>${caveat}`;
}

export function mount(container,{rows,categories,category,transmission,listURL,bikeURL}) {
  const years=modelYears(rows),firstYear=years[0],lastYear=years.at(-1);
  const brands=[...new Set(rows.map(b=>b.brand).filter(Boolean))].sort();
  const sizes=[...new Set(rows.flatMap(b=>Object.keys(b.geometry||{}).map(k=>k.trim().toUpperCase())))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  const referenceOrder=['frame','brakes','dropper','udh','groupset','motor','rings','speeds','wheel','tire','fork','head','rearCenter','shifting'];
  const anchors={frame:'frame-material',brakes:'brake-kind',dropper:'dropper-posts',udh:'udh',groupset:'drivetrain-brands',motor:'motor-brands',rings:'chainring-count',speeds:'sprocket-count',wheel:'wheel-size',tire:'tire-width',fork:'fork-brands',head:'head-tube-angle',rearCenter:'size-specific-chainstays',shifting:'shifting-kind'};
  const sectionId=m=>anchors[m[0]]||'trend-'+m[0];
  const topics=referenceOrder.map(id=>metrics.find(m=>m[0]===id));
  const topicLabel=m=>m[0]==='motor'?'電機廠牌':m[1];
  const query=new URL(location.href).searchParams;
  container.innerHTML=`<div class="mt-wrap">
    <div class="mt-title"><div><div class="section-kicker">MARKET REFERENCE · ${firstYear}–${lastYear}</div><h2>市售車款趨勢</h2></div><a class="btn-secondary" href="${h(listURL)}">← 車款列表</a></div>
    <nav class="mt-index" aria-label="趨勢主題目錄">${topics.map(m=>`<a href="${h(location.pathname+location.search+'#'+sectionId(m))}" data-topic-link="${h(m[0])}">${h(topicLabel(m))}</a>`).join('')}</nav>
    <form class="mt-filters surface" aria-label="趨勢篩選">
      <label class="mt-metric">分析主題<select name="metric">${option("overview","全部主題")}<optgroup label="設計趨勢">${topics.map(m=>option(m[0],topicLabel(m))).join('')}</optgroup><optgroup label="其他分析">${metrics.filter(m=>!referenceOrder.includes(m[0])).map(m=>option(m[0],m[1])).join('')}</optgroup></select></label>
      <label>車種<select name="category">${categories.map(c=>option(c.id,c.id==='all'?'全部車種':c.label)).join('')}</select></label>
      <label data-use>騎乘類型<select name="usage">${option('all','全部類型')}${Object.entries(usageLabels).map(([k,v])=>option(k,v)).join('')}</select></label>
      <label>品牌<select name="brand">${option('all','全部品牌')}${brands.map(b=>option(b,b)).join('')}</select></label>
      <label>起始年<select name="lo">${years.map(y=>option(y,y)).join('')}</select></label>
      <label>結束年<select name="hi">${years.map(y=>option(y,y)).join('')}</select></label>
      <label data-size>尺碼<select name="size">${sizes.map(k=>option(k,k)).join('')}</select></label>
    </form>
    <section class="mt-result surface" aria-label="趨勢圖表"></section>
    <details class="mt-method"><summary>統計口徑與設計參考</summary><p>展開各圖的樣本列可查未計原因。整體含未細分騎乘類型的車款，分圖只顯示有樣本的指定群組。每個現有車款版本算一筆，不是銷量、市占率或 99spokes 的數值。類別百分比以「有資料」的版本為分母，並列出每年涵蓋率。頭管角度用算術平均；其他數值用中位數，年度明細保留全距。組成以 100% 堆疊面積圖表達，無資料年度留空；獨立類別比例及實測數值保留折線，騎乘類型只採目錄明載分類，未細分的車款仍納入全體。尺寸欄先確認車款有選定尺碼，輪徑有分尺碼時不拿車款通用規格補值；角度範圍不取平均。同款混輪、地域版本或不同配備若在車庫各自列項，會分開統計。標示售價和重量不是現在成交價或統一尺碼實測。${lastYear} 年式的收錄可能尚不完整。</p><a href="https://99spokes.com/en/trends" target="_blank" rel="noopener noreferrer">參考：99spokes Bicycle Design Evolution &amp; Trends ↗</a></details>
  </div>`;
  const form=container.querySelector('form'), results=container.querySelector('.mt-result');
  const c=form.elements;
  function set(name,value,fallback){c[name].value=value??fallback;if(!c[name].value)c[name].value=fallback;}
  set('metric',query.get('metric'),'overview');set('usage',query.get('usage'),'all');set('brand',query.get('brand'),'all');
  set('category',query.get('category'),category||'all');
  set('size',query.get('size'),sizes.includes('M')?'M':sizes[0]);
  set('lo',query.get('from'),String(firstYear));set('hi',query.get('to'),String(lastYear));
  if(+c.lo.value>+c.hi.value)c.hi.value=c.lo.value;
  let selected=null, panels=[];
  function buildPanels(m,incoming) {
    const unit=m[4],cohort=m[0]==='motor'?incoming.filter(electric):incoming;
    const series=group=>summarize(group,m,c.size.value,transmission,+c.lo.value,+c.hi.value);
    const points=series(cohort);
    const label=positive[m[0]]||(unit?(m[0]==='head'?'平均角度':'中位數'):'');
    let lines=lineSeries(points,m,label);
    const subtype=c.usage.value==='all'?multiLines[m[0]]:null;
    if(subtype) {
      const grouped=subtype.map(k=>{
        const ps=series(cohort.filter(b=>usage(b)===k)),kLabel=usageLabels[k];
        return {...lineSeries(ps,m,kLabel)[0],color:colorFor(kLabel,0)};
      }).filter(l=>l.values?.some(v=>v!==null));
      if(grouped.length>0) lines=grouped;
    }
    let groups=[{points,lines,title:''}];
    if(c.usage.value==='all') {
      let breakdown=rolePanels[m[0]]?.map(k=>[usageLabels[k],b=>usage(b)===k]);
      if(c.category.value==='all'&&['frame','groupset','fork'].includes(m[0])) {
        breakdown=[['登山車 Mountain',b=>b.category==='mtb'],['公路車 Road',b=>b.category==='road']].slice(0,m[0]==='fork'?1:2);
      }
      if(m[0]==='motor'&&c.category.value==='all') {
        breakdown=[['電輔登山車 E-MTB',b=>b.category==='emtb'],['都市電輔車 Urban E-Bike',b=>b.category==='urban-ebike'],['其他明載電輔車',b=>!motorCategories.has(b.category)]];
      }
      for(const [title,fn] of breakdown||[]) {
        const ps=series(cohort.filter(fn));
        if(ps.some(p=>p.n))groups.push({points:ps,lines:lineSeries(ps,m,label),title});
      }
    }
    if(groups.length>1)groups=groups.slice(1);
    return {points,groups};
  }

  function annualMotorTable(points, title) {
    const rows=labelsFor(points).map(([brand])=>`<tr><th scope="row">${h(brand)}</th>${points.map(p=>`<td>${p.n?percent(p.counts.get(brand)||0,p.n):'—'}</td>`).join('')}</tr>`).join('');
    return `<details class="mt-annual"><summary>各年度占比與樣本數</summary><div class="mt-table-scroll" role="region" tabindex="0" aria-label="${h(title)}年度占比"><table><thead><tr><th scope="col">電機廠牌</th>${points.map(p=>`<th scope="col">${p.year}</th>`).join('')}</tr></thead><tbody>${rows}<tr><th scope="row">有資料／收錄</th>${points.map(p=>`<td>${p.n}／${p.total}</td>`).join('')}</tr></tbody></table></div></details>`;
  }
  function coverage(points,m,label) {
    const gaps=new Map();
    let n=0,total=0,historical=0,launch=0;
    for(const p of points){
      n+=p.n;total+=p.total;
      for(const [key,count] of p.gaps)gaps.set(key,(gaps.get(key)||0)+count);
      for(const fact of p.facts){
        if(fact.status==='historical')historical++;
        if(fact.status==='launch')launch++;
      }
    }
    const id=m[0],size=h(c.size.value);
    const missing=total-n;
    const rows=[...gaps].map(([key,count])=>`<li>${h(key)} <b>${count}</b></li>`).join('');
    const quotes=id==='price'?` · 含歷史 ${historical}、上市 ${launch}`:'';
    const scope=geometryMetrics.has(id)?` · ${size} 碼`:'';
    const rule={
      price:'與價格篩選共用原生美元報價。保留歷史與上市標記，排除估算及換匯。',
      speeds:'採同配置飛輪、傳動、後變或變把明示的速數。排除單速、內變與齒輪箱。齒數範圍不代表片數。',
      rings:'採前齒盤規格或明載的傳動組合。曲柄長度與飛輪齒數不計。',
      udh:'只列明示配置。僅標相容或未列吊耳，均無法判定是否配備。',
      dropper:'未列升降功能的座管不推定為固定式。',
      tire:'只採原配前胎規格。容許胎寬和無法區分前後的不同寬度不計。',
      groupset:'採變速套件或後變品牌，缺值才參考變把。未用車架或飛輪品牌補值。',
      motor:'收錄範圍為電輔車，含其他車種明載的電輔配置。',
      rearCenter:'至少須有兩個尺碼的後下叉數值。判定相同時，須涵蓋全數已列尺碼。'
    }[id];
    const note=geometryMetrics.has(id)?`收錄含所有尺碼，只有明列 ${size} 碼且該項有可用值才納入。無幾何或只列其他尺碼的版本仍列在收錄數。`:rule;
    return `<details class="mt-sample${label==='本組'?' mt-panel-coverage':''}" data-metric="${id}" data-n="${n}" data-total="${total}"><summary>${label} · 有資料 ${n}／收錄 ${total}${scope} · 未計 ${missing}${quotes}</summary>
      ${rows?`<ul class="mt-breakdown-values">${rows}</ul>`:''}
      <p>圖表只採有資料的版本。${note||'未提供或無法確定的資料不補零。'} </p>
      <div class="mt-table-scroll"><table><thead><tr><th>年份</th><th>有資料</th><th>收錄</th><th>未計原因與筆數</th></tr></thead><tbody>${points.map(p=>`<tr><th scope="row">${p.year}</th><td>${p.n}</td><td>${p.total}</td><td>${[...p.gaps].map(([reason,count])=>h(reason)+' '+count).join('、')||'—'}</td></tr>`).join('')}</tbody></table></div>
    </details>`;
  }

  function panelHtml(part,i,marker=null) {
    const title=part.title||'電輔車';
    const segments=part.lines.filter(l=>l.refs!==part.points);
    const grouped=segments.length?`<details class="mt-sample"><summary>查看各騎乘類型樣本</summary>${segments.map(l=>coverage(l.refs,part.metric,h(l.label))).join('')}</details>`:'';
    return `<section class="mt-panel">${part.title?`<h4>${h(part.title)}</h4>`:''}${part.title?coverage(part.points,part.metric,'本組'):''}${grouped}${graph(part.points,part.lines,part.metric,marker,String(i))}${part.metric[0]==='motor'?annualMotorTable(part.points,title):''}</section>`;
  }
  function render() {
    const m=metrics.find(v=>v[0]===c.metric.value),unit=m?.[4];
    container.querySelector('[data-size]').hidden=!!m&&!geometryMetrics.has(m[0]);
    for(const o of c.category.options) o.disabled=m?.[0]==='motor'&&o.value!=='all'&&!rows.some(b=>b.category===o.value&&electric(b));
    if(c.category.selectedOptions[0]?.disabled)c.category.value='all';
    const base=rows.filter(b=>(m?.[0]!=='motor'||electric(b))&&(c.brand.value==='all'||b.brand===c.brand.value)&&(c.category.value==='all'||b.category===c.category.value));
    for(const o of c.usage.options) o.disabled=o.value!=='all'&&!base.some(b=>usage(b)===o.value);
    if(c.usage.selectedOptions[0]?.disabled)c.usage.value='all';
    const cohort=c.usage.value==='all'?base:base.filter(b=>usage(b)===c.usage.value);
    if(!m) {
      panels=[];
      results.innerHTML=[...topics,...metrics.filter(m=>!referenceOrder.includes(m[0]))].map(topic=>{
        const part=buildPanels(topic,cohort);
        return `<section class="mt-topic" id="${sectionId(topic)}"><h3>${h(topicLabel(topic))}</h3>${coverage(part.points,topic,'整體')}${part.groups.map(group=>{const i=panels.length;const panel={...group,metric:topic};panels.push(panel);return panelHtml(panel,i);}).join('')}</section>`;
      }).join('');
      return;
    }
    const {points,groups}=buildPanels(m,cohort);
    panels=groups.map(group=>({...group,metric:m}));
    const overall = points.reduce((o,p)=>[o[0]+p.n,o[1]+p.total],[0,0]);
    if(!points.some(p=>p.year===selected))selected=(points.filter(p=>p.n).at(-1)||points.at(-1)).year;
    const current=points.find(p=>p.year===selected);
    const ordered=labelsFor(points).sort((a,b)=>b[1]-a[1]);
    const read=m[0]==='motor'?'只計明載品牌的電輔車馬達':m[0]==='rearCenter'?'以每台車已公布的尺碼資料判讀':geometryMetrics.has(m[0])?`${c.size.value} 碼`:unit?'以有資料的版本計算':'以有資料的版本為分母';
    const showShares=!requiresBothSides(m)||hasBothSides(points);
    const enough=showShares?points.filter(p=>p.n>=5&&p.n/p.total>=.5):[];
    const first=enough[0],last=enough.at(-1),common=ordered[0]?.[0];
    const delta=first&&last&&first!==last?(unit?stat(last,m)-stat(first,m):pct(last.counts.get(common)||0,last.n)-pct(first.counts.get(common)||0,first.n)):null;
    const note=!showShares?'缺少另一種已確認配置，本項只報筆數，不報普及率。':delta!==null?`收錄樣本對照（每年至少 5 筆且涵蓋率至少 50%）：${first.year} → ${last.year}${unit?(m[0]==='head'?' 平均值':' 中位數'):`「${h(common)}」占比`}${Math.abs(delta)<1e-9?'持平':` ${delta>0?'增加':'減少'} ${h(fmt(Math.abs(delta),unit||' 個百分點'))}`}。此處為篩選後的全體樣本；各年收錄車系及配置可能不同，差值不是同車系的設計變化。`:'符合樣本與涵蓋率門檻的年份不足，先看各年數字，不下趨勢結論。';
    const models=current.facts.slice().sort((a,b)=>`${a.b.brand} ${a.b.model}`.localeCompare(`${b.b.brand} ${b.b.model}`));
    results.innerHTML=`<header class="mt-chart-head"><div><h3 id="mt-chart-title">${h(topicLabel(m))}</h3><p>${h(read)} · ${unit?(m[0]==='head'?'年度平均':'年度中位數'):showShares?'年度占比':'已確認配置'}</p></div><div class="mt-coverage"><strong>${overall[0]} / ${overall[1]}</strong><span>有效樣本／收錄版本</span></div></header>
    ${coverage(points,m,'整體')}
    ${panels.map((part,i)=>panelHtml(part,i,selected)).join("")}
    ${overall[0]?`<p class="mt-note">${note}</p>`:''}
    <div class="mt-years"><label>查看年度明細<select name="detail-year">${points.map(p=>`<option value="${p.year}"${p.year===selected?' selected':''}>${p.year}（${p.n} / ${p.total}）</option>`).join('')}</select></label></div>
    <div class="mt-breakdown"><h4>${selected} 年明細 · ${current.n} / ${current.total} 有資料${current.total?`（${percent(current.n,current.total)}）`:''}</h4>
    ${unit&&current.n?`<p>${m[0]==='head'?'平均值':'中位數'} ${h(fmt(stat(current,m),unit))} · 全距 ${h(fmt(current.min,unit))}–${h(fmt(current.max,unit))}</p>`:!unit&&current.n?`<ul class="mt-breakdown-values">${[...current.counts].sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<li>${h(k)} <b>${showShares?percent(n,current.n):''}</b> <small>${n} 筆</small></li>`).join('')}</ul>`:''}
    ${models.length?`<details class="mt-models"><summary>查看納入的 ${models.length} 個版本</summary><ul>${models.map(({b,value,status})=>`<li><a href="${h(bikeURL(b.id))}">${h(b.brand)} ${h(b.model)}</a><span>${h(unit?fmt(value,unit):value)}${status==='historical'?'（歷史報價）':status==='launch'?'（上市）':''}</span></li>`).join('')}</ul></details>`:''}</div>`;
  }
  container.querySelector('.mt-index').addEventListener('click',e=>{
    const a=e.target.closest('[data-topic-link]');
    if(!a||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey)return;
    e.preventDefault();
    if(c.metric.value!=='overview'){c.metric.value='overview';c.metric.dispatchEvent(new Event('change',{bubbles:true}));}
    const id=sectionId(metrics.find(row=>row[0]===a.dataset.topicLink));
    const url=new URL(location.href);url.hash=id;history.replaceState(history.state,'',url);
    document.getElementById(id)?.scrollIntoView({block:'start'});
  });
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('change',e=>{
    if(+c.lo.value>+c.hi.value) (e.target===c.lo?c.hi:c.lo).value=e.target.value;
    selected=null;render();
    const u=new URL(location.href);
    for(const [k,v] of [['metric',c.metric],['category',c.category],['brand',c.brand],['usage',c.usage],['from',c.lo],['to',c.hi],['size',c.size]])if(v.value)u.searchParams.set(k,v.value);
    if(c.metric.value!=='overview')u.hash='';
    history.replaceState(history.state,'',u);
  });
  results.addEventListener('change',e=>{
    if(e.target.name!=='detail-year')return;
    selected=+e.target.value;render();results.querySelector('select[name="detail-year"]').focus({preventScroll:true});
  });
  let activePlot=null;
  const attrs=(el,values)=>{for(const [k,v] of Object.entries(values))el.setAttribute(k,v);};
  function clearPlot(plot) {
    if(!plot)return;
    plot.querySelector('.mt-tooltip').hidden=true;
    plot.querySelector('.mt-ruler')?.setAttribute('visibility','hidden');
    if(activePlot===plot)activePlot=null;
  }
  function inspect(hit,{clientX,clientY,bandStep=0,keepBand=false}={}) {
    if(!hit)return;
    const plot=hit.closest('.mt-plot'),part=panels[+plot.dataset.panel],i=+hit.dataset.chartIndex;
    if(activePlot!==plot)clearPlot(activePlot);
    activePlot=plot;
    const tip=plot.querySelector('.mt-tooltip'),svg=plot.querySelector('svg'),ruler=plot.querySelector('.mt-ruler');
    const point=part.points[i],rect=plot.getBoundingClientRect();
    let detail='',list='',referenceX=clientX??rect.left+rect.width/2;
    if(ruler) {
      const {top,bottom,left,right}=Object.fromEntries(Object.entries(ruler.dataset).map(([k,v])=>[k,+v]));
      const x=+hit.dataset.chartX,matrix=svg.getScreenCTM(),pixel=svg.createSVGPoint();
      pixel.x=x;pixel.y=top;
      if(matrix)referenceX=pixel.matrixTransform(matrix).x;
      attrs(ruler,{visibility:'visible'});
      attrs(ruler.querySelector('.mt-ruler-x'),{x1:x,x2:x});
      const bands=part.hoverBands??=(stackedShareBands(orderedAreaLines(part.lines,part.metric)));
      const valid=bands.filter(line=>{const s=line.band[i];return s&&s.hi-s.lo>1e-8;});
      let picked=null;
      if(Number.isFinite(clientY)&&matrix){
        pixel.x=clientX;pixel.y=clientY;
        const y=pixel.matrixTransform(matrix.inverse()).y;
        const value=100*(bottom-y)/(bottom-top);
        if(value>=-1e-8&&value<=100+1e-8)picked=valid.find(l=>value<l.band[i].hi-1e-8)||valid.at(-1);
      } else if(valid.length&&(keepBand||bandStep)) {
        const at=valid.findIndex(l=>l.label===plot.dataset.bandLabel);
        const next=at<0?(bandStep<0?valid.length-1:0):Math.max(0,Math.min(valid.length-1,at+bandStep));
        picked=valid[next];
      }
      plot.dataset.bandLabel=picked?.label??'';
      const mark=ruler.querySelector('.mt-ruler-mark');
      attrs(mark,{visibility:picked?'visible':'hidden'});
      if(picked) {
        const band=picked.band[i],y=bottom-band.hi*(bottom-top)/100;
        attrs(mark.querySelector('.mt-ruler-y'),{x1:left,x2:right,y1:y,y2:y});
        attrs(mark.querySelector('.mt-ruler-dot'),{cx:x,cy:y,fill:picked.color});
        const tag=mark.querySelector('text');
        attrs(tag,{x:x<=left+30?x+8:x-8,y:Math.max(top+11,y-6),'text-anchor':x<=left+30?'start':'end'});
        tag.textContent=fmt(band.hi,'%');
        detail=`<div class="mt-ruler-detail"><b>${h(picked.label)}</b><span>占比 ${fmt(picked.values[i],'%')}（${point.counts.get(picked.label)||0}／${point.n} 筆）<br>累積 ${fmt(band.lo,'%')}–${fmt(band.hi,'%')}</span></div>`;
      }
      list=bands.filter(l=>l.band[i]).map(l=>`<div class="mt-tip-row${l===picked?' is-active':''}"><i style="--mt-key:${l.color}"></i><span>${h(l.label)}</span><b>${fmt(l.values[i],'%')}</b><small>${point.counts.get(l.label)||0} 筆</small></div>`).join('');
      plot.dataset.activeIndex=String(i);
      tip.setAttribute('role','tooltip');
    } else {
      list=part.lines.map(l=>l.values[i]===null?'':`<div><i style="--mt-key:${l.color}"></i>${h(l.label)} <b>${h(fmt(l.values[i],part.metric[4]||'%'))}</b> <small>${l.refs[i].n}/${l.refs[i].total}</small></div>`).join('');
    }
    tip.hidden=false;
    tip.innerHTML=`<strong>${point.year}</strong>${ruler?` <small>有資料 ${point.n}/${point.total}</small>`:''}`+detail+(list||'<div>無資料</div>');
    const proposed=referenceX-rect.left+12;
    const position=proposed+tip.offsetWidth+4>rect.width?referenceX-rect.left-tip.offsetWidth-12:proposed;
    tip.style.left=Math.max(4,Math.min(position,rect.width-tip.offsetWidth-4))+'px';
  }
  results.addEventListener('pointermove',e=>{
    if(e.pointerType==='touch')return;
    const hit=e.target.closest('[data-chart-index]');
    if(hit)inspect(hit,e); else clearPlot(activePlot);
  });
  results.addEventListener('pointerout',e=>{
    if(e.pointerType==='touch')return;
    const plot=e.target.closest('.mt-plot');
    if(plot&&!(e.relatedTarget instanceof Node && plot.contains(e.relatedTarget)))clearPlot(plot);
  });
  results.addEventListener('click',e=>{
    const hit=e.target.closest('[data-chart-index]');
    if(hit)inspect(hit,e);else if(!e.target.closest('.mt-plot'))clearPlot(activePlot);
  });
  results.addEventListener('keydown',e=>{
    const plot=e.target.closest('.mt-plot');
    if(!plot?.querySelector('.mt-ruler'))return;
    if(e.key==='Escape'){clearPlot(plot);return;}
    const hits=plot.querySelectorAll('[data-chart-index]');
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home','End'].includes(e.key))return;
    e.preventDefault();
    let n=activePlot===plot?Number(plot.dataset.activeIndex):null;
    if(e.key==='Home')n=0;
    else if(e.key==='End')n=hits.length-1;
    else if(e.key==='ArrowLeft')n=n===null?hits.length-1:n-1;
    else if(e.key==='ArrowRight')n=n===null?0:n+1;
    else n??=hits.length-1;
    inspect(hits[Math.max(0,Math.min(hits.length-1,n))],{bandStep:e.key==='ArrowUp'?1:e.key==='ArrowDown'?-1:0,keepBand:true});
  });
  results.addEventListener('focusout',e=>{
    const plot=e.target.closest('.mt-plot');
    if(plot&&!(e.relatedTarget instanceof Node&&plot.contains(e.relatedTarget)))clearPlot(plot);
  });
  render();
  if(query.get('metric')==null||query.get('metric')==='overview') {
    const start=location.hash.slice(1);
    if(start)requestAnimationFrame(()=>document.getElementById(start)?.scrollIntoView({block:'start'}));
  }
}
