/* =========================================================
   MOVIMENTO (GSAP)
   Feedback em todo toque: passar o mouse, apertar e soltar.
   Um único "ouvinte" na página cuida de todos os botões,
   então funciona até nos botões criados depois.
   ========================================================= */
(function(){
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PRESS = '.btn,.node,.opt,.chip,.ubtn,.iconbtn,.navbtn,.track,.hintbtn,.tile,.medal,.pill-btn';
  const ok = () => window.gsap && !reduced;
  const isLocked = el => el.disabled || el.classList.contains('locked') || el.closest('.opts.locked');

  function press(e){
    if(!ok()) return;
    const el = e.target.closest(PRESS); if(!el || isLocked(el)) return;
    el.classList.add('is-pressed');
    gsap.to(el,{y:3,scale:.965,duration:.09,ease:'power2.out',overwrite:'auto'});
    const up = () => {
      el.classList.remove('is-pressed');
      gsap.to(el,{y:0,scale:1,duration:.55,ease:'elastic.out(1.1,.45)',overwrite:'auto'});
      removeEventListener('pointerup',up); removeEventListener('pointercancel',up);
    };
    addEventListener('pointerup',up); addEventListener('pointercancel',up);
  }

  function hover(e){
    if(!ok() || e.pointerType!=='mouse') return;
    const el = e.target.closest(PRESS); if(!el || isLocked(el) || el.contains(e.relatedTarget)) return;
    const big = el.matches('.node,.track,.tile,.medal');
    gsap.to(el,{scale:big?1.06:1.025,y:big?-3:-1,duration:.35,ease:'back.out(3)',overwrite:'auto'});
  }
  function leave(e){
    if(!ok() || e.pointerType!=='mouse') return;
    const el = e.target.closest(PRESS); if(!el || el.contains(e.relatedTarget)) return;
    gsap.to(el,{scale:1,y:0,duration:.4,ease:'power3.out',overwrite:'auto'});
  }

  document.addEventListener('pointerdown',press,{passive:true});
  document.addEventListener('pointerover',hover,{passive:true});
  document.addEventListener('pointerout',leave,{passive:true});

  let observers = [];
  window.Motion = {
    /* Para de observar as unidades antigas antes de trocar a tela */
    clear(){ observers.forEach(io=>io.disconnect()); observers = []; },
    /* Trilha: os círculos aparecem em sequência quando a unidade entra na tela */
    path(root){
      this.clear();
      if(!ok()) return;
      root.querySelectorAll('.unit').forEach(unit=>{
        const nodes = unit.querySelectorAll('.node:not(.newly)');
        gsap.set(nodes,{scale:0,rotation:-25});
        const io = new IntersectionObserver(es=>es.forEach(en=>{
          if(!en.isIntersecting) return; io.disconnect();
          gsap.to(nodes,{scale:1,rotation:0,duration:.6,ease:'back.out(2.2)',stagger:.08});
        }),{threshold:.1});
        io.observe(unit); observers.push(io);
      });
    },
    /* Lição: pergunta e opções entram uma depois da outra */
    question(root){
      if(!ok()) return;
      const t = gsap.timeline();
      t.from(root.querySelectorAll('.qrow,.ask,.hint,.code,.answer-line'),{x:40,opacity:0,duration:.45,ease:'back.out(1.6)',stagger:.05})
       .from(root.querySelectorAll('.opt,.pool .chip'),{y:22,opacity:0,scale:.94,duration:.45,ease:'back.out(2)',stagger:.06},'-=.3');
    },
    /* Cartões que entram com leve atraso entre si */
    cards(els,delay=0){
      if(!ok() || !els || !els.length) return;
      gsap.from(els,{y:26,opacity:0,scale:.96,duration:.6,ease:'back.out(1.7)',stagger:.06,delay,clearProps:'transform,opacity'});
    },
    /* Botão "Verificar" ficou pronto */
    ready(el){ if(ok()&&el) gsap.fromTo(el,{scale:.94},{scale:1,duration:.5,ease:'elastic.out(1.2,.4)'}); },
    /* Balança para dizer "não" (lição trancada) */
    nope(el){ if(ok()&&el) gsap.fromTo(el,{x:0},{x:0,duration:.4,ease:'none',keyframes:{x:[0,-9,9,-6,6,-3,0]}}); else if(el){el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')} },
    /* Lição acabou de ser liberada */
    unlock(el){ if(ok()&&el) gsap.fromTo(el,{scale:.4,rotation:-30,filter:'grayscale(1)'},{scale:1,rotation:0,filter:'grayscale(0)',duration:1,ease:'elastic.out(1,.45)',delay:.5}); },
    /* Número subindo + pulinho (XP, sequência) */
    pop(el){ if(ok()&&el) gsap.fromTo(el,{scale:1},{scale:1.35,duration:.18,yoyo:true,repeat:1,ease:'power2.out'}); },
    /* Gema voando até o contador de XP */
    fly(from,to,emoji='💎'){
      if(!ok()||!from||!to) return;
      const a=from.getBoundingClientRect(), b=to.getBoundingClientRect();
      for(let i=0;i<6;i++){
        const s=document.createElement('span'); s.className='flyer'; s.textContent=emoji; document.body.appendChild(s);
        gsap.set(s,{x:a.left+a.width/2,y:a.top+a.height/2,xPercent:-50,yPercent:-50,scale:.4});
        gsap.to(s,{keyframes:[{x:`+=${(Math.random()-.5)*90}`,y:`-=${40+Math.random()*50}`,scale:1.2,duration:.35,ease:'power2.out'},
          {x:b.left+b.width/2,y:b.top+b.height/2,scale:.5,duration:.6,ease:'power2.in'}],delay:i*.06,onComplete:()=>s.remove()});
      }
    }
  };
})();
