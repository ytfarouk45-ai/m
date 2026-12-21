var $=function(i){return document.getElementById(i)},db=supabase.createClient(CFG.url,CFG.key);
var f=$('f'),D,R,sel,hist=[],dirty=false,base,vars={},loaded=false,T;
function say(t){$('msg').textContent=t;$('msg').hidden=false;clearTimeout(T);T=setTimeout(function(){$('msg').hidden=true},4000)}
function ok(r){if(r.error){say('Erreur : '+r.error.message);throw r.error}return r.data}
function show(){$('login').hidden=true;document.querySelector('aside').hidden=document.querySelector('main').hidden=false;stats()}
db.auth.getSession().then(function(r){if(r.data.session)show()});
$('go').onclick=async function(){ok(await db.auth.signInWithPassword({email:$('em').value,password:$('pw').value}));show()};
async function stats(){
  var s=ok(await db.rpc('stats',{days:+$('days').value})),o=$('out');
  var d=s.daily.slice().reverse(),max=Math.max.apply(null,[1].concat(d.map(function(r){return r.n}))),rate=s.visits?Math.round(s.clicks/s.visits*100):0;
  var pts=d.map(function(r,i){return (d.length>1?i/(d.length-1)*600:300)+','+(160-r.n/max*140)});if(pts.length==1)pts=['0,'+pts[0].split(',')[1],'600,'+pts[0].split(',')[1]];
  o.innerHTML='<div class="grid">'+[['Visites',s.visits],['Visiteurs uniques',s.unique],['Clics',s.clicks],['Jours actifs',d.length]].map(function(x){return '<div class="box"><h3>'+x[0]+'</h3><b>'+(+x[1])+'</b></div>'}).join('')+'</div><div class="two"><div class="box"><h3>Visites par jour</h3>'+(pts.length?'<svg viewBox="0 0 600 170" preserveAspectRatio="none"><polygon fill="#f08ad033" points="0,170 '+pts.join(' ')+' 600,170"/><polyline fill="none" stroke="#f08ad0" stroke-width="3" points="'+pts.join(' ')+'"/></svg>':'Aucune donnée')+'</div><div class="box gauge"><h3>Clics pour 100 visites</h3><svg viewBox="0 0 120 70"><path d="M10 62A50 50 0 0 1 110 62" fill="none" stroke="#ffffff1c" stroke-width="10"/><path d="M10 62A50 50 0 0 1 110 62" fill="none" stroke="#f08ad0" stroke-width="10" pathLength="100" stroke-dasharray="'+Math.min(rate,100)+' 100"/></svg><b>'+rate+'</b></div></div><div class="box"><h3>Les éléments les plus cliqués</h3></div>';
  var box=o.lastChild,m=s.top.length?s.top[0].n:1;
  s.top.forEach(function(r){var e=document.createElement('div');e.className='row';e.innerHTML='<span><em></em><strong></strong></span><i></i>';e.querySelector('em').textContent=r.label;e.querySelector('strong').textContent=r.n;e.lastChild.style.width=r.n/m*100+'%';box.append(e)});
  if(!s.top.length)box.append('Aucun clic pour le moment');
}
$('days').onchange=stats;
$('langpos').onchange=function(){if(!R)return;snap();vars['--lang-pos']=this.value;D.documentElement.style.setProperty('--lang-pos',this.value)};
$('mob').onclick=function(){
  var on=!f.dataset.mob;f.dataset.mob=on?'1':'';
  f.style.width=on?'390px':'';f.style.maxWidth='100%';f.style.alignSelf=on?'center':'';
  this.textContent=on?'🖥 Ordinateur':'📱 Mobile';
};
var CSS='.rv,.step,.sigimg,.name,.tag,.sub,.person{opacity:1!important;animation:none!important;clip-path:none!important;transition:none!important}.rv,.step{transform:none!important}#rv,#rise,.hint{display:none!important}.mq div{animation:none!important}#line{stroke-dashoffset:0!important}.fr,.fr img,.person{pointer-events:auto!important}img[data-sel],video[data-sel],[style*=background-image][data-sel]{touch-action:none;cursor:move}#sig{pointer-events:none}#root *{pointer-events:auto!important}[data-sel]{outline:2px dashed #d0662a!important;outline-offset:3px}';
async function design(){
  if(loaded)return;loaded=true;
  var doc=new DOMParser().parseFromString(await (await fetch('index.html',{cache:'no-store'})).text(),'text/html');
  var rows=ok(await db.from('content').select('*')),by={};rows.forEach(function(r){by[r.id]=r.data});
  var c=[by.draft,by.live].filter(function(x){return x&&x.html&&!/[\u0600-\u06ff]/.test(x.html)})[0];if(c){doc.getElementById('root').innerHTML=c.html;vars=c.vars||{}}
  doc.getElementById('root').removeAttribute('style');
  doc.querySelectorAll('script').forEach(function(s){s.remove()});
  var st=doc.createElement('style');st.id='ed';st.textContent=CSS;doc.head.append(st);
  base=(Array.from(doc.querySelectorAll('style:not(#ed)')).map(function(s){return s.textContent}).join('').match(/:root\s*{([^}]*)}/)||[,''])[1];
  f.onload=ready;f.srcdoc='<!DOCTYPE html>'+doc.documentElement.outerHTML;
}
function ready(){
  D=f.contentDocument;R=D.getElementById('root');
  for(var k in vars)D.documentElement.style.setProperty(k,vars[k]);
  base.replace(/(--[\w-]+)\s*:\s*(#[0-9a-fA-F]{3,6})\b/g,function(_,n,v){
    var i=document.createElement('input');i.type='color';i.title=n;
    v=vars[n]||v;i.value=v.length==4?'#'+v[1]+v[1]+v[2]+v[2]+v[3]+v[3]:v;
    i.onfocus=snap;i.oninput=function(){vars[n]=i.value;D.documentElement.style.setProperty(n,i.value);dirty=true};$('vars').append(i)});
  $('langpos').value=vars['--lang-pos']||'tl';
  counters();
  drag();
  D.addEventListener('click',function(e){e.preventDefault();pick(e.target)},true);
  D.addEventListener('beforeinput',function(){if(!sel.typed){snap();sel.typed=1}});
  D.addEventListener('input',function(){dirty=true});
}
function isMedia(e){return !!e&&(e.matches('img,video')||!!e.style.backgroundImage)}
// déplacement en % de la taille de l'image : même place sur téléphone et ordinateur
function drag(){
  var d;
  D.addEventListener('dragstart',function(e){e.preventDefault()});
  D.addEventListener('pointerdown',function(e){
    if(!sel||e.target!==sel||!isMedia(sel))return;
    var p=(sel.style.translate||'0% 0%').split(' ');
    d={x:e.clientX,y:e.clientY,px:parseFloat(p[0])||0,py:parseFloat(p[1])||0,w:sel.offsetWidth||1,h:sel.offsetHeight||1,moved:false};
    sel.setPointerCapture(e.pointerId);
  });
  D.addEventListener('pointermove',function(e){
    if(!d||!sel)return;var x=e.clientX-d.x,y=e.clientY-d.y;
    if(!d.moved){if(Math.abs(x)+Math.abs(y)<5)return;snap();d.moved=true}
    sel.style.translate=(d.px+x/d.w*100).toFixed(1)+'% '+(d.py+y/d.h*100).toFixed(1)+'%';
  });
  function end(){d=null}
  D.addEventListener('pointerup',end);D.addEventListener('pointercancel',end);
}
function counters(){R.querySelectorAll('[data-n]').forEach(function(s){s.textContent=s.dataset.n})}
function clear(){if(!sel)return;sel.removeAttribute('data-sel');sel.removeAttribute('contenteditable');delete sel.typed;sel=null}
function pick(t){
  if(t===sel||(sel&&sel.contains(t)&&sel.isContentEditable))return;
  clear();if(t===R||!R.contains(t))return;sel=t;t.setAttribute('data-sel','');
  var text=Array.from(t.childNodes).some(function(n){return n.nodeType==3&&n.textContent.trim()});
  if(text&&!t.closest('svg')){t.setAttribute('contenteditable','true');t.focus()}
  $('size').value=parseInt(f.contentWindow.getComputedStyle(t).fontSize);
  if(t.matches('img.person')){
    var hero=D.getElementById('hero'),hb=hero.getBoundingClientRect(),ib=t.getBoundingClientRect();
    $('imgW').value=Math.max(5,Math.round(ib.width/hb.width*100));
    $('imgH').value=Math.max(10,Math.round(ib.height/Math.max(1,innerHeight)*100));
    $('imgX').value=Math.round((ib.left+ib.width/2-hb.left)/hb.width*100);
    $('imgY').value=Math.round((ib.top+ib.height/2-hb.top)/hb.height*100);
  }else{$('imgW').value='';$('imgH').value='';$('imgX').value='';$('imgY').value=''}
}
function snap(){if(!R)return;hist.push({h:clean(),v:Object.assign({},vars)});if(hist.length>40)hist.shift();dirty=true}
function clean(){
  var c=R.cloneNode(true);
  c.querySelectorAll('[data-sel],[contenteditable]').forEach(function(e){e.removeAttribute('data-sel');e.removeAttribute('contenteditable')});
  c.querySelectorAll('[data-n]').forEach(function(s){var n=parseInt(s.textContent.replace(/\D/g,''));if(!isNaN(n))s.dataset.n=n;s.textContent='0'});
  // le titre du haut existe en deux couches : on les garde identiques
  ['.name','.tag','.sigimg'].forEach(function(q){var a=c.querySelector('#hero .light '+q),b=c.querySelector('#rv '+q);if(a&&b){b.innerHTML=a.innerHTML;b.style.cssText=a.style.cssText}});
  var p=c.querySelector('#hero .light .person'),q=c.querySelector('#rv .person');
  if(q&&!p)q.style.visibility='hidden';
  if(p&&q){q.style.cssText=p.style.cssText;if(p.dataset.ch)q.src=p.getAttribute('src')}
  return c.innerHTML;
}
function section(){var e=sel;while(e&&e.parentNode!==R)e=e.parentNode;return e&&e.tagName!='NAV'&&e.id!='pin'?e:null}
function add(html,parent){var t=D.createElement('template');t.innerHTML=html;var e=t.content.firstChild;parent.append(e);return e}
var act={
  stats:function(){$('stats').hidden=false;$('bar').hidden=f.hidden=true;stats()},
  design:function(){$('stats').hidden=true;$('bar').hidden=f.hidden=false;design()},
  logout:async function(){await db.auth.signOut();location.reload()},
  save:async function(){clear();ok(await db.from('content').upsert({id:'draft',data:{html:clean(),vars:vars}}));dirty=false;say('Brouillon enregistré')},
  publish:async function(){
    if(!confirm('Publier ces changements sur le site ?'))return;clear();
    var old=ok(await db.from('content').select('data').eq('id','live'));
    if(old[0])ok(await db.from('content').upsert({id:'backup',data:old[0].data}));
    var data={html:clean(),vars:vars};
    ok(await db.from('content').upsert([{id:'live',data:data},{id:'draft',data:data}]));dirty=false;say('Publié. Actualisez le site pour voir.')},
  restore:async function(){
    var b=ok(await db.from('content').select('data').eq('id','backup'))[0];if(!b)return say('Pas encore de version précédente');
    snap();load(b.data.html,b.data.vars);say('Version précédente chargée. Cliquez sur Publier.')},
  undo:function(){var p=hist.pop();if(p)load(p.h,p.v)},
  bold:function(){style('fontWeight',sel&&sel.style.fontWeight=='700'?'400':'700')},
  italic:function(){style('fontStyle',sel&&sel.style.fontStyle=='italic'?'normal':'italic')},
  imgapply:function(){
    if(!sel||!sel.matches('img.person'))return say('Sélectionnez le portrait dans la page');
    var w=+$('imgW').value,h=+$('imgH').value,x=+$('imgX').value,y=+$('imgY').value;
    if(!w||!h||$('imgX').value===''||$('imgY').value==='')return say('Remplissez largeur, hauteur, X et Y');
    snap();sel.style.position='absolute';sel.style.width=w+'%';sel.style.height=h+'vh';
    sel.style.maxWidth='none';sel.style.objectFit='contain';sel.style.left=x+'%';sel.style.top=y+'%';
    sel.style.bottom='auto';sel.style.transform='translate(-50%,-50%)';
    say('Position et taille du portrait enregistrées. Cliquez sur Publier.');
  },
  imgdelete:function(){
    if(!sel||!sel.matches('img.person'))return say('Sélectionnez le portrait dans la page');
    if(!confirm('Masquer ce portrait ? Vous pourrez le remplacer avec Image / vidéo.'))return;
    snap();
    if(sel.classList.contains('p2')){sel.style.visibility='hidden';sel.style.opacity='0';sel.removeAttribute('src')}
    else sel.remove();
    clear();say('Portrait masqué. Cliquez sur Publier.');
  },
  link:function(){var a=sel&&sel.closest('a');if(!a)return say('Sélectionnez un bouton ou un lien');var u=prompt('Adresse du lien',a.getAttribute('href'));if(u&&/^(https?:|mailto:|tel:|#)/.test(u)){snap();a.setAttribute('href',u)}else if(u)say('L’adresse doit commencer par https://')},
  media:function(){if(!sel)return say('Touchez un élément dans la page');adding=null;$('file').click()},
  card:function(){
    var s=section(),box=(s&&s.querySelector('.works,.path,.tech'))||R.querySelector('.works');
    if(!box){if(!s)return say('Sélectionnez une section');snap();box=add('<div class="works"></div>',s)}else snap();
    if(box.matches('.tech'))return add('<i>Nouveau</i>',box);
    if(box.matches('.path')){var n=box.querySelectorAll('.step').length,y=40+n*140;box.style.minHeight=(y+180)+'px';return add('<div class="step" style="'+(n%2?'right':'left')+':0;top:'+y+'px"><b>Nouveau titre</b><span>Description</span></div>',box)}
    add('<div class="card rv"><div class="img dk"><img src="'+(R.querySelector('.ig img,.card img')||{getAttribute:function(){return''}}).getAttribute('src')+'" alt=""></div><div><h3>Nouveau titre</h3><p>Description</p></div></div>',box).scrollIntoView()},
  text:function(){var s=(sel&&sel.closest('.card > div:last-child'))||section();if(!s)return say('Sélectionnez une section');snap();add('<p>Nouveau texte</p>',s)},
  section:function(){snap();var e=add('<section><h2 class="serif rv">Nouvelle section</h2><p>Votre texte ici.</p></section>',R),s=section();if(s)s.after(e);e.scrollIntoView()},
  up:function(){var s=section();if(s&&s.previousElementSibling&&!s.previousElementSibling.matches('#pin,nav')){snap();s.previousElementSibling.before(s);s.scrollIntoView()}},
  down:function(){var s=section();if(s&&s.nextElementSibling){snap();s.nextElementSibling.after(s);s.scrollIntoView()}},
  del:function(){
    if(!sel)return say('Touchez un élément dans la page');
    var m=sel;snap();clear();
    if(!isMedia(m))m=m.closest('.card,.step,.tech i,.ig a')||m;else if(m.matches('.ig img,.card .img>*'))m=m.parentNode;
    drop(m)
  },
  parent:function(){var p=sel&&sel.parentNode;if(!p||p===R)return say('Aucun bloc au-dessus');clear();pick(p)},
  addmedia:function(){var s=section();if(!s)return say('Touchez d’abord une section');adding=s;$('file').click()},
  delsec:function(){var s=section();if(!s)return say('Touchez un élément de la section');if(confirm('Supprimer toute la section ?')){snap();clear();drop(s)}}
};
var adding=null;
// les éléments utilisés par les animations sont masqués, les autres sont supprimés
function drop(e){if(e.closest('#pin')||e.matches('#path,#line')||e.querySelector('#path,#line'))e.style.setProperty('display','none','important');else e.remove()}
function load(h,v){clear();R.innerHTML=h;D.documentElement.removeAttribute('style');vars=Object.assign({},v);for(var k in vars)D.documentElement.style.setProperty(k,vars[k]);counters();dirty=true}
function style(p,v){if(!sel)return say('Sélectionnez d’abord un texte');snap();sel.style[p]=v;if(p=='color')sel.style.webkitTextFillColor=v}
$('font').onchange=function(){if(this.value)style('fontFamily',"'"+this.value+"'")};
$('size').onchange=function(){if(this.value)style('fontSize',this.value+'px')};
$('color').onchange=function(){style('color',this.value)};
function target(){if(!sel)return null;if(sel.matches('img,video')||sel.style.backgroundImage)return sel;return sel.querySelector('img,video,[style*=background-image]')}
$('file').onchange=async function(){
  var file=this.files[0],box=adding,t=box||(sel&&(target()||sel));this.value='';adding=null;if(!file||!t)return;
  if(file.size>15e6)return say('Fichier trop lourd (15 Mo maximum)');
  var video=file.type.indexOf('video')==0,med=!box&&isMedia(t),wrap=box||(!med&&t.matches('section,.works,.layer,#hero,#pin'));
  if(!med&&!wrap&&!confirm('Remplacer cet élément par ce fichier ?'))return;
  say('Envoi en cours…');var path=Date.now()+'.'+file.name.split('.').pop().toLowerCase();
  ok(await db.storage.from('media').upload(path,file));
  var url=db.storage.from('media').getPublicUrl(path).data.publicUrl;snap();
  if(med&&!t.matches('img,video')&&!video){t.style.backgroundImage='url("'+url+'")';return say('Fichier remplacé')}
  var n=D.createElement(video?'video':'img');
  if(video)['muted','autoplay','loop','playsinline','controls'].forEach(function(a){n.setAttribute(a,'')});
  if(med&&t.matches('img,video')){n.setAttribute('style',t.getAttribute('style')||'');n.className=t.className;if(t.matches('.person'))n.dataset.ch=1}
  else n.style.cssText='width:100%;height:auto;display:block;margin:12px 0';
  n.src=url;clear();
  if(wrap)t.append(n);else if(med&&t.matches('img,video'))t.replaceWith(n);else{t.style.backgroundImage='';t.innerHTML='';t.append(n)}
  say('Fichier ajouté. Cliquez sur Publier.');
};
document.addEventListener('click',function(e){var b=e.target.closest('[data-a]');if(!b)return;var a=b.dataset.a;if(a=='stats'||a=='design')document.querySelectorAll('aside button').forEach(function(x){x.classList.toggle('on',x===b)});if(!R&&!/stats|design|logout/.test(a))return;act[a]()});
onbeforeunload=function(e){if(dirty)e.preventDefault()};
