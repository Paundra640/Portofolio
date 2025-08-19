// Sakura petals generator
const petalsContainer = document.querySelector('.petals');
if (petalsContainer){
  const W = () => window.innerWidth;
  const N = Math.min(26, Math.max(12, Math.floor(W()/60)));
  for(let i=0;i<N;i++){
    const p = document.createElement('div');
    p.className='petal';
    const startX = Math.random()*W();
    const tx = (Math.random()*160 - 80)+'px';
    const delay = Math.random()*6;
    const duration = 7 + Math.random()*6;
    p.style.left = startX+'px';
    p.style.setProperty('--tx', tx);
    p.style.animationDuration = duration+'s';
    p.style.animationDelay = delay+'s';
    petalsContainer.appendChild(p);
  }
}

// Mobile nav active state
document.querySelectorAll('a[data-nav]').forEach(a=>{
  const here = location.pathname.split('/').pop() || 'index.html';
  if(a.getAttribute('href').endsWith(here)) a.classList.add('active');
});