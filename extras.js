(function(){
const config=window.MENEZES_CONFIG||{}, wa='5511961162650';
const whats=msg=>'https://wa.me/'+wa+'?text='+encodeURIComponent(msg);
const estimate=document.querySelector('#estimate');
if(estimate){
 function update(){
 const kind=document.querySelector('#kind').value;
 const selected=document.querySelector('#kind').selectedOptions[0].textContent;
 const checks=[...estimate.querySelectorAll('[type=checkbox]:checked')].map(x=>x.parentElement.textContent.trim());
 document.querySelector('#total').textContent='Orçamento personalizado';
 document.querySelector('#quote').href=whats('Olá! Gostaria de solicitar um orçamento para: '+selected+'. '+(checks.length?'Interesses adicionais: '+checks.join(', ')+'. ':'')+'Gostaria de entender o que está incluído e o prazo.');
 }
 estimate.addEventListener('change',update);estimate.addEventListener('submit',e=>e.preventDefault());update();
}
const launch=document.createElement('button');launch.className='btn chat-launch';launch.textContent='Assistente';launch.setAttribute('aria-expanded','false');
const box=document.createElement('aside');box.className='chatbox';box.hidden=true;box.setAttribute('aria-label','Assistente Menezes');
box.innerHTML='<div class="chat-head"><strong>Assistente Menezes</strong><button class="btn o" type="button">Fechar</button></div><div class="chat-log" aria-live="polite"></div><form><input aria-label="Sua mensagem" placeholder="Escreva sua dúvida" required maxlength="1000"><button class="btn">Enviar</button></form>';
document.body.append(launch,box);
function toggle(open){box.hidden=!open;launch.setAttribute('aria-expanded',String(open));if(open)box.querySelector('input').focus();else launch.focus()}
launch.onclick=()=>toggle(box.hidden);box.querySelector('.chat-head button').onclick=()=>toggle(false);
box.addEventListener('keydown',e=>{if(e.key==='Escape')toggle(false)});
const log=box.querySelector('.chat-log'),history=[],ai=!!(config.chatEndpoint&&config.chatProvider);
let lastMsg=0,busy=false;
const info=document.createElement('p');info.className='note';info.textContent=(ai?'Suas mensagens são enviadas a um serviço de IA. ':'Respostas automáticas no seu navegador. ')+'Não envie senhas nem documentos.';
const clear=document.createElement('button');clear.type='button';clear.className='btn o';clear.textContent='Apagar conversa';clear.onclick=()=>{history.length=0;log.replaceChildren()};
box.append(info,clear);
function add(role,message){const p=document.createElement('p');p.textContent=(role==='user'?'Você: ':'Assistente: ')+message;log.append(p);log.scrollTop=log.scrollHeight}
add('assistant','Olá! Posso responder dúvidas sobre serviços, preços e como pedir um orçamento pelo WhatsApp.');
box.querySelector('form').onsubmit=async e=>{
 e.preventDefault();const input=box.querySelector('input'),message=input.value.trim();if(!message||busy||Date.now()-lastMsg<3000)return;lastMsg=Date.now();busy=true;input.value='';add('user',message);
 let reply='';
 if(ai){
 try{const res=await fetch(config.chatEndpoint,{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(15000),headers:{'Content-Type':'application/json'},body:JSON.stringify({message:message.slice(0,1000),history:history.slice(-10)})});if(!res.ok)throw Error();reply=(await res.json()).reply;if(typeof reply!=='string'||!reply)throw Error()}catch{reply='O assistente está indisponível. Use o WhatsApp para falar com Luiz.'}
 }else{
 const m=message.toLowerCase();
 reply=/preço|valor|orçamento|quanto/.test(m)?'Use o simulador em Serviços e orçamento para estimar o valor.':/agenda|horário|marcar/.test(m)?'Para combinar uma conversa, use o botão de WhatsApp no site.':/serviço|site|design|portfólio/.test(m)?'Criamos sites, portfólios e identidade visual. Veja a seção de serviços.':'Posso orientar sobre serviços e preços. Para outras dúvidas, fale pelo WhatsApp.';
 }
 history.push({role:'user',content:message},{role:'assistant',content:reply});reply=reply.slice(0,2000);history.splice(0,history.length-10);add('assistant',reply);busy=false;
};
})();
