/* Mapa de Boltaña · Pirineos Canyon 2027 — componente compartido (panel admin y área de participantes) */
(function(){
const CAT={
  sede:['Palacio de Congresos','#AA132E','<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>'],
  alojamiento:['Alojamiento','#8e3fa8','<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'],
  comer:['Comer y beber','#e07a10','<path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 2-3 5-3 8h3v10"/>'],
  super:['Supermercados','#3b8a3e','<path d="M3 4h3l2 11h10l2-8H7M9 20h.01M17 20h.01"/>'],
  panaderia:['Panaderías','#c28a1b','<path d="M4 12a8 5 0 0 1 16 0v6H4z"/>'],
  gasolinera:['Gasolineras','#0e9aa7','<path d="M12 3c4 5 6 8 6 11a6 6 0 0 1-12 0c0-3 2-6 6-11z"/>'],
  parking:['Parkings','#4a5568','<text x="12" y="17" text-anchor="middle" font-size="14" font-weight="700" fill="#fff" stroke="none" font-family="Arial">P</text>'],
  furgo:['Furgos y caravanas','#8a6a2a','<path d="M2 7h12v9H2zM14 10h5l3 3v3h-8M6 18h.01M18 18h.01"/>'],
  bano:['Baños públicos','#2b7ea6','<text x="12" y="16" text-anchor="middle" font-size="10" font-weight="700" fill="#fff" stroke="none" font-family="Arial">WC</text>'],
  otro:['Otros','#6e6e73','<circle cx="12" cy="12" r="3"/>']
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
.pcm-map .leaflet-control-layers{border:0;border-radius:10px;box-shadow:0 2px 8px rgba(0,0,0,.2);font:12px system-ui}
.pcm-map .leaflet-control-zoom{border:0;box-shadow:0 2px 8px rgba(0,0,0,.2)}
.pcm-map .leaflet-control-zoom a{border-radius:8px;color:#333}
.pcm-pin{position:relative}
.pcm-pin .d{position:absolute;left:0;top:0;width:30px;height:30px;border-radius:50%;background:var(--c);border:2.5px solid #fff;box-shadow:0 2px 6px rgba(0,0,0,.35);display:flex;align-items:center;justify-content:center;transition:transform .15s}
.pcm-pin:hover .d{transform:scale(1.15)}
.pcm-pin .d svg{width:16px;height:16px;fill:none;stroke:#fff;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.pcm-pin.sede .d{width:44px;height:44px;border-width:3px}
.pcm-pin.sede .d svg{width:22px;height:22px;fill:#fff}
.pcm-pin.sede::after{content:'';position:absolute;left:-8px;top:-8px;width:60px;height:60px;border-radius:50%;background:var(--c);opacity:.25;animation:pcmp 2.2s infinite;z-index:-1}
@keyframes pcmp{0%{transform:scale(.6);opacity:.4}100%{transform:scale(1.3);opacity:0}}
.pcm-pin.off{opacity:.4}
.leaflet-popup-content-wrapper{border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.25)}
.leaflet-popup-content{margin:0;min-width:210px;font-family:inherit}
.pcm-pp .h{padding:10px 14px;color:#fff;font-size:12px;letter-spacing:.04em;text-transform:uppercase;border-radius:14px 14px 0 0}
.pcm-pp .b{padding:10px 14px 14px}
.pcm-pp b.n{display:block;font-size:17px;line-height:1.2;margin-bottom:4px}
.pcm-pp p{margin:4px 0;color:#555;font-size:14px}
.pcm-pp a.l{display:block;margin-top:6px;color:#111;font-size:14px}
.pcm-pp .acts{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}
.pcm-pp .acts a{flex:1;text-align:center;text-decoration:none;border-radius:9px;padding:8px 10px;font-size:14px;font-weight:600;white-space:nowrap}
.pcm-pp .go{background:#AA132E;color:#fff}.pcm-pp .gv{background:#f1f1f4;color:#111}
.pcm-hq{background:linear-gradient(135deg,#AA132E,#7d0d21);color:#fff;border-radius:16px;padding:14px 16px;margin-bottom:14px;display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.pcm-hq b{font-size:18px;display:block}
.pcm-hq a{background:#fff;color:#AA132E;text-decoration:none;border-radius:9px;padding:9px 14px;font-weight:600}
.pcm-list h3{display:flex;align-items:center;gap:8px;margin:20px 0 8px;font-size:16px;text-transform:uppercase;letter-spacing:.03em}
.pcm-list h3 i{display:inline-flex;width:22px;height:22px;border-radius:50%;align-items:center;justify-content:center}
.pcm-list h3 svg{width:14px;height:14px;fill:none;stroke:#fff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.pcm-it{background:#fff;border:1px solid #e3e3e8;border-radius:12px;padding:10px 14px;margin-bottom:8px;display:flex;align-items:center;gap:10px}
.pcm-it .n{flex:1;min-width:0}.pcm-it small{display:block;color:#6e6e73}
.pcm-it a{color:#AA132E;font-weight:600;text-decoration:none;white-space:nowrap}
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
  root.innerHTML=(!opts.admin&&sede?`<div class="pcm-hq"><div><b>${esc(sede.name)}</b>Centro de mandos: acreditación y punto de encuentro.</div><a href="${dir(sede)}" target="_blank" rel="noopener">Cómo llegar</a></div>`:'')+
    `<div class="pcm-chips"></div><div class="pcm-map"></div><div class="pcm-list"></div>`+(opts.admin?'':'<p class="pcm-note">Mapa base © colaboradores de OpenStreetMap. Comprueba horarios antes de ir. Si falta algo importante, escríbenos.</p>');
  if(opts.admin) root.querySelector('.pcm-map').style.height='420px';
  const mapEl=root.querySelector('.pcm-map'), chipsEl=root.querySelector('.pcm-chips'), listEl=root.querySelector('.pcm-list');
  const map=L.map(mapEl,{scrollWheelZoom:false,zoomControl:true}).setView([42.4437,0.0693],14);
  map.once('focus',()=>map.scrollWheelZoom.enable()); map.on('click',()=>map.scrollWheelZoom.enable());
  var E='https://server.arcgisonline.com/ArcGIS/rest/services/',A='Tiles © Esri';
  var claro=L.tileLayer(E+'Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',{maxZoom:16,attribution:A}),
      calles=L.tileLayer(E+'World_Street_Map/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:A}),
      sat=L.tileLayer(E+'World_Imagery/MapServer/tile/{z}/{y}/{x}',{maxZoom:19,attribution:A});
  claro.addTo(map);
  L.control.layers({'Claro':claro,'Calles':calles,'Satélite':sat},null,{position:'topright'}).addTo(map);
  const layers={}, on=new Set(Object.keys(CAT));
  const pop=p=>`<div class="pcm-pp"><div class="h" style="background:${CAT[p.category][1]}">${CAT[p.category][0]}${p.visible===false?' · oculto':''}</div><div class="b"><b class="n">${esc(p.name)}</b>${p.description?`<p>${esc(p.description)}</p>`:''}${p.phone?`<a class="l" href="tel:${esc(String(p.phone).replace(/\s/g,''))}">${esc(p.phone)}</a>`:''}${safe(p.url)?`<a class="l" href="${esc(safe(p.url))}" target="_blank" rel="noopener">Más información</a>`:''}<div class="acts"><a class="go" href="${dir(p)}" target="_blank" rel="noopener">Cómo llegar</a><a class="gv" href="${view(p)}" target="_blank" rel="noopener">Ver en Google Maps</a></div></div></div>`;
  const mk=p=>{ const sz=p.category==='sede'?44:30, off=p.visible===false;
    const m=L.marker([p.lat,p.lng],{icon:L.divIcon({className:'pcm-pin '+p.category+(off?' off':''),html:`<div class="d" style="--c:${CAT[p.category][1]}">${icon(p.category)}</div>`,iconSize:[sz,sz],iconAnchor:[sz/2,sz/2]}),zIndexOffset:p.category==='sede'?1000:0}).bindTooltip(p.name,{direction:'top',offset:[0,-sz/2]});
    if(opts.admin&&opts.onPick) m.on('click',()=>opts.onPick(p)); else m.bindPopup(pop(p),{closeButton:true,maxWidth:280});
    return m; };
  P.forEach(p=>{ (layers[p.category]=layers[p.category]||L.layerGroup().addTo(map)).addLayer(mk(p)); });
  const cats=Object.keys(CAT).filter(k=>layers[k]);
  if(opts.admin) chipsEl.style.display='none';
  chipsEl.innerHTML=cats.map(k=>`<button type="button" class="pcm-chip" data-c="${k}"><i style="background:${CAT[k][1]}">${icon(k)}</i>${CAT[k][0]} <b>${P.filter(p=>p.category===k).length}</b></button>`).join('');
  const renderList=()=>{ if(opts.admin) return; listEl.innerHTML=cats.filter(k=>on.has(k)&&k!=='sede').map(k=>`<h3><i style="background:${CAT[k][1]}">${icon(k)}</i>${CAT[k][0]}</h3>`+P.filter(p=>p.category===k).map(p=>`<div class="pcm-it"><div class="n"><b>${esc(p.name)}</b>${p.d!=null?`<small>${fd(p.d)} del Palacio de Congresos</small>`:''}${p.description&&!/del Palacio/.test(p.description)?`<small>${esc(p.description)}</small>`:''}</div><a href="${dir(p)}" target="_blank" rel="noopener">Cómo llegar</a></div>`).join('')).join(''); };
  chipsEl.onclick=e=>{ const b=e.target.closest('[data-c]'); if(!b) return; const k=b.dataset.c; if(on.has(k)){ on.delete(k); map.removeLayer(layers[k]); b.classList.add('off'); } else { on.add(k); layers[k].addTo(map); b.classList.remove('off'); } renderList(); };
  renderList();
  if(P.length){ const vp=P.filter(p=>p.visible!==false); const b=L.latLngBounds((vp.length?vp:P).map(p=>[p.lat,p.lng])); map.fitBounds(b,{padding:[40,40],maxZoom:16}); }
  if(sede&&!opts.admin){ L.circle([sede.lat,sede.lng],{radius:500,color:'#AA132E',weight:1.5,dashArray:'6 6',fillColor:'#AA132E',fillOpacity:.06,interactive:false}).addTo(map); }
  if(opts.onMapClick) map.on('click',ev=>opts.onMapClick(ev.latlng,map));
  setTimeout(()=>map.invalidateSize(),250);
  return {map,P,focus:(p)=>map.setView([p.lat,p.lng],17)};
}
window.PCMap={mount,CAT,dir,view,esc};
})();
