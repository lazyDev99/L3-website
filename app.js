// ---- Edit these ----
const SITE={name:'M. Djedir',about:'I’m M. Djedir, a third-year student of translation and interpreting at Amar Telidji University of Laghouat, with a passion for web and game development. I created The Booth as a practical, welcoming study space where students can learn, revise and prepare for their exams. I hope you enjoy using it as much as I enjoyed building it.',
socials:[['Facebook','https://web.facebook.com/djedir.mou'],['GitHub','https://github.com/lazyDev99']],
formKey:'b8316e96-9b45-4299-a33f-2c77107a2e20'};
// --------------------
const ICON={
Facebook:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1z"/></svg>',
Instagram:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17" cy="7" r="1.1" fill="currentColor"/></svg>',
GitHub:'<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg>'};
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let KL='French';const LN={ar:'Arabic',fr:'French',en:'English'},VL={ar:'ar-SA',fr:'fr-FR',en:'en-US'};
const voiceLocale=l=>P&&P.key.startsWith('int-en-ar/')?'en-GB':VL[l];
const CAT={translation:{n:'Translation',d:'Class texts and their translations, with notes.'},interpretation:{n:'Interpretation',d:'Recordings to listen to and shadow.'},writing:{n:'Writing',d:'Writing lessons and exam questions.'},complementary:{n:'Complementary',d:'Methodology and general subjects, with notes and self-tests.'}};
const GL={complementary:'<svg viewBox="0 0 80 40"><path fill="currentColor" d="M3 6C20 0 33 3 40 9c7-6 20-9 37-3v28C60 28 47 31 40 37 33 31 20 28 3 34z"/><path d="M40 9v28" stroke="var(--c)" stroke-width="2.5" fill="none"/></svg>',translation:'A⇄ع',writing:'Aa¶',interpretation:'<svg viewBox="0 0 80 40"><g fill="currentColor"><rect x="2" y="14" width="6" height="12" rx="3"/><rect x="14" y="8" width="6" height="24" rx="3"/><rect x="26" y="2" width="6" height="36" rx="3"/><rect x="38" y="6" width="6" height="28" rx="3"/><rect x="50" y="12" width="6" height="16" rx="3"/><rect x="62" y="4" width="6" height="32" rx="3"/><rect x="74" y="15" width="6" height="10" rx="3"/></g></svg>'};
const store={get(){try{return JSON.parse(localStorage.getItem('done')||'[]')}catch(e){return[]}},set(v){try{localStorage.setItem('done',JSON.stringify(v))}catch(e){}}};
const j=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()}).catch(e=>{if(window.BOOTH_DATA&&BOOTH_DATA[u])return BOOTH_DATA[u];throw e});
const L=p=>`href="${p||'./'}"`;
const rtl=l=>l==='ar'?' dir="rtl" lang="ar"':` lang="${l}"`;
const pl=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
const find=id=>mods.find(m=>m.id===id);
const TBC=s=>/^date tbc$/i.test(s);
const gk=l=>l.grp?'g:'+l.grp:l.id,nu=m=>new Set(m.lessons.map(gk)).size,grp=(m,g)=>(m.groups||[]).find(x=>x.id===g);
const ui=(m,l)=>{const s=[];for(const x of m.lessons){if(!s.includes(gk(x)))s.push(gk(x));if(x===l)break}return s.length};
const EDIT=(()=>{try{if(/[?&]edit\b/.test(location.search))localStorage.setItem('edit','1');return localStorage.getItem('edit')==='1'}catch(e){return false}})();
const dt=(s,n)=>{if(TBC(s))return `<span class="tile">Lesson<b>${n}</b></span>`;const p=s.split(' ');return `<span class="tile">${esc(p[0])}<b>${esc(p[1]||'')}</b>${esc(p[2]||'')}</span>`};
const go=`<span class="go" aria-hidden="true">›</span>`;
let mods=[],P=null,pd=0,TM=0,KB=null,GT=0,FB_FROM='./';

async function route(){
  stop();P=null;app.onclick=null;app.onkeydown=null;clearInterval(TM);KB=null;GT++;document.documentElement.style.setProperty('--hh',$('.top').offsetHeight+'px');scrollTo(0,0);const h=Router.path().split('/');if(h[0]!=='feedback')FB_FROM=Router.path()||'./';
  try{
    if(!mods.length){const ix0=await j('content/modules.json'),ex=await fetch('content/modules-extra.json').then(r=>r.ok?r.json():[]).catch(()=>[]),ix=[...new Set([...ix0,...ex])];mods=await Promise.all(ix.map(i=>j(`content/${i}.json`)))}
    const cpn=document.querySelector('nav a[href="c/complementary"]');if(cpn)cpn.style.display=mods.some(m=>m.cat==='complementary'&&!m.hide)?'':'none';
    const key=h[0]==='search'?'search':h[0]==='about'||h[0]==='help'||h[0]==='play'||h[0]==='quiz'||h[0]==='vanish'||h[0]==='recall'||h[0]==='feedback'?(h[0]==='quiz'||h[0]==='vanish'||h[0]==='recall'?'play':h[0]):h[0]==='c'?'c/'+h[1]:(h[0]==='m'||h[0]==='l'||h[0]==='g'||h[0]==='k'||h[0]==='s')?'c/'+(find(h[1])||{}).cat:'';
    document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('on',(a.dataset.go??a.getAttribute('href'))===key));const on=$('nav a.on'),nv=$('nav');if(on)nv.scrollTo({left:on.offsetLeft-(nv.clientWidth-on.offsetWidth)/2});
    app.dataset.page=h[0];({c:()=>cat(h[1]),m:()=>mpage(h[1]),g:()=>gpage(h[1],h[2]),k:()=>allkw(h[1]),s:()=>sheet(h[1]),l:()=>lesson(h[1],h[2]),about,help,search:()=>window.Search?window.Search(app,mods):home(),words:()=>window.Words&&window.Words(app),play,quiz,vanish:()=>window.Vanish?window.Vanish(mods,app):play(),recall:()=>window.Recall&&window.Recall(app),feedback}[h[0]]||home)();
    if(h[0]==='l'&&$('#app h1'))try{localStorage.setItem('last',h.join('/'))}catch(e){}
    const dp={search:1,c:1,about:1,help:1,words:1,play:1,feedback:1,quiz:2,vanish:2,recall:2,m:2,g:2,k:3,l:3,s:3}[h[0]]||0;app.className='';void app.offsetWidth;app.className=dp>=pd?'gf':'gb';pd=dp;window.Search&&window.Search.after(app);const h1=$('#app h1');document.title=(h1?h1.textContent+' | ':'')+'The Booth';
  }catch(e){app.innerHTML='<h1>404</h1><p class="lede">Page not found.</p><a class="back" href="./">‹ Home</a>'}
}
function resume(){
  let h;try{h=(localStorage.getItem('last')||'').split('/')}catch(e){return''}
  const m=find(h[1]),l=m&&!m.hide&&m.lessons.find(x=>x.id===h[2]);if(!l)return'';
  return `<a class="resume ${m.cat}" ${L(h.join('/'))}><span class="rt"><span class="rk">Continue where you left off</span><span class="rtitle">${esc(l.title)}</span><span class="sub">${esc(m.title)}</span></span>${go}</a>`;
}
/* lessons finished in a module; a grouped lesson counts once all its parts are done */
const prog=m=>{const d=store.get(),g={};for(const l of m.lessons)(g[gk(l)]=g[gk(l)]||[]).push(d.includes(m.id+'/'+l.id));return Object.values(g).filter(a=>a.every(Boolean)).length};
const bar=m=>nu(m)?`<span class="prog" aria-hidden="true"><i style="width:${100*prog(m)/nu(m)}%"></i></span>`:'';
function home(){
  const blk=c=>{const x=mods.filter(m=>m.cat===c&&!m.hide),n=x.reduce((s,m)=>s+nu(m),0);
    return `<a class="big ${c}" ${L('c/'+c)}><span class="glyph" aria-hidden="true">${GL[c]}</span><span class="bt">${CAT[c].n}</span><span class="bd">${CAT[c].d}</span><span class="bn">${pl(x.length,'module')}, ${pl(n,'lesson')}</span>${go}</a>`};
  const n=POOL().length,cp=mods.some(m=>m.cat==='complementary'&&!m.hide);
  app.innerHTML=`<h1>L3 translation and interpretation</h1><p class="lede">Course texts and exercises for L3 students at Amar Telidji University of Laghouat, organised by module.</p>${resume()}<div class="bigs${cp?'':' b3'}">${blk('translation')+blk('interpretation')+blk('writing')+(cp?blk('complementary'):'')}</div><div class="sec">Extras</div><div class="bigs"><a class="xbig" ${L('play')}><span class="hearts" aria-hidden="true">♥♥♥</span><span class="tag">Game</span><span class="bt">Learn by Playing</span><span class="bd">A term quiz and memory drills, built around your lessons.</span><span class="bn">${pl(n,'term')} to play with</span>${go}</a><a class="xbig wtc" ${L('words')}><span class="hearts" lang="ar" dir="rtl" aria-hidden="true">كلمات</span><span class="tag">Read</span><span class="bt">Words that traveled</span><span class="bd">Arabic words hiding in French and English, and the route each one took.</span><span class="bn">Arabic · French · English</span>${go}</a></div>`;
}
const code=m=>m.from?m.from.toUpperCase()+' → '+m.to.toUpperCase():LN[m.lang];
function cat(c){
  const x=mods.filter(m=>m.cat===c&&!m.hide);if(!CAT[c])throw 0;
  app.innerHTML=`<div class="${c}"><a class="back" ${L('')}>‹ Home</a><h1 class="ch">${CAT[c].n}</h1><p class="lede">${CAT[c].d}</p>`+
  (x.map(m=>`<a class="mod" ${L('m/'+m.id)}><span class="chip">${code(m)}</span><span class="rt"><span class="mt">${esc(m.title)}</span>${m.prof?`<span class="pf">${esc(m.prof)}</span>`:''}<span class="sub">${prog(m)} of ${nu(m)} done</span>${bar(m)}</span>${go}</a>`).join('')||'<p class="lede">No modules yet.</p>')+`</div>`;
}
function mpage(id){
  const m=find(id),d=store.get();
  app.innerHTML=`<div class="${m.cat}"><div class="hero"><span class="glyph" aria-hidden="true">${GL[m.cat]}</span><a class="back" ${L('c/'+m.cat)}>‹ ${CAT[m.cat].n}</a><span class="pill">${code(m)}</span><h1>${esc(m.title)}</h1>${m.prof?`<p class="pf">${esc(m.prof)}</p>`:''}<p>${prog(m)} of ${nu(m)} done</p>${bar(m)}</div>`+(m.lessons.some(lkw)?`<a class="row akl" ${L('k/'+m.id)}><span class="akt" lang="ar" aria-hidden="true">أ ب</span><span class="rt"><span class="rtitle">All keywords</span><span class="sub">${pl(m.lessons.reduce((n,l)=>n+lkw(l),0),'term')}</span></span>${go}</a>`:'')+(m.sheet?`<a class="row akl fiche" ${L('s/'+m.id)}><span class="akt" aria-hidden="true">★</span><span class="rt"><span class="fk">Not a lesson</span><span class="rtitle">Exam-night summary</span><span class="sub">The whole module in short definitions</span></span>${go}</a>`:'')+`<h2>Lessons</h2>`+(m.lessons.length?'':'<p class="empty">No lessons yet. The first one will appear here after the first class.</p>')+
  m.lessons.map(l=>{if(l.grp){const g=grp(m,l.grp),mem=m.lessons.filter(x=>x.grp===l.grp);if(mem[0]!==l)return'';const k=mem.filter(x=>d.includes(m.id+'/'+x.id)).length;return `<a class="row" ${L(`g/${m.id}/${g.id}`)}>${dt(l.date,ui(m,l))}<span class="rt"><span class="rtitle">${esc(g.title)}</span><span class="sub">${k===mem.length?'Done ✓':pl(mem.length,'part')+(k?` · ${k}/${mem.length} done`:'')}</span></span>${go}</a>`}
    return `<a class="row" ${L(`l/${m.id}/${l.id}`)}>${dt(l.date,ui(m,l))}<span class="rt"><span class="rtitle">${esc(l.title)}</span>${d.includes(m.id+'/'+l.id)?'<span class="sub">Done ✓</span>':''}</span>${go}</a>`}).join('')+`</div>`;
}
/* 3+ columns: give text-heavy columns room, so the table scrolls sideways instead of squeezing */
const twMin=b=>{if(b.head.length<3)return '';
  const w=b.head.map((h,i)=>{const n=Math.max(...b.rows.map(r=>String(r[i]||'').length));return n>60?15:n>25?11:6});
  return ` style="min-width:${w.reduce((a,c)=>a+c,0)}rem"`};
const lkw=l=>(l.paras||[]).reduce((n,p)=>n+(p.kw||[]).length,0)+(l.names||[]).length;
function allkw(mid){
  const m=find(mid),ls2=m.lessons.filter(lkw),TL=LN[m.to];if(!ls2.length)throw 0;
  const rt=m.from==='ar'?' rt':'',sd=x=>x==='ar'?'ka':'kf';
  const kr=k=>`<div class="kr${rt}"><span class="${sd(m.from)}"${rtl(m.from)}>${esc(k[0])}</span><span class="${sd(m.to)} cv" tabindex="0"${rtl(m.to)}>${esc(k[1])}${k[2]?`<span class="alt"> / ${esc(k[2])}</span>`:''}</span></div>`;
  const kg=(t,a)=>`<div class="kg">${t?`<div class="kh"><span class="gl">${t}</span></div>`:''}${a.map(kr).join('')}</div>`;
  const body=(l,mix)=>{if(mix)return kg('',shuf([...l.paras.flatMap(p=>p.kw||[]),...(l.names||[])]));let n=0;
    return l.paras.map(p=>{const lb=p.lb||(p.h?'Title':p.m?'Date':'¶'+(++n));return p.kw?kg(lb,p.kw):''}).join('')+(l.names?kg('Names and institutions',l.names):'')};
  app.innerHTML=`<div class="${m.cat}"><a class="back" ${L('m/'+mid)}>‹ ${esc(m.title)}</a><h1>All keywords</h1><p class="lede">The ${TL} is hidden so you can test yourself. Open a lesson, then tap a term to check your answer.</p>`+
    ls2.map((l,i)=>`<details class="akw" data-i="${i}"${i?'':' open'}><summary><span class="rtitle">${esc(l.title)}</span><span class="sub">${pl(lkw(l),'term')}</span></summary><div class="akb"><button class="btn mini" data-all>Show all ${TL}</button> <button class="btn mini" data-mix aria-pressed="false">Shuffle</button><div class="cvr">${body(l)}</div></div></details>`).join('')+`</div>`;
  const flip=c=>{if(c)c.classList.toggle('on')};
  app.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('cv')){e.preventDefault();flip(e.target)}};
  app.onclick=e=>{const d=e.target.closest('.akw');if(!d)return;const box=d.querySelector('.cvr'),all=d.querySelector('[data-all]');
    if(e.target.closest('[data-all]')){const x=[...box.querySelectorAll('.cv')],on=x.some(y=>!y.classList.contains('on'));x.forEach(y=>y.classList.toggle('on',on));all.textContent=(on?'Hide ':'Show all ')+TL;return}
    const mx=e.target.closest('[data-mix]');if(mx){const on=mx.getAttribute('aria-pressed')!=='true';mx.setAttribute('aria-pressed',String(on));mx.textContent=on?'Text order':'Shuffle';box.innerHTML=body(ls2[d.dataset.i],on);all.textContent='Show all '+TL;return}
    flip(e.target.closest('.cv'))};
}
/* one-page revision sheet: every idea as a short definition */
function sheet(mid){
  const m=find(mid),sh=m.sheet;if(!sh)throw 0;
  const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
  app.innerHTML=`<div class="${m.cat} fpage"><a class="back" ${L('m/'+mid)}>‹ ${esc(m.title)}</a><header class="fhead"><span class="fk">Not a lesson</span><h1>Exam-night summary</h1><p>The whole module in short definitions. Details and examples are in the lessons.</p></header>`+
    `<button class="btn" id="fh" aria-pressed="false">Hide definitions</button><div id="fl">`+
    sh.groups.map(g=>`<section class="fg2" data-notr lang="fr"><h2>${esc(g.h)}</h2><dl>${g.items.map(([t,d])=>`<div class="fi"><dt>${esc(t)}</dt><dd class="cv">${md(d)}</dd></div>`).join('')}</dl></section>`).join('')+
    `</div><p class="sub" data-notr lang="fr">† Distinction classique ou précision absente du polycopié : à confirmer avec le cours.</p></div>`;
  const box=$('#fl'),b=$('#fh');
  b.onclick=()=>{const on=box.classList.toggle('cvr');box.querySelectorAll('.cv').forEach(x=>{x.classList.remove('on');on?x.tabIndex=0:x.removeAttribute('tabindex')});b.setAttribute('aria-pressed',String(on));b.textContent=on?'Show definitions':'Hide definitions'};
  const flip=c=>{if(c&&box.classList.contains('cvr'))c.classList.toggle('on')};
  app.onclick=e=>flip(e.target.closest('.cv'));
  app.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('cv')){e.preventDefault();flip(e.target)}};
}
function gpage(mid,gid){
  const m=find(mid),g=grp(m,gid),mem=m.lessons.filter(x=>x.grp===gid),d=store.get();
  app.innerHTML=`<div class="${m.cat}"><div class="hero"><span class="glyph" aria-hidden="true">${GL[m.cat]}</span><a class="back" ${L('m/'+mid)}>‹ ${esc(m.title)}</a><span class="pill">${code(m)}</span><h1>${esc(g.title)}</h1><p>${pl(mem.length,'part')}</p></div><h2>Parts</h2>`+mem.map((l,i)=>`<a class="row" ${L(`l/${mid}/${l.id}`)}><span class="tile">Part<b>${i+1}</b></span><span class="rt"><span class="rtitle">${esc(l.title)}</span>${d.includes(mid+'/'+l.id)?'<span class="sub">Done ✓</span>':''}</span>${go}</a>`).join('')+`</div>`;
}

function feedback(){
  const T=['Suggestion','Bug','Other'];
  app.innerHTML=`<div class="fb"><a class="back" href="${esc(FB_FROM)}">‹ Back</a><h1>Feedback</h1><p class="lede">Found a bug, spotted a mistake, or have an idea? Tell me here and it comes straight to me. Messages are anonymous unless you choose to add your name.</p>
  <form id="fbf" class="fbcard" novalidate>
  <div><span class="fbh" id="fbth">What is it about?</span><div class="fbt" role="radiogroup" aria-labelledby="fbth">${T.map((t,i)=>`<label class="fbo"><input type="radio" name="type" value="${t}"${i?'':' checked'}><span>${t}</span></label>`).join('')}</div></div>
  <div><label class="fbh" for="fbm">Your message</label><textarea id="fbm" class="att" maxlength="2000" dir="auto" placeholder="English, français or العربية. Any is fine."></textarea></div>
  <div><label class="fbc"><input type="checkbox" id="fba"><span class="sw"></span><span>Add my name and contact</span></label><div id="fbid" class="fbid" hidden><div><label class="fbh" for="fbn">Your name</label><input id="fbn" class="fin" maxlength="60" autocomplete="name"></div><div><label class="fbh" for="fbe">Email or WhatsApp <span class="sub">(only if you want a reply)</span></label><input id="fbe" class="fin" maxlength="100" autocomplete="off" placeholder="Email, WhatsApp, social handle"></div></div></div>
  <input type="checkbox" id="fbb" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none">
  <p class="fbn">The page you were on is sent with your message. For bugs, your browser type is sent too.</p>
  <button class="btn pri fbs" id="fbs" type="submit">Send</button>
  <p class="note" id="fbx" aria-live="polite" hidden></p></form></div>`;
  const f=$('#fbf'),m=$('#fbm'),x=$('#fbx'),b=$('#fbs'),show=t=>{x.hidden=false;x.textContent=t};
  $('#fba').onchange=e=>{const on=e.target.checked;$('#fbid').hidden=!on;if(!on){$('#fbn').value='';$('#fbe').value=''}};
  const done=demo=>{$('.fb').innerHTML='<h1>Thank you</h1><p class="lede">Your message is on its way to me. I read every one.</p>'+(demo?'<p class="note">Test mode: nothing was actually sent. Add your access key in app.js to go live.</p>':'')+'<p><button class="btn pri" id="fbg">Back home</button> <button class="btn" id="fbm2">Send another</button></p>';$('#fbg').onclick=()=>{Router.go('')};$('#fbm2').onclick=()=>route()};
  f.onsubmit=async e=>{
    e.preventDefault();x.hidden=true;
    const msg=m.value.trim();
    if(msg.length<5){show('Please write a little more.');m.focus();return}
    if($('#fbb').checked){done();return}
    const K=SITE.formKey,demo=!K||K.startsWith('PASTE');
    const type=f.elements.type.value,anon=!$('#fba').checked,name=anon?'':$('#fbn').value.trim(),contact=anon?'':$('#fbe').value.trim();
    const body={access_key:K,subject:'The Booth: '+type,from_name:'The Booth',type,name:anon?'Anonymous':(name||'Not given'),contact:contact||'None',message:msg,page:FB_FROM};
    if(/^\S+@\S+\.\S+$/.test(contact))body.email=contact;
    if(type==='Bug')body.browser=navigator.userAgent;
    b.disabled=true;b.textContent='Sending…';
    if(demo){console.log('Feedback (test mode):',body);setTimeout(()=>done(true),700);return}
    try{
      const r=await fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(body)});
      const d=await r.json();if(!d.success)throw new Error(d.message||'Rejected');done();
    }catch(err){show('Could not send ('+(err.message||'error')+'). Check your connection and try again.');b.disabled=false;b.textContent='Send'}
  };
}
function help(){app.innerHTML=`<div class="help"><h1>Help</h1><h2>Use Chrome or Safari</h2><p class="txt">If you opened this from Messenger or Facebook, tap ⋮ or ••• and choose Open in browser. Otherwise audio, downloads and saving can fail.</p><h2>Offline</h2><p class="txt">Open the site once with internet and the lessons stay on your phone. Audio and voices may still need a connection. If something looks old, close the site and open it again.</p><h2>Your work</h2><p class="txt">What you type and mark as done is saved on this phone only. Clearing your browser data deletes it.</p><h2>Home screen</h2><p class="txt">Android: tap ⋮, then Add to Home screen. iPhone: tap Share, then Add to Home Screen.</p><h2>Hidden translations</h2><p class="txt">Try your own answer first, then tap to check. You remember more that way than by rereading. Reveal all shows everything.</p><h2>Layouts</h2><p class="txt">Side by side is for comparing, Paired is easier on a small screen, and Separate lets you translate before you see ours.</p><h2>Found a mistake?</h2><p class="txt"><a href="feedback">Tell me</a></p></div>`}

function about(){app.innerHTML=`<div class="about-page"><h1>About</h1><p class="txt">${esc(SITE.about)}</p><h2>A note on accuracy</h2><p class="txt">The Booth is here to back up your classes, not replace them. If something doesn’t match your course, go with the course, and let me know on the Feedback page so I can fix it.</p></div>`}

function lesson(mid,lid){
  const m=find(mid),l=m.lessons.find(x=>x.id===lid),key=mid+'/'+lid,mem=l.grp?m.lessons.filter(x=>x.grp===l.grp):[],ar=m.lang==='ar'&&!m.from&&!!l.sections;
  let h=`<div class="${m.cat} lp">${l.grp?`<a class="back" ${L(`g/${mid}/${l.grp}`)}>‹ ${esc(grp(m,l.grp).title)}</a>`:`<a class="back" ${L('m/'+mid)}>‹ ${esc(m.title)}</a>`}<p class="meta">${l.grp?`Part ${mem.indexOf(l)+1} of ${mem.length}`:TBC(l.date)?'Lesson '+ui(m,l):esc(l.date)}</p><h1${ar?rtl('ar'):''}>${esc(l.title)}</h1>`;
  if(l.doc){
    const dp=s=>esc(s).replace(/\[([^\]]+)\]/g,'<span class="ph">$1</span>');
    h+=`<article class="sheet" data-notr>`+l.paras.map(p=>`<div class="dr${p.k?' d-'+p.k:''}"><p class="dsrc"${rtl(m.from)}>${dp(p.src)}</p><p class="dtr"${rtl(m.to)}>${dp(p.tr)}</p></div>`).join('')+`</article>`;
  }else if(l.paras||(m.cat==='translation'&&!l.sections)){KL=LN[m.to]||'French';
    const lab=[];let n=0;l.paras.forEach(p=>lab.push(p.lb||(p.h?'Title':p.m?'Date':'¶'+(++n))));
    const bd=(p,i)=>p.h||p.m?'':`<span class="n">${lab[i]}</span>`;
    const sd=x=>x==='ar'?'ka':'kf';
    const kr=k=>`<div class="kr${m.from==='ar'?' rt':''}"><span class="${sd(m.from)}"${rtl(m.from)}>${esc(k[0])}</span><span class="${sd(m.to)} cv" tabindex="0"${rtl(m.to)}>${esc(k[1])}${k[2]?`<span class="alt"> / ${esc(k[2])}</span>`:''}</span></div>`;
    const fh=l.paras.findIndex(p=>p.h),fm=(p,t)=>{t=esc(t);return p.dl?t.replace(/^([^-–]+[-–])/,'<b>$1</b>'):t};
    const ff=(p,k,c)=>`<div class="ff"${rtl(k?m.to:m.from)}>${[k?p.tr:p.src,...p.f.map(x=>x[k])].map(t=>`<div${c}>${esc(t)}</div>`).join('')}</div>`;
    const src=l.paras.map((p,i)=>p.f?ff(p,0,''):p.h?`<h3 class="${i===fh?'sh hd':'sh sb'}"${rtl(m.from)}>${esc(p.src)}</h3>`:`<p class="${p.m?'dl':'txt'}"${rtl(m.from)}>${bd(p,i)}${fm(p,p.src)}</p>`).join('');
    const kg=(t,a)=>`<div class="kg"><div class="kh"><span class="gl">${t}</span><button class="btn mini" data-kp>Show ${KL}</button></div>${a.map(kr).join('')}</div>`;
    const kw=l.paras.map((p,i)=>p.kw?kg(lab[i],p.kw,'keyword'):'').join('')+(l.names?kg('Names and institutions',l.names,'name'):'');
    const tr=l.paras.map((p,i)=>p.f?ff(p,1,' class="cv" tabindex="0"'):p.h?`<h3 class="${i===fh?'sh hd':'sh sb'} cv" tabindex="0"${rtl(m.to)}>${esc(p.tr)}</h3>`:`<p class="${p.m?'dl':'txt'} cv" tabindex="0"${rtl(m.to)}>${bd(p,i)}${fm(p,p.tr)}</p>`).join('');
    const rt=m.from==='ar'?' rt':'',dd=x=>x==='ar'?' dir="rtl" lang="ar"':` dir="ltr" lang="${x}"`,cell=(p,i,k,l2,c)=>p.h?`<h3 class="${i===fh?'sh hd':'sh sb'}${c}"${c?' tabindex="0"':''}${dd(l2)}>${esc(p[k])}</h3>`:`<p class="${p.m?'dl':'txt'}${c}"${c?' tabindex="0"':''}${dd(l2)}>${bd(p,i)}${fm(p,p[k])}</p>`;
    const al=l.paras.map((p,i)=>p.f?`<div class="alr fgr"><div class="fg">${[[p.src,p.tr],...p.f].map(([x,y])=>`<div class="fl"${dd(m.from)}>${esc(x)}</div><div class="fl cv" tabindex="0"${dd(m.to)}>${esc(y)}</div>`).join('')}</div></div>`:`<div class="alr${rt}"><div class="alc">${cell(p,i,'src',m.from,'')}</div><div class="alc">${cell(p,i,'tr',m.to,' cv')}</div></div>`).join('');
    const nt=l.paras.map((p,i)=>(p.notes||[]).map(t=>`<p class="note"><b>${lab[i]}</b> ${esc(t)}</p>`).join('')).join('');
    h+=`<p class="tags"><span>${LN[m.from]} into ${LN[m.to]}</span>`+(l.info||[]).filter(t=>t[0]==='[').map(t=>`<span>${esc(t)}</span>`).join('')+`</p><div class="jump">`+
    [['s-t','Text'],...(l.questions?[['s-q','Questions']]:[]),['s-k','Keywords'],['s-r','Translation'],...(nt?[['s-n','Notes']]:[])].map(([a,t])=>`<button class="btn" data-j="${a}">${t}</button>`).join('')+`</div>`+
    `<h2 id="s-t"><span class="h-sep">Source text</span><span class="h-al">Text and translation</span></h2><div class="lv" role="group" aria-label="Layout"><span>Layout</span>${[['sbs','Side by side'],['pair','Paired'],['sep','Separate']].map(([k,t])=>`<button class="btn" data-lv="${k}" aria-pressed="false">${t}</button>`).join('')}</div><article class="art src-only">${src}</article><div class="al-wrap"><div class="alb"><button class="btn pri" id="ra2">Reveal all</button></div><div id="al" class="art al cvr">${al}</div></div>`+(l.questions?`<h2 id="s-q">Questions</h2>`+l.questions.map(g=>`<h3 class="qh">${esc(g.h)}</h3><ol class="qs"${rtl(m.from)}>${g.q.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>`).join(''):'')+
    `<h2 id="s-k">Keywords</h2><p class="lede">The ${KL} is hidden so you can test yourself. Tap a term, or use Show ${KL} for a whole paragraph.</p><button class="btn" id="tm">Show all ${KL}</button><div id="kws" class="cvr">${kw}</div>`+
    `<div class="sep-only"><h2 id="s-r">Translation</h2><textarea id="att" class="att" rows="6" placeholder="Try your own version here first. It is saved on this device."></textarea>`+
    `<button class="btn pri" id="ra">Reveal all</button><article id="tr" class="art cvr">${tr}</article></div>${nt?`<h2 id="s-n">Notes</h2>${nt}`:''}`;
  }else if(m.cat==='writing'||l.sections){
    const md=t=>esc(t).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>').replace(/\*(.+?)\*/g,'<i>$1</i>');
    const wb=(b,arabic)=>b.k==='sum'?`<div class="sumbox"><b class="bl">${arabic?'النقاط الأساسية':'Key points'}</b><ul>${b.items.map(x=>`<li>${md(x)}</li>`).join('')}</ul></div>`:
      b.k==='def'?`<dl class="def"><dt>${esc(b.term)}</dt><dd>${md(b.text)}${b.note?`<span class="dn">${md(b.note)}</span>`:''}</dd></dl>`:
      b.k==='ul'||b.k==='ol'?`<${b.k} class="wl">${b.items.map(x=>`<li>${md(x)}</li>`).join('')}</${b.k}>`:
      b.k==='tbl'?`<div class="tw"><table${twMin(b)}${b.rows.every(r=>String(r[0]).replace(/\*/g,'').length<=20)?' class="sl"':''}><thead><tr>${b.head.map(x=>`<th>${esc(x)}</th>`).join('')}</tr></thead><tbody>${b.rows.map(r=>`<tr>${r.map((c,i)=>i?`<td>${md(c).replace(/\|\|(.*)$/,'<small class="tx">$1</small>')}</td>`:`<th scope="row">${md(c)}</th>`).join('')}</tr>`).join('')}</tbody></table></div>`:
      b.k==='eq'?`<div class="eqx">${b.parts.map(x=>`<span class="ch">${md(x)}</span>`).join('<span class="op">+</span>')}<span class="op">=</span><span class="ch rs">${md(b.result)}</span></div>`:
      b.k==='flow'?`<ol class="flw">${b.items.map(x=>`<li>${md(x)}</li>`).join('')}</ol>`:
      b.k==='stair'?`<div class="stw">${b.title?`<b class="bl">${esc(b.title)}</b>`:''}<ol class="stair">${b.items.map((x,i)=>`<li style="--i:${i}"><span class="nb">${esc(x.n)}</span><span><b>${esc(x.t)}</b>${x.x?`<small>${md(x.x)}</small>`:''}</span></li>`).join('')}</ol></div>`:
      b.k==='cards'?`<div class="cds${b.sm?' sm':''}">${b.items.map(x=>`<div class="cd">${x.n?`<span class="nb">${esc(x.n)}</span>`:''}<b>${esc(x.t)}</b>${x.x?`<p>${md(x.x).replace(/\n/g,'<br>')}</p>`:''}</div>`).join('')}</div>`:
      b.k==='cmp'?`<div class="cmp">${[[b.s?'nt':'bad',b.a],[b.s?'nt':'ok',b.b]].map(([c,y])=>`<div class="cm ${c}"><b>${esc(y.t)}</b><ul>${y.items.map(z=>`<li>${md(z)}</li>`).join('')}</ul></div>`).join('')}</div>`:
      b.k==='tri'?`<div class="tri">${b.title?`<b class="bl">${esc(b.title)}</b>`:''}<div class="tg"><div class="tb tt"><b>${esc(b.top.t)}</b><span>${md(b.top.x)}</span></div><svg class="tl" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0L25 100M50 0L75 100" vector-effect="non-scaling-stroke"/></svg>${[b.a,b.b].map((y,i)=>`<div class="tb t${i?'b':'a'}"><b>${esc(y.t)}</b><span>${md(y.x)}</span></div>`).join('')}</div><p class="tn">${md(b.note)}</p></div>`:
      b.k==='case'?`<div class="cs"><div class="ex"><span class="lb">${arabic?'مثال':'Example'}</span>${md(b.ex)}</div><div class="id"><span class="lb">${arabic?'الفكرة':'Idea'}</span>${md(b.idea)}</div></div>`:
      b.k==='tip'?`<p class="tip"><b>${esc(b.label)}</b> ${md(b.text)}</p>`:`<p class="wp">${md(b.text)}</p>`;
    const renderSections=(sections,prefix,arabic)=>sections.map((x,i)=>(x.test?'<div class="testbox">':'')+`<h2 id="${prefix}${i}">${x.n?`<span class="hbd">${esc(x.n)}</span>`:''}${esc(x.h)}</h2>`+x.blocks.map(b=>wb(b,arabic)).join('')+(x.test?'</div>':'')).join('');
    const renderQa=(qa,prefix,a)=>qa?`<h2 id="${prefix}q">${a?'اختبر نفسك':'Test yourself'}</h2><p class="lede">${a?'أجب شفهيا أولا، ثم افتح السؤال للتحقق.':'Answer out loud first, then open a question to check.'}</p>`+qa.map(([q,a])=>`<details class="qa"><summary>${md(q)}</summary><p>${md(a)}</p></details>`).join(''):'';
    const arabic=l.sectionsAr&&l.qaAr;
    h+=`<p class="tags"><span>${m.from?LN[m.from]+' into '+LN[m.to]:LN[m.lang]}</span></p>`+
      `${arabic?'<div class="lang-switch" role="group" aria-label="Study language"><span>Study language:</span><button class="btn pri" data-lang="en">English</button><button class="btn" data-lang="ar">العربية <span class="lang-name">Arabic</span></button></div>':''}<div class="jump"${ar?rtl('ar'):''}>${l.sections.map((x,i)=>`<button class="btn" data-j="w${i}">${esc(x.j||x.h)}</button>`).join('')}${l.qa?`<button class="btn" data-j="wq">${ar?'اختبر نفسك':'Test yourself'}</button>`:''}</div>`+
      `<div class="lang-content" data-content="en"${ar?rtl('ar'):''}>${renderSections(l.sections,'w',ar)}${renderQa(l.qa,'w',ar)}</div>`+
      (arabic?`<div class="lang-content lang-alt" data-content="ar" dir="rtl">${renderSections(l.sectionsAr,'a',true)}${renderQa(l.qaAr,'a')}</div>`:'');
  }else{
    P={m:{chunks:l.chunks,lang:m.lang},key,k:1,i:-1,rate:1,loop:false,play:false,t:0,tm:l.times,au:l.audio?Object.assign(new Audio(l.audio),{preload:'auto',preservesPitch:true}):null};
    const study=l.study?`<section class="study-guide"><div class="study-head"><span class="pill">Study guide</span><p class="lede">Learn the idea first, then practise recalling it from the symbols.</p></div>${l.study.map(s=>`<div class="study-section"><h2>${esc(s.title)}</h2><div class="study-cards">${s.cards.map(c=>`<article class="study-card"><span class="study-symbol">${esc(c.symbol)}</span><div><h3${rtl(m.lang)}>${esc(c.term)}</h3><p${rtl(m.lang)}><b>Definition:</b> ${esc(c.definition)}</p><p${rtl(m.lang)}><b>Why useful:</b> ${esc(c.use)}</p></div></article>`).join('')}</div></div>`).join('')}</section>`:'';
    h+=study+`<p class="pill">${m.from?LN[m.from]+' into '+LN[m.to]:LN[m.lang]}</p>${l.audio?'<span class="pill">Original recording</span>':''}<p class="lede">Tap any line to start from there.</p><div class="layout"><div id="txt"${rtl(m.lang)}></div><aside class="side">
    <div class="playback-actions"><button class="btn" id="pv" aria-label="Previous chunk">Prev</button><button class="btn pri" id="pp">Play</button><button class="btn" id="nx" aria-label="Next chunk">Next</button></div>
    <button class="btn" id="lp">Repeat chunk: off</button>
    ${P.key.startsWith('int-fr-ar/')?'<button class="btn shadow-toggle" id="shadow" aria-pressed="false">Voice-only shadowing</button><button class="btn shadow-reveal" id="reveal" disabled>Show current paragraph</button>':''}
    <label>Speed <select id="sp"><option>0.7</option><option>0.85</option><option selected>1</option><option>1.2</option></select></label>
    ${!l.audio?'<label>Voice <select id="voice"><option>Loading voices…</option></select></label>':''}
    <label>Chunk size <select id="lv"><option value="1">Short</option><option value="2">Medium</option><option value="3">Long</option></select></label>${l.audio&&EDIT?'<button class="btn" id="sy">Fix timing</button>':''}</aside></div>`+(l.extra&&l.extra.length?`<h2>Text without audio</h2><p class="sub">The recording ends before these lines.</p>`+l.extra.map(c=>`<p class="wp">${esc(c)}</p>`).join(''):'');
  }
  const nx=m.lessons[m.lessons.indexOf(l)+1],ng=nx&&nx.grp&&nx.grp!==l.grp,np=nx&&nx.grp&&nx.grp===l.grp;
  const si=(l.info||[]).filter(t=>t[0]!=='[');
  if(si.length)h+=`<p class="tags src"><span>Source</span>`+si.map(t=>`<span>${esc(t)}</span>`).join('')+`</p>`;
  h+=`<p><button class="btn" id="dn"></button> <span class="sub" id="dm" aria-live="polite"></span></p>`+(nx?`<a class="row" ${L(ng?`g/${mid}/${nx.grp}`:`l/${mid}/${nx.id}`)}>${np?`<span class="tile">Part<b>${mem.indexOf(nx)+1}</b></span>`:dt(nx.date,ui(m,nx))}<span class="rt"><span class="sub">${np?'Next part':'Next lesson'}</span><span class="rtitle">${esc(ng?grp(m,nx.grp).title:nx.title)}</span></span>${go}</a>`:'')+`</div>`;app.innerHTML=h;
  if(!l.audio){const t=$('.lp .meta');if(t){t.insertAdjacentHTML('beforeend','<button class="pdfb" id="pdf" type="button" aria-label="Download this lesson as PDF"><svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M8 2v8m0 0L4.5 6.5M8 10l3.5-3.5M3 13h10" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>PDF</button>');$('#pdf').onclick=()=>{const lp=$('.lp'),pv=lp&&lp.dataset.view,rs=()=>{if(lp&&pv)lp.dataset.view=pv;window.removeEventListener('afterprint',rs)};if(lp&&pv)lp.dataset.view='sbs';window.addEventListener('afterprint',rs);window.print()}}}
  try{const sv=JSON.parse(localStorage.getItem('tm:'+key));if(P&&sv&&sv.length===l.chunks.length)P.tm=sv}catch(e){}
  const dn=$('#dn'),paint=()=>dn.textContent=store.get().includes(key)?'Done ✓':'Mark as done';paint();
  dn.onclick=()=>{let d=store.get();const on=!d.includes(key);store.set(on?[...d,key]:d.filter(x=>x!==key));paint();$('#dm').textContent=on?rnd(DL):''};
  if(l.open)document.querySelectorAll('.cvr .cv').forEach(x=>x.classList.add('on'));if(l.doc);else if(l.paras||(m.cat==='translation'&&!l.sections))tw(key);
  else if(m.cat==='writing'||l.sections)ww();
  else wire();
  if(l.gaps&&window.Gaps)window.Gaps(l);
}
function ww(){app.onclick=e=>{const lang=e.target.closest('[data-lang]');if(lang){app.querySelectorAll('[data-content]').forEach(x=>x.classList.toggle('lang-alt',x.dataset.content!==lang.dataset.lang));app.querySelectorAll('[data-lang]').forEach(x=>x.classList.toggle('pri',x===lang));return}const g=e.target.closest('[data-j]');if(g){const active=app.querySelector('.lang-content:not(.lang-alt)');const id=(active&&active.dataset.content==='ar'?'a':'w')+g.dataset.j.slice(1);active.querySelector('#'+id).scrollIntoView({behavior:'smooth'})}}}
const rnd=a=>a[Math.floor(Math.random()*a.length)];
const shuf=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const sd2=l=>l==='ar'?'ka':'kf',at2=l=>l==='ar'?' dir="rtl" lang="ar"':` lang="${l}"`;
const ls={g(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const DL=['Une traduction de plus, un faux ami de moins.','Bravo. Le dictionnaire peut se reposer.','Leçon bouclée. L’oreille s’affûte.','Terminé. Pensez à boire de l’eau, en cabine aussi.'];
const MS=['La cabine applaudit.','Mot juste.','Bien vu, l’oreille est bonne.','Le micro est content.'];
const BS=['Faux ami détecté.','Perdu en traduction.','Le micro était resté ouvert…','Coupez, on reprend.'];
const TS=['Silence en cabine.','Trop tard, le signal est tombé.'];
const RK=[[500,'Traducteur juré'],[300,'Interprète de conférence'],[150,'Interprète de liaison'],[50,'Traducteur débutant'],[0,'Stagiaire']];
/* quiz = vocabulary only: no people, places, institutions, titles or whole formulas */
const PLACES=/\b(Alger|Algiers|Algeria|Algérie|Constantine|Jijel|Oran|Laghouat|Gaza|Palestine|Israel|Israël|Iran|Lebanon|Liban|Syria|Syrie|Niger|Mali|Libya|Libye|Sahara|Sahel|Russia|Russie|Moscow|Moscou|France|Paris|Europe|Africa|Afrique|China|Chine|Bruxelles|Brussels|Hormuz|Ormuz|Vatican|Tunisia|Tunisie|Morocco|Maroc|Egypt|Égypte|Iraq|Irak|Yemen|Yémen|Sudan|Soudan|Qods|Jerusalem|Jérusalem)\b|الجزائر|فلسطين|غزة|روسيا|موسكو|فرنسا|إيران|لبنان|سوريا|النيجر|ليبيا|القدس|هرمز|قسنطينة|جيجل/i;
const isTerm=k=>k.slice(0,2).every(v=>{const t=String(v);return t.split(/\s+/).length<=5&&!PLACES.test(t)&&!t.split('/').some(p=>/[\s’'][A-ZÉ]/.test(p.trim()))});
const POOL=()=>{const o=[],seen=new Set(),add=(m,k,kind,tag)=>{if(!k||!k[0]||!k[1])return;const id=m.id+'|'+k[0];if(seen.has(id))return;seen.add(id);o.push({q:k[0],a:k[1],alt:k.slice(2),f:m.from,t:m.to,id,k:kind})};
  mods.filter(m=>m.cat==='translation'||m.lessons.some(l=>l.paras)).forEach(m=>m.lessons.forEach(l=>{(l.paras||[]).forEach(p=>(p.kw||[]).forEach(k=>{if(isTerm(k))add(m,k,'term')}))}));
  /* theory modules keep their vocabulary in two-column tables */
  mods.filter(m=>m.from&&m.to).forEach(m=>m.lessons.forEach(l=>(l.sections||[]).forEach(s=>s.blocks.forEach(b=>{if(b.k!=='tbl'||!b.head||l.sectionsAr)return;
    const h=b.head.map(x=>String(x).split(' ')[0]),e=h.indexOf('English'),r=h.indexOf('Arabic');if(e<0||r<0)return;
    b.rows.forEach(w=>{const c=v=>String(v||'').replace(/\*/g,'').replace(/\s*\(.*?\)/g,'').trim(),k=[c(w[e]),c(w[r])];
      if(/[A-Za-z]/.test(k[0])&&/[\u0600-\u06FF]/.test(k[1])&&k[0].split(/\s+/).length<=8)add(m,k,'term')})}))));
  mods.filter(m=>m.from&&m.to&&m.lessons.some(l=>l.sectionsAr)).forEach(m=>m.lessons.forEach(l=>(l.sections||[]).forEach((s,i)=>{const sa=(l.sectionsAr||[])[i];if(!sa)return;
    s.blocks.forEach((b,j)=>{const c=sa.blocks[j];if(!c||c.k!==b.k)return;
      if(b.k==='def'&&/ — /.test(c.term)){const [e,r]=c.term.split(' — ');add(m,[r.trim(),e.trim()],'term')}
      else if(b.k==='tbl')b.rows.forEach((r,n)=>{const q=c.rows[n];if(q&&r[1]&&q[1])add(m,[q[1],r[1]],'term')})})})));
  return o};
const newGame=()=>({pool:POOL(),s:0,st:0,lives:3,n:0,miss:[]});
function play(){
  const n=POOL().length,b=ls.g('bp:best',0);
  app.innerHTML=`<h1>Learn by Playing</h1><p class="lede">Three ways to train. Two use your own lessons; Word Span is a pure memory test.</p><div class="bigs"><a class="xbig" ${L('quiz')}><span class="hearts" aria-hidden="true">♥♥♥</span><span class="tag">Game</span><span class="bt">Term Quiz</span><span class="bd">Pick the right equivalent for each term. Three lives.</span><span class="bn">${pl(n,'term')}. Best score: ${b}</span>${go}</a><a class="xbig" ${L('vanish')}><span class="tag">Memory drill</span><span class="bt">Vanishing Sentence</span><span class="bd">Read a short passage before it disappears, then say it in the other language.</span><span class="bn">With a notes pad and a reference translation</span>${go}</a><a class="xbig rcx" ${L('recall')}><span class="tag">Memory span</span><span class="bt">Word Span</span><span class="bd">Fifteen words, two seconds each. Recall as many as you can, typed or on paper.</span><span class="bn">${ls.g('rc:best',0)?'Best: '+ls.g('rc:best',0)+' of 15':'Fresh words every round'}</span>${go}</a></div>`;
}
function quiz(){
  const n=POOL().length,b=ls.g('bp:best',0);
  app.innerHTML=`<a class="back" ${L('play')}>‹ Games</a><h1>Term Quiz</h1><p class="lede">Pick the right equivalent for each term. Three misses and the session ends. Terms you miss come back more often, and there is no clock.</p>`+(n<8?'<p class="sub">Add a few more lessons to unlock the game.</p>':`<p class="sub">${n} terms from your lessons. Best score: ${b}.</p><p><button class="btn pri" id="go2">Start</button></p>`);
  if(n>=8)$('#go2').onclick=()=>round(newGame());
}
function pick(G){
  const M=ls.g('bp:m',{}),w=G.pool.map(x=>1+3*(M[x.id]||0));let r=Math.random()*w.reduce((a,b)=>a+b,0),i=0;
  while(r>w[i]&&i<w.length-1){r-=w[i];i++}
  const x=G.pool[i];if(x.id===G.last&&G.pool.length>1)return pick(G);G.last=x.id;return x;
}
function round(G){
  clearInterval(TM);const gt=GT,x=pick(G);
  const ok0=y=>y.t===x.t&&y.a!==x.a&&!(x.alt||[]).includes(y.a)&&y.a!==x.q,kd=G.pool.filter(y=>ok0(y)&&y.k===x.k),ds=shuf((kd.length>=6?kd:G.pool.filter(ok0)).map(y=>y.a)).filter((a,i,s)=>s.indexOf(a)===i).slice(0,3);
  const opts=shuf([x.a,...ds]),ci=opts.indexOf(x.a);
  app.innerHTML=`<p class="sub">Score ${G.s}, lives ${'♥'.repeat(G.lives)}${'♡'.repeat(3-G.lives)}, streak ${G.st}</p><p class="bq"${at2(x.f)}>${esc(x.q)}</p><div class="bo">${opts.map((o,i)=>`<button class="btn bopt" data-o="${i}"${at2(x.t)}>${esc(o)}</button>`).join('')}</div><p class="note" id="fb" aria-live="polite"></p>`;
  let done=0;
  const end=i=>{
    if(done)return;done=1;KB=null;const ok=i===ci;
    document.querySelectorAll('.bopt').forEach((b,k)=>{b.disabled=true;if(k===ci)b.classList.add('ok');else if(k===i)b.classList.add('no')});
    if(ok){G.st++;G.s+=10+Math.min(G.st,5)*2;$('#fb').textContent=rnd(MS)}
    else{G.lives--;G.st=0;const m=ls.g('bp:m',{});m[x.id]=(m[x.id]||0)+1;ls.s('bp:m',m);if(!G.miss.some(y=>y.id===x.id))G.miss.push(x);$('#fb').textContent=rnd(BS)+' '+x.a+(x.alt.length?' (also: '+x.alt.join(', ')+')':'')}
    const nxt=()=>{if(gt!==GT)return;if(G.lives<1)over(G);else{G.n++;round(G)}};
    if(ok)setTimeout(nxt,900);
    else{$('#fb').insertAdjacentHTML('afterend','<p><button class="btn pri" id="nx2">'+(G.lives<1?'See results':'Next')+'</button></p>');const nb=$('#nx2');nb.onclick=nxt;nb.focus()}
  };
  app.onclick=e=>{const b=e.target.closest('.bopt');if(b)end(+b.dataset.o)};
  KB=e=>{const b=document.querySelectorAll('.bopt')[+e.key-1];if(b&&!b.disabled)b.click()};
}
function over(G){
  KB=null;const b=ls.g('bp:best',0),nb=G.s>b;if(nb)ls.s('bp:best',G.s);const rk=RK.find(x=>G.s>=x[0])[1];
  app.innerHTML=`<h1>Fin de séance</h1><p class="lede">Score ${G.s}${nb&&G.s>0?', a new best':''}. Rank: ${rk}.</p><p><button class="btn pri" id="ag">Play again</button></p>`+(G.miss.length?`<h2>To review</h2>`+G.miss.map(x=>`<div class="kr${x.f==='ar'?' rt':''}"><span class="${sd2(x.f)}"${at2(x.f)}>${esc(x.q)}</span><span class="${sd2(x.t)}"${at2(x.t)}>${esc(x.a)}</span></div>`).join(''):'<p class="lede">No misses. Suspicious.</p>');
  $('#ag').onclick=()=>round(newGame());
}
function tw(key){
  const lp=$('.lp'),LV=['sbs','pair','sep'];let lv=ls.g('lv2',null);if(!LV.includes(lv))lv=matchMedia('(max-width:700px)').matches?'pair':'sbs';
  const setlv=v=>{lp.dataset.view=v;lp.querySelectorAll('[data-lv]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lv===v)))};setlv(lv);
  const a=$('#att'),k='att:'+key;try{a.value=localStorage.getItem(k)||''}catch(e){}
  a.oninput=()=>{try{localStorage.setItem(k,a.value)}catch(e){}};
  app.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList.contains('cv')){e.preventDefault();e.target.classList.toggle('on')}};
  app.onclick=e=>{const lb=e.target.closest('[data-lv]');if(lb){setlv(lb.dataset.lv);ls.s('lv2',lb.dataset.lv);return}const kp=e.target.closest('[data-kp]');if(kp){const xs=[...kp.closest('.kg').querySelectorAll('.cv')],on=xs.some(x=>!x.classList.contains('on'));xs.forEach(x=>x.classList.toggle('on',on));kp.textContent=on?'Hide '+KL:'Show '+KL;return}const c=e.target.closest('.cv');if(c)c.classList.toggle('on');const g=e.target.closest('[data-j]');if(g)document.getElementById(g.dataset.j).scrollIntoView({behavior:'smooth'})};
  $('#tm').onclick=e=>{const k=$('#kws'),h=k.classList.toggle('cvr');if(h){k.querySelectorAll('.cv').forEach(x=>x.classList.remove('on'));k.querySelectorAll('[data-kp]').forEach(x=>x.textContent='Show '+KL)}e.target.textContent=h?'Show all '+KL:'Hide '+KL};
  $('#ra2').onclick=e=>{const x=[...document.querySelectorAll('#al .cv')],on=x.some(y=>!y.classList.contains('on'));x.forEach(y=>y.classList.toggle('on',on));e.target.textContent=on?'Hide all':'Reveal all'};
  $('#ra').onclick=e=>{const x=[...document.querySelectorAll('#tr .cv')],on=x.some(y=>!y.classList.contains('on'));x.forEach(y=>y.classList.toggle('on',on));e.target.textContent=on?'Hide all':'Reveal all'};
  window.Tips&&window.Tips();
}
function draw(){
  const c=P.m.chunks,o=[];for(let i=0;i<c.length;i+=P.k)o.push(c.slice(i,i+P.k).join(' '));P.c=o;if(P.tm)P.ts=o.map((_,x)=>[P.tm[x*P.k][0],P.tm[Math.min(x*P.k+P.k,P.tm.length)-1][1]]);
  $('#txt').innerHTML=o.map((t,i)=>`<p class="txt chunk" data-i="${i}" tabindex="0" role="button">`+t.split(/(\s+)/).map(w=>/\s/.test(w)?w:`<span class="w">${esc(w)}</span>`).join('')+`</p>`).join('');
}
function mark(){
  document.querySelectorAll('.chunk').forEach((e,x)=>e.classList.toggle('on',x===P.i));
  const e=document.querySelector('.chunk.on');e&&e.scrollIntoView({block:'center',behavior:'smooth'});
  const reveal=$('#reveal');
  if(reveal&&e){reveal.disabled=false;reveal.textContent=e.classList.contains('shadow-revealed')?'Hide current paragraph':'Show current paragraph'}
}
function btn(){const b=$('#pp');if(b&&P)b.textContent=P.play?'Pause':'Play'}
function stop(){if(window.speechSynthesis)speechSynthesis.cancel();if(P){P.play=false;P.t++;clearInterval(P.iv);if(P.au)P.au.pause();if(P.au2)P.au2.pause()}btn()}
const isEnglishLesson=()=>P&&P.key.startsWith('int-en-ar/');
const voiceScore=v=>{
  const n=v.name.toLowerCase(),l=v.lang.toLowerCase();
  return (isEnglishLesson()&&l==='en-gb'?100:0)+(n.includes('female')?80:0)+(n.includes('zira')?70:0)+(n.includes('sonia')?55:0)+(n.includes('hazel')?55:0)+(n.includes('susan')?55:0)+(n.includes('libby')?55:0)+(n.includes('natural')?30:0)+(n.includes('neural')?25:0)+(n.includes('premium')?20:0)+(n.includes('enhanced')?15:0)-(n.includes('male')?80:0)-(n.includes('david')?50:0)+(v.default?5:0);
};
const availableVoices=()=>speechSynthesis.getVoices().filter(v=>{
  const n=v.name.toLowerCase(),l=v.lang.toLowerCase();
  if(isEnglishLesson())return l==='en-gb'||(l.startsWith('en-')&&!n.includes('male')&&!n.includes('david'));
  return l.startsWith(P.m.lang);
}).sort((a,b)=>voiceScore(b)-voiceScore(a)||a.name.localeCompare(b.name));
const preferredVoice=l=>{
  const voices=availableVoices(),locale=isEnglishLesson()?'en-gb':VL[l].toLowerCase();
  return voices.find(v=>v.lang.toLowerCase()===locale)||voices[0];
};
function say(i){
  if(window.speechSynthesis)speechSynthesis.cancel();if(P.au2)P.au2.pause();clearInterval(P.iv);P.t++;const t=P.t;
  if(i<0||i>=P.c.length){P.play=false;if(P.au)P.au.pause();return btn()}
  P.i=i;P.play=true;
  const shadowText=$('#txt');
  if(shadowText&&shadowText.classList.contains('shadow-hidden'))shadowText.querySelectorAll('.shadow-revealed').forEach(x=>x.classList.remove('shadow-revealed'));
  mark();
  if(P.au&&P.ts){
    const[a,b]=P.ts[i],au=P.au;au.pause();btn();
    const run=()=>{au.currentTime=a;au.playbackRate=P.rate;au.play();
      P.iv=setInterval(()=>{if(t!==P.t)return clearInterval(P.iv);if(au.currentTime>=b){au.pause();clearInterval(P.iv);if(P.play)say(P.loop?i:i+1)}},40)};
    au.readyState<1?au.addEventListener('loadedmetadata',run,{once:true}):run();return;
  }
  const parts=P.m.chunks.slice(i*P.k,i*P.k+P.k),lg=P.m.from||P.m.lang;
  if(window.Voice&&Voice.all(lg,parts)){btn();let j=0,w0=0;const nx=()=>{if(t!==P.t||!P.play)return;if(j>=parts.length)return say(P.loop?i:i+1);
    const a=P.au2=new Audio(Voice.url(lg,parts[j])),n=parts[j].trim().split(/\s+/).length,o=w0;a.playbackRate=P.rate;
    a.ontimeupdate=()=>{if(t!==P.t||!a.duration)return;const k=o+Math.min(n-1,Math.floor(a.currentTime/a.duration*n));document.querySelectorAll('.chunk.on .w').forEach((w,x)=>w.classList.toggle('cur',x===k))};
    a.onended=()=>{w0+=n;j++;nx()};a.onerror=()=>{Voice.disable();if(t===P.t)say(i)};const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{})};nx();return}
  const txt=P.c[i],u=new SpeechSynthesisUtterance(txt),l=P.m.lang;
  const v=P.voice||preferredVoice(l);
  u.lang=voiceLocale(l);if(v)u.voice=v;u.rate=P.rate;
  const st=[];txt.replace(/\S+/g,(w,o)=>st.push(o));
  u.onboundary=e=>{const n=st.findIndex((s,x)=>s<=e.charIndex&&(st[x+1]===undefined||st[x+1]>e.charIndex));
    document.querySelectorAll('.chunk.on .w').forEach((w,x)=>w.classList.toggle('cur',x===n))};
  u.onend=()=>{if(t===P.t&&P.play)say(P.loop?i:i+1)};
  speechSynthesis.speak(u);btn();
}
function wire(){
  if(!window.speechSynthesis){$('#txt').insertAdjacentHTML('beforebegin','<p class="note">This browser has no speech voice. Try Chrome or Safari.</p>')}
  const vs=$('#voice'),voiceKey='voice:'+P.m.lang;
  const loadVoices=()=>{
    if(!vs||!window.speechSynthesis)return;
    const voices=availableVoices();
    vs.innerHTML='';
    voices.forEach(v=>{const o=document.createElement('option');o.value=v.name+'|'+v.lang;o.textContent=v.name+' ('+v.lang+')';vs.appendChild(o)});
    if(!voices.length){const o=document.createElement('option');o.textContent='No '+LN[P.m.lang]+' voice found';vs.appendChild(o);return}
    let saved='';try{saved=localStorage.getItem(voiceKey)||''}catch(e){}
    const chosen=voices.find(v=>v.name+'|'+v.lang===saved)||preferredVoice(P.m.lang);
    P.voice=chosen;vs.value=chosen.name+'|'+chosen.lang;
  };
  draw();
  const tog=()=>P.play?stop():say(Math.max(P.i,0));
  $('#pp').onclick=tog;
  $('#nx').onclick=()=>say(Math.min(P.i+1,P.c.length-1));
  $('#pv').onclick=()=>say(Math.max(P.i-1,0));
  $('#lp').onclick=e=>{P.loop=!P.loop;e.target.textContent='Repeat chunk: '+(P.loop?'on':'off')};
  if($('#shadow'))$('#shadow').onclick=e=>{
    const txt=$('#txt'),hidden=txt.classList.toggle('shadow-hidden');
    e.currentTarget.setAttribute('aria-pressed',String(hidden));
    e.currentTarget.textContent=hidden?'Exit voice-only mode':'Voice-only shadowing';
    if(!hidden){txt.querySelectorAll('.shadow-revealed').forEach(x=>x.classList.remove('shadow-revealed'));$('#reveal').textContent='Show current paragraph'}
  };
  if($('#reveal'))$('#reveal').onclick=e=>{
    const current=$('#txt .chunk.on');if(!current)return;
    const revealed=current.classList.toggle('shadow-revealed');
    e.currentTarget.textContent=revealed?'Hide current paragraph':'Show current paragraph';
  };
  $('#sp').onchange=e=>{P.rate=+e.target.value;if(P.au)P.au.playbackRate=P.rate};
  if(vs)vs.onchange=e=>{P.voice=speechSynthesis.getVoices().find(v=>v.name+'|'+v.lang===e.target.value)||null;try{localStorage.setItem(voiceKey,e.target.value)}catch(err){}};
  $('#lv').onchange=e=>{stop();P.k=+e.target.value;P.i=-1;draw()};
  $('#txt').onclick=e=>{const c=e.target.closest('.chunk');if(c)say(+c.dataset.i)};
  if($('#sy'))$('#sy').onclick=syncMode;
  $('#txt').onkeydown=e=>{if(e.key==='Enter'){const c=e.target.closest('.chunk');if(c)say(+c.dataset.i)}};
  if(window.speechSynthesis){speechSynthesis.onvoiceschanged=loadVoices;loadVoices()}
}
function syncMode(){
  stop();const au=P.au,n=P.m.chunks.length,side=$('.side'),key=P.key,base=P.tm.map(x=>x.slice());let t=[],o=0;P.k=1;P.sy=1;draw();$('#txt').onclick=null;
  const ls=()=>document.querySelectorAll('.chunk'),cur=()=>o+t.length,show=()=>{ls().forEach((e,x)=>e.classList.toggle('on',x===cur()));const e=ls()[cur()];e&&e.scrollIntoView({block:'center',behavior:'smooth'});$('#mk').textContent=cur()<n?`Mark line ${cur()+1} of ${n}`:'Finish and save';$('#sv').disabled=!t.length};
  side.innerHTML='<p class="sub">Press Play. Tap Mark the moment the highlighted line starts. You can save at any point: lines you did not mark keep their old timing.</p><label>Start at line <input id="st" type="number" min="1" max="'+n+'" value="1" style="width:4.5em"></label><button class="btn" id="s2">Play</button><button class="btn pri" id="mk"></button><button class="btn" id="ud">Undo</button><button class="btn" id="sv">Save changes</button><button class="btn" id="cx">Cancel</button>';
  au.pause();au.currentTime=0;show();
  $('#s2').onclick=e=>{if(au.paused){au.play();e.target.textContent='Pause'}else{au.pause();e.target.textContent='Play'}};
  $('#ud').onclick=()=>{t.pop();show()};
  $('#cx').onclick=()=>{au.pause();route()};
  $('#st').onchange=e=>{o=Math.min(n-1,Math.max(0,(+e.target.value||1)-1));t=[];au.currentTime=Math.max(0,base[o][0]-2);show()};
  const save=()=>{
    au.pause();const tm=base.map(x=>x.slice());
    t.forEach((s,k)=>{const i=o+k;tm[i][0]=+s.toFixed(2);const nx=k<t.length-1?t[k+1]-.05:(i<n-1?(base[i][1]>s+.3?base[i][1]:s+3):(au.duration||s+8));tm[i][1]=+nx.toFixed(2)});
    if(o>0&&t.length)tm[o-1][1]=+Math.min(tm[o-1][1],t[0]-.05).toFixed(2);
    try{localStorage.setItem('tm:'+key,JSON.stringify(tm))}catch(e){}
    try{navigator.clipboard.writeText(JSON.stringify({lesson:key,times:tm})).catch(()=>{})}catch(e){}
    route();setTimeout(()=>$('#txt')&&$('#txt').insertAdjacentHTML('beforebegin','<p class="note">New timing saved on this device and copied to the clipboard.</p>'),50);
  };
  $('#sv').onclick=save;
  $('#mk').onclick=()=>{if(cur()<n){t.push(Math.max(0,au.currentTime-.25));show()}else save()};
}
onkeydown=e=>{
  if(KB&&/^[1-4]$/.test(e.key)){KB(e);return}
  if(!P||P.sy||/SELECT|INPUT/.test(e.target.tagName))return;
  if(e.code==='Space'){e.preventDefault();$('#pp').click()}
  else if(e.key==='ArrowRight')$('#nx').click();
  else if(e.key==='ArrowLeft')$('#pv').click();
  else if(e.key==='r')$('#lp').click();
};
$('#uni').textContent='The Booth · Amar Telidji University of Laghouat';
$('#soc').innerHTML=SITE.socials.map(([n,u])=>`<a class="soc" href="${esc(u)}" target="_blank" rel="noopener" aria-label="${esc(n)}" title="${esc(n)}">${ICON[n]||esc(n)}</a>`).join('');
addEventListener('route',route);route();

/* first-visit / every-15-days accuracy notice */
(function(){var K='discSeen',D=15*864e5;try{var t=+localStorage.getItem(K)||0;if(t&&Date.now()-t<D)return}catch(e){}
var b=document.createElement('div');b.id='discb';b.setAttribute('role','dialog');b.setAttribute('aria-modal','true');b.setAttribute('aria-labelledby','discbt');
b.innerHTML='<div class="discc"><h2 id="discbt">Before you start</h2><p>Use this alongside your course notes. Spot a mistake? Tell me and I’ll fix it.</p><a href="about">Read the full note</a><button type="button" class="discgo">Got it</button></div>';
function done(){try{localStorage.setItem(K,String(Date.now()))}catch(e){}b.remove()}
b.querySelector('.discgo').onclick=done;b.querySelector('a').onclick=done;
document.body.appendChild(b);b.querySelector('.discgo').focus()})();
