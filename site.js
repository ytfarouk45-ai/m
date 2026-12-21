(async function(){
  var C=window.CFG,root=document.getElementById('root'),on=C.url.indexOf('VOTRE')<0;
  var H={apikey:C.key,'Content-Type':'application/json'};
  if(C.key.indexOf('eyJ')===0)H.Authorization='Bearer '+C.key;
  if(on)try{
    var ctl=new AbortController();setTimeout(function(){ctl.abort()},4000);
    var r=await fetch(C.url+'/rest/v1/content?id=eq.live&select=data',{headers:H,cache:'no-store',signal:ctl.signal});
    var d=(await r.json())[0];
    if(d){root.innerHTML=d.data.html;for(var k in d.data.vars)document.documentElement.style.setProperty(k,d.data.vars[k]);}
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
