(async function(){
  var C=window.CFG,root=document.getElementById('root'),fallback=root.innerHTML,on=C.url.indexOf('VOTRE')<0;
  var H={apikey:C.key,'Content-Type':'application/json'};
  if(C.key.indexOf('eyJ')===0)H.Authorization='Bearer '+C.key;
  if(on)try{
    var ctl=new AbortController();setTimeout(function(){ctl.abort()},4000);
    var r=await fetch(C.url+'/rest/v1/content?id=eq.live&select=data',{headers:H,cache:'no-store',signal:ctl.signal});
    if(!r.ok)throw new Error('Content API '+r.status);
    var d=(await r.json())[0];
    if(d&&d.data&&typeof d.data.html==='string'&&!/[\u0600-\u06ff]/.test(d.data.html)){
      root.innerHTML=d.data.html;
      for(var k in (d.data.vars||{}))document.documentElement.style.setProperty(k,d.data.vars[k]);
      root.style.visibility='';// afficher sans attendre toutes les images
      // Do not let an old/broken Supabase draft hide the local portfolio assets.
      var imgs=[].slice.call(root.querySelectorAll('img')).filter(function(i){return !!i.getAttribute('src')});
      var broken=await Promise.all(imgs.map(function(el){return new Promise(function(resolve){
        if(el.complete){resolve(!el.naturalWidth);return}
        var done=false,t=setTimeout(function(){if(!done){done=true;resolve(true)}},8000);
        el.onload=function(){if(!done){done=true;clearTimeout(t);resolve(false)}};
        el.onerror=function(){if(!done){done=true;clearTimeout(t);resolve(true)}};
      })}));
      if(broken.some(Boolean)){root.innerHTML=fallback;document.documentElement.removeAttribute('style');console.warn('Contenu distant avec images manquantes : version locale restaurée.')}
    }
  }catch(e){console.warn(e)}
  root.style.visibility='';
  var s=document.createElement('script');s.src='app.js';document.body.appendChild(s);
  if(!on)return;
  var v;try{v=localStorage.v||(localStorage.v=Math.random().toString(36).slice(2))}catch(e){v='anon'}
  function track(kind,label){fetch(C.url+'/rest/v1/events',{method:'POST',headers:H,keepalive:true,body:JSON.stringify({kind:kind,label:label,visitor:v})}).catch(function(){})}
  try{if(!sessionStorage.seen){sessionStorage.seen=1;track('visit','')}}catch(e){track('visit','')}
  root.addEventListener('click',function(e){
    var t=e.target.closest('a,button,.card,.tech i,.step');if(!t)return;
    var h=t.querySelector('h3,b');
    track('click',(t.getAttribute('aria-label')||(h||t).textContent.trim()||'Image').slice(0,80));
  });
})();