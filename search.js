/* Search: every term and lesson title, in Arabic, French or English.
   Built in the browser from the loaded modules, so new lessons are found automatically. */
(function(){
'use strict';
const css=`.srch{display:inline-grid;place-items:center;flex:none;width:44px;height:44px;margin-inline-start:auto;border:1px solid var(--line);border-radius:50%;background:var(--bg);color:var(--ink)}
.srch:hover{background:var(--line)}
.srch.on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.srch svg{width:20px;height:20px}
.top .in .srch~.theme{margin:0}
@media(min-width:561px){.top .in{max-width:1120px;flex-wrap:wrap}.top nav a{padding-inline:.6rem}}
@media(min-width:561px) and (max-width:1149px){.top .in nav{order:4;width:100%;overflow-x:auto;padding-bottom:.4rem}.top .in .srch{order:1}.top .in .theme{order:2}.top .in .lang{order:3}}
@media(max-width:560px){.top .in{column-gap:.35rem}.top .in .srch{order:1;width:40px;height:40px}.top .in .srch~.theme{width:40px;height:40px}.top .in .lang{margin:0}.top .in .lang button{min-width:40px}}
.sq{position:sticky;top:var(--hh,58px);z-index:4;background:var(--bg);padding:.6rem 0}
.sq input{width:100%;min-height:52px;padding:.6rem 1rem;border:1.5px solid var(--ctl);border-radius:16px;background:var(--s);color:var(--ink);font:600 1.05rem var(--ui)}
.sres{display:grid;gap:.6rem;grid-template-columns:minmax(0,1fr)}
@media(min-width:700px){.sres{grid-template-columns:repeat(2,minmax(0,1fr))}}
.scard{background:var(--s);border:1px solid var(--line);border-radius:16px;padding:.8rem 1rem;overflow-wrap:anywhere;content-visibility:auto;contain-intrinsic-size:auto 150px}
.scard p{margin:0;text-align:start}
.scard .sa{font:700 1.05rem/1.45 var(--ui)}
.scard .sb2{color:var(--mut)}
.scard [dir=rtl]{font-family:"Noto Naskh Arabic",serif;font-size:1.25rem;line-height:1.9}
.sin{display:flex;flex-direction:column;gap:.35rem;margin-top:.6rem}
.sin a{display:flex;align-items:center;gap:.6rem;min-height:44px;padding:.35rem .7rem;border-radius:12px;background:var(--ct);color:var(--cx);text-decoration:none}
.sin a>span{flex:1;min-width:0;font:700 .88rem/1.35 var(--ui)}
.sin small{display:block;font-weight:500;color:var(--mut)}
.shit{animation:shit 2.4s ease;outline:2px solid var(--cx);outline-offset:2px;border-radius:8px}
@keyframes shit{0%,60%{background:var(--ct)}}
@media print{.srch{display:none}}`;
document.head.appendChild(document.createElement('style')).textContent=css;

const btn=document.createElement('a');btn.className='srch';btn.href='#/search';btn.setAttribute('aria-label','Search');
btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.8-3.8"/></svg>';
document.querySelector('.top .in').appendChild(btn);
const mark=()=>btn.classList.toggle('on',location.hash.startsWith('#/search'));
addEventListener('hashchange',mark);mark();

/* accents, harakat, hamza forms, taa marbuta and alef maqsura do not matter */
const norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[\p{M}\u0640]/gu,'').replace(/ٱ/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/œ/g,'oe').replace(/[’‘]/g,"'").replace(/\*/g,'').replace(/\s+/g,' ').trim();
const clean=s=>String(s).replace(/\*/g,'').split('||')[0].trim();
const lang=s=>/[\u0600-\u06FF]/.test(s)?' dir="rtl" lang="ar"':' dir="ltr"';
let IX=null,pending=null;

function build(mods){
  const terms=new Map(),lessons=[];
  mods.filter(m=>!m.hide).forEach(m=>m.lessons.forEach(l=>{
    const g=l.grp&&(m.groups||[]).find(x=>x.id===l.grp),title=g&&g.title!==l.title?g.title+': '+l.title:l.title;
    const at={path:m.id+'/'+l.id,cat:m.cat,title,mod:m.title+(m.prof?' · '+m.prof:'')};
    lessons.push({at,n:norm(title)});
    const add=(a,b,alt)=>{if(!a)return;a=clean(a);b=b?clean(b):'';
      const id=[norm(a),norm(b)].sort().join('|');let t=terms.get(id);
      if(!t)terms.set(id,t={a,b,alt:new Set(),at:new Map()});
      (alt||[]).forEach(x=>t.alt.add(clean(x)));
      if(!t.at.has(at.path))t.at.set(at.path,{...at,find:a===t.a?a:b===t.a?t.a:a})};
    (l.paras||[]).forEach(p=>(p.kw||[]).forEach(k=>add(k[0],k[1],k.slice(2))));
    (l.names||[]).forEach(k=>add(k[0],k[1],k.slice(2)));
    (l.sections||[]).forEach((s,i)=>s.blocks.forEach((b,j)=>{
      const other=l.sectionsAr&&l.sectionsAr[i]&&l.sectionsAr[i].blocks[j],c=other&&other.k===b.k?other:null;
      if(b.k==='def'){const pair=c&&/ — /.test(c.term)?c.term.split(' — '):null;pair?add(pair[0].trim(),pair[1].trim()):add(b.term)}
      else if(b.k==='tbl'&&c&&m.from&&m.to)b.rows.forEach((r,n)=>{const q=c.rows[n];if(q&&r[1]&&q[1])add(q[1],r[1])});
    }));
  }));
  const list=[...terms.values()];
  list.forEach(t=>{t.keys=[t.a,t.b,...t.alt].filter(Boolean).map(norm)});
  return {terms:list,lessons};
}

/* 0 exact, 1 starts with, 2 starts a word, 3 anywhere, -1 no match */
function score(keys,q,words){
  if(!words.every(w=>keys.some(k=>k.includes(w))))return -1;
  if(keys.includes(q))return 0;
  if(keys.some(k=>k.startsWith(q)))return 1;
  if(keys.some(k=>(' '+k).includes(' '+words[0])))return 2;
  return 3;
}
const link=(x,find,label)=>`<a class="${x.cat}" href="#/l/${x.path}"${find?` data-find="${esc(find)}"`:''}><span data-notr>${label}</span><b aria-hidden="true">›</b></a>`;

function render(out,raw){
  const q=norm(raw);
  if(q.length<2){out.innerHTML='<p class="lede">Type a word in Arabic, French or English.</p>';return}
  const words=q.split(' ').map(w=>w.startsWith('ال')&&w.length>3?w.slice(2):w);
  const rank=(arr,keys)=>arr.map(x=>[score(keys(x),q,words),x]).filter(r=>r[0]>=0).sort((a,b)=>a[0]-b[0]||keys(a[1])[0].localeCompare(keys(b[1])[0])).map(r=>r[1]);
  const T=rank(IX.terms,t=>t.keys),Ls=rank(IX.lessons,l=>[l.n]);
  let h='';
  if(!T.length&&!Ls.length)h='<p class="lede">Nothing found. Try a shorter word.</p>';
  if(T.length)h+=`<h2>${T.length} term${T.length===1?'':'s'}</h2><div class="sres">`+T.map(t=>`<div class="scard"><div data-notr><p class="sa"${lang(t.a)}>${esc(t.a)}</p>${t.b?`<p class="sb2"${lang(t.b)}>${esc([t.b,...t.alt].join(' / '))}</p>`:''}</div><div class="sin">${[...t.at.values()].map(x=>link(x,x.find,`${esc(x.title)}<small>${esc(x.mod)}</small>`)).join('')}</div></div>`).join('')+`</div>`;
  if(Ls.length)h+=`<h2>${Ls.length} lesson${Ls.length===1?'':'s'}</h2><div class="sres">`+Ls.map(l=>`<div class="scard"><div class="sin" style="margin:0">${link(l.at,'',`${esc(l.at.title)}<small>${esc(l.at.mod)}</small>`)}</div></div>`).join('')+`</div>`;
  out.innerHTML=h;
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const memo={get(){try{return sessionStorage.getItem('sq')||''}catch(e){return''}},set(v){try{sessionStorage.setItem('sq',v)}catch(e){}}};

window.Search=function(app,mods){
  IX=build(mods);
  app.innerHTML='<h1>Search</h1><div class="sq"><input id="sq" type="search" dir="auto" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="search" aria-label="Search terms and lessons" placeholder="Word or lesson"></div><div id="sout" aria-live="polite"></div>';
  const inp=app.querySelector('#sq'),out=app.querySelector('#sout');let t;
  inp.value=memo.get();render(out,inp.value);if(!inp.value)inp.focus();
  inp.oninput=()=>{clearTimeout(t);t=setTimeout(()=>{memo.set(inp.value);if(out.isConnected)render(out,inp.value)},120)};
  inp.onkeydown=e=>{if(e.key==='Enter')inp.blur()};
  app.onclick=e=>{const a=e.target.closest('a[data-find]');if(a){memo.set(inp.value);pending={hash:a.getAttribute('href'),find:a.dataset.find}}};
};

/* called after a page is drawn: jump to the term that was tapped */
window.Search.after=function(app){
  const p=pending;pending=null;if(!p||location.hash!==p.hash)return;
  setTimeout(()=>{
    const want=norm(p.find),all=[...app.querySelectorAll('#kws .kr span, dt, td, th, .dsrc, .dtr')];
    const el=all.find(e=>norm(clean(e.textContent))===want)||all.find(e=>norm(e.textContent).includes(want));
    if(!el)return;
    const row=el.closest('.kr')||el;
    const hidden=el.closest('.lang-alt');if(hidden){const b=app.querySelector(`[data-lang="${hidden.dataset.content}"]`);b&&b.click()}
    row.querySelectorAll('.cv').forEach(x=>x.classList.add('on'));
    row.scrollIntoView({block:'center'});row.classList.add('shit');
  },350);
};
})();
