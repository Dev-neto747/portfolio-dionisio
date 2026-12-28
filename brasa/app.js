const $=s=>document.querySelector(s);

const products=[['Brasa simples','Pão brioche, smash, cheddar e molho da casa.',23],['Duplo fogo','Dois smash, cheddar duplo e cebola na chapa.',32],['Fritas','Batatas crocantes com sal e páprica.',14],['Combo da casa','Duplo fogo e uma porção de fritas.',42]]
const qty=products.map(()=>0), money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
products.forEach(([name,desc,price],i)=>$('#menu').insertAdjacentHTML('beforeend',`<article class="row"><img src="${i===2?'fries':'burger'}.jpg" alt=""><div><b>${name}</b><p>${desc}</p></div><button onclick="choose(${i})">+ ${money(price)}</button></article>`))
function change(i,n){qty[i]=Math.max(0,qty[i]+n);render();$('#items').closest('dialog').showModal()}
function render(){
 let sum=0,lines=[],html=''
 qty.forEach((q,i)=>{if(!q)return
 const [name,,price]=products[i];sum+=q*price;lines.push(q+' × '+name)
 html+=`<div class="row"><strong>${name}</strong><div><button aria-label="Remover ${name}" onclick="change(${i},-1)">−</button> ${q} <button aria-label="Adicionar ${name}" onclick="change(${i},1)">+</button></div></div>`})
 $('#cart').textContent='Sacola · '+qty.reduce((a,b)=>a+b,0)
 $('#items').innerHTML=sum?html+'<p>Total <strong>'+money(sum)+'</strong></p><button id="summary">Gerar resumo</button>':'<p>Sua sacola está vazia.</p>'
 if(sum)$('#summary').onclick=()=>$('#items').innerHTML='<textarea readonly aria-label="Resumo">'+lines.join('\n')+'\nTotal '+money(sum)+'</textarea><p>Simulação. Nenhum pedido foi enviado.</p><button onclick="render()">Editar pedido</button> <button onclick="copyOrder(this)">Copiar</button>'
}
$('#cart').onclick=()=>{render();$('#items').closest('dialog').showModal()}

 let selected=0
 function choose(i){
 selected=i
 $('#custom form').reset()
 $('#food').textContent=products[i][0]
 $('#description').textContent=products[i][1]
 $('#dish').src=i===2?'fries.jpg':'burger.jpg'
 update();$('#custom').showModal()
 }
 function extras(){return Array.from(document.querySelectorAll('#custom input:checked'))}
 function price(){return products[selected][2]+extras().reduce((v,el)=>v+Number(el.value),0)}
 function update(){$('#confirm').textContent='Adicionar · '+money(price())}
 $('#custom form').onchange=update
 $('#custom form').onsubmit=e=>{
 e.preventDefault()
 let title=products[selected][0]+extras().map(el=>el.value=== '4'?' + cheddar':' + bacon').join('')
 let i=products.findIndex(p=>p[0]===title)
 if(i===-1){i=products.length;products.push([title,'',price()]);qty.push(0)}
 $('#custom').close();change(i,1)
 }
 async function copyOrder(b){try{await navigator.clipboard.writeText($('#items textarea').value);b.textContent='Copiado!'}catch{$('#items textarea').select();b.textContent='Copie a seleção'}}
 