/* A short guide for lessons with hidden text: how to reveal it, and what the three layouts look like.
   Shown the first time, then once a week, 3 times in all. "How it works" next to Layout reopens it.
   To test again: delete the "tips" key in the browser's local storage. */
(function(){
'use strict';
const MAX=3, GAP=7*864e5;
const get=()=>{try{return JSON.parse(localStorage.getItem('tips'))||{}}catch(e){return {}}};
const put=o=>{try{localStorage.setItem('tips',JSON.stringify(Object.assign(get(),o)))}catch(e){}};
const q=s=>document.querySelector(s);

const css=document.createElement('style');
css.textContent=`
.tipa{position:relative;height:0;z-index:3;pointer-events:none;direction:ltr}
.tipa span{position:absolute;top:.3rem;left:50%;transform:translateX(-50%);white-space:nowrap;background:var(--ink);color:var(--bg);font:700 .8rem/1 var(--ui);padding:.55rem .75rem;border-radius:999px;box-shadow:0 4px 14px #0004;animation:tipbob 1.3s ease-in-out infinite}
.cvr .cv.tipt:not(.on){outline:2px dashed var(--mut);outline-offset:3px;border-radius:6px;animation:tippeek 3.2s ease-in-out infinite}
@media(hover:hover){.cvr .cv:not(.on):hover{outline:2px dashed var(--mut);outline-offset:3px;border-radius:6px}}
#tips{position:fixed;left:0;right:0;bottom:0;z-index:60;display:flex;justify-content:center;padding:.6rem;pointer-events:none}
.tipc{pointer-events:auto;width:100%;max-width:440px;max-height:78vh;overflow:auto;background:var(--s);color:var(--ink);border:1px solid var(--line);border-radius:18px;box-shadow:0 10px 40px #0005;padding:1rem;font-family:var(--ui);animation:tipup .35s ease-out}
.tipc h2{font:800 1.1rem/1.3 var(--ui);margin:0 0 .3rem}
.tipc p{margin:0 0 .7rem;font-size:.9rem;line-height:1.5;color:var(--mut)}
.tipc .btn{width:100%;justify-content:center;text-align:center}
.tipn{font:700 .75rem var(--ui);color:var(--mut);margin-bottom:.35rem}
.tipd{position:relative;border:1px solid var(--line);border-radius:12px;padding:1rem;margin-bottom:.8rem}
.tipd i{display:block;height:9px;border-radius:5px;background:var(--mut);margin:.45rem 0;animation:tipblur 3.2s ease-in-out infinite}
.tipd i+i{width:70%}
.tipf{position:absolute;left:55%;top:55%;font-size:1.7rem;animation:tiptap 3.2s ease-in-out infinite}
.tipg{display:grid;grid-template-columns:repeat(3,1fr);gap:.5rem;margin-bottom:.6rem}
.tipv{border:2px solid var(--line);border-radius:12px;background:none;color:var(--ink);padding:.45rem;cursor:pointer;font:700 .78rem/1.25 var(--ui)}
.tipv[aria-pressed=true]{border-color:var(--ink)}
.tipm{display:block;height:92px;overflow:hidden;margin-bottom:.4rem}
.tipm b{display:block;height:6px;border-radius:3px;margin:4px 0;background:var(--ink)}
.tipm b.t{background:var(--xa,#e5a93c);animation:tipblur 3.2s ease-in-out infinite}
.tipm .two{display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:9px}
.tipm .one{margin-bottom:9px}
.tipm .roll{display:block;animation:tiproll 4s ease-in-out infinite}
.tipk{display:flex;gap:1rem;font-size:.75rem;color:var(--mut);margin-bottom:.7rem}
.tipk b{display:inline-block;width:18px;height:6px;border-radius:3px;margin-inline-end:.35rem;background:var(--ink)}
.tipk b.t{background:var(--xa,#e5a93c)}
.tipw>div{display:flex;justify-content:space-between;align-items:center;gap:1rem;margin:.45rem 0}
.tipw.r>div{flex-direction:row-reverse}
.tipw b{width:38%;height:9px;border-radius:5px;background:var(--ink)}
.tipw i{width:38%;margin:0}
.tipw i+i{width:38%}
.tipc .tiph{display:block;margin:.4rem auto 0}
.tiph{font:600 .8rem var(--ui);background:none;border:0;color:var(--mut);text-decoration:underline;cursor:pointer;padding:.3rem}
.tipc .tiph.tipgo{color:var(--ink);background:var(--xa,#e5a93c)33;border-radius:999px;padding:.4rem .8rem;margin-top:.6rem;text-decoration:none;font-weight:700}
@keyframes tipbob{50%{margin-top:5px}}
@keyframes tippeek{0%,35%,85%,100%{color:transparent;text-shadow:0 0 10px var(--mut)}50%,70%{color:inherit;text-shadow:0 0 0 transparent}}
@keyframes tipblur{0%,35%,85%,100%{filter:blur(4px);opacity:.6}50%,70%{filter:none;opacity:1}}
@keyframes tiptap{0%,20%,75%,100%{transform:translate(18px,14px)}40%{transform:none}46%{transform:scale(.8)}52%{transform:none}}
@keyframes tiproll{0%,25%,90%,100%{transform:none}55%,75%{transform:translateY(-42px)}}
@keyframes tipup{from{transform:translateY(30px);opacity:0}}
@media(prefers-reduced-motion:reduce){.tipa span,.tipc,.tipf,.tipm *,.tipd i,.cvr .cv.tipt:not(.on){animation:none!important}}
@media print{#tips,.tipa,.tiph{display:none!important}}`;
document.head.appendChild(css);

/* "Tap to show" label on the first blurred text of the current layout */
function unmark(){document.querySelectorAll('.tipa').forEach(x=>x.remove());document.querySelectorAll('.tipt').forEach(x=>x.classList.remove('tipt'))}
function markText(){
  unmark();
  const c=[...document.querySelectorAll('#al .cv,#tr .cv')].find(x=>x.getClientRects().length&&!x.classList.contains('on'));
  if(!c)return;
  c.classList.add('tipt');
  c.insertAdjacentHTML('beforebegin','<div class="tipa" aria-hidden="true"><span>👆 Tap to show</span></div>');
}

const line=c=>`<b class="${c}"></b>`;
const blk=c=>`<span class="one">${line(c)}${line(c)}</span>`;
const PREV={
  sbs:`<span class="two"><span>${line('')}${line('')}${line('')}</span><span>${line('t')}${line('t')}${line('t')}</span></span>`.repeat(3),
  pair:(blk('')+blk('t')).repeat(3),
  sep:`<span class="roll">${blk('').repeat(4)}${blk('t').repeat(4)}</span>`};
const NAME={sbs:'Side by side',pair:'Paired',sep:'Separate'};

function close(){const t=q('#tips');if(t)t.remove();removeEventListener('keydown',esc)}
function esc(e){if(e.key==='Escape')close()}

function sheet(step){
  close();
  const total=q('#kws .kr')?3:2, rtl=q('#kws .kr.rt');
  const box=document.createElement('div');box.id='tips';
  const view=()=>q('.lp')&&q('.lp').dataset.view;
  box.innerHTML='<div class="tipc" role="dialog" aria-labelledby="tiph">'+(step===3?
    `<div class="tipn">3 / 3</div><h2 id="tiph">Test yourself on keywords</h2><p>Under Keywords, the translations are hidden too. Say the answer in your head, then tap to check. The Show buttons reveal a whole group.</p>
    <div class="tipd tipw${rtl?' r':''}" aria-hidden="true"><div><b></b><i></i></div><div><b></b><i></i></div><span class="tipf">👆</span></div><button type="button" class="btn pri" data-go>Got it</button><button type="button" class="tiph tipgo" data-kw>Take me to the keywords ↓</button>`:step===1?
    `<div class="tipn">1 / ${total}</div><h2 id="tiph">Blurred text? Tap it.</h2><p>The translation is hidden so you can try it yourself first. Tap once to show it, tap again to hide it.</p>
    <div class="tipd" aria-hidden="true"><i></i><i></i><span class="tipf">👆</span></div><button type="button" class="btn pri" data-go>Next</button>`:
    `<div class="tipn">2 / ${total}</div><h2 id="tiph">Three ways to read</h2><p>Tap a picture to try it. You can change it any time with the Layout buttons.</p>
    <div class="tipg">${Object.keys(PREV).map(k=>`<button type="button" class="tipv" data-v="${k}" aria-pressed="${view()===k}"><span class="tipm" aria-hidden="true">${PREV[k]}</span><span>${NAME[k]}</span></button>`).join('')}</div>
    <div class="tipk"><span><b></b><span>Original</span></span><span><b class="t"></b><span>Translation</span></span></div><button type="button" class="btn pri" data-go>${total===3?'Next':'Got it'}</button>`)+'</div>';
  box.onclick=e=>{
    const v=e.target.closest('[data-v]');
    if(v){const b=q(`.lp [data-lv="${v.dataset.v}"]`);if(b)b.click();box.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',String(x===v)));return}
    if(e.target.closest('[data-go]')){if(step<total)sheet(step+1);else close();return}
    if(e.target.closest('[data-kw]')){close();q('#s-k').scrollIntoView({behavior:'smooth'})}
  };
  if(q(".alr.rt"))box.querySelectorAll(".two").forEach(x=>x.style.direction="rtl");
  document.body.appendChild(box);
  addEventListener('keydown',esc);
}

addEventListener('hashchange',close);
document.addEventListener('click',e=>{
  if(e.target.closest('#al .cv,#tr .cv')){put({tapped:1});unmark()}
  else if(e.target.closest('.lp [data-lv]')&&q('.tipa'))setTimeout(markText,0);
},true);

/* called by app.js every time a lesson with hidden text is opened */
window.Tips=function(){
  if(!q('#al .cv'))return;
  const s=get(),due=(s.n||0)<MAX&&Date.now()-(s.t||0)>=GAP;
  const lv=q('.lp .lv');
  if(lv){lv.insertAdjacentHTML('beforeend','<button type="button" class="tiph">How it works</button>');lv.querySelector('.tiph').onclick=()=>{markText();sheet(1)}}
  if(due||!s.tapped)setTimeout(()=>{if(q('#al'))markText()},0);
  if(!due)return;
  const here=location.hash;
  /* wait until the "Before you start" notice is closed */
  (function wait(){if(location.hash!==here)return;if(q('#discb')){setTimeout(wait,400);return}put({n:(get().n||0)+1,t:Date.now()});sheet(1)})();
};
})();

/* One arrow on the top menu, pointing where there is more to see */
(function(){
const nav=document.querySelector('.top nav');if(!nav)return;
const box=nav.parentNode;box.style.position='relative';
const st=document.createElement('style');
st.textContent=`.navar{position:absolute;z-index:2;display:none;align-items:center;width:44px;height:44px;padding:0;border:0;cursor:pointer}
.navar span{display:grid;place-items:center;width:28px;height:28px;border-radius:50%;background:var(--s);color:var(--ink);border:1.5px solid var(--ctl);font:700 1.1rem/1 var(--ui);box-shadow:0 1px 6px #0003}
.navar.l{justify-content:flex-start;background:linear-gradient(90deg,var(--bg) 60%,transparent)}
.navar.r{justify-content:flex-end;background:linear-gradient(270deg,var(--bg) 60%,transparent)}
.top nav{-webkit-mask-image:none!important;mask-image:none!important}
@media print{.navar{display:none!important}}`;
document.head.appendChild(st);
const mk=(c,ch,label,dir)=>{const b=document.createElement('button');b.type='button';b.className='navar '+c;b.setAttribute('aria-label',label);b.innerHTML='<span aria-hidden="true">'+ch+'</span>';
  b.onclick=()=>nav.scrollBy({left:dir*nav.clientWidth*.6,behavior:'smooth'});box.appendChild(b);return b};
const l=mk('l','‹','Previous tabs',-1),r=mk('r','›','More tabs',1);
function paint(){
  const max=nav.scrollWidth-nav.clientWidth;
  /* one arrow at a time: forward until the end, then back */
  const end=nav.scrollLeft>=max-4;l.style.display=max>4&&end?'flex':'none';r.style.display=max>4&&!end?'flex':'none';
  l.style.top=r.style.top=nav.offsetTop+'px';l.style.left=nav.offsetLeft+'px';r.style.left=(nav.offsetLeft+nav.offsetWidth-44)+'px';
}
nav.addEventListener('scroll',paint,{passive:true});addEventListener('resize',paint);addEventListener('hashchange',()=>setTimeout(paint,50));addEventListener('load',paint);
new MutationObserver(paint).observe(nav,{subtree:true,childList:true,characterData:true,attributes:true});
if(document.fonts)document.fonts.ready.then(paint);
setTimeout(paint,0);
})();

/* For lessons marked "gaps": ask classmates for the missing text. Sent through the same form service as Feedback. */
(function(){
const css=document.createElement('style');
css.textContent=`#gap{position:fixed;inset:0;z-index:70;display:flex;align-items:flex-end;justify-content:center;background:#0a0c1a99;padding:.6rem}
#gap form{background:var(--s);color:var(--ink);border:1px solid var(--line);border-radius:18px;padding:1rem;width:100%;max-width:480px;max-height:90vh;overflow:auto;font-family:var(--ui)}
#gap h2{margin:0 0 .4rem;font-size:1.15rem}
#gap p{margin:0 0 .7rem;font-size:.9rem;line-height:1.5;color:var(--mut)}
#gap label{display:block;font:600 .85rem var(--ui);margin:.5rem 0 .25rem}
#gap textarea,#gap input{display:block;width:100%;box-sizing:border-box;font:1rem var(--ui);color:var(--ink);background:var(--bg);border:1.5px solid var(--ctl);border-radius:10px;padding:.6rem}
#gap .btn{width:100%;justify-content:center;margin-top:.7rem}
.gapb{display:block;width:100%;margin:.6rem 0;padding:.6rem .9rem;text-align:start;font:600 .85rem/1.4 var(--ui);color:var(--ink);background:var(--ct);border:1.5px dashed var(--cx);border-radius:12px;cursor:pointer}
@media print{#gap,.gapb{display:none!important}}`;
document.head.appendChild(css);
const close=()=>{const g=document.getElementById('gap');if(g)g.remove()};
addEventListener('hashchange',close);
addEventListener('keydown',e=>{if(e.key==='Escape')close()});
function open(l){
  close();
  const d=document.createElement('div');d.id='gap';
  d.innerHTML=`<form role="dialog" aria-modal="true" aria-labelledby="gaph" novalidate><h2 id="gaph">Can you help complete this lesson?</h2><p>Parts of this text were missed in class and rebuilt. If you have the full text or notes on what is missing, please share them.</p>
  <label for="gapm">The text or your notes</label><textarea id="gapm" rows="5" dir="auto"></textarea><label for="gapn">Your name (optional)</label><input id="gapn" autocomplete="name">
  <p id="gapx" aria-live="polite" hidden></p><button type="submit" class="btn pri">Send</button><button type="button" class="btn" data-x>Not now</button></form>`;
  document.body.appendChild(d);
  const x=d.querySelector('#gapx'),b=d.querySelector('[type=submit]'),say=t=>{x.hidden=false;x.textContent=t};
  d.querySelector('[data-x]').onclick=close;
  d.querySelector('form').onsubmit=async e=>{
    e.preventDefault();
    const msg=d.querySelector('#gapm').value.trim();
    if(msg.length<5){say('Please write a little more.');return}
    b.disabled=true;b.textContent='Sending…';
    try{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
        body:JSON.stringify({access_key:SITE.formKey,subject:'The Booth: missing text',from_name:'The Booth',lesson:l.title,name:d.querySelector('#gapn').value.trim()||'Anonymous',message:msg,page:location.href})});
      if(!(await r.json()).success)throw 0;
      d.querySelector('form').innerHTML='<h2>Thank you</h2><p>Your notes were sent.</p><button type="button" class="btn pri" data-x>Close</button>';
      d.querySelector('[data-x]').onclick=close;
    }catch(err){say('Could not send. Check your connection and try again.');b.disabled=false;b.textContent='Send'}
  };
}
window.Gaps=function(l){
  const at=document.querySelector('.lp .tags');if(!at)return;
  at.insertAdjacentHTML('afterend','<button type="button" class="gapb">Have the missing parts? Help complete this lesson</button>');
  at.nextElementSibling.onclick=()=>open(l);
  let seen;try{seen=localStorage.getItem('gapSeen')}catch(e){}
  if(seen)return;
  const here=location.hash;
  /* open only once the welcome notice and the reading guide are closed */
  let quiet=0;
  setTimeout(function wait(){if(location.hash!==here)return;quiet=document.querySelector('#discb,#tips')?0:quiet+1;if(quiet<4){setTimeout(wait,400);return}
    try{localStorage.setItem('gapSeen','1')}catch(e){}open(l)},1200);
};
})();
