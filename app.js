const CONFIG={submitEndpoint:null}; // set to the review inbox when deployed
const $=s=>document.querySelector(s);const P=new URLSearchParams(location.search);let D,cat='All',q=P.get('q')||'';
const norm=s=>(s||'').toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/["'״׳’`.,()\-–]/g,' ').replace(/\s+/g,' ').trim();
const ALIAS={'תניא':'tanya','chitas':'chumash tehillim tanya','chumash':'חומש','mishna':'mishnayos','mishnah':'mishnayos','hayom yom':'היום יום','likutei':'likkutei','likutei sichos':'likkutei','ramabam':'rambam','shulchan oruch':'shulchan aruch','sichos kodesh':'sichos kodesh'};
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2));
function days(){const t=new Date('2026-12-15T00:00:00-05:00'),n=new Date();const d=Math.ceil((t-n)/864e5);return d>1?`${d} days to Hei Teves · Tue, Dec 15`:d===1?'Hei Teves is tomorrow':d===0?'Hei Teves is today':'Hei Teves 5787 has passed'}
function render(){
  const toks=norm(q).split(' ').filter(Boolean);const vmap=Object.fromEntries(D.vendors.map(v=>[v.id,v]));
  let rows=D.sefarim.filter(s=>cat==='All'||s.cat===cat).map(s=>({s,o:D.offers.filter(o=>o.sefer===s.id).sort((a,b)=>a.price-b.price)})).filter(r=>r.o.length);
  if(toks.length){const ex=toks.map(t=>t+' '+(ALIAS[t]||''));rows=rows.filter(r=>{const h=norm(r.s.he+' '+r.s.en+' '+(r.s.alt||''));return toks.every((t,i)=>ex[i].split(' ').filter(Boolean).some(x=>h.includes(x)))})}
  if(!toks.length&&cat==='All')rows.sort((a,b)=>a.s.en.localeCompare(b.s.en));
  $('#meta').textContent=`${rows.length} sefarim · ${D.offers.length} prices · ${D.vendors.filter(v=>v.status==='live').length} sales live · updated ${D.updated}`;
  $('#results').innerHTML=rows.length?rows.slice(0,60).map(r=>`<article class="item"><h3>${r.s.en}</h3>${r.s.he?`<div class="he" dir="rtl">${r.s.he}</div>`:''}${r.o.map((o,i)=>{const v=vmap[o.vendor];const pct=o.regular?Math.round((1-o.price/o.regular)*100):0;return `<div class="offer"><div><div class="vn"><a href="${o.url}" target="_blank" rel="noopener">${v.name}</a>${i===0&&r.o.length>1?'<span class="badge">CHEAPEST</span>':''}</div><div class="note">${o.note||''} · seen ${o.asOf}</div></div><div class="price">${o.regular?`<s>${money(o.regular)}</s>`:''}<b>${money(o.price)}</b>${pct?`<span class="off">${pct}% off</span>`:''}</div></div>`}).join('')}</article>`).join('')+(rows.length>60?'<p class="empty">Keep typing to narrow it down.</p>':''):`<p class="empty">No price yet for “${q}”.<br>Stores are still posting. Add one below if you saw it.</p>`;
}
function vendors(){const L={live:'Sale live',dated:'Date set',watch:'Not announced'};$('#vendors').innerHTML=D.vendors.map(v=>`<div class="v"><b><a href="${v.url}" target="_blank" rel="noopener">${v.name}</a></b><span class="st ${v.status}">${L[v.status]}</span><div class="note">${v.type} · ${v.area}</div><div class="muted">${v.when}</div></div>`).join('')}
function chips(){const cs=['All',...new Set(D.sefarim.map(s=>s.cat))];$('#chips').innerHTML=cs.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('');document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.c;chips();render()})}
$('#q').value=q;fetch('data/prices.json').then(r=>r.json()).then(d=>{D=d;$('#count').textContent=days();chips();vendors();render()});
$('#q').oninput=e=>{q=e.target.value;$('#clear').hidden=!q;render()};$('#clear').onclick=()=>{q='';$('#q').value='';$('#clear').hidden=true;render()};
const modes=['auto','day','night'];let m=P.get('mode')||localStorage.hf_mode||'day';
function applyMode(){const t=m==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'night':'day'):m;document.documentElement.dataset.theme=t;$('#mode').textContent=m[0].toUpperCase()+m.slice(1)}
$('#mode').onclick=()=>{m=modes[(modes.indexOf(m)+1)%3];localStorage.hf_mode=m;applyMode()};applyMode();
$('#share').onclick=async()=>{const d={title:'Hei Teves Finder',text:'Compare Hei Teves sefarim sale prices in one place',url:location.href};try{navigator.share?await navigator.share(d):(await navigator.clipboard.writeText(d.url),alert('Link copied'))}catch(e){}};
$('#form').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const msg=$('#formmsg');
  if(!CONFIG.submitEndpoint){msg.textContent='Preview only: submissions open when the site goes live.';return}
  try{await fetch(CONFIG.submitEndpoint,{method:'POST',body:JSON.stringify(f)});e.target.reset();msg.textContent='Thank you. We will check it and add it.'}catch(x){msg.textContent='Could not send. Try again.'}};
