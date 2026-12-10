/* =========================================================
   CONTEÚDO
   - O PRIMEIRO item de "o" é sempre a resposta certa (embaralha na tela)
   - t: mc (escolha) | out (o que aparece) | fill (complete) | order (ordenar)
   - h: dica da pergunta | e: explicação depois de responder
   - tips: telas de "aprenda antes" da lição
   ========================================================= */
const UNITS = [
{ id:'pc', title:'Conhecendo o computador', desc:'As partes da máquina', em:'🖥️', color:'#3BA4FF', icons:['🖥️','🖱️','💾'],
  lessons:[
  { title:'Partes do computador',
    tips:[
      {em:'🖥️', t:'Hardware', x:'Hardware é tudo que dá para <b>tocar</b> no computador: a tela, o teclado, o mouse, os fios e as pecinhas lá dentro.'},
      {em:'🧠', t:'O cérebro', x:'Dentro do computador tem o <b>processador</b> (também chamado de CPU). Ele é o cérebro: faz bilhões de contas por segundo!'},
      {em:'📱', t:'Tem computador em todo lugar', x:'Celular, videogame, tablet e até a smart TV são computadores. Todos têm processador, memória e tela.'}
    ],
    qs:[
    {t:'mc', p:'O que é <b>hardware</b>?', o:['As partes do computador que dá para tocar','Os jogos e aplicativos','A internet'], h:'"Hard" em inglês quer dizer duro. Pense em coisas físicas!', e:'Tela, teclado, mouse e as peças de dentro são hardware.'},
    {t:'mc', p:'Qual peça é o "cérebro" do computador?', o:['Processador (CPU)','Mouse','Caixa de som'], h:'É a peça que faz as contas e segue as instruções.', e:'A CPU faz bilhões de cálculos por segundo! ⚡'},
    {t:'mc', p:'Qual destes também é um computador?', o:['Celular','Lápis','Cadeira'], h:'Qual deles tem tela, processador e roda aplicativos?', e:'O celular é um computador de bolso! 📱'},
    {t:'mc', p:'Para que serve o <b>monitor</b>?', o:['Mostrar imagens na tela','Digitar letras','Guardar fotos'], h:'É onde você vê tudo.', e:'O monitor é a tela onde o computador mostra o que está fazendo.'},
    {t:'mc', p:'Para que serve o <b>teclado</b>?', o:['Digitar letras e números','Mostrar vídeos','Tocar música'], h:'Tem um montão de teclas com letras.', e:'Com o teclado você escreve. Com o mouse você aponta e clica.'}
  ]},
  { title:'Entrada e saída',
    tips:[
      {em:'⌨️', t:'Entrada', x:'Dispositivos de <b>entrada</b> mandam informação PARA o computador: teclado, mouse, microfone e câmera.'},
      {em:'🔊', t:'Saída', x:'Dispositivos de <b>saída</b> mostram informação DO computador para a gente: tela, caixa de som e impressora.'},
      {em:'🔄', t:'O caminho', x:'<b>Entrada ➜ processador pensa ➜ saída.</b> Você aperta uma tecla, a CPU processa e a letra aparece na tela!'}
    ],
    qs:[
    {t:'mc', p:'O <b>mouse</b> é um dispositivo de...', o:['Entrada','Saída','Comida 🧀'], h:'Ele manda para o computador onde você clicou.', e:'O mouse diz ao computador onde você quer clicar: é entrada!'},
    {t:'mc', p:'A <b>caixa de som</b> é um dispositivo de...', o:['Saída','Entrada','Memória'], h:'O som sai do computador e vai para os seus ouvidos.', e:'O computador manda o som para fora: é saída! 🔊'},
    {t:'order', p:'Coloque na ordem o que acontece quando você aperta a tecla A:', b:['Você aperta a tecla A','O processador entende','A letra A aparece na tela'], h:'Entrada ➜ processamento ➜ saída.', e:'Entrada, processamento e saída. É assim com tudo no computador!'},
    {t:'mc', p:'Qual destes é de ENTRADA?', o:['Microfone 🎤','Impressora 🖨️','Tela 🖥️'], h:'Qual deles pega algo do mundo e manda para o computador?', e:'O microfone pega a sua voz e manda para o computador.'},
    {t:'mc', p:'A <b>impressora</b> é de...', o:['Saída','Entrada','Processamento'], h:'O papel sai dela com o que estava no computador.', e:'Ela tira a informação do computador e coloca no papel.'}
  ]},
  { title:'Memória e armazenamento',
    tips:[
      {em:'💭', t:'Memória RAM', x:'A <b>RAM</b> é a memória rápida que o computador usa enquanto está trabalhando. Quando ele desliga, ela se apaga!'},
      {em:'💾', t:'Armazenamento', x:'O <b>SSD</b> ou <b>HD</b> guarda seus arquivos para sempre: fotos, jogos, trabalhos. Mesmo desligado, nada se perde.'},
      {em:'🗄️', t:'Mesa e armário', x:'A RAM é como uma <b>mesa</b>: você usa agora. O SSD é como um <b>armário</b>: guarda para depois.'},
      {em:'📏', t:'Bytes', x:'O tamanho dos arquivos é medido em <b>bytes</b>. KB é pequeno, MB é médio e GB é grandão! Um jogo pode ter vários GB.'}
    ],
    qs:[
    {t:'mc', p:'Onde ficam suas fotos mesmo com o computador desligado?', o:['No armazenamento (SSD ou HD)','Na memória RAM','No mouse'], h:'Qual dos dois guarda as coisas para sempre?', e:'O SSD/HD guarda tudo, mesmo sem energia.'},
    {t:'mc', p:'O que acontece com a RAM quando o computador desliga?', o:['Ela se apaga','Fica guardada para sempre','Vira papel'], h:'A RAM é a memória do "agora".', e:'Por isso é importante salvar o trabalho antes de desligar! 💾'},
    {t:'mc', p:'Qual é o MAIOR?', o:['1 GB (gigabyte)','1 MB (megabyte)','1 KB (kilobyte)'], h:'Giga é o grandão!', e:'KB < MB < GB. Um jogo pode ter vários GB!'},
    {t:'mc', p:'Por que é bom <b>salvar</b> um trabalho?', o:['Para guardar no armazenamento e não perder','Para o computador ficar bonito','Não serve para nada'], h:'Lembra o que acontece com a RAM quando desliga?', e:'Salvar copia da RAM para o SSD, onde fica guardado.'},
    {t:'mc', p:'A memória RAM é como...', o:['Uma mesa onde você trabalha agora','Um armário que guarda para sempre','Uma lixeira'], h:'Ela é usada enquanto você está mexendo.', e:'RAM = mesa (rápida, para agora). SSD = armário (guarda para depois).'}
  ]}
]},
{ id:'dentro', title:'Por dentro da máquina', desc:'Processador, binário e software', em:'⚙️', color:'#14B8A6', icons:['🧠','0️⃣','💿'],
  lessons:[
  { title:'O processador',
    tips:[
      {em:'🧠', t:'CPU', x:'CPU quer dizer <b>Unidade Central de Processamento</b>. Ela segue as instruções dos programas, uma depois da outra, super rápido.'},
      {em:'⚡', t:'Velocidade', x:'A velocidade é medida em <b>GHz</b>. 3 GHz = 3 bilhões de passos por segundo! Você levaria uns 95 anos contando até 3 bilhões.'},
      {em:'🌀', t:'Calor', x:'Tanto trabalho esquenta! Por isso o computador tem <b>ventoinhas</b> (ventiladores) para esfriar o processador.'}
    ],
    qs:[
    {t:'mc', p:'O que a CPU faz?', o:['Segue as instruções dos programas','Mostra as imagens','Toca as músicas'], h:'Ela é o cérebro que "pensa".', e:'A CPU lê as instruções e executa uma por uma.'},
    {t:'mc', p:'Por que o computador tem ventoinhas?', o:['Para esfriar o processador','Para fazer barulho','Para secar a tela'], h:'O processador trabalha muito e...', e:'Se esquentar demais, o computador fica lento ou desliga.'},
    {t:'mc', p:'Um processador de 3 GHz faz...', o:['3 bilhões de passos por segundo','3 passos por dia','3 jogos por vez'], h:'Giga = bilhão.', e:'É rápido demais para a gente imaginar! 🚀'},
    {t:'mc', p:'CPU quer dizer...', o:['Unidade Central de Processamento','Computador Para Usar','Caixa Pequena Útil'], h:'Tem a ver com "processar".', e:'Central Processing Unit, em inglês.'},
    {t:'mc', p:'Quem faz contas mais rápido?', o:['O processador','Uma pessoa','Um ábaco'], h:'Bilhões por segundo!', e:'Mas quem ensina o processador o que fazer é a pessoa. Programar é isso!'}
  ]},
  { title:'Binário: 0 e 1',
    tips:[
      {em:'💡', t:'Ligado e desligado', x:'Lá dentro, o computador só entende eletricidade: <b>ligado = 1</b> e <b>desligado = 0</b>. Isso se chama <b>binário</b>!'},
      {em:'🔢', t:'Bits e bytes', x:'Cada 0 ou 1 é um <b>bit</b>. Juntando 8 bits forma 1 <b>byte</b>, que dá para guardar uma letra!'},
      {em:'🧮', t:'Contando em binário', x:'Cada casa vale o dobro da anterior, da direita para a esquerda: <b>4, 2, 1</b>.<br><code>1</code> = 1 · <code>10</code> = 2 · <code>11</code> = 3 · <code>100</code> = 4'}
    ],
    qs:[
    {t:'mc', p:'O código binário usa só...', o:['0 e 1','Letras de A a Z','Números de 1 a 100'], h:'Ligado e desligado.', e:'Tudo no computador vira 0 e 1: fotos, músicas, jogos!'},
    {t:'mc', p:'Quantos bits formam 1 byte?', o:['8','2','100'], h:'É o número de patas de uma aranha 🕷️', e:'8 bits = 1 byte = espaço para uma letra.'},
    {t:'mc', p:'Cada 0 ou 1 se chama...', o:['Bit','Byte','Pixel'], h:'É uma palavra pequena, de 3 letras.', e:'Bit é a menor informação que existe no computador.'},
    {t:'mc', p:'Em binário, <code>10</code> vale...', o:['2','10','1'], h:'As casas valem 2 e 1. O 1 está na casa do 2.', e:'1 na casa do 2 + 0 na casa do 1 = 2!'},
    {t:'mc', p:'Em binário, <code>11</code> vale...', o:['3','11','2'], h:'1 na casa do 2 + 1 na casa do 1.', e:'2 + 1 = 3! Você está lendo a língua do computador! 🤖'}
  ]},
  { title:'Hardware e software',
    tips:[
      {em:'🛠️', t:'Hardware', x:'É a parte física, que dá para tocar: tela, teclado, processador.'},
      {em:'💿', t:'Software', x:'São os <b>programas</b>: jogos, aplicativos, o navegador. Não dá para tocar, são instruções. Quem cria software são os <b>programadores</b>!'},
      {em:'🪟', t:'Sistema operacional', x:'É o programa principal que controla tudo: <b>Windows, Android, iOS, Linux</b>. Ele deixa os outros programas funcionarem.'}
    ],
    qs:[
    {t:'mc', p:'Um jogo de celular é...', o:['Software','Hardware','Comida'], h:'Dá para tocar no jogo com a mão?', e:'Jogos são programas, então são software.'},
    {t:'mc', p:'O teclado é...', o:['Hardware','Software','Um aplicativo'], h:'Dá para tocar nele?', e:'Se dá para pegar com a mão, é hardware.'},
    {t:'mc', p:'Qual destes é um <b>sistema operacional</b>?', o:['Android','Mouse','Um vídeo'], h:'É o programa principal de muitos celulares.', e:'Android, iOS, Windows e Linux são sistemas operacionais.'},
    {t:'mc', p:'Quem cria os softwares?', o:['Programadores','Os mouses','Ninguém, eles nascem sozinhos'], h:'É o que você está aprendendo a ser!', e:'E é isso que você vai começar a aprender agora! 👩‍💻'},
    {t:'mc', p:'Qual dupla está certa?', o:['Mouse = hardware, Minecraft = software','Mouse = software, Minecraft = hardware','Os dois são hardware'], h:'Um você pega com a mão, o outro é um jogo.', e:'Perfeito! Agora bora programar! 🚀'}
  ]}
]},
{ id:'algo', title:'Pensando como programador', desc:'O que é programar e algoritmos', em:'🤖', color:'#7C5CFF', icons:['💡','💬','🐞'],
  lessons:[
  { title:'O que é programar?',
    tips:[
      {em:'👩‍💻', t:'Programar', x:'Programar é escrever instruções para o computador seguir. Essas instruções formam um <b>programa</b>.'},
      {em:'📋', t:'Algoritmo', x:'Um <b>algoritmo</b> é uma lista de passos para resolver algo. Uma receita de bolo é um algoritmo!'},
      {em:'🤖', t:'Computador obediente', x:'O computador faz <b>exatamente</b> o que você manda, nem mais nem menos. Se a instrução estiver errada, ele faz errado.'}
    ],
    qs:[
    {t:'mc', p:'Programar é...', o:['Dar instruções para o computador seguir','Consertar o computador quebrado','Jogar videogame bem rápido'], h:'Pense em alguém que segue ordens bem direitinho.', e:'O computador é super obediente, mas só faz exatamente o que a gente manda!'},
    {t:'mc', p:'Um <b>algoritmo</b> é...', o:['Uma lista de passos para resolver um problema','Um tipo de vírus de computador','Uma tecla do teclado'], h:'Uma receita de bolo é um exemplo.', e:'Algoritmo é uma sequência de passos. Programas são algoritmos escritos para o computador.'},
    {t:'order', p:'Coloque os passos para escovar os dentes na ordem certa:', b:['Pegar a escova','Colocar pasta','Escovar os dentes','Enxaguar a boca'], h:'O que você faz primeiro quando vai escovar?', e:'Isso é um algoritmo! Cada passo na ordem certa.'},
    {t:'mc', p:'Qual destes é um algoritmo do dia a dia?', o:['Uma receita de bolo','Uma nuvem no céu','Um gato dormindo'], h:'Qual deles tem passos para seguir?', e:'A receita diz o passo a passo: misture, coloque no forno, espere...'},
    {t:'mc', p:'Se você der uma instrução errada, o computador...', o:['Faz a coisa errada mesmo assim','Adivinha o que você queria','Fica bravo com você'], h:'O computador não consegue adivinhar nada.', e:'Por isso programadores revisam bem o código!'}
  ]},
  { title:'Primeiros comandos',
    tips:[
      {em:'🐍', t:'Python', x:'Vamos usar a linguagem <b>Python</b>. Uma linguagem de programação é um jeito de escrever instruções que o computador entende.'},
      {em:'📢', t:'print', x:'<code>print("Oi")</code> mostra <b>Oi</b> na tela. O texto vai entre aspas, dentro dos parênteses.'},
      {em:'⬇️', t:'De cima para baixo', x:'O computador lê o código <b>linha por linha</b>, de cima para baixo.'}
    ],
    qs:[
    {t:'mc', p:'O que esse código faz?', c:'print("Olá!")', o:['Mostra Olá! na tela','Imprime numa impressora','Apaga a tela'], h:'print = mostrar.', e:'<code>print</code> mostra coisas na tela. É o primeiro comando de todo programador!'},
    {t:'out', c:'print("Eu amo gatos")', o:['Eu amo gatos','print("Eu amo gatos")','gatos'], h:'As aspas e o print não aparecem na tela.', e:'O print mostra só o que está dentro das aspas.'},
    {t:'fill', p:'Complete para mostrar "Bom dia!" na tela:', c:'___("Bom dia!")', o:['print','mostra','falar'], h:'É a palavra em inglês do comando que aprendemos.', e:'Em Python o comando para mostrar na tela é <code>print</code>.'},
    {t:'order', p:'Monte o código que mostra Oi, Bit!', b:['print','(','"Oi, Bit!"',')'], mono:1, h:'Comando, abre parêntese, texto, fecha parêntese.', e:'Primeiro o comando, depois os parênteses com o texto dentro.'},
    {t:'mc', p:'O que aparece PRIMEIRO na tela?', c:'print("Oi")\nprint("Tchau")', o:['Oi','Tchau','Os dois ao mesmo tempo'], h:'De cima para baixo!', e:'O computador lê o código de cima para baixo, uma linha de cada vez.'}
  ]},
  { title:'A ordem importa',
    tips:[
      {em:'🧦', t:'Ordem', x:'Se trocar a ordem dos passos, o resultado muda! Calçar o tênis antes da meia não dá certo. 👟'},
      {em:'🐞', t:'Bug', x:'Um erro no código se chama <b>bug</b>. Achar e consertar bugs se chama <b>depurar</b>.'},
      {em:'🔍', t:'Dica de detetive', x:'Bugs comuns: esquecer de fechar o parêntese <code>)</code> ou as aspas <code>"</code>.'}
    ],
    qs:[
    {t:'order', p:'Ajude o Bit a fazer um sanduíche:', b:['Pegar o pão','Passar o recheio','Fechar o sanduíche','Comer! 😋'], h:'O que precisa acontecer antes de comer?', e:'Se trocar a ordem, o sanduíche vira uma bagunça! No código também.'},
    {t:'out', p:'Qual é a ÚLTIMA coisa que aparece na tela?', c:'print("Um")\nprint("Dois")\nprint("Três")', o:['Três','Um','Dois'], h:'Olhe a última linha do código.', e:'De cima para baixo: Um, Dois e por último Três.'},
    {t:'mc', p:'Um <b>bug</b> é...', o:['Um erro no programa','Um botão do mouse','Um tipo de computador'], h:'Tem a ver com coisas que dão errado.', e:'Curiosidade: em 1947 acharam uma mariposa de verdade presa dentro de um computador, e o nome "bug" (inseto) pegou! 🦋'},
    {t:'fill', p:'Corrija o bug! O que está faltando?', c:'print("Oi"___', o:[')','(','!'], h:'Tem um parêntese aberto sozinho.', e:'Todo parêntese que abre <code>(</code> precisa fechar <code>)</code>.'},
    {t:'mc', p:'Qual código tem um bug?', m:1, o:['print("Oi"','print("Oi")','print("Tchau")'], h:'Procure um parêntese que não fechou.', e:'Faltou fechar o parêntese no final!'}
  ]}
]},
{ id:'var', title:'Variáveis: caixinhas mágicas', desc:'Guardar nomes, números e textos', em:'📦', color:'#FF5FA8', icons:['📦','🔢','🔤'],
  lessons:[
  { title:'Caixinhas com nome',
    tips:[
      {em:'📦', t:'Variável', x:'Uma <b>variável</b> é uma caixinha com nome onde guardamos um valor. <code>idade = 11</code> guarda 11 na caixinha "idade".'},
      {em:'⬅️', t:'O sinal de =', x:'No código, <code>=</code> quer dizer <b>"guarde"</b>. O nome fica à esquerda e o valor à direita.'},
      {em:'🔄', t:'Trocar o valor', x:'Se você guardar outra coisa na mesma caixinha, o valor antigo sai e o novo entra.'}
    ],
    qs:[
    {t:'mc', p:'Uma <b>variável</b> é como...', o:['Uma caixinha com nome onde guardamos algo','Um botão do teclado','Um jogo de tabuleiro'], h:'Pense numa caixa com etiqueta.', e:'A gente dá um nome para a caixinha e guarda um valor dentro dela.'},
    {t:'out', c:'nome = "Luna"\nprint(nome)', o:['Luna','nome','Luna = nome'], h:'O print mostra o que está DENTRO da caixinha.', e:'O print abre a caixinha <code>nome</code> e mostra o que está dentro: Luna!'},
    {t:'fill', p:'Complete para guardar 11 na variável idade:', c:'idade ___ 11', o:['=','+','?'], h:'Qual sinal significa "guarde"?', e:'O <code>=</code> significa "guarde isso na caixinha".'},
    {t:'mc', p:'Qual é o NOME da variável?', c:'bichinho = "cachorro"', o:['bichinho','cachorro','='], h:'O nome fica à esquerda do =.', e:'O nome fica à esquerda do <code>=</code>, e o valor à direita.'},
    {t:'out', c:'cor = "azul"\ncor = "rosa"\nprint(cor)', o:['rosa','azul','azul rosa'], h:'Qual valor foi guardado por último?', e:'A caixinha guarda só uma coisa. O "rosa" substituiu o "azul"!'}
  ]},
  { title:'Números e contas',
    tips:[
      {em:'➕', t:'Contas', x:'O computador é ótimo em contas: <code>+</code> soma, <code>-</code> subtrai, <code>*</code> multiplica e <code>/</code> divide.'},
      {em:'🔤', t:'Número ou texto?', x:'Sem aspas é número: <code>5</code>. Com aspas é texto: <code>"5"</code>. Somar textos <b>cola</b> um no outro!'},
      {em:'🎮', t:'Pontos de jogo', x:'<code>pontos = pontos + 5</code> pega os pontos que tinha, soma 5 e guarda de novo. É assim que os jogos contam pontos!'}
    ],
    qs:[
    {t:'out', c:'print(2 + 3)', o:['5','2 + 3','23'], h:'Sem aspas, o computador faz a conta.', e:'Sem aspas, o computador faz a conta!'},
    {t:'out', c:'print("2" + "3")', o:['23','5','Erro'], h:'Com aspas é texto, e texto + texto cola.', e:'Com aspas é TEXTO. Somar textos cola um no outro: "2" + "3" vira "23".'},
    {t:'out', c:'pontos = 10\npontos = pontos + 5\nprint(pontos)', o:['15','10','5'], h:'Começa com 10 e ganha mais 5.', e:'Pegamos o que tinha (10), somamos 5 e guardamos de novo: 15 pontos!'},
    {t:'mc', p:'Qual símbolo usamos para MULTIPLICAR no código?', o:['*','x','#'], h:'É uma estrelinha.', e:'No código, a multiplicação é o asterisco <code>*</code>. Dividir é <code>/</code>.'},
    {t:'out', c:'doces = 12\nprint(doces - 4)', o:['8','12','16'], h:'12 menos 4.', e:'12 menos 4 dá 8 doces. 🍬'}
  ]},
  { title:'Textos (strings)',
    tips:[
      {em:'💬', t:'Strings', x:'Texto em programação se chama <b>string</b> e sempre vai entre aspas: <code>"Olá"</code>.'},
      {em:'🧵', t:'Juntar textos', x:'O <code>+</code> cola textos: <code>"Oi, " + "Ana"</code> vira <b>Oi, Ana</b>.'},
      {em:'✖️', t:'Repetir textos', x:'<code>"oi" * 2</code> vira <b>oioi</b>. Divertido, né?'}
    ],
    qs:[
    {t:'mc', p:'Em programação, um texto fica entre...', o:['Aspas " "','Parênteses ( )','Nada, é só escrever'], h:'Igual quando você escreve uma fala.', e:'Textos são chamados de <b>strings</b> e ficam entre aspas.'},
    {t:'out', c:'nome = "Ana"\nprint("Oi, " + nome)', o:['Oi, Ana','Oi, nome','Oi, + Ana'], h:'O + cola os dois textos.', e:'O <code>+</code> cola o texto "Oi, " com o que está na caixinha nome.'},
    {t:'fill', p:'Complete para guardar o TEXTO gato:', c:'animal = ___', o:['"gato"','gato','(gato)'], h:'Texto precisa de aspas.', e:'Sem aspas o computador acharia que <code>gato</code> é outra variável!'},
    {t:'order', p:'Monte o código que guarda "maçã" na variável fruta:', b:['fruta','=','"maçã"'], mono:1, h:'Nome, sinal de igual, valor.', e:'Nome da caixinha, sinal de igual, e o valor.'},
    {t:'out', c:'print("ha" * 3)', o:['hahaha','ha3','ha ha ha'], h:'Multiplicar texto repete ele.', e:'"ha" três vezes = hahaha 😂'}
  ]}
]},
{ id:'if', title:'Decisões: se... senão', desc:'Ensinar o computador a escolher', em:'🔀', color:'#FF8A3D', icons:['❓','⚖️','🎯'],
  lessons:[
  { title:'O comando if',
    tips:[
      {em:'❓', t:'Perguntas', x:'Com <code>if</code> (se), o computador faz uma pergunta. Se a resposta for <b>True</b> (verdadeiro), ele roda o código de dentro.'},
      {em:'🐊', t:'Comparar', x:'<code>&gt;</code> maior que · <code>&lt;</code> menor que · <code>==</code> igual a. A boca do jacaré abre para o <b>maior</b>!'},
      {em:'↪️', t:'Espaço no começo', x:'O código de dentro do if fica com um espaço no começo da linha. Isso se chama <b>indentação</b>.'}
    ],
    qs:[
    {t:'mc', p:'O comando <code>if</code> em português quer dizer...', o:['se','então','fim'], h:'É uma palavra de 2 letras.', e:'<code>if</code> = "se". Se algo for verdade, faça isso!'},
    {t:'out', c:'chuva = True\nif chuva:\n    print("Leve guarda-chuva!")', o:['Leve guarda-chuva!','Nada aparece','chuva'], h:'chuva é True (verdadeiro).', e:'Como chuva é True (verdadeiro), o código dentro do if roda.'},
    {t:'mc', p:'<code>True</code> e <code>False</code> significam...', o:['Verdadeiro e Falso','Sim e Talvez','Ligado e Quebrado'], h:'True = verdadeiro.', e:'O computador adora perguntas de sim ou não: verdadeiro ou falso!'},
    {t:'out', c:'idade = 11\nif idade > 10:\n    print("Mais de 10!")', o:['Mais de 10!','Nada aparece','11'], h:'11 é maior que 10?', e:'11 é maior que 10? Sim! Então aparece a mensagem.'},
    {t:'mc', p:'O que o símbolo <code>&gt;</code> significa?', o:['Maior que','Menor que','Igual a'], h:'A boca do jacaré abre para o lado maior.', e:'A boca do jacaré abre para o número MAIOR. 🐊'}
  ]},
  { title:'Senão: else',
    tips:[
      {em:'🔀', t:'else', x:'<code>else</code> quer dizer <b>"senão"</b>. Se o if for falso, o computador faz o que está no else.'},
      {em:'🟰', t:'= ou ==', x:'Um <code>=</code> <b>guarda</b>. Dois <code>==</code> <b>perguntam</b> "é igual?".'},
      {em:'🛣️', t:'Dois caminhos', x:'if/else é como uma bifurcação: o computador sempre escolhe <b>um</b> dos caminhos.'}
    ],
    qs:[
    {t:'mc', p:'<code>else</code> significa...', o:['senão','se','sempre'], h:'É o outro caminho.', e:'Se for verdade faz uma coisa, <b>senão</b> faz outra!'},
    {t:'out', c:'nota = 4\nif nota >= 6:\n    print("Passou!")\nelse:\n    print("Estude mais")', o:['Estude mais','Passou!','Passou! Estude mais'], h:'4 é maior ou igual a 6?', e:'4 não é maior ou igual a 6, então vai para o else.'},
    {t:'fill', p:'Complete o código:', c:'if fome:\n    print("Comer")\n___:\n    print("Brincar")', o:['else','if','print'], h:'Se tem fome, come. SENÃO, brinca.', e:'O <code>else</code> é o caminho quando o if não é verdade.'},
    {t:'out', c:'x = 7\nif x == 7:\n    print("Sorte!")\nelse:\n    print("Azar")', o:['Sorte!','Azar','7'], h:'x é igual a 7?', e:'<code>==</code> compara: x é igual a 7? Sim!'},
    {t:'mc', p:'Qual a diferença entre <code>=</code> e <code>==</code>?', o:['= guarda um valor, == compara','São a mesma coisa','== guarda, = compara'], h:'Um guarda, dois perguntam.', e:'Um igual guarda na caixinha. Dois iguais perguntam "é igual?"'}
  ]},
  { title:'Desafios de decisão',
    tips:[
      {em:'🏆', t:'Hora do desafio', x:'Agora é juntar tudo: variável, comparação, if e else. Leia o código devagar, linha por linha.'},
      {em:'🕵️', t:'Truque', x:'Primeiro descubra o <b>valor da variável</b>. Depois responda a pergunta do if: verdadeiro ou falso?'}
    ],
    qs:[
    {t:'out', c:'temperatura = 35\nif temperatura > 30:\n    print("Sorvete! 🍦")\nelse:\n    print("Chocolate quente ☕")', o:['Sorvete! 🍦','Chocolate quente ☕','35'], h:'35 é maior que 30?', e:'35 é maior que 30, então é dia de sorvete!'},
    {t:'mc', p:'Qual símbolo significa "menor que"?', o:['<','>','='], h:'A ponta fica virada para o menor.', e:'<code>&lt;</code> é menor que. O jacaré continua querendo comer o maior! 🐊'},
    {t:'out', c:'vidas = 0\nif vidas == 0:\n    print("Game over")\nelse:\n    print("Continue")', o:['Game over','Continue','0'], h:'vidas é igual a 0?', e:'Vidas é igual a zero... Game over! 👾'},
    {t:'order', p:'Coloque as linhas na ordem certa:', b:['if sol:','    print("Praia!")','else:','    print("Cinema!")'], mono:1, lines:1, h:'O if vem antes do else, e cada um tem o seu print embaixo.', e:'Primeiro o if com seu código, depois o else com o código dele.'},
    {t:'mc', p:'Em Python, o que mostra que uma linha está DENTRO do if?', o:['O espaço no começo da linha','A cor da letra','Um ponto final'], h:'Olhe o começo das linhas de dentro.', e:'Esse espaço se chama <b>indentação</b>. Ele mostra quem pertence a quem.'}
  ]}
]},
{ id:'loop', title:'Repetição: loops', desc:'Fazer o computador repetir', em:'🔁', color:'#E0A100', icons:['🔁','🔢','⏳'],
  lessons:[
  { title:'O comando for',
    tips:[
      {em:'🔁', t:'Loops', x:'<b>Loop</b> é repetir. Em vez de escrever a mesma coisa 100 vezes, você pede para o computador repetir.'},
      {em:'🔢', t:'range', x:'<code>for i in range(3):</code> repete o código de dentro <b>3 vezes</b>.'},
      {em:'↪️', t:'Dentro do loop', x:'O que fica com espaço no começo da linha é o que se repete.'}
    ],
    qs:[
    {t:'mc', p:'Um <b>loop</b> serve para...', o:['Repetir comandos','Desligar o computador','Apagar variáveis'], h:'Loop = laço, volta...', e:'O computador repete sem se cansar!'},
    {t:'mc', p:'Quantas vezes "Pula!" aparece?', c:'for i in range(3):\n    print("Pula!")', o:['3 vezes','1 vez','4 vezes'], h:'Olhe o número dentro do range.', e:'<code>range(3)</code> faz o loop rodar 3 vezes.'},
    {t:'fill', p:'Complete o loop:', c:'___ i in range(3):\n    print("Oi")', o:['for','if','print'], h:'É a palavra que começa o loop, 3 letras.', e:'O loop começa com <code>for</code> ("para cada").'},
    {t:'mc', p:'Sem loop, para mostrar "Oi" 100 vezes você precisaria...', o:['Escrever 100 linhas de print','Escrever só 1 linha','Desistir'], h:'Pense no trabalho que daria.', e:'Com um loop, 2 linhas resolvem! Programadores adoram economizar trabalho. 😎'},
    {t:'out', c:'for i in range(4):\n    print("⭐")', o:['⭐\n⭐\n⭐\n⭐','⭐\n⭐\n⭐','⭐'], h:'range(4) repete 4 vezes.', e:'range(4) = 4 repetições = 4 estrelas!'}
  ]},
  { title:'Contando com loops',
    tips:[
      {em:'0️⃣', t:'Começa no zero', x:'Computadores começam a contar do <b>0</b>! <code>range(3)</code> dá 0, 1, 2.'},
      {em:'🎯', t:'Início e fim', x:'<code>range(1, 4)</code> começa no 1 e para <b>antes</b> do 4: 1, 2, 3.'},
      {em:'➕', t:'Somando', x:'Dá para usar um loop para somar: a cada volta, <code>total = total + 2</code>.'}
    ],
    qs:[
    {t:'out', c:'for i in range(3):\n    print(i)', o:['0\n1\n2','1\n2\n3','3'], h:'Começa do zero!', e:'Os computadores começam a contar do ZERO! 0, 1, 2.'},
    {t:'out', c:'total = 0\nfor i in range(3):\n    total = total + 2\nprint(total)', o:['6','2','3'], h:'Some 2, três vezes.', e:'Somamos 2 três vezes: 2 + 2 + 2 = 6.'},
    {t:'mc', p:'<code>range(5)</code> gera quais números?', m:1, o:['0, 1, 2, 3, 4','1, 2, 3, 4, 5','5'], h:'Começa no 0 e para antes do 5.', e:'Começa no 0 e para ANTES do 5.'},
    {t:'out', c:'for i in range(1, 4):\n    print(i)', o:['1\n2\n3','1\n2\n3\n4','0\n1\n2\n3'], h:'Começa no 1 e para antes do 4.', e:'Começa no 1 e para antes do 4.'},
    {t:'fill', p:'Complete para pular corda 10 vezes:', c:'for i in range(___):\n    print("Pulei!")', o:['10','9','11'], h:'Quantas vezes você quer pular?', e:'range(10) repete exatamente 10 vezes.'}
  ]},
  { title:'Enquanto: while',
    tips:[
      {em:'⏳', t:'while', x:'<code>while</code> quer dizer <b>"enquanto"</b>. Repete enquanto a condição for verdadeira.'},
      {em:'🚀', t:'Contagem regressiva', x:'Dá para diminuir uma variável a cada volta: 3, 2, 1... até a condição ficar falsa e o loop parar.'},
      {em:'♾️', t:'Cuidado!', x:'Se a condição nunca ficar falsa, o loop roda para sempre. É o famoso <b>loop infinito</b>!'}
    ],
    qs:[
    {t:'mc', p:'<code>while</code> quer dizer...', o:['enquanto','para sempre','pare'], h:'"___ estiver chovendo, fico em casa."', e:'"Enquanto isso for verdade, continue repetindo".'},
    {t:'out', c:'n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1\nprint("Já!")', o:['3\n2\n1\nJá!','1\n2\n3\nJá!','Já!'], h:'n começa em 3 e vai diminuindo.', e:'Uma contagem regressiva! 3, 2, 1... Já! 🚀'},
    {t:'mc', p:'O que acontece se a condição do while nunca ficar falsa?', o:['Repete para sempre (loop infinito)','Ele para sozinho','O computador explode'], h:'Se nunca fica falso, nunca para...', e:'É o <b>loop infinito</b>. Por isso precisamos mudar a variável dentro do loop.'},
    {t:'order', p:'Coloque as linhas na ordem certa:', b:['for i in range(3):','    print("Hip hip")','print("Hurra!")'], mono:1, lines:1, h:'O que não tem espaço no começo fica fora do loop, no final.', e:'O print com espaço repete. O "Hurra!" fica fora do loop e aparece no final.'},
    {t:'out', c:'for letra in "OI":\n    print(letra)', o:['O\nI','OI','O I O I'], h:'O loop passa por cada letra.', e:'O loop passa por cada letra do texto, uma de cada vez.'}
  ]}
]},
{ id:'func', title:'Funções: superpoderes', desc:'Criar seus próprios comandos', em:'🧩', color:'#2BC48A', icons:['⚡','🎁','🏆'],
  lessons:[
  { title:'Criando funções',
    tips:[
      {em:'⚡', t:'Função', x:'Uma <b>função</b> é um pedaço de código com nome. É como criar o seu próprio comando!'},
      {em:'🏗️', t:'Criar', x:'<code>def dancar():</code> cria a função. "def" vem de <b>definir</b>.'},
      {em:'📞', t:'Chamar', x:'Para usar a função, escreva o nome com parênteses: <code>dancar()</code>. Se não chamar, ela não roda!'}
    ],
    qs:[
    {t:'mc', p:'Uma <b>função</b> é...', o:['Um bloco de código com nome que dá para usar várias vezes','Um erro no código','Um tipo de número'], h:'É como um comando novo que você cria.', e:'É como criar seu próprio comando!'},
    {t:'fill', p:'Complete para criar a função dancar:', c:'___ dancar():\n    print("💃")', o:['def','for','if'], h:'Vem da palavra "definir".', e:'<code>def</code> vem de "definir". É assim que criamos uma função.'},
    {t:'mc', p:'Quantas vezes "Oi!" aparece?', c:'def oi():\n    print("Oi!")\n\noi()\noi()', o:['2 vezes','1 vez','Nenhuma'], h:'Conte quantas vezes oi() aparece no final.', e:'Chamamos a função duas vezes, então ela roda duas vezes.'},
    {t:'mc', p:'Para usar (chamar) a função pular, escrevemos...', m:1, o:['pular()','def pular','pular'], h:'Nome com parênteses no final.', e:'O nome da função com <code>()</code> no final faz ela rodar.'},
    {t:'out', c:'def segredo():\n    print("🤫")', o:['Nada! A função não foi chamada','🤫','segredo'], h:'Alguém chamou a função?', e:'Criar a função não faz ela rodar. Precisa chamar: <code>segredo()</code>'}
  ]},
  { title:'Parâmetros',
    tips:[
      {em:'🎁', t:'Parâmetros', x:'Parâmetros são informações que você <b>entrega</b> para a função, dentro dos parênteses.'},
      {em:'💌', t:'Exemplo', x:'<code>def ola(nome):</code> recebe um nome.<br><code>ola("Lia")</code> entrega "Lia" para ela.'}
    ],
    qs:[
    {t:'out', c:'def ola(nome):\n    print("Olá, " + nome)\n\nola("Lia")', o:['Olá, Lia','Olá, nome','Lia'], h:'"Lia" entra na caixinha nome.', e:'"Lia" entra na função pela caixinha <code>nome</code>.'},
    {t:'mc', p:'Em <code>def ola(nome):</code>, o <code>nome</code> é...', o:['Um parâmetro: informação que a função recebe','O resultado da função','Um erro'], h:'É o que a função recebe.', e:'Parâmetros deixam a função mais esperta, porque ela muda conforme o que recebe.'},
    {t:'out', c:'def dobro(n):\n    print(n * 2)\n\ndobro(5)', o:['10','5','52'], h:'5 vezes 2.', e:'5 vezes 2 = 10!'},
    {t:'fill', p:'Complete para a função mostrar 5:', c:'def soma(a, b):\n    print(a ___ b)\n\nsoma(2, 3)', o:['+','-','*'], h:'Que conta com 2 e 3 dá 5?', e:'2 + 3 = 5. 🎉'},
    {t:'out', c:'def grito(t):\n    print(t + "!!!")\n\ngrito("Uhul")', o:['Uhul!!!','t!!!','Uhul'], h:'O texto é colado com "!!!".', e:'O texto "Uhul" é colado com "!!!".'}
  ]},
  { title:'Grande desafio',
    tips:[
      {em:'↩️', t:'return', x:'<code>return</code> <b>devolve</b> uma resposta da função, como uma calculadora que te entrega o resultado.'},
      {em:'🧩', t:'Juntando tudo', x:'Neste desafio tem loop, if e função juntos. Vá devagar e leia linha por linha!'}
    ],
    qs:[
    {t:'out', c:'def mesada(dias):\n    return dias * 2\n\nprint(mesada(7))', o:['14','7','2'], h:'7 vezes 2.', e:'A função devolve 7 × 2 = 14, e o print mostra.'},
    {t:'mc', p:'<code>return</code> serve para...', o:['Devolver um resultado da função','Apagar a função','Repetir a função'], h:'Return = retornar, devolver.', e:'O return entrega a resposta de volta para quem chamou.'},
    {t:'out', c:'for i in range(2):\n    if i == 0:\n        print("par")\n    else:\n        print("ímpar")', o:['par\nímpar','ímpar\npar','par\npar'], h:'i vale 0 e depois 1.', e:'Primeiro i vale 0 (par), depois vale 1 (ímpar). Você juntou loop e if!'},
    {t:'order', p:'Monte o programa da festa:', b:['def festa():','    print("🎉")','festa()'], mono:1, lines:1, h:'Primeiro cria a função, depois chama.', e:'Primeiro criamos a função, depois chamamos ela.'},
    {t:'mc', p:'Qual linguagem você usou nessas lições?', o:['Python 🐍','Português 🇧🇷','Minecraft ⛏️'], h:'É o nome de uma cobra 🐍', e:'Você aprendeu os fundamentos de Python! 👩‍💻'}
  ]}
]},
{ id:'net', title:'Internet e segurança', desc:'Navegar com segurança', em:'🌐', color:'#6366F1', icons:['🌐','🔐','🎓'],
  lessons:[
  { title:'Como a internet funciona',
    tips:[
      {em:'🌐', t:'Rede gigante', x:'A internet é uma rede que liga <b>bilhões</b> de computadores no mundo todo, por cabos (até no fundo do mar!) e sinais como o Wi-Fi.'},
      {em:'🗄️', t:'Servidores', x:'Os sites e vídeos ficam guardados em computadores chamados <b>servidores</b>. Quando você abre um vídeo, ele viaja do servidor até você.'},
      {em:'🔗', t:'Endereços', x:'Todo site tem um endereço, como <code>google.com</code>. O <b>navegador</b> usa esse endereço para achar o servidor certo.'}
    ],
    qs:[
    {t:'mc', p:'A internet é...', o:['Uma rede que liga computadores do mundo todo','Um único computador gigante','Um programa do celular'], h:'Pense numa rede de pescar ligando tudo.', e:'São bilhões de computadores conversando entre si!'},
    {t:'mc', p:'Onde ficam guardados os vídeos que você assiste online?', o:['Em servidores','Dentro do mouse','Numa nuvem no céu ☁️'], h:'São computadores especiais.', e:'"Nuvem" é só um apelido para os servidores! Não tem nada no céu. ☁️'},
    {t:'mc', p:'O <b>Wi-Fi</b> serve para...', o:['Conectar à internet sem fio','Carregar a bateria','Tirar fotos'], h:'Sem fio = wireless.', e:'O Wi-Fi leva a internet pelo ar até o seu aparelho.'},
    {t:'mc', p:'O que é um <b>navegador</b>?', o:['Um programa para abrir sites','Um barco','Uma peça do computador'], h:'Chrome, Safari e Firefox são exemplos.', e:'O navegador busca o site no servidor e mostra na sua tela.'},
    {t:'mc', p:'Existem cabos de internet...', o:['Até no fundo do mar 🌊','Só dentro de casa','Em lugar nenhum'], h:'Como a internet atravessa oceanos?', e:'Cabos submarinos ligam os continentes!'}
  ]},
  { title:'Segurança online',
    tips:[
      {em:'🔐', t:'Senhas fortes', x:'Uma boa senha é <b>longa e misturada</b>: letras, números e símbolos. E nunca conte sua senha para amigos!'},
      {em:'🙅', t:'Dados pessoais', x:'Não compartilhe com desconhecidos: seu endereço, escola, telefone ou fotos. Na internet, nem todo mundo é quem diz ser.'},
      {em:'🎣', t:'Golpes', x:'Mensagens tipo "Você ganhou um prêmio! Clique aqui!" quase sempre são <b>golpes</b>. Não clique!'},
      {em:'🗣️', t:'Peça ajuda', x:'Se algo te deixar desconfortável ou com medo, <b>fale com um adulto de confiança</b>. Pedir ajuda é sempre a coisa certa.'}
    ],
    qs:[
    {t:'mc', p:'Qual é a senha mais forte?', m:1, o:['Gato$Azul!2026','123456','senha'], h:'A mais longa e misturada.', e:'Letras, números e símbolos misturados deixam a senha forte. 💪'},
    {t:'mc', p:'Um desconhecido num jogo pede o seu endereço. O que fazer?', o:['Não contar e avisar um adulto','Contar, ele parece legal','Mandar uma foto da casa'], h:'Dados pessoais são só seus.', e:'Nunca passe dados pessoais para desconhecidos. E avise um adulto!'},
    {t:'mc', p:'Você pode contar sua senha para...', o:['Seus pais ou responsáveis','Seu melhor amigo','Qualquer pessoa no jogo'], h:'Só para quem cuida de você.', e:'Senha é segredo, só os adultos responsáveis por você podem saber.'},
    {t:'mc', p:'Apareceu: "Você ganhou um celular! Clique aqui!" O que é?', o:['Provavelmente um golpe','Um presente de verdade','Um jogo novo'], h:'Prêmios do nada são suspeitos...', e:'Prêmios que aparecem do nada quase sempre são golpes. Não clique! 🎣'},
    {t:'mc', p:'Algo na internet te deixou com medo. O que fazer?', o:['Contar para um adulto de confiança','Guardar segredo','Responder com raiva'], h:'Você não precisa resolver sozinha.', e:'Pedir ajuda é sempre a coisa certa. 💜'}
  ]},
  { title:'Revisão final',
    tips:[
      {em:'🎓', t:'Você aprendeu muito!', x:'Hardware, binário, algoritmos, variáveis, if, loops, funções e segurança. Agora é hora de juntar tudo!'},
      {em:'🚀', t:'E depois?', x:'Para continuar, experimente o <b>Scratch</b> (scratch.mit.edu) para criar seus próprios jogos, ou programar em Python de verdade!'}
    ],
    qs:[
    {t:'mc', p:'Qual destes é de ENTRADA?', o:['Teclado','Monitor','Caixa de som'], h:'Ele manda informação PARA o computador.', e:'O teclado manda as letras para o computador.'},
    {t:'out', c:'x = 5\nif x > 3:\n    print("Grande")\nelse:\n    print("Pequeno")', o:['Grande','Pequeno','5'], h:'5 é maior que 3?', e:'5 é maior que 3, então aparece Grande.'},
    {t:'mc', p:'Em binário, <code>100</code> vale...', o:['4','100','3'], h:'As casas valem 4, 2, 1. O 1 está na casa do 4.', e:'1 na casa do 4 = 4!'},
    {t:'out', c:'for i in range(2):\n    print("🎈")', o:['🎈\n🎈','🎈','🎈\n🎈\n🎈'], h:'range(2) repete 2 vezes.', e:'Dois balões! 🎈🎈'},
    {t:'mc', p:'Qual a melhor atitude na internet?', o:['Proteger seus dados e pedir ajuda quando precisar','Aceitar todo mundo','Clicar em todos os links'], h:'Segurança em primeiro lugar.', e:'Você é oficialmente uma pessoa que entende de computação! 🏆'}
  ]}
]}
];

