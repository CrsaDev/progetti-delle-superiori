const main=document.querySelector('main');
const money=n=>'$'+n.toFixed(2);
const key='crsadev.candles.v1';
let cart=products.map(()=>0);
try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(Array.isArray(saved)&&saved.length===products.length&&saved.every(q=>Number.isInteger(q)&&q>=0&&q<=99)) cart=saved;
}catch{}
function update(){
  try{localStorage.setItem(key,JSON.stringify(cart))}catch{}
  document.querySelector('header').innerHTML=`<a href="#" class="logo">E-Sadness<em>.</em></a><nav><a href="#products">Discover</a><a href="#about">About</a><a href="#cart" class="btn alt">Cart (${cart.reduce((a,b)=>a+b,0)})</a></nav>`;
}
function home(){
  main.innerHTML=`<div class="hero">
    <img src="img/nature.webp" alt="">
    <h1>The <em>nature</em> candle</h1>
    <p>All handmade with natural soy wax, Candleaf is a companion for all your pleasure moments.</p>
    <a class="btn" href="#products">Discover our candles</a></div>
    <section id="products"><h2>Products</h2><p>Eight scents to try in this demo shop.</p>
    <div class="grid">${products.map((p,i)=>`<a class="card" href="#product-${i}"><img src="${p.image}" alt=""><div class="row"><b>${p.name}</b> <em>${money(p.price)}</em></div></a>`).join('')}</div>
    </section>
    <section id="about" class="split"><div><h2>Clean and fragrant soy wax</h2><p>Made for your home and for your wellness.</p><p>✓ Recyclable materials</p><p>✓ Handmade with love</p><p>✓ Long burning</p></div><img src="img/about.webp" alt="Candleaf soy candles"></section>`;
}
function counter(q,i){
  return `<div class="step"><button aria-label="Decrease quantity" data-delta="-1" data-id="${i}" ${q===1?'disabled':''}>−</button><b>${q}</b><button aria-label="Increase quantity" data-delta="1" data-id="${i}" ${q>=99?'disabled':''}>+</button></div>`;
}
function product(i,q=1){
  const p=products[i];
  main.innerHTML=`<section><a href="#products">← All candles</a><div class="split">
    <img class="large" src="${p.image}" alt="${p.name}"><div><h1>${p.name}</h1>
    <p>Handmade soy wax candle · ${money(p.price)} each</p>
    <p>Quantity</p>${counter(q,i)}
    <p><button id="add" ${cart[i]+q>99?'disabled':''}>Add to cart · ${money(p.price*q)}</button></p>
    <small>${cart[i]+q>99?'Maximum 99 per scent. ':''}${cart[i]} in your cart</small></div></div></section>`;
  main.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>product(i,q+Number(b.dataset.delta)));
  document.querySelector('#add').onclick=()=>{cart[i]+=q;update();location.hash='cart'};
}
function basket(){
  let total=0;
  const rows=products.map(({image,name,price},i)=>{
    const q=cart[i];
    if(!q)return '';
    total+=q*price;
    return `<div class="item"><img src="${image}" alt=""><div><a href="#product-${i}"><b>${name}</b></a><br><small>${money(price)} each</small></div>
      ${counter(q,i)}<b>${money(price*q)}</b><button class="alt" data-remove="${i}">Remove</button></div>`;
  }).join('');
  main.innerHTML=`<section><h1>Your cart</h1><p><a href="#products">← Continue shopping</a></p>
    ${rows || '<p>Your cart is empty.</p>'}
    ${total?`<div class="row summary"><button class="alt" id="clear">Clear cart</button><h2>Subtotal · ${money(total)}</h2>
      <button id="pay">Demo checkout</button></div><p>This is a simulation. No orders or payments will be processed.</p>`:''}</section>`;
  if(!total)return;
  function refresh(){update();basket()}
  main.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>{cart[b.dataset.id]+=Number(b.dataset.delta);refresh()});
  main.querySelectorAll('[data-remove]').forEach(b=>b.onclick=()=>{cart[b.dataset.remove]=0;refresh()});
  document.querySelector('#clear').onclick=()=>{cart.fill(0);refresh()};
  document.querySelector('#pay').onclick=()=>{
    cart.fill(0);update();
    main.innerHTML=`<section><h1>Demo complete!</h1><p>Simulated total · ${money(total)}. You haven’t been charged.</p><a class="btn" href="#products">Back to products</a></section>`;
  };
}
function route(){
  update();
  const hash=location.hash.slice(1);
  if(hash==='cart')basket();
  else if(/^product-[0-7]$/.test(hash))product(Number(hash.slice(-1)));
  else home();
  if(['products','about'].includes(hash))document.getElementById(hash).scrollIntoView();
  else scrollTo(0,0);
}
window.onhashchange=route;
route();
