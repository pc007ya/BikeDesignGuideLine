const h = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const years = [2022,2023,2024,2025,2026,2027];
const palette = ['#167bce','#159c87','#8360c8','#d97d22','#b54270','#546d8d','#a57142','#8495a5'];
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
export const metrics = [
 ['frame','車架材質','配備',(b,s,d)=>exclusive(b.frameMaterial||s.frame||d.frame||'',material)],
 ['brakes','煞車形式','配備',(b,s,d)=>exclusive(text(s.brakes,d.brakes),[[/hydraulic\s*(?:disc|brak)|油壓碟/i,'油壓碟煞'],[/mechanical\s*disc|機械碟/i,'機械碟煞'],[/\brim brakes?\b|v-brake|rim caliper|圈煞/i,'圈煞']])],
 ['dropper','升降座管','配備',(b,s,d)=>{const v=text(d.seatpost,s.seatpost);return /\b(?:dropper|transfer|reverb|oneup v[23])\b|升降座管/i.test(v)&&!/\b(?:no|non)\b.{0,10}dropper|compatible|ready/i.test(v)?'有升降座管':/rigid seatpost|fixed seatpost|固定座管|non[- ]dropper|no dropper/i.test(v)?'固定座管':null;}],
 ['udh','UDH 吊耳','配備',(b,s,d)=>{const v=text(s.frame,d.frame,d.derailleurHanger,s.derailleurHanger);return /non[- ]udh|no udh|不支援\s*udh|非\s*udh/i.test(v)?'非 UDH':/\budh\b|universal derailleur hanger/i.test(v)?'UDH':null;}],
 ['groupset','變速品牌','傳動',(b,s,d)=>exclusive(text(s.groupset,d.rearDerailleur),[[/\bShimano\b/i,'Shimano'],[/\bSRAM\b/i,'SRAM'],[/\bCampagnolo\b/i,'Campagnolo'],[/microshift/i,'microSHIFT'],[/\bTRP\b/,'TRP'],[/\bPinion\b/i,'Pinion'],[/\bEnviolo\b/i,'Enviolo']])],
 ['rings','齒盤片數','傳動',(b,s,d)=>{const n=one(text(s.drivetrain,d.drivetrain,s.groupset),/\b([123])\s*[x×]\s*\d{1,2}\b/gi);return n===null?null:n+'×';}],
 ['speeds','後飛輪片數','傳動',(b,s,d)=>{const v=text(d.cassette,s.drivetrain);if(/\b(?:gearbox|igh|internal hub|pinion|enviolo|nexus|alfine)\b/i.test(v))return null;const n=one(v,/\b([5-9]|1[0-4])(?=\s*[- ]?speed\b|\s*速)/gi);const m=one(v,/\b[123]\s*[x×]\s*([5-9]|1[0-4])\b/gi);const a=n||m;return a && !(n&&m&&n!==m)?a+' 片':null;}],
 ['shifting','電子／機械變速','傳動',(b,s,d)=>exclusive(text(s.groupset,s.drivetrain,d.shifters,d.rearDerailleur),[[/\b(?:axs|di2|eps|electronic|electrically shifted|wireless shifting)\b|電子變速/i,'電子'],[/\bmechanical(?: shifting)?\b|cable[- ]actuated|機械變速|拉線變速/i,'機械']])],
 ['drive','鏈條／皮帶','傳動',(b,s,d,size,transmission)=>transmission(b)],
 ['wheel','輪徑配置','幾何與輪胎',wheel],
 ['tire','原配前胎寬','幾何與輪胎',(b,s,d)=>{const v=text(d.tires||s.tires).split(/\brear\s*:|\(rear\)|後輪\s*[：:]/i)[0];if(/clearance|相容/i.test(v))return null;const mm=one(v,/700\s*[x×]\s*(\d{2})(?:\s*(?:c|mm))?\b/gi);const inch=one(v,/(?:29|27\.5|26|24|20)\s*[x×]\s*(\d\.\d{1,2})\b/gi);return mm&&!inch?mm+' mm':inch&&!mm?inch+' 吋':null;}],
 ['fork','前叉品牌','配備',(b,s,d)=>exclusive(text(s.fork,d.fork),[[/\bfox\b/i,'FOX'],[/rock\s*shox/i,'RockShox'],[/suntour/i,'SR Suntour'],[/marzocchi/i,'Marzocchi'],[/manitou/i,'Manitou'],[/dvo/i,'DVO'],[/öhlins|ohlins/i,'Öhlins'],[/\bzeb\b|\blyrik\b|\bpike\b|\brecon\b|\bsid\b/i,'RockShox']].filter(([re,label],i)=>i!==7||!/rock\s*shox/i.test(text(s.fork,d.fork))))],
 ['head','頭管角度','幾何與輪胎',fit('headTubeAngle',50,85),'°'],
 ['rearCenter','後下叉是否隨尺碼變化','幾何與輪胎',rearCenter],
 ['stay','後下叉長度','幾何與輪胎',fit('chainstay',250,700),' mm'],
 ['reach','Reach','幾何與輪胎',fit('reach',250,700),' mm'],
 ['stack','Stack','幾何與輪胎',fit('stack',400,850),' mm'],
 ['weight','標示整車重量','價格與重量',b=>range(b.weightKg,3,70),' kg'],
 ['price','美元標示售價','價格與重量',b=>{const label=String(b.priceDisplay||'').trim();if(/約|換算|converted|approx/i.test(label))return null;const m=label.match(/^(?:US\$|USD\s*\$?|\$)\s*(\d+(?:,\d{3})*(?:\.\d+)?)(?=\s*(?:$|[/(]|USD\b))/i);const n=m?Number(m[1].replace(/,/g,'')):null;return n===b.priceUsd?range(n,0.01,100000):null;},' USD']
];
const median = sorted => sorted.length?(sorted[(sorted.length-1)>>1]+sorted[sorted.length>>1])/2:null;
export function summarize(rows, metric, size='M', transmission=()=>null, lo=2022, hi=2027) {
  const [, , , read, unit]=metric;
  return years.filter(y=>y>=lo&&y<=hi).map(year=>{
    const group=rows.filter(b=>Number(b.year)===year);
    const facts=group.map(b=>({b,value:read(b,b.summarySpecs||{},b.detailedSpecs||{},size,transmission)})).filter(x=>x.value!==null&&x.value!=='');
    const counts = new Map();
    if(!unit) facts.forEach(({value})=>counts.set(value,(counts.get(value)||0)+1));
    const values=unit?facts.map(x=>x.value).sort((a,b)=>a-b):[];
    return {year,total:group.length,n:facts.length,facts,counts,median:median(values),min:values[0],max:values.at(-1)};
  });
}
const fmt=(v,unit)=>v==null?'—':new Intl.NumberFormat('zh-TW',{maximumFractionDigits:unit==='°'||unit===' kg'?2:1}).format(v)+(unit||'');
const pct=(n,d)=>d?100*n/d:0;
const percent=(n,d)=>fmt(pct(n,d),'%');
const option=(id,label)=>`<option value="${h(id)}">${h(label)}</option>`;
function graph(points,legend,metric,selected) {
  const unit=metric[4],W=720,H=258,left=94,right=21,top=13,bottom=34;
  const x=i=>left+(W-left-right)*(i+.5)/points.length;
  const nums=points.flatMap(p=>p.n?[p.min,p.max]:[]).filter(Number.isFinite);
  const step=unit==='°'?1:unit===' kg'?1:unit===' USD'?500:10;
  const low=unit&&nums.length?Math.floor((Math.min(...nums)-step*.25)/step)*step:0;
  const high=unit&&nums.length?Math.ceil((Math.max(...nums)+step*.25)/step)*step:100;
  const y=v=>H-bottom-(v-low)/(high-low)*(H-top-bottom);
  const bars=Math.min(76,(W-left-right)/points.length*.61);
  const axis=Array.from({length:5},(_,i)=>{
    const v=low+(high-low)*i/4;
    return `<path d="M${left} ${y(v)}H${W-right}" stroke="#d8e1eb"/><text x="${left-8}" y="${y(v)+4}" text-anchor="end">${h(fmt(v,unit===' USD'?'':unit||'%'))}</text>`;
  }).join('');
  const segments=unit?points.map((p,i)=>i&&p.n&&points[i-1].n?`<path d="M${x(i-1)} ${y(points[i-1].median)}L${x(i)} ${y(p.median)}" fill="none" stroke="#167bce" stroke-width="3"/>`:'').join(''):'';
  const glyphs=points.map((p,i)=>{
    if (!p.n) return `<text x="${x(i)}" y="${H-bottom-8}" text-anchor="middle">—</text>`;
    if(unit) return `<path d="M${x(i)} ${y(p.min)}V${y(p.max)} M${x(i)-6} ${y(p.min)}h12 M${x(i)-6} ${y(p.max)}h12" stroke="#6792bb" stroke-width="2"/><circle cx="${x(i)}" cy="${y(p.median)}" r="5.5" fill="#167bce" stroke="white" stroke-width="2"><title>${p.year}｜中位數 ${h(fmt(p.median,unit))}，n=${p.n}</title></circle>`;
    let running=0;
    return legend.map(([label,color])=>{
      const count=p.counts.get(label)||0,start=pct(running,p.n);running+=count;
      return count?`<rect x="${x(i)-bars/2}" y="${y(pct(running,p.n))}" width="${bars}" height="${y(start)-y(pct(running,p.n))}" fill="${color}"><title>${p.year}｜${h(label)}：${count}/${p.n}（${percent(count,p.n)}）</title></rect>`:'';
    }).join('');
  }).join('');
  return `<svg class="mt-chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${h(metric[1])}年度趨勢">${points.map((p,i)=>p.year===selected?`<rect x="${x(i)-bars*.64}" y="${top}" width="${bars*1.28}" height="${H-top-bottom+24}" rx="8" fill="#eaf3fc"/>`:'').join('')}${axis}${segments}${glyphs}${points.map((p,i)=>`<text x="${x(i)}" y="${H-9}" text-anchor="middle">${p.year}</text>`).join('')}</svg>`;
}
const geometryMetrics=new Set(['wheel','head','stay','reach','stack']);
export function mount(container,{rows,categories,category,transmission,listURL,bikeURL}) {
  const brands=[...new Set(rows.map(b=>b.brand).filter(Boolean))].sort();
  const sizes=[...new Set(rows.flatMap(b=>Object.keys(b.geometry||{}).map(k=>k.trim().toUpperCase())))].sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}));
  const groups=[...new Set(metrics.map(m=>m[2]))];
  const query=new URL(location.href).searchParams;
  container.innerHTML=`<div class="mt-wrap">
    <div class="mt-title"><div><div class="section-kicker">MARKET REFERENCE · 2022–2027</div><h2>市售車款趨勢</h2></div><a class="btn-secondary" href="${h(listURL)}">← 車款列表</a></div>
    <form class="mt-filters surface" aria-label="趨勢篩選">
      <label class="mt-metric">分析項目<select name="metric">${groups.map(g=>`<optgroup label="${g}">${metrics.filter(m=>m[2]===g).map(m=>option(m[0],m[1])).join('')}</optgroup>`).join('')}</select></label>
      <label>車種<select name="category">${categories.map(c=>option(c.id,c.id==='all'?'全部車種':c.label)).join('')}</select></label>
      <label>品牌<select name="brand">${option('all','全部品牌')}${brands.map(b=>option(b,b)).join('')}</select></label>
      <label>起始年<select name="lo">${years.map(y=>option(y,y)).join('')}</select></label>
      <label>結束年<select name="hi">${years.map(y=>option(y,y)).join('')}</select></label>
      <label data-size>尺碼<select name="size">${sizes.map(k=>option(k,k)).join('')}</select></label>
    </form>
    <section class="mt-result surface" aria-labelledby="mt-chart-title"></section>
    <details class="mt-method"><summary>統計口徑與設計參考</summary><p>每個現有車款版本算一筆，不是銷量、市占率或 99spokes 的數值。類別百分比以「有資料」的版本為分母，並列出每年涵蓋率。數值用中位數和全距；尺寸欄先確認車款有選定尺碼，輪徑有分尺碼時不拿車款通用規格補值；角度範圍不取平均。同款混輪、地域版本或不同配備若在車庫各自列項，會分開統計。標示售價和重量不是現在成交價或統一尺碼實測。2027 仍在收錄中。</p><a href="https://99spokes.com/en/trends" target="_blank" rel="noopener noreferrer">參考：99spokes Bicycle Design Evolution &amp; Trends ↗</a></details>
  </div>`;
  const form=container.querySelector('form'), results=container.querySelector('.mt-result');
  const c=form.elements;
  function set(name,value,fallback){c[name].value=value??fallback;if(!c[name].value)c[name].value=fallback;}
  set('metric',query.get('metric'),'frame');set('brand',query.get('brand'),'all');
  set('category',query.get('category'),category||'all');
  set('size',query.get('size'),sizes.includes('M')?'M':sizes[0]);
  set('lo',query.get('from'),'2022');set('hi',query.get('to'),'2027');
  if(+c.lo.value>+c.hi.value)c.hi.value=c.lo.value;
  let selected=null;
  function render() {
    const m=metrics.find(v=>v[0]===c.metric.value),unit=m[4];
    container.querySelector('[data-size]').hidden=!geometryMetrics.has(m[0]);
    const cohort=rows.filter(b=>(c.brand.value==='all'||b.brand===c.brand.value)&&(c.category.value==='all'||b.category===c.category.value));
    const points=summarize(cohort,m,c.size.value,transmission,+c.lo.value,+c.hi.value);
    const overall = points.reduce((o,p)=>[o[0]+p.n,o[1]+p.total],[0,0]);
    if(!points.some(p=>p.year===selected))selected=(points.filter(p=>p.n).at(-1)||points.at(-1)).year;
    const current=points.find(p=>p.year===selected);
    const counts=new Map();points.forEach(p=>p.counts.forEach((n,k)=>counts.set(k,(counts.get(k)||0)+n)));
    const ordered=[...counts].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0],undefined,{numeric:true}));
    const colors=ordered.map(([label],i)=>[label,palette[i]||`hsl(${(i*137.508)%360} 49% ${i%2?37:58}%)`]);
    const read=m[0]==='rearCenter'?'以每台車已公布的尺碼資料判讀':geometryMetrics.has(m[0])?`${c.size.value} 碼`:unit?'以有資料的版本計算':'以有資料的版本為分母';
    const enough=points.filter(p=>p.n>=5&&p.n/p.total>=.5);
    const first=enough[0],last=enough.at(-1),common=ordered[0]?.[0];
    const delta=first&&last&&first!==last?(unit?last.median-first.median:pct(last.counts.get(common)||0,last.n)-pct(first.counts.get(common)||0,first.n)):null;
    const note=delta!==null?`收錄樣本對照（每年至少 5 筆且涵蓋率至少 50%）：${first.year} → ${last.year}${unit?' 中位數':`「${h(common)}」占比`}${Math.abs(delta)<1e-9?'持平':` ${delta>0?'增加':'減少'} ${h(fmt(Math.abs(delta),unit||' 個百分點'))}`}。各年收錄車系及配置可能不同，差值不是同車系的設計變化。`:'符合樣本與涵蓋率門檻的年份不足，先看各年數字，不下趨勢結論。';
    const models=current.facts.slice().sort((a,b)=>`${a.b.brand} ${a.b.model}`.localeCompare(`${b.b.brand} ${b.b.model}`));
    results.innerHTML=`<header class="mt-chart-head"><div><h3 id="mt-chart-title">${h(m[1])}</h3><p>${h(read)} · ${unit?'中位數／最小至最大':'年度配備占比'}</p></div><div class="mt-coverage"><strong>${overall[0]} / ${overall[1]}</strong><span>有資料／收錄版本</span></div></header>
    ${overall[0]?graph(points,colors,m,selected):'<p class="mt-empty">這組篩選沒有可用資料。試試其他車種、品牌或尺碼。</p>'}
    ${colors.length?`<ul class="mt-legend">${colors.map(([a,b])=>`<li><i style="--mt-key:${b}"></i>${h(a)}</li>`).join('')}</ul>`:''}
    ${overall[0]?`<p class="mt-note">${note}</p>`:''}
    <div class="mt-years" aria-label="查看指定年度">${points.map(p=>`<button type="button" data-year="${p.year}" aria-pressed="${p.year===selected}"><b>${p.year}</b><span>${p.n} / ${p.total}</span></button>`).join('')}</div>
    <div class="mt-breakdown"><h4>${selected} 年明細 · ${current.n} / ${current.total} 有資料${current.total?`（${percent(current.n,current.total)}）`:''}</h4>
    ${unit&&current.n?`<p>中位數 ${h(fmt(current.median,unit))} · 全距 ${h(fmt(current.min,unit))}–${h(fmt(current.max,unit))}</p>`:!unit&&current.n?`<ul class="mt-breakdown-values">${[...current.counts].sort((a,b)=>b[1]-a[1]).map(([k,n])=>`<li>${h(k)} <b>${percent(n,current.n)}</b> <small>${n} 筆</small></li>`).join('')}</ul>`:''}
    ${models.length?`<details class="mt-models"><summary>查看納入的 ${models.length} 個版本</summary><ul>${models.map(({b,value})=>`<li><a href="${h(bikeURL(b.id))}">${h(b.brand)} ${h(b.model)}</a><span>${h(unit?fmt(value,unit):value)}</span></li>`).join('')}</ul></details>`:''}</div>`;
  }
  form.addEventListener('submit',e=>e.preventDefault());
  form.addEventListener('change',e=>{
    if(+c.lo.value>+c.hi.value) (e.target===c.lo?c.hi:c.lo).value=e.target.value;
    const u=new URL(location.href);
    for(const [k,v] of [['metric',c.metric],['category',c.category],['brand',c.brand],['from',c.lo],['to',c.hi],['size',c.size]])if(v.value)u.searchParams.set(k,v.value);
    history.replaceState(history.state,'',u);
    render();
  });
  results.addEventListener('click',e=>{
    const year=e.target.closest('[data-year]')?.dataset.year;
    if(!year)return;
    selected=+year;render();results.querySelector(`[data-year="${selected}"]`)?.focus({preventScroll:true});
  });
  render();
}
