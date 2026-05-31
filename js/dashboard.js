// ══ DATA ══
const C=[
  {name:"Carapicuíba",pop:"393K",idh:0.749,area:35, score:45,region:"Grande SP",  verde:4, flood:78,infra:50,saude:42,edu:47},
  {name:"Diadema",    pop:"420K",idh:0.757,area:31, score:49,region:"Grande SP",  verde:5, flood:72,infra:55,saude:45,edu:51},
  {name:"Mauá",       pop:"468K",idh:0.766,area:62, score:52,region:"Grande SP",  verde:6, flood:64,infra:58,saude:48,edu:54},
  {name:"Guarulhos",  pop:"1.4M",idh:0.763,area:319,score:54,region:"Grande SP",  verde:8, flood:55,infra:61,saude:49,edu:55},
  {name:"Osasco",     pop:"696K",idh:0.776,area:65, score:58,region:"Grande SP",  verde:7, flood:61,infra:65,saude:54,edu:60},
  {name:"São Paulo",  pop:"12.3M",idh:0.805,area:1521,score:61,region:"Grande SP",verde:12,flood:68,infra:72,saude:58,edu:65},
  {name:"São Bernardo",pop:"844K",idh:0.805,area:409,score:66,region:"Grande SP", verde:14,flood:48,infra:70,saude:63,edu:68},
  {name:"Santo André",pop:"720K",idh:0.815,area:175,score:71,region:"Grande SP",  verde:16,flood:44,infra:74,saude:68,edu:73},
  {name:"Piracicaba", pop:"406K",idh:0.785,area:1378,score:68,region:"Interior",  verde:19,flood:35,infra:71,saude:66,edu:70},
  {name:"Campinas",   pop:"1.2M",idh:0.805,area:795,score:69,region:"Interior",   verde:18,flood:40,infra:78,saude:72,edu:74},
  {name:"Sorocaba",   pop:"694K",idh:0.798,area:449,score:70,region:"Interior",   verde:20,flood:38,infra:73,saude:67,edu:72},
  {name:"Bauru",      pop:"374K",idh:0.801,area:667,score:72,region:"Interior",   verde:21,flood:30,infra:75,saude:71,edu:73},
  {name:"Ribeirão Preto",pop:"718K",idh:0.800,area:650,score:73,region:"Interior",verde:22,flood:32,infra:76,saude:78,edu:75},
  {name:"S.J. dos Campos",pop:"729K",idh:0.807,area:1099,score:75,region:"Vale/Litoral",verde:25,flood:28,infra:80,saude:74,edu:77},
  {name:"Santos",     pop:"433K",idh:0.840,area:280,score:78,region:"Vale/Litoral",verde:28,flood:52,infra:82,saude:80,edu:79},
];

const REGS={
  "Grande SP":  {color:'#f87171',n:8},
  "Interior":   {color:'#fbbf24',n:5},
  "Vale/Litoral":{color:'#34d399',n:2},
};

// ══ HELPERS ══
const sc=s=>s>=70?'var(--green)':s>=55?'var(--amber)':'var(--red)';
const sb=s=>s>=70?'bh':s>=55?'bm':'bl';
const sl=s=>s>=70?'BOM':s>=55?'MÉDIO':'CRÍTICO';
const avg=(arr,k)=>Math.round(arr.reduce((a,c)=>a+c[k],0)/arr.length);
const rcities=r=>C.filter(c=>c.region===r);
const rscore=r=>{const cs=rcities(r);return avg(cs,'score');}

// ══ STATE ══
let curLevel='estado',curRegion=null,curCity=null;

// ══ NAV ══
function goEstado(){
  curLevel='estado'; curRegion=null; curCity=null;
  show('lvl-estado'); updateBC(); renderSidebar();
}
function goRegion(name){
  curLevel='regiao'; curRegion=name;
  show('lvl-regiao'); updateBC(); renderRegion(name); renderSidebar();
}
function goCity(name){
  const city=C.find(c=>c.name===name); if(!city)return;
  curLevel='cidade'; curRegion=city.region; curCity=name;
  show('lvl-cidade'); updateBC(); renderCity(city); renderSidebar();
}
function show(id){
  document.querySelectorAll('.lvl').forEach(l=>l.classList.remove('on'));
  document.getElementById(id).classList.add('on');
  document.getElementById('content').scrollTop=0;
}
function updateBC(){
  const b0=document.getElementById('bc0'),b1=document.getElementById('bc1'),b2=document.getElementById('bc2');
  const s1=document.getElementById('bcs1'),s2=document.getElementById('bcs2');
  b0.classList.toggle('on',curLevel==='estado');
  if(curRegion){b1.textContent=curRegion;b1.style.display='inline';s1.style.display='inline';b1.classList.toggle('on',curLevel==='regiao');}
  else{b1.style.display='none';s1.style.display='none';}
  if(curCity){b2.textContent=curCity;b2.style.display='inline';s2.style.display='inline';b2.classList.add('on');}
  else{b2.style.display='none';s2.style.display='none';}
}

// ══ SIDEBAR ══
function renderSidebar(filter=''){
  const f=filter.toLowerCase();
  let html='';
  // regions
  html+='<div class="sb-section-title">REGIÕES</div>';
  Object.entries(REGS).forEach(([name,r])=>{
    if(f && !name.toLowerCase().includes(f))return;
    const s=rscore(name);
    html+=`<div class="sb-item ${curRegion===name&&curLevel==='regiao'?'on':''}" onclick="goRegion('${name}')">
      <span>${name}</span><span class="sb-badge ${sb(s)}">${s}</span></div>`;
  });
  html+='<div class="sb-divider"></div><div class="sb-section-title">MUNICÍPIOS</div>';
  [...C].sort((a,b)=>a.score-b.score).forEach(c=>{
    if(f && !c.name.toLowerCase().includes(f))return;
    html+=`<div class="sb-item ${curCity===c.name?'on':''}" onclick="goCity('${c.name}')">
      <span style="font-size:11px">${c.name}</span><span class="sb-badge ${sb(c.score)}">${c.score}</span></div>`;
  });
  document.getElementById('sb-list').innerHTML=html;
}
function filterSidebar(v){renderSidebar(v);}

// ══ RENDER ESTADO ══
function renderEstado(){
  // region cards
  document.getElementById('rgrid').innerHTML=Object.entries(REGS).map(([name,r])=>{
    const cs=rcities(name),s=rscore(name),f=avg(cs,'flood'),v=avg(cs,'verde');
    return `<div class="rcard" style="--rc:${r.color}" onclick="goRegion('${name}')">
      <div class="rc-name" style="color:${r.color}">${name}</div>
      <div class="rc-desc">${cs.length} municípios</div>
      <div class="rc-score-row"><div class="rc-sc" style="color:${r.color}">${s}</div><div class="rc-bdg ${sb(s)}">${sl(s)}</div></div>
      <div class="rc-bar"><div class="rc-bfill" style="width:${s}%;background:${r.color}"></div></div>
      <div class="rc-stats">
        <div class="rc-stat"><div class="rsv" style="color:${f>60?'var(--red)':'var(--amber)'}">${f}%</div><div class="rsl">ENCHENTE</div></div>
        <div class="rc-stat"><div class="rsv" style="color:${v<10?'var(--red)':'var(--green)'}">${v}%</div><div class="rsl">VERDE</div></div>
        <div class="rc-stat"><div class="rsv" style="color:var(--cyan)">${cs.length}</div><div class="rsl">MUN.</div></div>
      </div></div>`;
  }).join('');

  // ranking
  document.getElementById('ranking-chart').innerHTML=[...C].sort((a,b)=>b.score-a.score).map(c=>`
    <div class="brow">
      <div class="blabel">${c.name}</div>
      <div class="btrack"><div class="bfill" style="width:${c.score}%;background:${sc(c.score)}"></div></div>
      <div class="bval" style="color:${sc(c.score)}">${c.score}</div>
    </div>`).join('');

  // indicators
  const inds=[
    {l:'Infraestrutura',k:'infra',c:'var(--cyan)'},
    {l:'Saúde Pública',k:'saude',c:'var(--green)'},
    {l:'Educação',k:'edu',c:'var(--purple)'},
    {l:'Área Verde',k:'verde',c:'var(--green)'},
    {l:'Risco Enchentes',k:'flood',c:'var(--red)'},
    {l:'Score Utopia',k:'score',c:'var(--cyan2)'},
  ];
  document.getElementById('ind-chart').innerHTML=inds.map(i=>{
    const a=avg(C,i.k);
    return `<div class="brow"><div class="blabel">${i.l}</div><div class="btrack"><div class="bfill" style="width:${a}%;background:${i.c}"></div></div><div class="bval" style="color:${i.c}">${a}%</div></div>`;
  }).join('');

  // projections
  const pd=[
    {l:'Índice Utopia', now:64,sem:56,com:76,c:'var(--cyan)'},
    {l:'Área Verde',    now:16,sem:13,com:23,c:'var(--green)'},
    {l:'Enchentes',     now:52,sem:64,com:36,c:'var(--red)'},
    {l:'Infraestrutura',now:70,sem:67,com:81,c:'var(--amber)'},
    {l:'Saúde',         now:63,sem:60,com:74,c:'var(--purple)'},
  ];
  document.getElementById('proj-chart').innerHTML=pd.map(p=>`
    <div class="projrow">
      <div class="plabel">${p.l}</div>
      <div><div class="ptrack"><div class="pbar" style="width:${p.now}%;background:${p.c}"></div></div>
        <div class="pvals"><span style="color:${p.c}">${p.now} atual</span><span style="color:var(--red)">${p.sem} sem interv.</span></div></div>
      <div><div class="ptrack"><div class="pbar" style="width:${p.com}%;background:var(--green)"></div></div>
        <div class="pvals"><span style="color:var(--green)">${p.com} com interv.</span><span style="color:var(--green)">+${p.com-p.now}</span></div></div>
    </div>`).join('');
}

// ══ RENDER REGIÃO ══
function renderRegion(name){
  const cs=rcities(name),r=REGS[name],s=rscore(name);
  const f=avg(cs,'flood'),v=avg(cs,'verde'),inf=avg(cs,'infra'),sau=avg(cs,'saude'),edu=avg(cs,'edu');

  document.getElementById('reg-tag').textContent=`// ANÁLISE REGIONAL — ${name.toUpperCase()}`;
  document.getElementById('reg-title').textContent=name;
  document.getElementById('reg-sub').textContent=`${cs.length} municípios · Score médio ${s} pts · Dados IBGE 2022 + NASA/ESA`;
  document.getElementById('reg-score-badge').innerHTML=`<div style="text-align:right"><div style="font-size:32px;font-weight:700;font-family:var(--mono);color:${r.color};text-shadow:0 0 14px ${r.color}">${s}</div><div style="font-size:9px;color:var(--muted);font-family:var(--mono);letter-spacing:2px">SCORE MÉDIO</div></div>`;

  document.getElementById('reg-kpis').innerHTML=`
    <div class="kpi" style="--kc:${r.color}"><div class="kpi-lbl">SCORE MÉDIO</div><div class="kpi-val">${s}<span class="kpi-unit">/100</span></div><div class="kpi-sub">${sl(s)} · ${cs.length} municípios</div></div>
    <div class="kpi" style="--kc:var(--red)"><div class="kpi-lbl">RISCO ENCHENTES</div><div class="kpi-val">${f}<span class="kpi-unit">%</span></div><div class="kpi-sub">${f>60?'⚠ Acima do limite crítico':f>40?'⚡ Atenção preventiva':'✓ Dentro do aceitável'}</div></div>
    <div class="kpi" style="--kc:var(--green)"><div class="kpi-lbl">COBERTURA VEGETAL</div><div class="kpi-val">${v}<span class="kpi-unit">%</span></div><div class="kpi-sub">${v>=12?'✓ Acima meta OMS':'⚠ Abaixo da meta OMS (12%)'}</div></div>`;

  document.getElementById('reg-tbody').innerHTML=cs.sort((a,b)=>a.score-b.score).map(c=>`
    <tr onclick="goCity('${c.name}')">
      <td class="cname">${c.name}</td>
      <td><span class="cscore ${sb(c.score)}">${c.score}</span></td>
      <td style="color:${c.flood>60?'var(--red)':c.flood>40?'var(--amber)':'var(--green)'}">${c.flood}%</td>
      <td style="color:${c.verde<10?'var(--red)':c.verde<15?'var(--amber)':'var(--green)'}">${c.verde}%</td>
      <td style="color:${c.saude<55?'var(--red)':c.saude<70?'var(--amber)':'var(--green)'}">${c.saude}%</td>
      <td style="color:${c.infra<65?'var(--red)':c.infra<75?'var(--amber)':'var(--green)'}">${c.infra}%</td>
      <td style="color:${c.edu<60?'var(--red)':c.edu<70?'var(--amber)':'var(--green)'}">${c.edu}%</td>
    </tr>`).join('');

  document.getElementById('reg-risk').innerHTML=[
    {n:'Enchentes',v:f,c:f>60?'var(--red)':f>40?'var(--amber)':'var(--green)',t:f>60?'CRÍTICO':f>40?'ATENÇÃO':'OK',tc:f>60?'tred':f>40?'tamb':'tgrn'},
    {n:'Infraestrutura',v:inf,c:'var(--cyan)',t:inf>=70?'SÓLIDA':'MODERADA',tc:'tcyn'},
    {n:'Saúde',v:sau,c:sau<55?'var(--red)':'var(--green)',t:sau<55?'CRÍTICA':sau<70?'MODERADA':'BOA',tc:sau<55?'tred':'tgrn'},
    {n:'Educação',v:edu,c:'var(--purple)',t:edu<60?'DÉFICIT':'ADEQUADA',tc:'tcyn'},
    {n:'Área Verde',v:v,c:v<10?'var(--red)':'var(--green)',t:v<10?'CRÍTICA':'ADEQUADA',tc:v<10?'tred':'tgrn'},
  ].map(r=>`<div class="riskrow"><div class="rname">${r.n}</div><div class="rtrack"><div class="rfill" style="width:${r.v}%;background:${r.c}"></div></div><div class="rval" style="color:${r.c}">${r.v}%</div><span class="rtag ${r.tc}">${r.t}</span></div>`).join('');

  const worst=cs.sort((a,b)=>a.score-b.score)[0];
  const best=cs.sort((a,b)=>b.score-a.score)[0];
  document.getElementById('reg-alerts').innerHTML=`
    <div class="aitem ${worst.score<50?'crit':'warn'}"><div class="aico">${worst.score<50?'⚠️':'⚡'}</div><div><div class="atitle">${worst.name} — Menor score da região (${worst.score} pts)</div><div class="adesc">Intervenção prioritária recomendada. Flood ${worst.flood}% · Verde ${worst.verde}%.</div></div></div>
    <div class="aitem ok"><div class="aico">🏆</div><div><div class="atitle">${best.name} — Melhor score da região (${best.score} pts)</div><div class="adesc">Referência para boas práticas urbanas. IDH ${best.idh}.</div></div></div>
    <div class="aitem info"><div class="aico">🛰️</div><div><div class="atitle">Monitoramento ativo — ${name}</div><div class="adesc">NASA FIRMS e Sentinel-1/2 com cobertura contínua.</div></div></div>`;

  document.getElementById('reg-ranking').innerHTML=cs.sort((a,b)=>b.score-a.score).map(c=>`
    <div class="brow">
      <div class="blabel" style="cursor:pointer" onclick="goCity('${c.name}')">${c.name}</div>
      <div class="btrack"><div class="bfill" style="width:${c.score}%;background:${sc(c.score)}"></div></div>
      <div class="bval" style="color:${sc(c.score)}">${c.score}</div>
    </div>`).join('');
}

// ══ RENDER CIDADE ══
function renderCity(city){
  const s=city.score,sC=sc(s);
  document.getElementById('city-back-btn').onclick=()=>goRegion(city.region);
  document.getElementById('city-tag').textContent=`// ANÁLISE MUNICIPAL — ${city.name.toUpperCase()}`;
  document.getElementById('city-title').textContent=city.name;
  document.getElementById('city-sub').textContent=`${city.region} · Pop. ${city.pop} · IDH ${city.idh} · ${city.area} km²`;
  document.getElementById('city-score-big').innerHTML=`<div style="text-align:right"><div style="font-size:36px;font-weight:700;font-family:var(--mono);color:${sC};text-shadow:0 0 16px ${sC}">${s}</div><div style="font-size:9px;color:var(--muted);font-family:var(--mono);letter-spacing:2px">ÍNDICE UTOPIA</div><div style="font-size:11px;font-family:var(--mono);color:${sC}">${sl(s)}</div></div>`;

  document.getElementById('city-kpis').innerHTML=`
    <div class="kpi" style="--kc:var(--cyan)"><div class="kpi-lbl">POPULAÇÃO</div><div class="kpi-val" style="font-size:22px">${city.pop}</div><div class="kpi-sub">IDH ${city.idh} · ${city.area} km²</div></div>
    <div class="kpi" style="--kc:${city.flood>60?'var(--red)':city.flood>40?'var(--amber)':'var(--green)'}"><div class="kpi-lbl">RISCO ENCHENTES</div><div class="kpi-val">${city.flood}<span class="kpi-unit">%</span></div><div class="kpi-sub">${city.flood>60?'⚠ CRÍTICO':city.flood>40?'⚡ ATENÇÃO':'✓ CONTROLADO'}</div><div class="kpi-delta ${city.flood>60?'kdn':'kup'}">${city.flood>60?'Acima do limite':'Dentro do aceitável'}</div></div>
    <div class="kpi" style="--kc:${city.verde<10?'var(--red)':city.verde<15?'var(--amber)':'var(--green)'}"><div class="kpi-lbl">ÁREA VERDE</div><div class="kpi-val">${city.verde}<span class="kpi-unit">%</span></div><div class="kpi-sub">${city.verde>=12?'✓ Meta OMS atingida':'⚠ Abaixo OMS (12%)'}</div></div>
    <div class="kpi" style="--kc:${city.infra<65?'var(--red)':city.infra<75?'var(--amber)':'var(--green)'}"><div class="kpi-lbl">INFRAESTRUTURA</div><div class="kpi-val">${city.infra}<span class="kpi-unit">%</span></div><div class="kpi-sub">${city.infra>=70?'✓ Sólida':city.infra>=60?'⚡ Moderada':'⚠ Crítica'}</div></div>`;

  document.getElementById('city-risk').innerHTML=[
    {n:'Risco Enchentes',v:city.flood,c:city.flood>60?'var(--red)':city.flood>40?'var(--amber)':'var(--green)',t:city.flood>60?'CRÍTICO':city.flood>40?'ATENÇÃO':'OK',tc:city.flood>60?'tred':city.flood>40?'tamb':'tgrn'},
    {n:'Infraestrutura', v:city.infra,c:city.infra<65?'var(--red)':city.infra<75?'var(--amber)':'var(--green)',t:city.infra>=70?'SÓLIDA':'MODERADA',tc:city.infra>=70?'tgrn':'tamb'},
    {n:'Saúde Pública',  v:city.saude,c:city.saude<55?'var(--red)':city.saude<70?'var(--amber)':'var(--green)',t:city.saude<55?'CRÍTICA':city.saude<70?'MODERADA':'BOA',tc:city.saude<55?'tred':city.saude<70?'tamb':'tgrn'},
    {n:'Educação',       v:city.edu,  c:'var(--purple)',t:city.edu<60?'DÉFICIT':'ADEQUADA',tc:city.edu<60?'tred':'tcyn'},
    {n:'Área Verde',     v:city.verde,c:city.verde<10?'var(--red)':city.verde<15?'var(--amber)':'var(--green)',t:city.verde<10?'CRÍTICA':city.verde<15?'BAIXA':'ADEQUADA',tc:city.verde<10?'tred':city.verde<15?'tamb':'tgrn'},
  ].map(r=>`<div class="riskrow"><div class="rname">${r.n}</div><div class="rtrack"><div class="rfill" style="width:${r.v}%;background:${r.c}"></div></div><div class="rval" style="color:${r.c}">${r.v}%</div><span class="rtag ${r.tc}">${r.t}</span></div>`).join('');

  const recs=[];
  if(city.flood>60) recs.push({p:'p1',n:'Sistema de drenagem e contenção',t:'CRÍTICO',tc:'tred',c:`R$ ${Math.round(city.flood*5)}M`,d:'20–30m'});
  if(city.verde<10) recs.push({p:'p1',n:'Parques lineares e arborização',t:'CRÍTICO',tc:'tred',c:`R$ ${Math.round((12-city.verde)*9)}M`,d:'12m'});
  if(city.saude<55) recs.push({p:'p2',n:'Novas unidades de saúde',t:'URGENTE',tc:'tamb',c:`R$ ${Math.round((65-city.saude)*4)}M`,d:'36m'});
  if(city.infra<65) recs.push({p:'p2',n:'Ampliação da malha viária',t:'URGENTE',tc:'tamb',c:`R$ ${Math.round((70-city.infra)*6)}M`,d:'24m'});
  if(city.edu<60)   recs.push({p:'p2',n:'Construção de escolas',t:'URGENTE',tc:'tamb',c:`R$ ${Math.round((65-city.edu)*3)}M`,d:'18m'});
  recs.push({p:'p3',n:'Monitoramento satelital contínuo',t:'ESTRATÉGICO',tc:'tcyn',c:'R$ 30M',d:'12m'});
  document.getElementById('city-recs').innerHTML=recs.slice(0,5).map(r=>`
    <div class="recitem ${r.p}"><div class="recrow"><span class="recname">${r.n}</span><span class="rectag ${r.tc}">${r.t}</span></div><div class="recmeta">${r.c} · ${r.d}</div></div>`).join('');

  document.getElementById('city-proj').innerHTML=[
    {l:'Score 2030 sem intervenção',v:Math.max(20,s-8),   c:'var(--red)',   max:100},
    {l:'Score 2030 com intervenção',v:Math.min(95,s+18),  c:'var(--green)', max:100},
    {l:'Área verde 2030',           v:Math.min(30,city.verde+8),c:'var(--green)',max:30},
    {l:'Risco enchente 2030',       v:Math.max(10,city.flood-20),c:'var(--cyan)',max:100},
    {l:'Saúde 2030',                v:Math.min(95,city.saude+12),c:'var(--purple)',max:100},
  ].map(p=>`
    <div style="margin-bottom:9px">
      <div style="display:flex;justify-content:space-between;font-size:11px;margin-bottom:3px;font-family:var(--font)">
        <span style="color:var(--muted)">${p.l}</span>
        <span style="font-family:var(--mono);color:${p.c}">${p.v}${p.max===30?'%':' pts'}</span>
      </div>
      <div style="height:5px;background:rgba(255,255,255,0.04);border-radius:3px;overflow:hidden;">
        <div style="width:${(p.v/p.max)*100}%;height:100%;background:${p.c};border-radius:3px;"></div>
      </div>
    </div>`).join('');

  const peers=rcities(city.region);
  document.getElementById('city-compare').innerHTML=peers.sort((a,b)=>b.score-a.score).map(c=>`
    <div class="brow">
      <div class="blabel" style="color:${c.name===city.name?'var(--cyan)':'var(--text)'};font-weight:${c.name===city.name?700:400};cursor:pointer" onclick="goCity('${c.name}')">${c.name}</div>
      <div class="btrack"><div class="bfill" style="width:${c.score}%;background:${c.name===city.name?'var(--cyan)':sc(c.score)}"></div></div>
      <div class="bval" style="color:${c.name===city.name?'var(--cyan)':sc(c.score)}">${c.score}</div>
    </div>`).join('');
}

// ══ INIT ══
window.goEstado=goEstado; window.goRegion=goRegion; window.goCity=goCity;
window.filterSidebar=filterSidebar;
renderEstado(); renderSidebar();
document.getElementById('bc0').onclick=goEstado;
document.getElementById('bc1').onclick=()=>{if(curRegion)goRegion(curRegion);};
