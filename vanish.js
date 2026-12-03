/* Vanishing Sentence v3: a reading-based consecutive-interpreting memory drill.
   Words stream in place and fade like speech; keep the ideas, take notes, rebuild the passage in the other
   language, compare with the reference translation, then audit which idea types you lost. */
(function(){
'use strict';
const LN={ar:'Arabic',fr:'French',en:'English'};
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches,COL=['#2de2c0','#7a5cff','#ff4fa3','#ffc247','#ffffff'];
const sv={g(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const rnd=a=>a[Math.random()*a.length|0];
const words=s=>s.trim().split(/\s+/),sent=t=>t.match(/\S.*?(?:[.!?؟…]+["»”)]*(?=\s|$)|$)/g)||[];
const at=l=>` dir="${l==='ar'?'rtl':'ltr'}" lang="${l}"`;
const IV=[.5,.45,.4],WIN=[3,3,2],PEN=[1,.75,.5],N=6;
const TAGS={number:'Number',name:'Name',link:'Link',list:'List'};
const TIP={number:'Numbers are low-redundancy: context cannot rebuild them. Write each one down the instant you hear it, in digits.',
name:'Names cannot be deduced from meaning. Note an initial the moment you read one.',
link:'Logical links carry the argument. Jot down a word or two for each one instead of a full sentence.',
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
  const add=(r,m,l)=>{if(!r.length)return;r.mod=m.id;r.vr=l.vary||null;runs.push(r)};
  mods.forEach(m=>m.lessons.forEach(l=>{const lg=m.from||m.lang,tl=m.to||(lg==='ar'?'fr':'ar');
    if(m.cat==='interpretation'&&l.chunks&&l.chunks.length){let r=[];
      l.chunks.forEach((c,i)=>{if(i&&l.who&&l.who[i]!==l.who[i-1]){add(r,m,l);r=[]}r.push({t:c.trim(),l:lg,tl,ref:(l.refs&&l.refs[i])||null})});add(r,m,l)}
    else if(m.cat==='translation'&&l.paras){let r=[];const fl=()=>{add(r,m,l);r=[]};
      l.paras.forEach(p=>{if(p.h||p.m||!p.src){fl();return}const ss=sent(p.src).map(x=>x.trim()).filter(Boolean),tt=p.tr?sent(p.tr).map(x=>x.trim()).filter(Boolean):[],al=tt.length===ss.length;
        ss.forEach((x,i)=>r.push({t:x,l:lg,tl,ref:al?tt[i]:null,refAll:al?null:(p.tr||null)}))});fl()}
  }));return runs}
/* slight variations so you cannot just memorise the wording: paired substitutions applied to the source and the reference together */
function vary(seg,vr){if(!vr||!vr.length)return seg;const sl=seg[0].l,tl=seg[0].tl,ch=vr.map(g=>Math.random()*g[sl].length|0);
  return seg.map(x=>{if(!x.ref)return x;let t=x.t,r=x.ref;vr.forEach((g,i)=>{const k=ch[i],a=g[sl][0],b=g[tl][0];if(k&&t.includes(a)&&r.includes(b)){t=t.split(a).join(g[sl][k]);r=r.split(b).join(g[tl][k])}});return Object.assign({},x,{t,ref:r})})}
window.VanishT={tags,units,build,vary};

window.Vanish=function(mods){
  document.querySelectorAll('.vx').forEach(x=>x.remove());
  const runs=build(mods),root=document.createElement('div');
  root.className='vx';root.setAttribute('role','dialog');root.setAttribute('aria-label','Vanishing Sentence');
  root.innerHTML='<div class="vbg"><i></i><i></i><i></i></div><canvas class="vcv"></canvas><button class="vclose" aria-label="Back to games">×</button><div class="vin"></div>';
  document.body.appendChild(root);document.body.style.overflow='hidden';
  const V=root.querySelector('.vin'),cv=root.querySelector('.vcv'),cx=cv.getContext('2d');
  let T=0,G=null,P=[],raf=0;
  const S=Object.assign({mod:'',lv:'1',notes:true},sv.g('vs2:set',{}));
  const live=t=>t===T&&document.body.contains(root);
  const hush=()=>{if(G){clearTimeout(G.tm);(G.an||[]).forEach(a=>a.cancel())}root.classList.remove('calm')};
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
  const notes=()=>S.notes?`<div class="vnotes"><textarea class="vnote" id="vnote" dir="auto" rows="3" placeholder="Jot down key words">${esc(G.notes)}</textarea></div>`:'';
  const stage=h=>{V.querySelector('.vstage').innerHTML=h};
  const prof=()=>sv.g('vs2:prof',{});
  const pct=p=>p&&p.n?Math.round(100*p.c/p.n):null;

  /* menu */
  const mlist=mods.filter(m=>runs.some(r=>r.mod===m.id));
  function menu(){
    T++;hush();G=null;const span=sv.g('vs2:span',0),pf=prof();
    const wk=Object.keys(TAGS).filter(t=>pf[t]&&pf[t].n>=4).sort((a,b)=>pct(pf[a])-pct(pf[b]))[0];
    if(!mlist.length){V.innerHTML='<h2 class="vtitle" style="font-size:2.4rem">Vanishing Sentence</h2><p class="vsub">No lesson text to play with yet.</p>';return}
    if(!mlist.some(m=>m.id===S.mod))S.mod=(mlist.find(m=>m.id==='int-beckouche-fr-ar')||mlist[0]).id;
    const sg=(k,v,t,x)=>`<button data-k="${k}" data-v="${v}" aria-pressed="false">${t}${x?`<small>${x}</small>`:''}</button>`;
    V.innerHTML=`<span class="vkick">Learn by Playing</span><h2 class="vtitle">Vanishing<br>Sentence</h2><p class="vsub">Words stream in and fade like speech. Keep the ideas, not the words. Say it again in the other language, then compare with the translation.</p>
    <div class="vopt"><p class="vlab">Module</p><div class="vmods">${mlist.map(m=>sg('mod',m.id,esc(m.title),m.prof?esc(m.prof):'')).join('')}</div></div>
    <div class="vopt"><p class="vlab">Level</p><div class="vseg">${sg('lv','1','Level 1','One sentence')}${sg('lv','2','Level 2','Two sentences')}${sg('lv','3','Level 3','Three sentences')}</div></div>
    <div class="vopt"><p class="vlab">Tools</p><div class="vtogs"><button class="vtog" data-k="notes">Notes pad</button></div></div>
    <div><button class="vgo" data-a="go">Begin</button></div><p class="vmeta">Best span: ${span} words.${wk?` Weakest so far: ${TAGS[wk].toLowerCase()}s.`:''} Six rounds a session, no lives, no clock.</p>`;
    sync()}
  const sync=()=>V.querySelectorAll('[data-k]').forEach(x=>{const k=x.dataset.k,v=x.dataset.v;x.setAttribute('aria-pressed',String(v==null?!!S[k]:S[k]===v))});

  /* session */
  function start(){G={i:0,score:0,lv:Math.min(3,Math.max(1,+S.lv||1)),sp:{},n:0,r:0,used:new Set()};round()}
  function pick(){const L=G.lv,pool=[];
    runs.forEach((r,ri)=>{if(r.mod!==S.mod)return;for(let i=0;i+L<=r.length;i++)pool.push([ri,i])});
    if(!pool.length)return null;let c=pool.filter(p=>!G.used.has(p[0]+':'+p[1]));if(!c.length){G.used.clear();c=pool}
    const p=rnd(c),r=runs[p[0]];G.used.add(p[0]+':'+p[1]);return vary(r.slice(p[1],p[1]+L),r.vr)}
  function round(){
    const tk=++T,seg=pick();
    if(!seg){V.innerHTML='<h2 class="vtitle" style="font-size:2.2rem">Nothing to play</h2><p class="vsub">There is no text in that source yet. Pick another one.</p><button class="vgo" data-a="menu">Back</button>';return}
    G.seg=seg;G.sl=seg[0].l;G.tg=seg[0].tl;G.w=seg.reduce((a,x)=>a+words(x.t).length,0);G.ans='';G.notes='';G.shows=0;
    V.innerHTML=hud()+'<div class="vstage"></div>';stream(tk,false)}

  /* the stream: words appear in place, then fade a couple of words later, like speech */
  function stream(tk,auto){
    const ws=words(G.seg.map(x=>x.t).join(' '));root.classList.add('calm');
    stage(`<p class="vlab" id="vst">${auto?'Keep the ideas, not the words.':'Press Start when you are ready.'}</p><div class="vtx" id="vtx"${at(G.sl)}>${ws.map(w=>`<span>${esc(w)}</span>`).join(' ')}</div><div class="vrow" id="vgb">${auto?'':'<button class="vgo" data-a="beat">Start</button>'}</div>${notes()}`);
    G.go=()=>{G.go=null;const gb=V.querySelector('#vgb'),st=V.querySelector('#vst');if(gb)gb.innerHTML='';if(st)st.textContent='Keep the ideas, not the words.';
      G.tm=setTimeout(()=>live(tk)&&flow(tk,ws),RM?200:1200)};
    if(auto)G.go()}
  function flow(tk,ws){
    const L=G.lv-1,iv=IV[L],W=WIN[L],sp=[...V.querySelectorAll('#vtx span')],t0=[];let t=0;G.shows++;
    ws.forEach(w=>{t0.push(t);t+=iv+(/[.!?؟…]["»”)]*$/.test(w)?.5:/[,،;:]$/.test(w)?.25:0)});
    const last=t0[t0.length-1],tv=j=>j<t0.length?t0[j]:last+(j-t0.length+1)*iv,fi=RM?.01:.18,fo=RM?.01:Math.min(.7,iv*1.4);let end=0;
    G.an=sp.map((s,i)=>{const a=t0[i],b=tv(i+W-1),d=b+fo-a;end=Math.max(end,b+fo);
      return s.animate([{opacity:0},{opacity:1,offset:fi/d},{opacity:1,offset:(b-a)/d},{opacity:0}],{duration:d*1000,delay:a*1000,fill:'both',easing:'linear'})});
    G.tm=setTimeout(()=>answer(tk),(end+.9)*1000)}

  /* rebuild it in the other language */
  function answer(tk){
    if(!live(tk))return;root.classList.remove('calm');const left=3-G.shows;
    stage(`<p class="vlab">Now say it in ${LN[G.tg]}. Write what you would say.</p>${notes()}<textarea class="vans" id="vans"${at(G.tg)} rows="6" placeholder="Your version in ${LN[G.tg]}">${esc(G.ans)}</textarea><div class="vrow">${left>0?`<button class="vgo vghost" data-a="replay">Replay (${left} left)</button>`:''}<button class="vgo" data-a="done">I’m done</button></div>`);
    const a=V.querySelector('#vans');if(a)a.focus({preventScroll:true})}

  /* compare: your version, the reference translation, then which ideas you carried */
  const refOf=()=>G.seg.every(x=>x.ref)?G.seg.map(x=>x.ref).join(' '):(G.seg[0].refAll||null);
  function reveal(){
    G.u=units(G.seg);
    stage(`<p class="vlab">Your version</p><p class="vmine"${at(G.tg)}>${G.ans.trim()?esc(G.ans):'…'}</p><div class="vrow"><button class="vgo vghost" data-a="ref">Show the translation</button></div><div id="vref"></div><p class="vlab">Tap each idea you carried. Once for partly, twice for fully.</p><div class="vus">${G.u.map((u,i)=>`<button class="vu" data-a="cyc" data-i="${i}" data-s="0"${at(u.l)}><span class="vut">${esc(u.t)}</span>${u.tg.map(t=>`<em class="vtg ${t}">${TAGS[t]}</em>`).join('')}</button>`).join('')}</div><div><button class="vgo" data-a="score">Score it</button></div>`)}
  function toggleRef(btn){const box=V.querySelector('#vref');if(!box)return;
    if(box.innerHTML){box.innerHTML='';btn.textContent='Show the translation';return}
    const r=refOf();box.innerHTML=r?`<div class="vrefc"><p class="vlab">Reference translation</p><p${at(G.tg)}>${esc(r)}</p></div>`:'<p class="vmeta">No reference translation for this passage yet.</p>';btn.textContent='Hide the translation'}
  function score(){
    const u=G.u,r=u.reduce((a,x)=>a+x.s/2,0)/u.length,pts=Math.round(r*G.w*PEN[Math.max(0,Math.min(2,G.shows-1))]),pf=prof();
    u.forEach(x=>x.tg.forEach(t=>{const p=pf[t]||(pf[t]={n:0,c:0}),q=G.sp[t]||(G.sp[t]={n:0,c:0});p.n++;p.c+=x.s/2;q.n++;q.c+=x.s/2}));sv.s('vs2:prof',pf);
    G.score+=pts;G.n+=u.length;G.r+=u.reduce((a,x)=>a+x.s/2,0);
    if(r>=.7)sv.s('vs2:span',Math.max(sv.g('vs2:span',0),G.w));
    const last=G.i>=N-1;
    const full=r>=.95;
    stage(`<div class="vrev"><p class="vok">${full?'Flawless.':rnd(OK)}</p><div class="vbig" style="font-size:clamp(3rem,14vw,5rem)">${Math.round(r*100)}%</div><p class="vsrc">${G.w} words, +${pts} points.</p><button class="vgo" data-a="next">${last?'See results':'Next'}</button></div>`);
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
    const k=e.target.closest('[data-k]');if(k){const q=k.dataset.k;if(k.dataset.v==null)S[q]=!S[q];else S[q]=k.dataset.v;sv.s('vs2:set',S);sync();return}
    const a=e.target.closest('[data-a]');if(!a)return;const act=a.dataset.a;if(!G&&act!=='go'&&act!=='close'&&act!=='menu')return;
    ({go:start,menu,close:()=>{location.hash='#/play'},
      done:()=>{const t=V.querySelector('#vans');if(t)G.ans=t.value;reveal()},
      beat:()=>G.go&&G.go(),replay:()=>{const t=V.querySelector('#vans');if(t)G.ans=t.value;stream(T,true)},ref:()=>toggleRef(a),
      cyc:()=>{const u=G.u[+a.dataset.i];u.s=(u.s+1)%3;a.dataset.s=u.s},
      score,next:()=>{G.last?finish():(G.i++,round())}})[act]()};
  V.oninput=e=>{if(!G)return;if(e.target.id==='vnote')G.notes=e.target.value;if(e.target.id==='vans')G.ans=e.target.value};
  menu();
};
})();
