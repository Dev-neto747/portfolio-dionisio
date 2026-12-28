const $=s=>document.querySelector(s);

const work=[['Casa Mata','ARQUITETURA RESIDENCIAL','Uma varanda contínua une a casa ao jardim. Sob a laje de concreto, painéis de madeira filtram a luz do fim da tarde.','MANAUS, AM  /  280 M²','casa'],['Sala Sol','INTERIORES','Linho natural, madeira clara e um banco junto à janela criam um espaço para ler à luz da manhã.','BELÉM, PA  /  42 M²','sala']]
let index=0
function show(i){index=i;if(!matchMedia('(prefers-reduced-motion:reduce)').matches)$('img').animate([{opacity:.4,transform:'scale(1.08)'},{opacity:1,transform:'scale(1)'}],650);const [name,type,desc,spec,photo]=work[i]
 $('h1').innerHTML=name.replace(' ','<br>');$('#type').textContent=type;$('p').textContent=desc;$('#spec').textContent=spec
 $('img').src=photo+'.jpg';$('img').alt=name;$('span').textContent='0'+(i+1)+'  /  02';$('select').selectedIndex=i;$('output').textContent=''}
show(0)
$('form').onsubmit=e=>{e.preventDefault();$('output').textContent=$('select').value+' · '+$('input').value+' m² — '+$('textarea').value+' (Prévia local, sem envio.)'}
$('form').oninput=()=>$('output').textContent=''

 $('.photo').onclick=()=>{$('#light img').src=$('.photo img').src;$('#light').showModal()}
 document.addEventListener('keydown',e=>{if(!document.querySelector('dialog[open]')&&['ArrowLeft','ArrowRight'].includes(e.key))show(1-index)})
 
if(location.hash==='#briefing')$('dialog').showModal()