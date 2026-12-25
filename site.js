(function(){
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function od(id){var d=document.getElementById('d-'+id);if(!d)return;if(d.showModal)d.showModal();else d.setAttribute('open','')}
document.querySelectorAll('[data-d]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();od(a.dataset.d)})});
document.querySelectorAll('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close()});d.querySelectorAll('[data-x]').forEach(function(b){b.addEventListener('click',function(){d.close()})})});
var cb=document.getElementById('cb'),seen=false;
try{seen=localStorage.getItem('md-aviso')==='1'}catch(e){}
if(seen)cb.hidden=true;
function closeCookieNotice(){cb.hidden=true;try{localStorage.setItem('md-aviso','1')}catch(e){}}
document.getElementById('cb-ok').addEventListener('click',closeCookieNotice);
document.getElementById('cb-settings').addEventListener('click',function(){document.getElementById('d-consent').showModal()});
document.getElementById('cb-save').addEventListener('click',function(){closeCookieNotice();document.getElementById('d-consent').close()});
function split(el){var t=el.dataset.t,h='';for(var i=0;i<t.length;i++)h+='<span class="m"><span class="l" style="--i:'+(i+(el.id==='t2'?7:0))+'">'+t[i]+'</span></span>';el.innerHTML=h}
var t1=document.getElementById('t1'),t2=document.getElementById('t2');split(t1);split(t2);
var ms=[].slice.call(document.querySelectorAll('.m'));
var mq=document.getElementById('mq'),words=['Sites','Marcas','WhatsApp','Vendas','Google','Celular'],s='';
for(var k=0;k<2;k++)words.forEach(function(w){s+=w+'<span>✦</span>'});
mq.innerHTML=s+s;
// história: palavras acendem com a rolagem
var rv=document.getElementById('rv'),txt=rv.textContent.trim().split(/\s+/);
rv.innerHTML=txt.map(function(w){return '<span class="w">'+w+'</span>'}).join(' ');
var ws=[].slice.call(rv.querySelectorAll('.w'));
var hero=document.getElementById('hero'),hd=document.getElementById('hd');
var px=-9999,py=0,pointer=false,cache=[],t0=performance.now();
function measure(){cache=ms.map(function(m){var r=m.getBoundingClientRect();return{x:r.left+r.width/2+scrollX,y:r.top+scrollY}})}
addEventListener('resize',measure);setTimeout(measure,2800);
addEventListener('pointermove',function(e){pointer=true;px=e.clientX;py=e.clientY;var r=hero.getBoundingClientRect();hero.style.setProperty('--mx',(e.clientX)+'px');hero.style.setProperty('--my',(e.clientY-r.top)+'px')},{passive:true});
var cur=ms.map(function(){return 0});
function tick(now){
  var sy=scrollY,vh=innerHeight,p=Math.min(sy/(vh*.8),1),t=(now-t0)/1000;
  hd.classList.toggle('s',sy>40);
  if(!rm&&sy<vh*1.2){
    ms.forEach(function(m,i){
      var c=cache[i];if(!c)return;
      var idle=Math.sin(t*1.4+i*.55)*5;
      var w=0;if(pointer){var d=Math.abs(px-(c.x-scrollX));w=Math.max(0,1-d/230)}
      cur[i]+=(w-cur[i])*.12;
      var row=i>=7?1:0,k=(row?i-7:i)-(row?3.5:3);
      m.style.transform='translate3d('+(k*p*90)+'px,'+(idle-cur[i]*46-p*40)+'px,0) scale('+(1+cur[i]*.12)+')';
    });
    t1.style.opacity=t2.style.opacity=1-p*1.1;
  }
  // texto cinematográfico
  var r=rv.getBoundingClientRect(),prog=Math.min(Math.max((vh*.8-r.top)/(r.height+vh*.25),0),1),n=prog*ws.length;
  for(var j=0;j<ws.length;j++){ws[j].style.opacity=rm?1:Math.min(1,.14+Math.max(0,Math.min(1,n-j))*.86)}
  requestAnimationFrame(tick)
}
requestAnimationFrame(tick);
// contagem dos preços
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,to=+el.dataset.n;if(rm)return;var st=performance.now();(function f(n){var q=Math.min((n-st)/1200,1);el.textContent=Math.round(to*(1-Math.pow(1-q,3)));if(q<1)requestAnimationFrame(f)})(st)})},{threshold:.6});
document.querySelectorAll('[data-n]').forEach(function(el){io.observe(el)});
// pedido
var f=document.getElementById('f'),err=document.getElementById('err');
document.querySelectorAll('[data-plan]').forEach(function(a){a.addEventListener('click',function(){f.querySelectorAll('input[name=plano]')[Number(a.dataset.plan)].checked=true})});
f.addEventListener('submit',function(e){e.preventDefault();
  var nome=document.getElementById('nome').value.trim(),neg=document.getElementById('negocio').value.trim(),info=document.getElementById('info').value.trim(),plano=f.querySelector('input[name=plano]:checked').value;
  if(!nome||!neg){err.textContent='Preencha seu nome e o nome do seu negócio para enviar.';return}
  err.textContent='';
  var msg='Olá, Menezes! Quero pedir um site.\n\nPlano: '+plano+'\nNome: '+nome+'\nNegócio: '+neg+(info?'\nDetalhes: '+info:'');
  var a=document.createElement('a');a.href='https://wa.me/5511961162650?text='+encodeURIComponent(msg);a.target='_blank';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()
});
})();
