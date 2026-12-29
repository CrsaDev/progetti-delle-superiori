const main=document.querySelector('main');
const key='crsadev.events.v1';
let store={created:[],comments:[],name:''};
try{store=JSON.parse(localStorage.getItem(key))||store}catch{}
function save(){
  try{localStorage.setItem(key,JSON.stringify(store));return true}
  catch{alert('Spazio locale non disponibile. Riprova senza foto o libera spazio nel browser.');return false}
}
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const all=()=>[...store.created,...events];
const date=e=>new Date(e.date).toLocaleString('it-IT',{dateStyle:'long',timeStyle:'short'});
const opts=values=>values.map(v=>`<option value="${esc(v)}">${esc(v)}</option>`).join('');
const reviews=e=>store.comments.filter(c=>c.id===e.id);
function rating(e){
  const list=reviews(e);
  return list.length?'★ '+(list.reduce((n,c)=>n+c.stars,0)/list.length).toFixed(1)+' / 5':'';
}
function cover(e){
  if(e.image && (/^img\/es[123]\.webp$/.test(e.image)||e.image.startsWith('data:image/jpeg;base64,')))return `<img class="cover" src="${esc(e.image)}" alt="">`;
  return `<div class="cover type" style="--h:${(categories.indexOf(e.category)*47+228)%360}">${esc(e.category)}</div>`;
}
function cards(list){
  return list.map(e=>`<a class="card" href="#evento-${esc(e.id)}">${cover(e)}
    <div class="body"><div class="row"><em>${esc(e.category)}</em><b>${rating(e)}</b></div>
    <h3>${esc(e.title)}</h3><div>${date(e)}</div><small>${esc(e.place)}</small></div></a>`).join('');
}
let filters={q:'',cat:'',place:'',from:'',to:''};
let limit=6;
function home(){
  main.innerHTML=`<div class="hero"><h1>Cerca un evento!</h1><p>Esplora l’archivio scolastico del 2024–2025 o crea un evento in questo browser.</p></div>
    <section class="search"><form id="filters">
      <label>Titolo<input type="search" name="q" placeholder="Cerca nel titolo"></label>
      <label>Categoria<select name="cat"><option value="">Tutte</option>${opts(categories)}</select></label>
      <label>Luogo<select name="place"><option value="">Tutti</option>${opts([...new Set(all().map(e=>e.place))])}</select></label>
      <label>Dal<input name="from" type="date"></label><label>Al<input name="to" type="date"></label>
      <button>Cerca</button>
    </form>
    <div class="row"><h2 aria-live="polite"></h2><button class="alt" id="reset">Azzera filtri</button></div>
    <div class="grid"></div><button id="more">Mostra altri</button></section>`;
  const form=document.querySelector('form');
  for(const name in filters)form.elements[name].value=filters[name];
  function display(){
    const {q,cat,place,from,to}=filters;
    const matches=all().filter(e=>e.title.toLowerCase().includes(q.trim().toLowerCase())&&
      (!cat||e.category===cat)&&(!place||e.place===place)&&
      (!from||e.date.slice(0,10)>=from)&&(!to||e.date.slice(0,10)<=to));
    document.querySelector('h2').textContent=from&&to&&to<from?'Intervallo di date non valido':matches.length===0?'Nessun evento trovato':matches.length===1?'1 evento':matches.length+' eventi';
    document.querySelector('.grid').innerHTML=cards(matches.slice(0,limit));
    document.querySelector('#more').hidden=matches.length<=limit;
  }
  function search(){filters=Object.fromEntries(new FormData(form));limit=6;display()}
  form.oninput=search;
  form.onsubmit=e=>{e.preventDefault();search()};
  document.querySelector('#more').onclick=()=>{limit+=6;display()};
  document.querySelector('#reset').onclick=()=>{form.reset();search()};
  display();
}
function detail(e){
  main.innerHTML=`<section class="detail"><a href="#">← Tutti gli eventi</a>
    ${cover(e)}<em>${esc(e.category)}　${rating(e)}</em>
    <h1>${esc(e.title)}</h1><b>${date(e)} · ${esc(e.place)}</b>
    <p>${esc(e.desc)}</p>${e.artist?'<p>Artisti · '+esc(e.artist)+'</p>':''}
    <h2>Commenti</h2>
    <div id="comments">${reviews(e).map(c=>`<article><b>${esc(c.author)}</b> · <em>${'★'.repeat(c.stars)}</em><p>${esc(c.text)}</p></article>`).join('')||'<p>Lascia la prima recensione.</p>'}</div>
    <form class="stack">
      <label>Soprannome<input name="author" required maxlength="30" value="${esc(store.name)}"></label>
      <label>Voto<select name="stars" required><option value="">Scegli un voto</option>${[5,4,3,2,1].map(n=>`<option value="${n}">${'★'.repeat(n)}</option>`).join('')}</select></label>
      <label>Commento<textarea name="text" required maxlength="800"></textarea></label>
      <small>La recensione sarà visibile solo su questo browser.</small><button>Salva recensione</button>
    </form></section>`;
  document.querySelector('form').onsubmit=ev=>{
    ev.preventDefault();
    const {author,text,stars}=Object.fromEntries(new FormData(ev.target));
    if(!author.trim()||!text.trim())return alert('Inserisci un nome e un commento.');
    store.comments.unshift({author:author.trim(),text:text.trim(),stars:Number(stars),id:e.id});
    store.name=author.trim();
    if(!save()){store.comments.shift();return}
    detail(e);document.querySelector('#comments').scrollIntoView();
  };
}
async function resize(file){
  if(!file.size)return '';
  if(file.size>10000000)throw Error('Scegli un file sotto i 10 MB.');
  const bitmap=await createImageBitmap(file);
  const scale=Math.min(1,900/Math.max(bitmap.width,bitmap.height));
  const canvas=document.createElement('canvas');
  canvas.width=Math.max(1,Math.round(bitmap.width*scale));
  canvas.height=Math.max(1,Math.round(bitmap.height*scale));
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);
  bitmap.close();
  return canvas.toDataURL('image/jpeg',.78);
}
function create(){
  main.innerHTML=`<section class="detail"><h1>Crea un evento</h1>
    <p>Dati e foto rimangono in questo browser.</p>
    <form class="stack">
      <label>Titolo<input name="title" maxlength="80" required></label>
      <label>Descrizione<textarea name="desc" maxlength="2000" required></textarea></label>
      <label>Categoria<select name="category">${opts(categories)}</select></label>
      <label>Luogo<input name="place" list="places" maxlength="100" required></label>
      <datalist id="places">${opts(events.map(e=>e.place))}</datalist>
      <label>Data e ora<input name="date" type="datetime-local" required></label>
      <label>Artisti (facoltativo)<input name="artist" maxlength="120"></label>
      <label>Copertina (facoltativa)<input type="file" name="image" accept="image/jpeg,image/png,image/webp"></label>
      <button>Salva evento</button><a href="#">Annulla</a>
    </form></section>`;
  document.querySelector('form').onsubmit=async ev=>{
    ev.preventDefault();
    const form=ev.target;
    const data=Object.fromEntries(new FormData(form));
    if(![data.title,data.desc,data.place].every(v=>v.trim()))return alert('Completa tutti i campi obbligatori.');
    form.querySelector('button').disabled=true;
    try{
      data.image=await resize(data.image);
      data.id='m'+Date.now();
      store.created.unshift(data);
      if(!save()){store.created.shift();return}
      for(const field in filters)filters[field]='';
      location.hash='evento-'+data.id;
    }catch{alert('Immagine non valida. Usa un file JPG, PNG o WebP fino a 10 MB.')}
    finally{form.querySelector('button').disabled=false}
  };
}
function dashboard(){
  main.innerHTML=`<section><h2>I miei eventi</h2><p>Salvati in questo browser.</p>
    <div class="grid">${cards(store.created)||'<p>Nessun evento creato.</p>'}</div>
    <h2>Le mie recensioni</h2>${store.comments.map(c=>`<article><a href="#evento-${esc(c.id)}"><b>${esc(all().find(e=>e.id===c.id)?.title)}</b> ↗</a><p>${esc(c.text)}</p></article>`).join('')||'<p>Non hai scritto recensioni.</p>'}</section>`;
}
function route(){
  document.querySelector('header').innerHTML='<a href="#" class="logo">Event <em>Zone</em></a><nav><a href="#">Eventi</a><a href="#profilo">Dashboard</a><a class="btn" href="#crea">Crea evento</a></nav>';
  const hash=location.hash.slice(1);
  const event=all().find(e=>hash==='evento-'+e.id);
  if(event)detail(event);
  else if(hash==='crea')create();
  else if(hash==='profilo')dashboard();
  else home();
  scrollTo(0,0);
}
window.onhashchange=route;
route();
