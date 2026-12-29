const themes = {
  "Default": [
    "#FAF6F1",
    "#E5C393",
    "#FFAA35",
    "#E3AF65",
    "#050315"
  ],
  "Rosso": [
    "#890808",
    "#AC3232",
    "#CE4E4E",
    "#AE2323",
    "#ECEAEF"
  ],
  "LightAqua": [
    "#0E2622",
    "#268B7A",
    "#92DDD0",
    "#70BBAE",
    "#ECEAEF"
  ],
  "Viola": [
    "#160E27",
    "#472689",
    "#B098DF",
    "#8258D6",
    "#ECEAEF"
  ],
  "Rosa": [
    "#F9F2F6",
    "#F8D0E5",
    "#D45096",
    "#EA489E",
    "#0D090B"
  ],
  "Blu": [
    "#FBFBFE",
    "#ECEBFF",
    "#2F27CE",
    "#433BFF",
    "#050315"
  ]
};
const fields = ['bg','sec','prim','hv','text'];
const names = ['Background','Secondary','Primary','Accent','Font'];
const bar = document.querySelector('.theme-bar');
const menu = document.querySelector('select');
const key = 'crsadev.theme.v1';
let palette = [...themes.Default];
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (saved && Object.hasOwn(themes,saved.name) && saved.colors.length===5 && saved.colors.every(c=>/^#[0-9a-f]{6}$/i.test(c))) {
    palette=saved.colors;
    menu.value=saved.name;
  }
} catch {}
function ink(hex) {
  const [r,g,b] = hex.slice(1).match(/../g).map(c=>parseInt(c,16)/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4);
  return .2126*r+.7152*g+.0722*b>.179?'#10101b':'#ffffff';
}
const controls=names.map((name,i)=>{
  const label=document.createElement('label');
  label.textContent=name;
  const input=document.createElement('input');
  input.type='color';
  input.addEventListener('input',()=>{palette[i]=input.value;apply()});
  label.append(input);
  bar.append(label);
  return input;
});
function apply(){
  const props={pc:ink(palette[2]),sc:ink(palette[1]),tc:palette[1]+'aa'};
  controls.forEach((element,i)=>{
    const color=palette[i];
    element.value=color;
    element.parentNode.style.background=color;
    element.parentNode.style.color=ink(color);
    element.title=color;
    props[fields[i]]=color;
  });
  const css=Object.entries(props).map(([k,v])=>'  --'+k+': '+v+';').join('\n');
  document.documentElement.style.cssText=css;
  document.querySelector('#download').href='data:text/css;charset=utf-8,'+encodeURIComponent(':root {\n'+css+'\n}\n');
  try{localStorage.setItem(key,JSON.stringify({name:menu.value,colors:palette}))}catch{}
}
document.querySelector('form').onsubmit=e=>{
  e.preventDefault();
  palette=[...themes[menu.value]];
  apply();
};
apply();
