document.addEventListener('DOMContentLoaded',()=>{
  setTimeout(()=>document.body.classList.add('loaded'),450);
  const toggle=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav');
  if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.textContent=open?'×':'☰';});}
  document.querySelectorAll('.reason').forEach(item=>item.addEventListener('click',()=>item.classList.toggle('open')));
  const confettiButton=document.getElementById('confettiButton');
  if(confettiButton){confettiButton.addEventListener('click',()=>{
    const symbols=['♡','✿','✦','✧']; 
    for(let i=0;i<65;i++){const el=document.createElement('span');el.className='confetti';el.textContent=symbols[Math.floor(Math.random()*symbols.length)];el.style.left=Math.random()*100+'vw';el.style.color=['#c77d7d','#d9a76f','#9ba78e','#bd8d9a'][Math.floor(Math.random()*4)];el.style.fontSize=(12+Math.random()*18)+'px';el.style.animationDuration=(2.2+Math.random()*2)+'s';el.style.animationDelay=(Math.random()*.8)+'s';document.body.appendChild(el);setTimeout(()=>el.remove(),5200);}
    confettiButton.textContent='С любовью! ♡';
  });}
});