// Bouton de langue FR / EN. Pour ajouter un texte : "français":"english"
(function(){
var T={
"Merci !":"Thank you!","Votre avis sera publié après validation.":"Your review will appear after approval.","Fermer":"Close","Ajouter un avis":"Add a review",
"Tout":"All","Café":"Coffee","Desserts & plats":"Desserts & food","Avis clients":"Customer reviews","Envoyer mon avis":"Send my review","Choisissez une note.":"Choose a rating.","Merci ! Votre avis sera publié après validation.":"Thank you! Your review will appear after approval.","Envoi impossible. Réessayez plus tard.":"Could not send. Please try again later.",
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
"Me contacter":"Contact me","abonnés":"followers","publications":"posts","spécialités":"specialties","RÉALISÉ PAR":"MADE BY",
"Langue : haut gauche":"Language: top left","Langue : haut centre":"Language: top centre","Langue : bas gauche":"Language: bottom left","Langue : bas droite":"Language: bottom right","📱 Mobile":"📱 Mobile","🖥 Ordinateur":"🖥 Desktop",
"Administration":"Administration","Se connecter":"Sign in","◧ Statistiques":"◧ Statistics","✎ Design du site":"✎ Site design","↗ Voir le site":"↗ View site","Déconnexion":"Log out","Tableau de bord":"Dashboard","24 heures":"24 hours","7 jours":"7 days","30 jours":"30 days","Tout":"All","Publier":"Publish","Enregistrer le brouillon":"Save draft","Annuler":"Undo","Version précédente":"Previous version","Police":"Font","Lien":"Link","Image / vidéo":"Image / video","Portrait :":"Portrait:","Appliquer portrait":"Apply portrait","Masquer portrait":"Hide portrait","⬆ Sélectionner le bloc":"⬆ Select block","+ Image / vidéo":"+ Image / video","+ Carte":"+ Card","+ Texte":"+ Text","+ Section":"+ Section","Section ↑":"Section ↑","Section ↓":"Section ↓","Supprimer l’élément":"Delete element","Supprimer la section":"Delete section","Couleurs du site :":"Site colours:","Visites":"Visits","Visiteurs uniques":"Unique visitors","Clics":"Clicks","Jours actifs":"Active days","Visites par jour":"Visits per day","Clics pour 100 visites":"Clicks per 100 visits","Les éléments les plus cliqués":"Most clicked items","Aucune donnée":"No data","Aucun clic pour le moment":"No clicks yet","✕ Fermer":"✕ Close","Vidéo":"Video","Bouton / lien":"Button / link","Carte":"Card","Élément":"Element","Remplacer par une image / vidéo":"Replace with image / video","Mettre une image / vidéo ici":"Put an image / video here","Largeur (%)":"Width (%)","Titre":"Title","Texte du bouton":"Button text","Texte":"Text","Lien (https://…)":"Link (https://…)","Taille du texte":"Text size","Couleur du texte":"Text colour","Supprimer":"Delete","Annuler la dernière modification":"Undo last change","Brouillon enregistré":"Draft saved","Publié. Actualisez le site pour voir.":"Published. Refresh the site to see it.","Pas encore de version précédente":"No previous version yet"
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
st.textContent='#lang{position:fixed;z-index:60;margin:0;padding:2px 5px;border:0;border-radius:99px;background:#f6f1e9b3;color:#2c1d14;font:600 9px/12px Inter,system-ui,sans-serif;cursor:pointer}#lang::after{content:"";position:absolute;inset:-8px}';
var POS={tl:{top:1,left:1},tc:{top:1,center:1},bl:{bottom:1,left:1},br:{bottom:1,right:1}};
function place(){
  if(document.querySelector('aside'))return;
  var p=POS[getComputedStyle(document.documentElement).getPropertyValue('--lang-pos').trim()]||POS.tl,s=btn.style;
  s.top=p.top?'calc(env(safe-area-inset-top,0px) + 4px)':'auto';
  s.bottom=p.bottom?'calc(env(safe-area-inset-bottom,0px) + 4px)':'auto';
  s.left=p.left?'4px':p.center?'50%':'auto';
  s.right=p.right?'4px':'auto';
  s.transform=p.center?'translateX(-50%)':'none';
}
function apply(){
  place();
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),n;
  while((n=w.nextNode())){if(n.parentNode===btn||/^(SCRIPT|STYLE)$/.test(n.parentNode.nodeName))continue;
    (function(n){tr(n,'t',n.nodeValue,function(v){n.nodeValue=v})})(n)}
  document.querySelectorAll('img[alt]').forEach(function(i){tr(i,'alt',i.alt,function(v){i.alt=v})});
  document.documentElement.lang=lang;
  var label=lang==='fr'?'EN':'FR';if(btn.textContent!==label)btn.textContent=label;
  btn.setAttribute('aria-label',lang==='fr'?'Switch to English':'Passer en français');
}
btn.onclick=function(){lang=lang==='fr'?'en':'fr';try{localStorage.lang=lang}catch(e){}apply()};
var side=document.querySelector('aside');
if(side)side.insertBefore(btn,side.querySelector('[data-a=logout]'));else{document.head.appendChild(st);document.body.appendChild(btn)}
apply();
// le contenu peut être remplacé après chargement (Supabase)
new MutationObserver(apply).observe(document.getElementById('root')||document.body,{childList:true,subtree:true});
})();
