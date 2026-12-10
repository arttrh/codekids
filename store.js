/* =========================================================
   DADOS (progresso, XP e sequência de dias)

   ⚠️ NÃO MUDAR a chave "codekids-v2": é nela que o progresso
   de quem já usa o site está guardado.

   Onde fica salvo (tudo no aparelho, no navegador):
   1. localStorage  "codekids-v2"      → cópia principal
   2. localStorage  "codekids-v2-bak"  → cópia reserva
   3. IndexedDB     "codekids"         → terceira cópia
   + Backup manual: baixar arquivo ou copiar um código.
   ========================================================= */
const KEY = 'codekids-v2', BAK = KEY + '-bak';

const DEFAULTS = () => ({
  name:'', xp:0, done:{}, seenTips:{}, streak:0, bestStreak:0, lastDay:'',
  xpDay:'', xpToday:0, perfects:0, tests:0, sound:true,
  // novos (versão 3)
  days:{},        // XP ganho em cada dia: {"2026-12-9": 25}
  freezes:1,      // protetores de sequência (começa com 1 de presente)
  inf:{},         // níveis completos no Treino infinito: {logica: 3}
  got:{},         // medalhas já ganhas (ficam para sempre, mesmo se entrar conteúdo novo)
  lastBackup:0,   // quando foi o último backup manual
  savedAt:0
});

/* Confere o formato de um estado salvo. Campos com tipo errado voltam ao padrão,
   para um campo estragado nunca travar o app nem apagar o resto do progresso. */
const isMap = v => !!v && typeof v === 'object' && !Array.isArray(v);
const isNum = v => typeof v === 'number' && isFinite(v) && v >= 0;
function cleanState(o){
  if(!isMap(o)) return null;
  const d = DEFAULTS(), s = Object.assign({}, d);
  for(const k of Object.keys(d)){
    const v = o[k];
    if(v === undefined) continue;
    if(isMap(d[k])) s[k] = isMap(v) ? cleanMap(k, v) : d[k];
    else if(typeof d[k] === 'number') s[k] = isNum(v) ? v : d[k];
    else if(typeof d[k] === 'string') s[k] = typeof v === 'string' ? v : d[k];
    else if(typeof d[k] === 'boolean') s[k] = typeof v === 'boolean' ? v : d[k];
  }
  return s;
}
/* Cada mapa só guarda o tipo certo de valor: números (XP por dia, níveis), datas (medalhas) ou "feito" */
function cleanMap(k, m){
  const out = {};
  for(const [key, v] of Object.entries(m)){
    if(k === 'days'){ if(isNum(v)) out[key] = v; }
    else if(k === 'inf'){ if(Number.isSafeInteger(v) && v >= 0) out[key] = v; } // nível de treino é sempre inteiro
    else if(k === 'got'){ if(typeof v === 'string') out[key] = v; }
    else if(v === true || v === 1) out[key] = true; // done, seenTips
  }
  return out;
}

function readLS(k){ try{ const r = localStorage.getItem(k); return r ? cleanState(JSON.parse(r)) : null; }catch(e){ return null; } }
const hasProgress = o => !!o && (o.xp > 0 || Object.keys(o.done||{}).length > 0);
/* Perfil que vale a pena recuperar: tem progresso ou pelo menos um nome */
const hasProfile = o => !!o && (hasProgress(o) || !!o.name);

/* Estado da versão antiga (antes das medalhas guardadas)? Usado para manter medalhas já ganhas. */
let LEGACY = false;
let LOCAL_FOUND = false; // havia alguma cópia válida no localStorage ao abrir?
function load(){
  const main = readLS(KEY), bak = readLS(BAK);
  LOCAL_FOUND = !!(main || bak);
  let src = main;
  if(!hasProgress(main) && hasProgress(bak)) src = bak;                 // principal sumiu: usa a reserva
  else if(main && bak && (bak.savedAt||0) > (main.savedAt||0)) src = bak; // reserva mais nova
  let raw = null; try{ raw = JSON.parse(localStorage.getItem(src===bak ? BAK : KEY)); }catch(e){}
  LEGACY = hasProgress(src) && !(raw && isMap(raw.got));
  return src || DEFAULTS();
}

let S = load();
let persisted = false;
/* Resultado da última gravação de cada cópia (null = ainda não sabemos) */
const saved = { main:null, bak:null, idb:null };

function save(){
  S.savedAt = Date.now();
  const j = JSON.stringify(S);
  try{ localStorage.setItem(KEY, j); saved.main = true; }catch(e){ saved.main = false; }
  try{ localStorage.setItem(BAK, j); saved.bak = true; }catch(e){ saved.bak = false; }
  const at = S.savedAt; saved.idb = null; // ainda gravando
  IDB.set('state', j).then(ok => { if(S.savedAt === at) saved.idb = ok; });
}

/* ---------- IndexedDB (terceira cópia) ---------- */
const IDB = {
  _db:null,
  open(){
    if(this._db) return this._db;
    this._db = new Promise((res, rej) => {
      if(!('indexedDB' in window)) return rej(new Error('sem IndexedDB'));
      const r = indexedDB.open('codekids', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('kv');
      r.onsuccess = () => res(r.result);
      r.onerror = () => rej(r.error);
    });
    return this._db;
  },
  async get(k){
    try{ const db = await this.open();
      return await new Promise((res, rej) => { const q = db.transaction('kv').objectStore('kv').get(k); q.onsuccess = () => res(q.result); q.onerror = () => rej(q.error); });
    }catch(e){ return null; }
  },
  /* Só responde true depois que o navegador confirmou a gravação (evento "complete") */
  async set(k, v){
    try{ const db = await this.open();
      return await new Promise(res => {
        const tx = db.transaction('kv','readwrite'), st = tx.objectStore('kv');
        tx.oncomplete = () => { if(k === 'state') IDB_UNKNOWN = false; res(true); };
        tx.onerror = tx.onabort = () => res(false);
        if(k === 'state' && IDB_UNKNOWN){
          // a leitura do início demorou demais: antes de gravar por cima, guarda a cópia
          // que já estava lá (na mesma transação), para nada se perder
          const q = st.get('state');
          q.onsuccess = () => { if(q.result && q.result !== v) st.put(q.result, 'before-overwrite'); st.put(v, k); };
        } else st.put(v, k);
      });
    }catch(e){ return false; }
  },
  async del(k){
    try{ const db = await this.open(); db.transaction('kv','readwrite').objectStore('kv').delete(k); }catch(e){}
  }
};

/* Se o navegador apagou o localStorage mas o IndexedDB ainda tem os dados, recupera.
   Roda ANTES de a tela abrir, então nada mais mexe no progresso enquanto isso.
   Se a leitura demorar mais que maxWait, desiste e segue com o que já tem
   (uma resposta atrasada é ignorada e nunca passa por cima do que ela fizer depois).
   Regra: a cópia do IndexedDB só entra se o localStorage não tinha NENHUMA cópia válida
   (o navegador apagou) ou se ela é mais nova. Assim um "Recomeçar do zero" confirmado,
   que grava um estado vazio com data nova, nunca é desfeito por um registro antigo. */
let IDB_HAD = false;     // o IndexedDB já tinha uma cópia? (se não, a abertura cria uma)
let IDB_UNKNOWN = false; // a leitura do início demorou demais e não sabemos o que tem lá
async function recoverFromIDB(maxWait = 4000){
  const late = Symbol('late');
  const raw = await Promise.race([IDB.get('state'), new Promise(r => setTimeout(() => r(late), maxWait))]);
  if(raw === late){ IDB_HAD = true; IDB_UNKNOWN = true; return false; } // não sabemos: a 1ª gravação guarda a cópia antiga antes
  let o = null; try{ o = raw ? cleanState(JSON.parse(raw)) : null; }catch(e){}
  IDB_HAD = !!o;
  if(hasProfile(o) && (!LOCAL_FOUND || (o.savedAt||0) > (S.savedAt||0))){
    S = o; save(); return true;
  }
  return false;
}

/* Outra aba salvou algo mais novo? Atualiza a memória desta aba para não gravar por cima. */
function refreshFromOtherTab(){
  const o = readLS(KEY);
  if(o && (o.savedAt||0) > (S.savedAt||0)){ S = o; return true; }
  return false;
}

/* Pede ao navegador para NÃO apagar os dados sozinho (ex.: quando o celular fica sem espaço) */
async function askPersist(){
  try{
    if(navigator.storage && navigator.storage.persist){
      persisted = await navigator.storage.persisted() || await navigator.storage.persist();
    }
  }catch(e){}
}

/* ---------- Datas e sequência ---------- */
const dayStr = (d=new Date()) => d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();
const parseDay = s => { const [y,m,d] = String(s).split('-').map(Number); return new Date(y, m-1, d); };
const addDays = (s, n) => { const d = parseDay(s); d.setDate(d.getDate()+n); return dayStr(d); };
const yesterday = () => addDays(dayStr(), -1);
const daysBetween = (a, b) => Math.round((parseDay(b) - parseDay(a)) / 864e5);
const curStreak = () => (S.lastDay===dayStr() || S.lastDay===yesterday()) ? S.streak : 0;
const todayXP = () => S.xpDay===dayStr() ? S.xpToday : 0;

/* Protetor de sequência: se ela faltou 1 ou 2 dias e tem protetores, a sequência não zera */
let frozeNotice = 0;
function applyFreezes(){
  // aceita datas com ou sem zero à esquerda ("2026-12-09" ou "2026-12-9"), vindas de backups
  if(S.lastDay) S.lastDay = dayStr(parseDay(S.lastDay));
  if(S.xpDay) S.xpDay = dayStr(parseDay(S.xpDay));
  if(!S.lastDay || !S.streak) return;
  const missed = daysBetween(S.lastDay, dayStr()) - 1;
  if(missed >= 1 && missed <= (S.freezes||0)){
    S.freezes -= missed; S.lastDay = yesterday(); frozeNotice = missed; save();
  }
}

function addXP(gain){
  applyFreezes(); // se o app ficou aberto de um dia para o outro, o protetor também vale
  const today = dayStr();
  if(S.lastDay !== today){
    S.streak = S.lastDay===yesterday() ? S.streak+1 : 1;
    S.lastDay = today;
    if(S.streak % 7 === 0) S.freezes = Math.min(2, (S.freezes||0) + 1); // ganha protetor a cada 7 dias
  }
  S.bestStreak = Math.max(S.bestStreak||0, S.streak);
  if(S.xpDay !== today){ S.xpDay = today; S.xpToday = 0; }
  S.xp += gain; S.xpToday += gain;
  S.days = S.days || {};
  S.days[today] = (S.days[today]||0) + gain;
  const keys = Object.keys(S.days); // guarda só os últimos 90 dias
  if(keys.length > 90) keys.sort((a,b)=>parseDay(a)-parseDay(b)).slice(0, keys.length-90).forEach(k=>delete S.days[k]);
}

/* Dia ativo? Usa o histórico novo e, para dias antigos, deduz pela sequência atual */
function wasActive(day){
  if(S.days && S.days[day]) return true;
  const st = curStreak(); if(!st) return false;
  const back = daysBetween(day, S.lastDay);
  return back >= 0 && back < st;
}

/* ---------- Backup ---------- */
function toB64(str){ const b = new TextEncoder().encode(str); let s=''; for(let i=0;i<b.length;i++) s+=String.fromCharCode(b[i]); return btoa(s); }
function fromB64(b64){ const s = atob(b64); const b = new Uint8Array(s.length); for(let i=0;i<s.length;i++) b[i]=s.charCodeAt(i); return new TextDecoder().decode(b); }

const backupCode = () => 'CK2:' + toB64(JSON.stringify(S));

function parseBackup(text){
  text = String(text||'').trim();
  let o;
  if(text.startsWith('CK2:')) o = JSON.parse(fromB64(text.slice(4)));
  else { const j = JSON.parse(text); o = j && j.data ? j.data : j; }
  if(!isMap(o) || !isNum(o.xp) || !isMap(o.done)) throw new Error('backup inválido');
  return cleanState(o);
}

function downloadBackup(){
  const blob = new Blob([JSON.stringify({app:'codekids', version:2, exportedAt:new Date().toISOString(), data:S}, null, 1)], {type:'application/json'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `codekids-backup-${(S.name||'progresso').replace(/[^\wÀ-ú-]+/g,'-')}-${dayStr()}.json`;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href), 2000);
  S.lastBackup = Date.now(); save();
}
