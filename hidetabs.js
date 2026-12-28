/* Phones only (upright or sideways): headers slide away on scroll down and return on scroll up: the top bar,
   the Text / Keywords / Notes bar in lessons, and the search box. */
(function(){
  const top=document.querySelector('.top');if(!top)return;
  document.head.appendChild(document.createElement('style')).textContent=`
@media (max-width:699px),(pointer:coarse) and (max-height:599px){
.top{transition:transform .25s ease}
.top>.in{transition:opacity .25s}
.jump,.sq,.side{transition:top .25s ease}
.top.tight{transform:translateY(calc(env(safe-area-inset-top,0px) - 100%));border-bottom-color:transparent}
.top.tight>.in{opacity:0;pointer-events:none}
.top.tight~main .jump,.top.tight~main .sq{top:-7rem}
@media(min-width:900px){.top.tight~main .side{top:1rem}}
}
@media(prefers-reduced-motion:reduce){.top,.top>.in,.jump,.sq,.side{transition:none!important}}`;
  const root=document.documentElement,STEP=24;
  let last=scrollY,run=0,auto=false,idle=0;
  const set=hide=>{
    root.style.setProperty('--hh',top.offsetHeight+'px'); /* re-measure: the header height can change after load */
    top.classList.toggle('tight',hide)};
  /* a tap on a section chip scrolls the page by itself: leave the headers as they are */
  const hold=()=>{auto=true;clearTimeout(idle);idle=setTimeout(()=>{auto=false},200)};
  addEventListener('click',e=>{if(e.target.closest('[data-j],.jump'))hold()},true);
  addEventListener('scroll',()=>{
    /* clamp, so the bounce at either end of the page does not count as scrolling */
    const y=Math.max(0,Math.min(scrollY,root.scrollHeight-root.clientHeight)),d=y-last;last=y;
    if(auto){run=0;return hold()}
    if(y<top.offsetHeight){run=0;return set(false)}
    if(!d)return;
    run=(d>0)===(run>0)?run+d:d;
    if(run>STEP)set(true);else if(run<-STEP)set(false);
  },{passive:true});
  top.addEventListener('focusin',()=>set(false)); /* keyboard users */
  addEventListener('hashchange',()=>{run=0;set(false);hold()});
})();
