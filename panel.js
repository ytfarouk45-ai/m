// Panneau latéral : s'ouvre quand on touche un élément
(function(){
  var P=document.createElement('div');P.id='panel';P.hidden=true;document.body.append(P);
  var st=document.createElement('style');
  st.textContent='#panel{position:fixed;top:0;right:0;bottom:0;width:340px;z-index:8;overflow:auto;padding:18px;background:#230c1e;border-left:1px solid #ffffff22;box-shadow:-20px 0 50px #0008;display:flex;flex-direction:column;gap:10px}#panel label{font-size:12px;color:#c9a9c0;display:grid;gap:5px}#panel input,#panel textarea{width:100%;font:inherit;color:#f7e9f3;background:#ffffff12;border:1px solid #ffffff22;border-radius:12px;padding:10px}#panel textarea{min-height:80px}#panel input[type=color]{height:42px;padding:4px}#panel .pv{width:100%;max-height:220px;object-fit:contain;border-radius:12px;background:#0006}#panel>*{flex:none}@media(max-width:760px){#panel{width:100%;border:0}}';
  document.head.append(st);
  function el(tag,props){var e=document.createElement(tag);for(var k in props)e[k]=props[k];P.append(e);return e}
  function btn(t,fn,cls){el('button',{textContent:t,onclick:fn,className:cls||''})}
  function field(name,value,set,type){
    var l=el('label',{textContent:name}),i=document.createElement(type=='area'?'textarea':'input');
    if(type&&type!='area')i.type=type;i.value=value||'';
    i.onfocus=snap;i.oninput=function(){set(i.value);dirty=true};l.append(i);
  }
  function setLines(e,v){e.textContent='';v.split('\n').forEach(function(t,k){if(k)e.append(D.createElement('br'));e.append(t)})}
  function getLines(e){return Array.from(e.childNodes).map(function(n){return n.nodeName=='BR'?'\n':n.textContent}).join('')}
  function hex(c){var m=c.match(/\d+/g)||[0,0,0];return '#'+m.slice(0,3).map(function(x){return (+x).toString(16).padStart(2,'0')}).join('')}
  function open(){
    var s=sel;P.innerHTML='';P.hidden=false;
    btn('✕ Fermer',function(){clear()},'pri');
    var media=isMedia(s)?s:null,card=s.closest('.card'),link=s.closest('a'),chip=s.closest('.tech i,.step');
    el('h3',{textContent:media?(media.tagName=='VIDEO'?'Vidéo':'Image'):link?'Bouton / lien':card?'Carte':'Élément'});
    if(media){
      var src=media.tagName=='DIV'?media.style.backgroundImage.replace(/^url\(["']?|["']?\)$/g,''):media.getAttribute('src');
      var pv=el(media.tagName=='VIDEO'?'video':'img',{className:'pv'});pv.src=src;if(media.tagName=='VIDEO'){pv.controls=true;pv.muted=true}
      btn('Remplacer par une image / vidéo',function(){act.media()});
      if(media.tagName!='DIV')field('Largeur (%)',parseInt(media.style.width)||100,function(v){media.style.width=v+'%'},'range');
    }else btn('Mettre une image / vidéo ici',function(){act.media()});
    if(card){
      var box=card.lastElementChild;
      [['h3','Titre'],['p','Description']].forEach(function(x){
        var e=box.querySelector(x[0]);
        field(x[1],e?e.textContent:'',function(v){if(!e){e=D.createElement(x[0]);box.append(e)}e.textContent=v},x[0]=='p'?'area':'')});
    }
    if(chip&&chip.matches('.step'))[['b','Titre'],['span','Description']].forEach(function(x){var e=chip.querySelector(x[0]);if(e)field(x[1],e.textContent,function(v){e.textContent=v},'area')});
    else if(chip){var t=Array.from(chip.childNodes).find(function(n){return n.nodeType==3});field('Texte du bouton',t?t.textContent:'',function(v){if(!t){t=D.createTextNode('');chip.append(t)}t.textContent=v})}
    var simple=!media&&!card&&!chip&&s.textContent.trim()&&Array.from(s.children).every(function(c){return c.tagName=='BR'});
    if(simple)field('Texte',getLines(s),function(v){setLines(s,v)},'area');
    if(link)field('Lien (https://…)',link.getAttribute('href'),function(v){if(/^(https?:|mailto:|tel:|#)/.test(v))link.setAttribute('href',v)});
    if(!media){
      var cs=f.contentWindow.getComputedStyle(s);
      field('Taille du texte',parseInt(cs.fontSize),function(v){if(v>7)s.style.fontSize=v+'px'},'number');
      field('Couleur du texte',hex(cs.color),function(v){s.style.color=v;s.style.webkitTextFillColor=v},'color');
    }
    btn('⬆ Sélectionner le bloc',function(){act.parent()});
    btn('Supprimer',function(){act.del()});
    btn('Annuler la dernière modification',function(){act.undo()});
  }
  var p0=pick,c0=clear;
  clear=function(){c0();P.hidden=true};
  pick=function(t){
    var before=sel;p0(t);
    if(!sel||(sel===before&&!P.hidden))return;
    if(innerWidth<=760){sel.removeAttribute('contenteditable');sel.blur&&sel.blur()}
    open();
  };
})();
