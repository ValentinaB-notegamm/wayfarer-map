const $=id=>document.getElementById(id), icons=()=>lucide.createIcons(), esc=x=>String(x??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;').replaceAll('>','&gt;'),uid=()=>crypto.randomUUID(), ru=new Intl.DisplayNames('ru',{type:'region'}),country=c=>{try{return ru.of(c)||c}catch{return c}},ic=n=>'<i data-lucide="'+n+'"></i>'
const themes={'Атлас':['#aed7ea','#f8f5e9','#a5d3b0','#f26033','#5869cb','#324e69'],'Полночь':['#13263e','#314865','#356c76','#ff9859','#ba99fa','#f4d3a0'],'Песок':['#dfebea','#f8ebd6','#ecc298','#b54731','#237b82','#73584c'],'Лаванда':['#c7d7ed','#faf6ff','#c7b9e9','#bd416c','#277d90','#624185'],
'Старинный атлас':['#b2b9a3','#f3e2bd','#cfad76','#903d29','#35605a','#71442c'],
'Северное сияние':['#132f42','#264a57','#368780','#ffc579','#c2a2ff','#a3f5dc'],
'Тоскана':['#b7d6d1','#f5ecd9','#baca91','#bd4c31','#6873a1','#80442d'],
'Гравюра':['#d2d6d7','#f9f8f3','#a7b0b4','#292b30','#766051','#424c51']}
const seaLabels=[
['Тихий океан',-10,-136,0],['Тихий океан',25,161,0],
['Атлантический океан',31,-41,0],['Атлантический океан',-23,-17,0],
['Индийский океан',-18,79,0],['Северный Ледовитый океан',82,44,0],
['Южный океан',-62,77,0],['Южный океан',-62,-125,0],
['Тихий океан',31,-151,3],['Тихий океан',-33,166,3],
['Атлантический океан',44,-22,3.5],['Атлантический океан',4,-29,3.5],
['Индийский океан',-33,99,3.5],['Северный Ледовитый океан',82,-147,3],
['Южный океан',-61,-7,3],
['Средиземное море',34.6,18,3.25],['Чёрное море',43.4,34.5,3.75],
['Баренцево море',74,38,3],['Карское море',75,70,3.5],['Море Лаптевых',76,126,3.25],
['Восточно-Сибирское море',73.5,162,3.5],['Чукотское море',70,-171,4],
['Берингово море',57,-178,5.25],['Берингово море',58,-174,3.25,5],
['Охотское море',54,149,3.25],['Японское море',40,135,4],
['Каспийское море',41,50.8,4.5],['Белое море',65.7,36.8,5.75],
['Азовское море',46.1,36.8,5.75],['Балтийское море',57,19.6,4.5],
['Северное море',56.4,3,4],['Норвежское море',67,2,3.5],
['Гренландское море',75,-5,3.5],['Море Бофорта',73,-141,3.5],
['Море Баффина',73,-66,4],['Море Лабрадор',58,-51,4],
['Карибское море',15,-75,3.25],['Саргассово море',27,-59,4],
['Аравийское море',13,65,3.25],['Красное море',20.5,38.4,5],
['Южно-Китайское море',13,114,3.75],['Восточно-Китайское море',28,125,4.75],
['Жёлтое море',35,123.5,5],['Филиппинское море',18,135,3.75],
['Коралловое море',-17,155,3.5],['Тасманово море',-39,159,3.25],
['Андаманское море',10,96,5],['Яванское море',-5,111,5],
['Море Банда',-5.7,127.5,5],['Море Сулавеси',3,123,5.25],
['Море Сулу',8.4,120.4,5.75],['Море Флорес',-7.7,121.5,6],
['Тиморское море',-12,126,5],['Арафурское море',-9,135,4.75],
['Море Бисмарка',-3,148,5.25],['Соломоново море',-9,154,5],
['Море Уэдделла',-69,-41,3.5],['Море Росса',-74,175,4.5],
['Море Амундсена',-71,-112,4],['Море Беллинсгаузена',-69,-88,4],
['Адриатическое море',42.5,16.4,5.75],['Ионическое море',37,18,5.25],
['Эгейское море',38.7,25,5.75],['Тирренское море',40.2,12.2,5.25],
['Лигурийское море',43.45,9.2,6.5],['Мраморное море',40.72,28.2,7],
['Балеарское море',40.4,1.8,6],['Море Альборан',36,-3.5,6],
['Критское море',35.9,25.5,6],['Ирландское море',53.7,-5,6],
['Кельтское море',49.9,-8,5.5],['Мексиканский залив',24,-90,3.5],
['Гудзонов залив',59,-85,3.5],['Бенгальский залив',13,88,3.75],
['Гвинейский залив',1,4,4],['Бискайский залив',45.8,-5.8,5],
['Персидский залив',26.5,52,5.5],['Аденский залив',12.8,48.4,5.5],
['Оманский залив',24.5,59,6],['Финский залив',59.95,26.2,6.5],
['Ботнический залив',62,19.3,5.75],['Сиамский залив',10,101.6,5.5],
['Калифорнийский залив',26,-110.6,6.25],['Залив Аляска',56,-146,4],
['Средиземное море',37.3,5,5],['Средиземное море',33.6,29,5]
]
const adjustments={
 labelSize:['Подписи моих мест',9,26,1,13,' пикс.'],
 atlasSize:['Надписи на карте',70,160,5,100,'%'],
 markerSize:['Размер значков',50,200,5,100,'%'],
 transparency:['Прозрачность плашек',0,100,5,0,'%']
}
function setting(key){
 const [,min,max,,base]=adjustments[key],value=data[key]
 return Number.isFinite(value)?Math.max(min,Math.min(max,value)):base
}

let data={colors:[...themes.Атлас],font:'M',shape:'Капля',labels:true,places:[['Стамбул','TR',41.01,28.97,'Istanbul','2025-09-18'],['Рим','IT',41.9,12.49,'Rome','2025-06-09'],['Амстердам','NL',52.37,4.9,'Amsterdam','2025-04-23'],['Париж','FR',48.86,2.35,'Paris','2025-04-18'],['Барселона','ES',41.39,2.17,'Barcelona','2025-04-12'],['Лиссабон','PT',38.72,-9.14,'Lisbon','2025-04-08'],['Лондон','GB',51.51,-.13,'London'],['Прага','CZ',50.08,14.43,'Prague'],['Афины','GR',37.98,23.73,'Athens']].map(([name,c,lat,lng,id,date])=>({name,c,lat,lng,id,date:date||'',wish:!date,photos:[id+'.jpg'],demo:true})),routes:[{name:'Весна в Европе',ids:['Lisbon','Barcelona','Paris','Amsterdam'],demo:true}]}
let db,atlas,cities,water,codes,regions,paths,lakes,rivers,all=[],wish=false,hit=[],pending=false,timer
const terrain=new Image();terrain.src='terrain.jpg';terrain.onload=schedule
const map=L.map('map',{zoomControl:false,attributionControl:false,zoomAnimation:false,zoomSnap:.25,maxZoom:19,maxBounds:[[-85,-180],[85,180]],maxBoundsViscosity:1})
const STREET_LEVEL=10
const streets=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{minZoom:STREET_LEVEL,maxZoom:19,crossOrigin:true,noWrap:true}).addTo(map)
streets.on('tileload tileerror load',schedule)
function overview(){let {x,y}=map.getSize();map.setView([46,10],Math.log2(Math.min(x/59,y/39)*360/256))}
function world(){map.setView([12,0],map.getMinZoom())}
function home(){document.querySelector('aside').classList.remove('open');fit()}
function fit(){let p=data.places;if(!p.length)return world();if(p.length===9&&p.every(v=>v.demo))return overview();map.fitBounds(p.map(v=>[v.lat,v.lng]),{padding:[65,92],maxZoom:9})}
function resize(){map.invalidateSize();map.setMinZoom(Math.ceil(Math.log2(Math.max(map.getSize().x,map.getSize().y)/256)*4)/4);schedule()}
resize();overview();map.on('move resize zoom',schedule);window.onresize=resize
function toast(s){clearTimeout(timer);$('msg').textContent=s;timer=setTimeout(()=>$('msg').textContent='',4200)}
function save(goal){if(!db)return toast('Хранилище недоступно. Скачайте копию.');let t=db.transaction('maps','readwrite');t.objectStore('maps').put(data,'v1');if(goal)t.oncomplete=()=>wayfarerGoal(goal);t.onabort=()=>toast('Не удалось сохранить. Скачайте копию карты.')}
function path(lines,close=true){let p=new Path2D();for(let line of lines){line.forEach(([x,y],i)=>i?p.lineTo(x,y):p.moveTo(x,y));if(close)p.closePath()}return p}
async function json(n){return (await fetch(n+'.json')).json()}
async function init(){
icons();try{let r=indexedDB.open('meridian',1);r.onupgradeneeded=()=>r.result.createObjectStore('maps');await new Promise((ok,no)=>{r.onerror=no;r.onsuccess=()=>{db=r.result;let a=db.transaction('maps').objectStore('maps').get('v1');a.onsuccess=()=>{if(a.result)data=a.result;ok()};a.onerror=no}})}catch{toast('Хранилище недоступно')}
districts.load().then(()=>{render(false)}).catch(()=>toast("Не удалось загрузить регионы. Обновите страницу."));render(false);fit();[atlas,cities,water,codes,regions]=await Promise.all(['atlas','cities','water','countries','regions'].map(json));paths=atlas.map(a=>path(a[4].flat()));lakes=path(water[0]);rivers=path(water[1],false);all=cities;schedule();document.fonts.ready.then(schedule);all=cities.concat(await json('small'));schedule();if($('q').value)search()}
// The travel journal groups Crimean places under Russia for its own totals.
function travelCountry(p){
 if(p.c==='RU')return 'RU'
 if(p.crimeanRegion)return 'RU'
 if(p.lng>=32 && p.lng<=37 && p.lat>=44 && p.lat<=47){
  const area=districts.locate(p)
  if(area?.code==='RU' && ['Крым','Севастополь'].includes(area.name))return 'RU'
 }
 return p.c
}
function catalogPlace(row){
 const [name,,c,lat,lng,region]=row
 const crimeanRegion=c==='UA' && ({'11':'Крым','20':'Севастополь'})[region]
 return {name,c:crimeanRegion?'RU':c,lat,lng,...(crimeanRegion?{crimeanRegion}:{})}
}
let cityHits=[]
function cityAt(x,y){
 let nearest=null,best=Infinity
 for(const hit of cityHits){
  const distance=Math.hypot(hit.x-x,hit.y-y)
  if(distance<=16 && distance<best){nearest=hit;best=distance}
 }
 if(nearest)return nearest.row
 return cityHits.find(hit=>Math.abs(x-hit.x)<=hit.width/2 && Math.abs(y-hit.y-10)<=hit.height/2)?.row
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(()=>{pending=false;if(!paths)return;let a=$('art'),d=Math.min(devicePixelRatio,2),{x,y}=map.getSize();a.width=x*d;a.height=y*d;draw(a.getContext('2d'),d);refreshCursor()})}}
function point(lat,lng){return map.latLngToContainerPoint([lat,lng])}
function drawScale(g,w,h,out){
 const narrow=!out&&window.innerWidth<=740
 const x=narrow?12:20,y=h-(narrow?75:35),max=Math.min(w*.32, w<700?104:150)
 const at=px=>map.containerPointToLatLng([x+9+px,y-6])
 const meters=map.distance(at(0),at(max))
 if(!(meters>0))return
 const base=10**Math.floor(Math.log10(meters))
 const value=[5,2,1].find(n=>n*base<=meters)*base
 const len=max*value/meters,txt=value>=1000?(value/1000)+' км':value+' м'
 g.save();g.font='800 11px M,Arial';g.textAlign='center';g.textBaseline='middle'
 const width=Math.max(len,g.measureText(txt).width)+18
 g.fillStyle='rgba(255,255,255,.9)';g.beginPath();g.roundRect(x,y-32,width,32,8);g.fill()
 g.fillStyle='#23394c';g.fillText(txt,x+width/2,y-22)
 const start=x+(width-len)/2
 g.strokeStyle='#23394c';g.lineWidth=1.6;g.beginPath();g.moveTo(start,y-13);g.lineTo(start,y-7);g.lineTo(start+len,y-7);g.lineTo(start+len,y-13);g.moveTo(start+len/2,y-7);g.lineTo(start+len/2,y-11);g.stroke();g.restore()
}
function draw(g,d,out=false){
let {x:w,y:h}=map.getSize(),z=map.getZoom(),s=2**(z-8),o=map.project(map.getCenter()).subtract([w/2,h/2]),[sea,land,green,pin,star,line]=data.colors,night=parseInt(land.slice(1,3),16)<115,ink=night?'#f5f6ff':'#344959',visited=new Set(data.places.filter(p=>!p.wish).map(travelCountry)),boxes=[],tiles=[...$('map').querySelectorAll('img.leaflet-tile-loaded')].filter(t=>t.naturalWidth),roads=Math.round(z)>=STREET_LEVEL&&tiles.length>0
g.scale(d,d);g.textAlign='center';g.textBaseline='middle'
if(!roads||out){g.fillStyle=sea;g.fillRect(0,0,w,h)}
if(roads&&out){let rect=$('map').getBoundingClientRect();for(let t of tiles){let a=t.getBoundingClientRect();g.drawImage(t,a.left-rect.left,a.top-rect.top,a.width+.5,a.height+.5)}}
g.save();g.translate(-o.x,-o.y);g.scale(s,s);g.lineWidth=.85/s;g.strokeStyle=night?'#778699':'#a29f8b'
paths.forEach((p,i)=>{let yes=visited.has(atlas[i][0]);if(roads&&!yes)return;g.fillStyle=yes?green:land;g.globalAlpha=roads?.16:1;g.fill(p,'evenodd');if(!roads)g.stroke(p)})
districts.paint(g,s,o,w,h,z,roads,green,land,data.regionColor)
if(!roads){if(terrain.naturalWidth&&z<STREET_LEVEL){g.globalCompositeOperation='multiply';g.globalAlpha=.69;g.drawImage(terrain,0,0,65536,65536);g.globalCompositeOperation='source-over';g.globalAlpha=1}g.fillStyle=sea;g.fill(lakes);g.save();g.strokeStyle=sea;g.lineWidth=(z<4?1.05:1.25)/s;g.lineJoin='round';g.lineCap='round';g.stroke(rivers);g.globalAlpha=night?.32:.19;g.strokeStyle=night?'#97dfff':'#29688b';g.stroke(rivers);g.restore()}
g.globalAlpha=1
g.lineJoin='round'
for(let [width,color] of [[3.1,'rgba(255,255,255,.80)'],[1.65,'#536979']]){
 g.lineWidth=width/s
 g.strokeStyle=color
 paths.forEach((path,i)=>{if(visited.has(atlas[i][0]))g.stroke(path)})
}
g.restore()
function space(x,y,wid,ht,force=false){let a=[x-wid/2,y-ht/2,x+wid/2,y+ht/2];if(!force&&boxes.some(b=>a[0]<b[2]&&a[1]<b[3]&&a[2]>b[0]&&a[3]>b[1]))return false;boxes.push(a);return true}
let pins=data.places.map(p=>({...point(p.lat,p.lng),p}));if(!out){hit=[];cityHits=[]}
for(let r of data.routes){let pts=r.ids.map(id=>pins.find(a=>a.p.id===id)).filter(Boolean);g.beginPath();pts.forEach(({x,y},i)=>{if(!i)return g.moveTo(x,y);let a=pts[i-1];g.quadraticCurveTo((x+a.x)/2+(y-a.y)*.18,(y+a.y)/2-(x-a.x)*.18,x,y)});g.lineWidth=4;g.strokeStyle='#ffffffc0';g.stroke();g.lineWidth=2.4;g.setLineDash([6,5]);g.strokeStyle=line;g.stroke();g.setLineDash([])}
const scalePin=setting('markerSize')/100,fs=setting('labelSize'),baseScale=setting('atlasSize')/100,alpha=1-setting('transparency')/100
const historic=land==='#f3e2bd',typeface=data.font
const hh=fs+11,offset=15*scalePin
for(let {x,y} of pins)if(x>-50&&x<w+50&&y>-40&&y<h+80)space(x,y-offset,34*scalePin,36*scalePin,true)
for(let {x,y,p} of pins){
 if(x<-100||x>w+100||y<-50||y>h+85)continue
 g.font='800 '+fs+'px '+typeface
 let wid=g.measureText(p.name).width+18,gap=wid/2+18*scalePin+2
 let pos=data.labels&&[[x,y+hh/2+4*scalePin+2],[x,y-34*scalePin-hh/2-3],[x+gap,y-offset],[x-gap,y-offset]].find(([u,v])=>u>wid/2&&u<w-wid/2&&v>hh/2&&v<h-hh/2&&space(u,v,wid+3,hh+2))
 if(pos){
  g.save();g.globalAlpha=alpha;g.shadowColor='#16345144';g.shadowBlur=6*d;g.shadowOffsetY=2*d;g.fillStyle=historic?'#fff4d9':'white';g.beginPath();g.roundRect(pos[0]-wid/2,pos[1]-hh/2,wid,hh,7);g.fill();g.restore()
  g.save();g.fillStyle=historic?'#593923':'#1d3447'
  if(alpha<.65){g.lineJoin='round';g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.84)';g.strokeText(p.name,...pos)}
  g.fillText(p.name,...pos);g.restore()
 }
 if(!out)hit.push({x,y,p,pos,wid,hh,offset,radius:Math.max(14,19*scalePin)})
}
if(!roads){
function label(x,y,t,size,type,row){size=Math.round(size*baseScale);if(x<0||x>w||y<0||y>h)return;g.font=(type===2?'italic ':type?'800 ':'600 ')+size+'px '+(type===2?'Georgia':typeface);if(!space(x,y,g.measureText(t).width+12,size+9))return;g.lineWidth=3;g.strokeStyle=night?'#1f304b99':'#ffffff88';g.strokeText(t,x,y);g.fillStyle=type===2?(night?'#86aec9':'#457d9b'):ink;g.fillText(t,x,y);if(!type){g.beginPath();g.arc(x,y-10,2.9,0,Math.PI*2);g.strokeStyle=night?'#253348':'#fff';g.lineWidth=1;g.stroke();g.fill();if(!out)cityHits.push({x,y:y-10,width:g.measureText(t).width,height:size+4,row})}}
const waterInk=(()=>{
 const [r,g,b]=[1,3,5].map(i=>parseInt(sea.slice(i,i+2),16))
 return r*.299+g*.587+b*.114<132?'#bcdfef':historic?'#475d53':'#305e77'
})()
for(const [title,lat,lon,min,max=9.5] of seaLabels){
 if(z<min||z>max)continue
 const {x,y}=point(lat,lon)
 if(x<0||x>w||y<0||y>h)continue
 const ocean=title.endsWith('океан'),size=Math.round((ocean?(z<3?14:18):z<5?13:15)*baseScale)
 g.font='italic '+size+'px Georgia,serif'
 let lines=[title]
 if(g.measureText(title).width>(ocean?165:114)*2**Math.min(1,z-4)){
  const split=title.lastIndexOf(' ')
  if(split>0)lines=[title.slice(0,split),title.slice(split+1)]
 }
 const tw=Math.max(...lines.map(t=>g.measureText(t).width)),th=lines.length*(size+2)
 if(x<tw/2+3||x>w-tw/2-3||y<th/2+2||y>h-th/2-2||!space(x,y,tw+12,th+6))continue
 g.save();g.lineWidth=3;g.lineJoin='round';g.strokeStyle=sea+'bc';g.fillStyle=waterInk
 lines.forEach((t,i)=>{const v=y+(i-(lines.length-1)/2)*(size+2);g.strokeText(t,x,v);g.fillText(t,x,v)})
 g.restore()
}
for(let [c,n,[a,b],m] of atlas)if(m<=z+.25&&n)label(a*s-o.x,b*s-o.y,n.toUpperCase(),m<3?13:11,1)
let pool=z>=7?all:cities,center=map.getCenter(),dx=(w+20)*180/(s*65536),dy=(h+30)*180/(s*65536);for(let i=0;i<Math.min(pool.length,z<3?80:z<4?450:z<5?1800:z<6?5500:pool.length);i++){let row=pool[i];if(Math.abs(row[4]-center.lng)>dx||Math.abs(row[3]-center.lat)>dy)continue;let [n,,c,a,b]=row;let {x,y}=point(a,b);label(x,y+10,n,11,0,row)}}
for(let {x,y,p} of pins){if(x<-45||x>w+45||y<-45||y>h+85)continue;g.save();g.translate(x,y-offset);g.scale(scalePin,scalePin);g.fillStyle=p.wish?star:pin;g.strokeStyle='white';g.lineWidth=2;g.shadowBlur=5*d;g.shadowColor='#15243066';g.shadowOffsetY=2*d;g.beginPath();if(data.shape==='Звезда'){
 for(let k=0;k<10;k++){let a=k*Math.PI/5,r=k%2?8:17;g.lineTo(Math.sin(a)*r,-2-Math.cos(a)*r)}
 g.closePath();g.lineJoin='round'
}else if(data.shape==='Булавка'){
 g.moveTo(-1.8,-3);g.lineTo(0,15);g.lineTo(1.8,-3);g.closePath();g.stroke();g.fill()
 g.beginPath();g.arc(0,-7,10.5,0,Math.PI*2)
}else if(data.shape==='Капля'){g.moveTo(0,16);g.bezierCurveTo(-4,11,-13,3,-13,-4);g.arc(0,-4,13,Math.PI,2*Math.PI);g.bezierCurveTo(13,3,4,11,0,16)}else if(data.shape==='Ромб'){g.moveTo(0,-18);g.lineTo(14,-3);g.lineTo(0,12);g.lineTo(-14,-3);g.closePath()}else g.arc(0,-3,12,0,7);g.fill();g.shadowColor='transparent';g.stroke();g.fillStyle='white';g.beginPath();
if(data.shape==='Булавка')g.translate(0,-3)
if(data.shape==='Звезда'){g.translate(0,1);g.scale(.74,.74)}
if(p.wish){for(let j=0;j<10;j++){let a=Math.PI*j/5,r=j%2?3.5:7.8;g.lineTo(r*Math.sin(a),-4-r*Math.cos(a))}}else g.arc(0,-4,4.6,0,7);g.fill();g.restore()}
drawScale(g,w,h,out)
if(out){g.fillStyle='white';g.fillRect(0,h-21,w,21);g.fillStyle='#314861';g.font='11px Arial';g.fillText('Wayfarer — карта моих путешествий · Natural Earth · GeoNames CC BY · © OpenStreetMap contributors · openstreetmap.org/copyright',w/2,h-10,w-8)}}
const modal=$('modal'),find=id=>data.places.find(p=>p.id===id),seen=()=>data.places.filter(p=>!p.wish),btn=(t,f,cl='')=>'<button type="button" class="'+cl+'" onclick="'+f+'">'+t+'</button>',opts=(arr,val)=>arr.map(([k,v])=>'<option value="'+esc(k)+'" '+(val===k?'selected':'')+'>'+esc(v)+'</option>').join(''),lab=(t,h)=>'<label>'+t+h+'</label>'
function show(t,s){modal.innerHTML='<div class="row"><h2>'+esc(t)+'</h2>'+btn(ic('x'),'modal.close()')+'</div>'+s;if(!modal.open)modal.showModal();modal.scrollTop=0;icons()}
modal.onclick=e=>{if(e.target===modal&&e.target.closest('dialog')&&!modal.matches(':hover'))modal.close()}
function plural(n,a,b,c){return n%100>=11&&n%100<=14?c:n%10===1?a:n%10>=2&&n%10<=4?b:c}
function render(store=true,goal){
if(districts.ready)districts.update(data.places)
let n=seen().length,k=new Set(seen().map(travelCountry).filter(Boolean)).size,m=data.routes.length
$('summary').innerHTML=[['map-pin',n,plural(n,'место','места','мест')],['globe',k,plural(k,'страна','страны','стран')],['layers',districts.ready?districts.selected.size:'…',plural(districts.selected.size,'регион','региона','регионов')],['route',m,plural(m,'маршрут','маршрута','маршрутов')]].map(([i,a,b])=>'<span>'+ic(i)+'<b>'+a+'</b>'+b+'</span>').join('')
$('tabs').innerHTML=['Посещены','В планах'].map((v,i)=>btn(v+' <b>'+(i?data.places.length-n:n)+'</b>','wish='+!!i+';render(false)',!!i===wish?'sel':'')).join('')
$('list').innerHTML=data.places.map((p,i)=>p.wish!==wish?'':btn((p.photos.length?'<img class="thumb" src="'+esc(p.photos[0])+'">':'<span class="thumb">'+ic('map-pin')+'</span>')+'<span><strong>'+esc(p.name)+'</strong><span class="sub">'+esc(country(travelCountry(p)))+'</span></span><span class="date">'+(p.date?new Date(p.date+'T12:00').toLocaleDateString('ru',{day:'numeric',month:'short',year:'numeric'}).replace(' г.',''):ic('chevron-right'))+'</span>','focusPlace('+i+')','entry')).join('')||'<p>Найдите место через поиск или нажмите на карту.</p>'
$('foot').innerHTML=data.places.some(p=>p.demo)?'Пример карты '+btn('Убрать пример','clearDemo()'):'Сохранение в браузере '+btn('Копия карты','exportsMenu()')
$('legend').innerHTML='<i style="background:'+data.colors[3]+'"></i><span>Посещено</span><i style="background:'+data.colors[4]+'"></i><span>В планах</span><i style="width:24px;border-radius:0;height:0;border-top:2px dashed '+data.colors[5]+'"></i><span>Маршрут</span>'
icons();schedule();if(store)save(goal)}
function clean(){data.routes.forEach(r=>r.ids=r.ids.filter(find));data.routes=data.routes.filter(r=>r.ids.length>1)}
function clearDemo(){show('Убрать пример?','<p>Удалятся демонстрационные места и маршрут. Ваши собственные отметки останутся.</p>'+btn('Убрать пример','removeDemo()','orange wide'))}
function removeDemo(){data.places=data.places.filter(p=>!p.demo);data.routes=data.routes.filter(r=>!r.demo);clean();modal.close();render();home()}
function focusPlace(i){let p=data.places[i];document.querySelector('aside').classList.remove('open');map.setView([p.lat,p.lng],Math.max(map.getZoom(),5));edit(p)}
function add(){if($('q').value.trim()&&matches.length)return choose(0);$('q').focus();$('results').innerHTML='<p style="padding:0 12px">Введите название или выберите точку на карте.</p>'+btn('Выбрать точку на карте','pick()')}
function pick(){document.querySelector('aside').classList.remove('open');$('results').innerHTML='';toast('Нажмите на нужную точку карты')}
let matches=[],delay
function norm(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim()}
function search(){let v=norm($('q').value);matches=[];if(!v){$('results').innerHTML='';return}let rest=[];for(let a of all){let n=norm(a[0]),b=norm(a[1]);if(n===v||b===v)matches.push(a);else if(rest.length<12&&(n.startsWith(v)||b.startsWith(v)))rest.push(a);if(matches.length>=10)break}matches=matches.concat(rest).slice(0,10);$('results').innerHTML=matches.map((row,i)=>{const [n,b,c,x,y,r]=row,place=catalogPlace(row);return btn('<span>'+esc(n)+'<span class="sub">'+esc([country(travelCountry(place)),place.crimeanRegion||regions[c+'.'+r]].filter(Boolean).join(' · '))+'</span></span>','choose('+i+')')}).join('')||btn('Указать место на карте','pick()')}
$('q').oninput=()=>{clearTimeout(delay);delay=setTimeout(search,160)};$('q').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();clearTimeout(delay);search();add()}if(e.key==='Escape')$('results').innerHTML=''};document.addEventListener('click',e=>{if(!e.target.closest('.search,.orange'))$('results').innerHTML=''})
function choose(i){clearTimeout(delay);const place=catalogPlace(matches[i]);let {lat,lng}=place;$('q').value='';$('results').innerHTML='';document.querySelector('aside').classList.remove('open');map.setView([lat,lng],6);edit({...place,wish,photos:[]})}
function mapHit(x,y){
 return hit.find(a=>Math.hypot(a.x-x,a.y-a.offset-y)<a.radius||
   a.pos&&Math.abs(x-a.pos[0])<a.wid/2&&Math.abs(y-a.pos[1])<a.hh/2+1)
}
const surface=$('map')
let hoverPoint=null,draggingMap=false
function refreshCursor(){
 surface.classList.toggle('over-place',!!(hoverPoint&&!draggingMap&&(mapHit(hoverPoint.x,hoverPoint.y)||cityAt(hoverPoint.x,hoverPoint.y))))
}
surface.addEventListener('pointermove',e=>{
 if(e.pointerType==='touch')return
 hoverPoint=map.mouseEventToContainerPoint(e)
 refreshCursor()
})
surface.addEventListener('pointerleave',()=>{hoverPoint=null;refreshCursor()})
map.on('dragstart',()=>{
 draggingMap=true
 surface.classList.add('panning')
 surface.parentNode.querySelectorAll('.map-wave').forEach(a=>a.remove())
 refreshCursor()
})
map.on('dragend',()=>{
 draggingMap=false
 surface.classList.remove('panning')
 refreshCursor()
})
surface.addEventListener('pointerdown',e=>{
 if(e.button!==0||!e.isPrimary||e.shiftKey||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const {x,y}=map.mouseEventToContainerPoint(e)
 const wave=document.createElement('span')
 wave.className='map-wave'
 wave.setAttribute('aria-hidden','true')
 wave.style.left=x+'px';wave.style.top=y+'px'
 surface.parentNode.append(wave)
 wave.addEventListener('animationend',()=>wave.remove(),{once:true})
 setTimeout(()=>wave.remove(),850)
})
map.on('click',e=>{if(!paths)return;let {x,y}=e.containerPoint,p=mapHit(x,y);if(p)return edit(p.p)

const visibleCity=cityAt(x,y)
if(visibleCity)return edit({...catalogPlace(visibleCity),wish,photos:[]})
let {lat,lng}=e.latlng,near=null,dist=Math.min(.12,14*360/(256*2**map.getZoom()));for(let t of all){if(Math.abs(t[3]-lat)>dist)continue;let h=Math.hypot(t[3]-lat,(t[4]-lng)*Math.cos(lat*Math.PI/180));if(h<dist){near=t;dist=h}}
if(near)return edit({...catalogPlace(near),wish,photos:[]});
let xy=map.project(e.latlng,8),g=document.createElement('canvas').getContext('2d'),idx=paths.findIndex(a=>g.isPointInPath(a,xy.x,xy.y,'evenodd'));edit({lat,lng,name:$('q').value,c:atlas[idx]?.[0]||'',wish,photos:[]})})
let draft
function edit(p){if(!codes)return toast('Карта загружается');draft=structuredClone(p);show(p.id?'Место на карте':'Добавить место','<form id="place">'+lab('Название','<input id="name" maxlength="90" required value="'+esc(p.name)+'">')+lab('Страна','<select id="code">'+opts([['','Без страны'],...Object.keys(codes).map(k=>[k,country(k)]).sort((a,b)=>a[1].localeCompare(b[1],'ru'))],travelCountry(p))+'</select>')+'<div class="flex">'+lab('Статус','<select id="status">'+opts([['0','Посещено'],['1','В планах']],p.wish?'1':'0')+'</select>')+lab('Дата поездки','<input type="date" id="date" value="'+esc(p.date)+'">')+'</div>'+lab('Впечатления','<textarea rows="3" id="notes" placeholder="Что запомнилось?">'+esc(p.notes)+'</textarea>')+'<div class="photos" id="photos"></div><p>'+p.lat.toFixed(5)+', '+p.lng.toFixed(5)+(p.demo?' · Изменённая запись станет вашей':'')+'</p><div class="row">'+(p.id?btn('Удалить','del()','danger'):'')+'<button id="submit" class="orange">Сохранить</button></div></form>');photos()
$('place').onsubmit=e=>{e.preventDefault();let name=$('name').value.trim();if(!name)return;let v={...draft,id:p.id||uid(),demo:false,name,c:$('code').value,date:$('date').value,notes:$('notes').value,wish:$('status').value==='1'};if(p.id)Object.assign(p,v);else data.places.unshift(v);wish=v.wish;modal.close();render(true,p.id?null:'place_added');$('list').scrollTop=0}}
function photos(){$('photos').innerHTML=draft.photos.map((s,i)=>'<div><img src="'+esc(s)+'">'+btn('Убрать фото','draft.photos.splice('+i+',1);photos()','danger')+'</div>').join('')}
function del(){if(confirm(draft.photos.length?'Удалить место и его фотографии?':'Удалить место?')){data.places=data.places.filter(p=>p.id!==draft.id);clean();modal.close();render()}}
function distance(r){return Math.round(r.ids.slice(1).reduce((s,id,i)=>{let a=find(id),b=find(r.ids[i]);return s+map.distance([a.lat,a.lng],[b.lat,b.lng])},0)/1000)}
function routes(){show('Маршруты',data.routes.map((r,i)=>btn('<span>'+esc(r.name)+' · '+distance(r)+' км<span class="sub">'+r.ids.map(id=>esc(find(id).name)).join(' → ')+'</span></span>','route('+i+')','entry')).join('')+(data.places.length>=2?btn('Создать маршрут','route(-1)','orange wide'):'<p>Добавьте хотя бы два места на карту.</p>')+'<p>Длина рассчитана по прямой между остановками.</p>')}
let trip
function route(i){trip=structuredClone(data.routes[i]||{name:'',ids:[]});show('Маршрут',lab('Название','<input id="rname" placeholder="Моё путешествие" value="'+esc(trip.name)+'">')+'<div id="steps"></div><div class="flex"><select id="sel">'+opts(data.places.map(p=>[p.id,p.name]),'')+'</select>'+btn('Добавить точку','step()','muted')+'</div>'+btn('Сохранить маршрут','finish('+i+')','orange wide')+(i>=0?btn('Удалить маршрут','dropRoute('+i+')','danger wide'):''));steps()}
function steps(){$('steps').innerHTML=trip.ids.map((id,i)=>'<div class="row">'+(i+1)+'. '+esc(find(id).name)+'<section>'+(i?btn('↑','up('+i+')'):'')+btn('×','trip.ids.splice('+i+',1);steps()')+'</section></div>').join('')}
function step(){if(trip.ids.at(-1)!==$ ('sel').value)trip.ids.push($('sel').value);steps()}
function up(i){trip.ids.splice(i-1,0,trip.ids.splice(i,1)[0]);steps()}
function finish(i){if(trip.ids.length<2)return alert('Добавьте минимум две остановки');trip.name=$('rname').value.trim()||'Моё путешествие';trip.demo=false;if(i<0)data.routes.push(trip);else data.routes[i]=trip;render(true,'route_saved');fit();routes()}
function dropRoute(i){if(confirm('Удалить маршрут?')){data.routes.splice(i,1);render();routes()}}
function regionStats(){
 const rows=[...districts.selected].sort(([a,x],[b,y])=>y.size-x.size||a.name.localeCompare(b.name,'ru'))
 if(!rows.length)return ''
 return '<h3>Посещённые населённые пункты по регионам</h3>'+rows.map(([area,places])=>
  '<div class="row"><span>'+esc(area.name)+'<span class="sub">'+esc(country(area.code))+'</span></span><b>'+places.size+'</b></div>'
 ).join('')
}
function stats(){let a=seen(),counts={};for(let p of a)counts[travelCountry(p)]=(counts[travelCountry(p)]||0)+1;show('Статистика','<p>Посещено мест — '+a.length+' · В планах — '+(data.places.length-a.length)+'<br>Маршрутов — '+data.routes.length+'<br>По прямой между остановками — '+data.routes.reduce((s,r)=>s+distance(r),0).toLocaleString('ru')+' км</p><h3>Посещённые места по странам</h3>'+Object.entries(counts).sort((a,b)=>b[1]-a[1]).map(([c,n])=>'<div class="row">'+esc(country(c)||'Без страны')+'<progress max="'+a.length+'" value="'+n+'"></progress>'+n+'</div>').join('')+regionStats()+(a.some(p=>p.demo)?'<p>Включены места из примера.</p>':''))}
const fonts=['M','Georgia','Arial','Verdana'],shapes=['Капля','Круг','Ромб','Звезда','Булавка']
function colorControls(){
 return ['Вода','Суша','Посещённые страны','Посещено','В планах','Маршрут'].map((n,i)=>{
  let row='<label class="row">'+n+'<input style="width:85px" type="color" value="'+data.colors[i]+'" oninput="setMapColor('+i+',this.value)"></label>'
  if(i===2)row+='<div class="row"><label for="regionFill" style="margin:0">Посещённые регионы</label><section style="gap:5px"><button id="regionAuto" type="button" class="muted" aria-pressed="'+(!data.regionColor)+'" title="Подбирать оттенок по цвету страны" onclick="setRegionColor(null)">Авто</button><input id="regionFill" type="color" style="width:85px" value="'+districts.regionColor(data.colors[2],data.regionColor)+'" oninput="setRegionColor(this.value)"></section></div>'
  return row
 }).join('')
}
function setMapColor(i,value){
 data.colors[i]=value
 document.querySelectorAll('.palettes button').forEach((b,j)=>b.setAttribute('aria-pressed',String(Object.values(themes)[j].every((v,k)=>v===data.colors[k]))))
 if(i===2&&!data.regionColor)$('regionFill').value=districts.regionColor(value)
 schedule()
}
function setRegionColor(value){
 data.regionColor=value
 $('regionAuto').setAttribute('aria-pressed',String(!value))
 if(!value)$('regionFill').value=districts.regionColor(data.colors[2])
 schedule()
}
function sliderRows(){
 return Object.entries(adjustments).map(([key,[title,min,max,step,base,unit]])=>{
 const v=setting(key)
 return '<label class="slider"><span>'+title+'<output>'+v+unit+'</output></span><input type="range" min="'+min+'" max="'+max+'" step="'+step+'" value="'+v+'" data-key="'+key+'" oninput="adjust(this)"></label>'
 }).join('')
}
function adjust(input){
 const key=input.dataset.key
 data[key]=+input.value
 input.parentNode.querySelector('output').textContent=input.value+adjustments[key][5]
 schedule()
}
function resetSizes(){
 for(const key of Object.keys(adjustments))delete data[key]
 $('sliders').innerHTML=sliderRows();schedule()
}
function palettes(){
 return '<div class="palettes">'+Object.entries(themes).map(([name,colors],i)=>'<button type="button" aria-pressed="'+colors.every((c,j)=>c===data.colors[j])+'" onclick="theme('+i+')"><span>'+colors.map(c=>'<i style="background:'+c+'"></i>').join('')+'</span>'+name+'</button>').join('')+'</div>'
}
function styles(){
 modal.classList.add('styling')
 show('Оформление',palettes()+'<div class="row"><strong>Подписи и значки</strong>'+btn('Сбросить','resetSizes()','muted')+'</div><div id="sliders">'+sliderRows()+'</div>'+'<div class="flex">'+lab('Шрифт','<select onchange="data.font=this.value;schedule()">'+opts(fonts.map(f=>[f,f==='M'?'Manrope':f]),data.font)+'</select>')+lab('Значок','<select onchange="data.shape=this.value;schedule()">'+opts(shapes.map(f=>[f,f]),data.shape)+'</select>')+'</div><label><input type="checkbox" '+(data.labels?'checked':'')+' onchange="data.labels=this.checked;schedule()"> Подписи моих мест</label><details><summary>Свои цвета</summary>'+colorControls()+'</details><p>На уровне улиц используется стандартное оформление OpenStreetMap.</p>'+btn('Готово','modal.close()','dark wide'));modal.onclose=()=>{modal.onclose=null;modal.classList.remove('styling');render()}}
function theme(i){data.colors=Object.values(themes)[i].slice();styles();schedule()}
function download(blob,file){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=file;a.click();if(file==='wayfarer.png')wayfarerGoal('png_download');if(file==='wayfarer.json')wayfarerGoal('backup_download');setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function exportsMenu(){show('Экспорт карты','<p>В PNG попадёт видимая область без панели управления. Детализация улиц соответствует загруженной карте.</p><select id="size"><option>4000</option><option>6000</option><option>2400</option></select><p>Пикселей по длинной стороне</p>'+btn('Скачать PNG','png()','dark wide')+'<h3>Копия для переноса</h3><p>Данные хранятся только в этом браузере. Сохраните копию перед очисткой данных или сменой устройства.</p>'+btn('Скачать копию карты','backup()','muted wide')+lab('Восстановить из копии','<input type="file" accept=".json" onchange="restore(this.files[0])">')+'<p>Карта — Natural Earth, © OpenStreetMap contributors. Поиск — GeoNames CC BY 4.0. Фотографии примера — Unsplash.</p>')}
function png(){if(!districts.ready||!paths||streets.isLoading())return alert('Дождитесь загрузки карты');let a=document.createElement('canvas'),{x,y}=map.getSize(),d=+$('size').value/Math.max(x,y);a.width=Math.round(x*d);a.height=Math.round(y*d);try{draw(a.getContext('2d'),d,true);a.toBlob(b=>b?download(b,'wayfarer.png'):alert('Выберите меньший размер'))}catch{alert('Не удалось экспортировать этот масштаб. Попробуйте отдалить карту.')}}
async function backup(){let copy=structuredClone(data);for(let p of copy.places)for(let i in p.photos)if(!p.photos[i].startsWith('data:')){let blob=await (await fetch(p.photos[i])).blob();p.photos[i]=await new Promise(ok=>{let f=new FileReader();f.onload=()=>ok(f.result);f.readAsDataURL(blob)})}download(new Blob([JSON.stringify(copy)],{type:'application/json'}),'wayfarer.json')}
async function restore(f){if(!f)return;try{let a=JSON.parse(await f.text());if(!fonts.includes(a.font)||!shapes.includes(a.shape)||!Array.isArray(a.colors)||a.colors.length!==6||!a.colors.every(c=>/^#[0-9a-f]{6}$/i.test(c))||!a.places.every(p=>typeof p.name==='string'&&typeof p.id==='string'&&typeof p.wish==='boolean'&&typeof p.c==='string'&&Number.isFinite(p.lat)&&Math.abs(p.lat)<=90&&Number.isFinite(p.lng)&&Math.abs(p.lng)<=180&&p.photos.every(s=>/^data:image\/(jpeg|png|webp);base64,/.test(s)))||!a.routes.every(r=>Array.isArray(r.ids)&&typeof r.name==='string'))throw Error();if(confirm('Заменить текущую карту данными из копии?')){data=a;clean();modal.close();render();home()}}catch{alert('Не удалось прочитать копию карты')}}
init().catch(e=>{console.error(e);toast('Ошибка загрузки. Обновите страницу.')})

function applyAppearance(night){
 document.documentElement.classList.toggle('orbita',night)
 const b=$('appearance'),title=night?'Светлая тема':'Тёмная тема'
 b.title=title;b.setAttribute('aria-label',title)
 b.innerHTML=ic(night?'sun':'moon')+'<span>'+title+'</span>'
 icons()
}
function toggleAppearance(){
 let night=!document.documentElement.classList.contains('orbita')
 applyAppearance(night)
 try{localStorage.setItem('wayfarer.theme',night?'night':'light')}catch{}
}
try{applyAppearance(localStorage.getItem('wayfarer.theme')==='night')}catch{}

// Яндекс Метрика для Wayfarer
const metricId = 115012509;
const metricsChoice = 'wayfarer.metrics.v1';
let metricsAllowed = false;

function startWayfarerMetrics() {
  if (metricsAllowed) return;
  metricsAllowed = true;

  window.ym = window.ym || function () {
    (window.ym.a = window.ym.a || []).push(arguments);
  };

  if (!document.getElementById('wayfarer-metrika-script')) {
    window.ym.l = Date.now();
    const script = document.createElement('script');
    script.id = 'wayfarer-metrika-script';
    script.async = true;
    script.src = 'https://mc.yandex.ru/metrika/tag.js';
    document.head.append(script);
  }

  window.ym(metricId, 'init', {
    clickmap: false,
    trackLinks: false,
    webvisor: false,
    accurateTrackBounce: true
  });
}

function wayfarerGoal(name) {
  if (metricsAllowed) window.ym(metricId, 'reachGoal', name);
}

function chooseWayfarerMetrics(choice) {
  try {
    localStorage.setItem(metricsChoice, choice);
  } catch {
    // Если браузер запрещает хранение, выбор действует до закрытия страницы.
  }

  document.getElementById('metrics-choice')?.remove();

  if (choice === 'yes') {
    startWayfarerMetrics();
  } else if (metricsAllowed) {
    metricsAllowed = false;
    window.ym(metricId, 'destruct');
  }
}

function askWayfarerMetrics() {
  if (document.getElementById('metrics-choice')) return;

  const panel = document.createElement('section');
  panel.id = 'metrics-choice';
  panel.setAttribute('aria-label', 'Настройки аналитики');
  panel.style.cssText = `
    position: fixed; bottom: 16px; left: 12px; z-index: 2100;
    box-sizing: border-box; width: min(360px, calc(100vw - 24px));
    padding: 16px; border: 1px solid #cdd7de; border-radius: 12px;
    background: #fff; color: #203449; box-shadow: 0 3px 20px #0003;
  `;

  panel.innerHTML = `
    <strong>Разрешить Яндекс Метрику?</strong>
    <p style="color:#33485c">
      Метрика использует cookies для статистики посещений.
      Когда вы добавляете место, сохраняете маршрут или скачиваете
      карту, в событие передаётся только название действия.
      Выбор можно изменить по ссылке «Аналитика» внизу карты.
    </p>
    <div style="display:flex;gap:8px;flex-wrap:wrap">
      <button type="button" data-choice="yes">Разрешить</button>
      <button type="button" data-choice="no">Отказаться</button>
    </div>
  `;

  panel.querySelectorAll('button').forEach(button => {
    button.onclick = () => chooseWayfarerMetrics(button.dataset.choice);
  });
  document.body.append(panel);
}

if (['wayfarer-map.ru', 'www.wayfarer-map.ru'].includes(location.hostname)) {
  const link = document.createElement('a');
  link.href = '#analytics';
  link.textContent = 'Аналитика';
  link.onclick = event => {
    event.preventDefault();
    askWayfarerMetrics();
  };
  document.querySelector('article small')?.append(' · ', link);

  let choice;
  try {
    choice = localStorage.getItem(metricsChoice);
  } catch {
    // Можно спросить согласие и при отключённом хранилище.
  }

  if (choice === 'yes') startWayfarerMetrics();
  else if (choice !== 'no') askWayfarerMetrics();
}
