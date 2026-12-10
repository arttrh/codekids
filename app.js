/* =========================================================
   CodeKids: telas e regras do jogo
   Dados ........ store.js   (progresso e sequência)
   Mascote ...... mascot.js  (o Bit de pelúcia)
   Movimento .... motion.js  (GSAP)
   Conteúdo ..... data1.js, data2.js, data3.js
   Treino ....... train.js   (níveis infinitos)
   ========================================================= */
const unitIdx = id => UNITS.findIndex(u=>u.id===id);
const infTotal = s => Object.values(s.inf||{}).reduce((a,b)=>a+b,0);

/* Medalhas: novas entram SEMPRE no fim. "id" não pode mudar (fica salvo em S.got) */
const MEDALS = [
  {id:'first',   m:'🌱', n:'Primeiro passo',      d:'Termine 1 lição',                 ok:s=>doneCount()>=1},
  {id:'hw',      m:'🖥️', n:'Expert em hardware',  d:'Termine a Unidade 1',             ok:s=>unitDone(unitIdx('pc'))},
  {id:'fire3',   m:'🔥', n:'Pegando fogo',        d:'3 dias seguidos',                 ok:s=>s.bestStreak>=3},
  {id:'perfect', m:'⭐', n:'Perfeita!',           d:'Lição sem erros',                 ok:s=>s.perfects>=1},
  {id:'gem150',  m:'💎', n:'Colecionadora',       d:'Junte 150 XP',                    ok:s=>s.xp>=150},
  {id:'var',     m:'📦', n:'Mestre das caixinhas', d:'Termine Variáveis',              ok:s=>unitDone(unitIdx('var'))},
  {id:'loop',    m:'🔁', n:'Rainha dos loops',    d:'Termine Repetição',               ok:s=>unitDone(unitIdx('loop'))},
  {id:'list',    m:'📋', n:'Organizadora',        d:'Termine Listas',                  ok:s=>unitDone(unitIdx('list'))},
  {id:'jump',    m:'⏩', n:'Corajosa',            d:'Passe num teste de pulo',         ok:s=>(s.tests||0)>=1},
  {id:'safe',    m:'🛡️', n:'Super segura',        d:'Termine Segurança online',        ok:s=>!!s.done['net-1']},
  {id:'all',     m:'🏆', n:'Programadora',        d:'Termine todas as lições',         ok:s=>doneCount()===totalLessons()},
  {id:'week',    m:'🗓️', n:'Uma semana inteira',  d:'7 dias seguidos',                 ok:s=>s.bestStreak>=7},
  {id:'month',   m:'🌙', n:'Imparável',           d:'30 dias seguidos',                ok:s=>s.bestStreak>=30},
  {id:'inf1',    m:'♾️', n:'Treino sem fim',      d:'Complete 1 nível de treino',      ok:s=>infTotal(s)>=1},
  {id:'inf5',    m:'🏋️', n:'Atleta do cérebro',   d:'Chegue ao nível 5 num treino',    ok:s=>Object.values(s.inf||{}).some(v=>v>=5)},
  {id:'inf25',   m:'🚀', n:'Foguete',             d:'Complete 25 níveis de treino',    ok:s=>infTotal(s)>=25},
  {id:'logic',   m:'🧩', n:'Pensadora',           d:'Termine Lógica',                  ok:s=>unitDone(unitIdx('logic'))},
  {id:'debug',   m:'🐞', n:'Caçadora de bugs',    d:'Termine Caçadores de bugs',       ok:s=>unitDone(unitIdx('debug'))},
  {id:'game',    m:'🎲', n:'Criadora de jogos',   d:'Termine Meu primeiro jogo',       ok:s=>unitDone(unitIdx('game'))},
  {id:'web',     m:'🎨', n:'Construtora de sites', d:'Termine Criando sites',          ok:s=>unitDone(unitIdx('web'))},
  {id:'robo',    m:'🦾', n:'Engenheira de robôs', d:'Termine Robôs e sensores',        ok:s=>unitDone(unitIdx('robo'))},
  {id:'gem1000', m:'🌟', n:'Mil estrelas',        d:'Junte 1000 XP',                   ok:s=>s.xp>=1000},
  {id:'backup',  m:'💾', n:'Precavida',           d:'Faça um backup do progresso',     ok:s=>!!s.lastBackup},
];
const earned = M => !!(S.got && S.got[M.id]) || M.ok(S);
/* Quem terminou as 30 lições da versão antiga já tinha a medalha "Programadora".
   Ela continua valendo, mesmo depois que entraram lições novas. */
const ORIGINAL_UNITS = ['pc','dentro','algo','var','if','loop','list','func','net'];
function keepLegacyMedals(){
  if(!LEGACY) return;
  LEGACY = false;
  S.got = S.got || {};
  if(!S.got.all && ORIGINAL_UNITS.every(id=>{ const i=unitIdx(id); return i>=0 && unitDone(i); })) S.got.all = dayStr();
}
function syncMedals(){
  S.got = S.got || {}; const n = [];
  MEDALS.forEach(M=>{ if(!S.got[M.id] && M.ok(S)){ S.got[M.id] = dayStr(); n.push(M); } });
  return n;
}

const FACTS = [
  'O primeiro "bug" famoso foi uma mariposa de verdade, encontrada dentro de um computador em 1947! 🦋',
  'Ada Lovelace escreveu um dos primeiros programas de computador, há mais de 180 anos. 👩‍💻',
  'A linguagem Python ganhou esse nome por causa de um programa de humor, e não da cobra! 🐍',
  'Um computador comum faz bilhões de contas por segundo. ⚡',
  'Tudo no computador, até fotos e músicas, vira 0 e 1 lá dentro. 💡',
  'O primeiro site da internet foi criado em 1991, e ainda dá para visitar! 🌐',
  'Margaret Hamilton liderou a equipe que escreveu o programa que levou astronautas à Lua. 🚀',
  'Uma senha longa, tipo uma frase engraçada, é mais forte que uma senha curta e complicada. 🔐',
  'Robôs usam sensores como se fossem olhos, ouvidos e pele. 🤖',
  'O primeiro mouse foi feito de madeira, nos anos 1960! 🖱️',
  'Um byte tem 8 bits. Com 8 bits dá para formar 256 combinações diferentes. 🔢',
  'Os emojis que você usa também são guardados como números dentro do computador. 😄',
  'Programadores profissionais passam boa parte do tempo procurando e consertando bugs. 🐞',
  'Os jogos de videogame têm um "loop do jogo" que roda dezenas de vezes por segundo. 🎮',
];

/* ========================= REGRAS ========================= */
const GOAL = 30;
const key = (u,l) => UNITS[u].id+'-'+l;
const totalLessons = () => UNITS.reduce((a,u)=>a+u.lessons.length,0);
const doneCount = () => Object.keys(S.done).filter(k=>UNITS.some((U,u)=>U.lessons.some((_,l)=>key(u,l)===k))).length;
const unitDone = u => u>=0 && !!UNITS[u] && UNITS[u].lessons.every((_,l)=>S.done[key(u,l)]);
function flatIndex(u,l){ let n=0; for(let i=0;i<u;i++) n+=UNITS[i].lessons.length; return n+l; }
function maxDoneFlat(){ let m=-1; UNITS.forEach((U,u)=>U.lessons.forEach((_,l)=>{ if(S.done[key(u,l)]) m=Math.max(m,flatIndex(u,l)); })); return m; }
function isUnlocked(u,l){
  if(u===0 && l===0) return true;
  if(S.done[key(u,l)] || flatIndex(u,l)<=maxDoneFlat()) return true; // lições novas no meio do caminho ficam liberadas
  if(l>0) return !!S.done[key(u,l-1)];
  return !!S.done[key(u-1,UNITS[u-1].lessons.length-1)];
}
function currentKey(){
  for(let u=0;u<UNITS.length;u++) for(let l=0;l<UNITS[u].lessons.length;l++)
    if(!S.done[key(u,l)] && isUnlocked(u,l)) return key(u,l);
  return null;
}

/* ========================= AJUDANTES ========================= */
const app = document.getElementById('app');
const esc = s => String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const shuffle = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; };
const pick = a => a[Math.random()*a.length|0];
/* Escolha que fica igual o dia todo (o texto não muda a cada clique) */
const dailyPick = (a, salt=0) => { const d=dayStr(); let h=salt; for(const c of d) h=(h*31+c.charCodeAt(0))>>>0; return a[h%a.length]; };
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const plural = (n, one, many) => n===1 ? one : many;
const M_ = { animate:(...a)=>window.Mascot&&Mascot.animate(...a) };
const MO = new Proxy({}, { get:(_,k)=>(...a)=>window.Motion&&Motion[k]&&Motion[k](...a) });

function toast(text){
  const d = document.createElement('div'); d.className='toast'; d.setAttribute('role','status'); d.textContent=text;
  document.body.appendChild(d);
  setTimeout(()=>d.classList.add('out'), 2600); setTimeout(()=>d.remove(), 3100);
}

/* ========================= FUNDO ========================= */
(function deco(){
  const sym=['{ }','</>','0 1','( )','✦','★','=','#','[ ]','1 0','⚙','♥'];
  const cols=['#7C5CFF','#3BA4FF','#FF5FA8','#2BC48A','#FF8A3D'];
  let h='';
  for(let i=0;i<14;i++){
    h+=`<span style="left:${Math.random()*100}%;top:${Math.random()*100}%;font-size:${16+Math.random()*24}px;color:${pick(cols)};animation-duration:${9+Math.random()*10}s;animation-delay:-${Math.random()*10}s">${pick(sym)}</span>`;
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

/* Logo: o Bit em versão mini (SVG leve, sem filtros) */
const LOGO = `<svg class="logo-bit" viewBox="0 0 40 40" aria-hidden="true"><path d="M20 8 C19 5,21 4,20 2.5" stroke="#2B2347" stroke-width="1.4" fill="none" stroke-linecap="round"/><circle cx="20" cy="3" r="2.8" fill="#FFC83D"/><rect x="3" y="8" width="34" height="30" rx="13" fill="#A78BFA"/><rect x="11" y="16" width="7" height="10" rx="3.5" fill="#fff"/><rect x="22" y="16" width="7" height="10" rx="3.5" fill="#fff"/><circle cx="15" cy="21.5" r="2.2" fill="#2B2347"/><circle cx="26" cy="21.5" r="2.2" fill="#2B2347"/><ellipse cx="9" cy="29" rx="2.6" ry="1.6" fill="#FF9EC0"/><ellipse cx="31" cy="29" rx="2.6" ry="1.6" fill="#FF9EC0"/></svg>`;

/* ========================= CASCA (menu + telas) ========================= */
const NAV = [['learn','🗺️','Aprender'],['train','♾️','Treinar'],['medals','🏅','Medalhas'],['me','🧸','Perfil']];
let view='learn', lastXP=null, newlyKey=null;

function go(v){
  view=v;
  if(v==='learn') renderHome.scrolled=0; // ao voltar para a trilha, rola até a lição atual
  renderHome();
  if(v!=='learn') scrollTo({top:0});
}

function renderHome(){
  L=null; MO.clear();
  const st=curStreak();
  const bump = lastXP!==null && lastXP!==S.xp; lastXP=S.xp;
  app.innerHTML=`<div class="shell">
    <nav class="side" aria-label="Menu principal">
      <div class="brand">${LOGO}<b>Code<span>Kids</span></b></div>
      ${NAV.map(([v,ic,t])=>`<button class="navbtn ${view===v?'on':''}" data-view="${v}" ${view===v?'aria-current="page"':''}><i>${ic}</i><span>${t}</span></button>`).join('')}
    </nav>
    <main class="main">
      <header class="top">
        <div class="brand m">${LOGO}<b>Code<span>Kids</span></b></div>
        <button class="stat fire ${st?'on':'dim'}" data-view="me" title="Dias seguidos"><b>🔥</b> ${st}</button>
        <span class="stat gem ${bump?'bump':''}" title="XP total">💎 ${S.xp}</span>
        <button class="iconbtn" data-do="sound" aria-label="${S.sound?'Desligar':'Ligar'} som">${S.sound?'🔊':'🔇'}</button>
      </header>
      <div class="view view-${view}">${VIEWS[view]()}</div>
    </main>
    <aside class="rail" aria-label="Resumo">${railHTML()}</aside>
  </div>`;
  M_.animate(app);
  MO.cards(app.querySelectorAll('.card-in'));
  const g=document.getElementById('goalbar'); if(g) setTimeout(()=>g.style.width=Math.min(100,todayXP()/GOAL*100)+'%',120);
  if(view==='learn'){
    MO.path(app);
    const nw=app.querySelector('.node.newly'); if(nw) MO.unlock(nw);
    scrollToCurrent();
  }
  newlyKey=null;
}
function scrollToCurrent(){
  const target = app.querySelector('.node.newly') || app.querySelector('.node.is-cur');
  if(target && (target.classList.contains('newly') || !renderHome.scrolled)){
    renderHome.scrolled=1;
    setTimeout(()=>target.scrollIntoView({block:'center',behavior:reduced?'auto':'smooth'}),250);
  }
}

/* ---------- Aprender ---------- */
function helloHTML(){
  const tx=todayXP(), st=curStreak(), hr=new Date().getHours();
  const hi = hr<12?'Bom dia':hr<18?'Boa tarde':'Boa noite';
  let msg;
  if(!S.xp) msg='Sua aventura começa aqui embaixo. Toque no círculo que está brilhando! ✨';
  else if(tx>=GOAL) msg=dailyPick(['Meta do dia completa! Seu cérebro agradece. 🧠','Você bateu a meta de hoje! O Bit está dançando. 💃','Meta cumprida! Quer encarar um treino extra? ♾️']);
  else if(st && S.lastDay!==dayStr()) msg=`Faça uma lição hoje para manter seu fogo de ${st} ${plural(st,'dia','dias')} aceso! 🔥`;
  else msg=dailyPick(['Bora aprender uma coisa nova hoje?','Cada lição deixa você mais esperta! 🧠','Programar é dar ordens para o computador. Vamos treinar?','Hoje é um ótimo dia para caçar bugs! 🐞','Que tal uma lição rapidinha? Leva uns 3 minutos. ⏱️']);
  return `<section class="hello card-in">
    <div class="hello-bot">${bot('')}</div>
    <div class="hello-t">
      <small>${hi},</small>
      <h2>${esc(S.name||'programadora')}! <button class="pen" data-do="rename" aria-label="Mudar nome">✏️</button></h2>
      <p>${msg}</p>
      <div class="goal-l"><span>Meta do dia</span><span>${Math.min(tx,GOAL)}/${GOAL} XP</span></div>
      <div class="goal"><i id="goalbar"></i></div>
    </div>
    ${weekHTML('in-hello')}
  </section>`;
}
function weekHTML(cls=''){
  const letters='DSTQQSS', t=dayStr(); let h='';
  for(let i=6;i>=0;i--){
    const d=addDays(t,-i), on=wasActive(d);
    h+=`<div class="wd ${on?'on':''} ${i===0?'today':''}"><small>${letters[parseDay(d).getDay()]}</small><i>${on?'🔥':''}</i></div>`;
  }
  return `<div class="week ${cls}" aria-label="Seus últimos 7 dias">${h}</div>`;
}
function pathHTML(){
  const cur=currentKey(); let h='';
  UNITS.forEach((U,u)=>{
    const ulock=!isUnlocked(u,0), nDone=U.lessons.filter((_,l)=>S.done[key(u,l)]).length;
    h+=`<section class="unit ${ulock?'locked':''}" style="--uc:${U.color}">
      <header class="unit-head">
        <div class="em">${U.em}</div>
        <div class="ut"><small>Unidade ${u+1} · ${nDone}/${U.lessons.length}</small><b>${esc(U.title)}</b><span>${esc(U.desc)}</span>
          ${ulock?`<button class="ubtn jump" data-jump="${u}">⏩ Já sei isso! Pular pra cá</button>`:''}</div>
        <button class="ubtn guide" data-guide="${u}" aria-label="Guia da unidade ${u+1}">📖</button>
      </header>
      <div class="path">`;
    U.lessons.forEach((Ls,l)=>{
      const fi=flatIndex(u,l), k=key(u,l), done=S.done[k], open=isUnlocked(u,l), isCur=k===cur;
      const x=Math.round(Math.sin(fi*1.15)*70);
      const cls=(done?'done':(open?'current':'locked'))+(isCur?' is-cur':'')+(k===newlyKey?' newly':'');
      const icon=done?'👑':(open?U.icons[l]:'🔒');
      h+=`<div class="nodewrap" style="--x:${x}px">
        ${isCur?`<div class="start-tip">${S.xp?'Continuar':'Começar!'}</div><div class="pathbot ${x>0?'left':'right'}">${bot('')}</div>`:''}
        <button class="node ${cls}" data-u="${u}" data-l="${l}" aria-label="${esc(Ls.title)}${done?', feita':open?'':', trancada'}"><span>${icon}</span></button>
        <div class="nodelabel">${esc(Ls.title)}</div>
      </div>`;
    });
    h+=`</div></section>`;
  });
  return h;
}
function learnView(){
  return helloHTML() + pathHTML() + `<section class="endcard card-in">
    <div class="end-em">♾️</div>
    <div><b>Terminou as lições? O treino não acaba!</b>
    <p>No Treino infinito, o Bit inventa desafios novos sempre que você quiser, cada vez mais difíceis.</p>
    <button class="btn purple" data-view="train">Ir para o treino</button></div>
  </section>`;
}

/* ---------- Treinar ---------- */
function trainView(){
  const tiles = TRACKS.filter(T=>!T.need || T.need()).map(T=>{
    const lv=S.inf[T.id]||0, stars=Math.floor(lv/5);
    return `<button class="tile card-in ${T.size||''}" style="--uc:${T.color}" data-track="${T.id}">
      <span class="tile-top"><span class="tile-em">${T.em}</span><span class="tile-lv">Nível ${lv+1}</span></span>
      <b>${T.title}</b><small>${T.desc}</small>
      <span class="tile-bar" aria-label="${lv%5} de 5 até a próxima estrela"><i style="width:${(lv%5)/5*100}%"></i></span>
      <span class="tile-foot"><span>${stars?'⭐'.repeat(Math.min(stars,5))+(stars>5?` ×${stars}`:''):'Próxima estrela: '+(5-lv%5)+' '+plural(5-lv%5,'nível','níveis')}</span><span class="tile-go">Treinar →</span></span>
    </button>`;
  });
  const locked = TRACKS.filter(T=>T.need && !T.need()).map(T=>`<div class="tile ghost card-in"><span class="tile-em">${T.em}</span><b>${T.title}</b><small>${T.lockMsg||'Libera depois de algumas lições.'}</small></div>`);
  return `<section class="vhead card-in">
      <div><h1>♾️ Treino infinito</h1><p>Desafios que nunca acabam. A cada nível, o Bit cria perguntas novas e um pouquinho mais difíceis. Treinar também conta para a sua sequência! 🔥</p></div>
      <div class="vhead-bot">${bot('think')}</div>
    </section>
    <div class="bento">${tiles.join('')}${locked.join('')}</div>`;
}

/* ---------- Medalhas ---------- */
function medalsView(){
  const n=MEDALS.filter(earned).length;
  return `<section class="vhead card-in"><div><h1>🏅 Medalhas</h1><p>Você já ganhou <b>${n} de ${MEDALS.length}</b>. Cada uma conta uma conquista sua!</p>
      <div class="goal"><i style="width:${n/MEDALS.length*100}%"></i></div></div></section>
    <div class="medals">${MEDALS.map(M=>{ const ok=earned(M);
      return `<div class="medal card-in ${ok?'':'off'}"><div class="m">${M.m}</div><b>${M.n}</b><small>${M.d}</small>${ok?'<span class="medal-ok" aria-label="Conquistada">✓</span>':''}</div>`; }).join('')}</div>`;
}

/* ---------- Perfil e dados ---------- */
function meView(){
  const stats=[['💎',S.xp,'XP total'],['🔥',S.bestStreak||0,'Maior sequência'],['📚',`${doneCount()}/${totalLessons()}`,'Lições feitas'],
               ['⭐',S.perfects||0,'Lições perfeitas'],['♾️',infTotal(S),'Níveis de treino'],['🏅',MEDALS.filter(earned).length,'Medalhas']];
  return `<section class="profile card-in">
      <div class="p-bot">${bot('')}</div>
      <div><small>Perfil</small><h1>${esc(S.name||'Programadora')}</h1><button class="pill-btn" data-do="rename">✏️ Mudar nome</button></div>
    </section>
    <div class="only-m">${streakCard()}</div>
    <div class="statgrid">${stats.map(([e,v,t])=>`<div class="statcard card-in"><i>${e}</i><b>${v}</b><small>${t}</small></div>`).join('')}</div>
    ${dataCard()}
    <section class="card settings card-in"><h3>⚙️ Ajustes</h3>
      <button class="row" data-do="sound"><span>${S.sound?'🔊':'🔇'} Sons</span><span class="switch ${S.sound?'on':''}" aria-hidden="true"><i></i></span></button>
    </section>
    <section class="card soon card-in"><h3>🧵 O Bit está costurando…</h3><p>Em breve: conta própria para entrar de qualquer aparelho, avatar para personalizar e muitas medalhas novas.</p></section>
    <div class="foot-links"><button data-do="reset">Recomeçar do zero</button></div>`;
}
const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone===true;
/* Mostra quantas das 3 cópias foram gravadas da última vez */
function copiesLine(){
  const list=[saved.main,saved.bak,saved.idb];
  if(list.every(v=>v===null)) return `<li class="ok">✓ Guardado neste aparelho</li>`;
  if(list.includes(null) && !list.includes(false)) return `<li class="ok">✓ Salvando…</li>`;
  const ok=list.filter(v=>v===true).length;
  if(ok===3) return `<li class="ok">✓ Salvo agora mesmo nas 3 cópias</li>`;
  if(ok===0) return `<li class="bad">⚠️ Não consegui salvar. O navegador está no modo anônimo ou sem espaço?</li>`;
  return `<li class="warn">⚠️ Salvo em ${ok} de 3 cópias. Faça um backup para garantir.</li>`;
}
function dataCard(){
  const lb = S.lastBackup ? new Date(S.lastBackup).toLocaleDateString('pt-BR') : 'nunca';
  return `<section class="card data card-in">
    <h3>💾 Onde fica o seu progresso</h3>
    <p>Fica salvo <b>neste aparelho</b>, dentro do navegador, em 3 cópias. Se trocar de celular ou limpar o navegador, use um backup para trazer tudo de volta.</p>
    <ul class="checks">
      ${copiesLine()}
      <li class="${persisted?'ok':'warn'}">${persisted?'✓ Protegido contra limpeza automática':'• Proteção contra limpeza automática: depende do navegador'}</li>
      <li class="${isInstalled()?'ok':'warn'}">${isInstalled()?'✓ Instalado como app':'• Ainda não está na tela inicial <button class="link" data-do="install">Como instalar?</button>'}</li>
      <li class="${S.lastBackup?'ok':'warn'}">${S.lastBackup?'✓':'•'} Último backup: ${lb}</li>
    </ul>
    <div class="btnrow">
      <button class="btn purple" data-do="bk-dl">⬇️ Baixar backup</button>
      <button class="btn ghost" data-do="bk-code">📋 Código</button>
      <button class="btn ghost" data-do="bk-in">♻️ Restaurar</button>
    </div>
  </section>`;
}

/* ---------- Coluna da direita (computador) ---------- */
function streakCard(){
  const st=curStreak(), fz=S.freezes||0;
  return `<section class="card streak card-in">
    <div class="st-top"><div class="st-fire ${st?'on':''}">🔥</div>
      <div><b>${st} ${plural(st,'dia','dias')}</b><small>${st?'de sequência. Continue assim!':'Faça uma lição para acender o fogo.'}</small></div></div>
    ${weekHTML()}
    <div class="freeze"><span>🧊 ${fz} ${plural(fz,'protetor','protetores')}</span><small>Se você faltar um dia, o protetor segura o seu fogo. Ganhe outro a cada 7 dias seguidos.</small></div>
  </section>`;
}
function goalCard(){
  const tx=Math.min(todayXP(),GOAL), r=26, c=2*Math.PI*r, off=c*(1-tx/GOAL);
  return `<section class="card goalc card-in">
    <svg viewBox="0 0 64 64" class="ring" aria-hidden="true"><circle cx="32" cy="32" r="${r}" class="ring-bg"/><circle cx="32" cy="32" r="${r}" class="ring-fg" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}"/></svg>
    <div><b>Meta do dia</b><small>${tx>=GOAL?'Completa! 🎉':`Faltam ${GOAL-tx} XP. Uma ou duas lições!`}</small></div>
  </section>`;
}
function nextMedalCard(){
  const M=MEDALS.find(m=>!earned(m)); if(!M) return '';
  return `<section class="card nextm card-in"><div class="nm-em">${M.m}</div><div><small>Próxima medalha</small><b>${M.n}</b><span>${M.d}</span></div></section>`;
}
function factCard(){
  return `<section class="card fact card-in"><div class="fact-h">${LOGO}<b>Você sabia?</b></div><p>${dailyPick(FACTS, 7)}</p></section>`;
}
function railHTML(){
  return streakCard()+goalCard()+nextMedalCard()+factCard()+
    `<section class="card mini-data card-in"><span>💾 Salvo neste aparelho</span><button class="link" data-view="me">${S.lastBackup?'Backup em dia':'Fazer backup'}</button></section>`;
}

const VIEWS = {learn:learnView, train:trainView, medals:medalsView, me:meView};

/* Um "ouvinte" para todos os botões das telas principais */
app.addEventListener('click', e=>{
  if(L) return;
  const b=e.target.closest('[data-view],[data-jump],[data-guide],[data-track],[data-do],.node'); if(!b) return;
  const d=b.dataset;
  if(d.view){ sndTap(); go(d.view); }
  else if(d.jump){ sndTap(); openJump(+d.jump); }
  else if(d.guide){ sndTap(); showGuide(+d.guide); }
  else if(d.track){ sndTap(); startTrain(d.track); }
  else if(b.classList.contains('node')){
    const u=+d.u, l=+d.l;
    if(!isUnlocked(u,l)){ MO.nope(b); beep([[180,.1,'triangle']]); return; }
    sndTap(); openSheet(u,l);
  }
  else ({
    sound(){ S.sound=!S.sound; save(); renderHome(); },
    rename: askName,
    reset: askReset,
    install: showInstall,
    'bk-dl'(){ downloadBackup(); syncMedals(); save(); toast('Backup baixado! Guarde o arquivo num lugar seguro. 💾'); renderHome(); },
    'bk-code': showBackupCode,
    'bk-in': showRestore,
  }[d.do]||(()=>{}))();
});

/* ========================= MODAL / SHEET ========================= */
/* Enquanto um diálogo está aberto, a tela de trás não recebe toque nem teclado */
let modalOpener=null;
new MutationObserver(()=>{
  const open=!!document.querySelector('.modal');
  if(app.inert!==open){
    app.inert=open;
    if(!open && modalOpener && modalOpener.isConnected) modalOpener.focus({preventScroll:true});
    if(!open) modalOpener=null;
  }
}).observe(document.body,{childList:true});
function modal(inner, onAct, cls=''){
  if(!document.querySelector('.modal')) modalOpener=document.activeElement;
  const m=document.createElement('div'); m.className='modal '+cls;
  m.setAttribute('role','dialog'); m.setAttribute('aria-modal','true');
  m.innerHTML=`<div class="box">${inner}</div>`;
  document.body.appendChild(m);
  M_.animate(m);
  const f=m.querySelector('input,textarea,[data-act]'); if(f) setTimeout(()=>{ if(!m.contains(document.activeElement)) f.focus({preventScroll:true}); },60);
  m.addEventListener('click',e=>{
    if(e.target===m && cls.includes('sheet')){ m.remove(); return; }
    const a=e.target.closest('[data-act]'); if(a){ const r=onAct&&onAct(a.dataset.act,m); if(r!==false) m.remove(); }
  });
  return m;
}
function askName(){
  const first=!S.name;
  const m=modal(`${bot('happy')}<h2>${first?'Oi! Eu sou o Bit 🧸':'Como você quer ser chamada?'}</h2>
    <p>${first?'Sou um robô de pelúcia e vou te mostrar como os computadores funcionam e como programar. Qual é o seu nome?':'Pode mudar quando quiser.'}</p>
    <input id="nm" maxlength="20" placeholder="Seu nome" value="${esc(S.name)}" autocomplete="off" aria-label="Seu nome">
    <button class="btn purple" data-act="ok">${first?'Vamos lá!':'Salvar'}</button>`,
    (act,el)=>{ const i=el.querySelector('#nm'),v=i.value.trim(); if(!v){ MO.nope(i); return false; } S.name=v; save(); renderHome(); });
  const inp=m.querySelector('#nm'); setTimeout(()=>inp.focus(),80);
  inp.addEventListener('keydown',e=>{ if(e.key==='Enter') m.querySelector('[data-act=ok]').click(); });
}
function askReset(){
  modal(`${bot('sad')}<h2>Recomeçar do zero?</h2><p>Todo o XP, as lições, a sequência e as medalhas serão apagados. Se tiver dúvida, baixe um backup antes.</p>
    <div class="stack"><button class="btn ghost" data-act="no">Cancelar</button><button class="btn red" data-act="yes">Sim, apagar tudo</button></div>`,
    act=>{ if(act!=='yes') return;
      IDB.set('before-reset', JSON.stringify(S)); // cópia de segurança escondida, caso tenha sido sem querer
      const n=S.name, snd=S.sound; S=Object.assign(DEFAULTS(),{name:n,sound:snd}); save(); lastXP=null; view='learn'; renderHome(); });
}
function showInstall(){
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  if(installEvt){ installEvt.prompt(); installEvt.userChoice.finally(()=>{ installEvt=null; renderHome(); }); return; }
  modal(`<div class="sheet-em" style="--uc:#7C5CFF">📲</div><h2>Coloque o CodeKids na tela inicial</h2>
    <ol class="steps">${ios
      ? '<li>Abra o site no <b>Safari</b>.</li><li>Toque em <b>Compartilhar</b> (o quadrado com a setinha).</li><li>Escolha <b>Adicionar à Tela de Início</b>.</li>'
      : '<li>Abra o site no <b>Chrome</b>.</li><li>Toque nos <b>três pontinhos</b> lá em cima.</li><li>Escolha <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.</li>'}</ol>
    <p>Assim ele abre como um app e o navegador cuida melhor do seu progresso.</p>
    <button class="btn purple" data-act="ok">Entendi</button>`, null, 'sheet');
}
let installEvt=null;
addEventListener('beforeinstallprompt', e=>{ e.preventDefault(); installEvt=e; });

function showBackupCode(){
  const code=backupCode();
  const m=modal(`<div class="sheet-em" style="--uc:#3BA4FF">📋</div><h2>Código de backup</h2>
    <p>Esse código guarda todo o seu progresso. Copie e cole num lugar seguro, tipo uma mensagem para você mesma.</p>
    <textarea class="codebox" readonly aria-label="Código de backup">${esc(code)}</textarea>
    <div class="stack"><button class="btn purple" data-act="copy">Copiar código</button><button class="btn ghost" data-act="close">Fechar</button></div>`,
    (act,el)=>{
      if(act!=='copy') return;
      const ta=el.querySelector('textarea'); ta.select();
      const done=()=>{ S.lastBackup=Date.now(); syncMedals(); save(); toast('Código copiado! 📋'); renderHome(); };
      (navigator.clipboard ? navigator.clipboard.writeText(code) : Promise.reject()).then(done).catch(()=>{ let ok=false; try{ ok=document.execCommand('copy'); }catch(e){} ok ? done() : toast('Selecione o texto e copie manualmente.'); });
      return false;
    }, 'sheet');
  m.querySelector('textarea').addEventListener('focus',e=>e.target.select());
}
function showRestore(){
  const m=modal(`<div class="sheet-em" style="--uc:#2BC48A">♻️</div><h2>Restaurar progresso</h2>
    <p>Cole o código de backup ou escolha o arquivo que você baixou.</p>
    <textarea class="codebox" id="rin" placeholder="CK2:…" aria-label="Código de backup"></textarea>
    <label class="filepick">📁 Escolher arquivo<input type="file" id="rfile" accept=".json,application/json"></label>
    <div class="stack"><button class="btn purple" data-act="go">Restaurar</button><button class="btn ghost" data-act="close">Cancelar</button></div>`,
    (act,el)=>{
      if(act!=='go') return;
      if(reading){ toast('Espere, ainda estou lendo o arquivo…'); return false; }
      let data; try{ data=parseBackup(el.querySelector('#rin').value); }catch(e){ MO.nope(el.querySelector('#rin')); toast('Esse código não parece um backup do CodeKids.'); return false; }
      setTimeout(()=>confirmRestore(data),50);
    }, 'sheet');
  // cada arquivo escolhido ganha um número; só o resultado da escolha mais recente vale
  let reading=false, pickId=0;
  const rin=m.querySelector('#rin'), go=m.querySelector('[data-act=go]');
  m.querySelector('#rfile').addEventListener('change',async e=>{
    const f=e.target.files[0], id=++pickId; if(!f) return;
    rin.value=''; reading=true; go.disabled=true;
    let text=null; try{ text=await f.text(); }catch(err){}
    if(id!==pickId) return; // outra escolha chegou depois: ignora esta
    reading=false; go.disabled=false;
    if(text===null){ toast('Não consegui ler esse arquivo. Tente de novo.'); return; }
    rin.value=text;
  });
}
function confirmRestore(data){
  const lessons=Object.keys(data.done||{}).length;
  modal(`${bot('think')}<h2>Trocar pelo backup?</h2>
    <div class="sheet-info"><span>🧸 ${esc(data.name||'sem nome')}</span><span>💎 ${esc(data.xp)} XP</span><span>📚 ${lessons} ${plural(lessons,'lição','lições')}</span><span>🔥 recorde ${esc(data.bestStreak||0)}</span></div>
    <p>O progresso de agora será trocado por esse.</p>
    <div class="stack"><button class="btn purple" data-act="yes">Sim, restaurar</button><button class="btn ghost" data-act="no">Cancelar</button></div>`,
    act=>{ if(act!=='yes') return;
      IDB.set('before-restore', JSON.stringify(S));
      S=data; applyFreezes(); syncMedals(); save(); lastXP=null; renderHome(); toast('Progresso restaurado! 🎉'); });
}

function openSheet(u,l){
  const U=UNITS[u], Ls=U.lessons[l], done=S.done[key(u,l)];
  modal(`<div style="--uc:${U.color}">
    <div class="sheet-em">${done?'👑':U.icons[l]}</div>
    <h2>${esc(Ls.title)}</h2>
    <div class="sheet-info"><span>Unidade ${u+1}</span><span>Lição ${l+1} de ${U.lessons.length}</span><span>${Ls.qs.length} perguntas</span></div>
    <div class="stack">
      <button class="btn uc" data-act="go">${done?'Praticar de novo +10 XP':'Começar +10 XP'}</button>
      <button class="btn ghost" data-act="tips">📖 Ver as dicas antes</button>
    </div></div>`,
    act=>{ if(act==='go'){ (!done && !S.seenTips[key(u,l)]) ? showTips(u,l) : startLesson(u,l); } else if(act==='tips') showTips(u,l); }, 'sheet');
}

/* ========================= DICAS ========================= */
function showTips(u,l,i=0){
  const U=UNITS[u], tips=U.lessons[l].tips, T=tips[i], last=i===tips.length-1;
  app.innerHTML=`<div class="screen tips" style="--uc:${U.color}">
    <div class="l-top"><button class="x" id="tx" aria-label="Fechar">✕</button><div class="l-title">📖 Aprenda antes</div><button id="skip" class="skip">Pular</button></div>
    <div class="center">
      <div class="tip-art"><span>${T.em}</span></div>
      <div class="tip-k">Dica ${i+1} de ${tips.length}</div>
      <div class="tip-t">${T.t}</div>
      <div class="tip-x">${T.x}</div>
      ${T.c?`<div class="code tipcode">${hl(T.c)}</div>`:''}
      <div class="dots">${tips.map((_,j)=>`<i class="${j===i?'on':''}"></i>`).join('')}</div>
    </div>
    <div class="tip-nav">
      ${i>0?'<button class="btn ghost" id="prev" aria-label="Dica anterior">←</button>':''}
      <button class="btn uc" id="nextTip">${last?'Começar a lição! 🚀':'Próxima'}</button>
    </div></div>`;
  const begin=()=>{ S.seenTips[key(u,l)]=1; save(); startLesson(u,l); };
  document.getElementById('tx').onclick=()=>renderHome();
  document.getElementById('skip').onclick=begin;
  document.getElementById('nextTip').onclick=()=>{ sndPage(); last?begin():showTips(u,l,i+1); };
  const p=document.getElementById('prev'); if(p) p.onclick=()=>showTips(u,l,i-1);
  if(i>0) app.querySelector('.screen').style.animation='none';
}

/* ========================= LIÇÃO ========================= */
let L=null;
const newRun = extra => Object.assign({queue:[],total:0,done:0,answered:0,hearts:5,mistakes:0,combo:0,sel:null,picked:[],phase:'ask',last:null,hint:false,fresh:true,firstRender:true,justChip:null,hintAnim:false,prevMood:null}, extra);
function startLesson(u,l){
  const qs=UNITS[u].lessons[l].qs;
  L=newRun({u,l,color:UNITS[u].color,queue:qs.map(prep),total:qs.length,streakDay:S.lastDay});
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
  const KW=new Set(['if','else','elif','for','in','while','def','return','True','False','and','or','not','import','from','break','None']);
  const FN=new Set(['print','range','len','input','int','str','random','randint','choice','append','upper','sleep']);
  // a lacuna ___ é separada primeiro, para nunca grudar numa palavra ("dia___") nem sumir dentro de um texto
  const blank=`<span class="blank ${fill?'filled':''}">${fill?esc(fill):'&nbsp;'}</span>`;
  const seg=s=>s.split(/("[^"\n]*"|#[^\n]*|\b\d+\b|\b[A-Za-z_]\w*\b)/).map((p,i)=>{
    if(i%2===0) return esc(p);
    if(p[0]==='"') return `<span class="str">${esc(p)}</span>`;
    if(p[0]==='#') return `<span class="com">${esc(p)}</span>`;
    if(/^\d/.test(p)) return `<span class="num">${p}</span>`;
    if(KW.has(p)) return `<span class="kw">${p}</span>`;
    if(FN.has(p)) return `<span class="fn">${p}</span>`;
    return esc(p);
  }).join('');
  return String(code).split('___').map(seg).join(blank);
}

function renderLesson(){
  const q=L.queue[0], fb=L.phase!=='ask';
  const prompt=q.p || (q.t==='out'?'O que esse código mostra na tela?':'');
  const mono = q.t==='out'||q.t==='fill'||q.m;
  const mood = fb ? (L.last.ok?'happy':'sad') : (L.hint?'think':'');
  const test=L.mode==='test', train=L.mode==='train';
  const tag = test ? '<span class="testtag">⏩ Teste</span>' : train ? `<span class="testtag train">♾️ Nível ${L.level}</span>` : '';
  let body=`<div class="qrow">${tag}<div class="qtype">${TYPE_LABEL[q.t]}</div>${q.h&&!fb&&!test?`<button class="hintbtn ${L.hint?'used':''}" id="hint">💡 Dica</button>`:''}</div>
    <div class="ask">${bot(mood)}<div class="bubble">${prompt}</div></div>`;
  if(L.hint && q.h) body+=`<div class="hint ${L.hintAnim?'pop':''}"><span>💡</span><div><b>Dica do Bit:</b> ${q.h}</div></div>`;
  if(q.c){ const f = q.t==='fill' && L.sel!=null ? q.opts[L.sel].t : null; body+=`<div class="code">${hl(q.c,f)}</div>`; }
  if(q.t==='order'){
    const mc=q.mono?'mono':'', lc=q.lines?'lines':'', st=fb?(L.last.ok?'ok':'bad'):'';
    body+=`<div class="answer-line ${lc} ${st}" id="ans">${L.picked.map(pi=>`<button class="chip ${mc} ${pi===L.justChip?'just':''}" data-rm="${pi}">${esc(q.pool[pi].t)}</button>`).join('')}</div>
      <div class="pool ${lc}">${q.pool.map((b,pi)=>L.picked.includes(pi)?`<span class="chip ${mc} ghost">${esc(b.t)}</span>`:`<button class="chip ${mc}" data-add="${pi}">${esc(b.t)}</button>`).join('')}</div>`;
  } else {
    body+=`<div class="opts ${fb?'locked':''}">${q.opts.map((o,i)=>{
      let c=''; if(fb){ if(o.ok) c='right'; else if(i===L.sel) c='wrong'; if(L.animFb) c+=' anim'; } else if(i===L.sel) c='sel';
      return `<button class="opt ${mono?'mono':''} ${c}" data-i="${i}"><span class="k">${i+1}</span><span class="t">${esc(o.t)}</span></button>`;
    }).join('')}</div>`;
  }
  const ready = q.t==='order' ? L.picked.length===q.pool.length : L.sel!=null;
  let foot='';
  if(!fb){
    foot=`<div class="l-foot"><div class="in"><button class="btn" id="go" ${ready?'':'disabled'}>Verificar</button></div></div>`;
  } else {
    const ok=L.last.ok;
    const right = !ok ? `<b>Resposta certa:</b> ${esc(L.last.right)}<br>` : '';
    foot=`<div class="l-foot ${ok?'ok':'bad'}"><div class="in">
      <div class="fb"><div class="ic">${ok?'✅':'💡'}</div><div><h3>${L.last.msg}</h3><p>${right}${q.e||''}</p></div></div>
      <button class="btn ${ok?'':'red'}" id="go">Continuar</button></div></div>`;
  }
  const combo = fb && L.last.ok && L.combo>=3 && L.animFb ? `<div class="combo">🔥 ${L.combo} seguidas!</div>` : '';
  const pct=(test?L.answered:L.done)/L.total*100;
  app.innerHTML=`<div class="screen lesson" style="--uc:${L.color};${L.firstRender?'':'animation:none'}">
    <div class="l-top"><button class="x" id="quit" aria-label="Sair">✕</button>
      <div class="bar" role="progressbar" aria-valuenow="${Math.round(pct)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${L.prevPct??0}%"></i></div>
      <div class="hearts" id="hearts" aria-label="${L.hearts} corações">❤️ ${L.hearts}</div>${combo}</div>
    <div class="l-body"><div class="in">${body}</div></div>${foot}</div>`;
  const bar=app.querySelector('.bar i');
  requestAnimationFrame(()=>requestAnimationFrame(()=>{bar.style.width=pct+'%'})); L.prevPct=pct;

  M_.animate(app, L.fresh || mood!==L.prevMood);
  if(L.fresh) MO.question(app.querySelector('.l-body .in'));
  if(L.becameReady) MO.ready(document.getElementById('go'));
  L.prevMood=mood; L.fresh=false; L.firstRender=false; L.justChip=null; L.hintAnim=false; L.becameReady=false;

  app.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{ if(L.phase!=='ask')return; const was=L.sel!=null; L.sel=+b.dataset.i; L.becameReady=!was; sndTap(); renderLesson(); });
  app.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>{ if(L.phase!=='ask')return; const pi=+b.dataset.add; L.picked.push(pi); L.justChip=pi; L.becameReady=L.picked.length===q.pool.length; sndTap(); renderLesson(); });
  app.querySelectorAll('[data-rm]').forEach(b=>b.onclick=()=>{ if(L.phase!=='ask')return; L.picked=L.picked.filter(x=>x!==+b.dataset.rm); renderLesson(); });
  const hb=document.getElementById('hint'); if(hb) hb.onclick=()=>{ if(L.hint)return; L.hint=true; L.hintAnim=true; beep([[880,.08],[1175,.12]]); renderLesson(); };
  document.getElementById('go').onclick=()=> L.phase==='ask'?check():next();
  document.getElementById('quit').onclick=()=>modal(`${bot('sad')}<h2>Espera, não vai! 🥺</h2><p>Se sair agora, você perde o progresso desta ${train?'rodada':'lição'}.</p>
    <div class="stack"><button class="btn purple" data-act="stay">Continuar aprendendo</button><button class="btn ghost" data-act="quit">Sair</button></div>`,
    act=>{ if(act==='quit') renderHome(); });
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
  const msg = ok ? pick(['Mandou bem! 🎉','Incrível! ⭐','Isso aí! 🚀','Genial! 🧠','Arrasou! 💜','Certinho! ✅','Que cérebro! 🧠✨'])
                 : pick(['Quase! 💪','Ops, não foi dessa vez!','Calma, você consegue!','Errar faz parte! Vamos ver por quê.']);
  L.last={ok,right,msg}; L.phase='feedback'; L.animFb=true; L.answered++;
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
  if(!L.last.ok && L.mode!=='test') L.queue.push(prep(q)); // pergunta errada volta no final
  L.sel=null; L.picked=[]; L.phase='ask'; L.hint=false; L.fresh=true;
  if(L.hearts<=0) return renderFail();
  if(!L.queue.length) return L.mode==='test' ? finishTest() : L.mode==='train' ? finishTrain() : finish();
  renderLesson();
}

function renderFail(){
  sndBad();
  const run=L;
  const screen=(title,text,btns)=>{
    app.innerHTML=`<div class="screen" style="--uc:${run.color}"><div class="center">
      ${bot('sad')}<h1 class="sad">${title}</h1><p>${text}</p>
      <div class="stack">${btns.map(([id,t,c])=>`<button class="btn ${c||''}" id="${id}">${t}</button>`).join('')}</div>
    </div></div>`;
    M_.animate(app);
    document.getElementById('home').onclick=()=>renderHome();
  };
  if(run.mode==='test'){
    screen('Não foi dessa vez 💔','Tudo bem! Fazendo as lições você vai ficar craque nesse assunto. Também dá para tentar o teste de novo.',[['home','Fazer as lições'],['retry','Tentar o teste de novo','ghost']]);
    document.getElementById('retry').onclick=()=>startTest(run.target);
  } else if(run.mode==='train'){
    screen('Os corações acabaram 💔','Esse nível estava difícil! Treinar é assim mesmo: cada tentativa deixa seu cérebro mais forte.',[['retry','Tentar de novo'],['home','Voltar','ghost']]);
    document.getElementById('retry').onclick=()=>startTrain(run.track);
  } else {
    screen('Os corações acabaram 💔','Errar faz parte de aprender! Todo programador erra muitas vezes. Que tal rever as dicas e tentar de novo?',[['retry','Tentar de novo'],['tipsAgain','📖 Rever as dicas','ghost'],['home','Voltar','ghost']]);
    document.getElementById('retry').onclick=()=>startLesson(run.u,run.l);
    document.getElementById('tipsAgain').onclick=()=>{ L=null; showTips(run.u,run.l); };
  }
}

function countUp(el,to){
  if(!el) return; if(reduced){ el.textContent=to+(el.dataset.suf||''); return; }
  const t0=performance.now(), dur=900;
  (function f(t){ const k=Math.min(1,(t-t0)/dur), v=Math.round(to*(1-Math.pow(1-k,3))); el.textContent=v+(el.dataset.suf||''); if(k<1&&el.isConnected) requestAnimationFrame(f); })(t0);
}

/* Tela de vitória (lição, teste e treino usam a mesma) */
function resultScreen({title, sub, gain, acc, third, newly, streakUp, actions}){
  sndWin(); confetti();
  app.innerHTML=`<div class="screen result" style="--uc:${L.color}"><div class="center">
    <div class="hero"><div class="rays"></div>${bot('happy')}</div>
    <h1>${title}</h1><p>${sub}</p>
    ${streakUp?`<div class="streakup"><b>🔥</b><span>${S.streak===1?'Sua sequência começou hoje!':`${S.streak} dias seguidos! Seu fogo cresceu.`}</span></div>`:''}
    <div class="res">
      <div style="--rc:var(--yellow-d)"><small>XP ganho</small><b>💎 <span id="cxp">0</span></b></div>
      <div style="--rc:var(--green)"><small>Acertos</small><b>🎯 <span id="cacc" data-suf="%">0%</span></b></div>
      <div style="--rc:${third[0]}"><small>${third[1]}</small><b>${third[2]}</b></div>
    </div>
    ${newly.map(M=>`<div class="newmedal">Nova medalha: <b>${M.m} ${M.n}</b>!</div>`).join('')}
    <div class="stack">${actions.map(([t,c],i)=>`<button class="btn ${c||''}" data-res="${i}">${t}</button>`).join('')}</div>
  </div></div>`;
  M_.animate(app);
  setTimeout(()=>{ countUp(document.getElementById('cxp'),gain); countUp(document.getElementById('cacc'),acc); },450);
  const sk=app.querySelector('.streakup b'); if(sk) setTimeout(()=>MO.pop(sk),1000);
  app.querySelectorAll('[data-res]').forEach(b=>b.onclick=()=>actions[+b.dataset.res][2]());
}

function finish(){
  const k=key(L.u,L.l), wasDone=S.done[k], prevDay=S.lastDay;
  const perfect=L.mistakes===0, gain=10+(perfect?5:0);
  addXP(gain);
  if(perfect) S.perfects=(S.perfects||0)+1;
  S.done[k]=true;
  const newly=syncMedals(); save();
  if(!wasDone){ // a próxima lição ganha animação na trilha
    let nu=L.u, nl=L.l+1; if(nl>=UNITS[nu].lessons.length){ nu++; nl=0; }
    newlyKey = nu<UNITS.length ? key(nu,nl) : null;
  }
  view='learn';
  resultScreen({
    title: perfect?'Lição perfeita! ⭐':'Lição completa! 🎉',
    sub: pick(['Você está virando uma programadora de verdade!','O Bit está muito orgulhoso de você!','Seu cérebro ficou mais forte hoje! 🧠','Mais uma peça do quebra-cabeça no lugar! 🧩']),
    gain, acc:Math.round(L.total/(L.total+L.mistakes)*100),
    third:['var(--orange)','Sequência','🔥 '+S.streak], newly, streakUp: prevDay!==S.lastDay,
    actions:[['Continuar','',()=>renderHome()]]
  });
}

/* ========================= TREINO INFINITO ========================= */
function startTrain(id){
  const T=TRACKS.find(t=>t.id===id); if(!T) return;
  const level=Math.floor(S.inf[id]||0)+1, qs=trainQuestions(id, level);
  if(!qs.length){ toast('Faça algumas lições primeiro! 📚'); return; }
  L=newRun({mode:'train', track:id, level, color:T.color, queue:qs.map(prep), total:qs.length});
  renderLesson();
}
function finishTrain(){
  const T=TRACKS.find(t=>t.id===L.track), prevDay=S.lastDay, perfect=L.mistakes===0, gain=10+(perfect?5:0);
  addXP(gain);
  S.inf[L.track]=Math.max(S.inf[L.track]||0, L.level);
  const newly=syncMedals(); save();
  const star = L.level%5===0;
  view='train';
  resultScreen({
    title: star?`Estrela conquistada! ⭐`:`Nível ${L.level} completo! ${perfect?'⭐':'🎉'}`,
    sub: star?`Você chegou ao nível ${L.level} em ${T.title}. Uau!`:pick(['O próximo nível vai ser um pouquinho mais difícil. Bora?','Treino é assim: um pouquinho por dia e você fica craque!','Seu cérebro está ficando musculoso! 💪']),
    gain, acc:Math.round(L.total/(L.total+L.mistakes)*100),
    third:['var(--orange)','Sequência','🔥 '+S.streak], newly, streakUp: prevDay!==S.lastDay,
    actions:[[`Próximo nível (${L.level+1}) →`,'uc',()=>startTrain(T.id)],['Voltar','ghost',()=>renderHome()]]
  });
}

/* ========================= TESTE PARA PULAR ========================= */
const TEST_SIZE=10, TEST_HEARTS=3;
// pelo menos 1 pergunta de cada unidade que será marcada como feita (+1 extra da mais recente)
const testSize = t => Math.max(TEST_SIZE, t+1);
function openJump(t){
  const U=UNITS[t];
  modal(`<div style="--uc:${U.color}">
    <div class="sheet-em">⏩</div>
    <h2>Pular para a Unidade ${t+1}?</h2>
    <p>Mostre que você já sabe tudo das <b>Unidades 1 a ${t}</b>! Se passar, elas ficam completas e a Unidade ${t+1} é liberada.</p>
    <div class="sheet-info"><span>📝 ${testSize(t)} perguntas</span><span>❤️ ${TEST_HEARTS} corações</span><span>🚫 sem dicas</span></div>
    <div class="stack"><button class="btn uc" data-act="go">Começar o teste</button><button class="btn ghost" data-act="no">Agora não</button></div></div>`,
    act=>{ if(act==='go') startTest(t); }, 'sheet');
}
function startTest(t){
  // perguntas de todas as unidades puladas, com mais peso nas mais recentes
  const pools=[]; for(let u=0;u<t;u++) pools.push(shuffle(UNITS[u].lessons.flatMap(Ls=>Ls.qs)));
  const size=testSize(t), chosen=[];
  for(let u=0;u<t;u++) if(pools[u].length) chosen.push(pools[u].pop()); // 1 de cada unidade
  while(chosen.length<size && pools.some(p=>p.length)){                 // o resto, das mais recentes
    for(let u=t-1;u>=0 && chosen.length<size;u--){ if(pools[u].length) chosen.push(pools[u].pop()); if(u===t-1&&pools[u].length&&chosen.length<size) chosen.push(pools[u].pop()); }
  }
  const qs=shuffle(chosen);
  L=newRun({mode:'test',target:t,u:t,l:0,color:UNITS[t].color,queue:qs.map(prep),total:qs.length,hearts:TEST_HEARTS});
  renderLesson();
}
function finishTest(){
  const t=L.target, prevDay=S.lastDay;
  for(let u=0;u<t;u++) UNITS[u].lessons.forEach((_,l)=>{ S.done[key(u,l)]=true; S.seenTips[key(u,l)]=1; });
  S.tests=(S.tests||0)+1; addXP(20);
  const newly=syncMedals(); save();
  newlyKey=key(t,0); view='learn';
  const U=UNITS[t];
  resultScreen({
    title:'Você passou! 🚀', sub:`Unidade ${t+1}: <b>${esc(U.title)}</b> liberada! Você manda muito bem.`,
    gain:20, acc:Math.round(L.done/L.total*100), third:['var(--red)','Corações','❤️ '+L.hearts], newly, streakUp: prevDay!==S.lastDay,
    actions:[['Continuar','',()=>renderHome()]]
  });
}

/* ========================= GUIA DA UNIDADE ========================= */
function showGuide(u){
  const U=UNITS[u];
  let h=`<div class="screen" style="--uc:${U.color}">
    <div class="l-top"><button class="x" id="gx" aria-label="Fechar">✕</button><div class="l-title left">📖 Guia da Unidade ${u+1}</div></div>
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
  for(let i=0;i<80;i++){const p=document.createElement('i');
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
  const g=document.getElementById('go');
  if(e.key==='Enter'&&g&&!g.disabled){e.preventDefault();g.click();}
  const n=+e.key; if(n>=1&&n<=4){const o=app.querySelector(`.opt[data-i="${n-1}"]`); if(o) o.click();}
});

/* Se outra aba salvar, esta aba atualiza a memória para não gravar um estado velho por cima */
addEventListener('storage',e=>{
  if(e.key!==KEY) return;
  const old=S;
  if(!refreshFromOtherTab()) return;
  // a outra aba trocou o perfil (recomeçou ou restaurou um backup)? então a lição/treino aberto aqui é do perfil antigo
  const replaced = S.name!==old.name || S.xp<old.xp || Object.keys(old.done).some(k=>!S.done[k]);
  if(L && replaced){ L=null; view='learn'; renderHome(); toast('Seu progresso mudou em outra aba. Abri a versão nova. 💜'); return; }
  if(!L && !document.querySelector('.modal') && document.querySelector('.shell')) renderHome();
});

/* ========================= INÍCIO ========================= */
(async function init(){
  // 1) se o navegador apagou a cópia principal, tenta recuperar do IndexedDB.
  //    A tela só abre depois dessa leitura (normalmente leva milissegundos),
  //    então nada que ela fizer no app pode ser desfeito por uma recuperação atrasada.
  if(await recoverFromIDB()) setTimeout(()=>toast('Encontrei seu progresso guardado e trouxe de volta! 💜'),600);
  // 2) se outra aba salvou enquanto isso, usa o que ela salvou
  refreshFromOtherTab();
  // 3) protetor de sequência e medalhas que já tinham sido ganhas
  const before=JSON.stringify(S);
  keepLegacyMedals();
  applyFreezes();
  syncMedals();
  // só grava se algo mudou ou se falta alguma das 3 cópias (quem vinha da versão antiga).
  // Abrir o app sem mudar nada nunca grava por cima de outra aba.
  const missingCopy = hasProfile(S) && (!readLS(BAK) || !IDB_HAD);
  if(JSON.stringify(S)!==before || missingCopy) save();
  renderHome();
  askPersist().then(()=>{ if(view==='me' && !L) renderHome(); });
  if(!S.name) askName();
  else if(frozeNotice) modal(`${bot('happy')}<h2>Sua sequência está salva! 🧊</h2>
    <p>Você ficou ${frozeNotice} ${plural(frozeNotice,'dia','dias')} sem estudar, mas o protetor segurou o seu fogo de ${S.streak} ${plural(S.streak,'dia','dias')}. Bora continuar hoje?</p>
    <button class="btn purple" data-act="ok">Vamos!</button>`);
})();

if('serviceWorker' in navigator){
  const registerSW=()=>navigator.serviceWorker.register('sw.js').catch(()=>{});
  document.readyState==='complete' ? registerSW() : addEventListener('load', registerSW, {once:true});
}
