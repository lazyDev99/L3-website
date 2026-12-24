/* Vanishing Sentence v4: a reading-based consecutive-interpreting memory drill.
   A passage plays one word at a time, each word vanishing. Say it again in the other language,
   compare with the reference translation, then mark which ideas you kept. */
(function(){
'use strict';
const LN={ar:'Arabic',fr:'French',en:'English'};
const sv={g(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const words=s=>s.trim().split(/\s+/),sent=t=>t.match(/\S.*?(?:[.!?؟…]+["»”)]*(?=\s|$)|$)/g)||[];
const at=l=>` dir="${l==='ar'?'rtl':'ltr'}" lang="${l}"`;
const N=6;
const TAGS={number:'Number',name:'Name',link:'Link',list:'List'};
const TIP={number:'Numbers are low-redundancy: context cannot rebuild them. Write each one down the instant you read it, in digits.',
name:'Names cannot be deduced from meaning. Note an initial the moment you read one.',
link:'Logical links carry the argument. Jot down a word or two for each one instead of a full sentence.',
list:'Lists overload memory. Note them as a short column and group the items by meaning rather than memorising their order.'};
const MARK=['Not kept','Partly','Kept'];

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
const SPK=/^(?:الصحفي|المتحدث [أب])\s*:\s*/,SPKT=/^(?:Le journaliste|Intervenant [AB])\s*:\s*/;
const plain=s=>s.replace(/[\[\]]/g,'').trim();
/* lessons marked "game" have paragraphs instead of chunks: split them into sentences, one run per speaker */
function fromParas(l,lg,tl){
  const paras=[];let open=false;
  l.paras.forEach(p=>{if(p.h||p.lb||!p.tr)return;const who=SPK.test(p.src),src=plain(p.src).replace(SPK,''),ref=plain(p.tr).replace(SPKT,'');
    if(open&&!who){const x=paras[paras.length-1];x.src+=' '+src;x.ref+=' '+ref}else paras.push({src,ref,who});
    open=/[,،]$/.test(src)});
  const runs=[];
  paras.forEach(p=>{if(p.who||!runs.length)runs.push([]);
    const a=sent(p.src),b=sent(p.ref),pairs=a.length===b.length?a.map((t,i)=>[t,b[i]]):[[p.src,p.ref]];
    pairs.forEach(x=>runs[runs.length-1].push({t:x[0],l:lg,tl,ref:x[1]}))});
  return runs}
function build(mods){const runs=[];
  const add=(r,m,l)=>{if(!r.length)return;r.mod=m.id;r.vr=l.vary||null;runs.push(r)};
  mods.forEach(m=>m.lessons.forEach(l=>{const lg=m.from||m.lang,tl=m.to||(lg==='ar'?'fr':'ar');
    if(m.cat!=='interpretation')return;
    if(l.chunks&&l.chunks.length){let r=[];
      l.chunks.forEach((c,i)=>{if(i&&l.who&&l.who[i]!==l.who[i-1]){add(r,m,l);r=[]}r.push({t:c.trim(),l:lg,tl,ref:(l.refs&&l.refs[i])||null})});add(r,m,l)}
    else if(l.game&&l.paras)fromParas(l,lg,tl).forEach(r=>add(r,m,l))
  }));return runs}
/* slight variations so you cannot just memorise the wording: paired substitutions applied to the source and the reference together */
function vary(seg,vr){if(!vr||!vr.length)return seg;const sl=seg[0].l,tl=seg[0].tl,ch=vr.map(g=>Math.random()*g[sl].length|0);
  return seg.map(x=>{if(!x.ref)return x;let t=x.t,r=x.ref;vr.forEach((g,i)=>{const k=ch[i],a=g[sl][0],b=g[tl][0];if(k&&t.includes(a)&&r.includes(b)){t=t.split(a).join(g[sl][k]);r=r.split(b).join(g[tl][k])}});return Object.assign({},x,{t,ref:r})})}
window.VanishT={tags,units,build,vary};

window.Vanish=function(mods,app){
  app=app||document.getElementById('app');
  const runs=build(mods),V=document.createElement('div');
  V.className='vx interpretation';app.innerHTML='';app.appendChild(V);
  let T=0,G=null,tm=0;
  const S=Object.assign({mod:'',lv:'1',notes:true},sv.g('vs2:set',{}));
  const live=t=>t===T&&V.isConnected;
  const back='<a class="back" href="#/play">‹ Games</a>';
  const show=h=>{V.innerHTML=h;const y=V.getBoundingClientRect().top;if(y<0)window.scrollTo(0,0)};
  const head=()=>`<button class="back" data-a="menu">‹ Settings</button><p class="vcount">Passage ${G.i+1} of ${N}</p>`;
  const notes=()=>S.notes?`<label class="vlab" for="vnote">Notes</label><textarea class="vnote" id="vnote" dir="auto" rows="3" placeholder="Jot down key words">${esc(G.notes)}</textarea>`:'';

  /* menu */
  const mlist=mods.filter(m=>runs.some(r=>r.mod===m.id));
  function menu(){
    T++;clearTimeout(tm);G=null;
    if(!mlist.length){show(back+'<h1>Vanishing Sentence</h1><p class="lede">No lesson text to play with yet.</p>');return}
    if(!mlist.some(m=>m.id===S.mod))S.mod=(mlist.find(m=>m.id==='int-beckouche-fr-ar')||mlist[0]).id;
    const mb=m=>`<button class="row vmod" data-k="mod" data-v="${m.id}" aria-pressed="false"><span class="rt"><span class="rtitle">${esc(m.title)}</span><span class="sub">${esc([m.prof,m.lessons[0].title].filter(Boolean).join(' · '))}</span></span><span class="vtick" aria-hidden="true">✓</span></button>`;
    const lv=(v,t)=>`<button class="btn" data-k="lv" data-v="${v}" aria-pressed="false">${t}</button>`;
    show(`${back}<h1>Vanishing Sentence</h1><p class="lede">The words come one at a time, then they’re gone. Say the passage in the other language and compare with the translation.</p>
    <h2>Lesson</h2>${mlist.map(mb).join('')}
    <h2>How much at once</h2><div class="vseg">${lv('1','1 sentence')}${lv('2','2 sentences')}${lv('3','3 sentences')}</div>
    <label class="vcheck"><input type="checkbox" id="vpad"${S.notes?' checked':''}> <span>Notes pad</span></label>
    <button class="btn pri vgo" data-a="go">Start</button>`);
    sync()}
  const sync=()=>V.querySelectorAll('[data-k]').forEach(x=>x.setAttribute('aria-pressed',String(S[x.dataset.k]===x.dataset.v)));

  /* session */
  function start(){G={i:0,lv:Math.min(3,Math.max(1,+S.lv||1)),sp:{},n:0,r:0,used:new Set()};round()}
  function pick(){const pool=[];
    runs.forEach((r,ri)=>{if(r.mod!==S.mod)return;const L=Math.min(G.lv,r.length);for(let i=0;i+L<=r.length;i++)pool.push([ri,i,L])});
    let c=pool.filter(p=>!G.used.has(p[0]+':'+p[1]));if(!c.length){G.used.clear();c=pool}
    const p=c[Math.random()*c.length|0],r=runs[p[0]];G.used.add(p[0]+':'+p[1]);return vary(r.slice(p[1],p[1]+p[2]),r.vr)}
  function round(){
    const seg=pick();
    G.seg=seg;G.sl=seg[0].l;G.tg=seg[0].tl;G.w=seg.reduce((a,x)=>a+words(x.t).length,0);G.ans='';G.notes='';G.shows=0;read()}

  /* one word at a time, as speech arrives: each word vanishes when the next one comes */
  const stream=s=>words(s).reduce((o,w)=>{if(o.length&&!/[\p{L}\p{N}]/u.test(w))o[o.length-1]+='\u00a0'+w;else o.push(w);return o},[]);
  /* longer words stay longer, with a breath after punctuation; more sentences go a little faster */
  const hold=w=>Math.round((240+35*Math.min(w.length,12))*[1,.93,.88][G.lv-1])+(/[.!?؟…]["»”)]*$/.test(w)?450:/[,;:،؛]$/.test(w)?220:0);
  function read(){
    const tk=++T,list=stream(G.seg.map(x=>x.t).join(' ')),START=800,GAP=80,secs=(START+list.reduce((a,w)=>a+hold(w),0))/1000;G.shows++;clearTimeout(tm);
    show(`${head()}<div class="vbar" aria-hidden="true"><i style="animation-duration:${secs}s"></i></div><div class="panel vstage" data-notr><p class="vword"${at(G.sl)}></p></div><button class="btn vhide" data-a="hide">Skip to my answer</button>${notes()}`);
    const el=V.querySelector('.vword');let i=0;
    const next=()=>{if(!live(tk))return;if(i>=list.length)return answer();
      const w=list[i++];el.textContent=w;
      tm=setTimeout(()=>{el.textContent='';tm=setTimeout(next,GAP)},hold(w)-GAP)};
    tm=setTimeout(next,START)}

  /* say it in the other language */
  function answer(){
    T++;clearTimeout(tm);const left=3-G.shows;
    show(`${head()}<label class="vask" for="vans">Now say it in ${LN[G.tg]}. Write what you would say.</label><textarea class="vans" id="vans"${at(G.tg)} rows="6" placeholder="Your version in ${LN[G.tg]}">${esc(G.ans)}</textarea><div class="vrow"><button class="btn pri vgo" data-a="done">Check my answer</button>${left>0?`<button class="btn vgo" data-a="replay">Show again (${left} left)</button>`:''}</div>${notes()}`)}

  /* compare: your version, the reference translation, then which ideas you kept */
  function reveal(){
    G.u=units(G.seg);const ref=G.seg.every(x=>x.ref)?G.seg.map(x=>x.ref).join(' '):null;
    show(`${head()}<h2>Your version</h2><div class="panel"><p class="txt"${G.ans.trim()?at(G.tg):''}>${G.ans.trim()?esc(G.ans):'Nothing written.'}</p></div>
    <h2>Translation</h2>${ref?`<div class="panel mine"><p class="txt"${at(G.tg)}>${esc(ref)}</p></div>`:'<p class="sub">No reference translation for this passage yet.</p>'}
    <h2>What did you keep?</h2><p class="sub">Tap each idea to mark it: partly or kept.</p><div class="vus">${G.u.map((u,i)=>`<button class="vu" data-a="cyc" data-i="${i}" data-s="0"><span class="vut"${at(u.l)}>${esc(u.t)}</span><span class="vmeta">${u.tg.map(t=>`<em>${TAGS[t]}</em>`).join('')}<b>${MARK[0]}</b></span></button>`).join('')}</div>
    <button class="btn pri vgo" data-a="next">${G.i>=N-1?'See results':'Next passage'}</button>`)}
  function tally(){
    G.u.forEach(x=>x.tg.forEach(t=>{const q=G.sp[t]||(G.sp[t]={n:0,c:0});q.n++;q.c+=x.s/2}));
    G.n+=G.u.length;G.r+=G.u.reduce((a,x)=>a+x.s/2,0)}
  function finish(){
    T++;const pct=(c,n)=>Math.round(100*c/n),keys=Object.keys(TAGS).filter(t=>G.sp[t]);
    const rows=keys.map(t=>`<p class="vres"><span>${TAGS[t]}</span><b>${pct(G.sp[t].c,G.sp[t].n)}%</b></p>`).join('');
    const wk=keys.slice().sort((a,c)=>G.sp[a].c/G.sp[a].n-G.sp[c].c/G.sp[c].n)[0];
    show(`${back}<h1>Done</h1><p class="lede">You kept ${pct(G.r,G.n)}% of the ideas.</p>${rows?`<h2>By type of idea</h2><div class="panel">${rows}</div>`:''}${wk&&pct(G.sp[wk].c,G.sp[wk].n)<80?`<p class="note">${TIP[wk]}</p>`:''}<div class="vrow"><button class="btn pri vgo" data-a="go">Start again</button><button class="btn" data-a="menu">Change lesson</button></div>`)}

  /* one router for every button */
  V.onclick=e=>{
    const k=e.target.closest('[data-k]');if(k){S[k.dataset.k]=k.dataset.v;sv.s('vs2:set',S);sync();return}
    const a=e.target.closest('[data-a]');if(!a)return;const act=a.dataset.a;if(!G&&act!=='go'&&act!=='menu')return;
    ({go:start,menu,hide:answer,
      done:()=>{const t=V.querySelector('#vans');if(t)G.ans=t.value;reveal()},
      replay:()=>{const t=V.querySelector('#vans');if(t)G.ans=t.value;read()},
      cyc:()=>{const u=G.u[+a.dataset.i];u.s=(u.s+1)%3;a.dataset.s=u.s;a.querySelector('b').textContent=MARK[u.s]},
      next:()=>{const last=G.i>=N-1;tally();if(last)finish();else{G.i++;round()}}})[act]()};
  V.oninput=e=>{if(!G)return;if(e.target.id==='vnote')G.notes=e.target.value;if(e.target.id==='vans')G.ans=e.target.value};
  V.onchange=e=>{if(e.target.id==='vpad'){S.notes=e.target.checked;sv.s('vs2:set',S)}};
  menu();
};
})();
