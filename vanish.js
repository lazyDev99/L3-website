/* Vanishing Sentence v2: a consecutive-interpreting memory drill.
   Hear a passage once, keep the ideas (not the words), take notes, survive interference,
   reproduce it in the other language, then audit which idea types you lost. */
(function(){
'use strict';
const LC={ar:'ar-SA',fr:'fr-FR',en:'en-GB'},LN={ar:'Arabic',fr:'French',en:'English'};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,COL=['#2de2c0','#7a5cff','#ff4fa3','#ffc247','#ffffff'];
const sv={g(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=a=>a[Math.random()*a.length|0];
const words=s=>s.trim().split(/\s+/),sent=t=>t.match(/\S.*?(?:[.!?؟…]+["»”)]*(?=\s|$)|$)/g)||[];
const at=l=>` dir="${l==='ar'?'rtl':'ltr'}" lang="${l}"`;
const TW=[12,22,34,48,66,90],N=6,SYM=['→','=','≠','↑','↓','+','−','∅','?','!'];
const TAGS={number:'Number',name:'Name',link:'Link',list:'List'};
const TIP={number:'Numbers are low-redundancy: context cannot rebuild them. Write each one down the instant you hear it, in digits.',
name:'Names cannot be deduced from meaning. Note an initial or a symbol the moment you hear one.',
link:'Logical links carry the argument. Note them as symbols (→ because, ≠ but) instead of words.',
list:'Lists overload memory. Note them as a short column and group the items by meaning rather than memorising their order.'};
const OK=['Mot juste.','La cabine applaudit.','Oreille de professionnel.','Le micro est content.'];
const RK=a=>a>=85?'Interprète de conférence':a>=70?'Interprète de liaison':a>=50?'Traducteur débutant':'Stagiaire';

/* tagging: the idea types interpreters lose first (Gile) */
const NUM=/\d|[٠-٩]|\b(deux|trois|quatre|cinq|six|sept|huit|neuf|dix|vingt|trente|quarante|cinquante|soixante|cent|mille|million|milliard|two|three|four|five|seven|eight|nine|ten|twenty|thirty|fifty|hundred|thousand|billion)s?\b/i;
const LNK={fr:/\b(mais|car|donc|parce que|afin de|pour que|alors que|cependant|pourtant|ainsi|puisque|bien que|même si)\b/i,
en:/\b(but|because|so that|however|although|while|therefore|since|unless|yet|thus)\b/i,ar:/(لكن|لأن|بينما|لذلك|ولذلك|غير أن|إذ|كي|إذا)/};
function tags(t,l){const o=[];if(NUM.test(t))o.push('number');
  if(l!=='ar'){const w=words(t);if(w.some((x,i)=>i>0&&/^[A-ZÀ-ÖØ-Þ]/.test(x)&&x.length>2&&!/[.!?]$/.test(w[i-1]))||w.some(x=>/^[A-Z]{2,}[.,;:]?$/.test(x)))o.push('name')}
  if(LNK[l]&&LNK[l].test(t))o.push('link');
  if((t.match(/[,،;]/g)||[]).length>=2)o.push('list');return o}
function units(seg){const o=[];seg.forEach(x=>{const n=words(x.t).length;let p=[x.t];
  if(n>18){const m=x.t.replace(/([,;،])\s+/g,'$1\u0001').split('\u0001');
    if(m.length>1){let b=0,bd=1e9,a=0;for(let i=0;i<m.length-1;i++){a+=words(m[i]).length;const d=Math.abs(a-n/2);if(a>=5&&n-a>=5&&d<bd){bd=d;b=i+1}}
      if(b)p=[m.slice(0,b).join(' '),m.slice(b).join(' ')]}}
  p.forEach(t=>o.push({t,l:x.l,tg:tags(t,x.l),s:0}))});return o}

/* runs of consecutive lines from the lessons */
function build(mods){const runs=[];
  mods.forEach(m=>m.lessons.forEach(l=>{
    if(m.cat==='interpretation'&&l.chunks&&l.chunks.length){const lg=m.from||m.lang;
      runs.push(l.chunks.map((c,i)=>({t:c.trim(),l:lg,au:l.audio&&l.times&&l.times[i]?{src:l.audio,s:l.times[i][0],e:l.times[i][1]}:null})))}
    else if(m.cat==='translation'&&l.paras){let r=[];
      const fl=()=>{if(r.length)runs.push(r);r=[]};
      l.paras.forEach(p=>{if(p.h||p.m||!p.src){fl();return}sent(p.src).forEach(s=>{if(s.trim())r.push({t:s.trim(),l:m.from,au:null})})});fl()}
  }));return runs.filter(r=>r.length)}
window.VanishT={tags,units,build};

window.Vanish=function(mods){
  document.querySelectorAll('.vx').forEach(x=>x.remove());
  const runs=build(mods),root=document.createElement('div');
  root.className='vx';root.setAttribute('role','dialog');root.setAttribute('aria-label','Vanishing Sentence');
  root.innerHTML='<div class="vbg"><i></i><i></i><i></i></div><canvas class="vcv"></canvas><button class="vclose" aria-label="Back to games">×</button><div class="vin"></div>';
  document.body.appendChild(root);document.body.style.overflow='hidden';
  const V=root.querySelector('.vin'),cv=root.querySelector('.vcv'),cx=cv.getContext('2d');
  let T=0,G=null,P=[],raf=0;
  const S=Object.assign({rep:'other',src:'all',notes:true,noise:true},sv.g('vs2:set',{}));
  const live=t=>t===T&&document.body.contains(root);
  const hush=()=>{if(G){clearInterval(G.iv);clearInterval(G.wv);try{G.au&&G.au.pause()}catch(e){}}try{speechSynthesis.cancel()}catch(e){}};
  const key=e=>{if(e.key==='Escape')location.hash='#/play'};
  const bye=()=>{T++;hush();document.body.style.overflow='';root.remove();removeEventListener('hashchange',bye);removeEventListener('keydown',key);removeEventListener('resize',fit)};
  addEventListener('hashchange',bye);addEventListener('keydown',key);
  root.querySelector('.vclose').onclick=()=>{location.hash='#/play'};

  /* particles */
  function fit(){const d=devicePixelRatio||1;cv.width=innerWidth*d;cv.height=innerHeight*d;cx.setTransform(d,0,0,d,0,0)}
  addEventListener('resize',fit);fit();
  function burst(x,y,n,o){o=o||{};if(RM)return;for(let i=0;i<n;i++){const a=Math.random()*6.283,s=(o.s||4)*(.3+Math.random());P.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s,l:1,d:.012+Math.random()*.02,r:1.5+Math.random()*(o.r||3),c:rnd(COL),g:o.g==null?.08:o.g})}if(!raf)raf=requestAnimationFrame(tick)}
  function tick(){cx.clearRect(0,0,innerWidth,innerHeight);cx.globalCompositeOperation='lighter';P=P.filter(p=>p.l>0);
    for(const p of P){p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.985;p.l-=p.d;cx.globalAlpha=Math.max(p.l,0);cx.fillStyle=p.c;cx.beginPath();cx.arc(p.x,p.y,p.r*p.l+.5,0,6.283);cx.fill()}
    if(P.length&&document.body.contains(root))raf=requestAnimationFrame(tick);else{raf=0;cx.clearRect(0,0,innerWidth,innerHeight)}}

  /* shared pieces */
  const hud=()=>`<div class="vhud"><span class="vn">${G.i+1}<em>/${N}</em></span><span class="vcombo on">Level ${G.lv}</span><span class="vsc">${G.score}</span></div>`;
  const notes=()=>S.notes?`<div class="vnotes"><div class="vsym">${SYM.map(s=>`<button data-sym="${s}" aria-label="Insert ${s}">${s}</button>`).join('')}</div><textarea class="vnote" id="vnote" dir="auto" rows="3" placeholder="Notes: symbols, not sentences">${esc(G.notes)}</textarea></div>`:'';
  const stage=h=>{V.querySelector('.vstage').innerHTML=h};
  const prof=()=>sv.g('vs2:prof',{});
  const pct=p=>p&&p.n?Math.round(100*p.c/p.n):null;

  /* menu */
  function menu(){
    T++;hush();G=null;const lv=sv.g('vs2:lv',1),span=sv.g('vs2:span',0),pf=prof();
    const wk=Object.keys(TAGS).filter(t=>pf[t]&&pf[t].n>=4).sort((a,b)=>pct(pf[a])-pct(pf[b]))[0];
    if(!runs.length){V.innerHTML='<h2 class="vtitle" style="font-size:2.4rem">Vanishing Sentence</h2><p class="vsub">No lesson text to play with yet.</p>';return}
    const sg=(k,v,t,s)=>`<button data-k="${k}" data-v="${v}" aria-pressed="false">${t}${s?`<small>${s}</small>`:''}</button>`;
    V.innerHTML=`<span class="vkick">Learn by Playing</span><h2 class="vtitle">Vanishing<br>Sentence</h2><p class="vsub">Hear a passage once. Keep the ideas, not the words. Say it again in the other language, the way a consecutive interpreter does.</p>
    <div class="vopt"><p class="vlab">Reproduce in</p><div class="vseg">${sg('rep','other','Other language','Interpret it')}${sg('rep','same','Same language','Pure memory')}</div></div>
    <div class="vopt"><p class="vlab">Source</p><div class="vseg vsp">${sg('src','all','All')}${sg('src','fr','French')}${sg('src','en','English')}${sg('src','ar','Arabic')}</div></div>
    <div class="vopt"><p class="vlab">Load</p><div class="vtogs"><button class="vtog" data-k="notes">Notes pad</button><button class="vtog" data-k="noise">Interference task</button></div></div>
    <div><button class="vgo" data-a="go">Begin</button></div><p class="vmeta">Level ${lv} of 6. Best span: ${span} words.${wk?` Weakest so far: ${TAGS[wk].toLowerCase()}s.`:''} Six passages a session, no lives, no clock.</p>`;
    sync()}
  const sync=()=>V.querySelectorAll('[data-k]').forEach(x=>{const k=x.dataset.k,v=x.dataset.v;x.setAttribute('aria-pressed',String(v==null?!!S[k]:S[k]===v))});

  /* session */
  function start(){G={i:0,score:0,lv:sv.g('vs2:lv',1),sp:{},n:0,r:0,gn:0,go:0};round()}
  function pick(){const t=TW[G.lv-1],pool=runs.filter(r=>S.src==='all'||r[0].l===S.src);if(!pool.length)return null;let best=null;
    for(let k=0;k<80;k++){const r=rnd(pool),i=Math.random()*r.length|0,seg=[];let n=0;
      for(let j=i;j<r.length&&seg.length<8&&n<t;j++){seg.push(r[j]);n+=words(r[j].t).length}
      if(n>=t*.6&&n<=t*1.7)return seg;if(!best||n>best.n)best={seg,n}}return best.seg}
  function round(){
    const tk=++T,seg=pick();
    if(!seg){V.innerHTML='<h2 class="vtitle" style="font-size:2.2rem">Nothing to play</h2><p class="vsub">There is no text in that source yet. Pick another one.</p><button class="vgo" data-a="menu">Back</button>';return}
    G.seg=seg;G.sl=seg[0].l;G.tg=S.rep==='same'?G.sl:(G.sl==='ar'?'fr':'ar');G.w=seg.reduce((a,x)=>a+words(x.t).length,0);G.ans='';G.notes='';G.tf=null;
    V.innerHTML=hud()+`<div class="vstage"><p class="vlab">Listen once. Keep the ideas, not the words.</p><div class="vwave" id="vwv">${'<i></i>'.repeat(30)}</div>${notes()}</div>`;
    const bars=[...V.querySelectorAll('#vwv i')];
    G.wv=setInterval(()=>bars.forEach((b,i)=>b.style.setProperty('--h',(.1+Math.random()*.9*Math.sin(Math.PI*(i+.5)/bars.length)).toFixed(2))),95);
    play(tk,seg,()=>{clearInterval(G.wv);const w=V.querySelector('#vwv');if(w){w.classList.add('gone');const r=w.getBoundingClientRect();burst(r.left+r.width/2,r.top+r.height/2,50,{s:5,g:-.02,r:3})}
      setTimeout(()=>live(tk)&&(S.noise?gap(tk):produce(tk)),RM?150:1100)})}

  /* listening: real lesson audio when it exists, else the device voice, else a timed read */
  function play(tk,seg,end){
    const l=seg[0].l;let fin=0,started=0;
    const done=()=>{if(fin||!live(tk))return;fin=1;clearInterval(G.iv);end()};
    const flash=()=>{if(fin||!live(tk))return;fin=1;clearInterval(G.iv);hush();readOnce(tk,seg,end)};
    if(seg.every(x=>x.au&&x.au.src===seg[0].au.src)){
      const a=G.au=new Audio(seg[0].au.src),s=seg[0].au.s,e=seg[seg.length-1].au.e;
      a.addEventListener('loadedmetadata',()=>{a.currentTime=s;const p=a.play();if(p&&p.catch)p.catch(flash)},{once:true});
      a.addEventListener('playing',()=>{started=1});a.addEventListener('error',flash);a.addEventListener('ended',done);
      G.iv=setInterval(()=>{if(started&&a.currentTime>=e-.05){a.pause();done()}},80);
      setTimeout(()=>{if(!started)flash()},5000);return}
    if(!window.speechSynthesis)return flash();
    const vs=speechSynthesis.getVoices();if(vs.length&&!vs.some(v=>v.lang.toLowerCase().startsWith(l)))return flash();
    let i=0;setTimeout(()=>{if(!started)flash()},3500);
    const nx=()=>{if(fin||!live(tk))return;if(i>=seg.length)return done();
      const u=new SpeechSynthesisUtterance(seg[i++].t);u.lang=LC[l];u.rate=.95;u.onstart=()=>{started=1};u.onend=nx;u.onerror=()=>{started?nx():flash()};speechSynthesis.speak(u)};
    speechSynthesis.cancel();nx()}
  function readOnce(tk,seg,end){
    const ws=words(seg.map(x=>x.t).join(' ')),d=2+.3*ws.length;
    stage(`<p class="vlab">No voice on this device. Read it once.</p><p class="vs"${at(seg[0].l)} id="vs">${ws.map((w,i)=>`<span class="vw" style="--i:${Math.min(i,24)}">${esc(w)}</span>`).join(' ')}</p><div class="vt"><i style="--d:${d}s"></i></div>${notes()}`);
    setTimeout(()=>{if(!live(tk))return;const s=V.querySelector('#vs');if(!s)return;s.classList.add('dis');
      s.querySelectorAll('.vw').forEach(w=>{const st=w.style;st.setProperty('--dx',(Math.random()*80-40)+'px');st.setProperty('--dy',(-30-Math.random()*70)+'px');st.setProperty('--dr',(Math.random()*30-15)+'deg');st.setProperty('--dl',(Math.random()*.45)+'s')});
      setTimeout(()=>live(tk)&&end(),RM?150:1300)},d*1000)}

  /* interference: OSPAN-style verification, so you cannot just rehearse the sound */
  function gap(tk){
    const n=Math.min(2+(G.lv>>1),5);let k=0;
    stage(`<p class="vlab">Hold it. Answer these first.</p><p class="vq" id="vq"></p><div class="vrow"><button class="vgo" data-a="tf" data-v="1">True</button><button class="vgo vghost" data-a="tf" data-v="0">False</button></div><p class="vmeta" id="vk"></p>`);
    const nx=()=>{if(!live(tk))return;if(k>=n)return produce(tk);
      const a=2+Math.random()*7|0,b=2+Math.random()*7|0,c=1+Math.random()*9|0,sg=Math.random()<.5?1:-1,v=a*b+sg*c,tru=Math.random()<.5;
      const sh=tru?v:v+(Math.random()<.5?-1:1)*(1+Math.random()*3|0);
      V.querySelector('#vq').textContent=`${a} × ${b} ${sg>0?'+':'−'} ${c} = ${sh}`;V.querySelector('#vk').textContent=`${k+1} of ${n}`;
      G.tf=x=>{G.gn++;if(x===tru)G.go++;k++;nx()}};
    nx()}

  /* reproduce */
  function produce(tk){
    if(!live(tk))return;G.tf=null;
    stage(`<p class="vlab">Now say it in ${LN[G.tg]}. Write what you would say.</p>${notes()}<textarea class="vans" id="vans"${at(G.tg)} rows="6" placeholder="Your version in ${LN[G.tg]}"></textarea><div><button class="vgo" data-a="done">Show the source</button></div>`);
    const a=V.querySelector('#vans');if(a)a.focus({preventScroll:true})}

  /* audit: which ideas did you carry? */
  function reveal(){
    G.u=units(G.seg);
    stage(`<p class="vlab">Tap each idea you carried. Once for partly, twice for fully.</p><div class="vus">${G.u.map((u,i)=>`<button class="vu" data-a="cyc" data-i="${i}" data-s="0"${at(u.l)}><span class="vut">${esc(u.t)}</span>${u.tg.map(t=>`<em class="vtg ${t}">${TAGS[t]}</em>`).join('')}</button>`).join('')}</div>${G.ans.trim()?`<p class="vlab">Your version</p><p class="vmine"${at(G.tg)}>${esc(G.ans)}</p>`:''}<div><button class="vgo" data-a="score">Score it</button></div>`)}
  function score(){
    const u=G.u,r=u.reduce((a,x)=>a+x.s/2,0)/u.length,pts=Math.round(r*G.w),pf=prof();
    u.forEach(x=>x.tg.forEach(t=>{const p=pf[t]||(pf[t]={n:0,c:0}),q=G.sp[t]||(G.sp[t]={n:0,c:0});p.n++;p.c+=x.s/2;q.n++;q.c+=x.s/2}));sv.s('vs2:prof',pf);
    G.score+=pts;G.n+=u.length;G.r+=u.reduce((a,x)=>a+x.s/2,0);
    if(r>=.7)sv.s('vs2:span',Math.max(sv.g('vs2:span',0),G.w));
    const up=r>=.7&&G.lv<6,dn=r<.4&&G.lv>1,last=G.i>=N-1;G.lv+=up?1:dn?-1:0;sv.s('vs2:lv',G.lv);
    const full=r>=.95;
    stage(`<div class="vrev"><p class="vok">${full?'Flawless.':rnd(OK)}</p><div class="vbig" style="font-size:clamp(3rem,14vw,5rem)">${Math.round(r*100)}%</div><p class="vsrc">${G.w} words, +${pts} points. ${up?'Longer passages next.':dn?'Shorter passages next.':'Same length next.'}</p><button class="vgo" data-a="next">${last?'See results':'Next'}</button></div>`);
    if(full){const b=V.querySelector('.vbig').getBoundingClientRect();burst(b.left+b.width/2,b.top,70,{s:7,g:.1,r:3.5})}
    const hs=V.querySelector('.vsc');if(hs)hs.textContent=G.score;G.last=last}
  function finish(){
    T++;const tk=T,avg=G.n?Math.round(100*G.r/G.n):0,b=sv.g('vs2:best',0),nb=G.score>b;if(nb)sv.s('vs2:best',G.score);
    const bars=Object.keys(TAGS).filter(t=>G.sp[t]).map(t=>{const s=pct(G.sp[t]);return `<div class="vbar"><span>${TAGS[t]}</span><b style="--p:${s}%"></b><em>${s}%</em></div>`}).join('');
    const wk=Object.keys(G.sp).sort((a,c)=>pct(G.sp[a])-pct(G.sp[c]))[0];
    V.innerHTML=`<div class="vstage"><span class="vkick">${nb&&G.score>0?'New best':'Session complete'}</span><div class="vbig">${G.score}</div><p class="vrank">${RK(avg)}</p><div class="vstats"><div><b>${avg}%</b><span>Ideas carried</span></div><div><b>${sv.g('vs2:span',0)}</b><span>Best span</span></div><div><b>${G.lv}</b><span>Level</span></div></div>${bars?`<p class="vlab">Retention by idea type</p><div class="vbars">${bars}</div>`:''}${wk&&pct(G.sp[wk])<80?`<p class="vtip">${TIP[wk]}</p>`:''}<div class="vrow"><button class="vgo" data-a="go">Play again</button><button class="vgo vghost" data-a="menu">Settings</button><button class="vgo vghost" data-a="close">Back to games</button></div></div>`;
    [0,350,700,1100].forEach(d=>setTimeout(()=>live(tk)&&burst(innerWidth*(.15+Math.random()*.7),innerHeight*(.2+Math.random()*.3),60,{s:7,g:.1,r:3.5}),d))}

  /* one router for every button */
  V.onclick=e=>{
    const sy=e.target.closest('[data-sym]');if(sy){const t=V.querySelector('#vnote');if(t){t.setRangeText(sy.dataset.sym,t.selectionStart,t.selectionEnd,'end');G.notes=t.value;t.focus()}return}
    const k=e.target.closest('[data-k]');if(k){const q=k.dataset.k;if(k.dataset.v==null)S[q]=!S[q];else S[q]=k.dataset.v;sv.s('vs2:set',S);sync();return}
    const a=e.target.closest('[data-a]');if(!a)return;const act=a.dataset.a;if(!G&&act!=='go'&&act!=='close'&&act!=='menu')return;
    ({go:start,menu,close:()=>{location.hash='#/play'},
      tf:()=>G.tf&&G.tf(a.dataset.v==='1'),
      done:()=>{const t=V.querySelector('#vans');if(t)G.ans=t.value;reveal()},
      cyc:()=>{const u=G.u[+a.dataset.i];u.s=(u.s+1)%3;a.dataset.s=u.s},
      score,next:()=>{G.last?finish():(G.i++,round())}})[act]()};
  V.oninput=e=>{if(!G)return;if(e.target.id==='vnote')G.notes=e.target.value;if(e.target.id==='vans')G.ans=e.target.value};
  menu();
};
})();
