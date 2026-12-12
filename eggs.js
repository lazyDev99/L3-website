/* Hidden bits for the curious. Nothing here is needed to use the site. */
(function(){
'use strict';
var KEY='eggs',TOTAL=4,timer=0;
function lg(){try{return localStorage.getItem('lang')==='fr'?'fr':'en'}catch(e){return'en'}}
function get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}}
function put(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}
function found(){return get(KEY)||[]}
function mark(id){var f=found();if(f.indexOf(id)<0){f.push(id);put(KEY,f)}}
function pick(a){return a[Math.floor(Math.random()*a.length)]}
function bi(a,b){return '<span class="bi-en">'+a+'</span><span class="bi-fr" lang="fr">'+b+'</span>'}

/* a polite live region that already exists when a message arrives */
var live=null;
function region(){if(live&&live.isConnected)return live;
  live=document.createElement('div');live.className='egg-live';live.setAttribute('role','status');live.setAttribute('aria-live','polite');
  document.body.appendChild(live);return live}
function toast(m,act,href){
  var l=lg(),r=region();clearTimeout(timer);
  r.innerHTML='<div class="egg-toast"><span lang="'+l+'">'+m[l]+'</span>'
    +(act?'<a href="'+href+'" lang="'+l+'">'+act[l]+'</a>':'')
    +'<button type="button" aria-label="'+(l==='fr'?'Fermer':'Close')+'">×</button></div>';
  var done=function(){r.innerHTML=''};
  r.querySelector('button').onclick=done;
  if(act)r.querySelector('a').onclick=done;
  timer=setTimeout(done,9000);
}

/* 1. five quick taps on the logo */
var taps=[];
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.brand');if(!b)return;
  var now=Date.now();taps=taps.filter(function(t){return now-t<3000});taps.push(now);
  if(taps.length>=5){taps=[];mark('logo');
    toast({en:'Test, one, two… is this thing on?',fr:'Un, deux, un, deux… il marche, ce micro ?'},{en:'Step inside',fr:'Entrer dans la cabine'},'#/booth')}
});

/* 2. funny lines: while loading, and on lost pages */
var LOAD=[
 ['Consulting the dictionary, again…','On consulte le dictionnaire, encore…'],
 ['Looking for the mot juste…','À la recherche du mot juste…'],
 ['Arguing about a comma…','Débat houleux autour d’une virgule…'],
 ['Faithful or free? Checking…','Fidèle ou libre ? On vérifie…'],
 ['Asking the speaker to slow down…','On demande à l’orateur de ralentir…'],
 ['Translating the untranslatable…','Traduction de l’intraduisible en cours…'],
 ['Fetching the interpreter’s coffee…','On va chercher le café de l’interprète…'],
 ['Mind the false friends…','Attention aux faux amis…']];
var LOST=[
 ['This page got lost in translation.','Cette page s’est perdue en traduction.'],
 ['No equivalent found for this page.','Aucun équivalent trouvé pour cette page.'],
 ['Translator’s note: this page was never here.','Note du traducteur : cette page n’a jamais existé.'],
 ['Page not found. Let’s call it an untranslatable.','Page introuvable. Disons que c’est un intraduisible.']];
(function(){var a=document.getElementById('app');
  if(a&&a.firstChild&&a.firstChild.nodeType===3&&/^Consulting/.test(a.firstChild.data))
    a.firstChild.data=pick(LOAD)[lg()==='fr'?1:0]})();

/* 3. two days a year the site says hello */
setTimeout(function(){
  var d=new Date(),m=d.getMonth()+1,day=d.getDate(),tag=d.getFullYear()+'-'+m+'-'+day;
  var msg=m===9&&day===30?{en:'Happy International Translation Day! A toast to Saint Jerome, patron of translators.',fr:'Bonne Journée internationale de la traduction ! Un toast à saint Jérôme, patron des traducteurs.'}
   :m===12&&day===18?{en:'Happy World Arabic Language Day! اليوم العالمي للغة العربية',fr:'Bonne Journée mondiale de la langue arabe ! اليوم العالمي للغة العربية'}:null;
  if(!msg||get('eggs-day')===tag)return;put('eggs-day',tag);
  toast(msg,m===12?{en:'See the words',fr:'Voir les mots'}:null,'#/words');
},1500);

/* 4. a note for the curious in the console */
try{console.log('%cThe Booth','font:700 16px Georgia','\nTest, one, two… if you can read this, you are probably a developer. Try tapping the logo.')}catch(e){}

window.Eggs={mark:mark,found:found,toast:toast,
  lost:function(){mark('lost');return pick(LOST)[lg()==='fr'?1:0]}};

/* The secret page: #/booth */
var GLOSS=[
 ['Simultaneous, adj.','A few seconds late, technically. On time, spiritually.','Simultanée, adj.','Quelques secondes de retard, techniquement. À l’heure, spirituellement.'],
 ['Mot juste, n.','The word that arrives exactly one minute after the sentence ends.','Mot juste, n.','Le mot qui arrive exactement une minute après la fin de la phrase.'],
 ['Faithful, adj.','Said of any translation nobody has compared with the original.','Fidèle, adj.','Se dit de toute traduction que personne n’a comparée à l’original.'],
 ['Translator’s note, n.','A dignified way of saying “I tried”.','Note du traducteur, n.','Une façon digne de dire « j’ai essayé ».'],
 ['Untranslatable, adj.','Translated anyway, in three paragraphs.','Intraduisible, adj.','Traduit quand même, en trois paragraphes.'],
 ['Deadline, n.','The only source text that is never ambiguous.','Date limite, n.','Le seul texte source qui ne prête jamais à confusion.'],
 ['Mute button, n.','The most important piece of equipment in the booth.','Bouton muet, n.','L’équipement le plus important de la cabine.'],
 ['Consecutive, adj.','Note-taking in a private script that only you, and only today, can read.','Consécutive, adj.','Prise de notes dans une écriture privée que vous seul, et seulement aujourd’hui, savez lire.']];
window.Booth=function(app){
  mark('booth');
  var n=found().length;
  app.innerHTML='<div class="bo"><a class="back" href="#/">‹ Home</a>'
   +'<p class="bo-air"><span aria-hidden="true">●</span> '+bi('On air','À l’antenne')+'</p>'
   +'<h1>Inside the booth</h1>'
   +'<p class="lede">'+bi('You found it. Interpreters call this the place where nobody can see you panic.','Vous l’avez trouvée. Les interprètes l’appellent l’endroit où personne ne vous voit paniquer.')+'</p>'
   +'<h2>'+bi('The interpreter’s glossary of lies','Le glossaire mensonger de l’interprète')+'</h2>'
   +'<dl class="bo-list">'+GLOSS.map(function(g){return '<div class="bo-e"><dt>'+bi(g[0],g[2])+'</dt><dd>'+bi(g[1],g[3])+'</dd></div>'}).join('')+'</dl>'
   +'<p class="bo-cnt">'+bi('Secrets found: '+n+' of '+TOTAL,'Secrets trouvés : '+n+' sur '+TOTAL)+'</p>'
   +'<p class="bo-hint">'+bi('Hints: a logo with little patience. A word that knows its family. A page that is not there.','Indices : un logo qui manque de patience. Un mot qui connaît sa famille. Une page qui n’existe pas.')+'</p></div>';
};
})();
