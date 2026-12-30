/* Clean URLs (/c/translation instead of /#/c/translation).
   GitHub Pages has no server routing: 404.html sends a deep link to the site root as ?r=path,
   and this file puts the clean address back. Old #/ links still work.
   Opened by double-click (file://), the site keeps using # because paths cannot work there. */
(function(){
const file=location.protocol==='file:',root=window.BOOTH_ROOT;
const path=()=>file||location.hash.startsWith('#/')?location.hash.slice(2):location.pathname.slice(root.length).replace(/^index\.html$/,'');
const changed=()=>dispatchEvent(new Event('route'));
const go=p=>{
  if(p===path())return;
  if(file){location.hash='#/'+p;return}
  history.pushState(null,'',root+p);changed();
};
/* turn an old #/ address, or the ?r= sent by 404.html, into the clean one */
function tidy(){
  if(file)return;
  const q=new URLSearchParams(location.search),r=q.get('r');
  if(location.hash.startsWith('#/'))history.replaceState(null,'',root+location.hash.slice(2)+location.search);
  else if(r!==null){q.delete('r');const s=q.toString();history.replaceState(null,'',root+r.replace(/^\/+/,'')+(s?'?'+s:''))}
}
tidy();
window.Router={path,go};
addEventListener('popstate',()=>{if(!file)changed()});
addEventListener('hashchange',()=>{if(file||location.hash.startsWith('#/')){tidy();changed()}});
/* in-site links change page without reloading; on window so page handlers run first */
addEventListener('click',e=>{
  if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  const a=e.target.closest&&e.target.closest('a[href]');
  if(!a||a.target||a.hasAttribute('download'))return;
  const u=new URL(a.href),base=new URL(document.baseURI);
  if(u.protocol!==base.protocol||u.host!==base.host||!u.pathname.startsWith(base.pathname))return;
  const p=u.pathname.slice(base.pathname.length);
  if(/\.\w+$/.test(p))return;
  e.preventDefault();go(p);
});
})();
