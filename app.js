const CONFIG={submitEndpoint:null}; // set to the review inbox when deployed
const $=s=>document.querySelector(s);const P=new URLSearchParams(location.search);let D,cat='All',q=P.get('q')||'';
const norm=s=>(s||'').toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/["'״׳’`.,()\-–]/g,' ').replace(/\s+/g,' ').trim();
const ALIAS={'תניא':'tanya','chitas':'chumash tehillim tanya','chumash':'חומש','mishna':'mishnayos','mishnah':'mishnayos','hayom yom':'היום יום','likutei':'likkutei','likutei sichos':'likkutei','ramabam':'rambam','shulchan oruch':'shulchan aruch','sichos kodesh':'sichos kodesh'};
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2));
function days(){const t=new Date('2026-12-15T00:00:00-05:00'),n=new Date();const d=Math.ceil((t-n)/864e5);return d>1?`${d} days to Hei Teves · Tue, Dec 15`:d===1?'Hei Teves is tomorrow':d===0?'Hei Teves is today':'Hei Teves 5787 has passed'}
const vmap=()=>Object.fromEntries(D.vendors.map(v=>[v.id,v]));
let cart=JSON.parse(localStorage.hf_cart||'[]'); // [{id,qty,vendor}]
if(P.get('cart'))cart=P.get('cart').split(',').map(id=>({id,qty:id==='y88'?2:1,vendor:null}));
const save=()=>localStorage.hf_cart=JSON.stringify(cart);
let stud=localStorage.hf_stud!=='0';
const isClosed=o=>(D.vendors.find(v=>v.id===o.vendor)||{}).closed;
const offersOf=id=>D.offers.filter(o=>o.sefer===id&&(stud||!o.restricted)&&!isClosed(o)).sort((a,b)=>a.price-b.price);
const showOf=id=>D.offers.filter(o=>o.sefer===id&&(stud||!o.restricted)).sort((a,b)=>(isClosed(a)-isClosed(b))||a.price-b.price);
const unit=o=>o.unit==='vol'?' / vol':o.unit==='set'?' / set':'';
const vname=(v,o)=>v.url?`<a href="${v.url}" target="_blank" rel="noopener">${esc(v.name)}</a>`:esc(v.name);
const closedTag=o=>isClosed(o)?'<span class="clo">SALE CLOSED</span>':'';
const studTag=o=>o.restricted?`<span class="stu" title="${esc(o.elig||'')}">STUDENTS ONLY</span>`:'';
const inCart=id=>cart.find(c=>c.id===id);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function pic(s){return s.img?`<div class="pic"><img src="${s.img}" alt="${esc(s.en)}" loading="lazy" onerror="this.parentNode.textContent='No photo'"></div>`:`<div class="pic">No photo yet</div>`}
function bdg(o,i){const x=o[i];if(isClosed(x))return '';o=o.filter(y=>!isClosed(y));i=o.indexOf(x);if(o.length<2)return '';const open=o.find(y=>!y.restricted);if(i===0&&x.restricted&&open&&open.price>x.price)return ' <span class="badge">LOWEST</span>';if(!x.restricted&&x===open)return ' <span class="badge">'+(o[0].restricted&&o[0].price<x.price?'LOWEST FOR ALL':'LOWEST')+'</span>';if(i===0)return ' <span class="badge">LOWEST</span>';return ''}
function cmp(s,o){o=showOf(s.id);const vm=vmap();const have=new Set(o.map(x=>x.vendor));
 const rows=o.map((x,i)=>`<div class="crow ${i===0?'best':''}"><span>${esc(vm[x.vendor].name)}${bdg(o,i)}${closedTag(x)}${studTag(x)}</span><span class="pp">${x.regular?`<s class="note">${money(x.regular)}</s> `:''}${money(x.price)}${unit(x)}</span></div>`).join('');
 const none=D.vendors.filter(v=>!have.has(v.id)).map(v=>`<div class="crow"><span class="np">${esc(v.name)}</span><span class="np">${v.status==='live'?'not listed':'no price posted yet'}</span></div>`).join('');
 return `<div class="cmp"><h4>Compare all stores</h4>${rows}${none}</div>`}
function card(s){const o=showOf(s.id);const vm=vmap();
 return `<article class="item" id="i-${s.id}"><div class="hd">${pic(s)}<div><h3>${esc(s.en)}</h3>${s.he?`<div class="he" dir="rtl">${esc(s.he)}</div>`:''}<div class="note">${esc(s.cat)}${s.img?` · photo: ${esc(s.imgFrom)}`:''}</div></div></div>`+
 o.map((x,i)=>{const pct=x.regular?Math.round((1-x.price/x.regular)*100):0;return `<div class="offer"><div><div class="vn">${x.url?`<a href="${x.url}" target="_blank" rel="noopener">${esc(vm[x.vendor].name)}</a>`:esc(vm[x.vendor].name)}${bdg(o,i)}${closedTag(x)}${studTag(x)}</div><div class="note">${esc(x.note||'')} · ${x.srcLabel?esc(x.srcLabel)+', ':'seen '}${x.asOf}</div></div><div class="price">${x.regular?`<s>${money(x.regular)}</s>`:''}<b>${money(x.price)}</b><span class="note">${unit(x)}</span>${pct?`<span class="off">${pct}% off</span>`:''}</div></div>`}).join('')+
 (offersOf(s.id).length?`<div class="acts"><button class="btn ${inCart(s.id)?'on':''}" data-w="${s.id}">${inCart(s.id)?'✓ On my list':'+ Add to my list'}</button></div>`:`<div class="note" style="margin-top:10px">Sale closed. Price shown for reference, it cannot be added to a list.</div>`)+cmp(s,o)+`</article>`}
function render(){
  const toks=norm(q).split(' ').filter(Boolean);
  let rows=D.sefarim.filter(s=>(cat==='All'||s.cat===cat)&&showOf(s.id).length);
  if(toks.length){const ex=toks.map(t=>t+' '+(ALIAS[t]||''));rows=rows.filter(s=>{const h=norm(s.he+' '+s.en+' '+(s.alt||''));return toks.every((t,i)=>ex[i].split(' ').filter(Boolean).some(x=>h.includes(x)))})}
  if(!toks.length&&cat==='All')rows.sort((a,b)=>a.en.localeCompare(b.en));
  $('#studl').checked=stud;$('#meta').textContent=`${rows.length} sefer${rows.length===1?'':'im'} · ${D.offers.filter(o=>stud||!o.restricted).length} prices · ${D.vendors.filter(v=>v.status==='live').length} open sale${D.vendors.filter(v=>v.status==='live').length===1?'':'s'} · updated ${D.updated}`;
  $('#results').innerHTML=rows.length?rows.slice(0,40).map(card).join('')+(rows.length>40?'<p class="empty">Showing 40. Type to narrow it down.</p>':''):`<p class="empty">No price yet for “${esc(q)}”.<br>Stores are still posting. Add one below if you saw it.</p>`;
  $('#studl').onchange=e=>{stud=e.target.checked;localStorage.hf_stud=stud?'1':'0';cart=cart.filter(c=>offersOf(c.id).length);render();if($('#sheet').classList.contains('open'))sheet()};
  document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{toggle(b.dataset.w)});
  fab()}
function toggle(id){const i=cart.findIndex(c=>c.id===id);if(i>=0)cart.splice(i,1);else cart.push({id,qty:1,vendor:offersOf(id)[0].vendor});save();render();if($('#sheet').classList.contains('open'))sheet()}
const lineOf=c=>offersOf(c.id).find(o=>o.vendor===c.vendor)||(offersOf(c.id).find(o=>!o.restricted)||offersOf(c.id)[0]);
function totals(){const by={};let all=0,best=0;cart.forEach(c=>{const o=lineOf(c);c.vendor=o.vendor;(by[o.vendor]=by[o.vendor]||[]).push([c,o]);all+=o.price*c.qty;best+=offersOf(c.id)[0].price*c.qty});return{by,all,best}}
function fab(){const n=cart.reduce((a,c)=>a+c.qty,0);const b=$('#fab');b.hidden=!n;b.textContent=`My list · ${n} · ${money(Math.round(totals().all*100)/100)}`}
function sheet(){const t=totals();const vm=vmap();const sf=Object.fromEntries(D.sefarim.map(s=>[s.id,s]));
 $('#sheetin').innerHTML=`<h2>My list</h2><p class="muted">Totals are item prices only. Shipping, tax and pickup terms are set by each store.</p>`+(cart.length?Object.entries(t.by).map(([v,L])=>`<div class="store"><div class="t"><span>${esc(vm[v].name)}</span><span>${money(Math.round(L.reduce((a,[c,o])=>a+o.price*c.qty,0)*100)/100)}</span></div>`+L.map(([c,o])=>{const s=sf[c.id];const opts=offersOf(c.id);return `<div class="ci">${pic(s)}<div><div style="font-size:14px;font-weight:600">${esc(s.en)}</div>${o.restricted?'<div class="note">Students of Crown Heights schools only</div>':''}<select data-v="${c.id}">${opts.map(x=>`<option value="${x.vendor}" ${x.vendor===c.vendor?'selected':''}>${esc(vm[x.vendor].name)} · ${money(x.price)}${unit(x)}${x.restricted?' (students only)':''}</option>`).join('')}</select></div><div class="q"><button data-m="${c.id}">−</button><b>${c.qty}</b><button data-p="${c.id}">+</button></div></div>`}).join('')+`</div>`).join('')+`<div class="tot"><span>Combined total</span><span>${money(Math.round(t.all*100)/100)}</span></div>`+(t.all-t.best>0.005?`<div class="save">Choosing the lowest price for every item would total ${money(Math.round(t.best*100)/100)}, saving ${money(Math.round((t.all-t.best)*100)/100)}. <button class="btn" id="cheap">Use lowest prices</button></div>`:`<div class="save">Every item is at its lowest price we have.</div>`)+`<div class="acts"><button class="btn" id="copy">Copy my list</button><button class="btn" id="empty">Clear list</button><button class="btn" id="closeS">Close</button></div>`:`<p class="empty">Your list is empty. Tap “Add to my list” on any sefer.</p><div class="acts"><button class="btn" id="closeS">Close</button></div>`);
 const $$=s=>document.querySelectorAll('#sheetin '+s);
 $$('[data-m]').forEach(b=>b.onclick=()=>{const c=inCart(b.dataset.m);c.qty--;if(c.qty<1)cart=cart.filter(x=>x!==c);save();render();sheet()});
 $$('[data-p]').forEach(b=>b.onclick=()=>{inCart(b.dataset.p).qty++;save();render();sheet()});
 $$('[data-v]').forEach(b=>b.onchange=()=>{inCart(b.dataset.v).vendor=b.value;save();render();sheet()});
 const ch=$('#cheap');if(ch)ch.onclick=()=>{cart.forEach(c=>c.vendor=offersOf(c.id)[0].vendor);save();render();sheet()};
 const cp=$('#copy');if(cp)cp.onclick=async()=>{const txt='Hei Teves list\n'+cart.map(c=>{const o=lineOf(c);return `${c.qty} x ${sf[c.id].en} - ${money(o.price)}${unit(o)} at ${vm[o.vendor].name}`}).join('\n')+`\nTotal ${money(Math.round(t.all*100)/100)} (before shipping and tax)`;try{await navigator.clipboard.writeText(txt);cp.textContent='Copied'}catch(e){alert(txt)}};
 const em=$('#empty');if(em)em.onclick=()=>{cart=[];save();render();sheet()};
 $('#closeS').onclick=()=>$('#sheet').classList.remove('open');
 $('#sheet').classList.add('open')}
function vendors(){const L={live:'Sale live',dated:'Date set',watch:'Not announced',closed:'Sale closed'};$('#vendors').innerHTML=D.vendors.map(v=>`<div class="v"><b>${vname(v)}</b><span class="st ${v.status}">${L[v.status]}</span>${v.restricted?'<span class="stu">STUDENTS ONLY</span>':''}<div class="note">${v.type} · ${v.area}</div><div class="muted">${v.when}</div></div>`).join('')}
function chips(){const cs=['All',...new Set(D.sefarim.map(s=>s.cat))];$('#chips').innerHTML=cs.map(c=>`<button class="chip ${c===cat?'on':''}" data-c="${c}">${c}</button>`).join('');document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.c;chips();render()})}
$('#q').value=q;fetch('data/prices.json').then(r=>r.json()).then(d=>{D=d;$('#count').textContent=days();chips();vendors();render()});
$('#fab').onclick=sheet;$('#sheet').onclick=e=>{if(e.target.id==='sheet')e.target.classList.remove('open')};
if(P.get('open'))setTimeout(sheet,300);
$('#q').oninput=e=>{q=e.target.value;$('#clear').hidden=!q;render()};$('#clear').onclick=()=>{q='';$('#q').value='';$('#clear').hidden=true;render()};
const modes=['auto','day','night'];let m=P.get('mode')||localStorage.hf_mode||'day';
function applyMode(){const t=m==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'night':'day'):m;document.documentElement.dataset.theme=t;$('#mode').textContent=m[0].toUpperCase()+m.slice(1)}
$('#mode').onclick=()=>{m=modes[(modes.indexOf(m)+1)%3];localStorage.hf_mode=m;applyMode()};applyMode();
$('#share').onclick=async()=>{const d={title:'Hei Teves Finder',text:'Compare Hei Teves sefarim sale prices in one place',url:location.href};try{navigator.share?await navigator.share(d):(await navigator.clipboard.writeText(d.url),alert('Link copied'))}catch(e){}};
$('#form').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const msg=$('#formmsg');
  if(!CONFIG.submitEndpoint){msg.textContent='Preview only: submissions open when the site goes live.';return}
  try{await fetch(CONFIG.submitEndpoint,{method:'POST',body:JSON.stringify(f)});e.target.reset();msg.textContent='Thank you. We will check it and add it.'}catch(x){msg.textContent='Could not send. Try again.'}};
