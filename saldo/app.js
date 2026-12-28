const $=s=>document.querySelector(s);

const months=Array.from({length:6},(_,i)=>{let d=new Date();return new Date(d.getFullYear(),d.getMonth()-5+i,1).toLocaleDateString('pt-BR',{month:'short',year:'2-digit'})})
const seed=()=>months.flatMap((m,i)=>[['Projeto web', [1800,3200,2900,5200,3600,4800][i],m],['Despesas',-[540,820,1350,980,1650,900][i],m]]).reverse()
let data=seed()
try{data=JSON.parse(localStorage.saldoDemo||'null')||data}catch{}
const money=n=>n.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
const sum=(sign,m)=>data.reduce((s,[,v,k])=>s+((!m||k===m)&&sign*v>0?Math.abs(v):0),0)
$('#month').innerHTML=months.map(m=>'<option>'+m+'</option>').join('')
 $('#month').selectedIndex=5
 function monthly(){const m=$('#month').value;$('#balance').textContent='Entradas '+money(sum(1,m))+' · Saídas '+money(sum(-1,m))+' · Resultado '+money(sum(1,m)-sum(-1,m))}
 $('#month').onchange=monthly
 $('#search').oninput=draw
 function draw(){
 try{localStorage.saldoDemo=JSON.stringify(data)}catch{$('main em').textContent='Sem armazenamento · Somente nesta sessão'}
 let a=sum(1),b=sum(-1)
 $('section').innerHTML=['Saldo total','Entradas','Saídas'].map((t,i)=>'<article>'+t+'<strong>'+money([a-b,a,b][i])+'</strong></article>').join('')
 let bars=months.map(m=>[sum(1,m),sum(-1,m)]),max=Math.max(1,...bars.flat())
 $('#graph').innerHTML=bars.map((pair,i)=>'<div>'+pair.map(n=>'<i title="'+money(n)+'" style="height:'+100*n/max+'%"></i>').join('')+'<span>'+months[i].slice(0,3)+'</span></div>').join('')
 monthly();let list=$('#list');list.replaceChildren()
 data.forEach(([name,v,m],i)=>{
 if(!name.toLowerCase().includes($('#search').value.toLowerCase()))return;let f=$('#list').parentElement.querySelector('select').selectedIndex;if(f&&f!==(v>0?1:2))return
 let row=document.createElement('div');row.className='row'
 row.innerHTML='<span></span><strong style="color:'+(v>0?'#00795d':'#ba442e')+'">'+money(v)+'</strong><button aria-label="Excluir">×</button>'
 row.firstChild.textContent=name+' · '+m;row.lastChild.onclick=()=>{if(confirm('Excluir lançamento?')){data.splice(i,1);draw()}};list.append(row)})
 if(!list.children.length)list.textContent='Nenhum lançamento.'
}
$('#add').onclick=()=>$('dialog').showModal()
$('form').onsubmit=e=>{e.preventDefault();let el=e.target.elements;$('#search').value='';data.unshift([el[1].value,Number(el[3].value)*(el[2].selectedIndex?-1:1),months[5]]);e.target.reset();$('#list').parentElement.querySelector('select').selectedIndex=0;$('dialog').close();draw()}
$('#list').parentElement.querySelector('select').onchange=draw
$('#restore').onclick=()=>{if(confirm('Substituir os lançamentos pelos exemplos?')){data=seed();$('#list').parentElement.querySelector('select').selectedIndex=0;draw()}}
draw()


 $('#csv').onclick=()=>{
 const safe=s=>'"'+(/^[\s]*[=+@-]/.test(s)?"'":"")+s.replaceAll('"','""')+'"'
 const lines=data.map(([n,v,m])=>safe(n)+';'+v.toFixed(2).replace('.',',')+';'+safe(m))
 const a=document.createElement('a')
 a.href=URL.createObjectURL(new Blob(['\ufeffDescrição;Valor;Mês\r\n'+lines.join('\r\n')],{type:'text/csv;charset=utf-8'}))
 a.download='saldo.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),3000)
 }