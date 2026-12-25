// Presentation only. Coordinates and timing are illustrative, never traffic inputs.
(() => {
  const canvas = document.querySelector('#junction');
  const ctx = canvas.getContext('2d');
  ctx.scale(2,2);
  const play = document.querySelector('#play');
  const seek = document.querySelector('#seek');
  const clock = document.querySelector('#clock');
  const options = [...document.querySelectorAll('.scenario button')];
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  let scenario = 2, time = 1.5, running = !motion.matches, visible = true, frame = 0, last = 0;
  const ink = '#151622', lemon = '#ffdf13', mint = '#40edac';
  function box(x,y,w,h,color,r=0){
    ctx.fillStyle=color;
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r); ctx.fill();
  }
  function label(text,x,y,color,size=14){
    ctx.fillStyle=color;
    ctx.font='900 '+size+'px system-ui';
    ctx.fillText(text,x,y);
  }
  function dot(x,y,r,color){
    ctx.fillStyle=color; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
  function car(x,y,angle,color){
    ctx.save(); ctx.translate(x,y); ctx.rotate(angle);
    box(-23,-9,46,24,'#0008',7);
    box(-23,-12,46,24,color,7);
    box(-16,-9,30,18,ink,4);
    box(-10,-10,17,20,color,3);
    for(const k of [-9,4]){
      box(18,k,4,5,'white',2); box(-23,k,3,5,'#ff392e',1);
    }
    ctx.restore();
  }
  function signal(x,y,phase){
    box(x-3,y-3,86,34,'white',17);box(x,y,80,28,ink,14);
    ['#ff424e',lemon,mint].forEach((c,i)=>{
      ctx.globalAlpha=phase===i?1:.25;
      dot(x+16+i*24,y+14,9,c);ctx.globalAlpha=1;
    });
  }
  // Paint the stationary streetscape once at double resolution.
  box(0,0,600,380,'#94dfba');
  for(const x of [-9,412]) for(const y of [-22,275]){
    box(x+6,y+8,196,123,'#194958',10);
    box(x,y,196,123,ink,10);
    box(x+3,y+3,190,117,'#fff5ce',8);
    for(let j=0;j<4;j++){
      box(x+15+j*43,y+20,32,73,'#df8763',4);
      box(x+12+j*43,y+15,32,73,'#ffab74',4);
      for(let k=0;k<4;k++)box(x+16+j*43,y+22+15*k,24,6,ink,1);
    }
  }
  for(const x of [17,67,170,427,525,573]) for(const y of [103,273]){
    dot(x+4,y+6,18,'#236c53');dot(x,y,17,ink);dot(x,y,14,'#36bf7e');dot(x-4,y-5,8,'#74e794');
  }
  for(const [width,color] of [[154,ink],[148,'#fff6dc'],[126,'#262839']]){
    box(300-width/2,0,width,380,color);box(0,190-width/2,600,width,color);
  }
  for(let i=0;i<600;i+=24){
    if(i<210||i>382)box(i,189,14,2,lemon);
    if(i<100||i>270)box(299,i,2,14,lemon);
  }
  for(let i=0;i<11;i++){
    for(const x of [214,371])box(x,132+i*11,15,6,'#e5e7e7');
    for(const y of [104,261])box(242+i*11,y,6,15,'#e5e7e7');
  }
  box(12,14,180,38,ink,5);label('PLUIT',23,40,lemon,21);label('JAKARTA',103,39,'white',15);
  box(402,321,194,39,ink,6);label('JL. MUARA BARU',417,346,'white',18);
  const base=document.createElement('canvas');
  base.width=canvas.width;base.height=canvas.height;
  base.getContext('2d').drawImage(canvas,0,0);
  function draw(){
    ctx.drawImage(base,0,0,600,380);
    if(scenario){
      box(402,128,198,124,'#219adc');
      for(let x=406;x<600;x+=40)for(let y=140;y<250;y+=23){
        ctx.strokeStyle='#99e9ff';ctx.lineWidth=3;
        ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+8,y+8,x+16,y);ctx.stroke();
      }
      box(438,169,128,40,ink,6);label('BANJIR',457,197,'#fff',23);
    }
    if(scenario===2){
      ctx.strokeStyle=mint;ctx.lineWidth=6;ctx.setLineDash([10,7]);
      ctx.beginPath();ctx.moveTo(8,157);ctx.lineTo(237,157);ctx.quadraticCurveTo(268,157,268,126);ctx.lineTo(268,20);ctx.stroke();ctx.setLineDash([]);
      ctx.fillStyle=mint;ctx.beginPath();ctx.moveTo(254,30);ctx.lineTo(268,8);ctx.lineTo(282,30);ctx.fill();
    }
    const phase=t=>t<4.6?2:t<5.5?1:0;
    signal(119,72,scenario===1?0:phase(time));
    signal(400,270,phase((time+6)%12));
    // A cycle releases one approach at a time. New cars queue during the other phase.
    for(let i=0;i<3;i++){
      const t=(time-i*.53+12)%12;
      const travel=t<4.5?125*t:t<7?-205:Math.min(0,-205+(t-7)*60);
      const x=185-i*58+(scenario===1?0:travel);
      const color=['#ff5456',lemon,'white'][i];
      if(scenario===2 && x>237){
        const a=Math.min(Math.PI/2,(x-237)/31);
        car(237+31*Math.sin(a),126+31*Math.cos(a)-Math.max(0,x-237-31*Math.PI/2),-a,color);
      }else car(x,157,0,color);
      if(!scenario)car(600-x,222,Math.PI,['white',mint,'#ff5456'][i]);
      const v=(time+6-i*.55+12)%12;
      const y=77-i*55+(v<4.5?119*v:v<7?-145:Math.min(0,-145+(v-7)*49));
      car(331,y,Math.PI/2,['#ff8747','white',mint][i]);
      car(268,380-y,-Math.PI/2,[mint,lemon,'white'][i]);
    }
    box(10,298,194,62,ink,7);
    label('INFO RUTE',23,320,'#fff',13);
    label(['LURUS','RUAS DITUTUP','BELOK KIRI'][scenario],23,346,lemon,20);
    seek.value=Math.round(time*100);
    clock.textContent=Math.floor(time)+' dtk';
  }
  function tick(now){
    if(last) time=(time+Math.min(now-last,80)/1000)%12;
    last=now;draw();frame=requestAnimationFrame(tick);
  }
  function sync(){
    cancelAnimationFrame(frame);last=0;
    play.textContent=running?'Jeda':'Putar';
    draw();
    if(running&&visible&&!document.hidden)frame=requestAnimationFrame(tick);
  }
  function choose(i){
    scenario=i;
    options.forEach((b,k)=>b.setAttribute('aria-pressed',String(k===i)));
    document.querySelector('#explain').textContent=[
      'Mobil melaju lurus saat lampu hijau. Perhatikan giliran arus dari arah lain.',
      'Ruas di depan tergenang. Mobil dari kiri menunggu sebelum garis penyeberangan.',
      'Ikuti garis hijau. Mobil berbelok sebelum mencapai ruas yang tergenang.'
    ][i];
    draw();
  }
  options.forEach((b,i)=>b.onclick=()=>choose(i));
  play.onclick=()=>{running=!running;sync();};
  document.querySelector('#restart').onclick=()=>{time=0;sync();};
  seek.oninput=()=>{running=false;time=Number(seek.value)/100;sync();};
  motion.onchange=()=>{if(motion.matches){running=false;sync();}};
  document.addEventListener('visibilitychange',sync);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync();}).observe(canvas);
  choose(2);sync();
})();
