
(function(){
  var hero=document.getElementById('hero'),rv=document.getElementById('rv'),P2=document.querySelector('.p2');
  var N=7,pts=[],tx=innerWidth/2,ty=innerHeight/2,sc=0,ts=0,run=false;
  for(var i=0;i<N;i++)pts.push({x:tx,y:ty});
  var R=matchMedia('(hover:none)').matches?85:105;
  function kick(){if(!run){run=true;requestAnimationFrame(loop)}}
  hero.addEventListener('mousemove',function(e){tx=e.clientX;ty=e.clientY;ts=1;kick();par(e.clientX,e.clientY)});
  hero.addEventListener('mouseleave',function(){ts=0;kick()});
  hero.addEventListener('touchmove',function(e){var t=e.touches[0];tx=t.clientX;ty=t.clientY;ts=1;kick();par(t.clientX,t.clientY)},{passive:true});
  hero.addEventListener('touchend',function(){ts=0;kick()});
  function loop(now){
    var b=hero.getBoundingClientRect(),moving=false,g=[],px=tx,py=ty;
    sc+=(ts-sc)*.16;if(Math.abs(ts-sc)>.01)moving=true;
    for(var i=0;i<N;i++){
      var p=pts[i],k=i?.3:.38;
      p.x+=(px-p.x)*k;p.y+=(py-p.y)*k;px=p.x;py=p.y;
      if(Math.abs(tx-p.x)>.4||Math.abs(ty-p.y)>.4)moving=true;
      var r=R*sc*(1-i*.1)*(1+.07*Math.sin(now/260+i*1.7));
      g.push('radial-gradient(circle at '+p.x.toFixed(1)+'px '+(p.y-b.top).toFixed(1)+'px,#000 '+(r*.42).toFixed(1)+'px,transparent '+r.toFixed(1)+'px)');
    }
    var m=g.join(',');rv.style.webkitMaskImage=m;rv.style.maskImage=m;
    var ir=P2.getBoundingClientRect(),cp='inset('+(ir.top-b.top).toFixed(1)+'px '+(b.right-ir.right).toFixed(1)+'px '+(b.bottom-ir.bottom).toFixed(1)+'px '+(ir.left-b.left).toFixed(1)+'px)';rv.style.clipPath=cp;rv.style.webkitClipPath=cp;
    rv.style.visibility=sc<.02?'hidden':'visible';
    if(moving)requestAnimationFrame(loop);else run=false;
  }
  kick();
  /* fruit parallax */
  var fr=[].slice.call(document.querySelectorAll('.fr')),mx=0,my=0,sy=0;
  function par(x,y){mx=(x/innerWidth-.5);my=(y/innerHeight-.5);ap()}
  function ap(){fr.forEach(function(f){var d=+f.dataset.d;f.style.transform='translate3d('+(-mx*d*50).toFixed(1)+'px,'+(-my*d*40-sy*d*.22).toFixed(1)+'px,0)'})}
  addEventListener('scroll',function(){sy=scrollY;ap()},{passive:true});
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('on');
    if(e.target.querySelectorAll&&e.target.querySelectorAll('[data-n]').length)count(e.target)}})},{threshold:.25});
  document.querySelectorAll('.rv,.step').forEach(function(el){io.observe(el)});
  function count(root){root.querySelectorAll('[data-n]').forEach(function(s){
    if(s.done)return;s.done=1;var n=+s.dataset.n,t0=performance.now();
    (function f(t){var p=Math.min((t-t0)/1600,1);s.textContent=Math.round(n*(1-Math.pow(1-p,3)))+(p>=1?s.dataset.s:'');if(p<1)requestAnimationFrame(f)})(t0)})}
  document.querySelectorAll('video').forEach(function(vid){new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var p=vid.play();if(p&&p.catch)p.catch(function(){})}else vid.pause()})},{threshold:.4}).observe(vid)});
  var line=document.getElementById('line'),path=document.getElementById('path');
  function draw(){if(!line||!path)return;var b=path.getBoundingClientRect(),p=Math.min(Math.max((innerHeight*.8-b.top)/b.height,0),1);line.style.strokeDashoffset=1400*(1-p)}
  var tk=0;addEventListener('scroll',function(){if(!tk){tk=1;requestAnimationFrame(function(){tk=0;draw()})}},{passive:true});draw();
  document.querySelectorAll('.card').forEach(function(c){
    c.addEventListener('mousemove',function(e){var b=c.getBoundingClientRect(),px=(e.clientX-b.left)/b.width-.5,py=(e.clientY-b.top)/b.height-.5;
      c.style.transform='perspective(700px) rotateY('+px*10+'deg) rotateX('+(-py*10)+'deg) translateY(-6px)'});
    c.addEventListener('mouseleave',function(){c.style.transform=''})});
  var h=hero,still=matchMedia('(prefers-reduced-motion:reduce)').matches;
  setTimeout(function(){h.classList.add('sig-on')},still?0:1500);
  var w=document.querySelector('.sigw');
  if(w){if(still)w.classList.add('on');else new IntersectionObserver(function(es,o){es.forEach(function(e){if(e.isIntersecting){w.classList.add('on');o.disconnect()}})},{threshold:.2}).observe(w)}
  var pin=document.getElementById('pin'),rise=document.getElementById('rise'),cur=0,rn=false;
  function target(){var span=pin.offsetHeight-innerHeight;if(span<=0)return 0;return Math.min(Math.max(-pin.getBoundingClientRect().top/span,0),1)}
  function ease(p){return p*p*(3-2*p)}
  function apply(){rise.style.transform='translateY('+(-hero.offsetHeight*(0.18+1.25*ease(cur)))+'px)'}
  function lp(){var t=target();cur+=(t-cur)*.14;apply();if(Math.abs(t-cur)>.0005)requestAnimationFrame(lp);else{cur=t;apply();rn=false}}
  function k2(){if(!rn){rn=true;requestAnimationFrame(lp)}}
  addEventListener('scroll',k2,{passive:true});addEventListener('resize',k2);k2();
})();

;(function(){
  if(!matchMedia('(max-width:640px)').matches||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
  var box=document.querySelector('.tech');if(!box||!box.children.length)return;
  var items=[].slice.call(box.children),first=items[0],copy;
  items.forEach(function(el,i){var c=el.cloneNode(true);c.setAttribute('aria-hidden','true');box.appendChild(c);if(!i)copy=c});
  var pos=0,hold=false,until=0,last=0,speed=40; /* speed: pixels per second */
  box.addEventListener('touchstart',function(){hold=true},{passive:true});
  function release(){hold=false;until=performance.now()+1500}
  box.addEventListener('touchend',release);box.addEventListener('touchcancel',release);
  requestAnimationFrame(function step(t){
    var dt=Math.min((t-last)/1000,.05);last=t;
    var w=copy.offsetLeft-first.offsetLeft;
    if(hold||t<until||Math.abs(box.scrollLeft-pos)>2)pos=box.scrollLeft;
    if(!hold&&t>=until){pos+=speed*dt;if(w&&pos>=w)pos-=w;box.scrollLeft=pos}
    requestAnimationFrame(step)});
})();

;(function(){
  /* filtre des réalisations */
  var works=document.querySelector('.works');
  if(works){
    var cats={cafe:/latte|cappuccino|caf[eé]|th[eé]s|matin|coffee|\btea\b|morning/i,cocktail:/cocktail|mojito/i,food:/brunch|déjeuner|croissant|dessert|pizza|crêpe|gâteau|breakfast|chocolate|pastry/i};
    var bar=document.createElement('div');bar.className='flt';
    [['all','Tout'],['cafe','Café'],['cocktail','Cocktails'],['food','Desserts & plats']].forEach(function(f,i){
      var b=document.createElement('button');b.type='button';b.textContent=f[1];b.setAttribute('aria-pressed',!i);
      b.onclick=function(){
        [].forEach.call(bar.children,function(x){x.setAttribute('aria-pressed',x===b)});
        [].forEach.call(works.children,function(c){var h=c.querySelector('h3');c.hidden=f[0]!=='all'&&!(h&&cats[f[0]].test(h.textContent));c.classList.add('on')});
        works.scrollLeft=0};
      bar.appendChild(b)});
    works.parentNode.insertBefore(bar,works);
  }
  /* avis clients */
  var C=window.CFG,c=document.querySelector('.contact');if(!C||!c)return;
  var H={apikey:C.key,'Content-Type':'application/json'},api=C.url+'/rest/v1/reviews';
  var s=document.createElement('section');s.className='av';
  s.innerHTML='<h2>Avis clients</h2><ul></ul><button type="button" class="add" aria-haspopup="dialog">Ajouter un avis</button><dialog aria-label="Ajouter un avis"><form><button type="button" class="x" aria-label="Fermer">×</button><div class="stars" role="group" aria-label="Note"></div><input name="n" placeholder="Votre nom" aria-label="Votre nom" required maxlength="40"><textarea name="m" rows="3" placeholder="Votre avis" aria-label="Votre avis" required maxlength="400"></textarea><button class="send">Envoyer mon avis</button><p role="status"></p></form></dialog>';
  c.parentNode.insertBefore(s,c);
  var note=0,stars=s.querySelector('.stars'),form=s.querySelector('form'),msg=s.querySelector('[role=status]'),dlg=s.querySelector('dialog');
  s.querySelector('.add').onclick=function(){msg.textContent='';dlg.showModal()};
  s.querySelector('.x').onclick=function(){dlg.close()};
  dlg.onclick=function(e){if(e.target===dlg)dlg.close()};
  function paint(){[].forEach.call(stars.children,function(b,i){b.textContent=i<note?'★':'☆';b.setAttribute('aria-pressed',i<note)})}
  [1,2,3,4,5].forEach(function(n){var b=document.createElement('button');b.type='button';b.setAttribute('aria-label',n+' sur 5');b.onclick=function(){note=n;paint()};stars.appendChild(b)});paint();
  function thanks(){
    var o=document.createElement('div');o.className='ty';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');
    o.innerHTML='<div><span>★★★★★</span><b>Merci !</b><p>Votre avis sera publié après validation.</p><button type="button">Fermer</button></div>';
    document.body.appendChild(o);var b=o.querySelector('button');b.focus();
    b.onclick=function(){o.remove()};o.onclick=function(e){if(e.target===o)o.remove()};
  }
  form.onsubmit=function(e){
    e.preventDefault();
    if(!note){msg.textContent='Choisissez une note.';return}
    var send=form.querySelector('.send');send.disabled=true;
    fetch(api,{method:'POST',headers:H,body:JSON.stringify({name:form.elements.n.value.trim(),message:form.elements.m.value.trim(),rating:note})})
      .then(function(r){if(!r.ok)throw 0;form.reset();note=0;paint();msg.textContent='';dlg.close();thanks()})
      .catch(function(){msg.textContent='Envoi impossible. Réessayez plus tard.'})
      .then(function(){send.disabled=false})};
  fetch(api+'?approved=eq.true&select=name,message,rating&order=created_at.desc&limit=12',{headers:H}).then(function(r){return r.ok?r.json():[]}).then(function(l){
    l.forEach(function(a){var li=document.createElement('li'),st=document.createElement('span'),p=document.createElement('p'),b=document.createElement('b');
      st.className='st';st.textContent='★★★★★'.slice(0,a.rating)+'☆☆☆☆☆'.slice(a.rating);p.textContent=a.message;b.textContent=a.name;li.dataset.i=(Array.from(a.name.trim())[0]||'').toUpperCase();li.append(st,p,b);s.querySelector('ul').appendChild(li)})}).catch(function(){});
})();
