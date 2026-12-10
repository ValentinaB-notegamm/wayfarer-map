const districts=(()=>{
 const areas=[],borders=[],byCountry=new Map()
 let selected=new Set(),ready=false
 function parse(a){
  let j=0
  while(j<a.length){
   const land=a[j],code=String.fromCharCode(a[j++],a[j++]),n=a[j++]
   let area={code,rings:[]}
   for(let k=0;k<n;k++){
    let len=a[j++]*2,v=a.subarray(j,j+len);j+=len
    let l=Infinity,t=Infinity,r=-Infinity,b=-Infinity
    for(let i=0;i<len;i+=2){let x=v[i],y=v[i+1];l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)}
    const ring={v,l,t,r,b}
    if(land)area.rings.push(ring);else borders.push(ring)
   }
   if(land){areas.push(area);if(!byCountry.has(code))byCountry.set(code,[]);byCountry.get(code).push(area)}
  }
  ready=true
 }
 function contains(area,x,y){
  let yes=false
  for(const {v,l,t,r,b} of area.rings){
   if(x<l||x>r||y<t||y>b)continue
   for(let i=0,j=v.length-2;i<v.length;j=i,i+=2)
    if((v[i+1]>y)!==(v[j+1]>y)&&x<(v[j]-v[i])*(y-v[i+1])/(v[j+1]-v[i+1])+v[i])yes=!yes
  }
  return yes
 }
 function update(places){
  selected.clear()
  for(const p of places){
   if(p.wish)continue
   let x=(p.lng+180)*65536/360,y=(1-Math.asinh(Math.tan(p.lat*Math.PI/180))/Math.PI)*32768
   const region=(byCountry.get(p.c)||[]).find(a=>contains(a,x,y))||areas.find(a=>contains(a,x,y))
   if(region)selected.add(region)
  }
 }
 function trace(ring){
  if(!ring.path){
   const path=new Path2D(),v=ring.v
   path.moveTo(v[0],v[1]);for(let i=2;i<v.length;i+=2)path.lineTo(v[i],v[i+1])
   ring.path=path
  }
  return ring.path
 }
 function regionColor(country,custom){
  if(typeof custom==='string'&&/^#[a-f0-9]{6}$/i.test(custom))return custom
  const channels=[1,3,5].map(i=>parseInt(country.slice(i,i+2),16))
  const target=channels.reduce((a,b)=>a+b)>365?15:255
  return '#'+channels.map(x=>Math.round(x*.78+target*.22).toString(16).padStart(2,'0')).join('')
 }
 function paint(g,s,o,w,h,z,roads,color,land,custom){
  const visible=a=>a.r*s>=o.x&&a.l*s<=o.x+w&&a.b*s>=o.y&&a.t*s<=o.y+h
  const rgb=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16))
  const dark=rgb(land).reduce((a,b)=>a+b)<385
  const fill=regionColor(color,custom)
  g.save();g.globalAlpha=roads?.25:1;g.fillStyle=fill
  for(const area of selected){
   if(!area.rings.some(visible))continue
   if(!area.path){area.path=new Path2D();for(let a of area.rings)area.path.addPath(trace(a))}
   g.fill(area.path,'evenodd')
  }
  if(z>=3){
   g.globalAlpha=roads?.65:Math.min(.63,.26+(z-3)*.12)
   g.lineWidth=(z>=6?.95:.75)/s;g.strokeStyle=dark&&!roads?'#d5deec':'#546173'
   for(const a of borders)if(visible(a)&&Math.max(a.r-a.l,a.b-a.t)*s>1)g.stroke(trace(a))
  }
  g.restore()
 }
 async function load(){
  let res=await fetch('districts.bin')
  if(!res.ok)throw Error('districts')
  parse(new Float32Array(await res.arrayBuffer()))
 }
 return {load,update,paint,regionColor,get ready(){return ready}}
})()
