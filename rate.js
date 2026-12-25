// The Booth — one-time star rating, shown after enough real use. Preview it with ?rate in the address.
(function(){try{
var NEED=10*60, LATER=20*60, KEY='booth-rate';
var test=/[?&]rate\b/.test(location.search), s={t:0,next:NEED,done:0}, last=Date.now(), box=null;
try{Object.assign(s,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return}
function save(){try{localStorage.setItem(KEY,JSON.stringify(s))}catch(e){}}
function ev(n){var g=window.goatcounter;if(g&&g.count)try{g.count({path:n,title:n,event:true})}catch(e){}}
function touch(){last=Date.now()}
['pointerdown','keydown','scroll','touchstart'].forEach(function(n){addEventListener(n,touch,{passive:true,capture:true})});

function calm(){
  var a=document.activeElement;
  return !/^#\/(vanish|recall|quiz|feedback)/.test(location.hash)
    && !document.querySelector('#discb,#tips,#gap')
    && !(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName))
    && !(window.speechSynthesis&&speechSynthesis.speaking)
    && !Array.prototype.some.call(document.querySelectorAll('audio'),function(x){return !x.paused});
}

var css=document.createElement('style');
css.textContent='#rate{position:fixed;left:.8rem;right:.8rem;margin:0 auto;max-width:22rem;z-index:50;background:var(--s);color:var(--ink);border:1px solid var(--line);border-radius:28px;box-shadow:0 16px 48px rgba(10,12,26,.28);padding:1.5rem 1.2rem .7rem;text-align:center;font-family:var(--ui)}'
+'#rate h2{margin:0 auto;max-width:15rem;font-size:1.2rem;line-height:1.35;text-wrap:balance}#rate .st{display:flex;justify-content:center;margin:.9rem 0 1rem}'
+'#rate .st button{background:none;border:0;padding:0;width:54px;height:58px;font-size:2.7rem;line-height:1;color:var(--ctl);cursor:pointer;transition:transform .12s,color .12s}#rate .st button:active{transform:scale(.88)}#rate .st button.on{color:#e8a317}'
+'#rate [data-send]{display:block;width:100%;min-height:48px;border-radius:999px}#rate [data-send]:disabled{opacity:.4;cursor:default}'
+'#rate .rn{margin:.5rem 0 0;color:var(--mut);font-size:.85rem}#rate .rn:empty{display:none}'
+'#rate .ac{display:flex;justify-content:space-between;margin-top:.35rem}#rate .ac button{background:none;border:0;min-height:44px;padding:0 .5rem;color:var(--mut);font:700 .85rem var(--ui);cursor:pointer}';
document.head.appendChild(css);

function show(){
  var fr=document.documentElement.lang==='fr', T=function(en,f){return fr?f:en}, n=0;
  box=document.createElement('div');box.id='rate';box.setAttribute('data-notr','');
  box.setAttribute('role','dialog');box.setAttribute('aria-labelledby','rateh');
  box.innerHTML='<h2 id="rateh">'+T('How is The Booth working for you?','The Booth vous est-il utile ?')+'</h2><div class="st">'
    +[1,2,3,4,5].map(function(i){return '<button type="button" data-n="'+i+'" aria-label="'+i+' / 5" aria-pressed="false">★</button>'}).join('')
    +'</div>'
    +'<button type="button" class="btn pri" data-send disabled>'+T('Send','Envoyer')+'</button><p class="rn" aria-live="polite"></p>'
    +'<div class="ac"><button type="button" data-later>'+T('Later','Plus tard')+'</button><button type="button" data-never>'+T('Don’t ask again','Ne plus demander')+'</button></div>';
  var bar=document.querySelector('.bnav'), h=bar?bar.offsetHeight:0;
  box.style.bottom='calc('+(h+12)+'px + env(safe-area-inset-bottom,0px))';
  document.body.appendChild(box);ev('rating shown');
  var q=function(x){return box.querySelector(x)}, send=q('[data-send]'), note=q('.rn');
  function close(){box.remove();box=null}
  box.onclick=function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.n){n=+b.dataset.n;
      box.querySelectorAll('.st button').forEach(function(x){x.classList.toggle('on',+x.dataset.n<=n);x.setAttribute('aria-pressed',String(+x.dataset.n===n))});
      send.disabled=false;return}
    if(b.hasAttribute('data-later')){s.next=s.t+LATER;save();close();return}
    if(b.hasAttribute('data-never')){s.done=1;save();close();return}
    if(!b.hasAttribute('data-send'))return;
    send.disabled=true;send.textContent=T('Sending…','Envoi…');
    var K=SITE.formKey, body={access_key:K,subject:'The Booth: rating '+n+'/5',from_name:'The Booth',rating:n+'/5',message:'Rating: '+n+'/5',page:location.hash||'#/',minutes_used:Math.round(s.t/60)};
    var go=(!K||K.indexOf('PASTE')===0)?Promise.resolve({success:true}):fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)}).then(function(r){return r.json()});
    go.then(function(d){if(!d.success)throw 0;s.done=1;save();ev('rating sent');
      box.innerHTML='<h2>'+T('Thank you!','Merci !')+'</h2>';setTimeout(function(){if(box)close()},1800)})
    .catch(function(){send.disabled=false;send.textContent=T('Send','Envoyer');note.textContent=T('Could not send. Check your connection.','Envoi impossible. Vérifiez votre connexion.')});
  };
}

if(test){setTimeout(show,800);return}
setInterval(function(){
  if(s.done||document.hidden)return;
  // count only while the person is active or listening
  var playing=window.speechSynthesis&&speechSynthesis.speaking||Array.prototype.some.call(document.querySelectorAll('audio'),function(x){return !x.paused});
  if(!playing&&Date.now()-last>60000)return;
  try{Object.assign(s,JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){}
  if(s.done)return;
  s.t+=5;save();
  if(!box&&s.t>=s.next&&calm())show();
},5000);
}catch(e){}})();
