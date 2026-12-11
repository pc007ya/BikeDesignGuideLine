/* Exact, manufacturer-verified final-drive specs for records with missing or partial data. */
(()=>{
 const amflow='https://www.amflowbikes.com/ue-carbon/specs';
 const canyon='https://media-centre.canyon.com/en-INT/217329-canyon-s-new-precede-on-al-intelligently-democratises-e-city-bike-performance/';
 const cube='https://file.cube.eu/azwesc1xfg246/media/2d/ba/c0/1709564955/CUBE_Pressrelease_EditorHybrid_EN.pdf';
 const al7={drivetrain:'Gates Belt Drive / Enviolo',source:canyon};
 const verified={
  '2027-amflow-ue-carbon':{drivetrain:'Avinox eGlide T chain / TRP 10 速',chain:'Avinox eGlide T, 114T',groupset:'TRP E.A.S.I. 10 速',source:amflow},
  '2027-amflow-ue-carbon-pro':{drivetrain:'Gates CDX Belt Drive / 3 速內變速',belt:'Gates CDX 111T',groupset:'Amflow 電控 3 速內變速花鼓',source:amflow},
  '2022-canyon-precede-on-al-7':al7,
  '2022-canyon-precede-on-al-7-st':al7,
  '2024-cube-editor-hybrid-slt-400x':{drivetrain:'Gates Belt Drive / Shimano Alfine 11 速',source:cube}
 };
 for(const bike of window.BIKE_GUIDE_DATA.marketBikes){
  if(!Object.hasOwn(verified,bike.id))continue;
  const {drivetrain,chain,belt,groupset,source}=verified[bike.id];
  bike.summarySpecs.drivetrain=drivetrain;
  if(groupset)bike.summarySpecs.groupset=groupset;
  if(chain)bike.detailedSpecs.chain=chain;
  if(belt)bike.detailedSpecs.belt=belt;
  bike.sourceUrls=[...new Set([...(bike.sourceUrls||[]),source])];
 }
})();
