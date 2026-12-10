/* =========================================================
   TREINO INFINITO
   O Bit cria perguntas novas toda vez (geradas por código).
   Cada nível tem 8 perguntas. A dificuldade sobe a cada 3 níveis:
   níveis 1-3 = 1, 4-6 = 2, 7-9 = 3, 10-12 = 4, 13+ = 5
   ========================================================= */
(function(){
  const ri = (a,b) => a + Math.floor(Math.random()*(b-a+1));
  const rp = a => a[Math.random()*a.length|0];
  const mix = a => { a=a.slice(); for(let i=a.length-1;i>0;i--){ const j=Math.random()*(i+1)|0; [a[i],a[j]]=[a[j],a[i]]; } return a; };
  const tf = v => v ? 'True' : 'False';

  /* opções: a certa sempre primeiro (o app embaralha), sem repetidas */
  function opts(right, wrongs, max=4){
    const o=[String(right)];
    for(const w of wrongs){ const s=String(w); if(!o.includes(s)) o.push(s); if(o.length===max) break; }
    return o;
  }
  function near(n, spread=3, min=0){
    const s=new Set(); let g=0;
    while(s.size<4 && g++<60){ const w=n+ri(-spread,spread); if(w!==n && w>=min) s.add(w); }
    return [...s];
  }

  /* ---------------- LÓGICA ---------------- */
  function seqQ(d){
    const kind = ri(1, Math.min(d+1,4));
    let t=[], e, h;
    if(kind===1){ const a=ri(1,10), s=ri(1,d+2); for(let i=0;i<5;i++) t.push(a+s*i); e=`Cada número é <b>${s} a mais</b> que o anterior.`; h='Quanto aumenta de um número para o outro?'; }
    else if(kind===2){ const s=ri(2,3+d), a=s*5+ri(0,10); for(let i=0;i<5;i++) t.push(a-s*i); e=`Cada número é <b>${s} a menos</b> que o anterior.`; h='Os números estão diminuindo. De quanto em quanto?'; }
    else if(kind===3){ const a=ri(1,3), m=d>=4?rp([2,3]):2; for(let i=0;i<5;i++) t.push(a*m**i); e=`Cada número é o anterior <b>vezes ${m}</b>.`; h='Aqui não é somar. Tente multiplicar!'; }
    else { const x=ri(1,4), y=ri(x+1,7), a=ri(1,9); t=[a]; for(let i=1;i<5;i++) t.push(t[i-1]+(i%2?x:y)); e=`Os pulos se alternam: <b>+${x}, +${y}, +${x}, +${y}</b>.`; h='Olhe os pulos: eles não são sempre iguais, mas se repetem.'; }
    const ans=t.pop();
    return {t:'mc', p:`Qual número vem depois?<br><b class="big">${t.join(', ')}, ?</b>`, o:opts(ans, near(ans, kind===3?ans/2|0||2:3, 1)), h, e};
  }
  function patQ(d){
    const pool=mix(['🍎','🍌','🍇','⭐','🌙','🐱','🐶','🔺','🔵','🟩','💜','🚀','🌸','🎈']);
    const len=Math.min(2+Math.floor(d/2),4), unit=pool.slice(0,len);
    const pat = (d>=3 && Math.random()<.5) ? [unit[0],unit[0],...unit.slice(1)] : unit;
    const shown = pat.length*2 + ri(0,pat.length-1);
    const seq = Array.from({length:shown+1},(_,i)=>pat[i%pat.length]);
    const ans = seq.pop();
    return {t:'mc', p:`Qual vem depois?<br><span class="big">${seq.join(' ')} ❓</span>`, o:opts(ans, mix([...new Set([...unit, pool[len]])])),
      h:'Procure o pedaço que se repete.', e:`O pedaço que se repete é ${pat.join(' ')}. Achar padrões é um superpoder de programadora!`};
  }
  function boolQ(d){
    const x=ri(1,20);
    const ops = d<=1 ? ['>','<','=='] : ['>','<','==','!=','>=','<='];
    const cmp = () => { const op=rp(ops), n=ri(Math.max(1,x-6),x+6); return {s:`x ${op} ${n}`, v:{'>':x>n,'<':x<n,'==':x===n,'!=':x!==n,'>=':x>=n,'<=':x<=n}[op]}; };
    let s, v, e;
    if(d<=1){ const a=cmp(); s=a.s; v=a.v; e=`x vale ${x}. Então <code>${a.s}</code> é <b>${tf(v)}</b>.`; }
    else if(d<=3){ const a=cmp(), b=cmp(), op=rp(['and','or']); s=`${a.s} ${op} ${b.s}`; v= op==='and' ? a.v&&b.v : a.v||b.v;
      e=`<code>${a.s}</code> é ${tf(a.v)} e <code>${b.s}</code> é ${tf(b.v)}. Com <b>${op}</b>, ${op==='and'?'as duas precisam ser True':'basta uma ser True'}. Resultado: <b>${tf(v)}</b>.`; }
    else { const a=cmp(), b=cmp(), op=rp(['and','or']); s=`not (${a.s}) ${op} ${b.s}`; const na=!a.v; v= op==='and' ? na&&b.v : na||b.v;
      e=`<code>${a.s}</code> é ${tf(a.v)}, então <code>not</code> vira ${tf(na)}. <code>${b.s}</code> é ${tf(b.v)}. Com <b>${op}</b>, o resultado é <b>${tf(v)}</b>.`; }
    return {t:'out', p:'O que o computador responde?', c:`x = ${x}\nprint(${s})`, o:[tf(v), tf(!v)], h:'and: as duas partes precisam ser verdade. or: basta uma. not: inverte.', e};
  }
  const ALGOS = [
    ['Fazer um bolo 🎂',['Misturar os ingredientes','Colocar na forma','Assar no forno','Esperar esfriar']],
    ['Mandar uma mensagem 💬',['Abrir o app','Escolher a amiga','Digitar a mensagem','Apertar enviar']],
    ['Atravessar a rua 🚦',['Chegar na faixa de pedestres','Esperar o sinal verde','Atravessar a rua','Chegar do outro lado']],
    ['Tomar banho 🛁',['Ligar o chuveiro','Passar sabonete','Enxaguar','Se secar com a toalha']],
    ['Lavar as mãos 🧼',['Molhar as mãos','Passar sabão','Esfregar bem','Enxaguar']],
    ['Salvar um desenho no computador 🎨',['Fazer o desenho','Clicar em Salvar','Dar um nome','Confirmar']],
    ['Plantar uma flor 🌻',['Cavar um buraco','Colocar a semente','Cobrir com terra','Regar']],
    ['Escovar os dentes 🪥',['Pegar a escova','Colocar pasta','Escovar os dentes','Enxaguar a boca']],
    ['Fazer pipoca 🍿',['Colocar milho na panela','Esperar o milho estourar','Despejar na tigela','Comer a pipoca']],
  ];
  function algoQ(d){
    const [name, steps] = rp(ALGOS);
    const b = d>=3 ? steps : steps.slice(0,3);
    return {t:'order', p:`Coloque o algoritmo na ordem: <b>${name}</b>`, b, h:'O que precisa acontecer primeiro?', e:'Um algoritmo é uma lista de passos na ordem certa. Computadores seguem passos assim!'};
  }

  /* ---------------- PYTHON ---------------- */
  function arithQ(d){
    let c, ans, wr, e;
    if(d<=1){ const a=ri(1,10), b=ri(1,10); c=`print(${a} + ${b})`; ans=a+b; wr=near(ans,2); e=`${a} + ${b} = ${ans}. O print mostra o resultado da conta.`; }
    else if(d===2){ if(Math.random()<.5){ const a=ri(2,9), b=ri(2,9); c=`print(${a} * ${b})`; ans=a*b; e=`O <code>*</code> é o sinal de vezes: ${a} × ${b} = ${ans}.`; }
      else { const b=ri(1,9), a=b+ri(1,12); c=`print(${a} - ${b})`; ans=a-b; e=`${a} - ${b} = ${ans}.`; } wr=near(ans,3); }
    else if(d===3){ const a=ri(1,9), b=ri(2,5), k=ri(2,5); c=`print(${a} + ${b} * ${k})`; ans=a+b*k; wr=[(a+b)*k, ...near(ans,2)]; e=`Como na matemática, a vezes vem primeiro: ${b} × ${k} = ${b*k}, depois ${a} + ${b*k} = ${ans}.`; }
    else { const a=ri(1,6), b=ri(1,6), k=ri(2,4); c=`x = ${a}\nx = x + ${b}\nx = x * ${k}\nprint(x)`; ans=(a+b)*k; wr=[a+b*k, a+b, ...near(ans,3)]; e=`x começa com ${a}, vira ${a+b} e depois ${a+b} × ${k} = ${ans}.`; }
    return {t:'out', c, o:opts(ans, wr), h:'Faça a conta com calma, de cima para baixo.', e};
  }
  function varQ(d){
    const name=rp(['pontos','moedas','vidas','gatos','estrelas']), a=ri(1,10), b=ri(1,6);
    if(d<=2){ const c=`${name} = ${a}\n${name} = ${name} + ${b}\nprint(${name})`, ans=a+b;
      return {t:'out', c, o:opts(ans,[a, b, `${name} + ${b}`, ...near(ans,2)]), h:'A caixinha muda de valor na segunda linha.', e:`${name} começa com ${a} e ganha mais ${b}. Agora vale ${ans}.`}; }
    const k=ri(1,a), c=`${name} = ${a}\n${name} = ${name} + ${b}\n${name} = ${name} - ${k}\nprint(${name})`, ans=a+b-k;
    return {t:'out', c, o:opts(ans,[a+b, a-k, ...near(ans,2)]), h:'Siga a caixinha linha por linha.', e:`${a} + ${b} = ${a+b}, depois ${a+b} - ${k} = ${ans}.`};
  }
  function strQ(d){
    const w=rp([['Oi','Bit'],['Bom','Dia'],['Gato','Azul'],['Pão','Queijo'],['Sol','Lua']]);
    if(d<=1) return {t:'out', c:`print("${w[0]}" + "${w[1]}")`, o:opts(w[0]+w[1],[`${w[0]} ${w[1]}`,`${w[0]} + ${w[1]}`,`"${w[0]}" + "${w[1]}"`]), h:'O + junta textos, sem colocar espaço.', e:`O <code>+</code> gruda os textos: ${w[0]+w[1]}. Para ter espaço, ele precisa estar dentro das aspas.`};
    if(d===2){ const s=rp(['ha','la','oi','miau','ê']), n=ri(2,4);
      return {t:'out', c:`print("${s}" * ${n})`, o:opts(s.repeat(n),[s.repeat(n+1), s.repeat(n-1)||s, `${s} * ${n}`, `${s}${n}`]), h:'Texto vezes número repete o texto.', e:`"${s}" vezes ${n} repete o texto ${n} vezes: ${s.repeat(n)}`}; }
    if(d===3){ const nm=rp(['Ana','Lia','Bia','Leo','Davi']);
      return {t:'out', c:`nome = "${nm}"\nprint("Oi, " + nome + "!")`, o:opts(`Oi, ${nm}!`,['Oi, nome!',`Oi,${nm}!`,`"Oi, " + ${nm} + "!"`]), h:'nome é uma caixinha. O que tem dentro dela?', e:`A caixinha <code>nome</code> guarda "${nm}", então aparece: Oi, ${nm}!`}; }
    const word=rp(['gato','banana','robô','python','arco-íris','Bit']);
    return {t:'out', c:`print(len("${word}"))`, o:opts(word.length, near(word.length,2,1)), h:'len conta quantos caracteres o texto tem.', e:`<code>len</code> conta as letras (e símbolos): "${word}" tem ${word.length}.`};
  }
  function loopQ(d){
    const em=rp(['⭐','🐱','🎈','💜','🍪']);
    if(d<=1){ const n=ri(2,6); return {t:'mc', p:`Quantas vezes ${em} aparece na tela?`, c:`for i in range(${n}):\n    print("${em}")`, o:opts(n, near(n,2,1)), h:'O número dentro do range diz quantas vezes repete.', e:`<code>range(${n})</code> repete ${n} vezes.`}; }
    if(d===2){ const n=ri(2,4), out=[...Array(n).keys()].join('\n'), alt=[...Array(n).keys()].map(i=>i+1).join('\n');
      return {t:'out', c:`for i in range(${n}):\n    print(i)`, o:opts(out,[alt, [...Array(n+1).keys()].join('\n')]), h:'O range começa a contar do 0!', e:`<code>range(${n})</code> conta ${[...Array(n).keys()].join(', ')}. Começa no 0 e para antes do ${n}.`}; }
    if(d===3){ const a=ri(1,5), b=a+ri(2,6), n=b-a;
      return {t:'mc', p:`Quantas vezes ${em} aparece?`, c:`for i in range(${a}, ${b}):\n    print("${em}")`, o:opts(n,[n+1, b, ...near(n,2,1)]), h:'Começa no primeiro número e para ANTES do segundo.', e:`De ${a} até ${b-1} são ${n} números, então repete ${n} vezes.`}; }
    if(d===4){ const n=ri(1,4)+3, tot=n*(n+1)/2;
      return {t:'out', c:`total = 0\nfor i in range(1, ${n+1}):\n    total = total + i\nprint(total)`, o:opts(tot,[tot-n, tot+n+1, n, ...near(tot,3)]), h:'Some todos os números que o i vai valer.', e:`i vale 1, 2, … até ${n}. Somando tudo: ${[...Array(n).keys()].map(i=>i+1).join(' + ')} = ${tot}.`}; }
    const a=ri(2,4), b=ri(2,4);
    return {t:'mc', p:`Quantas vezes ${em} aparece?`, c:`for i in range(${a}):\n    for j in range(${b}):\n        print("${em}")`, o:opts(a*b,[a+b, a, b, a*b+1]), h:'Um loop dentro do outro: multiplique!', e:`O loop de fora roda ${a} vezes, e a cada vez o de dentro roda ${b} vezes: ${a} × ${b} = ${a*b}.`};
  }
  function ifQ(d){
    const x=ri(1,20), t=ri(5,15);
    if(d<=2){ const c=`x = ${x}\nif x > ${t}:\n    print("Grande")\nelse:\n    print("Pequeno")`, ok=x>t;
      return {t:'out', c, o:opts(ok?'Grande':'Pequeno',[ok?'Pequeno':'Grande','Grande\nPequeno']), h:`${x} é maior que ${t}?`, e:`${x} > ${t} é ${tf(ok)}, então ${ok?'roda o if':'roda o else'}.`}; }
    const t2=t+ri(3,6), res = x>t2?'Muito quente 🔥': x>t?'Quentinho ☀️':'Frio 🧊';
    const c=`temp = ${x}\nif temp > ${t2}:\n    print("Muito quente 🔥")\nelif temp > ${t}:\n    print("Quentinho ☀️")\nelse:\n    print("Frio 🧊")`;
    return {t:'out', c, o:opts(res,['Muito quente 🔥','Quentinho ☀️','Frio 🧊']), h:'O computador testa de cima para baixo e para no primeiro que der True.', e:`temp vale ${x}. ${x>t2?`${x} > ${t2}: a primeira já é True!`: x>t?`${x} > ${t2} é False, mas ${x} > ${t} é True.`:`Nenhum teste deu True, então vai para o else.`}`};
  }
  function fillRangeQ(d){
    const n=ri(2,5+d), w=rp(['Oi','Bom dia','Miau','Pula']);
    return {t:'fill', p:`Complete para mostrar "${w}" <b>${n} vezes</b>:`, c:`for i in range(___):\n    print("${w}")`, o:opts(n,[n-1,n+1,1]), h:'O número do range é quantas vezes repete.', e:`<code>range(${n})</code> repete ${n} vezes.`};
  }

  /* ---------------- BINÁRIO E HARDWARE ---------------- */
  const places = s => [...s].reverse().map((b,i)=>b==='1'?2**i:0).filter(Boolean).reverse();
  function binQ(d){
    const bits=Math.min(2+d,7), n=ri(1,2**bits-1), s=n.toString(2), p=places(s);
    const wr=[...near(n,2,0)]; if(+s!==n && +s<1000) wr.unshift(+s);
    return {t:'mc', p:`Quanto vale <code>${s}</code> em decimal?`, o:opts(n, wr), h:'Da direita para a esquerda, as casas valem 1, 2, 4, 8, 16, 32…', e:`${s} = ${p.join(' + ')} = <b>${n}</b>. Cada 1 liga o valor da sua casa.`};
  }
  function decQ(d){
    const n=ri(2,2**Math.min(1+d,6)), s=n.toString(2);
    const flips=new Set(); for(let i=0;i<s.length;i++){ const f=s.slice(0,i)+(s[i]==='1'?'0':'1')+s.slice(i+1); if(f.replace(/^0+/,'')) flips.add(f.replace(/^0+(?=.)/,'')); }
    flips.add([...s].reverse().join('').replace(/^0+(?=.)/,''));
    return {t:'mc', p:`Como se escreve <b>${n}</b> em binário?`, o:opts(s, mix([...flips])), h:'Tente montar o número com 1, 2, 4, 8, 16…', e:`${n} = ${places(s).join(' + ')}, então fica <code>${s}</code>.`};
  }
  function combosQ(d){
    const n=ri(1,Math.min(2+d,8));
    return {t:'mc', p:`Com <b>${n} ${n===1?'bit':'bits'}</b>, quantos números diferentes dá para formar?`, o:opts(2**n,[n*2, 2**n-1, n*n, 2**(n+1)]), h:'Cada bit a mais dobra as possibilidades.', e:`Cada bit tem 2 jeitos (0 ou 1). Com ${n}: 2${n>1?' × 2'.repeat(n-1):''} = ${2**n}.`};
  }
  const DEVICES = {Entrada:['Teclado ⌨️','Mouse 🖱️','Microfone 🎤','Câmera 📷','Controle de videogame 🎮','Leitor de digital 👆','Scanner 📠'],
                   'Saída':['Monitor 🖥️','Caixa de som 🔊','Impressora 🖨️','Fone de ouvido 🎧','Projetor 📽️'],
                   Armazenamento:['Pendrive','SSD 💾','Cartão de memória','HD externo']};
  function ioQ(){
    const kind=rp(Object.keys(DEVICES)), dev=rp(DEVICES[kind]);
    const why={Entrada:'manda informação PARA o computador', 'Saída':'mostra informação DO computador para a gente', Armazenamento:'guarda arquivos mesmo depois de desligar'}[kind];
    return {t:'mc', p:`<b>${dev}</b> é um dispositivo de…`, o:opts(kind, Object.keys(DEVICES)), h:'Ele manda, mostra ou guarda informação?', e:`${dev} ${why}.`};
  }
  const PARTS = [
    ['Qual peça é o "cérebro" que faz as contas?','Processador (CPU)','Ele segue as instruções dos programas, bilhões por segundo.'],
    ['Qual peça é a memória rápida que esquece tudo ao desligar?','Memória RAM','A RAM guarda o que está aberto agora. Desligou, apagou.'],
    ['Onde ficam guardados fotos e jogos, mesmo desligado?','SSD ou HD','O armazenamento é como um armário: guarda para sempre.'],
    ['Qual peça é especialista em desenhar imagens e gráficos?','Placa de vídeo (GPU)','A GPU desenha os gráficos dos jogos e ajuda até a treinar IAs.'],
    ['Qual peça liga todas as outras?','Placa-mãe','Todas as peças se encaixam nela e conversam por ela.'],
    ['Qual peça leva energia da tomada para as outras?','Fonte','A fonte transforma a energia da tomada para as peças usarem.'],
  ];
  function partQ(){
    const [p,right,e]=rp(PARTS);
    return {t:'mc', p, o:opts(right, mix(PARTS.map(x=>x[1]))), h:'Pense no trabalho de cada peça.', e};
  }
  function unitsQ(d){
    const all=['Bit','Byte','Kilobyte (KB)','Megabyte (MB)','Gigabyte (GB)','Terabyte (TB)'], n=Math.min(3+Math.floor(d/2),5), st=ri(0,all.length-n);
    return {t:'order', p:'Coloque do <b>MENOR</b> para o <b>MAIOR</b>:', b:all.slice(st,st+n), h:'Bit é o menor de todos. Depois vem kilo, mega, giga, tera.', e:'Bit < Byte < KB < MB < GB < TB. Um byte tem 8 bits, e cada passo depois disso é cerca de mil vezes maior!'};
  }

  /* ---------------- SEGURANÇA ---------------- */
  const SAFE = [
    ['Um desconhecido no jogo pede o seu endereço. O que fazer?','Não responder e contar para um adulto',['Mandar o endereço','Mandar só o nome da rua'],'Endereço é informação privada. Nunca passe para quem você não conhece.'],
    ['Apareceu: "VOCÊ GANHOU UM CELULAR! Clique aqui". E agora?','Não clicar e avisar um adulto',['Clicar bem rápido','Mandar para as amigas'],'Prêmio surpresa na internet quase sempre é golpe.'],
    ['Sua amiga pediu a sua senha. O que fazer?','Não passar: senha é segredo',['Passar, porque ela é amiga','Trocar de senha com ela'],'Senha é como escova de dente: cada um tem a sua. Só seus pais ou responsáveis podem saber.'],
    ['Alguém escreveu uma coisa maldosa para você online. O que fazer?','Não responder, bloquear e contar para um adulto',['Responder com outra maldade','Guardar segredo'],'Você não está sozinha. Um adulto de confiança pode ajudar.'],
    ['Antes de postar uma foto, o que você deve conferir?','Se ela mostra onde eu moro ou estudo',['Se tem muitas cores','Se está de cabeça para baixo'],'Uniforme da escola, placa da rua e fachada da casa contam onde você está.'],
    ['O que é "phishing"?','Uma mensagem falsa para roubar senhas',['Um peixe de um jogo','Um antivírus'],'Phishing parece "fishing" (pescar): tentam pescar sua senha com uma isca falsa.'],
    ['Um app de calculadora pede para usar a câmera. O que pensar?','Desconfiar: calculadora não precisa de câmera',['Aceitar sempre','Câmera deixa a conta mais certa'],'Cada app só deve pedir o que precisa para funcionar.'],
    ['O cadeado 🔒 perto do endereço do site quer dizer que…','A conexão está protegida',['Tudo no site é verdade','O site está fechado'],'O cadeado protege o caminho dos dados. Mas um site com cadeado ainda pode mentir!'],
    ['Pode usar a mesma senha em tudo?','Não, cada conta precisa de uma senha diferente',['Pode, é mais fácil','Pode, se for curta'],'Se descobrirem uma senha, as outras contas continuam seguras.'],
    ['Alguém que você só conhece pelo jogo quer te encontrar. O que fazer?','Não ir e contar para um adulto',['Ir sozinha','Ir com uma amiga sem avisar ninguém'],'Na internet, as pessoas podem fingir ser quem não são.'],
    ['Tudo que está na internet é verdade?','Não. É bom conferir em outros lugares',['Sim, sempre','Só se tiver muitas curtidas'],'Qualquer um pode publicar. Confira em sites confiáveis e pergunte a um adulto.'],
    ['Usou o computador da escola. O que fazer antes de sair?','Sair da sua conta',['Deixar aberto para a próxima pessoa','Desligar a tela só'],'Sair da conta (logout) impede que outra pessoa use seu perfil.'],
    ['Recebeu um arquivo estranho de quem você não conhece. E agora?','Não abrir e avisar um adulto',['Abrir para ver o que é','Repassar para os amigos'],'Arquivos assim podem ter vírus.'],
    ['Para que serve atualizar o celular e os apps?','Consertar bugs e falhas de segurança',['Mudar a cor do celular','Gastar bateria'],'Atualizações fecham "buracos" que os golpistas usam.'],
    ['Quais informações são PRIVADAS?','Endereço, telefone e senha',['Sua cor favorita','Seu desenho preferido'],'Gostos podem ser contados. Dados que levam até você, não.'],
    ['O que é um vírus de computador?','Um programa feito para causar problemas',['Um resfriado do computador','Um jogo novo'],'Vírus é um programa malvado. Antivírus e cuidado ajudam a evitar.'],
    ['Uma mensagem online te deixou com medo ou triste. O que fazer?','Contar para um adulto de confiança',['Guardar segredo','Apagar e fingir que nada aconteceu'],'Pedir ajuda é sempre a escolha certa.'],
    ['O que é a verificação em duas etapas?','Um código extra, além da senha, para entrar',['Digitar a senha duas vezes','Ter duas contas'],'Mesmo que alguém descubra a senha, ainda precisa do código.'],
  ];
  function safeQ(){
    const [p,r,w,e]=rp(SAFE);
    return {t:'mc', p, o:opts(r,w), h:'Na dúvida, o mais seguro é pedir ajuda a um adulto.', e};
  }
  function passQ(){
    const A=['Gato','Pizza','Nuvem','Foguete','Banana','Dragão','Girafa','Abacaxi'], B=['Azul','Voadora','Dançante','Gigante','Maluca','Feliz'];
    const strong=`${rp(A)}${rp(B)}${rp(['#','!','@','?'])}${ri(10,99)}${rp(A)}`;
    const weak=mix(['123456','senha','abc123','qwerty','111111','bolo',`ana${ri(2010,2018)}`,'amor']);
    return {t:'mc', p:'Qual senha é a <b>mais forte</b>?', o:opts(strong, weak.slice(0,3)), m:1, h:'Senha forte é longa e mistura letras, números e símbolos.', e:`"${strong}" é longa e mistura tudo. Uma frase maluca é fácil de lembrar e difícil de adivinhar!`};
  }

  /* ---------------- CAÇA-BUGS ---------------- */
  function bugQ(d){
    const nm=rp(['Ana','Lia','Bit','Leo','Malu']), n=ri(2,9);
    const bank = [
      ()=>({t:'fill', p:'O código tem um bug! O que está faltando?', c:`if ${n} > 1___\n    print("Oi")`, o:[':',';','.','!'], h:'O if termina com um sinal especial.', e:'Toda linha com <code>if</code>, <code>for</code>, <code>while</code> ou <code>def</code> termina com <b>dois-pontos</b> <code>:</code>.'}),
      ()=>({t:'fill', p:'Conserte o bug:', c:`for i in range(${n})___\n    print("${nm}")`, o:[':',',','.',')'], h:'Que sinal vem no fim da linha do for?', e:'O <code>:</code> avisa que vem um bloco de código depois.'}),
      ()=>({t:'fill', p:'Conserte o bug:', c:`print("${nm}___)`, o:['"',')','(',':'], h:'O texto abriu aspas…', e:'Todo texto precisa abrir <b>e fechar</b> as aspas.'}),
      ()=>({t:'fill', p:'Conserte o bug:', c:`print("${nm}"___`, o:[')','(','"','.'], h:'Tem um parêntese aberto sozinho.', e:'Todo <code>(</code> precisa de um <code>)</code>.'}),
      ()=>({t:'fill', p:`O código deveria testar se x é <b>igual</b> a ${n}:`, c:`x = ${n}\nif x ___ ${n}:\n    print("Igual!")`, o:['==','=','=>','!='], h:'Um = guarda. E para comparar?', e:'<code>=</code> guarda na caixinha. <code>==</code> pergunta "é igual?".'}),
      ()=>({t:'mc', p:'Por que esse código dá erro?', c:`for i in range(3):\nprint("${nm}")`, o:['Falta o espaço antes do print (indentação)','Falta um número no range','O nome está errado'], h:'Olhe o começo da segunda linha.', e:'O que fica <b>dentro</b> do for precisa de espaços na frente. Isso se chama indentação.'}),
      ()=>({t:'mc', p:'Por que esse código dá erro?', c:`nome = "${nm}"\nprint(nmoe)`, o:['O nome da variável está escrito errado','Falta aspas no print','Não pode usar print'], h:'Compare as duas linhas com cuidado.', e:'<code>nmoe</code> não é <code>nome</code>. O computador não adivinha: cada letra importa!'}),
      ()=>({t:'mc', p:'Por que esse código dá erro?', c:`Print("${nm}")`, o:['Print deveria ser print, com letra minúscula','Faltam aspas','Falta dois-pontos'], h:'Olhe a primeira letra.', e:'Python diferencia maiúsculas de minúsculas. O comando certo é <code>print</code>.'}),
    ];
    const hard = [
      ()=>({t:'fill', p:'Juntar texto com número dá erro. Complete para consertar:', c:`idade = ${n+4}\nprint("Tenho " + ___(idade) + " anos")`, o:['str','int','len','print'], h:'Precisa transformar o número em texto.', e:'<code>str()</code> transforma número em texto. Aí o + consegue juntar.'}),
      ()=>({t:'out', p:'O código deveria mostrar 1, 2, 3. O que ele mostra de verdade?', c:'for i in range(3):\n    print(i)', o:['0\n1\n2','1\n2\n3','0\n1\n2\n3'], h:'O range começa do 0.', e:'Esse bug é tão comum que tem nome: "erro por um". Para mostrar 1, 2, 3, use <code>range(1, 4)</code>.'}),
      ()=>({t:'fill', p:'Conserte para mostrar 1, 2, 3:', c:'for i in range(1, ___):\n    print(i)', o:['4','3','2','5'], h:'O range para ANTES do último número.', e:'<code>range(1, 4)</code> conta 1, 2, 3 e para antes do 4.'}),
      ()=>({t:'mc', p:'Esse loop nunca para! Qual linha falta?', c:`n = ${n}\nwhile n > 0:\n    print(n)\n    # falta uma linha aqui`, o:['n = n - 1','n = n + 1','print(n)'], h:'O n precisa chegar em 0.', e:'Se o n nunca diminui, <code>n > 0</code> é sempre True e o loop é infinito. <code>n = n - 1</code> resolve.'}),
    ];
    return rp(d>=3 ? [...bank, ...hard, ...hard] : bank)();
  }

  /* ---------------- REVISÃO ---------------- */
  function reviewSet(n){
    const pool=[];
    UNITS.forEach(U=>U.lessons.forEach((Ls,l)=>{ if(S.done[U.id+'-'+l]) pool.push(...Ls.qs); }));
    return mix(pool).slice(0,n);
  }

  /* ---------------- TRILHAS ---------------- */
  // gens: [função, dificuldade mínima]
  window.TRACKS = [
    {id:'logica', em:'🧩', title:'Lógica e padrões', desc:'Sequências, padrões e verdadeiro ou falso.', color:'#FF8A3D', size:'big',
      gens:[[seqQ,1],[patQ,1],[boolQ,1],[algoQ,1]]},
    {id:'python', em:'🐍', title:'Python na prática', desc:'Leia código e descubra o que aparece na tela.', color:'#3BA4FF',
      gens:[[arithQ,1],[varQ,1],[strQ,1],[loopQ,1],[ifQ,1],[fillRangeQ,1]]},
    {id:'binario', em:'💡', title:'Binário e hardware', desc:'Zeros, uns e as peças da máquina.', color:'#7C5CFF',
      gens:[[binQ,1],[ioQ,1],[partQ,1],[decQ,2],[unitsQ,2],[combosQ,3]]},
    {id:'bugs', em:'🐞', title:'Caça-bugs', desc:'Encontre e conserte os erros no código.', color:'#FF5FA8',
      gens:[[bugQ,1]]},
    {id:'seguranca', em:'🛡️', title:'Segura na internet', desc:'Situações reais e senhas fortes.', color:'#2BC48A',
      gens:[[safeQ,1],[safeQ,1],[passQ,1]]},
    {id:'revisao', em:'🔁', title:'Revisão das lições', desc:'Perguntas das lições que você já fez, misturadas.', color:'#E0A100', size:'big',
      need:()=>doneCount()>=2, lockMsg:'Libera depois de 2 lições.'},
  ];

  window.trainQuestions = function(id, level){
    const T=TRACKS.find(t=>t.id===id); if(!T) return [];
    const N=8;
    if(id==='revisao') return reviewSet(N);
    const d=Math.min(5, 1+Math.floor((level-1)/3));
    const gens=T.gens.filter(([,min])=>min<=d).map(([f])=>f);
    const out=[], seen=new Set(); let guard=0;
    while(out.length<N && guard++<200){
      const q=rp(gens)(d), sig=q.t+'|'+(q.p||'')+'|'+(q.c||'')+'|'+(q.b||[]).join();
      if(seen.has(sig)) continue; seen.add(sig); out.push(q);
    }
    return out;
  };
})();
