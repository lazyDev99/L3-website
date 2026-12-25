/* phone bottom bar. To remove: take out its <script> tag in index.html and its entry in sw.js */
(function(){
  const css=`.bnav,.bsheet{display:none}
@media (max-width:699px){
.top nav,.top .in>button[aria-label*=croll]{display:none!important}
.bnav{display:flex;position:fixed;left:0;right:0;bottom:0;z-index:20;background:var(--s);border-top:1px solid var(--line);padding-bottom:env(safe-area-inset-bottom)}
.bnav>*{flex:1;min-height:56px;display:flex;align-items:center;justify-content:center;font:700 .9rem var(--ui);color:var(--mut);background:none;border:0;border-top:3px solid transparent;text-decoration:none}
.bnav .on{color:var(--ink);border-top-color:var(--ink)}
.bsheet:not([hidden]){display:block;position:fixed;left:0;right:0;bottom:calc(57px + env(safe-area-inset-bottom));z-index:20;background:var(--s);border-top:1px solid var(--line);box-shadow:0 -8px 24px #0002;padding:.4rem 1.2rem}
.bsheet a{display:block;padding:.85rem 0;font:700 1.05rem var(--ui);color:var(--ink);text-decoration:none}
body{padding-bottom:calc(60px + env(safe-area-inset-bottom))}
.side{bottom:calc(57px + env(safe-area-inset-bottom))!important}
}
@media print{.bnav,.bsheet{display:none!important}}`;
  document.head.appendChild(document.createElement('style')).textContent=css;
  const bar=document.createElement('div'),sheet=document.createElement('div');bar.className='bnav';sheet.className='bsheet';sheet.hidden=true;
  bar.innerHTML='<a href="#/">Home</a><button type="button" data-s="m">Modules</button><a href="#/play">Play</a><button type="button" data-s="x">More</button>';
  document.body.append(sheet,bar);
  const links={m:'a[href^="#/c/"]',x:'a[href="#/help"],a[href="#/about"],a[href="#/feedback"]'};
  let open='';
  const shut=()=>{sheet.hidden=true;open=''};
  bar.onclick=e=>{const k=e.target.dataset.s;if(!k||k===open)return shut();open=k;
    sheet.innerHTML=[...document.querySelectorAll('.top nav a')].filter(a=>a.matches(links[k])&&a.style.display!=='none').map(a=>`<a href="${a.getAttribute('href')}">${a.textContent}</a>`).join('');sheet.hidden=false};
  addEventListener('click',e=>{if(!bar.contains(e.target))shut()});
  const mark=()=>{shut();const p=location.hash.slice(2).split('/')[0];
    const i=!p?0:/^(c|m|l|g|k)$/.test(p)?1:/^(play|quiz|vanish|recall|words)$/.test(p)?2:3;[...bar.children].forEach((x,n)=>x.classList.toggle('on',n===i))};
  addEventListener('hashchange',mark);mark();
})();
