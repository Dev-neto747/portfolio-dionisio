const $=s=>document.querySelector(s)
const reveal=new IntersectionObserver(items=>items.forEach(item=>{
 if(item.isIntersecting){item.target.classList.add('arrive');reveal.unobserve(item.target)}
}))
document.querySelectorAll('.reveal').forEach(el=>reveal.observe(el))
if($('canvas')){
 const canvas=$('canvas'),ctx=canvas.getContext('2d')
 canvas.width=canvas.height=1000
 let paused=matchMedia('(prefers-reduced-motion: reduce)').matches,angle=.35,target=0,tilt=0,last=0
 const clock=()=>$('time').textContent=new Date().toLocaleTimeString('pt-BR',{timeZone:'America/Manaus'})
 clock();setInterval(clock,1000)
 document.addEventListener('pointermove',e=>target=(e.clientX/innerWidth-.5)*1.4)
 const path=t=>[Math.cos(t)*2+Math.cos(2*t),Math.sin(t)*2-Math.sin(2*t),Math.sin(t*3)*1.05]
 const rings=[]
 for(let i=0;i<184;i++){
  let t=i*Math.PI/92,p=path(t),q=path(t+.001),[a,b,c]=q.map((n,j)=>n-p[j]),l=Math.hypot(a,b),m=Math.hypot(l,c)
  let u=[b/l,-a/l,0],v=[a*c/l/m,b*c/l/m,-l/m]
  rings.push(Array.from({length:37},(_,j)=>p.map((n,k)=>n+.72*(u[k]*Math.cos(j*Math.PI/18)+v[k]*Math.sin(j*Math.PI/18)))))
 }
 let active=true,raf=0;function run(){cancelAnimationFrame(raf);if(active&&!paused)raf=requestAnimationFrame(frame)}
 function frame(now){
  if(now-last<33&&!paused){run();return}
  angle+=Math.min(50,now-last)*.00029;last=now;tilt+=(target-tilt)*.06
  let A=Math.cos(angle),B=Math.sin(angle),C=Math.cos(.6+tilt),D=Math.sin(.6+tilt)
  ctx.clearRect(0,0,1000,1000)
  let shapes=rings.map(r=>{
   let z=0,shape=new Path2D()
   r.forEach(([x,y,h],j)=>{
    let a=x*A-h*B,b=x*B+h*A,d=y*D+b*C,s=1030/(10-d)
    z+=d
    if(!j)shape.moveTo(500+a*s,500+(y*C-b*D)*s)
    else shape.lineTo(500+a*s,500+(y*C-b*D)*s)
   })
   return {shape,z:z/r.length}
  })
  shapes.sort((a,b)=>a.z-b.z).forEach(({shape,z})=>{
   ctx.fillStyle='#180f0e';ctx.fill(shape);ctx.lineWidth=2.8
   ctx.strokeStyle='hsl('+(14+z*2)+' 100% '+(52+z*7)+'%)';ctx.stroke(shape)
  })
  run()
 }
 function label(){document.body.classList.toggle('still',paused);$('#pause').textContent=paused?'▷  Animar arte':'Ⅱ  Pausar arte'}
 $('#pause').onclick=()=>{paused=!paused;label();run()}
 label();frame(100);new IntersectionObserver(([e])=>{active=e.isIntersecting;run()}).observe(canvas)
}
if($('form')){
 const ref=["terra","brasa","saldo","aurum"].indexOf(new URLSearchParams(location.search).get('ref'))
 if(ref>=0)$('select').selectedIndex=ref
 const business=$('#business'),goal=$('textarea')
 $('form').oninput=()=>{ $('aside').hidden=true;business.setCustomValidity('');goal.setCustomValidity('') }
 $('form').onsubmit=e=>{
  e.preventDefault()
  for(const field of [business,goal])if(!field.value.trim()){field.setCustomValidity('Preencha este campo.');field.reportValidity();return}
  const features=Array.from(document.querySelectorAll('input:checked'),el=>el.value)
  const body=['Olá, Dionísio! Gostaria de uma proposta para '+business.value.trim()+'.','Projeto: '+$('select').value,ref<0?'':'Referência: '+["Terra","Brasa!","Saldo","Aurum Detail"][ref],features.length?'Recursos: '+features.join(', '):'','Objetivo: '+goal.value.trim()].filter(Boolean).join('\n')
  $('aside p').textContent=body
  $('#send').href='mailto:Kilbyplays586@gmail.com?subject='+encodeURIComponent('Orçamento • '+$('select').value)+'&body='+encodeURIComponent(body)
  $('aside').hidden=false;$('output').textContent='';$('#send').focus({preventScroll:true});$('aside').scrollIntoView({block:'center'})
 }
}
async function copyText(){
 try{await navigator.clipboard.writeText($('aside p').textContent);$('output').textContent='Mensagem copiada!'}
 catch{$('output').textContent='Selecione e copie o texto acima.'}
}

