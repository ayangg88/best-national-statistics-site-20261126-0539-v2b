(() => {
 const main=document.querySelector('#content');
 let sortKey='name',sortAsc=true;
 const route=()=>location.hash.slice(1)||'/';
 function render(){
  window.__shotReady=false;
  const path=route();
  const view=VIEWS[path]||VIEWS['/'];
  main.innerHTML=view();
  if(path==='/economy') bindEconomy();
  if(path==='/explorer') bindExplorer();
  window.scrollTo(0,0);
  requestAnimationFrame(()=>{window.__shotReady=true;});
 }
 function bindEconomy(){
  const select=document.querySelector('#economy-year');
  const headline=document.querySelector('#economy-headline');
  const perCapita=document.querySelector('#capita-headline');
  function update(){const i=YEARS.indexOf(Number(select.value));headline.innerHTML=`In ${YEARS[i]}, GDP grew <span class="headline-num">${SERIES.growth.values[i]}%</span> · nominal output <span class="headline-num">$${SERIES.gdp.values[i]}tn</span>`;perCapita.textContent=`$${SERIES.capita.values[i].toLocaleString('en-US')}`;}
  select.addEventListener('change',update);update();
 }
 function bindExplorer(){
  const region=document.querySelector('#region-select'),year=document.querySelector('#explorer-year'),indicator=document.querySelector('#indicator-select'),search=document.querySelector('#province-search'),body=document.querySelector('#province-body');
  const keyLabel={population:'population',poverty:'poverty',unemployment:'unemployment',hdi:'HDI'};
  const nationalMap={population:'population',poverty:'poverty',unemployment:'unemployment',hdi:'hdi'};
  let shown=[];
  function update(){
   const y=Number(year.value),key=indicator.value,group=region.value;
   document.querySelector('#selection-summary').textContent=`Showing ${keyLabel[key]} in ${y} for ${group==='all'?'all 38 provinces':group}.`;
   const scoped=PROVINCES.filter(p=>(group==='all'||p.island===group)&&p.name.toLowerCase().includes(search.value.trim().toLowerCase()));
   const sorted=scoped.slice().sort((a,b)=>{const av=a[sortKey],bv=b[sortKey];return (typeof av==='number'?av-bv:String(av).localeCompare(String(bv)))*(sortAsc?1:-1);});shown=sorted;
   body.innerHTML=shown.map(p=>`<tr><td>${p.name}</td><td>${fmt(p.population,p.population<1?2:1)}</td><td>${fmt(p.poverty,1)}%</td><td>${fmt(p.hdi,1)}</td><td>${p.island}</td></tr>`).join('');
   document.querySelector('#table-count').textContent=`${shown.length} of 38 provinces · BPS 2024 snapshot`;
   const chart=document.querySelector('#explorer-chart'),note=document.querySelector('#chart-note');
   const national=SERIES[nationalMap[key]],i=YEARS.indexOf(y),unit=key==='population'?'m':key==='hdi'?'':'%';
   if(y<2024){chart.innerHTML=figure(`${national.label}, national series · ${y} selected`,lineChart(national.values,YEARS,{unit,focusIndex:i,annotation:`${y}: ${national.values[i]}${unit}`,label:national.label}),'BPS / World Bank as listed');note.textContent='Provincial figures in this dataset are 2024 estimates. The chart shows the national series for earlier years; select 2024 for the provincial comparison.';}
   else if(key==='unemployment'){chart.innerHTML=figure(`Unemployment · ${y} selected`,lineChart(national.values,YEARS,{unit:'%',focusIndex:i,annotation:`National rate in ${y}: ${national.values[i]}%`,label:'National unemployment'}),'BPS Sakernas, August');note.textContent='Provincial unemployment figures are not in the supplied dataset; the chart is the national series for all island groups.';}
   else {const vals=sorted.slice().sort((a,b)=>b[key]-a[key]).slice(0,group==='all'?10:Math.min(12,sorted.length));const names=vals.map(p=>p.name),nums=vals.map(p=>p[key]);chart.innerHTML=vals.length?figure(`${keyLabel[key]} · ${group==='all'?'largest provincial values':group} · 2024`,barChart(nums,names,{unit:key==='population'?'m':'',horizontal:true,label:`${keyLabel[key]} by province`}),'BPS 2024 estimates'):'';note.textContent=`Showing ${vals.length} ${vals.length===1?'province':'provinces'} from the selected island group. Provincial figures are 2024 estimates.`;}
  }
  document.querySelectorAll('[data-sort]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.sort;if(sortKey===key)sortAsc=!sortAsc;else{sortKey=key;sortAsc=true;}update();}));
  [region,year,indicator].forEach(el=>el.addEventListener('change',update));search.addEventListener('input',update);
  document.querySelector('#download-csv').addEventListener('click',()=>{const rows=[['Province','Population (millions)','Poverty (%)','HDI','Island group'],...shown.map(p=>[p.name,p.population,p.poverty,p.hdi,p.island])];const csv=rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\r\n');const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download='danusa-provinces-2024.csv';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);});
  update();
 }
 window.addEventListener('hashchange',render);render();
})();
