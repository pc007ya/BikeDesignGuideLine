/* Facts-only facets shared by browsing and tests. */
window.BIKE_MARKET_FILTERS=(()=>{
 const clean=v=>String(v??'').trim();
 const brandList=['Avinox','Bosch','Fazua','GIANT SyncDrive','MAHLE','Shimano','Specialized','TQ','Yamaha','Bafang','SRAM','Brose','Aventon','Hyena','Pinion','Suntour','FSA'];
 const tires=(v)=>{
  const size=[];
  for(const [re,label] of [[/\b700\s*[cC]?\b/,'700C'],[/\b650\s*[bB]?\b/,'650B'],[/\b29(?:["”]|\s*(?:in|inch)|\s*[x×]|\b)/i,'29 吋'],[/\b27\.5\b/,'27.5 吋'],[/\b26(?:["”]|\s*(?:in|inch)|\s*[x×]|\b)/i,'26 吋'],[/\b24(?:["”]|\s*(?:in|inch)|\s*[x×])/i,'24 吋'],[/\b20(?:["”]|\s*(?:in|inch)|\s*[x×])/i,'20 吋']])if(re.test(v))size.push(label);
  return size;
 };
 const materials=s=>[/\b(carbon|composite|fact\b|oclv|cf\d|c:68)\b/i.test(s)?'碳纖':null,/\b(alumini?um|alloy|ALUXX|alum|alpha aluminum)\b/i.test(s)?'鋁合金':null,/\b(?:steel|chromoly|crmo|cr-mo)\b/i.test(s)?'鋼':null,/\btitanium\b/i.test(s)?'鈦':null].filter(Boolean);
 const materialsWheel=(part,spec)=>{const tags=materials(part);return tags.length?tags:materials(spec);};
 // The motor location, hub gearing and speed count do not identify the final drive.
 const transmissionOptions=['鏈條 Chain','皮帶 Belt'];
 const part=v=>{const s=clean(v);return /^(?:[-—–]+|n\s*\/?\s*a|none|unknown|not (?:listed|available|specified|applicable|published)|未(?:查得|公布|公開|標示|提供|確認|知)|無)(?:$|[\s：:（(])/i.test(s)?'':s;};
 const isBelt=s=>/\bbelt\b|皮帶|\bgates\s+(?:carbon drive|cd[xcn]|sidetrack)\b/i.test(s);
 const isChain=s=>/\bchain\b|鏈條/i.test(s);
 function transmission(s,d){
  const chainPart=part(d.chain||s.chain),beltPart=part(d.belt||s.belt);
  const descriptions=[s.drivetrain,d.drivetrain,s.groupset].map(part);
  const hasBelt=!!beltPart||[chainPart,...descriptions].some(isBelt);
  // Some source sheets store the belt model in the Chain column; do not count those as chains.
  const hasChain=(!!chainPart&&!isBelt(chainPart)&&!/\bgates\b/i.test(chainPart))||[chainPart,...descriptions].some(isChain);
  return hasBelt===hasChain?null:transmissionOptions[hasBelt?1:0];
 }
 const cache=new WeakMap();
 const specs=b=>{
  if(cache.has(b))return cache.get(b);
  const s=b.summarySpecs||{},d=b.detailedSpecs||{};
  const motor=clean(s.motor||d.motor),e=b.electric===true||b.electric!==false&&(b.category==='emtb'||b.category==='urban-ebike'||!!motor&&!/^(?:—|-|無\b|none|n\/a|未查得|未公布|not applicable)$/i.test(motor));
  let motorNames=b.motorBrand?[b.motorBrand]:e?brandList.filter(x=>motor.toLowerCase().includes(x.toLowerCase())):[];
  if(e&&!motorNames.length&&/syncdrive/i.test(motor))motorNames=['GIANT SyncDrive'];
  let drive=b.driveType?b.driveType:!e?null:/hub|rear wheel/i.test(motor)?'花鼓馬達':/mid.?drive|crank motor|performance line|\btq\b|syncdrive|fazua ride|avinox|shimano (?:ep|steps)|aventon ultro|specialized (?:sl|2\.|3\.)|sram powertrain|bosch.*(?:cx|sx)/i.test(motor)?'中置馬達':null;
  const result={electric:e?'電輔':'非電輔',drive,transmission:transmission(s,d),motorNames,wheels:[...new Set([...Object.values(b.geometry||{}).flatMap(g=>tires(clean(g.wheels))),...tires(clean(s.wheelSize)),...tires(clean(d.tires))])],wheelMat:b.wheelMaterial?[b.wheelMaterial]:materialsWheel(clean(d.rims),clean(s.wheels)),frame:b.frameMaterial?[b.frameMaterial]:materials(clean(s.frame||d.frame)),audience:b.audience?[b.audience]:[]};
  cache.set(b,result);return result;
 };
 const groups=[
  {key:'brand',label:'Brand 品牌'},
  {key:'price',label:'Price 價格'},
  {key:'fit',label:'身高 / 幾何'},
  {key:'electric',label:'電輔 / 馬達'},
  {key:'equipment',label:'輪組 / 材質'},
  {key:'transmission',label:'鏈條 / 皮帶'}
 ];
 const facetNames={brand:'品牌',electric:'電輔類型',drive:'驅動形式',transmission:'傳動方式',motorNames:'馬達廠牌',wheels:'輪徑',wheelMat:'輪組材質',frame:'車架材質',audience:'適用族群'};
 const fieldsByGroup={brand:['brand'],electric:['electric','drive','motorNames'],equipment:['wheels','wheelMat','frame','audience'],transmission:['transmission']};
 const fieldSet={price:['priceMin','priceMax'],fit:['height','stackMin','stackMax','reachMin','reachMax']};
 const first=v=>typeof v==='number'&&Number.isFinite(v);
 const value=(f,k)=>f[k]===null||f[k]===undefined||f[k]===''?null:Number(f[k]);
 const inR=(n,l,u)=>l===null&&u===null || first(n)&&(l===null||n>=l)&&(u===null||n<=u);
 const values=(b,k)=>k==='brand'?[b.brand]:[specs(b)[k]].flat().filter(Boolean);
 const active=(f,group)=>(fieldsByGroup[group]||[]).reduce((n,k)=>n+(f[k]?.length||0),0)+(fieldSet[group]||[]).reduce((n,k)=>n+(value(f,k)!==null?1:0),0);
 // Only audited year-specific ProductGroup offers may fill an empty USD field.
 // All variants agreed on the same amount. This is neither live stock nor launch MSRP.
 const historicalOffers=new Map([
  ['2023-cannondale-supersix-evo-4',{year:2023,model:'SuperSix EVO 4',sku:'C11602U',amount:3699,
   url:'https://www.cannondale.com/en-us/bikes/road/race/supersix-evo/supersix-evo-4/2023'}],
  ['2024-cannondale-scalpel-lab71',{year:2024,model:'Scalpel LAB71',sku:'C24103U',amount:14000,
   url:'https://www.cannondale.com/en-us/bikes/mountain/cross-country/scalpel/scalpel-lab71/2024'}]
 ]);
 // Match the whole native quote, not a number inside a conversion, range or second USD price.
 const usdLabel=/^(?:US\$|USD\s*\$?|\$)\s*((?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?)(?:（美國(?:官網|上市|原廠，\d{4}-\d{2}-\d{2})）)?$/;
 function usdQuote(b){
  const label=clean(b.priceDisplay);
  const offer=historicalOffers.get(b.id);
  if(offer && label.includes('歷史')){
   if(b.brand!=='Cannondale'||b.year!==offer.year||b.model!==offer.model||b.sku!==offer.sku||
      b.archiveStatus!=='verified'||b.market!=='US'||b.brandUrl!==offer.url||b.yearSourceUrl!==offer.url||
      label!=='USD '+offer.amount.toLocaleString('en-US')+'（原廠歷史頁 Offer）'||
      (b.priceUsd!=null && b.priceUsd!==offer.amount))return null;
   return {amount:offer.amount,status:'historical'};
  }
  if(!first(b.priceUsd)||b.priceUsd<=0)return null;
  const parts=label.replace(/（上市價?）$/,'').split(/\s*\/\s*/);
  const match=usdLabel.exec(parts.shift());
  if(!match||Number(match[1].replace(/,/g,''))!==b.priceUsd)return null;
  if(label.startsWith('$')&&b.market&&!/^(?:US|USD|美國)$/i.test(b.market))return null;
  // Other explicitly priced markets may coexist with one matching USD price.
  if(!parts.every(p=>/^(?:(?:EUR\s*)?€|(?:GBP\s*)?£)\s*(?:\d{1,3}(?:,\d{3})+|\d+)(?:\.\d{1,2})?$/.test(p)))return null;
  return {amount:b.priceUsd,status:label.includes('上市')?'launch':'listed'};
 }
 const usdAmount=b=>usdQuote(b)?.amount??null;
 function compareUsd(a,b,descending=false){
  const x=usdAmount(a),y=usdAmount(b);
  if(x===null||y===null)return Number(x===null)-Number(y===null);
  return descending?y-x:x-y;
 }

 function match(b,f,omit=''){
  for(const k of Object.keys(facetNames)){
   if(k===omit||!f[k]?.length)continue;
   if(!values(b,k).some(v=>f[k].includes(v)))return false;
  }
  const p1=value(f,'priceMin'),p2=value(f,'priceMax');
  if((p1!==null||p2!==null)&&!inR(usdAmount(b),p1,p2))return false;
  return !active(f,'fit') || matchingSizes(b,f).length>0;
 }
 function inHeightRange(hr,h){
  if(!Array.isArray(hr)||hr.length!==2)return false;
  const [lo,hi]=hr;
  if(lo!==null&&!first(lo)||hi!==null&&!first(hi)||lo===null&&hi===null)return false;
  return (lo===null||h>=lo)&&(hi===null||h<=hi);
 }
 function matchingSizes(b,f){
  const h=value(f,'height'),s1=value(f,'stackMin'),s2=value(f,'stackMax'),r1=value(f,'reachMin'),r2=value(f,'reachMax');
  const sizes=new Set([...Object.keys(b.geometry||{}),...Object.keys(b.fitRangesCm||{})]);
  return [...sizes].filter(k=>{
   const g=b.geometry?.[k]||{},hr=b.fitRangesCm?.[k];
   return (h===null||inHeightRange(hr,h))&&inR(g.stack,s1,s2)&&inR(g.reach,r1,r2);
  });
 }
 function counts(rows,f,k){
  const map=new Map((k==='transmission'?transmissionOptions:(f[k]||[])).map(v=>[v,0]));
  for(const b of rows){
   for(const v of values(b,k))if(!map.has(v))map.set(v,0);
   if(match(b,f,k))for(const v of values(b,k))map.set(v,(map.get(v)||0)+1);
  }
  if(k==='transmission')return [...map.entries()];
  return [...map.entries()].sort(([a],[b])=>a.localeCompare(b,undefined,{numeric:true}));
 }
 function histogram(a,n=14,buckets=null){
  const p=a.filter(first),lo=Math.min(...p),hi=Math.max(...p),b=Array(n).fill(0);
  if(!p.length)return {lo:0,hi:0,b,total:0};
  for(const x of p){
   const index=Math.min(n-1,Math.floor(n*(x-lo)/Math.max(1,hi-lo)));
   b[index]++;
   if(buckets)(buckets[index]??=[]).push(x);
  }
  return {lo,hi,b,total:p.length};
 }
 return {facts:specs,groups,facetNames,fieldsByGroup,fieldSet,match,active,counts,histogram,usdQuote,usdAmount,compareUsd,matchingSizes};
})();
