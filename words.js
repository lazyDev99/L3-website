/* Words that traveled: Arabic words that live on in French and English.
   Data + page renderer. Each card carries an honesty stamp: ok / part / deb. */
(function(){
'use strict';
var LN={ar:['Arabic','arabe'],fa:['Persian','persan'],tr:['Ottoman Turkish','turc ottoman'],it:['Italian','italien'],es:['Spanish','espagnol'],ml:['Medieval Latin','latin médiéval'],fro:['Old French','ancien français'],fr:['French','français']};
var TAG={ok:['Well documented','Bien documenté'],part:['Partly debated','En partie débattu'],deb:['Debated','Débattu']};

var WORDS=window.WORDS=[
{id:'algebre',ar:'الجَبْر',tr:'al-jabr',fr:'algèbre',en:'algebra',tag:'ok',
 route:[['ar','al-jabr'],['ml','algebra'],['fr','algèbre']],
 s:['From the title of a book by al-Khwārizmī (around 820) about restoring and balancing equations. Al-jabr means “the reunion of broken parts”, which is why Spanish once called a bone-setter an algebrista.',
    'Du titre d’un livre d’al-Khwārizmī (vers 820) sur la restauration et l’équilibre des équations. Al-jabr signifie « la réunion des parties brisées », d’où l’espagnol algebrista pour un rebouteux.'],
 root:['Same root, j-b-r: to set right, to restore, to compel. A bone that gets set is jabr too.','Même racine, j-b-r : remettre en place, restaurer, contraindre. Un os remis en place, c’est aussi du jabr.']},
{id:'chiffre',ar:'صِفْر',tr:'ṣifr',fr:'chiffre',en:'cipher · zero',tag:'ok',
 route:[['ar','ṣifr'],['ml','cifra'],['fr','chiffre']],
 s:['Ṣifr means “empty”: the Arabic name for zero, generally taken to translate Sanskrit śūnya. French used chiffre for zero first, then for any digit. English borrowed it twice: as cipher and, by another road, as zero.',
    'Ṣifr signifie « vide » : le nom arabe du zéro, généralement vu comme la traduction du sanskrit śūnya. Le français a d’abord dit chiffre pour zéro, puis pour tout chiffre. L’anglais l’a emprunté deux fois : cipher, et zero par un autre chemin.'],
 root:['Ṣ-f-r is the root of “empty”. So the word for zero is, literally, the word for nothing.','Ṣ-f-r, c’est la racine de « vide ». Le mot pour zéro est donc, à la lettre, le mot pour rien.']},
{id:'cafe',ar:'قَهْوَة',tr:'qahwa',fr:'café',en:'coffee',tag:'part',
 route:[['ar','qahwa'],['tr','kahve'],['it','caffè'],['fr','café']],
 s:['Qahwa became Ottoman kahve, then Italian caffè, then café. English took a side road through Dutch koffie, which is why it says coffee and not café.',
    'Qahwa est devenu kahve en turc ottoman, puis caffè en italien, puis café. L’anglais a pris un chemin de traverse par le néerlandais koffie, d’où coffee et non café.'],
 n:['The route is well documented. The Arabic word’s own origin is not: some link it to an old word for wine, others to Kaffa, the Ethiopian region where the plant grows.',
    'Le trajet est bien documenté, pas l’origine du mot arabe lui-même : certains le rattachent à un ancien mot pour le vin, d’autres à Kaffa, la région d’Éthiopie où pousse la plante.']},
{id:'sirop',ar:'شَرَاب',tr:'sharāb',fr:'sirop',en:'syrup',tag:'ok',
 route:[['ar','sharāb'],['ml','sirupus'],['fr','sirop']],
 s:['Sharāb simply means “a drink”. Medieval Latin turned it into sirupus, which gave sirop and syrup.',
    'Sharāb veut simplement dire « boisson ». Le latin médiéval en a fait sirupus, d’où sirop et syrup.'],
 root:['Same root, sh-r-b (“to drink”): sherbet and sorbet arrived through Turkish and Persian, and shrub, an old fruit cordial, carries it too.','Même racine, ch-r-b (« boire ») : sherbet et sorbet sont arrivés par le turc et le persan, et le shrub, un vieux sirop de fruits anglais, la porte aussi.']},
{id:'algorithme',ar:'الخَوَارِزْمِيّ',tr:'al-Khwārizmī',fr:'algorithme',en:'algorithm',tag:'ok',
 lab:['A person who became a word','Une personne devenue un mot'],
 route:[['ar','al-Khwārizmī'],['ml','Algoritmi'],['fr','algorithme']],
 s:['The same mathematician as algebra. “Al-Khwārizmī” just means “from Khwarezm”, and his Latinised name, Algoritmi, came to mean any step-by-step method.',
    'Le même mathématicien qu’algèbre. « Al-Khwārizmī » veut simplement dire « originaire de Khwarezm », et son nom latinisé, Algoritmi, a fini par désigner toute méthode pas à pas.']},
{id:'alcool',ar:'الكُحْل',tr:'al-kuḥl',fr:'alcool',en:'alcohol',tag:'ok',
 route:[['ar','al-kuḥl'],['ml','alcohol'],['fr','alcool']],
 s:['Al-kuḥl was kohl, a fine powder used as eye makeup. Alchemists stretched it to any fine powder, then to the “essence” distilled from wine, and finally to the drink itself.',
    'Al-kuḥl, c’était le khôl, une poudre fine pour les yeux. Les alchimistes l’ont étendu à toute poudre fine, puis à l’« essence » distillée du vin, et enfin à la boisson elle-même.']},
{id:'zenith',ar:'سَمْت الرَّأْس',tr:'samt ar-raʾs',fr:'zénith',en:'zenith',tag:'part',
 route:[['ar','samt ar-raʾs'],['ml','cenit'],['fr','zénith']],
 s:['“The path above the head”. Medieval scribes kept only samt and, so the usual story goes, misread its m as ni: a typo became the highest point in the sky.',
    '« Le chemin au-dessus de la tête ». Les copistes médiévaux n’ont gardé que samt et, selon l’explication habituelle, ont lu son m comme ni : une coquille est devenue le point le plus haut du ciel.'],
 n:['The misreading is the standard explanation in dictionaries, but it is inferred from the spelling. Nobody has the scribe’s page.',
    'La mauvaise lecture est l’explication habituelle des dictionnaires, mais elle se déduit de l’orthographe : personne n’a la page du copiste.'],
 root:['Samt also gives azimut. Its opposite, nadir, comes from a different word: naẓīr, “opposite”.','Samt a aussi donné azimut. Son contraire, nadir, vient d’un autre mot : naẓīr, « opposé ».']},
{id:'azimut',ar:'السُّمُوت',tr:'as-sumūt',fr:'azimut',en:'azimuth',tag:'ok',
 route:[['ar','as-sumūt'],['ml','azimut'],['fr','azimut']],
 s:['The plural of samt, “paths”, with the article attached. Same family as zénith, but this one crossed over without a typo.',
    'Le pluriel de samt, « chemins », avec l’article collé. Même famille que zénith, mais celui-ci a voyagé sans coquille.']},
{id:'orange',ar:'نَارَنْج',tr:'nāranj',fr:'orange',en:'orange',tag:'part',
 route:[['ar','nāranj'],['it','arancia'],['fro','orenge'],['fr','orange']],
 s:['Nāranj was the bitter orange, itself passed on from Persian and Sanskrit. On its way into the Romance languages the n- slipped away: une narange was heard as une arange.',
    'Nāranj désignait l’orange amère, héritée du persan et du sanskrit. En entrant dans les langues romanes, le n- s’est échappé : une narange s’est entendu comme une arange.'],
 n:['The lost n- is the usual explanation, a classic mis-split of the article. The pull of or, “gold”, and of the town of Orange are only guesses.',
    'Le n- perdu est l’explication habituelle, un découpage erroné de l’article. L’attraction de or et de la ville d’Orange n’est qu’une hypothèse.']},
{id:'sucre',ar:'سُكَّر',tr:'sukkar',fr:'sucre',en:'sugar',tag:'ok',
 route:[['ar','sukkar'],['ml','succarum'],['fr','sucre']],
 s:['The word followed the crop: Sanskrit śarkarā, Persian shakar, Arabic sukkar, Medieval Latin succarum. Sucre and sugar are its grandchildren.',
    'Le mot a suivi la culture : sanskrit śarkarā, persan shakar, arabe sukkar, latin médiéval succarum. Sucre et sugar en sont les petits-enfants.']},
{id:'safran',ar:'زَعْفَرَان',tr:'zaʿfarān',fr:'safran',en:'saffron',tag:'ok',
 route:[['ar','zaʿfarān'],['ml','safranum'],['fr','safran']],
 s:['The priciest spice in the world kept its Arabic name and lost its heavy z-. Medieval Latin safranum gave safran, and saffron on the English side.',
    'L’épice la plus chère du monde a gardé son nom arabe en perdant son z- lourd. Le latin médiéval safranum a donné safran, et saffron côté anglais.']},
{id:'magasin',ar:'مَخَازِن',tr:'makhāzin',fr:'magasin',en:'magazine',tag:'ok',
 lab:['Plural of makhzan, “storehouse”','Pluriel de makhzan, « entrepôt »'],
 route:[['ar','makhāzin'],['it','magazzino'],['fr','magasin']],
 s:['Makhāzin means “storehouses”, and a magasin is still where things are stored for sale. English sent magazine on a tour: a store of goods, then of ammunition, then of information, hence the printed kind.',
    'Makhāzin signifie « entrepôts », et un magasin est toujours l’endroit où l’on entrepose pour vendre. L’anglais a fait faire un tour à magazine : réserve de marchandises, de munitions, puis d’informations, d’où la revue.'],
 root:['Makhzan lives on in Morocco as al-Makhzen, the traditional word for the state.','Makhzan survit au Maroc dans al-Makhzen, le mot traditionnel pour désigner l’État.']},
{id:'matelas',ar:'مَطْرَح',tr:'maṭraḥ',fr:'matelas',en:'mattress',tag:'ok',
 route:[['ar','maṭraḥ'],['it','materasso'],['fr','matelas']],
 s:['Maṭraḥ means “a place where something is thrown”: the cushion you toss on the floor to sleep on. Italian made it materasso; matelas and mattress followed.',
    'Maṭraḥ désigne « l’endroit où l’on jette quelque chose » : le coussin qu’on lance par terre pour dormir. L’italien en a fait materasso ; matelas et mattress ont suivi.']},
{id:'douane',ar:'دِيوَان',tr:'dīwān',fr:'douane',en:'customs',tag:'ok',
 route:[['fa','dīvān'],['ar','dīwān'],['ml','doana'],['fr','douane']],
 s:['A dīwān was a government office, a word Arabic had borrowed from Persian. Medieval Sicily turned it into doana, “customs house”, and Italian dogana and French douane followed. It even came home: Algerian Arabic says ad-dīwāna for customs.',
    'Un dīwān était un bureau d’État, mot que l’arabe avait emprunté au persan. La Sicile médiévale en a fait doana, « douane », puis l’italien dogana et le français douane. Il est même revenu au pays : l’arabe algérien dit ad-dīwāna.'],
 root:['One word, three lives: customs, the cushioned seat of the council room (divan), and a collection of poems (dīwān).','Un mot, trois vies : la douane, le siège rembourré de la salle du conseil (divan) et le recueil de poèmes (dīwān).']},
{id:'echec',ar:'شَاه',tr:'shāh',fr:'échec',en:'check · chess',tag:'part',
 lab:['Persian for “king”, carried by Arabic','Persan pour « roi », transmis par l’arabe'],
 route:[['fa','shāh'],['ar','shāh māt'],['ml','scaccus'],['fr','échec']],
 s:['The game is Persian: shāh means “king”. Arabic carried the cry shāh māt west, where it became échec et mat; the game itself turned into les échecs, and chess in English.',
    'Le jeu est persan : shāh veut dire « roi ». L’arabe a porté le cri shāh māt vers l’ouest, où il est devenu échec et mat ; le jeu lui-même est devenu les échecs, et chess en anglais.'],
 n:['Dictionaries often translate māt as “dead”, but some scholars read the Persian word as “helpless” or “defeated”: the king is stuck, not killed.',
    'Les dictionnaires traduisent souvent māt par « mort », mais certains spécialistes lisent le mot persan comme « impuissant » ou « vaincu » : le roi est bloqué, pas tué.']},
{id:'hasard',ar:'الزَّهْر',tr:'az-zahr',fr:'hasard',en:'hazard',tag:'deb',
 route:[['ar','az-zahr'],['es','azar'],['fro','hasart'],['fr','hasard']],
 s:['Az-zahr is said to mean “the dice”. Through Spanish azar it became hasart, a medieval dice game, and then every kind of chance. English kept hazard for the danger.',
    'Az-zahr serait « les dés ». Par l’espagnol azar, il est devenu hasart, un jeu de dés médiéval, puis toute forme de chance. L’anglais a gardé hazard pour le danger.'],
 n:['An Arabic source is widely agreed, but zahr as “die” is missing from classical Arabic dictionaries, so some scholars prefer yasara, “to play dice”.',
    'Une origine arabe fait largement consensus, mais zahr au sens de « dé » est absent des dictionnaires d’arabe classique ; certains préfèrent donc yasara, « jouer aux dés ».']}
];

function h(s){return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;')}
function bi(a,b){return '<span class="bi-en">'+a+'</span><span class="bi-fr" lang="fr">'+b+'</span>'}

function card(w){
  var t=TAG[w.tag];
  var route=w.route.map(function(r){var n=LN[r[0]];
    return '<li><span class="wt-c"><b>'+bi(n[0],n[1])+'</b>'+h(r[1])+'</span></li>'}).join('');
  return '<li class="wt-card" id="w-'+w.id+'">'
   +'<div class="wt-stub"><span class="wt-ar" lang="ar" dir="rtl">'+w.ar+'</span><span class="wt-tr">'+h(w.tr)+'</span>'
   +(w.lab?'<span class="wt-lab">'+bi(w.lab[0],w.lab[1])+'</span>':'')+'</div>'
   +'<div class="wt-body">'
   +'<p class="wt-forms"><span lang="fr"><small>FR</small>'+h(w.fr)+'</span><span lang="en"><small>EN</small>'+h(w.en)+'</span></p>'
   +'<ol class="wt-route">'+route+'</ol>'
   +'<p class="wt-story">'+bi(h(w.s[0]),h(w.s[1]))+'</p>'
   +'<p class="wt-note"><span class="wt-stamp '+w.tag+'">'+bi(t[0],t[1])+'</span>'+(w.n?'<span>'+bi(h(w.n[0]),h(w.n[1]))+'</span>':'')+'</p>'
   +(w.root?'<p class="wt-root" hidden><strong>'+bi('Family secret','Secret de famille')+'.</strong> '+bi(h(w.root[0]),h(w.root[1]))+'</p>':'')
   +'</div></li>';
}

window.Words=function(app){
  app.innerHTML='<div class="wt"><a class="back" href="#/">‹ Home</a>'
   +'<p class="wt-kick">'+bi('Boarding now','Embarquement immédiat')+'</p>'
   +'<h1>Words that traveled</h1>'
   +'<p class="lede">'+bi('Arabic words that settled into French and English, and the roads they took to get there. Pack light: some of these have been traveling for a thousand years.',
      'Des mots arabes installés en français et en anglais, et les routes qu’ils ont prises pour y arriver. Voyagez léger : certains voyagent depuis mille ans.')+'</p>'
   +'<ul class="wt-key" aria-label="'+'Legend'+'">'
   +['ok','part','deb'].map(function(k){var d={ok:['Dictionaries agree on the route.','Les dictionnaires s’accordent sur le trajet.'],part:['The route is clear, but one link is not.','Le trajet est clair, mais un maillon ne l’est pas.'],deb:['Experts disagree. The card says so.','Les spécialistes ne sont pas d’accord. La carte le dit.']}[k];
      return '<li><span class="wt-stamp '+k+'">'+bi(TAG[k][0],TAG[k][1])+'</span><span>'+bi(d[0],d[1])+'</span></li>'}).join('')
   +'</ul>'
   +'<ol class="wt-list">'+WORDS.map(card).join('')+'</ol>'
   +'<p class="wt-src">'+bi('Etymology is detective work. Main references: Dictionnaire de l’Académie française, Larousse, Merriam-Webster, Wiktionary and the Online Etymology Dictionary. Found a better source? Tell me on the <a href="#/feedback">Feedback page</a>.',
      'L’étymologie est un travail d’enquête. Références principales : Dictionnaire de l’Académie française, Larousse, Merriam-Webster, Wiktionnaire et Online Etymology Dictionary. Une meilleure source ? Dites-le-moi sur la <a href="#/feedback">page de retours</a>.')+'</p></div>';
  var last=null,n=0,t0=0;
  app.onclick=function(e){
    var s=e.target.closest&&e.target.closest('.wt-stub');if(!s)return;
    var now=Date.now();if(s!==last||now-t0>2000)n=0;
    last=s;t0=now;n++;
    if(n>=3){n=0;var r=s.parentNode.querySelector('.wt-root');
      if(r&&r.hidden){r.hidden=false;if(window.Eggs)Eggs.mark('root')}}
  };
};
})();
