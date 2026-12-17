/* Word Span: a free-recall memory test. 15 words appear one at a time (2 s each), then you recall them,
   typed or on paper. Words live in content/recall-words.json as {"en":{"category":[words]}}. */
(function(){
'use strict';
const N=15,SHOW=1800,GAP=200,LEAD=1400,KEEP=30,CAP=2;
const ls={g(k,d){try{const v=JSON.parse(localStorage.getItem(k));return v==null?d:v}catch(e){return d}},s(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const $=s=>document.querySelector(s);
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z]/g,'');
function ed(a,b){const m=a.length,n=b.length,d=[];for(let i=0;i<=m;i++){d[i]=[i];if(!i)for(let j=1;j<=n;j++)d[0][j]=j}
  for(let i=1;i<=m;i++)for(let j=1;j<=n;j++){const c=a[i-1]===b[j-1]?0:1;let v=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);
    if(i>1&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1])v=Math.min(v,d[i-2][j-2]+1);d[i][j]=v}return d[m][n]}
const tol=n=>n<4?0:n<7?1:n<10?2:3;   /* how many slips we forgive, by word length */
const URL='content/recall-words.json';
let DATA=null,SET=null;
const load=()=>DATA?Promise.resolve(DATA):fetch(URL).then(r=>{if(!r.ok)throw 0;return r.json()})
  .catch(e=>{if(window.BOOTH_DATA&&BOOTH_DATA[URL])return BOOTH_DATA[URL];throw e})
  .then(d=>{DATA=d.en;SET=new Set(Object.values(DATA).flat().map(norm));return DATA});

/* a round: 15 words, at most 2 per category, no look-alikes, nothing from the last 2 rounds */
function draw(data,recent){
  const all=[];Object.keys(data).forEach(c=>data[c].forEach(w=>all.push({w,c})));
  const old=new Set(recent||[]);let pool=all.filter(x=>!old.has(x.w));if(pool.length<80)pool=all;
  for(let i=pool.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[pool[i],pool[j]]=[pool[j],pool[i]]}
  const out=[],cnt={};
  pool.forEach(x=>{if(out.length>=N||(cnt[x.c]||0)>=CAP||out.some(o=>ed(o.w,x.w)<=1))return;out.push(x);cnt[x.c]=(cnt[x.c]||0)+1});
  for(let t=0;t<40&&out.some((x,i)=>i&&x.c===out[i-1].c);t++)out.sort(()=>Math.random()-.5);
  return out}

/* lenient marking: case, accents, stray symbols, plurals and small typos are forgiven.
   A typed word that is itself another real word of the pool is not forgiven (market is not marker). */
function match(typed,words){
  const T=typed.map(norm),W=words.map(x=>norm(x.w)),pairs=[];
  T.forEach((t,i)=>{if(!t)return;W.forEach((w,j)=>{if(t!==w&&SET&&SET.has(t))return;const d=ed(t,w);if(d<=tol(w.length))pairs.push([d,i,j])})});
  pairs.sort((a,b)=>a[0]-b[0]);
  const ti=new Set(),wj=new Set();pairs.forEach(([d,i,j])=>{if(!ti.has(i)&&!wj.has(j)){ti.add(i);wj.add(j)}});
  return{hit:[...wj].sort((a,b)=>a-b),miss:W.map((w,j)=>j).filter(j=>!wj.has(j)),extra:typed.filter((t,i)=>!ti.has(i))}}

let T=0;addEventListener('hashchange',()=>{T++});
const HINT={type:'You type what you remember. Spelling can be rough: capitals, accents and small typos are all accepted.',
  paper:'No typing. Recall on paper, out loud or in your head, then tick what you got right. Be honest, nobody is watching.'};
const TIPS=['Try this next time: link the words into one short, silly story. The sillier the image, the better it sticks.',
  'Try this next time: say each word out loud once, then picture it in a place you know well, like your room.',
  'Try this next time: group the words as they come (home, nature, people). A few groups are easier to hold than 15 loose words.'];

window.RecallT={norm,ed,match,draw};
window.Recall=function(app){
  const t=++T,live=()=>t===T;
  let mode=ls.g('rc:mode','type'),G=null,tm=0;
  const ready=load().catch(()=>null);
  const best=()=>ls.g('rc:best',0);
  const back='<a class="back" href="#/play">‹ Games</a>';

  function intro(){
    clearTimeout(tm);G=null;scrollTo(0,0);const b=best();
    app.innerHTML=`<div class="rc">${back}<span class="pill">Memory span</span><h1>Word Span</h1>
<p class="lede">15 words appear one at a time, 2 seconds each. Then recall as many as you can. No time limit for recalling.</p>
<div class="rcabout"><p>This is a free-recall test of immediate verbal memory, like the word-list tests used in research and clinics (Rey, 1958). It shows how many words you can hold after seeing them once.</p><p>Most healthy adults remember roughly 6 to 9 of the 15 words. Sleep, stress and attention all move the number, so treat it as a snapshot, not a verdict.</p></div>
<p class="sub" id="rcl">How will you recall?</p>
<div class="rcseg" role="group" aria-labelledby="rcl"><button class="rcs" data-a="mode" data-v="type">Type them</button><button class="rcs" data-a="mode" data-v="paper">Paper or head</button></div>
<p class="sub rchint" id="rch"></p>${b?`<p class="sub">Best: ${b} of ${N}</p>`:''}
<p><button class="btn pri rcgo" id="rcgo" data-a="go">Start</button></p></div>`;sync()}
  function sync(){document.querySelectorAll('.rcs').forEach(b=>b.setAttribute('aria-pressed',b.dataset.v===mode));const h=$('#rch');if(h)h.textContent=HINT[mode]}

  function go(){ready.then(d=>{if(!live())return;
    if(!d){app.innerHTML=`<div class="rc">${back}<h2 class="rct">Could not load the word list.</h2><p class="lede">Check your connection and try again.</p></div>`;return}
    const w=draw(d,ls.g('rc:recent',[]));ls.s('rc:recent',w.map(x=>x.w).concat(ls.g('rc:recent',[])).slice(0,KEEP));
    G={words:w,typed:[]};study()})}

  function study(){
    scrollTo(0,0);
    app.innerHTML=`<div class="rc"><p class="rcn" id="rcn">Get ready</p><div class="rcbar" id="rcbar" role="progressbar" aria-valuemin="0" aria-valuemax="${N}" aria-valuenow="0"><i id="rcf"></i></div>
<div class="rcard" role="status" aria-live="polite"><span class="rcw off" id="rcw" data-notr></span></div></div>`;
    const n=$('#rcn'),f=$('#rcf'),w=$('#rcw'),bar=$('#rcbar');
    const step=i=>{if(!live()||!G)return;if(i>=N)return recall();
      n.textContent=`Word ${i+1} of ${N}`;f.style.width=(i+1)/N*100+'%';bar.setAttribute('aria-valuenow',i+1);
      w.textContent=G.words[i].w;w.classList.remove('off');
      tm=setTimeout(()=>{w.classList.add('off');tm=setTimeout(()=>step(i+1),GAP)},SHOW)};
    tm=setTimeout(()=>step(0),LEAD)}

  function recall(){
    scrollTo(0,0);
    if(mode==='paper'){app.innerHTML=`<div class="rc"><h2 class="rct">Take your time.</h2><p class="lede">Write the words on paper, say them out loud, or just hold them in your head. When you are done, reveal the list and tick the ones you got.</p><button class="btn pri rcfin" data-a="reveal">Show the words</button></div>`;return}
    app.innerHTML=`<div class="rc"><h2 class="rct">What do you remember?</h2><p class="lede">Type a word and press Enter. You can add several at once, separated by spaces.</p>
<div class="rcrow"><input id="rcin" class="rcin" type="text" placeholder="Type a word" aria-label="Type a word" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="done"><button class="btn pri" data-a="add">Add</button></div>
<p class="sub rcmsg" id="rcmsg" aria-live="polite">&nbsp;</p><ul class="rcchips" id="rcchips"></ul><p class="sub" id="rcc">Added: 0</p>
<button class="btn pri rcfin" data-a="check">Check my answers</button></div>`;
    const i=$('#rcin');if(i)i.focus()}
  function chips(){$('#rcchips').innerHTML=G.typed.map((w,i)=>`<li class="rcc" data-notr><span>${esc(w)}</span><button data-a="rm" data-i="${i}" aria-label="Remove ${esc(w)}">×</button></li>`).join('');$('#rcc').textContent=`Added: ${G.typed.length}`}
  function add(){const el=$('#rcin');if(!el)return;let dup=false;
    el.value.split(/[\s,;]+/).filter(x=>norm(x)).forEach(x=>{if(G.typed.some(y=>norm(y)===norm(x)))dup=true;else if(G.typed.length<40)G.typed.push(x.trim())});
    el.value='';el.focus();const m=$('#rcmsg');m.textContent=dup?'Already added':'\u00a0';chips()}
  function reveal(){
    G.ticked=new Set();scrollTo(0,0);
    app.innerHTML=`<div class="rc"><h2 class="rct">Tap the words you remembered.</h2><ul class="rcchips">${G.words.map((x,i)=>`<li><button class="rct1" data-a="tick" data-i="${i}" aria-pressed="false" data-notr>${esc(x.w)}</button></li>`).join('')}</ul>
<p class="sub" id="rcc">Ticked 0 of ${N}</p><button class="btn pri rcfin" data-a="done">See results</button></div>`}
  function tick(a){const i=+a.dataset.i,on=!G.ticked.has(i);on?G.ticked.add(i):G.ticked.delete(i);a.setAttribute('aria-pressed',on);$('#rcc').textContent=`Ticked ${G.ticked.size} of ${N}`}

  function results(hit,miss,extra){
    const sc=hit.length,nb=sc>best();if(nb)ls.s('rc:best',sc);const H=new Set(hit),W=G.words;
    const list=(cls,ids)=>ids.map(i=>`<li class="rcc rcr ${cls}" data-notr>${esc(W[i].w)}</li>`).join('');
    app.innerHTML=`<div class="rc">${back}<h1>Your result</h1><p class="rcscore" aria-hidden="true"><b>${sc}</b><small> / ${N}</small></p>
<p class="lede">You remembered ${sc} of ${N}.</p>${nb&&sc?'<p class="sub rcnew">New best!</p>':`<p class="sub">Best: ${best()} of ${N}</p>`}
<h3>In order of appearance</h3><ol class="rcstrip" aria-hidden="true">${W.map((x,i)=>`<li class="${H.has(i)?'rcy':'rcm'}"></li>`).join('')}</ol>
<p class="sub">Each dot is a word, in the order it appeared. Misses in the middle are normal: the first and last words are easiest to recall (the serial-position effect, Murdock, 1962).</p>
${hit.length?`<h3>Remembered</h3><ul class="rcchips">${list('y',hit)}</ul>`:''}${miss.length?`<h3>Missed</h3><ul class="rcchips">${list('n',miss)}</ul>`:''}
${extra.length?`<h3>Not on the list</h3><ul class="rcchips">${extra.map(w=>`<li class="rcc rcr x" data-notr>${esc(w)}</li>`).join('')}</ul>`:''}
<p class="rctip">${TIPS[Math.random()*TIPS.length|0]}</p>
<p><button class="btn pri rcfin" data-a="again">Play again</button></p><p><button class="btn rcfin" data-a="menu">Change mode</button></p></div>`;scrollTo(0,0)}
  function check(){const m=match(G.typed,G.words);results(m.hit,m.miss,m.extra)}
  function done(){const hit=[...G.ticked].sort((a,b)=>a-b);results(hit,G.words.map((x,i)=>i).filter(i=>!G.ticked.has(i)),[])}

  app.onclick=e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
    const A={mode:()=>{mode=a.dataset.v;ls.s('rc:mode',mode);sync()},go,again:go,menu:intro,add,check,reveal,done,tick:()=>tick(a),rm:()=>{G.typed.splice(+a.dataset.i,1);chips();const i=$('#rcin');if(i)i.focus()}};
    if(A[k])A[k]()};
  app.onkeydown=e=>{if(e.key==='Enter'&&e.target.id==='rcin'){e.preventDefault();add()}else if(e.key==='Escape'&&$('#rcw')){intro()}};
  intro();
};
})();
