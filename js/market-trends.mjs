const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
export function modelYears(rows) {
  const valid=rows.map(b=>Number(b.year)).filter(y=>Number.isInteger(y)&&y>=1900&&y<=2099);
  const first=Math.min(2022,...valid),last=Math.max(2027,...valid);
  return Array.from({length:last-first+1},(_,i)=>first+i);
}
const palette = ['#ed365c','#57bfc6','#8caf31','#7c2799','#f16d52','#2d7bb9','#a57142','#646b80'];
const text = (...v) => v.filter(x=>typeof x==='string').join(' ');
const exclusive = (s, options) => {
  const hits=options.filter(([re])=>re.test(s));
  return hits.length===1 ? hits[0][1] : null;
};
const one = (s,re) => {
  const a=[...new Set([...s.matchAll(re)].map(x=>Number(x[1])))];
  return a.length===1 ? a[0] : null;
};
const sizeKey=(b,req)=>Object.keys(b.geometry||{}).find(k=>k.trim().toUpperCase()===req);
const range=(n,a,b)=>typeof n==='number'&&Number.isFinite(n)&&n>=a&&n<=b?n:null;
const fit=(field,a,z)=>(b,s,d,size)=>range(b.geometry?.[sizeKey(b,size)]?.[field],a,z);
function wheel(b,s,d,size) {
  const g=b.geometry?.[sizeKey(b,size)];
  // A model-level wheel specification never establishes that the selected size exists.
  if(!g)return null;
  // If OEM supplies size-specific wheel data anywhere, do not fill another size from the summary.
  const v=g.wheels || (Object.values(b.geometry).some(other=>other.wheels) ? null : s.wheelSize);
  if(!v || /compatible|相容|size split|\b(?:xs|s|m|l|xl)\s*[:–]|\bor\b/i.test(v))return null;
  const w=[...new Set((String(v).match(/(?<![\d.])(?:700\s*c|650\s*b|29|27\.5|26|24|20)(?![\d.])/gi)||[]).map(x=>x.replace(/\s/g,'').toUpperCase()))];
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
  if(!motorCategories.has(b.category))return null;
  const v=text(s.motor,d.motor).trim();
  if(!v||/compatible with|可搭配|選配/i.test(v))return null;
  const names=[...new Set(motorBrands.filter(([re])=>re.test(v)).map(([,name])=>name))];
  return names.length===1?names[0]:null;
}
export const metrics = [
 ['frame','車架材質','配備',(b,s,d)=>exclusive(b.frameMaterial||s.frame||d.frame||'',material)],
 ['brakes','煞車形式','配備',(b,s,d)=>exclusive(text(s.brakes,d.brakes),[[/hydraulic\s*(?:disc|brak)|油壓碟/i,'油壓碟煞'],[/mechanical\s*disc|機械碟/i,'機械碟煞'],[/\brim brakes?\b|v-brake|rim caliper|圈煞/i,'圈煞']])],
 ['dropper','升降座管','配備',(b,s,d)=>{const v=text(d.seatpost,s.seatpost);return /\b(?:dropper|transfer|reverb|oneup v[23])\b|升降座管/i.test(v)&&!/\b(?:no|non)\b.{0,10}dropper|compatible|ready/i.test(v)?'有升降座管':/rigid seatpost|fixed seatpost|固定座管|non[- ]dropper|no dropper/i.test(v)?'固定座管':null;}],
 ['udh','UDH 吊耳','配備',(b,s,d)=>{const v=text(s.frame,d.frame,d.derailleurHanger,s.derailleurHanger);return /non[- ]udh|no udh|不支援\s*udh|非\s*udh/i.test(v)?'非 UDH':/\budh\b|universal derailleur hanger/i.test(v)?'UDH':null;}],
 ['groupset','變速品牌','傳動',(b,s,d)=>exclusive(text(s.groupset,d.rearDerailleur),[[/\bShimano\b/i,'Shimano'],[/\bSRAM\b/i,'SRAM'],[/\bCampagnolo\b/i,'Campagnolo'],[/microshift/i,'microSHIFT'],[/\bTRP\b/,'TRP'],[/\bPinion\b/i,'Pinion'],[/\bEnviolo\b/i,'Enviolo']])],
 ['motor','電輔車馬達品牌','配備',motorBrand],
 ['rings','齒盤片數','傳動',(b,s,d)=>{const n=one(text(s.drivetrain,d.drivetrain,s.groupset),/\b([123])\s*[x×]\s*\d{1,2}\b/gi);return n===null?null:n+'×';}],
 ['speeds','後飛輪片數','傳動',(b,s,d)=>{const v=text(d.cassette,s.drivetrain);if(/\b(?:gearbox|igh|internal hub|pinion|enviolo|nexus|alfine)\b/i.test(v))return null;const n=one(v,/\b([5-9]|1[0-4])(?=\s*[- ]?speed\b|\s*速)/gi);const m=one(v,/\b[123]\s*[x×]\s*([5-9]|1[0-4])\b/gi);const a=n||m;return a && !(n&&m&&n!==m)?a+' 片':null;}],
 ['shifting','電子／機械變速','傳動',(b,s,d)=>exclusive(text(s.groupset,s.drivetrain,d.shifters,d.rearDerailleur),[[/\b(?:axs|di2|eps|electronic|electrically shifted|wireless shifting)\b|電子變速/i,'電子'],[/\bmechanical(?: shifting)?\b|cable[- ]actuated|機械變速|拉線變速/i,'機械']])],
 ['drive','鏈條／皮帶','傳動',(b,s,d,size,transmission)=>transmission(b)],
 ['wheel','輪徑配置','幾何與輪胎',wheel],
 ['tire','原配前胎寬','幾何與輪胎',(b,s,d)=>{const v=text(d.tires||s.tires).split(/\brear\s*:|\(rear\)|後輪\s*[：:]/i)[0];if(/clearance|相容/i.test(v))return null;const mm=one(v,/700\s*[x×]\s*(\d{2})(?:\s*(?:c|mm))?\b/gi);const inch=one(v,/(?:29|27\.5|26|24|20)\s*[x×]\s*(\d\.\d{1,2})\b/gi);return mm&&!inch?mm+' mm':inch&&!mm?inch+' 吋':null;}],
 ['fork','前叉品牌','配備',(b,s,d)=>exclusive(text(s.fork,d.fork),[[/\bfox\b/i,'FOX'],[/rock\s*shox/i,'RockShox'],[/suntour/i,'SR Suntour'],[/marzocchi/i,'Marzocchi'],[/manitou/i,'Manitou'],[/dvo/i,'DVO'],[/öhlins|ohlins/i,'Öhlins'],[/\bzeb\b|\blyrik\b|\bpike\b|\brecon\b|\bsid\b/i,'RockShox']].filter(([re,label],i)=>i!==7||!/rock\s*shox/i.test(text(s.fork,d.fork))))],
 ['head','平均頭管角度','幾何與輪胎',fit('headTubeAngle',50,85),'°'],
 ['rearCenter','後下叉是否隨尺碼變化','幾何與輪胎',rearCenter],
 ['stay','後下叉長度','幾何與輪胎',fit('chainstay',250,700),' mm'],
 ['reach','Reach','幾何與輪胎',fit('reach',250,700),' mm'],
 ['stack','Stack','幾何與輪胎',fit('stack',400,850),' mm'],
 ['weight','標示整車重量','價格與重量',b=>range(b.weightKg,3,70),' kg'],
 ['price','美元標示售價','價格與重量',b=>{const label=String(b.priceDisplay||'').trim();if(/約|換算|converted|approx/i.test(label))return null;const m=label.match(/^(?:US\$|USD\s*\$?|\$)\s*(\d+(?:,\d{3})*(?:\.\d+)?)(?=\s*(?:$|[/(]|USD\b))/i);const n=m?Number(m[1].replace(/,/g,'')):null;return n===b.priceUsd?range(n,0.01,100000):null;},' USD']
];
const median = sorted => sorted.length?(sorted[(sorted.length-1)>>1]+sorted[sorted.length>>1])/2:null;
export function summarize(rows, metric, size='M', transmission=()=>null, lo, hi) {
  const [, , , read, unit]=metric;
  const years=modelYears(rows),from=Math.max(1900,lo??years[0]),to=Math.min(2099,hi??years.at(-1));
  return Array.from({length:Math.max(0,to-from+1)},(_,i)=>from+i).map(year=>{
    const group=rows.filter(b=>Number(b.year)===year);
    const facts=group.map(b=>({b,value:read(b,b.summarySpecs||{},b.detailedSpecs||{},size,transmission)})).filter(x=>x.value!==null&&x.value!=='');
    const counts = new Map();
    if(!unit) facts.forEach(({value})=>counts.set(value,(counts.get(value)||0)+1));
    const values=unit?facts.map(x=>x.value).sort((a,b)=>a-b):[];
    return {year,total:group.length,n:facts.length,facts,counts,median:median(values),mean:values.length?values.reduce((a,b)=>a+b,0)/values.length:null,min:values[0],max:values.at(-1)};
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
const geometryMetrics=new Set(['wheel','head','stay','reach','stack']);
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
    <details class="mt-method"><summary>統計口徑與設計參考</summary><p>每個現有車款版本算一筆，不是銷量、市占率或 99spokes 的數值。類別百分比以「有資料」的版本為分母，並列出每年涵蓋率。頭管角度用算術平均；其他數值用中位數，年度明細保留全距。組成以 100% 堆疊面積圖表達，無資料年度留空；獨立類別比例及實測數值保留折線，騎乘類型只採目錄明載分類，未細分的車款仍納入全體。尺寸欄先確認車款有選定尺碼，輪徑有分尺碼時不拿車款通用規格補值；角度範圍不取平均。同款混輪、地域版本或不同配備若在車庫各自列項，會分開統計。標示售價和重量不是現在成交價或統一尺碼實測。${lastYear} 年式的收錄可能尚不完整。</p><a href="https://99spokes.com/en/trends" target="_blank" rel="noopener noreferrer">參考：99spokes Bicycle Design Evolution &amp; Trends ↗</a></details>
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
    const unit=m[4],cohort=m[0]==='motor'?incoming.filter(b=>motorCategories.has(b.category)):incoming;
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
        breakdown=[['電輔登山車 E-MTB',b=>b.category==='emtb'],['都市電輔車 Urban E-Bike',b=>b.category==='urban-ebike']];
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
  function panelHtml(part,i,marker=null) {
    const title=part.title||'電輔車';
    const coverage=part.points.reduce((o,p)=>[o[0]+p.n,o[1]+p.total],[0,0]);
    return `<section class="mt-panel">${part.title?`<h4>${h(part.title)}</h4>`:''}<p class="mt-note mt-panel-coverage">有資料 ${coverage[0]}／收錄 ${coverage[1]} 筆</p>${graph(part.points,part.lines,part.metric,marker,String(i))}${part.metric[0]==='motor'?annualMotorTable(part.points,title):''}</section>`;
  }
  function render() {
    const m=metrics.find(v=>v[0]===c.metric.value),unit=m?.[4];
    container.querySelector('[data-size]').hidden=!!m&&!geometryMetrics.has(m[0]);
    for(const o of c.category.options) o.disabled=m?.[0]==='motor'&&o.value!=='all'&&!motorCategories.has(o.value);
    if(c.category.selectedOptions[0]?.disabled)c.category.value='all';
    const base=rows.filter(b=>(m?.[0]!=='motor'||motorCategories.has(b.category))&&(c.brand.value==='all'||b.brand===c.brand.value)&&(c.category.value==='all'||b.category===c.category.value));
    for(const o of c.usage.options) o.disabled=o.value!=='all'&&!base.some(b=>usage(b)===o.value);
    if(c.usage.selectedOptions[0]?.disabled)c.usage.value='all';
    const cohort=c.usage.value==='all'?base:base.filter(b=>usage(b)===c.usage.value);
    if(!m) {
      panels=[];
      results.innerHTML=topics.map(topic=>{
        const part=buildPanels(topic,cohort);
        return `<section class="mt-topic" id="${sectionId(topic)}"><h3>${h(topicLabel(topic))}</h3>${topic[0]==='motor'?'<p>各品牌年度占比，以有電機資料的配置為分母。</p>':''}${part.groups.map(group=>{const i=panels.length;const panel={...group,metric:topic};panels.push(panel);return panelHtml(panel,i);}).join('')}</section>`;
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
    results.innerHTML=`<header class="mt-chart-head"><div><h3 id="mt-chart-title">${h(topicLabel(m))}</h3><p>${h(read)} · ${unit?(m[0]==='head'?'年度平均':'年度中位數'):showShares?'年度占比':'已確認配置'}</p></div><div class="mt-coverage"><strong>${overall[0]} / ${overall[1]}</strong><span>有資料／收錄版本</span></div></header>
    ${panels.map((part,i)=>panelHtml(part,i,selected)).join("")}
    ${overall[0]?`<p class="mt-note">${note}</p>`:''}
    <div class="mt-years"><label>查看年度明細<select name="detail-year">${points.map(p=>`<option value="${p.year}"${p.year===selected?' selected':''}>${p.year}（${p.n} / ${p.total}）</option>`).join('')}</select></label></div>
    <div class="mt-breakdown"><h4>${selected} 年明細 · ${current.n} / ${current.total} 有資料${current.total?`（${percent(current.n,current.total)}）`:''}</h4>
    ${unit&&current.n?`<p>${m[0]==='head'?'平均值':'中位數'} ${h(fmt(stat(current,m),unit))} · 全距 ${h(fmt(current.min,unit))}–${h(fmt(current.max,unit))}</p>`:!unit&&current.n?`<ul class="mt-breakdown-values">${[...current.counts].sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<li>${h(k)} <b>${showShares?percent(n,current.n):''}</b> <small>${n} 筆</small></li>`).join('')}</ul>`:''}
    ${models.length?`<details class="mt-models"><summary>查看納入的 ${models.length} 個版本</summary><ul>${models.map(({b,value})=>`<li><a href="${h(bikeURL(b.id))}">${h(b.brand)} ${h(b.model)}</a><span>${h(unit?fmt(value,unit):value)}</span></li>`).join('')}</ul></details>`:''}</div>`;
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
