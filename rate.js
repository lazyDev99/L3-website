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
css.textContent='#rate{position:fixed;left:.8rem;right:.8rem;margin:0 auto;max-width:26rem;z-index:50;background:var(--s);color:var(--ink);border:1px solid var(--line);border-radius:22px;box-shadow:0 12px 40px rgba(10,12,26,.25);padding:1.1rem;text-align:center;font-family:var(--ui)}'
+'#rate h2{margin:0 0 .5rem;font-size:1.1rem}#rate .st{display:flex;justify-content:center}'
+'#rate .st button{background:none;border:0;min-width:48px;min-height:48px;font-size:2rem;color:var(--ctl);cursor:pointer}#rate .st button.on{color:#e8a317}'
+'#rate textarea{box-sizing:border-box;width:100%;min-height:4.5rem;margin:.6rem 0;padding:.6rem;border:1.5px solid var(--ctl);border-radius:12px;background:var(--bg);color:var(--ink);font:500 1rem var(--ui)}'
+'#rate .ac{display:flex;gap:.5rem;justify-content:center;flex-wrap:wrap;margin-top:.5rem}';
document.head.appendChild(css);

function show(){
  var fr=document.documentElement.lang==='fr', T=function(en,f){return fr?f:en}, n=0;
  box=document.createElement('div');box.id='rate';box.setAttribute('data-notr','');
  box.setAttribute('role','dialog');box.setAttribute('aria-labelledby','rateh');
  box.innerHTML='<h2 id="rateh">'+T('How is The Booth working for you?','The Booth vous est-il utile ?')+'</h2><div class="st">'
    +[1,2,3,4,5].map(function(i){return '<button type="button" data-n="'+i+'" aria-label="'+i+' / 5" aria-pressed="false">★</button>'}).join('')
    +'</div><div class="more" hidden><textarea maxlength="1000" dir="auto" aria-label="'+T('Comment','Commentaire')+'" placeholder="'+T('Anything to add? (optional)','Un commentaire ? (facultatif)')+'"></textarea></div>'
    +'<p class="note" aria-live="polite">'+T('Anonymous.','Anonyme.')+'</p><div class="ac"><button type="button" class="btn pri" data-send hidden>'+T('Send','Envoyer')+'</button>'
    +'<button type="button" class="btn" data-later>'+T('Later','Plus tard')+'</button><button type="button" class="btn" data-never>'+T('Don’t ask again','Ne plus demander')+'</button></div>';
  var bar=document.querySelector('.bnav'), h=bar?bar.offsetHeight:0;
  box.style.bottom='calc('+(h+12)+'px + env(safe-area-inset-bottom,0px))';
  document.body.appendChild(box);ev('rating shown');
  var q=function(x){return box.querySelector(x)}, send=q('[data-send]'), note=q('.note');
  function close(){box.remove();box=null}
  box.onclick=function(e){
    var b=e.target.closest('button');if(!b)return;
    if(b.dataset.n){n=+b.dataset.n;
      box.querySelectorAll('.st button').forEach(function(x){x.classList.toggle('on',+x.dataset.n<=n);x.setAttribute('aria-pressed',String(+x.dataset.n===n))});
      q('.more').hidden=send.hidden=false;return}
    if(b.hasAttribute('data-later')){s.next=s.t+LATER;save();close();return}
    if(b.hasAttribute('data-never')){s.done=1;save();close();return}
    if(!b.hasAttribute('data-send'))return;
    send.disabled=true;send.textContent=T('Sending…','Envoi…');
    var K=SITE.formKey, body={access_key:K,subject:'The Booth: rating '+n+'/5',from_name:'The Booth',rating:n+'/5',message:q('textarea').value.trim()||'(no comment)',page:location.hash||'#/',minutes_used:Math.round(s.t/60)};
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
