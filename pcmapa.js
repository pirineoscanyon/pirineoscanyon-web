/* Mapa de Boltaña · Pirineos Canyon 2027 — componente compartido (panel admin y área de participantes) */
(function(){
const CAT={
  sede:['Palacio de Congresos','#AA132E','<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'],
  alojamiento:['Alojamiento','#8e3fa8','<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
  comer:['Comer y beber','#e07a10','<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/>'],
  super:['Supermercados','#3b8a3e','<path d="M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01"/>'],
  panaderia:['Panaderías','#c28a1b','<path d="M4 12a8 5 0 0 1 16 0v6H4z"/>'],
  gasolinera:['Gasolineras','#111111','<path d="M4 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16M2 21h14M6.5 7h5v4h-5zM14 9h2a2 2 0 0 1 2 2v5a1.5 1.5 0 0 0 3 0V8.5L18.5 6"/>'],
  parking:['Parkings','#4a5568','<text x="12" y="17" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" stroke="none" font-family="Arial">P</text>'],
  furgo:['Furgos y caravanas','#8a6a2a','<path d="M2 7h12v9H2zM14 10h5l3 3v3h-8M6 18h.01M18 18h.01"/>'],
  pabellon:['Pabellón','#c2410c','<path d="M3 20V10l9-6 9 6v10M3 20h18M8 20v-6h8v6M3 10h18"/>'],
  bano:['Baños públicos','#2b7ea6','<text x="12" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" stroke="none" font-family="Arial">WC</text>']
};
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const dir=p=>'https://www.google.com/maps/dir/?api=1&destination='+p.lat+','+p.lng;
const view=p=>'https://www.google.com/maps/search/?api=1&query='+p.lat+','+p.lng;
const safe=u=>/^https?:\/\//i.test(u||'')?u:'';
const hav=(a,b,c,d)=>{const r=x=>x*Math.PI/180,R=6371000,dl=r(c-a),dn=r(d-b),h=Math.sin(dl/2)**2+Math.cos(r(a))*Math.cos(r(c))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const fd=m=>m<950?Math.round(m/10)*10+' m':(m/1000).toFixed(1).replace('.',',')+' km';
const cat=p=>p.category in CAT?p.category:'otro';
const CSS=`
.pcm-chips{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 12px}
.pcm-chip{display:inline-flex;align-items:center;gap:7px;font:inherit;font-size:14px;border:1px solid #e3e3e8;background:#fff;border-radius:999px;padding:6px 12px 6px 7px;cursor:pointer;box-shadow:0 1px 2px rgba(0,0,0,.05)}
.pcm-chip i{display:inline-flex;width:22px;height:22px;border-radius:50%;align-items:center;justify-content:center;flex:none}
.pcm-chip svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pcm-chip b{font-weight:600;color:#6e6e73;font-size:13px}
.pcm-chip.off{opacity:.4}
.pcm-map{isolation:isolate;position:relative;height:60vh;min-height:380px;max-height:640px;border-radius:16px;border:1px solid #e3e3e8;overflow:hidden;z-index:0;box-shadow:0 4px 18px rgba(0,0,0,.08)}
.pcm-map{background:#f3f4f1}.pcm-map .leaflet-control-layers{border:0;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.2);font:12px system-ui}
.pcm-map .leaflet-control-zoom{border:0;box-shadow:0 2px 8px rgba(0,0,0,.2)}
.pcm-map .leaflet-control-zoom a{border-radius:8px;color:#333}
.pcm-map .leaflet-tile-container canvas.leaflet-tile{width:256.6px!important;height:256.6px!important}
.pcm-pin{position:relative}
.pcm-pin .d{position:absolute;left:0;top:0;width:28px;height:28px;border-radius:50%;background:var(--c);border:2px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;transition:transform .15s}
.pcm-pin:hover .d{transform:scale(1.15)}
.pcm-pin .d svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.pcm-pin.sede .d{width:44px;height:44px;border-width:3px}
.pcm-pin.sede .d svg{width:24px;height:24px;fill:#fff}
.pcm-pin.sede::after{content:'';position:absolute;left:-8px;top:-8px;width:60px;height:60px;border-radius:50%;background:var(--c);opacity:.25;animation:pcmp 2.2s infinite;z-index:-1}
@keyframes pcmp{0%{transform:scale(.6);opacity:.4}100%{transform:scale(1.3);opacity:0}}
.pcm-pin.off{opacity:.4}
.leaflet-popup-content-wrapper{border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.leaflet-popup-content{margin:0;min-width:210px;font-family:inherit}.leaflet-popup,.leaflet-popup-content-wrapper{will-change:auto;backface-visibility:hidden}
.pcm-pp .h{padding:10px 14px;color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase;border-radius:14px 14px 0 0;font-weight:500}
.pcm-pp .b{padding:10px 14px 14px}
.pcm-pp{-webkit-font-smoothing:antialiased;text-rendering:optimizeLegibility}.pcm-pp b.n{display:block;font-size:17px;line-height:1.25;margin-bottom:4px;font-weight:500}
.pcm-pp p{margin:4px 0;color:#555;font-size:14px}
.pcm-pp a.l{display:block;margin-top:6px;color:#111;font-size:14px}
.pcm-pp .acts{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.pcm-pp .acts a{flex:1;text-align:center;text-decoration:none;border-radius:9px;padding:8px 10px;font-size:14px;font-weight:500;white-space:nowrap}
.pcm-pp .go{background:#AA132E;color:#fff}.pcm-pp .gv{background:#f1f1f4;color:#111}
.pcm-hq{background:linear-gradient(135deg,#AA132E,#7d0d21);color:#fff;border-radius:16px;padding:14px 16px;margin-bottom:14px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.pcm-hq b{font-size:18px;display:block}
.pcm-hq a{background:#fff;color:#AA132E;text-decoration:none;border-radius:9px;padding:9px 14px;font-weight:600}
.pcm-list .card{background:#fff;border:1px solid #e5e5ea;border-radius:10px;padding:16px;margin-bottom:16px}
.pcm-list details{border-top:1px solid #e5e5ea}.pcm-list details:first-child{border-top:0}.pcm-list summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px;padding:12px 0;font-size:14px;text-transform:uppercase;letter-spacing:.04em;font-weight:700}.pcm-list summary::-webkit-details-marker{display:none}.pcm-list summary::after{content:'';margin-left:auto;width:8px;height:8px;border-right:2px solid #666;border-bottom:2px solid #666;transform:rotate(45deg);transition:transform .15s}.pcm-list details[open] summary::after{transform:rotate(-135deg)}.pcm-list summary .dot{margin-right:0}.pcm-list summary .mut{font-weight:400;color:#666;text-transform:none;letter-spacing:0}.pcm-list .plh{display:flex;align-items:center;gap:8px;margin:16px 0 6px;font-size:14px;text-transform:uppercase;letter-spacing:.04em;font-weight:700}
.pcm-list .plh:first-child{margin-top:4px}
.pcm-list .dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px;flex:none}
.pcm-list .plh .dot{margin-right:0}.pcm-list .plh .mut{font-weight:400;color:#666;text-transform:none;letter-spacing:0}
.pcm-list .pl{cursor:pointer;display:flex;align-items:center;gap:8px;padding:9px 0;border-top:1px solid #e5e5ea}.pcm-list .pl:first-of-type{border-top:0}
.pcm-list .pln{flex:1;min-width:0;display:flex;flex-direction:column}.pcm-list .pln small{color:#666;font-size:13px}.pcm-list .pln small a{color:inherit}
.pcm-list .bb{font:inherit;font-size:13px;padding:3px 9px;border-radius:8px;border:1px solid #111;background:#fff;color:#111;text-decoration:none;white-space:nowrap}
.pcm-chip.sel{border-color:#AA132E;background:#fdf3f5}
.pcm-chip.all{padding:6px 14px}
.pcm-chip.all{padding:6px 14px}
@media(max-width:820px){.pcm-map{height:320px;min-height:0}.pcm-chips{flex-wrap:nowrap;overflow-x:auto;gap:6px;padding-bottom:4px;scrollbar-width:none}.pcm-chips::-webkit-scrollbar{display:none}.pcm-chip{flex:none;font-size:13px;padding:4px 10px 4px 5px}.pcm-chip i{width:18px;height:18px}.pcm-chip svg{width:11px;height:11px}}
.pcm-note{color:#6e6e73;font-size:13px;margin-top:16px}
`;
const icon=(c,sz)=>`<svg viewBox="0 0 24 24">${CAT[c][2]}</svg>`;
let loading=null;
function load(){
  if(window.L) return Promise.resolve();
  if(loading) return loading;
  return loading=new Promise((ok,ko)=>{
    const l=document.createElement('link'); l.rel='stylesheet'; l.href='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css'; document.head.appendChild(l);
    const s=document.createElement('script'); s.src='https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js'; s.onload=ok; s.onerror=()=>{loading=null;ko(new Error('leaflet'))}; document.head.appendChild(s);
  });
}
/* mount(root, places, opts)
   opts.admin: muestra también ocultos (atenuados), sin lista ni banner; opts.onPick(p); opts.onMapClick(latlng) */
async function mount(root, places, opts){
  opts=opts||{};
  if(!document.getElementById('pcm-css')){ const st=document.createElement('style'); st.id='pcm-css'; st.textContent=CSS; document.head.appendChild(st); }
  await load();
  const P=places.map(p=>Object.assign({},p,{category:cat(p),lat:+p.lat,lng:+p.lng}));
  const sede=P.find(p=>p.category==='sede'&&p.visible!==false);
  if(sede) P.forEach(p=>p.d=hav(sede.lat,sede.lng,p.lat,p.lng)); P.sort((a,b)=>(a.d||0)-(b.d||0));
  root.innerHTML=''+
    `<div class="pcm-chips"></div><div class="pcm-map"></div><div class="pcm-list"></div>`+(opts.admin?'':'<p class="pcm-note">Mapa base © colaboradores de OpenStreetMap. Comprueba horarios antes de ir. Si falta algo importante, escríbenos.</p>');
  if(opts.admin) root.querySelector('.pcm-map').style.height='420px';
  const mapEl=root.querySelector('.pcm-map'), chipsEl=root.querySelector('.pcm-chips'), listEl=root.querySelector('.pcm-list');
  const map=L.map(mapEl,{scrollWheelZoom:false,zoomControl:true}).setView([42.4437,0.0693],14);
  map.options.zoomAnimation=true;map.once('focus',()=>map.scrollWheelZoom.enable()); map.on('click',()=>map.scrollWheelZoom.enable());
  var E='https://server.arcgisonline.com/ArcGIS/rest/services/',A='Tiles © Esri';
  var claro=L.tileLayer(E+'Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',{maxZoom:16,attribution:A}),
      calles=L.tileLayer(E+'World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:A}),
      sat=L.tileLayer(E+'World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:A});
  claro.addTo(map);
  var ctl=L.control.layers({'Claro':claro,'Calles':calles,'Satélite':sat},null,{position:'topright'}).addTo(map);
  try{PCMap._art(map,ctl,claro)}catch(e){console.warn(e)}
  const layers={}, on=new Set(Object.keys(CAT));
  const pop=p=>`<div class="pcm-pp"><div class="h" style="background:${CAT[p.category][1]}">${CAT[p.category][0]}${p.visible===false?' · oculto':''}</div><div class="b"><b class="n">${esc(p.name)}</b>${p.description?`<p>${esc(p.description)}</p>`:''}${p.phone?`<a class="l" href="tel:${esc(String(p.phone).replace(/\s/g,''))}">${esc(p.phone)}</a>`:''}${safe(p.url)?`<a class="l" href="${esc(safe(p.url))}" target="_blank" rel="noopener">Más información</a>`:''}<div class="acts"><a class="go" href="${dir(p)}" target="_blank" rel="noopener">Cómo llegar</a><a class="gv" href="${view(p)}" target="_blank" rel="noopener">Ver en Google Maps</a></div></div></div>`;
  const mk=p=>{ const sz=p.category==='sede'?44:28, off=p.visible===false;
    const m=L.marker([p.lat,p.lng],{icon:L.divIcon({className:'pcm-pin '+p.category+(off?' off':''),html:`<div class="d" style="--c:${CAT[p.category][1]}">${icon(p.category)}</div>`,iconSize:[sz,sz],iconAnchor:[sz/2,sz/2]}),zIndexOffset:p.category==='sede'?1000:0}).bindTooltip(p.name,{direction:'top',offset:[0,-sz/2]});
    if(opts.admin&&opts.onPick) m.on('click',()=>opts.onPick(p)); else m.bindPopup(pop(p),{closeButton:true,maxWidth:280});
    return m; };
  P.forEach(p=>{ (layers[p.category]=layers[p.category]||L.layerGroup().addTo(map)).addLayer(mk(p)); });
  const cats=Object.keys(CAT).filter(k=>layers[k]);
  if(opts.admin) chipsEl.style.display='none';
  chipsEl.innerHTML='<button type="button" class="pcm-chip all sel" data-c="*">Todos</button>'+cats.map(k=>`<button type="button" class="pcm-chip" data-c="${k}"><i style="background:${CAT[k][1]}">${icon(k)}</i>${CAT[k][0]} <b>${P.filter(p=>p.category===k).length}</b></button>`).join('');
  let sel=null, hl=null;
  const renderList=()=>{ if(opts.admin) return; const ks=cats.filter(k=>(!sel||k===sel)&&k!=='sede'); const n=ks.reduce((t,k)=>t+P.filter(p=>p.category===k).length,0);
    listEl.innerHTML=n?`<div class="card">${ks.map(k=>{const L2=P.filter(p=>p.category===k); return `<details${sel===k?' open':''}><summary><span class="dot" style="background:${CAT[k][1]}"></span>${CAT[k][0]} <span class="mut">· ${L2.length}</span></summary>`+L2.map((p,i)=>`<div class="pl" data-pid="${i}" data-k="${k}"><span class="dot" style="background:${CAT[k][1]}"></span><div class="pln"><b>${esc(p.name)}</b><small>${[p.d!=null?fd(p.d)+' del Palacio':'',p.description&&!/del Palacio/.test(p.description)?esc(p.description):'',`<a href="${view(p)}" target="_blank" rel="noopener">Google Maps</a>`].filter(Boolean).join(' · ')}</small></div><a class="bb" href="${dir(p)}" target="_blank" rel="noopener">Cómo llegar</a></div>`).join('')+'</details>'}).join('')}</div>`:''; };
  const setSel=k=>{ sel=k; cats.forEach(c=>{ const on2=!sel||c===sel; if(on2) layers[c].addTo(map); else map.removeLayer(layers[c]); }); chipsEl.querySelectorAll('[data-c]').forEach(b=>{ const c=b.dataset.c; b.classList.toggle('sel',sel?c===sel:c==='*'); b.classList.toggle('off',!!sel&&c!=='*'&&c!==sel); });
    const vp=P.filter(p=>p.visible!==false&&(!sel||p.category===sel)); if(!sel&&sede&&!opts.admin) map.setView([sede.lat,sede.lng],15); else if(vp.length) map.fitBounds(L.latLngBounds(vp.map(p=>[p.lat,p.lng])),{padding:[40,40],maxZoom:sel?17:16}); renderList(); };
  chipsEl.onclick=e=>{ const b=e.target.closest('[data-c]'); if(!b) return; const k=b.dataset.c; setSel(k==='*'||k===sel?null:k); };
  listEl.onclick=e=>{ if(e.target.closest('a')) return; const r=e.target.closest('.pl'); if(!r) return; const p=P.filter(x=>x.category===r.dataset.k)[+r.dataset.pid]; if(!p) return; mapEl.scrollIntoView({behavior:'smooth',block:'center'}); map.flyTo([p.lat,p.lng],17,{duration:.8});
    if(hl) hl.remove(); hl=L.circleMarker([p.lat,p.lng],{radius:30,color:'#AA132E',weight:3,fillColor:'#AA132E',fillOpacity:.12,interactive:false}).addTo(map); setTimeout(()=>{ if(hl){ hl.remove(); hl=null; } },2800); };
  renderList();
  if(sede&&!opts.admin){ map.setView([sede.lat,sede.lng],15); } else if(P.length){ const vp=P.filter(p=>p.visible!==false); const b=L.latLngBounds((vp.length?vp:P).map(p=>[p.lat,p.lng])); map.fitBounds(b,{padding:[40,40],maxZoom:16}); }
  if(sede&&!opts.admin){ L.circle([sede.lat,sede.lng],{radius:500,color:'#AA132E',weight:1.5,dashArray:'6 6',fillColor:'#AA132E',fillOpacity:.03,interactive:false}).addTo(map); }
  if(opts.onMapClick) map.on('click',ev=>opts.onMapClick(ev.latlng,map));
  setTimeout(()=>map.invalidateSize(),250); setTimeout(()=>{ map.invalidateSize(); if(sede&&!opts.admin&&!sel) map.setView([sede.lat,sede.lng],15); },900);
  return {map,P,focus:(p)=>map.setView([p.lat,p.lng],17)};
}
window.PCMap={mount,CAT,dir,view,esc};
  /* ===== Mapa ilustrado (datos OpenStreetMap guardados en Supabase: map_art) ===== */
  (function(){
    var ArtC={};function mk(es){ if(ArtC[es]) return ArtC[es];
    /* limpio: planos suaves y calles blancas · suave: ilustrado con árboles pequeños y discretos */
    var ST={
      limpio:{land:'#f3f4f1',res:'#eceef0',farm:'#f0f2ea',meadow:'#e9efe0',wood:'#d3e3cd',woodE:'#c3d7bc',resE:'#e2e5e8',scrub:'#e0ead8',rock:'#e6e5e2',cem:'#dfe8d9',park:'#dfebd6',sport:'#d6e8cc',ind:'#e7e8eb',water:'#8fc6e0',waterE:'#b9dcec',roadE:'#cfd3d8',road:'#ffffff',main:'#ffe9b0',foot:'#c4bfb4',bl:'#dcdfe4',blE:'#c0c5cd',roof:null,tree:null,txt:'#5a6068',pl:'#23262b',font:'600 {}px system-ui,sans-serif'},
      suave:{land:'#eef1e6',res:'#ebe9e4',farm:'#edf1df',meadow:'#e4ecd6',wood:'#cbdfc2',woodE:'#b7d0ad',resE:'#dedbd4',scrub:'#dbe7cf',rock:'#e2dfd8',cem:'#d8e5d0',park:'#d9e8cf',sport:'#cfe4c4',ind:'#e4e2de',water:'#7fbcd8',waterE:'#b4d9e8',roadE:'#cdc9c0',road:'#ffffff',main:'#ffe6a6',foot:'#bdb29d',bl:'#e4cfc4',blE:'#c4a698',roof:'#d5bbae',tree:['#a9c8a0','#98bb92'],txt:'#5d564c',pl:'#2b2a27',font:'600 {}px system-ui,sans-serif'}
    };
    var C=ST[es];
    var CR=L.CRS.EPSG3857, LU=[C.res,C.farm,C.meadow,C.wood,C.scrub,C.rock,C.cem,C.park,C.sport,C.ind,C.farm];
    function rnd(a,b,c){var h=(a*374761393+b*668265263+c*2147483647)|0;h=Math.imul(h^(h>>>13),1274126177);return((h^(h>>>16))>>>0)/4294967296}
    function dec(D,flat){var o=[],x=0,y=0;for(var i=0;i<flat.length;i+=2){x+=flat[i];y+=flat[i+1];o.push([D.y+y/D.s,D.x+x/D.s]);}return o}
    function pip(px,py,p){var ins=false;for(var i=0,j=p.length-2;i<p.length;j=i,i+=2){var xi=p[i],yi=p[i+1],xj=p[j],yj=p[j+1];if(((yi>py)!==(yj>py))&&(px<(xj-xi)*(py-yi)/(yj-yi)+xi))ins=!ins}return ins}
    var Art=L.GridLayer.extend({
      initialize:function(D,o){L.GridLayer.prototype.initialize.call(this,o);this.D=D;this.cache={};var me=this,d=function(f){return dec(D,f)};
        this.F={lu:D.lu.map(function(r){return{t:r[0],l:d(r[1])}}),wat:D.wat.map(function(r){return{l:d(r)}}),riv:D.riv.map(function(r){return{t:r[0],n:r[1],l:d(r[2])}}),
          hw:D.hw.map(function(r){return{c:r[0],n:r[1],l:d(r[2])}}),bl:D.bl.map(function(r){return{l:dec({x:D.x,y:D.y,s:D.sb||D.s},r)}}),pl:D.pl}},
      _pj:function(l,z){var p=new Array(l.length*2),minx=1e12,miny=1e12,maxx=-1e12,maxy=-1e12;for(var i=0;i<l.length;i++){var q=CR.latLngToPoint(L.latLng(l[i][0],l[i][1]),z);p[2*i]=q.x;p[2*i+1]=q.y;if(q.x<minx)minx=q.x;if(q.x>maxx)maxx=q.x;if(q.y<miny)miny=q.y;if(q.y>maxy)maxy=q.y}return{p:p,b:[minx,miny,maxx,maxy]}},
      _P:function(z){if(this.cache[z])return this.cache[z];var me=this,F=this.F,m=function(a){return a.map(function(f){var r=me._pj(f.l,z);r.t=f.t;r.c=f.c;r.n=f.n;return r})};
        var o={lu:m(F.lu),wat:m(F.wat),riv:m(F.riv),hw:m(F.hw),bl:m(F.bl),pl:F.pl.map(function(p){var a=CR.latLngToPoint(L.latLng(me.D.y+p[3]/me.D.s,me.D.x+p[2]/me.D.s),z);return[p[0],p[1],a.x,a.y]})};
        this.cache={};this.cache[z]=o;return o},
      createTile:function(c){
        var z=c.z,S=256,dpr=window.devicePixelRatio||1,cv=document.createElement('canvas');cv.width=cv.height=Math.ceil(S*dpr);var g=cv.getContext('2d');g.scale(cv.width/S,cv.width/S);
        var ox=c.x*S,oy=c.y*S,P=this._P(z),k=Math.pow(1.5,z-14),M=30;g.fillStyle=C.land;g.fillRect(0,0,S,S);
        var vis=function(b){return !(b[2]<ox-M||b[0]>ox+S+M||b[3]<oy-M||b[1]>oy+S+M)};
        var path=function(p,close){g.beginPath();for(var i=0;i<p.length;i+=2){if(i)g.lineTo(p[i]-ox,p[i+1]-oy);else g.moveTo(p[i]-ox,p[i+1]-oy)}if(close)g.closePath()};
        g.lineCap='round';g.lineJoin='round';
        /* usos del suelo (orden: campo, prado, urbano, bosque...) */
        [1,2,10,5,6,7,8,9,0,4,3].forEach(function(ty){P.lu.forEach(function(f){if(f.t!==ty||!vis(f.b))return;path(f.p,true);g.fillStyle=LU[ty];g.fill();if(ty===3||ty===0||ty===4){g.strokeStyle=ty===0?C.resE:C.woodE;g.lineWidth=Math.max(1,1.6*k);g.stroke()}})});
        /* árboles solo dentro de bosque cartografiado */
        if(z>=14&&C.tree){var r=Math.max(2.4,2.9*k),sp=r*3.4,x0=Math.floor((ox-r*2)/sp),x1=Math.ceil((ox+S+r*2)/sp),y0=Math.floor((oy-r*3)/sp),y1=Math.ceil((oy+S+r*2)/sp),T=[];
          var W=P.lu.filter(function(f){return f.t===3&&vis(f.b)});
          for(var gx=x0;gx<=x1;gx++)for(var gy=y0;gy<=y1;gy++){var px=(gx+.15+rnd(gx,gy,z)*.7)*sp,py=(gy+.15+rnd(gy,gx,z+7)*.7)*sp;
            for(var i=0;i<W.length;i++){var f=W[i],bb=f.b;if(px<bb[0]||px>bb[2]||py<bb[1]||py>bb[3])continue;if(pip(px,py,f.p)){T.push([px,py,.8+rnd(gx,gy,z+3)*.5,rnd(gx,gy,z+11)>.45]);break}}}
          T.sort(function(a,b){return a[1]-b[1]});
          T.forEach(function(t){var x=t[0]-ox,y=t[1]-oy,q=r*t[2];g.fillStyle=C.tree[t[3]?0:1];g.beginPath();if(t[3]){g.moveTo(x,y-q*1.5);g.lineTo(x+q*.8,y+q*.6);g.lineTo(x-q*.8,y+q*.6);g.closePath()}else g.arc(x,y,q*.85,0,6.3);g.fill()})}
        /* agua */
        P.wat.forEach(function(f){if(!vis(f.b))return;var p=f.p,cl=Math.abs(p[0]-p[p.length-2])<1&&Math.abs(p[1]-p[p.length-1])<1;path(p,cl);if(cl){g.fillStyle=C.water;g.fill()}g.strokeStyle=C.waterE;g.lineWidth=Math.max(2,4*k);g.stroke()});
        P.riv.forEach(function(f){if(!vis(f.b))return;var w=Math.max(f.t?3:1.2,(f.t?7:1.8)*k);path(f.p);g.strokeStyle=C.waterE;g.lineWidth=w+Math.max(2,3*k);g.stroke()});
        P.riv.forEach(function(f){if(!vis(f.b))return;var w=Math.max(f.t?3:1.2,(f.t?7:1.8)*k);path(f.p);g.strokeStyle=C.water;g.lineWidth=w;g.stroke()});
        /* calles reales: 0 principal,1 secundaria,2 calle,3 servicio,4 peatonal/sendero,5 pista */
        var W2=[3.6,3,2.4,1.6,1,1.1],order=[5,4,3,2,1,0];
        order.forEach(function(q){if(q===4&&z<15)return;if(q===5&&z<15)return;if(q===3&&z<14)return;var w=Math.max(.8,W2[q]*k);P.hw.forEach(function(f){if(f.c!==q||!vis(f.b))return;path(f.p);if(q===4||q===5){g.setLineDash([w*2.5,w*2]);g.strokeStyle=C.foot;g.lineWidth=Math.max(1,w*.9)}else{g.setLineDash([]);g.strokeStyle=C.roadE;g.lineWidth=w+Math.max(1,1.1*k)}g.stroke();g.setLineDash([])})});
        order.forEach(function(q){if(q>=4)return;if(q===3&&z<14)return;var w=Math.max(.8,W2[q]*k);P.hw.forEach(function(f){if(f.c!==q||!vis(f.b))return;path(f.p);g.strokeStyle=q===0?C.main:C.road;g.lineWidth=w;g.stroke()})});
        /* edificios con su forma real */
        if(z>=13){var rw=Math.max(1.4,2*k),sc=z>=17?.94:(z>=15?.88:.8);P.bl.forEach(function(f){if(!vis(f.b))return;var cx=(f.b[0]+f.b[2])/2,cy=(f.b[1]+f.b[3])/2,p=f.p;var pp=function(){g.beginPath();for(var q=0;q<p.length;q+=2){var X=cx+(p[q]-cx)*sc-ox,Y=cy+(p[q+1]-cy)*sc-oy;if(q)g.lineTo(X,Y);else g.moveTo(X,Y)}g.closePath()};
          g.lineJoin='round';pp();g.save();g.translate(rw*.5,rw*.8);g.fillStyle='rgba(60,60,70,.07)';g.fill();g.strokeStyle='rgba(60,60,70,.07)';g.lineWidth=rw;g.stroke();g.restore();
          pp();g.fillStyle=C.bl;g.fill();g.strokeStyle=C.blE;g.lineWidth=Math.max(.5,.55*k);g.stroke();
          if(C.roof&&z>=16&&p.length>=8){var ba=0,bl=0,m=p.length;for(var q=0;q<m-2;q+=2){var L2=Math.hypot(p[q+2]-p[q],p[q+3]-p[q+1]);if(L2>bl){bl=L2;ba=Math.atan2(p[q+3]-p[q+1],p[q+2]-p[q])}}
            var ca=Math.cos(ba),sa=Math.sin(ba),mn=1e9,mx=-1e9;for(var q=0;q<m;q+=2){var u=(p[q]-cx)*ca+(p[q+1]-cy)*sa;if(u<mn)mn=u;if(u>mx)mx=u}
            var h=(mx-mn)*sc*.36,X0=cx-ox,Y0=cy-oy;g.beginPath();g.moveTo(X0-ca*h,Y0-sa*h);g.lineTo(X0+ca*h,Y0+sa*h);g.strokeStyle=C.roof;g.lineWidth=Math.max(.5,.55*k);g.stroke()}})}
        /* nombres de calles y ríos */
        g.textAlign='center';g.textBaseline='middle';
        if(z>=16){g.font='600 '+Math.min(13,9+(z-16)*1.5)+'px system-ui,sans-serif';P.hw.forEach(function(f){if(!f.n||f.c>3||!vis(f.b))return;var p=f.p,best=0,bi=0;for(var i=0;i<p.length-2;i+=2){var l=Math.hypot(p[i+2]-p[i],p[i+3]-p[i+1]);if(l>best){best=l;bi=i}}if(best<g.measureText(f.n).width*.8)return;var mx=(p[bi]+p[bi+2])/2-ox,my=(p[bi+1]+p[bi+3])/2-oy;if(mx<0||mx>S||my<0||my>S)return;var a=Math.atan2(p[bi+3]-p[bi+1],p[bi+2]-p[bi]);if(a>Math.PI/2)a-=Math.PI;if(a<-Math.PI/2)a+=Math.PI;g.save();g.translate(mx,my);g.rotate(a);g.lineWidth=3.5;g.strokeStyle='rgba(255,255,255,.9)';g.strokeText(f.n,0,0);g.fillStyle=C.txt;g.fillText(f.n,0,0);g.restore()})}
        if(z>=12){g.font=C.font.replace('{}',z>=15?15:13);P.pl.forEach(function(p){var ty=p[1],mz=/^(town|village)$/.test(ty)?12:(ty==='hamlet'||ty==='suburb')?14:16;if(z<mz||!p[0])return;var x=p[2]-ox,y=p[3]-oy;if(x<-60||x>S+60||y<-20||y>S+20)return;g.lineWidth=4;g.strokeStyle='rgba(255,255,255,.9)';g.strokeText(p[0],x,y);g.fillStyle=C.pl;g.fillText(p[0],x,y)})}
        return cv}
    });
    ArtC[es]=Art;return Art}
    PCMap._art=function(map,ctl,fallback){
      try{var tk=JSON.parse(localStorage.getItem('sb-ckbxfcnmcbplngawqlnr-auth-token')||'null');if(!tk||!tk.access_token)return;
        fetch('https://ckbxfcnmcbplngawqlnr.supabase.co/rest/v1/map_art?id=eq.boltana2&select=data',{headers:{apikey:'sb_publishable_32IfkuMvhWYIlxnhf_fyxA_pxWaMjFs',Authorization:'Bearer '+tk.access_token}}).then(function(r){return r.ok?r.json():[]}).then(function(a){
          if(!a||!a[0])return;var nu=function(es){var A=mk(es);return new A(a[0].data,{tileSize:256,maxZoom:19,attribution:'Dibujo con datos © OpenStreetMap'})},art=nu('limpio');
          ctl.addBaseLayer(art,'Dibujo limpio');ctl.addBaseLayer(nu('suave'),'Dibujo con árboles');if(map.hasLayer(fallback))map.removeLayer(fallback);art.addTo(map)}).catch(function(){})}catch(e){}
    };
  })();

})();
