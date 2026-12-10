/* =========================================================
   MASCOTE: o Bit de pelúcia 🧸
   - Desenho próprio em SVG com textura de feltro (filtros SVG)
   - Animações com GSAP: respira, pisca, olha para o dedo/mouse,
     pula quando acerta e murcha quando erra
   ========================================================= */
(function(){
  const NS = 'http://www.w3.org/2000/svg';

  /* Filtros e brilhos compartilhados (uma vez só na página = mais leve) */
  function injectDefs(){
    if(document.getElementById('ck-defs')) return;
    const d = document.createElement('div');
    d.innerHTML = `<svg id="ck-defs" width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">
      <defs>
        <filter id="ck-felt" x="-15%" y="-15%" width="130%" height="130%" color-interpolation-filters="sRGB">
          <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="4" result="noise"/>
          <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" xChannelSelector="R" yChannelSelector="G" result="fuzzy"/>
          <feTurbulence type="fractalNoise" baseFrequency="2.6" numOctaves="1" seed="9" result="fine"/>
          <feColorMatrix in="fine" type="matrix" values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 -.18" result="specks"/>
          <feComposite in="specks" in2="fuzzy" operator="in" result="fur"/>
          <feMerge><feMergeNode in="fuzzy"/><feMergeNode in="fur"/></feMerge>
        </filter>
        <filter id="ck-felt-soft" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" seed="2" result="n"/>
          <feDisplacementMap in="SourceGraphic" in2="n" scale="1.6" xChannelSelector="R" yChannelSelector="G"/>
        </filter>
        <radialGradient id="ck-light" cx="35%" cy="25%" r="75%">
          <stop offset="0" stop-color="#fff" stop-opacity=".55"/>
          <stop offset=".45" stop-color="#fff" stop-opacity=".08"/>
          <stop offset="1" stop-color="#000" stop-opacity=".16"/>
        </radialGradient>
        <radialGradient id="ck-shadow" cx="50%" cy="50%" r="50%">
          <stop offset="0" stop-color="#2A1F5C" stop-opacity=".28"/>
          <stop offset="1" stop-color="#2A1F5C" stop-opacity="0"/>
        </radialGradient>
      </defs></svg>`;
    document.body.prepend(d.firstElementChild);
  }

  /* Gera o HTML do Bit. mood: '' | 'happy' | 'sad' | 'think' */
  window.bot = function(mood='', color='#A78BFA'){
    const dark = '#2B2347';
    const eyes = mood==='happy'
      ? `<path d="M37 64 q8 -10 16 0" stroke="${dark}" stroke-width="4.5" fill="none" stroke-linecap="round"/>
         <path d="M67 64 q8 -10 16 0" stroke="${dark}" stroke-width="4.5" fill="none" stroke-linecap="round"/>`
      : `<g class="eye" data-eye>
           <rect x="36" y="50" width="17" height="25" rx="8.5" fill="#FFFDF7" filter="url(#ck-felt-soft)"/>
           <g class="pupil"><circle cx="45" cy="64" r="5.2" fill="${dark}"/><circle cx="46.8" cy="61.6" r="1.7" fill="#fff"/></g>
         </g>
         <g class="eye" data-eye>
           <rect x="67" y="50" width="17" height="25" rx="8.5" fill="#FFFDF7" filter="url(#ck-felt-soft)"/>
           <g class="pupil"><circle cx="76" cy="64" r="5.2" fill="${dark}"/><circle cx="77.8" cy="61.6" r="1.7" fill="#fff"/></g>
         </g>`;
    const brows = mood==='sad'
      ? `<path d="M36 47 l14 -4 M84 47 l-14 -4" stroke="${dark}" stroke-width="3" stroke-linecap="round"/>`
      : mood==='think' ? `<path d="M67 44 q8 -5 16 0" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round"/>` : '';
    const mouth = mood==='sad'
      ? `<path d="M53 88 q7 -6 14 0" stroke="${dark}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`
      : mood==='happy'
      ? `<path d="M50 82 q10 13 20 0 z" fill="${dark}"/><path d="M55 87 q5 4 10 0" fill="#FF8FB1"/>`
      : `<path d="M54 84 q3 4 6 0 q3 4 6 0" stroke="${dark}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
    return `<div class="bot ${mood||'idle'}" data-bot><svg viewBox="0 0 120 132" aria-hidden="true" style="--bc:${color}">
      <ellipse cx="60" cy="124" rx="38" ry="6" fill="url(#ck-shadow)" class="b-shadow"/>
      <g class="b-all">
        <g class="b-ant">
          <path d="M60 30 C 58 22, 63 18, 60 11" stroke="${dark}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-dasharray="3 2"/>
          <circle class="b-pom" cx="60" cy="10" r="7.5" fill="#FFC83D" filter="url(#ck-felt)"/>
        </g>
        <g class="b-body">
          <g filter="url(#ck-felt)">
            <ellipse cx="40" cy="116" rx="11" ry="7" fill="${color}"/>
            <ellipse cx="80" cy="116" rx="11" ry="7" fill="${color}"/>
            <rect x="6" y="58" width="16" height="28" rx="8" fill="${color}" class="b-arm-l"/>
            <rect x="98" y="58" width="16" height="28" rx="8" fill="${color}" class="b-arm-r"/>
            <rect x="14" y="26" width="92" height="88" rx="36" fill="${color}"/>
          </g>
          <rect x="14" y="26" width="92" height="88" rx="36" fill="url(#ck-light)"/>
          <rect x="20" y="32" width="80" height="76" rx="31" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="1.4" stroke-dasharray="3.5 3"/>
          <ellipse cx="33" cy="80" rx="7" ry="4.5" fill="#FF9EC0" opacity=".75" filter="url(#ck-felt-soft)"/>
          <ellipse cx="87" cy="80" rx="7" ry="4.5" fill="#FF9EC0" opacity=".75" filter="url(#ck-felt-soft)"/>
          <g class="b-face">${eyes}${brows}${mouth}</g>
        </g>
      </g>
    </svg></div>`;
  };

  /* ---------- Animações ---------- */
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const live = new Set();
  let pointer = null;

  function kill(rec){ rec.tweens.forEach(t=>t.kill()); clearTimeout(rec.blinkT); live.delete(rec); }

  function blinkLoop(rec){
    rec.blinkT = setTimeout(()=>{
      if(!rec.el.isConnected) return kill(rec);
      const eyes = rec.el.querySelectorAll('[data-eye]');
      if(eyes.length) gsap.to(eyes,{scaleY:.1,duration:.07,yoyo:true,repeat:1,transformOrigin:'50% 50%',ease:'power1.in'});
      blinkLoop(rec);
    }, 1800+Math.random()*3200);
  }

  function setup(el, enter=true){
    if(el._bit) return;
    const rec = {el, tweens:[]}; el._bit = rec; live.add(rec);
    const svg = el.querySelector('svg'), body = svg.querySelector('.b-body'), all = svg.querySelector('.b-all'),
          ant = svg.querySelector('.b-ant'), shadow = svg.querySelector('.b-shadow');
    const mood = el.classList.contains('happy') ? 'happy' : el.classList.contains('sad') ? 'sad' : 'idle';
    gsap.set([body, all], {transformOrigin:'50% 100%'});
    gsap.set(ant, {transformOrigin:'50% 100%'});

    // entrada fofinha
    if(enter) rec.tweens.push(gsap.from(all,{scale:.6,opacity:0,duration:.7,ease:'elastic.out(1,.5)'}));

    if(mood==='happy'){
      const tl = gsap.timeline({repeat:-1, repeatDelay:.25, delay:.3});
      tl.to(body,{scaleY:.86,scaleX:1.1,duration:.14,ease:'power2.in'})
        .to(all,{y:-16,duration:.28,ease:'power2.out'},'>')
        .to(body,{scaleY:1.08,scaleX:.94,duration:.28,ease:'power2.out'},'<')
        .to(shadow,{scale:.7,opacity:.5,transformOrigin:'50% 50%',duration:.28},'<')
        .to(all,{y:0,duration:.26,ease:'power2.in'})
        .to(body,{scaleY:1,scaleX:1,duration:.26},'<')
        .to(shadow,{scale:1,opacity:1,duration:.26},'<')
        .to(body,{scaleY:.9,scaleX:1.08,duration:.1,yoyo:true,repeat:1});
      rec.tweens.push(tl);
      rec.tweens.push(gsap.to(svg.querySelectorAll('.b-arm-l,.b-arm-r'),{rotation:i=>i?-25:25,transformOrigin:'50% 0%',duration:.35,yoyo:true,repeat:-1,ease:'sine.inOut'}));
    } else if(mood==='sad'){
      rec.tweens.push(gsap.to(body,{scaleY:.93,scaleX:1.04,rotation:-4,duration:.8,ease:'power2.out'}));
      rec.tweens.push(gsap.to(ant,{rotation:-28,duration:1,ease:'elastic.out(1,.4)'}));
    } else {
      // respirando
      rec.tweens.push(gsap.to(body,{scaleY:.965,scaleX:1.025,duration:1.5,yoyo:true,repeat:-1,ease:'sine.inOut'}));
      rec.tweens.push(gsap.to(all,{y:-3,duration:1.5,yoyo:true,repeat:-1,ease:'sine.inOut',delay:.2}));
    }
    rec.tweens.push(gsap.to(ant,{rotation:mood==='sad'?-22:9,duration:1.3,yoyo:true,repeat:-1,ease:'sine.inOut',delay:.5}));

    // pupilas seguem o dedo/mouse
    rec.pupils = [...svg.querySelectorAll('.pupil')].map(p=>({x:gsap.quickTo(p,'x',{duration:.4,ease:'power3'}), y:gsap.quickTo(p,'y',{duration:.4,ease:'power3'})}));
    if(mood!=='happy') blinkLoop(rec);

    // carinho: tocar no Bit faz ele pular
    el.addEventListener('pointerdown', ()=>poke(el));
  }

  function poke(el){
    const all = el.querySelector('.b-all'), body = el.querySelector('.b-body');
    if(!all || gsap.isTweening(all) && el.classList.contains('happy')) return;
    gsap.timeline()
      .to(body,{scaleY:.82,scaleX:1.14,duration:.12,ease:'power2.in'})
      .to(all,{y:-14,duration:.22,ease:'power2.out'})
      .to(body,{scaleY:1.06,scaleX:.95,duration:.22},'<')
      .to(all,{y:0,duration:.4,ease:'bounce.out'})
      .to(body,{scaleY:1,scaleX:1,duration:.4,ease:'elastic.out(1,.35)'},'<');
    if(window.beep) beep([[880,.06],[1320,.09]]);
  }

  function track(e){ pointer = {x:e.clientX, y:e.clientY}; if(!track.raf) track.raf = requestAnimationFrame(look); }
  function look(){
    track.raf = 0;
    live.forEach(rec=>{
      if(!rec.el.isConnected) return kill(rec);
      if(!rec.pupils || !pointer) return;
      const r = rec.el.getBoundingClientRect(); if(!r.width) return;
      const dx = pointer.x-(r.left+r.width/2), dy = pointer.y-(r.top+r.height*.45);
      const d = Math.hypot(dx,dy)||1, k = Math.min(1, d/260);
      rec.pupils.forEach(p=>{ p.x(dx/d*3*k); p.y(dy/d*5*k); });
    });
  }

  /* Chame depois de colocar HTML novo na tela */
  window.Mascot = {
    /* enter=false: sem a animação de entrada (ex.: quando a tela só foi redesenhada) */
    animate(root=document, enter=true){
      if(!window.gsap) return;
      injectDefs();
      live.forEach(rec=>{ if(!rec.el.isConnected) kill(rec); });
      if(reduced) return;
      root.querySelectorAll('[data-bot]').forEach(el=>setup(el, enter));
    },
    poke
  };

  document.addEventListener('DOMContentLoaded', injectDefs);
  if(document.readyState!=='loading') injectDefs();
  if(!reduced) addEventListener('pointermove', track, {passive:true});
})();
