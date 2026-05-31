// ══════════════════════════════════
// PARTICLE INTRO
// ══════════════════════════════════
(function(){
  const canvas=document.getElementById('particle-canvas');
  const ctx=canvas.getContext('2d');
  let W,H,particles=[];

  function resize(){W=canvas.width=window.innerWidth;H=canvas.height=window.innerHeight;}
  resize(); window.addEventListener('resize',resize);

  function Particle(){
    this.x=Math.random()*W;
    this.y=Math.random()*H;
    this.vx=(Math.random()-0.5)*0.4;
    this.vy=(Math.random()-0.5)*0.4;
    this.size=Math.random()*1.5+0.3;
    this.opacity=Math.random()*0.6+0.1;
    this.type=Math.random()>0.85?'orbit':'dot';
    this.orbit=Math.random()*4+2;
    this.angle=Math.random()*Math.PI*2;
  }

  for(let i=0;i<120;i++) particles.push(new Particle());

  // connections
  function drawConnections(){
    for(let i=0;i<particles.length;i++){
      for(let j=i+1;j<particles.length;j++){
        const dx=particles[i].x-particles[j].x;
        const dy=particles[i].y-particles[j].y;
        const d=Math.sqrt(dx*dx+dy*dy);
        if(d<120){
          ctx.strokeStyle=`rgba(56,189,248,${0.06*(1-d/120)})`;
          ctx.lineWidth=0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x,particles[i].y);
          ctx.lineTo(particles[j].x,particles[j].y);
          ctx.stroke();
        }
      }
    }
  }

  function animate(){
    ctx.clearRect(0,0,W,H);
    drawConnections();
    particles.forEach(p=>{
      p.x+=p.vx; p.y+=p.vy;
      if(p.x<0||p.x>W) p.vx*=-1;
      if(p.y<0||p.y>H) p.vy*=-1;
      if(p.type==='orbit'){
        p.angle+=0.02;
        ctx.save();
        ctx.translate(p.x,p.y);
        ctx.strokeStyle=`rgba(56,189,248,${p.opacity*0.5})`;
        ctx.lineWidth=0.5;
        ctx.beginPath();
        ctx.arc(0,0,p.orbit,0,Math.PI*2);
        ctx.stroke();
        ctx.fillStyle=`rgba(56,189,248,${p.opacity})`;
        ctx.beginPath();
        ctx.arc(Math.cos(p.angle)*p.orbit,Math.sin(p.angle)*p.orbit,p.size,0,Math.PI*2);
        ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle=`rgba(56,189,248,${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x,p.y,p.size,0,Math.PI*2);
        ctx.fill();
      }
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ══════════════════════════════════
// LOADING BAR COUNTER
// ══════════════════════════════════
(function(){
  const fill=document.getElementById('intro-bar-fill');
  const pct=document.getElementById('bar-pct');
  let v=0;
  const interval=setInterval(()=>{
    v=Math.min(100,v+Math.random()*3+1);
    pct.textContent=Math.round(v)+'%';
    if(v>=100){ clearInterval(interval); pct.textContent='100%'; }
  },40);
})();

// glitch effect on title
setTimeout(()=>{
  const t=document.getElementById('intro-title');
  let g=0;
  const glitchInterval=setInterval(()=>{
    t.classList.add('glitch');
    setTimeout(()=>t.classList.remove('glitch'),150);
    if(++g>=4) clearInterval(glitchInterval);
  },600);
},1000);

// ══════════════════════════════════
// ENTER SITE
// ══════════════════════════════════
function enterSite(){
  const intro=document.getElementById('intro');
  const site=document.getElementById('site');
  intro.classList.add('exiting');
  setTimeout(()=>{
    intro.style.display='none';
    site.classList.add('visible');
    triggerReveals();
  },800);
}

// auto-enter after 5s if user doesn't click
setTimeout(()=>{
  if(document.getElementById('intro').style.display!=='none') enterSite();
},7000);

// ══════════════════════════════════
// HERO CANVAS — GRID + ORBITS
// ══════════════════════════════════
(function(){
  const canvas=document.getElementById('hero-canvas');
  const ctx=canvas.getContext('2d');
  let W,H;

  function resize(){
    W=canvas.width=canvas.offsetWidth;
    H=canvas.height=canvas.offsetHeight;
  }
  resize(); window.addEventListener('resize',resize);

  const orbits=[
    {x:0.15,y:0.3,r:60,speed:0.003,size:3},
    {x:0.85,y:0.2,r:80,speed:0.002,size:4},
    {x:0.5, y:0.8,r:50,speed:0.004,size:2},
    {x:0.7, y:0.6,r:40,speed:0.005,size:2},
    {x:0.2, y:0.7,r:70,speed:0.002,size:3},
  ];
  let t=0;

  function drawGrid(){
    const step=80;
    ctx.strokeStyle='rgba(56,189,248,0.04)';
    ctx.lineWidth=1;
    for(let x=0;x<W;x+=step){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,H);ctx.stroke();}
    for(let y=0;y<H;y+=step){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(W,y);ctx.stroke();}
  }

  function animate(){
    ctx.clearRect(0,0,W,H);
    drawGrid();
    t+=0.01;
    orbits.forEach((o,i)=>{
      const cx=o.x*W, cy=o.y*H;
      const angle=t*o.speed*100+(i*Math.PI*2/orbits.length);

      // orbit ring
      ctx.strokeStyle='rgba(56,189,248,0.08)';
      ctx.lineWidth=1;
      ctx.setLineDash([4,8]);
      ctx.beginPath();ctx.arc(cx,cy,o.r,0,Math.PI*2);ctx.stroke();
      ctx.setLineDash([]);

      // satellite dot
      const sx=cx+Math.cos(angle)*o.r;
      const sy=cy+Math.sin(angle)*o.r;
      ctx.fillStyle='rgba(56,189,248,0.7)';
      ctx.beginPath();ctx.arc(sx,sy,o.size,0,Math.PI*2);ctx.fill();

      // pulse
      ctx.strokeStyle='rgba(56,189,248,0.2)';
      ctx.lineWidth=1;
      ctx.beginPath();ctx.arc(sx,sy,o.size+4+Math.sin(t*3)*2,0,Math.PI*2);ctx.stroke();
    });
    requestAnimationFrame(animate);
  }
  animate();
})();

// ══════════════════════════════════
// SCROLL REVEALS
// ══════════════════════════════════
function triggerReveals(){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(e=>{if(e.isIntersecting) e.target.classList.add('visible');});
  },{threshold:0.1});
  document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
}

// counter animation for impact numbers
function animateCounters(){
  document.querySelectorAll('.impact-num').forEach(el=>{
    const text=el.textContent;
    const num=parseFloat(text);
    const suffix=text.replace(/[\d.]/g,'');
    if(isNaN(num))return;
    let start=0;
    const duration=1500;
    const step=timestamp=>{
      if(!start) start=timestamp;
      const progress=Math.min((timestamp-start)/duration,1);
      const ease=1-Math.pow(1-progress,3);
      el.innerHTML=(num*ease).toFixed(num%1?1:0)+`<span class="impact-unit">${suffix}</span>`;
      if(progress<1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });
}

const impactObserver=new IntersectionObserver(entries=>{
  if(entries[0].isIntersecting){animateCounters();impactObserver.disconnect();}
},{threshold:0.3});
const impactSection=document.getElementById('impact');
if(impactSection) impactObserver.observe(impactSection);

window.enterSite=enterSite;
