// Waves animation + scroll reveal
const canvas = document.getElementById('waves');
const ctx = canvas.getContext('2d');
function size(){ canvas.width = window.innerWidth; canvas.height = 160; }
window.addEventListener('resize', size); size();
let t = 0;
function draw(){
  ctx.clearRect(0,0,canvas.width,canvas.height);
  // back glow
  ctx.beginPath();
  for(let x=0;x<=canvas.width;x++){
    const y = 90 + Math.sin((x+t)*0.012)*16 + Math.cos((x-t)*0.025)*8;
    if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  }
  ctx.strokeStyle = 'rgba(0,225,255,.55)';
  ctx.lineWidth = 3; ctx.stroke();

  // front
  ctx.beginPath();
  for(let x=0;x<=canvas.width;x++){
    const y = 100 + Math.sin((x+t)*0.018)*14;
    if(x===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
  }
  ctx.strokeStyle = 'rgba(255,0,127,.65)';
  ctx.lineWidth = 2; ctx.stroke();

  t += 1.2;
  requestAnimationFrame(draw);
}
draw();

// reveal on scroll
const obs = new IntersectionObserver((entries)=>{
  entries.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); } });
},{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
