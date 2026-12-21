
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
