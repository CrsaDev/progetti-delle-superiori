const main=document.querySelector('main');
const key='crsadev.steam.v1';
let state={name:'Ospite',scores:[]};
try{state=JSON.parse(localStorage.getItem(key))||state}catch{}
function save(){
  try{localStorage.setItem(key,JSON.stringify(state))}catch{}
}
const img=name=>'img/'+name.replaceAll(' ','_')+'.webp';
const wiki=name=>'https://it.wikipedia.org/wiki/'+name.replaceAll(' ','_');
const safe=name=>name.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const entries=Object.entries(people);
function home(){
  main.innerHTML=`<section class="intro">
    <div><h1>Riesco a indovinare <em>chi hai in mente?</em></h1>
    <p>Pensa a uno dei 20 personaggi qui sotto. Rispondi a nove domande e guadagna un punto se indovino.</p>
    <a class="btn" href="#gioca">Gioca ora!</a></div>
    <img alt="STEAM" src="img/steam.webp"></section>
    <section id="personaggi"><h2>I nostri personaggi</h2>
    <p class="muted">Apri una scheda per ripassare gli indizi del gioco originale del 2024.</p>
    <div class="grid">${entries.map(([name],i)=>`<a href="#scheda-${i}"><img src="${img(name)}" alt="">${name}</a>`).join('')}</div></section>`;
}
function profile(i){
  const [name,code]=entries[i];
  main.innerHTML=`<section class="panel"><a href="#personaggi">← Personaggi</a>
    <img class="portrait" src="${img(name)}" alt=""><h2>${name}</h2><a href="${wiki(name)}" target="_blank" rel="noopener">Wikipedia ↗</a>
    <ul>${questions.map((q,j)=>`<li>${q}<b>${code[j]==='1'?'Sì':'No'}</b></li>`).join('')}</ul>
    <a class="btn" href="#gioca">Gioca ora!</a></section>`;
}
function play(){
  const order=questions.map((_,i)=>i);
  for(let i=order.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [order[i],order[j]]=[order[j],order[i]];
  }
  let at=0;
  const answers=[];
  function draw(){
    if(at===order.length){
      const hit=entries.find(([,code])=>code===answers.join(''));
      if(hit){
        let player=state.scores.find(p=>p.name===state.name);
        if(!player){player={name:state.name,points:0};state.scores.push(player)}
        player.points++;
        save();
      }
      main.innerHTML=`<section class="panel">${hit?`<img class="portrait" src="${img(hit[0])}" alt=""><p>Ho indovinato! +1 punto per ${safe(state.name)}</p><h2><a href="${wiki(hit[0])}">${hit[0]} ↗</a></h2>`:'<h2>Nessuna corrispondenza</h2><p>Controlla gli indizi nelle schede dei personaggi e riprova.</p>'}
        <p><button id="retry">Riprova</button> <a class="btn alt" href="#classifica">Classifica</a></p><a href="#personaggi">Rivedi i personaggi</a></section>`;
      document.querySelector('#retry').onclick=play;
      return;
    }
    main.innerHTML=`<section class="panel game"><p>${safe(state.name)} · Domanda ${at+1} di ${order.length}</p>
      <progress value="${at+1}" max="${order.length}"></progress>
      <h2 aria-live="polite">${questions[order[at]]}</h2>
      <p><button id="yes">Sì</button> <button class="alt" id="no">No</button></p>
      <button class="back" ${at?'':'disabled'}>← Indietro</button></section>`;
    function answer(bit){answers[order[at++]]=bit;draw()}
    document.querySelector('#yes').onclick=()=>answer('1');
    document.querySelector('#no').onclick=()=>answer('0');
    document.querySelector('.back').onclick=()=>{at--;draw()};
  }
  draw();
}
function ranking(){
  main.innerHTML=`<section class="panel"><h2>Classifica locale</h2>
    <p>Un punto per ogni personaggio indovinato su questo browser.</p>
    <ol>${state.scores.sort((a,b)=>b.points-a.points).map(p=>`<li>${safe(p.name)}<b>${p.points}</b></li>`).join('')||'Nessuna partita vinta finora.'}</ol>
    <a class="btn" href="#gioca">Gioca ora!</a></section>`;
}
function account(){
  main.innerHTML=`<section class="panel"><h2>Il tuo profilo</h2>
    <p>Stai giocando come <b>${safe(state.name)}</b>. Scegli un soprannome per distinguere i punteggi su questo dispositivo.</p>
    <form><input required maxlength="20" aria-label="Soprannome" placeholder="Soprannome"> <button>Salva</button></form>
    <p><button class="alt">Gioca come ospite</button></p></section>`;
  function set(name){state.name=name;save();location.hash='classifica'}
  document.querySelector('form').onsubmit=e=>{e.preventDefault();const n=e.target.elements[0].value.trim();if(n)set(n)};
  document.querySelector('main .alt').onclick=()=>set('Ospite');
}
function route(){
  document.querySelector('header').innerHTML=`<a class="logo" href="#">Steam<em>Who?</em></a><nav><a href="#personaggi">Personaggi</a><a href="#classifica">Classifica</a><a href="#profilo" class="btn alt">Profilo</a></nav>`;
  const hash=location.hash.slice(1);
  if(hash==='gioca')play();
  else if(hash==='classifica')ranking();
  else if(hash==='profilo')account();
  else if(/^scheda-\d+$/.test(hash)&&entries[hash.slice(7)])profile(hash.slice(7));
  else home();
  if(hash==='personaggi')document.querySelector('#personaggi').scrollIntoView();
  else scrollTo(0,0);
}
window.onhashchange=route;
route();
