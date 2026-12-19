const rails=[document.querySelector('#izquierda'),document.querySelector('#derecha')];
const photo=document.querySelector('#foto');
const label=document.querySelector('#nombre-color');
const note=document.querySelector('#aviso');
const standard=note.textContent;
const all=await fetch('./colores.json?v=camisetas2').then(r=>{if(!r.ok) throw Error('catálogo');return r.json()}).catch(()=>[]);
const cached=new Map();let serial=0;
function loadImage(c){if(cached.has(c.id))return cached.get(c.id);const im=new Image();im.src=c.src;cached.set(c.id,im);return im}
async function select(c,{initial=false}={}){
 const token=++serial;
 try{await loadImage(c).decode()}catch{if(token===serial)note.textContent='No se pudo cargar este color.';return}
 if(token!==serial)return;
 photo.src=c.src;photo.style.filter=c.tinte ? `url(#tinte-${c.tinte}) drop-shadow(0 11px 9px #29192220)` : "";photo.alt='Camiseta de color '+c.name.toLowerCase();
 label.textContent=c.name;note.textContent=standard;
 for(const button of rails.flatMap(x=>[...x.children]))button.setAttribute('aria-pressed',String(button.dataset.id===c.id));
 if(!initial){const url=new URL(location.href);url.searchParams.set('color',c.id);history.replaceState(null,'',url)}
}
for(const [index,c] of all.entries()){
 const b=document.createElement('button');b.className='color';b.type='button';b.dataset.id=c.id;b.title=c.name;b.setAttribute('aria-label',c.name);b.setAttribute('aria-pressed','false');
 const circle=document.createElement('span');circle.className='muestra';circle.style.setProperty('--swatch',c.hex);circle.setAttribute('aria-hidden','true');
 const name=document.createElement('span');name.className='nombre';name.textContent=c.name;b.append(circle,name);
 rails[index<Math.ceil(all.length/2)?0:1].append(b);b.onclick=()=>select(c);b.onpointerenter=()=>loadImage(c);
}
const wanted=new URL(location.href).searchParams.get('color');
if(all.length)void select(all.find(x=>x.id===wanted)??all[0],{initial:true});
else note.textContent='No se cargó la lista de colores.';
