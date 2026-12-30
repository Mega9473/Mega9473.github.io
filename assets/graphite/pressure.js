// The profile remains still. A local pressure gesture deforms just this surface.
(() => {
  const name = document.querySelector('.nameplate');
  if (!name) return;
  const ns = 'http://www.w3.org/2000/svg';
  const host = document.createElement('div');
  host.className = 'relief';
  host.setAttribute('aria-hidden','true');
  const svg = document.createElementNS(ns, 'svg');
  svg.setAttribute('viewBox','0 0 420 160');
  svg.setAttribute('preserveAspectRatio','none');
  svg.setAttribute('focusable','false');
  const ink = document.createElementNS(ns,'path');
  svg.append(ink);
  host.append(svg);
  name.append(host);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let amount=0, aim=0, center=.5, position=.5, frame=0, last=0;
  let strokes=28, holdUntil=0;
  function draw() {
    let d = '';
    for(let n=0;n<strokes;n++) d+=geometry(n/(strokes-1), amount, center);
    ink.setAttribute('d',d);
  }

  function geometry(t, press, point) {
    // A family of section lines. A touch lowers the nearest crest, never the baseline.
    const load = x => press*(.23+.77*Math.exp(-7*(point-x/420)**2));
    const x = 174+158*t + 34*press*(point-.5);
    const y = 9+142*t**1.48+89*load(x)*(1-t);
    const tip = 334+70*t+21*press;
    const low = 97+71*t+41*load(tip)*(1-t);
    const end = 13+125*t+88*load(421)*(1-t);
    return [
      'M', -12+234*t, 164,
      'C', 96+94*t,164, x-76+30*t,y, x,y,
      'C', x+65,y, tip-69,low, tip,low,
      'C', tip+64,low, 408,end, 510,end+11+11*t
    ].join(' ');
  }

  function tick(time) {
    const elapsed=last ? Math.min(40,time-last) : 16;
    last=time;
    // A short tap still gets a full compression, even between two frames.
    const goal=time<holdUntil ? 1 : aim;
    amount+=(goal-amount)*(1-Math.exp(-elapsed/(goal>amount?47:78)));
    center+=(position-center)*(1-Math.exp(-elapsed/59));
    const rest=time>=holdUntil && Math.abs(aim-amount)<.002 && Math.abs(position-center)<.002;
    if (rest) { amount=aim; center=position; last=0; }
    draw();
    frame=rest?0:requestAnimationFrame(tick);
  }
  function respond(value,x=.5) {
    if (reduced.matches) return;
    position=x;
    aim=value;
    if (!frame) frame=requestAnimationFrame(tick);
  }
  function reset() {
    cancelAnimationFrame(frame);
    holdUntil=frame=last=amount=aim=0;
    center=position=.5;
    draw();
  }
  function enter(e) {
    if (reduced.matches||!e.isPrimary) return;
    const rect=host.getBoundingClientRect();
    const x=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width));
    const y=Math.max(0,Math.min(1,(e.clientY-rect.top)/rect.height));
    if(e.type==='pointerdown') {
      holdUntil=performance.now()+105;
      if(!amount) center=x;
    }
    respond(e.buttons ? 1 : .15 + y*.32,x);
  }
  function release(e) {
    if (e.pointerType==='mouse') enter(e);
    else respond(0,position);
  }
  host.addEventListener('pointerenter',enter);
  host.addEventListener('pointermove',enter,{passive:true});
  host.addEventListener('pointerdown',enter,{passive:true});
  host.addEventListener('pointerup',release);
  host.addEventListener('pointercancel',()=>respond(0,position));
  host.addEventListener('pointerleave',()=>respond(0,position));
  window.addEventListener('blur',reset);
  document.addEventListener('visibilitychange',reset);
  reduced.addEventListener('change',reset);
  const narrow=matchMedia('(max-width:580px)');
  function adjust(){
    strokes=narrow.matches?14:30;
    ink.style.strokeWidth=narrow.matches?'3.25':'1.7';
    draw();
  }
  narrow.addEventListener('change',adjust);
  adjust();
})();
