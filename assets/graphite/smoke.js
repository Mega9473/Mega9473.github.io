(function initLight() {
  const style = document.getElementById('smoke-theme');
  if (!style) return;
  if (!style.sheet) {
    style.addEventListener('load', initLight, {once: true});
    return;
  }
  const root = document.documentElement;
  const silver = root.dataset.light === 'silver';
  const layer = document.createElement('div');
  layer.className = 'smoked-glass';
  layer.setAttribute('aria-hidden', 'true');
  const screen = document.createElement('canvas');
  const ctx = screen.getContext('2d', { alpha: false });
  if (!ctx) return;
  layer.append(screen);
  document.body.prepend(layer);

  // Stationary, very fine grain sits on the glass. Only the light behind it moves.
  let seed = 94257;
  function random() {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const tile = document.createElement('canvas');
  tile.width = tile.height = 180;
  const grain = tile.getContext('2d');
  const pixels = grain.createImageData(180, 180);
  for (let i = 0; i < pixels.data.length; i += 4) {
    const value = 255 * (random() + random()) / 2;
    pixels.data[i] = pixels.data[i+1] = pixels.data[i+2] = value;
    pixels.data[i+3] = 255;
  }
  grain.putImageData(pixels, 0, 0);
  layer.style.setProperty('--grain', 'url(' + tile.toDataURL() + ')');

  const field = Float32Array.from({length: 128 * 128}, () => random() - .5);
  function noise(x, y) {
    const i = Math.floor(x), j = Math.floor(y);
    let u = x - i, v = y - j;
    u *= u * (3 - 2 * u);
    v *= v * (3 - 2 * v);
    const a = (j & 127) << 7, b = ((j + 1) & 127) << 7;
    const l = i & 127, r = (i+1) & 127;
    const top = field[a+l] + (field[a+r] - field[a+l]) * u;
    return top + (field[b+l] + (field[b+r] - field[b+l]) * u - top) * v;
  }
  function fade(t) {
    const u = Math.min(1, Math.max(0, t));
    return u * u * (3 - 2 * u);
  }
  const split = matchMedia('(min-width:981px) and (min-height:560px)');
  const profile = document.querySelector('.profile');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let buffer, aspect, edge, textEnd, time = 0, last = 0, raf = 0;

  function resize() {
    const vw = layer.clientWidth, vh = layer.clientHeight;
    if (!vw || !vh) return;
    aspect = vw / vh;
    const samples = split.matches ? 17200 : 11200;
    const w = Math.max(1, Math.round(Math.min(vw/4, Math.sqrt(samples * aspect), 260)));
    const h = Math.max(1, Math.round(Math.min(vh/4, w/aspect, 240)));
    if (w !== screen.width || h !== screen.height || !buffer) {
      screen.width = w;
      screen.height = h;
      buffer = ctx.createImageData(w, h);
    }
    edge = (profile.offsetLeft + profile.offsetWidth) / vw;
    textEnd = (profile.offsetTop + profile.offsetHeight) / vh;
    paint();
  }

  // A broad pool of light and a thinner reflected caustic share a slowly
  // changing flow field. Work in viewport-height units to avoid stretching.
  function paint() {
    if (!buffer) return;
    const {width:w, height:h, data} = buffer;
    const {sin, cos, exp} = Math;
    const desk = split.matches;
    const t = time * .29;
    const ax = desk ? edge * aspect * .42 : -.04 * aspect;
    const ay = desk ? .89 + .042 * sin(t*.8) : .30 + .10 * cos(t*.74);
    const bend = .13 * sin(t*.63);
    const phase = .095 * cos(t*.91);
    const tilt = .39 + .26 * sin(t*.86);
    const glint = .23 + .13*cos(t*.63);
    const drift = .09 + .26*sin(t*.8) - aspect;
    const lift = .03 - .06*cos(t);
    const spread = Math.min(.33, Math.max(.18, 1 - textEnd + .04));
    let k = 0;
    for (let j=0; j<h; j++) {
      const v = (j+.5)/h;
      const south = desk ? fade((v-textEnd+.028)/spread) : 0;
      for (let i=0; i<w; i++) {
        const u = (i+.5)/w, x = u * aspect;
        const a = noise(x*2.7 + .44*t, v*2.9 - .24*t);
        const b = noise(8+x*3.1-.22*t, 19+v*3.7+.4*t);
        const c = noise(11+6.3*x + b*1.65, 3+v*6.1 + a*1.3 + .46*t);
        const m = noise(x*13.5+a*1.6+.33*t, v*12.5+b*1.7);
        const X = x - ax + a*.22 + c*.065 - phase;
        const Y = v - ay + b*.18 + c*.068 + m*.018;
        const d = Y + tilt*X - X*X*.72 + bend*.58 + .024*m;
        const pool = exp(-X*X*6.7 - d*d*12);
        const fold = exp(-X*X*10 - d*d*56) * (.8 + .38*c + .16*m);
        const curl = exp(-X*X*15 - (d-.042)*(d-.042)*230);
        // Let the light spill up the empty edge but keep it out of the
        // text column, even with the taller English profile.
        const sidelight = 1 - fade((u-edge*.55)/(edge*.54));
        const falloff = 1 - fade(u/.43);
        const bright = desk
          ? .165 + .83 * sidelight * (south + (1-south)*falloff*falloff*.27)
          : .19 + (silver ? .11 : .26) * falloff*falloff;
        const fire = (.46*pool + .47*fold + .25*curl) * bright;
        const rim = (.25*fold + .53*curl) * bright;
        const sx = x + .5*v + .19*b + .08*c - glint;
        const sky = exp(-sx*sx*12 - v*v*4.4);
        const rx = x + drift + a*.23 + .5*v;
        const ry = v + lift + .17*c;
        const reflection = exp(-rx*rx*5.6 - ry*ry*12);
        const smoke = .45*a + .34*b + .35*c + .12*m;
        const haze = Math.min(1, (1.03 + smoke*.49) * (sky*.82 + reflection*.85)) * (desk ? 1 : .74);
        const base = 13 + 3.2*smoke;
        const red = base + fire*(silver ? 117 : 212) + rim*28 + haze*(silver ? 40 : 32);
        const green = base + 1 + fire*(silver ? 124 : 64) + rim*(silver ? 26 : 56) + haze*(silver ? 44 : 35);
        const blue = base + 4 + fire*(silver ? 136 : 16) + rim*(silver ? 26 : 41) + haze*(silver ? 52 : 45);
        // On narrow screens any link may scroll across the brightest area.
        // Roll off highlights without losing their colour or flattening shadows.
        let gain = 1;
        if (!desk) {
          const light = Math.sqrt(.22*red*red + .71*green*green + .07*blue*blue);
          const high = light - 38;
          if (high > 0) gain = (38 + 20*high/(20+high)) / light;
        }
        data[k++] = red * gain;
        data[k++] = green * gain;
        data[k++] = blue * gain;
        data[k++] = 255;
      }
    }
    ctx.putImageData(buffer, 0, 0);
  }

  function frame(now) {
    const elapsed = now - last;
    if (!last || elapsed >= 1000/24 - 1) {
      if (last) time += Math.min(.1, elapsed / 1000);
      last = now;
      paint();
    }
    raf = requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(raf);
    last = 0;
    if (!reduce.matches && !document.hidden && !document.fullscreenElement) {
      raf = requestAnimationFrame(frame);
    }
  }
  document.addEventListener('visibilitychange', sync);
  document.addEventListener('fullscreenchange', sync);
  reduce.addEventListener('change', sync);
  const size = new ResizeObserver(resize);
  size.observe(layer);
  size.observe(profile);
  split.addEventListener('change', resize);
  function scroll() { root.toggleAttribute('data-reading', scrollY > 8); }
  addEventListener('scroll', scroll, {passive:true});
  scroll();
  resize();
  sync();
})();
