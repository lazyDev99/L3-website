/* Pre-rendered neural voice clips (made once with make_voice.py). Anything without a clip falls back to the device voice. */
(function(){
'use strict';
const norm=t=>t.trim().replace(/\s+/g,' ');
function hash(l,t){const s=l+'|'+norm(t);let a=0x811c9dc5,b=0x9747b28c;
  for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);a=Math.imul(a^c,16777619)>>>0;b=Math.imul(b^c,16777619)>>>0}
  return a.toString(16).padStart(8,'0')+b.toString(16).padStart(8,'0')}
let have=new Set(),dead=false;
const V=window.Voice={has:(l,t)=>!dead&&have.has(hash(l,t)),all:(l,ts)=>ts.length>0&&ts.every(t=>V.has(l,t)),url:(l,t)=>'content/voice/'+hash(l,t)+'.mp3',disable(){dead=true},hash};
fetch('content/voice/index.json').then(r=>r.ok?r.json():[]).then(a=>{have=new Set(a)}).catch(()=>{});
})();
