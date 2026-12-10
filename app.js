const unitIdx=id=>UNITS.findIndex(u=>u.id===id);
const MEDALS = [
  {m:'🌱', n:'Primeiro passo', d:'Termine 1 lição', ok:s=>doneCount()>=1},
  {m:'🖥️', n:'Expert em hardware', d:'Termine a Unidade 1', ok:s=>unitDone(unitIdx('pc'))},
  {m:'🔥', n:'Pegando fogo', d:'3 dias seguidos', ok:s=>s.bestStreak>=3},
  {m:'⭐', n:'Perfeita!', d:'Lição sem erros', ok:s=>s.perfects>=1},
  {m:'💎', n:'Colecionadora', d:'Junte 150 XP', ok:s=>s.xp>=150},
  {m:'📦', n:'Mestre das caixinhas', d:'Termine Variáveis', ok:s=>unitDone(unitIdx('var'))},
  {m:'🔁', n:'Rainha dos loops', d:'Termine Repetição', ok:s=>unitDone(unitIdx('loop'))},
  {m:'📋', n:'Organizadora', d:'Termine Listas', ok:s=>unitDone(unitIdx('list'))},
  {m:'⏩', n:'Corajosa', d:'Passe num teste de pulo', ok:s=>(s.tests||0)>=1},
  {m:'🛡️', n:'Super segura', d:'Termine Segurança online', ok:s=>!!s.done['net-1']},
  {m:'🏆', n:'Programadora', d:'Termine tudo!', ok:s=>doneCount()===totalLessons()},
];

/* ========================= ESTADO ========================= */
const KEY='codekids-v2';
let S = load();
function load(){
  const d={name:'',xp:0,done:{},seenTips:{},streak:0,bestStreak:0,lastDay:'',xpDay:'',xpToday:0,perfects:0,tests:0,sound:true};
  try{ return Object.assign(d, JSON.parse(localStorage.getItem(KEY)||'{}')); }catch(e){ return d; }
}
function save(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
const dayStr=(d=new Date())=>d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const yesterday=()=>{const d=new Date();d.setDate(d.getDate()-1);return dayStr(d)};
const curStreak=()=>(S.lastDay===dayStr()||S.lastDay===yesterday())?S.streak:0;
const todayXP=()=>S.xpDay===dayStr()?S.xpToday:0;
const GOAL=30;
const key=(u,l)=>UNITS[u].id+'-'+l;
const totalLessons=()=>UNITS.reduce((a,u)=>a+u.lessons.length,0);
const doneCount=()=>Object.keys(S.done).filter(k=>UNITS.some((U,u)=>U.lessons.some((_,l)=>key(u,l)===k))).length;
const unitDone=u=>u>=0&&UNITS[u].lessons.every((_,l)=>S.done[key(u,l)]);
function flatIndex(u,l){let n=0;for(let i=0;i<u;i++)n+=UNITS[i].lessons.length;return n+l}
function maxDoneFlat(){let m=-1;UNITS.forEach((U,u)=>U.lessons.forEach((_,l)=>{if(S.done[key(u,l)])m=Math.max(m,flatIndex(u,l))}));return m}
function isUnlocked(u,l){
  if(u===0&&l===0) return true;
  if(S.done[key(u,l)] || flatIndex(u,l)<=maxDoneFlat()) return true; // lições novas no meio do caminho ficam liberadas
  if(l>0) return !!S.done[key(u,l-1)];
  return !!S.done[key(u-1,UNITS[u-1].lessons.length-1)];
}
const app=document.getElementById('app');
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const pick=a=>a[Math.random()*a.length|0];
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ========================= FUNDO ========================= */
(function deco(){
  const sym=['{ }','</>','0 1','( )','✦','★','=','#','[ ]','1 0','⚙','♥'];
  const cols=['#7C5CFF','#3BA4FF','#FF5FA8','#2BC48A','#FF8A3D'];
  let h='';
  for(let i=0;i<18;i++){
    h+=`<span style="left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${16+Math.random()*26}px;color:${pick(cols)};animation-duration:${8+Math.random()*10}s;animation-delay:-${Math.random()*10}s">${pick(sym)}</span>`;
  }
  document.getElementById('deco').innerHTML=h;
})();

/* ========================= SOM ========================= */
let actx=null;
function beep(notes){
  if(!S.sound) return;
  try{
    actx=actx||new (window.AudioContext||window.webkitAudioContext)();
    let t=actx.currentTime;
    notes.forEach(([f,d,type])=>{
      const o=actx.createOscillator(),g=actx.createGain();
      o.type=type||'sine';o.frequency.value=f;
      g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+d);
      o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+d+.02);t+=d*.8;
    });
  }catch(e){}
}
const sndTap=()=>beep([[540,.05]]);
const sndOk=()=>beep([[660,.12],[880,.22]]);
const sndBad=()=>beep([[220,.18,'triangle'],[170,.25,'triangle']]);
const sndWin=()=>beep([[523,.14],[659,.14],[784,.14],[1047,.4]]);
const sndPage=()=>beep([[740,.07],[990,.08]]);

/* ========================= MASCOTE ========================= */
function bot(mood='', color='#7C5CFF'){
  const mouth = mood==='sad'
    ? '<path d="M48 82 Q60 72 72 82" stroke="#1E1B3A" stroke-width="4" fill="none" stroke-linecap="round"/>'
    : mood==='happy'
    ? '<path d="M44 72 Q60 94 76 72 Z" stroke="#1E1B3A" stroke-width="3.5" fill="#FF8BB0" stroke-linejoin="round"/>'
    : '<path d="M46 74 Q60 88 74 74" stroke="#1E1B3A" stroke-width="4" fill="#FF8BB0" stroke-linecap="round"/>';
  const brow = mood==='sad' ? '<path d="M38 52 l12 -5 M82 52 l-12 -5" stroke="#1E1B3A" stroke-width="3" stroke-linecap="round"/>' : '';
  const eyes = mood==='happy'
    ? '<path d="M37 62 Q45 52 53 62" stroke="#1E1B3A" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M67 62 Q75 52 83 62" stroke="#1E1B3A" stroke-width="5" fill="none" stroke-linecap="round"/>'
    : '<g class="eye-l"><circle cx="45" cy="60" r="8" fill="#1E1B3A"/><circle cx="48" cy="57" r="3" fill="#fff"/></g><g class="eye-r"><circle cx="75" cy="60" r="8" fill="#1E1B3A"/><circle cx="78" cy="57" r="3" fill="#fff"/></g>';
  return `<div class="bot ${mood||'idle'}"><svg viewBox="0 0 120 130" aria-hidden="true">
    <g class="ant"><line x1="60" y1="8" x2="60" y2="24" stroke="${color}" stroke-width="5" stroke-linecap="round"/><circle class="bulb" cx="60" cy="8" r="7" fill="#FFC83D"/></g>
    <rect x="18" y="22" width="84" height="76" rx="26" fill="${color}"/>
    <rect x="8" y="48" width="12" height="24" rx="6" fill="${color}"/>
    <rect x="100" y="48" width="12" height="24" rx="6" fill="${color}"/>
    <rect x="28" y="34" width="64" height="54" rx="18" fill="#fff"/>
    ${eyes}${brow}
    <circle cx="36" cy="74" r="5" fill="#FFB3C8"/><circle cx="84" cy="74" r="5" fill="#FFB3C8"/>
    ${mouth}
    <rect x="38" y="100" width="44" height="24" rx="10" fill="${color}"/>
    <circle cx="60" cy="112" r="5" fill="#FFC83D"/>
  </svg></div>`;
}

/* ========================= HOME ========================= */
let lastXP=null, newlyKey=null;
function renderHome(){
  const st=curStreak(), tx=todayXP();
  const bump = lastXP!==null && lastXP!==S.xp; lastXP=S.xp;
  let h=`<div class="top"><div class="in">
    <div class="logo"><i>🤖</i><div>Code<span>Kids</span></div></div>
    <div class="stat fire ${st?'on':'dim'}" title="Dias seguidos"><b>🔥</b> ${st}</div>
    <div class="stat gem ${bump?'bump':''}" title="XP total">💎 ${S.xp}</div>
    <button class="iconbtn" id="snd" title="Som">${S.sound?'🔊':'🔇'}</button>
  </div></div>
  <div class="wrap">
    <div class="hello">${bot('', '#7C5CFF')}
      <div style="flex:1">
        <h2>Oi, ${esc(S.name||'programadora')}! 👋 <button id="rename" title="Mudar nome">✏️</button></h2>
        <p>${tx>=GOAL?'Meta do dia completa! Você é demais! 🎉':pick(['Bora aprender hoje?','Cada lição te deixa mais esperta! 🧠','O Bit está te esperando! 🤖'])}</p>
        <div class="goal-l"><span>Meta do dia</span><span>${Math.min(tx,GOAL)}/${GOAL} XP</span></div>
        <div class="goal"><i id="goalbar" style="width:0%"></i></div>
      </div>
    </div>`;
  UNITS.forEach((U,u)=>{
    const ulock=!isUnlocked(u,0);
    h+=`<section class="unit ${ulock?'locked':''}" style="--uc:${U.color}">
      <div class="unit-head"><div class="em">${U.em}</div><div><small>Unidade ${u+1}</small><b>${U.title}</b><span>${U.desc}</span>
        ${ulock?`<button class="ubtn jump" data-jump="${u}">⏩ Pular pra cá</button>`:''}</div>
        <button class="ubtn guide" data-guide="${u}" title="Guia da unidade">📖</button></div>
      <div class="path">`;
    U.lessons.forEach((L,l)=>{
      const fi=flatIndex(u,l), k=key(u,l), done=S.done[k], open=isUnlocked(u,l), cur=open&&!done;
      const x=Math.round(Math.sin(fi*1.15)*70);
      const cls=(done?'done':(open?'current':'locked'))+(k===newlyKey?' newly':'');
      const icon=done?'👑':(open?U.icons[l]:'🔒');
      h+=`<div class="nodewrap" style="transform:translateX(${x}px)">
        ${cur?'<div class="start-tip">Começar!</div>':''}
        <button class="node ${cls}" style="--i:${l}" data-u="${u}" data-l="${l}" aria-label="${esc(L.title)}">${icon}</button>
        <div class="nodelabel">${esc(L.title)}</div>
      </div>`;
    });
    h+=`</div></section>`;
  });
  h+=`<div class="sec-title">🏅 Suas medalhas</div><div class="medals">`;
  MEDALS.forEach((M,i)=>{const ok=M.ok(S);h+=`<div class="medal ${ok?'':'off'}" style="animation-delay:${i*.2}s"><div class="m" style="animation-delay:${i*.3}s">${M.m}</div><b>${M.n}</b><small>${M.d}</small></div>`});
  h+=`</div><div class="foot-links"><button id="reset">Recomeçar do zero</button></div></div>`;
  app.innerHTML=h;
  setTimeout(()=>{const g=document.getElementById('goalbar'); if(g) g.style.width=Math.min(100,tx/GOAL*100)+'%'},80);

  // revela unidades ao rolar
  const units=app.querySelectorAll('.unit');
  if('IntersectionObserver' in window && !reduced){
    const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
    units.forEach(x=>io.observe(x));
  } else units.forEach(x=>x.classList.add('in'));

  app.querySelectorAll('.node').forEach(b=>b.onclick=()=>{
    const u=+b.dataset.u,l=+b.dataset.l;
    if(!isUnlocked(u,l)){ b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');beep([[180,.1,'triangle']]);return; }
    sndTap(); openSheet(u,l);
  });
  app.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>{sndTap();openJump(+b.dataset.jump)});
  app.querySelectorAll('[data-guide]').forEach(b=>b.onclick=()=>{sndTap();showGuide(+b.dataset.guide)});
  document.getElementById('snd').onclick=()=>{S.sound=!S.sound;save();renderHome()};
  document.getElementById('rename').onclick=askName;
  document.getElementById('reset').onclick=()=>modal(`${bot('sad')}<h2>Recomeçar do zero?</h2><p>Todo o XP, lições e medalhas serão apagados.</p>
    <div class="stack"><button class="btn red" data-act="yes">Sim, apagar tudo</button><button class="btn ghost" data-act="no">Cancelar</button></div>`,
    act=>{ if(act==='yes'){ const n=S.name, snd=S.sound; try{localStorage.removeItem(KEY)}catch(e){} S=load(); S.name=n; S.sound=snd; save(); lastXP=null; } renderHome(); });

  const target = newlyKey ? app.querySelector('.node.newly') : app.querySelector('.node.current');
  if(target && (newlyKey || !renderHome.scrolled)){ renderHome.scrolled=1; setTimeout(()=>target.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'}),250); }
  newlyKey=null;
}

/* ========================= MODAL / SHEET ========================= */
function modal(inner, onAct, cls=''){
  const m=document.createElement('div');m.className='modal '+cls;
  m.innerHTML=`<div class="box">${inner}</div>`;
  document.body.appendChild(m);
  m.addEventListener('click',e=>{
    if(e.target===m && cls.includes('sheet')){ m.remove(); return; }
    const a=e.target.closest('[data-act]'); if(a){ const r=onAct&&onAct(a.dataset.act,m); if(r!==false) m.remove(); }
  });
  return m;
}
function askName(){
  const m=modal(`${bot('happy')}<h2>Oi! Eu sou o Bit 🤖</h2><p>Vou te ensinar como os computadores funcionam e como programar! Qual é o seu nome?</p>
    <input id="nm" maxlength="20" placeholder="Seu nome" value="${esc(S.name)}" autocomplete="off">
    <button class="btn purple" data-act="ok">Vamos lá!</button>`,
    (act,el)=>{ const i=el.querySelector('#nm'),v=i.value.trim(); if(!v){i.classList.remove('shake');void i.offsetWidth;i.classList.add('shake');return false} S.name=v;save();renderHome(); });
  const inp=m.querySelector('#nm'); setTimeout(()=>inp.focus(),80);
  inp.addEventListener('keydown',e=>{if(e.key==='Enter')m.querySelector('[data-act=ok]').click()});
}
function openSheet(u,l){
  const U=UNITS[u], Ls=U.lessons[l], done=S.done[key(u,l)];
  modal(`<div style="--uc:${U.color}">
    <div class="sheet-em">${done?'👑':U.icons[l]}</div>
    <h2>${esc(Ls.title)}</h2>
    <div class="sheet-info"><span>Unidade ${u+1}</span><span>Lição ${l+1} de ${U.lessons.length}</span><span>${Ls.qs.length} perguntas</span></div>
    <div class="stack">
      <button class="btn uc" data-act="go">${done?'Praticar de novo +10 XP':'Começar +10 XP'}</button>
      <button class="btn ghost" data-act="tips">📖 Ver dicas da lição</button>
    </div></div>`,
    act=>{ if(act==='go'){ (!done && !S.seenTips[key(u,l)]) ? showTips(u,l) : startLesson(u,l); } else if(act==='tips') showTips(u,l); }, 'sheet');
}

/* ========================= DICAS ========================= */
function showTips(u,l,i=0){
  const U=UNITS[u], tips=U.lessons[l].tips, T=tips[i], last=i===tips.length-1;
  app.innerHTML=`<div class="screen tips" style="--uc:${U.color}">
    <div class="l-top"><button class="x" id="tx" aria-label="Fechar">✕</button><div style="flex:1;text-align:center;font-weight:900;color:var(--muted)">📖 Aprenda antes</div><button id="skip" style="color:var(--muted);font-weight:900;font-size:15px">Pular</button></div>
    <div class="center">
      <div class="tip-art"><span>${T.em}</span></div>
      <div class="tip-k">Dica ${i+1} de ${tips.length}</div>
      <div class="tip-t">${T.t}</div>
      <div class="tip-x">${T.x}</div>
      ${T.c?`<div class="code tipcode">${hl(T.c)}</div>`:''}
      <div class="dots">${tips.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>
    </div>
    <div class="tip-nav">
      ${i>0?'<button class="btn ghost" id="prev">←</button>':''}
      <button class="btn uc" id="nextTip">${last?'Começar lição! 🚀':'Próximo'}</button>
    </div></div>`;
  const begin=()=>{ S.seenTips[key(u,l)]=1; save(); startLesson(u,l); };
  document.getElementById('tx').onclick=()=>renderHome();
  document.getElementById('skip').onclick=begin;
  document.getElementById('nextTip').onclick=()=>{ sndPage(); last?begin():showTips(u,l,i+1); };
  const p=document.getElementById('prev'); if(p) p.onclick=()=>showTips(u,l,i-1);
  app.querySelector('.screen').style.animation='none';
  if(i===0) app.querySelector('.screen').style.animation='';
}

/* ========================= LIÇÃO ========================= */
let L=null;
function startLesson(u,l){
  const qs=UNITS[u].lessons[l].qs;
  L={u,l,queue:qs.map(q=>prep(q)),total:qs.length,done:0,hearts:5,mistakes:0,combo:0,sel:null,picked:[],phase:'ask',last:null,hint:false,fresh:true,firstRender:true,justChip:null,hintAnim:false};
  renderLesson();
}
function prep(q){
  const p={...q};
  if(q.o) p.opts=shuffle(q.o.map((t,i)=>({t,ok:i===0})));
  if(q.b){ let s; do{ s=shuffle(q.b.map((t,i)=>({t,i}))) }while(q.b.length>1 && s.every((x,i)=>x.i===i)); p.pool=s; }
  return p;
}
const TYPE_LABEL={mc:'Escolha a resposta certa',out:'O que aparece na tela?',fill:'Complete o código',order:'Coloque na ordem certa'};

function hl(code, fill){
  const KW=new Set(['if','else','elif','for','in','while','def','return','True','False','and','or','not']);
  const FN=new Set(['print','range']);
  const parts=code.split(/("[^"\n]*"|#[^\n]*|\b\d+\b|\b[A-Za-z_]\w*\b|___)/);
  return parts.map((p,i)=>{
    if(i%2===0) return esc(p);
    if(p==='___') return `<span class="blank ${fill?'filled':''}">${fill?esc(fill):'&nbsp;'}</span>`;
    if(p[0]==='"') return `<span class="str">${esc(p)}</span>`;
    if(p[0]==='#') return `<span class="com">${esc(p)}</span>`;
    if(/^\d/.test(p)) return `<span class="num">${p}</span>`;
    if(KW.has(p)) return `<span class="kw">${p}</span>`;
    if(FN.has(p)) return `<span class="fn">${p}</span>`;
    return esc(p);
  }).join('');
}

function renderLesson(){
  const q=L.queue[0], U=UNITS[L.u], fb=L.phase!=='ask';
  const prompt=q.p || (q.t==='out'?'O que esse código mostra na tela?':'');
  const mono = q.t==='out'||q.t==='fill'||q.m;
  const mood = fb ? (L.last.ok?'happy':'sad') : '';
  const test=L.mode==='test';
  let body=`<div class="qrow">${test?'<span class="testtag">⏩ Teste</span>':''}<div class="qtype">${TYPE_LABEL[q.t]}</div>${q.h&&!fb&&!test?`<button class="hintbtn ${L.hint?'used':''}" id="hint">💡 Dica</button>`:''}</div>
    <div class="ask">${bot(mood, U.color)}<div class="bubble">${prompt}</div></div>`;
  if(L.hint && q.h) body+=`<div class="hint ${L.hintAnim?'pop':''}"><span>💡</span><div><b>Dica do Bit:</b> ${q.h}</div></div>`;
  if(q.c){ const f = q.t==='fill' && L.sel!=null ? q.opts[L.sel].t : null; body+=`<div class="code">${hl(q.c,f)}</div>`; }
  if(q.t==='order'){
    const mc=q.mono?'mono':'', lc=q.lines?'lines':'', st=fb?(L.last.ok?'ok':'bad'):'';
    body+=`<div class="answer-line ${lc} ${st}" id="ans">${L.picked.map(pi=>`<button class="chip ${mc} ${pi===L.justChip?'just':''}" data-rm="${pi}">${esc(q.pool[pi].t)}</button>`).join('')}</div>
      <div class="pool ${lc}">${q.pool.map((b,pi)=>L.picked.includes(pi)?`<span class="chip ${mc} ghost">${esc(b.t)}</span>`:`<button class="chip ${mc}" data-add="${pi}">${esc(b.t)}</button>`).join('')}</div>`;
  } else {
    body+=`<div class="opts ${fb?'locked':''}">${q.opts.map((o,i)=>{
      let c=''; if(fb){ if(o.ok) c='right'; else if(i===L.sel) c='wrong'; if(L.firstRender===false&&L.animFb) c+=' anim'; } else if(i===L.sel) c='sel';
      return `<button class="opt ${mono?'mono':''} ${c}" style="--i:${i}" data-i="${i}"><span class="k">${i+1}</span><span class="t">${esc(o.t)}</span></button>`;
    }).join('')}</div>`;
  }
  const ready = q.t==='order' ? L.picked.length===q.pool.length : L.sel!=null;
  let foot='';
  if(!fb){
    foot=`<div class="l-foot"><div class="in"><button class="btn ${ready&&L.becameReady?'ready':''}" id="go" ${ready?'':'disabled'}>Verificar</button></div></div>`;
  } else {
    const ok=L.last.ok;
    const right = !ok ? `<b>Resposta certa:</b> ${esc(L.last.right)}<br>` : '';
    foot=`<div class="l-foot ${ok?'ok':'bad'}"><div class="in">
      <div class="fb"><div class="ic">${ok?'✅':'💡'}</div><div><h3>${L.last.msg}</h3><p>${right}${q.e||''}</p></div></div>
      <button class="btn ${ok?'':'red'}" id="go">Continuar</button></div></div>`;
  }
  const combo = fb && L.last.ok && L.combo>=3 && L.animFb ? `<div class="combo">🔥 ${L.combo} seguidas!</div>` : '';
  const firstScreen = L.firstRender;
  app.innerHTML=`<div class="screen" style="${firstScreen?'':'animation:none'}">
    <div class="l-top"><button class="x" id="quit" aria-label="Sair">✕</button>
      <div class="bar"><i style="width:${L.prevPct??0}%"></i></div>
      <div class="hearts" id="hearts">❤️ ${L.hearts}</div>${combo}</div>
    <div class="l-body"><div class="in ${L.fresh?'enter':''}">${body}</div></div>${foot}</div>`;
  // barra animada a partir do valor anterior
  const pct=(L.mode==='test'?L.answered:L.done)/L.total*100; const bar=app.querySelector('.bar i');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{bar.style.width=pct+'%'})); L.prevPct=pct;
  L.fresh=false; L.firstRender=false; L.justChip=null; L.hintAnim=false; L.becameReady=false;

  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ if(L.phase!=='ask')return; const was=L.sel!=null; L.sel=+b.dataset.i; L.becameReady=!was; sndTap(); renderLesson(); });
  app.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{ if(L.phase!=='ask')return; const pi=+b.dataset.add; L.picked.push(pi); L.justChip=pi; L.becameReady=L.picked.length===q.pool.length; sndTap(); renderLesson(); });
  app.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{ if(L.phase!=='ask')return; L.picked=L.picked.filter(x=>x!==+b.dataset.rm); renderLesson(); });
  const hb=document.getElementById('hint'); if(hb) hb.onclick=()=>{ if(L.hint)return; L.hint=true; L.hintAnim=true; beep([[880,.08],[1175,.12]]); renderLesson(); };
  document.getElementById('go').onclick=()=> L.phase==='ask'?check():next();
  document.getElementById('quit').onclick=()=>modal(`${bot('sad')}<h2>Espera, não vai! 🥺</h2><p>Se sair agora, vai perder o progresso desta lição.</p>
    <div class="stack"><button class="btn purple" data-act="stay">Continuar aprendendo</button><button class="btn ghost" data-act="quit">Sair</button></div>`,
    act=>{ if(act==='quit'){ L=null; renderHome(); } });
}

function burst(el, colors){
  if(reduced||!el) return;
  const r=el.getBoundingClientRect(), cx=r.left+r.width/2, cy=r.top+r.height/2;
  for(let i=0;i<18;i++){
    const p=document.createElement('i'); p.className='burst';
    const a=Math.PI*2*i/18+Math.random()*.3, d=60+Math.random()*70;
    p.style.left=cx+'px'; p.style.top=cy+'px'; p.style.background=pick(colors);
    p.style.setProperty('--dx',Math.cos(a)*d+'px'); p.style.setProperty('--dy',Math.sin(a)*d+'px');
    p.style.width=p.style.height=(6+Math.random()*8)+'px';
    document.body.appendChild(p); setTimeout(()=>p.remove(),800);
  }
}

function check(){
  const q=L.queue[0]; let ok,right;
  if(q.t==='order'){
    ok = L.picked.map(pi=>q.pool[pi].t).join('\n') === q.b.join('\n');
    right = q.lines ? q.b.map(s=>s.trim()).join('  →  ') : q.b.join(q.mono?' ':'  →  ');
  } else {
    ok=q.opts[L.sel].ok; right=q.opts.find(o=>o.ok).t.replace(/\n/g,' ');
  }
  const msg = ok ? pick(['Mandou bem! 🎉','Incrível! ⭐','Isso aí! 🚀','Genial! 🧠','Arrasou! 💜']) : pick(['Quase! 💪','Ops, não foi dessa vez!','Calma, você consegue!']);
  L.last={ok,right,msg}; L.phase='feedback'; L.animFb=true; L.answered=(L.answered||0)+1;
  if(ok){ L.done++; L.combo++; sndOk(); }
  else { L.hearts--; L.mistakes++; L.combo=0; sndBad(); }
  renderLesson(); L.animFb=false;
  if(ok){
    burst(app.querySelector('.opt.right')||document.getElementById('ans'),['#2BC48A','#FFC83D','#7C5CFF','#3BA4FF','#FF5FA8']);
  } else {
    const h=document.getElementById('hearts'); h.classList.add('hit');
    const b=document.createElement('div'); b.className='lost'; b.textContent='💔'; app.querySelector('.l-top').appendChild(b);
  }
}
function next(){
  const q=L.queue.shift();
  if(!L.last.ok && L.mode!=='test') L.queue.push(prep(q)); // na lição, pergunta errada volta no final
  L.sel=null; L.picked=[]; L.phase='ask'; L.hint=false; L.fresh=true;
  if(L.hearts<=0) return renderFail();
  if(!L.queue.length) return L.mode==='test' ? finishTest() : finish();
  renderLesson();
}

function renderFail(){
  sndBad();
  const {u,l}=L;
  if(L.mode==='test'){
    const t=L.target;
    app.innerHTML=`<div class="screen"><div class="center">
      ${bot('sad', UNITS[t].color)}
      <h1 class="sad">Não foi dessa vez 💔</h1>
      <p>Tudo bem! Fazer as lições primeiro vai te deixar craque nesse assunto. Você também pode tentar o teste de novo.</p>
      <div class="stack"><button class="btn" id="home">Fazer as lições</button><button class="btn ghost" id="retry">Tentar o teste de novo</button></div>
    </div></div>`;
    document.getElementById('retry').onclick=()=>startTest(t);
    document.getElementById('home').onclick=()=>{L=null;renderHome()};
    return;
  }
  app.innerHTML=`<div class="screen"><div class="center">
    ${bot('sad', UNITS[u].color)}
    <h1 class="sad">Os corações acabaram 💔</h1>
    <p>Errar faz parte de aprender! Todo programador erra muitas vezes. Que tal rever as dicas e tentar de novo?</p>
    <div class="stack"><button class="btn" id="retry">Tentar de novo</button><button class="btn ghost" id="tipsAgain">📖 Rever as dicas</button><button class="btn ghost" id="home">Voltar</button></div>
  </div></div>`;
  document.getElementById('retry').onclick=()=>startLesson(u,l);
  document.getElementById('tipsAgain').onclick=()=>{L=null;showTips(u,l)};
  document.getElementById('home').onclick=()=>{L=null;renderHome()};
}

function countUp(el,to,prefix=''){
  if(!el) return; if(reduced){el.textContent=prefix+to;return}
  const t0=performance.now(), dur=900;
  (function f(t){const k=Math.min(1,(t-t0)/dur), v=Math.round(to*(1-Math.pow(1-k,3))); el.textContent=prefix+v+(el.dataset.suf||''); if(k<1&&el.isConnected) requestAnimationFrame(f)})(t0);
}

function finish(){
  const before=MEDALS.map(M=>M.ok(S));
  const wasDone=S.done[key(L.u,L.l)];
  const perfect=L.mistakes===0, gain=10+(perfect?5:0);
  addXP(gain);
  if(perfect) S.perfects=(S.perfects||0)+1;
  S.done[key(L.u,L.l)]=true;
  save();
  // próxima lição desbloqueada ganha animação na trilha
  if(!wasDone){
    let nu=L.u, nl=L.l+1; if(nl>=UNITS[nu].lessons.length){nu++;nl=0}
    newlyKey = nu<UNITS.length ? key(nu,nl) : null;
  }
  const newly=MEDALS.filter((M,i)=>!before[i]&&M.ok(S));
  const acc=Math.round(L.total/(L.total+L.mistakes)*100);
  const U=UNITS[L.u];
  sndWin(); confetti();
  app.innerHTML=`<div class="screen" style="--uc:${U.color}"><div class="center">
    <div class="hero"><div class="rays"></div>${bot('happy', U.color)}</div>
    <h1>${perfect?'Lição perfeita! ⭐':'Lição completa! 🎉'}</h1>
    <p>${pick(['Você está virando uma programadora de verdade!','O Bit está muito orgulhoso de você!','Seu cérebro está ficando mais forte! 🧠'])}</p>
    <div class="res">
      <div style="--rc:var(--yellow-d)"><small>XP ganho</small><b>💎 <span id="cxp">0</span></b></div>
      <div style="--rc:var(--green)"><small>Acertos</small><b>🎯 <span id="cacc" data-suf="%">0%</span></b></div>
      <div style="--rc:var(--orange)"><small>Sequência</small><b>🔥 ${S.streak}</b></div>
    </div>
    ${newly.map(M=>`<div class="newmedal">Nova medalha: <b>${M.m} ${M.n}</b>!</div>`).join('')}
    <div class="stack"><button class="btn" id="cont">Continuar</button></div>
  </div></div>`;
  setTimeout(()=>{countUp(document.getElementById('cxp'),gain);countUp(document.getElementById('cacc'),acc)},450);
  document.getElementById('cont').onclick=()=>{L=null;renderHome()};
}

function addXP(gain){
  const today=dayStr();
  if(S.lastDay!==today){ S.streak = S.lastDay===yesterday()? S.streak+1 : 1; S.lastDay=today; }
  S.bestStreak=Math.max(S.bestStreak||0,S.streak);
  if(S.xpDay!==today){S.xpDay=today;S.xpToday=0}
  S.xp+=gain; S.xpToday+=gain;
}

/* ========================= TESTE PARA PULAR ========================= */
const TEST_SIZE=10, TEST_HEARTS=3;
function openJump(t){
  const U=UNITS[t];
  modal(`<div style="--uc:${U.color}">
    <div class="sheet-em">⏩</div>
    <h2>Pular para a Unidade ${t+1}?</h2>
    <p>Mostre que você já sabe tudo das <b>Unidades 1 a ${t}</b>! Se passar, elas ficam completas e a Unidade ${t+1} é liberada.</p>
    <div class="sheet-info"><span>📝 ${TEST_SIZE} perguntas</span><span>❤️ ${TEST_HEARTS} corações</span><span>🚫 sem dicas</span></div>
    <div class="stack"><button class="btn uc" data-act="go">Começar teste</button><button class="btn ghost" data-act="no">Agora não</button></div></div>`,
    act=>{ if(act==='go') startTest(t); }, 'sheet');
}
function startTest(t){
  // pega perguntas de todas as unidades que serão puladas, com mais peso nas mais recentes
  const pools=[]; for(let u=0;u<t;u++) pools.push(shuffle(UNITS[u].lessons.flatMap(Ls=>Ls.qs)));
  const chosen=[];
  while(chosen.length<TEST_SIZE && pools.some(p=>p.length)){
    for(let u=t-1;u>=0 && chosen.length<TEST_SIZE;u--){ if(pools[u].length) chosen.push(pools[u].pop()); if(u===t-1&&pools[u].length&&chosen.length<TEST_SIZE) chosen.push(pools[u].pop()); }
  }
  const qs=shuffle(chosen);
  L={mode:'test',target:t,u:t,l:0,queue:qs.map(prep),total:qs.length,done:0,answered:0,hearts:TEST_HEARTS,mistakes:0,combo:0,sel:null,picked:[],phase:'ask',last:null,hint:false,fresh:true,firstRender:true,justChip:null,hintAnim:false};
  renderLesson();
}
function finishTest(){
  const t=L.target, before=MEDALS.map(M=>M.ok(S));
  for(let u=0;u<t;u++) UNITS[u].lessons.forEach((_,l)=>{S.done[key(u,l)]=true;S.seenTips[key(u,l)]=1});
  S.tests=(S.tests||0)+1; addXP(20); save();
  newlyKey=key(t,0);
  const newly=MEDALS.filter((M,i)=>!before[i]&&M.ok(S));
  const acc=Math.round(L.done/L.total*100), U=UNITS[t];
  sndWin(); confetti();
  app.innerHTML=`<div class="screen" style="--uc:${U.color}"><div class="center">
    <div class="hero"><div class="rays"></div>${bot('happy', U.color)}</div>
    <h1>Você passou! 🚀</h1>
    <p>Unidade ${t+1}: <b>${esc(U.title)}</b> liberada! Você manda muito bem.</p>
    <div class="res">
      <div style="--rc:var(--yellow-d)"><small>XP ganho</small><b>💎 <span id="cxp">0</span></b></div>
      <div style="--rc:var(--green)"><small>Acertos</small><b>🎯 <span id="cacc" data-suf="%">0%</span></b></div>
      <div style="--rc:var(--red)"><small>Corações</small><b>❤️ ${L.hearts}</b></div>
    </div>
    ${newly.map(M=>`<div class="newmedal">Nova medalha: <b>${M.m} ${M.n}</b>!</div>`).join('')}
    <div class="stack"><button class="btn" id="cont">Continuar</button></div>
  </div></div>`;
  setTimeout(()=>{countUp(document.getElementById('cxp'),20);countUp(document.getElementById('cacc'),acc)},450);
  document.getElementById('cont').onclick=()=>{L=null;renderHome()};
}

/* ========================= GUIA DA UNIDADE ========================= */
function showGuide(u){
  const U=UNITS[u];
  let h=`<div class="screen" style="--uc:${U.color}">
    <div class="l-top"><button class="x" id="gx" aria-label="Fechar">✕</button><div style="flex:1;font-weight:900;font-size:18px">📖 Guia da Unidade ${u+1}</div></div>
    <div class="l-body"><div class="in">
      <div class="g-head"><span>${U.em}</span><div><b>${esc(U.title)}</b><small>${esc(U.desc)}</small></div></div>`;
  U.lessons.forEach((Ls,l)=>{
    h+=`<h3 class="g-l">Lição ${l+1} · ${esc(Ls.title)}</h3>`;
    Ls.tips.forEach(T=>{ h+=`<div class="gcard"><div class="gem2">${T.em}</div><div style="min-width:0;flex:1"><b>${T.t}</b><p>${T.x}</p>${T.c?`<div class="code">${hl(T.c)}</div>`:''}</div></div>`; });
  });
  h+=`</div></div></div>`;
  app.innerHTML=h;
  document.getElementById('gx').onclick=()=>renderHome();
}

function confetti(){
  if(reduced) return;
  const c=document.createElement('div');c.className='confetti';
  const cols=['#7C5CFF','#2BC48A','#FFC83D','#FF5FA8','#3BA4FF','#FF8A3D'];
  for(let i=0;i<90;i++){const p=document.createElement('i');
    p.style.left=Math.random()*100+'%';p.style.background=cols[i%cols.length];
    p.style.animationDuration=(1.8+Math.random()*1.8)+'s';p.style.animationDelay=(Math.random()*.6)+'s';
    if(i%3===0) p.style.borderRadius='50%';
    p.style.transform=`rotate(${Math.random()*360}deg)`;c.appendChild(p)}
  document.body.appendChild(c);setTimeout(()=>c.remove(),4500);
}

/* teclado: 1-4 escolhe, Enter verifica/continua */
document.addEventListener('keydown',e=>{
  if(document.querySelector('.modal')) return;
  if(!L){ const n=document.getElementById('nextTip'); if(n&&(e.key==='Enter'||e.key==='ArrowRight')){e.preventDefault();n.click()} const p=document.getElementById('prev'); if(p&&e.key==='ArrowLeft') p.click(); return; }
  const go=document.getElementById('go');
  if(e.key==='Enter'&&go&&!go.disabled){e.preventDefault();go.click();}
  const n=+e.key; if(n>=1&&n<=4){const o=app.querySelector(`.opt[data-i="${n-1}"]`); if(o) o.click();}
});

renderHome();
if(!S.name) askName();
