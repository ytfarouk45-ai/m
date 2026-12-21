// Bouton de langue FR / EN. Pour ajouter un texte : "français":"english"
(function(){
var T={
"Barman professionnel & formateur. Cocktails, coffee art, pâtisserie.":"Professional bartender & trainer. Cocktails, coffee art, pastry.",
"Parcours":"Journey","Cappuccino, latte art, la précision du geste.":"Cappuccino, latte art, precision in every move.",
"Mixologie & Cocktails":"Mixology & Cocktails","Des cocktails créatifs, équilibrés et soigneusement dressés.":"Creative, balanced and carefully presented cocktails.",
"Pâtisserie & Formations":"Pastry & Training","Desserts, viennoiserie, et transmission du savoir-faire.":"Desserts, baked goods, and passing on the craft.",
"Viennoiserie":"Baked goods","Formations":"Training","Pâtisserie":"Pastry","Réalisations":"Creations",
"Brunch & petit-déjeuner":"Brunch & breakfast","Fruits frais, café et jus d’orange":"Fresh fruit, coffee and orange juice",
"Petit-déjeuner":"Breakfast","Pain complet, œufs, fruits secs & jus frais":"Wholemeal bread, eggs, dried fruit & fresh juice",
"Viennoiserie salée, œufs brouillés & sauce hollandaise":"Savoury pastry, scrambled eggs & hollandaise sauce",
"La précision du geste":"Precision in every move","Dessert à l’assiette":"Plated dessert","Glace, fruits rôtis & feuille de menthe":"Ice cream, roasted fruit & a mint leaf",
"Pizza au chocolat":"Chocolate pizza","Pâte dorée et chocolat fondant":"Golden crust and melting chocolate",
"Crêpe au chocolat":"Chocolate crêpe","Généreuse et gourmande":"Rich and indulgent","Sélection de thés":"Tea selection",
"Affiche : cocktails, cappuccino, desserts, formations":"Poster: cocktails, cappuccino, desserts, training",
"VOIR SUR INSTAGRAM ↗":"VIEW ON INSTAGRAM ↗","Cocktail signature":"Signature cocktail","Rouge, orange & menthe fraîche":"Red, orange & fresh mint",
"Petit-déjeuner équilibré":"Balanced breakfast","Œufs, pain complet, fruits secs & noix":"Eggs, wholemeal bread, dried fruit & nuts",
"Certificat de formation":"Training certificate","Formation réussie":"Training completed","Certificat remis par MR BARISTA":"Certificate awarded by MR BARISTA",
"Une formation ? Un événement ?":"Training? An event?","Écrivez-moi sur Instagram, on en parle.":"Message me on Instagram and let’s talk.",
"Me contacter":"Contact me","abonnés":"followers","publications":"posts","spécialités":"specialties","RÉALISÉ PAR":"MADE BY"
};
var lang='fr',src=new WeakMap();
try{lang=localStorage.lang||'fr'}catch(e){}
function norm(s){return s.replace(/\s+/g,' ').trim()}
function tr(node,key,val,set){
  var m=src.get(node)||{};src.set(node,m);
  if(!m[key]||(val!==m[key].fr&&val!==m[key].out))m[key]={fr:val};
  var o=m[key],k=norm(o.fr);
  o.out=lang==='en'&&T[k]?o.fr.replace(o.fr.trim(),function(){return T[k]}):o.fr;
  if(o.out!==val)set(o.out);
}
var btn=document.createElement('button');btn.id='lang';btn.type='button';
var st=document.createElement('style');
st.textContent='#lang{position:fixed;top:calc(env(safe-area-inset-top,0px) + 14px);left:5vw;z-index:60;padding:9px 14px;border:1px solid #2c1d1433;border-radius:99px;background:#f6f1e9ee;color:#2c1d14;font:600 12px Inter,system-ui,sans-serif;letter-spacing:.08em;cursor:pointer}';
function apply(){
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){if(n.parentNode===btn||/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;
    (function(n){tr(n,'t',n.nodeValue,function(v){n.nodeValue=v})})(n)}
  document.querySelectorAll('img[alt]').forEach(function(i){tr(i,'alt',i.alt,function(v){i.alt=v})});
  document.documentElement.lang=lang;
  btn.textContent=lang==='fr'?'EN':'FR';
  btn.setAttribute('aria-label',lang==='fr'?'Switch to English':'Passer en français');
}
btn.onclick=function(){lang=lang==='fr'?'en':'fr';try{localStorage.lang=lang}catch(e){}apply()};
document.head.appendChild(st);document.body.appendChild(btn);
apply();
// le contenu peut être remplacé après chargement (Supabase)
new MutationObserver(apply).observe(document.getElementById('root'),{childList:true,subtree:true});
})();
