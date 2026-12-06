const CONFIG={submitEndpoint:null}; // set to the review inbox when deployed
const $=s=>document.querySelector(s);const P=new URLSearchParams(location.search);let D,cat=new URLSearchParams(location.search).get('cat')||'All',q=P.get('q')||'';
const I18={en:{h1:'Find the lowest price<br>for any sefer',ph:'Search a sefer, English or Hebrew',list:'My list',share:'Share',stores:'Stores and sales',addp:'Know a price? Add it',how:'How prices get here',
 f_intro:'Send a sale price with a link or a photo of the flyer. We check it before it shows.',f_vendor:'Store, school or vendor',f_sefer:'Sefer name',f_price:'Sale price ($)',f_reg:'Regular price ($, optional)',f_url:'Link to the sale or flyer',f_note:'Dates, pickup or shipping notes',f_contact:'Your name or contact (optional, not shown)',f_send:'Send for review',
 how1:"Every price is copied from the store's own page, catalog or flyer, with the date we saw it. Stores and schools can send their list, and anyone can send a flyer. Nothing shows until it is checked.",how2:'Prices change. Confirm at checkout. Shipping, tax and pickup differ by store. This site is not run by any store.',foot:'Hei Teves 5787 · Tuesday, December 15, 2026',
 all:'All categories',sets:'Sets and bundles',day:'Day',auto:'Auto',night:'Night',n:(n,d)=>`${n} sefarim · prices checked ${d}`,
 add:'Add to my list',on:'On my list',closed:'Sale closed',closedref:'Sale closed. Reference only.',lowof:n=>'lowest of '+n,one:'1 store',pervol:'per volume',perset:'per set',low:'Lowest',lowall:'Lowest for all',notat:'Not listed at: ',photo:'Photo: ',off:p=>p+'% off',
 dropped:'Price dropped',was:(p,d)=>`was ${p} on ${d}`,pickup:'Pickup: ',empty:q=>`No price yet for “${q}”.<br>Add one below if you saw it.`,more:'Showing 40. Type to narrow it down.',
 lt:'My list',tot:'Totals are item prices only. Shipping, tax and pickup terms are set by each store.',combined:'Combined total',cheap:'Best deal for my list',allbest:'Every item is at its lowest price we have.',lowtip:(a,b)=>`Choosing the lowest price for every item would total ${a}, saving ${b}.`,
 copy:'Copy my list',clear:'Clear list',close:'Close',emptyl:'Your list is empty. Tap “Add to my list” on any sefer.',copied:'Copied',pic:'Share as picture',
 one1:(s,t,d,n)=>`${s} has all ${n} items for ${t}. That is one order from one store`+(d>0.005?`, ${d} more than the lowest price for each.`:', the same total as the lowest price for each.'),useone:s=>`Use ${s} for everything`,
 sd:{live:'Sale live',dated:'Date set',watch:'Not announced',closed:'Closed'},closesin:n=>n<=0?'Closes today':n===1?'Closes tomorrow':`Closes in ${n} days`,evin:n=>n<=0?'Sale is today':n===1?'Sale is tomorrow':`Sale in ${n} days`,
 days:n=>n>1?`${n} days to Hei Teves · Tue, Dec 15`:n===1?'Hei Teves is tomorrow':n===0?'Hei Teves is today':'Hei Teves 5787 has passed',
 cats:{},pt:'Share my list',psave:'Share or save',pclose:'Back',ptitle:'My Hei Teves list',pfoot:'Before shipping and tax. Hei Teves Finder',pcomb:'Total',linkcp:'Link copied',submitprev:'Preview only: submissions open when the site goes live.',thanks:'Thank you. We will check it and add it.',fail:'Could not send. Try again.',
 mm:'Mode'},
he:{h1:'מצאו את המחיר הזול ביותר<br>לכל ספר',ph:'חפשו ספר, באנגלית או בעברית',list:'הרשימה שלי',share:'שיתוף',stores:'חנויות ומכירות',addp:'יודעים מחיר? הוסיפו',how:'מאיפה המחירים',
 f_intro:'שלחו מחיר מבצע עם קישור או תמונה של המודעה. אנחנו בודקים לפני שזה מופיע.',f_vendor:'חנות, מוסד או ספק',f_sefer:'שם הספר',f_price:'מחיר מבצע ($)',f_reg:'מחיר רגיל ($, לא חובה)',f_url:'קישור למבצע או למודעה',f_note:'תאריכים, איסוף או משלוח',f_contact:'השם או הפרטים שלכם (לא חובה, לא מוצג)',f_send:'שליחה לבדיקה',
 how1:'כל מחיר מועתק מהאתר, הקטלוג או המודעה של החנות עצמה, עם התאריך שבו ראינו אותו. חנויות ומוסדות יכולים לשלוח את הרשימה שלהם, וכל אחד יכול לשלוח מודעה. שום דבר לא מופיע עד שנבדק.',how2:'מחירים משתנים. בדקו בקופה. משלוח, מס ואיסוף שונים בכל חנות. האתר אינו מופעל על ידי אף חנות.',foot:'הי תבת תשפ״ז · יום שלישי, 15 בדצמבר 2026',
 all:'כל הקטגוריות',sets:'סטים וחבילות',day:'יום',auto:'אוטו',night:'לילה',n:(n,d)=>`${n} ספרים · מחירים נבדקו ב־${d}`,
 add:'הוסיפו לרשימה',on:'ברשימה',closed:'המכירה נסגרה',closedref:'המכירה נסגרה. להשוואה בלבד.',lowof:n=>'הזול מבין '+n,one:'חנות אחת',pervol:'לכרך',perset:'לסט',low:'הזול ביותר',lowall:'הזול ביותר לכולם',notat:'לא מופיע ב: ',photo:'תמונה: ',off:p=>p+'% הנחה',
 dropped:'המחיר ירד',was:(p,d)=>`היה ${p} ב־${d}`,pickup:'איסוף: ',empty:q=>`אין עדיין מחיר ל“${q}”.<br>אפשר להוסיף למטה אם ראיתם.`,more:'מוצגים 40. הקלידו כדי לצמצם.',
 lt:'הרשימה שלי',tot:'הסכומים הם מחירי הספרים בלבד. משלוח, מס ואיסוף נקבעים על ידי כל חנות.',combined:'סכום כולל',cheap:'המחיר הכי משתלם לרשימה',allbest:'כל ספר במחיר הנמוך ביותר שיש לנו.',lowtip:(a,b)=>`בחירת המחיר הנמוך לכל ספר תסתכם ב־${a}, חיסכון של ${b}.`,
 copy:'העתקת הרשימה',clear:'ניקוי',close:'סגירה',emptyl:'הרשימה ריקה. לחצו “הוסיפו לרשימה” על כל ספר.',copied:'הועתק',pic:'שיתוף כתמונה',
 one1:(s,t,d,n)=>`ב${s} יש את כל ${n} הספרים ב־${t}. זו הזמנה אחת מחנות אחת`+(d>0.005?`, ${d} יותר מהמחיר הנמוך לכל ספר.`:', אותו סכום כמו המחיר הנמוך לכל ספר.'),useone:s=>`כל הספרים מ${s}`,
 sd:{live:'המכירה פעילה',dated:'יש תאריך',watch:'לא הוכרז',closed:'סגור'},closesin:n=>n<=0?'נסגר היום':n===1?'נסגר מחר':`נסגר בעוד ${n} ימים`,evin:n=>n<=0?'המכירה היום':n===1?'המכירה מחר':`המכירה בעוד ${n} ימים`,
 days:n=>n>1?`עוד ${n} ימים להי תבת · יום ג׳, 15 בדצמבר`:n===1?'הי תבת מחר':n===0?'הי תבת היום':'הי תבת תשפ״ז עבר',
 cats:{'Chassidus & the Rebbe':'חסידות והרבי','Torah & Halacha':'תורה והלכה','English & biographies':'אנגלית וביוגרפיות','Siddur & Tehillim':'סידור ותהילים','Gifts & pushkas':'מתנות ופושקעס'},pt:'שיתוף הרשימה',psave:'שיתוף או שמירה',pclose:'חזרה',ptitle:'רשימת הי תבת שלי',pfoot:'לפני משלוח ומס. Hei Teves Finder',pcomb:'סה״כ',linkcp:'הקישור הועתק',submitprev:'תצוגה מקדימה: שליחת מחירים תיפתח כשהאתר יעלה.',thanks:'תודה. נבדוק ונוסיף.',fail:'השליחה נכשלה. נסו שוב.',
 mm:'מצב'}};
let lang=P.get('lang')||localStorage.hf_lang||'en';const T=()=>I18[lang];
const norm=s=>(s||'').toLowerCase().replace(/[\u0591-\u05C7]/g,'').replace(/["'״׳’`.,()\-–]/g,' ').replace(/\s+/g,' ').trim();
const ALIAS={'תניא':'tanya','chitas':'chumash tehillim tanya','chumash':'חומש','mishna':'mishnayos','mishnah':'mishnayos','hayom yom':'היום יום','likutei':'likkutei','likutei sichos':'likkutei','ramabam':'rambam','shulchan oruch':'shulchan aruch','sichos kodesh':'sichos kodesh'};
const money=n=>'$'+(Number.isInteger(n)?n:n.toFixed(2));const r2=n=>Math.round(n*100)/100;
const dayN=iso=>Math.ceil((new Date(iso)-new Date())/864e5);
const vmap=()=>Object.fromEntries(D.vendors.map(v=>[v.id,v]));
let cart=JSON.parse(localStorage.hf_cart||'[]');
if(P.get('cart'))cart=P.get('cart').split(',').map(id=>({id,qty:1,vendor:null}));
const save=()=>localStorage.hf_cart=JSON.stringify(cart);
const isClosed=o=>(D.vendors.find(v=>v.id===o.vendor)||{}).closed;
const offersOf=id=>D.offers.filter(o=>o.sefer===id&&!isClosed(o)).sort((a,b)=>a.price-b.price);
const showOf=id=>D.offers.filter(o=>o.sefer===id).sort((a,b)=>(isClosed(a)-isClosed(b))||a.price-b.price);
const isSet=s=>D.offers.some(o=>o.sefer===s.id&&o.unit==='set')||/\bset\b|\d+[- ]volumes?\b|\d+ vol set|\(\d+ volumes\)/i.test(s.en);
const unit=o=>o.unit==='vol'?' / '+T().pervol.replace('per ',''):o.unit==='set'?' / '+T().perset.replace('per ',''):'';
const unitS=o=>o.unit==='vol'?T().pervol:o.unit==='set'?T().perset:'';
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const inCart=id=>cart.find(c=>c.id===id);
const nameOf=s=>lang==='he'&&s.he?s.he:s.en;
const name2=s=>lang==='he'?(s.he?s.en:''):s.he;
const catName=c=>(T().cats||{})[c]||c;
function pic(s){return s.img?`<div class="pic"><img src="${s.img}" alt="${esc(s.en)}" loading="lazy" onerror="this.parentNode.textContent='·'"></div>`:`<div class="pic">·</div>`}
const closedTag=o=>isClosed(o)?`<span class="tag g">${T().closed}</span>`:'';
const dropTag=o=>o.prev&&o.prev.price>o.price?`<span class="drop">${T().dropped}</span>`:'';
function bdg(o,i){const x=o[i];if(isClosed(x))return '';o=o.filter(y=>!isClosed(y));i=o.indexOf(x);if(o.length<2)return '';return i===0?`<span class="tag">${T().low}</span>`:''}
function card(s){const o=showOf(s.id);const vm=vmap();const live=offersOf(s.id);const best=live[0];const have=new Set(o.map(x=>x.vendor));
 const sum=best?`<div class="pr"><b>${money(best.price)}</b><small>${unitS(best)||(live.length>1?T().lowof(live.length):T().one)}</small></div>`:`<div class="pr"><small>${T().closed}</small></div>`;
 const rows=o.map((x,i)=>{const pct=x.regular?Math.round((1-x.price/x.regular)*100):0;const v=vm[x.vendor];return `<div class="off ${isClosed(x)?'closedrow':''}"><div class="sn">${x.url?`<a href="${x.url}" target="_blank" rel="noopener">${esc(v.name)}</a>`:esc(v.name)}${bdg(o,i)}${closedTag(x)}${dropTag(x)}<div class="nt">${x.note?esc(x.note)+' · ':''}${x.srcLabel?esc(x.srcLabel)+', ':''}${x.asOf}${x.prev&&x.prev.price>x.price?' · '+T().was(money(x.prev.price),x.prev.date):''}</div>${v.pickup?`<div class="pk">${T().pickup}${esc(v.pickup)}</div>`:''}</div><div class="op">${x.regular?`<s>${money(x.regular)}</s>`:''}<b>${money(x.price)}</b><small>${unit(x)}</small>${pct?`<span class="pct">${T().off(pct)}</span>`:''}</div></div>`}).join('');
 const none=D.vendors.filter(v=>!have.has(v.id)).map(v=>v.name);
 const n2=name2(s);
 return `<details class="item" id="i-${s.id}"><summary>${pic(s)}<div><div class="nm" ${lang==='he'&&s.he?'dir="rtl"':''}>${esc(nameOf(s))}${best&&dropTag(best)?'':''}${live.some(x=>x.prev&&x.prev.price>x.price)?`<span class="drop">${T().dropped}</span>`:''}</div>${n2?`<div class="he" ${lang==='en'?'dir="rtl"':''}>${esc(n2)}</div>`:''}</div>${sum}</summary><div class="detail"><div>${rows}</div>${none.length?`<p class="unposted">${T().notat}${none.map(esc).join(', ')}</p>`:''}<div class="act">${live.length?`<button class="btn ${inCart(s.id)?'on':''}" data-w="${s.id}">${inCart(s.id)?T().on:T().add}</button>`:`<span class="nt">${T().closedref}</span>`}${s.img?`<span class="credit">${T().photo}${esc(s.imgFrom)}</span>`:''}</div></div></details>`}
function render(){
  cart=cart.filter(c=>D.sefarim.some(x=>x.id===c.id)&&offersOf(c.id).length);
  const toks=norm(q).split(' ').filter(Boolean);
  let rows=D.sefarim.filter(s=>(cat==='All'||(cat==='__sets'?isSet(s):s.cat===cat))&&showOf(s.id).length);
  if(toks.length){const ex=toks.map(t=>t+' '+(ALIAS[t]||''));rows=rows.filter(s=>{const h=norm(s.he+' '+s.en+' '+(s.alt||''));return toks.every((t,i)=>ex[i].split(' ').filter(Boolean).some(x=>h.includes(x)))})}
  if(!toks.length)rows.sort((a,b)=>((offersOf(a.id).length?0:1)-(offersOf(b.id).length?0:1))||a.en.localeCompare(b.en));
  $('#meta').textContent=T().n(rows.length,D.updated);
  $('#results').innerHTML=rows.length?rows.slice(0,40).map(card).join('')+(rows.length>40?`<p class="empty">${T().more}</p>`:''):`<p class="empty">${T().empty(esc(q))}</p>`;
  document.querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{toggle(b.dataset.w)});
  if(P.get('show')){const e=document.getElementById('i-'+P.get('show'));if(e)e.open=true}
  fab()}
function toggle(id){const i=cart.findIndex(c=>c.id===id);if(i>=0)cart.splice(i,1);else cart.push({id,qty:1,vendor:offersOf(id)[0].vendor});save();render();if($('#sheet').classList.contains('open'))sheet()}
const lineOf=c=>offersOf(c.id).find(o=>o.vendor===c.vendor)||offersOf(c.id)[0];
function totals(){const by={};let all=0,best=0;cart.forEach(c=>{const o=lineOf(c);c.vendor=o.vendor;(by[o.vendor]=by[o.vendor]||[]).push([c,o]);all+=o.price*c.qty;best+=offersOf(c.id)[0].price*c.qty});return{by,all:r2(all),best:r2(best)}}
function fab(){const n=cart.reduce((a,c)=>a+c.qty,0);$('#listbtn').textContent=n?`${T().list} (${n}) · ${money(totals().all)}`:T().list}
function oneStore(){ // cheapest single store that carries every item on the list (open prices only)
 if(cart.length<2)return null;const vm=vmap();let r=null;
 D.vendors.filter(v=>!v.closed).forEach(v=>{let t=0;for(const c of cart){const o=offersOf(c.id).find(x=>x.vendor===v.id);if(!o){t=null;break}t+=o.price*c.qty}if(t!==null&&(!r||t<r.t))r={v,t:r2(t)}});return r}
function sheet(){const t=totals();const vm=vmap();const sf=Object.fromEntries(D.sefarim.map(s=>[s.id,s]));const L=T();
 const stores=Object.keys(t.by).length;const os=stores>1?oneStore():null;
 $('#sheetin').dir=lang==='he'?'rtl':'ltr';
 $('#sheetin').innerHTML=`<h2>${L.lt}</h2><p class="tip">${L.tot}</p>`+(cart.length?Object.entries(t.by).map(([v,LL])=>`<div class="grp"><div class="gh"><span>${esc(vm[v].name)}</span><b>${money(r2(LL.reduce((a,[c,o])=>a+o.price*c.qty,0)))}</b></div>`+LL.map(([c,o])=>{const s=sf[c.id];const opts=offersOf(c.id);return `<div class="ci">${pic(s)}<div><div style="font-size:14px">${esc(nameOf(s))}</div><select data-v="${c.id}">${opts.map(x=>`<option value="${x.vendor}" ${x.vendor===c.vendor?'selected':''}>${esc(vm[x.vendor].name)} · ${money(x.price)}${unit(x)}</option>`).join('')}</select></div><div class="q"><button data-m="${c.id}">−</button><b>${c.qty}</b><button data-p="${c.id}">+</button></div></div>`}).join('')+`</div>`).join('')+`<div class="tot"><span>${L.combined}</span><span>${money(t.all)}</span></div>`+
 (t.all-t.best>0.005?`<button class="best" id="cheap">${L.cheap}</button><p class="tip">${L.lowtip(money(t.best),money(r2(t.all-t.best)))}</p>`:`<p class="tip">${L.allbest}</p>`)+
 (os?`<div class="tipbox">${L.one1(esc(os.v.name),money(os.t),r2(os.t-t.best),cart.length)}<br><button class="btn" id="oneS">${L.useone(esc(os.v.name))}</button></div>`:'')+
 `<div class="links"><button class="lnk" id="pimg">${L.pic}</button><button class="lnk" id="copy">${L.copy}</button><button class="lnk" id="empty">${L.clear}</button><button class="lnk" id="closeS">${L.close}</button></div>`:`<p class="tip">${L.emptyl}</p><div class="links"><button class="lnk" id="closeS">${L.close}</button></div>`);
 const $$=s=>document.querySelectorAll('#sheetin '+s);
 $$('[data-m]').forEach(b=>b.onclick=()=>{const c=inCart(b.dataset.m);c.qty--;if(c.qty<1)cart=cart.filter(x=>x!==c);save();render();sheet()});
 $$('[data-p]').forEach(b=>b.onclick=()=>{inCart(b.dataset.p).qty++;save();render();sheet()});
 $$('[data-v]').forEach(b=>b.onchange=()=>{inCart(b.dataset.v).vendor=b.value;save();render();sheet()});
 const ch=$('#cheap');if(ch)ch.onclick=()=>{cart.forEach(c=>c.vendor=offersOf(c.id)[0].vendor);save();render();sheet()};
 const on=$('#oneS');if(on)on.onclick=()=>{cart.forEach(c=>c.vendor=os.v.id);save();render();sheet()};
 const cp=$('#copy');if(cp)cp.onclick=async()=>{const txt=listText(t,sf,vm);try{await navigator.clipboard.writeText(txt);cp.textContent=L.copied}catch(e){alert(txt)}};
 const pi=$('#pimg');if(pi)pi.onclick=()=>pictureView(t,sf,vm);
 const em=$('#empty');if(em)em.onclick=()=>{cart=[];save();render();sheet()};
 $('#closeS').onclick=()=>$('#sheet').classList.remove('open');
 $('#sheet').classList.add('open')}
function listText(t,sf,vm){return 'Hei Teves\n'+cart.map(c=>{const o=lineOf(c);return `${c.qty} x ${sf[c.id].en} - ${money(o.price)}${unit(o)} @ ${vm[o.vendor].name}`}).join('\n')+`\nTotal ${money(t.all)} (before shipping and tax)`}
function drawPicture(t,sf,vm){const L=T();const W=1080,pad=64;const groups=Object.entries(t.by);let rows=0;groups.forEach(([v,l])=>rows+=l.length);
 const H=pad*2+150+groups.length*90+rows*74+170;const c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
 const rtl=lang==='he';x.direction=rtl?'rtl':'ltr';const X0=rtl?W-pad:pad,X1=rtl?pad:W-pad;x.textAlign=rtl?'right':'left';const al=(a)=>{x.textAlign=a==='end'?(rtl?'left':'right'):(rtl?'right':'left')};
 x.fillStyle='#faf8f4';x.fillRect(0,0,W,H);const F='Georgia,"Times New Roman",serif',S='system-ui,-apple-system,Segoe UI,Roboto,sans-serif';
 let y=pad+40;x.fillStyle='#8a6a2f';x.font='600 26px '+S;al('start');x.fillText('HEI TEVES FINDER',X0,y);y+=64;x.fillStyle='#22365a';x.font='56px '+F;x.fillText(L.ptitle,X0,y);y+=40;x.strokeStyle='#ebe6dc';x.lineWidth=2;
 const line=()=>{x.beginPath();x.moveTo(pad,y);x.lineTo(W-pad,y);x.stroke()};
 const fit=(s,max)=>{let r=s;while(x.measureText(r).width>max&&r.length>4)r=r.slice(0,-2);return r===s?s:r+'…'};
 groups.forEach(([v,l])=>{y+=50;line();y+=46;x.fillStyle='#22365a';x.font='600 30px '+S;al('start');x.fillText(fit(vm[v].name,640),X0,y);al('end');x.fillText(money(r2(l.reduce((a,[cc,o])=>a+o.price*cc.qty,0))),X1,y);
  l.forEach(([cc,o])=>{y+=54;x.fillStyle='#1d2433';x.font='28px '+S;al('start');x.fillText(fit(`${cc.qty>1?cc.qty+' × ':''}${nameOf(sf[cc.id])}`,720),X0,y);x.fillStyle='#7b8190';al('end');x.fillText(money(r2(o.price*cc.qty)),X1,y)});y+=20});
 y+=50;line();y+=64;x.fillStyle='#22365a';x.font='40px '+F;al('start');x.fillText(L.pcomb,X0,y);al('end');x.fillText(money(t.all),X1,y);
 y+=70;x.fillStyle='#7b8190';x.font='22px '+S;al('start');x.fillText(L.pfoot+' · '+D.updated,X0,y);return c}
function pictureView(t,sf,vm){const c=drawPicture(t,sf,vm);const url=c.toDataURL('image/png');const L=T();
 $('#sheetin').innerHTML=`<h2>${L.pt}</h2><img class="pimg" alt="" src="${url}"><div class="links"><button class="best" style="margin:0" id="psh">${L.psave}</button></div><div class="links"><button class="lnk" id="pback">${L.pclose}</button></div>`;
 $('#pback').onclick=sheet;
 $('#psh').onclick=()=>c.toBlob(async b=>{const f=new File([b],'hei-teves-list.png',{type:'image/png'});try{if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f],title:L.ptitle});return}}catch(e){if(e&&e.name==='AbortError')return}const a=document.createElement('a');a.href=url;a.download='hei-teves-list.png';a.click()})}
function vendors(){const L=T();$('#vendors').innerHTML=D.vendors.map(v=>{const cd=v.closes?L.closesin(dayN(v.closes)):v.event&&dayN(v.event)>=0?L.evin(dayN(v.event)):'';return `<div class="v"><b>${v.url?`<a href="${v.url}" target="_blank" rel="noopener">${esc(v.name)}</a>`:esc(v.name)}</b><span class="vs ${v.status==='live'?'live':v.status==='closed'?'closed':v.status==='dated'?'dated':''}">${L.sd[v.status]}</span><div class="nt">${v.type} · ${v.area}</div>${cd?`<div class="cd">${cd}</div>`:''}<div class="muted">${v.when}</div>${v.pickup?`<div class="pk">${L.pickup}${esc(v.pickup)}</div>`:''}</div>`}).join('')}
function chips(){const L=T();const cs=['All',...new Set(D.sefarim.map(s=>s.cat))];$('#cat').innerHTML=cs.map(c=>`<option ${c===cat?'selected':''} value="${c}">${c==='All'?L.all:catName(c)}</option>`).join('')+`<option value="__sets" ${cat==='__sets'?'selected':''}>${L.sets}</option>`;$('#cat').onchange=e=>{cat=e.target.value;render()}}
function applyLang(){const L=T();document.documentElement.lang=lang;document.documentElement.dir=lang==='he'?'rtl':'ltr';
 document.querySelectorAll('[data-i18n]').forEach(e=>{const k=e.dataset.i18n;if(L[k]!==undefined)e.innerHTML=L[k]});
 document.querySelectorAll('[data-i18n-ph]').forEach(e=>e.placeholder=L[e.dataset.i18nPh]);
 $('#lang').textContent=lang==='he'?'English':'עברית';$('#share').textContent=L.share;applyMode();
 if(D){$('#count').textContent=L.days(Math.ceil((new Date('2026-12-15T00:00:00-05:00')-new Date())/864e5));chips();vendors();render();if($('#sheet').classList.contains('open'))sheet()}else fab0()}
function fab0(){$('#listbtn').textContent=T().list}
$('#q').value=q;
$('#listbtn').onclick=sheet;$('#sheet').onclick=e=>{if(e.target.id==='sheet')e.target.classList.remove('open')};
$('#q').oninput=e=>{q=e.target.value;$('#clear').hidden=!q;render()};$('#clear').onclick=()=>{q='';$('#q').value='';$('#clear').hidden=true;render()};$('#clear').hidden=!q;
const modes=['auto','day','night'];let m=P.get('mode')||localStorage.hf_mode||'day';
function applyMode(){const t=m==='auto'?(matchMedia('(prefers-color-scheme:dark)').matches?'night':'day'):m;document.documentElement.dataset.theme=t;$('#mode').textContent=T()[m]}
$('#mode').onclick=()=>{m=modes[(modes.indexOf(m)+1)%3];localStorage.hf_mode=m;applyMode()};
$('#lang').onclick=()=>{lang=lang==='he'?'en':'he';localStorage.hf_lang=lang;applyLang()};
$('#share').onclick=async()=>{const d={title:'Hei Teves Finder',text:'Compare Hei Teves sefarim sale prices in one place',url:location.href};try{navigator.share?await navigator.share(d):(await navigator.clipboard.writeText(d.url),alert(T().linkcp))}catch(e){}};
$('#form').onsubmit=async e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const msg=$('#formmsg');
  if(!CONFIG.submitEndpoint){msg.textContent=T().submitprev;return}
  try{await fetch(CONFIG.submitEndpoint,{method:'POST',body:JSON.stringify(f)});e.target.reset();msg.textContent=T().thanks}catch(x){msg.textContent=T().fail}};
fetch('data/prices.json').then(r=>r.json()).then(d=>{D=d;D.vendors=D.vendors.filter(v=>v.status!=='watch'||D.offers.some(o=>o.vendor===v.id));applyLang();if(P.get('stores'))$('#stores').open=true;if(P.get('open'))setTimeout(sheet,300);if(P.get('pic')){setTimeout(()=>{const sf=Object.fromEntries(D.sefarim.map(s=>[s.id,s]));pictureView(totals(),sf,vmap());$('#sheet').classList.add('open')},300)}});
