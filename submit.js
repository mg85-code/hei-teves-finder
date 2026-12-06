/* Hei Teves Finder: public "Send a sale" form. Create-only writes to Firestore (heiTevesSubmissions).
   Nothing a visitor sends shows on the site. The owner approves it in the dashboard. */
(function(){
  var FB=window.HF_FB,form=document.getElementById('subform');if(!form||!FB)return;
  var URL_='https://firestore.googleapis.com/v1/'+FB.db+':commit?key='+FB.key;
  var lang=function(){return document.documentElement.lang==='he'?'he':'en'};
  var M={en:{need:'Fill in the missing fields.',sending:'Sending…',ok:'Thank you. We will check it before it goes live.',fail:'Could not send. Try again.',pdf:'Please send photos or screenshots, not a PDF. For a PDF, send its link.',big:'That image is too big. Try a smaller photo.',max:'Up to 3 images.'},
         he:{need:'יש למלא את השדות החסרים.',sending:'שולח…',ok:'תודה. נבדוק לפני שזה עולה.',fail:'השליחה נכשלה. נסו שוב.',pdf:'נא לשלוח תמונות או צילומי מסך ולא PDF. ל־PDF שלחו קישור.',big:'התמונה גדולה מדי. נסו תמונה קטנה יותר.',max:'עד 3 תמונות.'}};
  var T=function(k){return M[lang()][k]},msg=document.getElementById('subMsg');
  var kind='sale',imgs=[];
  function rid(){return Math.random().toString(36).slice(2)+Date.now().toString(36)}
  function S(v,n){return {stringValue:String(v).slice(0,n||300)}}
  function setKind(k){kind=k;form.kind.value=k;[].forEach.call(document.querySelectorAll('#kinds button'),function(b){b.classList.toggle('on',b.dataset.k===k)});
    [].forEach.call(form.querySelectorAll('[data-k]'),function(e){if(e.tagName==='BUTTON')return;e.hidden=e.dataset.k.split(' ').indexOf(k)<0});msg.textContent=''}
  [].forEach.call(document.querySelectorAll('#kinds button'),function(b){b.onclick=function(){setKind(b.dataset.k)}});setKind('sale');
  // honeypot
  var hp=document.createElement('input');hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;top:0;inset-inline-start:0;height:1px;width:1px;opacity:0;overflow:hidden;pointer-events:none';form.appendChild(hp);
  // images: shrink in the browser so they fit in one free Firestore record
  function shrink(file){return new Promise(function(res,rej){
    if(!/^image\//.test(file.type))return rej('pdf');
    var u=URL.createObjectURL(file),im=new Image();
    im.onload=function(){URL.revokeObjectURL(u);var sc=Math.min(1,1100/Math.max(im.width,im.height)),q=.72,out='';
      for(var i=0;i<6;i++){var c=document.createElement('canvas');c.width=Math.round(im.width*sc);c.height=Math.round(im.height*sc);var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(im,0,0,c.width,c.height);out=c.toDataURL('image/jpeg',q);if(out.length<=230000)return res(out);q=Math.max(.4,q-.1);sc*=.8}
      rej('big')};
    im.onerror=function(){rej('big')};im.src=u})}
  document.getElementById('files').onchange=function(e){var fs=[].slice.call(e.target.files).slice(0,3);msg.textContent=e.target.files.length>3?T('max'):'';imgs=[];var th=document.getElementById('thumbs');th.innerHTML='';
    fs.reduce(function(p,f){return p.then(function(){return shrink(f).then(function(d){imgs.push(d);var i=new Image();i.src=d;th.appendChild(i)})})},Promise.resolve()).catch(function(er){msg.textContent=T(er==='pdf'?'pdf':'big');imgs=[];th.innerHTML=''})};
  form.addEventListener('submit',function(e){e.preventDefault();
    if(form.website.value){msg.textContent=T('ok');form.reset();return}
    var f=Object.fromEntries(new FormData(form)),fields={kind:S(kind,10),status:S('pending',10)},ok=true;
    var vendor=(f.vendor||'').trim(),sefer=(f.sefer||'').trim(),url=(f.url||'').trim(),pr=parseFloat(f.price);
    if(kind==='sale'){if(!vendor||!sefer||!(pr>=0))ok=false;fields.price={doubleValue:pr};var rg=parseFloat(f.regular);if(rg>=0)fields.regular={doubleValue:rg}}
    if(kind==='store'&&(!vendor||!url))ok=false;
    if(kind==='link'&&!url)ok=false;
    if((kind==='flyer'||kind==='shots')&&!imgs.length&&!url)ok=false;
    if(url&&!/^https?:\/\//i.test(url))ok=false;
    if(!ok){msg.textContent=T('need');return}
    if(vendor)fields.vendor=S(vendor,120);if(sefer)fields.sefer=S(sefer,160);if(url)fields.url=S(url);
    if(f.note)fields.note=S(f.note);if(f.contact)fields.contact=S(f.contact,120);
    if(kind==='flyer'||kind==='shots')imgs.forEach(function(d,i){fields['img'+(i+1)]=S(d,260000)});
    msg.textContent=T('sending');
    fetch(URL_,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({writes:[{update:{name:FB.db+'/heiTevesSubmissions/'+rid(),fields:fields},updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]})})
     .then(function(r){if(!r.ok)throw 0;form.reset();imgs=[];document.getElementById('thumbs').innerHTML='';setKind('sale');msg.textContent=T('ok')}).catch(function(){msg.textContent=T('fail')})});
  document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('[data-open]');if(!a)return;e.preventDefault();document.getElementById('submit').scrollIntoView({behavior:'smooth',block:'start'})});
})();
