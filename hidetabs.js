/* Phones: the main tabs and the lesson Text / Keywords / Notes bar hide on scroll down and return on scroll up. */
(function(){
  const top=document.querySelector('.top'),nav=top&&top.querySelector('nav');if(!nav)return;
  document.head.appendChild(document.createElement('style')).textContent=`@media (max-width:699px){
.top{transition:clip-path .2s}
.top nav,.top button[aria-label*=croll]{transition:opacity .2s}
.top.tight{clip-path:inset(0 0 var(--navh) 0);border-bottom-color:transparent}
.top.tight::after{content:"";position:absolute;left:0;right:0;bottom:var(--navh);height:1px;background:var(--line)}
.top.tight nav,.top.tight button[aria-label*=croll]{opacity:0;visibility:hidden;pointer-events:none}
.jump{transition:top .2s}
.top.tight~* .jump{top:-7rem}
}
@media (prefers-reduced-motion:reduce){.top,.top nav,.jump{transition:none!important}}`;
  const root=document.documentElement,STEP=24;
  let last=scrollY,run=0,auto=false,idle=0;
  const set=hide=>{
    root.style.setProperty('--hh',top.offsetHeight+'px'); /* re-measure: the header height can change after load */
    if(hide&&!top.classList.contains('tight'))root.style.setProperty('--navh',(top.getBoundingClientRect().bottom-nav.getBoundingClientRect().top)+'px');
    top.classList.toggle('tight',hide)};
  /* a tap on a section chip scrolls the page by itself: leave the tabs as they are */
  const hold=()=>{auto=true;clearTimeout(idle);idle=setTimeout(()=>{auto=false},200)};
  addEventListener('click',e=>{if(e.target.closest('[data-j],.jump'))hold()},true);
  addEventListener('scroll',()=>{
    const y=Math.max(0,scrollY),d=y-last;last=y;
    if(auto){run=0;return hold()}
    if(y<top.offsetHeight){run=0;return set(false)}
    run=(d>0)===(run>0)?run+d:d;
    if(run>STEP)set(true);else if(run<-STEP)set(false);
  },{passive:true});
  addEventListener('hashchange',()=>{run=0;set(false);hold()});
})();
