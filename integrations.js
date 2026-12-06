/* Hei Teves Finder - integrations (kept separate so app updates never lose them).
   1) anonymous page-view counter  2) "Add a sale price" form -> Firestore (create-only). */
(function(){
  var KEY='AIzaSyBOGMesB7arLJa3SxAsqnMeVs1LjyZmBsI', DB='projects/my-apps-33331/databases/(default)/documents';
  var URL_='https://firestore.googleapis.com/v1/'+DB+':commit?key='+KEY;
  function rid(){return Math.random().toString(36).slice(2)+Date.now().toString(36)}
  function commit(coll,fields){
    return fetch(URL_,{method:'POST',keepalive:true,headers:{'Content-Type':'application/json'},body:JSON.stringify({writes:[{update:{name:DB+'/'+coll+'/'+rid(),fields:fields},updateTransforms:[{fieldPath:'t',setToServerValue:'REQUEST_TIME'}],currentDocument:{exists:false}}]})});
  }
  var S=function(v){return {stringValue:String(v).slice(0,300)}};
  // counter
  try{var p=location.pathname.replace(/\/index\.html$/,'/')||'/',k='pv:'+p;
    if(!sessionStorage.getItem(k)&&!/localhost|127\.0\.0\.1/.test(location.hostname)){sessionStorage.setItem(k,'1');commit('pageViews',{site:S('hei-teves'),path:S(p.slice(0,120))}).catch(function(){})}}catch(e){}
  // form
  var form=document.getElementById('form');if(!form)return;
  var hp=document.createElement('input');hp.name='website';hp.tabIndex=-1;hp.autocomplete='off';hp.setAttribute('aria-hidden','true');hp.style.cssText='position:absolute;left:-9999px;height:0;width:0;opacity:0';form.appendChild(hp);
  document.addEventListener('submit',function(e){
    if(e.target!==form)return;
    e.preventDefault();e.stopImmediatePropagation();
    var msg=document.getElementById('formmsg'),f=Object.fromEntries(new FormData(form));
    if(f.website){msg.textContent='Thank you. We will check it and add it.';form.reset();return}
    var fields={vendor:S(f.vendor||''),sefer:S(f.sefer||'')},pr=parseFloat(f.price);
    if(!(pr>=0)){msg.textContent='Enter the sale price.';return}
    fields.price={doubleValue:pr};
    var rg=parseFloat(f.regular);if(rg>=0)fields.regular={doubleValue:rg};
    if(f.url)fields.url=S(f.url);if(f.note)fields.note=S(f.note);if(f.contact)fields.contact=S(f.contact);
    msg.textContent='Sending...';
    commit('heiTevesSubmissions',fields).then(function(r){if(!r.ok)throw 0;form.reset();msg.textContent='Thank you. We will check it before it goes live.'}).catch(function(){msg.textContent='Could not send. Try again.'});
  },true);
})();
