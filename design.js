(function(){
var hd=document.getElementById('hd');addEventListener('scroll',function(){hd.classList.toggle('s',scrollY>40)},{passive:true});
function od(id){var d=document.getElementById('d-'+id);if(d&&d.showModal)d.showModal()}
document.querySelectorAll('[data-d]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();od(a.dataset.d)})});
document.querySelectorAll('dialog').forEach(function(d){d.addEventListener('click',function(e){if(e.target===d)d.close()});d.querySelectorAll('[data-x]').forEach(function(b){b.addEventListener('click',function(){d.close()})})});
var cb=document.getElementById('cb'),seen=false;try{seen=localStorage.getItem('md-aviso')==='1'}catch(e){}if(seen)cb.hidden=true;document.getElementById('cb-ok').addEventListener('click',function(){cb.hidden=true;try{localStorage.setItem('md-aviso','1')}catch(e){}});
})();
