/* =========================================================
   MAIS UNIDADES (parte 3)
   ⚠️ Unidades novas entram SEMPRE no FIM (UNITS.push).
   Assim o progresso salvo de quem já usa o site não muda.
   ========================================================= */
UNITS.push(

/* ---------------- LÓGICA ---------------- */
{ id:'logic', title:'Lógica: pense como detetive', desc:'Padrões, verdadeiro ou falso, e/ou/não', em:'🔍', color:'#0284C7', icons:['🔍','⚖️','🧠'],
  lessons:[
  { title:'Padrões e sequências',
    tips:[
      {em:'🔁', t:'O que é um padrão', x:'Um <b>padrão</b> é algo que se repete de um jeito certinho. 🍎🍌🍎🍌… Depois de uma banana, vem uma maçã!'},
      {em:'🔢', t:'Sequências de números', x:'Em <b>2, 4, 6, 8</b> cada número é 2 a mais que o anterior. Descobrir a regra é o segredo para saber o próximo.'},
      {em:'🤖', t:'Computadores amam padrões', x:'Quando uma programadora vê um padrão, ela pode usar um <b>loop</b> e escrever o código uma vez só, em vez de mil vezes.'}
    ],
    qs:[
    {t:'mc', p:'Qual vem depois?<br><span class="big">🔵 🔺 🔵 🔺 🔵 ❓</span>', o:['🔺','🔵','🟩'], h:'Veja o que vem sempre depois da bolinha.', e:'O padrão é bolinha, triângulo, bolinha, triângulo…'},
    {t:'mc', p:'Qual número vem depois?<br><b class="big">5, 10, 15, 20, ?</b>', o:['25','21','30'], h:'Quanto aumenta de um para o outro?', e:'A regra é somar 5. 20 + 5 = 25.'},
    {t:'mc', p:'Qual número vem depois?<br><b class="big">20, 17, 14, 11, ?</b>', o:['8','9','10'], h:'Os números estão diminuindo…', e:'A regra é tirar 3. 11 - 3 = 8.'},
    {t:'mc', p:'Qual número vem depois?<br><b class="big">1, 2, 4, 8, ?</b>', o:['16','10','12'], h:'Não é somar sempre o mesmo. Tente multiplicar!', e:'Cada número é o dobro do anterior: 8 × 2 = 16.'},
    {t:'mc', p:'Qual vem depois?<br><span class="big">🐱 🐱 🐶 🐱 🐱 🐶 🐱 ❓</span>', o:['🐱','🐶','🐭'], h:'O pedaço que se repete tem 3 bichinhos.', e:'O padrão é gato, gato, cachorro. Depois do primeiro gato vem outro gato!'},
    {t:'mc', p:'Por que padrões ajudam a programar?', o:['Dá para repetir com um loop em vez de escrever tudo','Deixam o computador mais colorido','Não ajudam em nada'], h:'Lembra da unidade de repetição?', e:'Padrão + loop = código curtinho que faz muita coisa!'}
  ]},
  { title:'Verdadeiro ou falso',
    tips:[
      {em:'⚖️', t:'True e False', x:'Para o computador, toda pergunta de sim ou não vira <b>True</b> (verdadeiro) ou <b>False</b> (falso).'},
      {em:'🆚', t:'Comparando', x:'<code>&gt;</code> é maior que, <code>&lt;</code> é menor que, <code>==</code> é igual a, <code>!=</code> é diferente de.', c:'print(5 > 3)   # True\nprint(2 == 7)  # False'},
      {em:'🧐', t:'Um = ou dois ==?', x:'<code>=</code> <b>guarda</b> algo na caixinha. <code>==</code> <b>pergunta</b> se é igual. São coisas bem diferentes!'}
    ],
    qs:[
    {t:'out', c:'print(10 > 3)', o:['True','False'], h:'10 é maior que 3?', e:'Sim! Então o computador responde True.'},
    {t:'out', c:'print(4 == 5)', o:['False','True'], h:'== pergunta se é igual.', e:'4 não é igual a 5, então é False.'},
    {t:'out', c:'idade = 9\nprint(idade < 12)', o:['True','False','9'], h:'Quanto vale idade?', e:'idade vale 9, e 9 é menor que 12: True.'},
    {t:'mc', p:'Qual sinal pergunta "é diferente?"', o:['!=','==','='], h:'Tem um ponto de exclamação, que parece dizer "não".', e:'<code>!=</code> quer dizer "diferente de".'},
    {t:'fill', p:'Complete para perguntar se cor é igual a "azul":', c:'if cor ___ "azul":\n    print("Que lindo!")', o:['==','=','!='], h:'Para comparar usamos dois sinais.', e:'<code>==</code> compara. Um <code>=</code> só serviria para guardar.'},
    {t:'out', c:'print(7 >= 7)', o:['True','False'], h:'>= quer dizer maior OU igual.', e:'7 não é maior que 7, mas é igual! Então é True.'}
  ]},
  { title:'E, ou, não',
    tips:[
      {em:'🤝', t:'and (e)', x:'Com <b>and</b>, as duas coisas precisam ser verdade. "Vou ao parque se fizer sol <b>e</b> eu tiver tempo."', c:'print(True and False)  # False'},
      {em:'🎈', t:'or (ou)', x:'Com <b>or</b>, basta uma ser verdade. "Fico feliz se ganhar bolo <b>ou</b> sorvete."', c:'print(True or False)  # True'},
      {em:'🙃', t:'not (não)', x:'<b>not</b> inverte: o que era True vira False, e o que era False vira True.', c:'print(not True)  # False'}
    ],
    qs:[
    {t:'out', c:'print(True and True)', o:['True','False'], h:'As duas partes são verdade?', e:'Com and, se as duas são True, o resultado é True.'},
    {t:'out', c:'print(True and False)', o:['False','True'], h:'and precisa das duas.', e:'Uma delas é False, então tudo vira False.'},
    {t:'out', c:'print(False or True)', o:['True','False'], h:'or precisa de pelo menos uma.', e:'Uma é True, e para o or isso basta!'},
    {t:'out', c:'print(not False)', o:['True','False'], h:'not inverte.', e:'O contrário de False é True.'},
    {t:'out', c:'sol = True\ntempo = False\nprint(sol and tempo)', o:['False','True'], h:'Tem sol, mas tem tempo?', e:'Sem tempo, nada de parque: False.'},
    {t:'mc', p:'Você só pode jogar se terminou a lição <b>e</b> arrumou o quarto. Qual palavra usar?', o:['and','or','not'], h:'As duas coisas precisam acontecer.', e:'Quando as duas condições são necessárias, usamos <b>and</b>.'}
  ]}
]},

/* ---------------- CAÇADORAS DE BUGS ---------------- */
{ id:'debug', title:'Caçadoras de bugs', desc:'Encontrar e consertar erros no código', em:'🐞', color:'#DC2626', icons:['🔎','🩹','🧯'],
  lessons:[
  { title:'Bugs de digitação',
    tips:[
      {em:'🤖', t:'O computador não adivinha', x:'Se você escrever uma letra errada, o computador não entende. Ele segue o código <b>exatamente</b> como está escrito.'},
      {em:'🔗', t:'Abriu, fechou', x:'Toda aspa <code>"</code> e todo parêntese <code>(</code> que abre precisa <b>fechar</b>.', c:'print("Oi")   # certo\nprint("Oi)    # bug!'},
      {em:'🔠', t:'Maiúsculas importam', x:'Para o Python, <code>print</code> e <code>Print</code> são palavras diferentes. Só a primeira funciona.'}
    ],
    qs:[
    {t:'fill', p:'Conserte o bug:', c:'print("Bom dia___)', o:['"',')','('], h:'O texto abriu aspas…', e:'Faltava fechar as aspas do texto.'},
    {t:'fill', p:'Conserte o bug:', c:'print("Tchau"___', o:[')','(','"'], h:'Tem um parêntese aberto sozinho.', e:'Todo <code>(</code> precisa do seu <code>)</code>.'},
    {t:'mc', p:'Qual linha <b>funciona</b>?', o:['print("Oi")','Print("Oi")','print("Oi)'], m:1, h:'Confira letras e aspas.', e:'Letra minúscula, aspas fechadas e parênteses fechados. Perfeito!'},
    {t:'mc', p:'Por que esse código dá erro?', c:'cor = "rosa"\nprint(cro)', o:['O nome da variável está escrito errado','Rosa não é uma cor','Falta um print'], h:'Compare cor e cro.', e:'A caixinha se chama <code>cor</code>, não <code>cro</code>.'},
    {t:'mc', p:'O que é um <b>bug</b>?', o:['Um erro no programa','Um tipo de vírus','Um inseto que mora no teclado'], h:'Lembra da história da mariposa?', e:'Bug é um erro no código. Encontrar e consertar se chama <b>depurar</b>.'},
    {t:'mc', p:'Achou um bug. O que uma boa programadora faz?', o:['Lê o código com calma, conserta e testa de novo','Desiste','Apaga tudo'], h:'Errar faz parte!', e:'Toda programadora encontra bugs todos os dias. O segredo é ter paciência.'}
  ]},
  { title:'Dois-pontos e espaços',
    tips:[
      {em:'➗', t:'Os dois-pontos', x:'Linhas com <code>if</code>, <code>else</code>, <code>for</code>, <code>while</code> e <code>def</code> terminam com <b>:</b> (dois-pontos).'},
      {em:'↔️', t:'Indentação', x:'O que fica <b>dentro</b> de um if ou de um loop precisa de espaços na frente. Isso se chama <b>indentação</b>.', c:'for i in range(2):\n    print("dentro")\nprint("fora")'},
      {em:'⚠️', t:'Quando esquece', x:'Sem os espaços, o Python mostra um <b>IndentationError</b>. É ele avisando: "não sei o que fica dentro!"'}
    ],
    qs:[
    {t:'fill', p:'Conserte o bug:', c:'if 5 > 2___\n    print("Cinco ganhou")', o:[':',';','.'], h:'O if termina com um sinal especial.', e:'Depois do if vem sempre <code>:</code>.'},
    {t:'fill', p:'Conserte o bug:', c:'def acenar()___\n    print("👋")', o:[':','!','.'], h:'Toda função começa com def e termina a linha com…', e:'Linhas de def também terminam com dois-pontos.'},
    {t:'mc', p:'Por que esse código dá erro?', c:'for i in range(3):\nprint("Oi")', o:['O print precisa de espaços na frente','Falta o número 3','Falta fechar aspas'], h:'O print está dentro ou fora do loop?', e:'Para ficar dentro do loop, o print precisa de indentação.'},
    {t:'out', p:'Quantas vezes aparece "Fim"?', c:'for i in range(3):\n    print("Oi")\nprint("Fim")', o:['1','3','4'], h:'O "Fim" tem espaços na frente?', e:'O print("Fim") está fora do loop, então roda uma vez só, no final.'},
    {t:'order', p:'Monte o código certinho:', b:['if chovendo:','    print("Leve guarda-chuva ☂️")'], mono:1, lines:1, h:'Primeiro a pergunta, depois o que fazer.', e:'O if termina com : e o print vai indentado.'},
    {t:'mc', p:'O que é indentação?', o:['Os espaços no começo da linha','Um tipo de número','O nome de uma variável'], h:'Pense nos espaços.', e:'Indentação mostra o que fica dentro de cada bloco.'}
  ]},
  { title:'Lendo mensagens de erro',
    tips:[
      {em:'📍', t:'O erro dá pistas', x:'Quando algo dá errado, o Python mostra uma mensagem dizendo <b>em qual linha</b> está o problema. É um mapa do tesouro!'},
      {em:'🏷️', t:'Os tipos de erro', x:'<b>SyntaxError</b>: algo escrito errado. <b>NameError</b>: um nome que não existe. <b>TypeError</b>: misturou coisas que não combinam, tipo texto + número.'},
      {em:'🩹', t:'Texto + número', x:'Para juntar texto com número, transforme o número em texto com <code>str()</code>.', c:'idade = 10\nprint("Tenho " + str(idade))'}
    ],
    qs:[
    {t:'mc', p:'Que erro aparece se você usar uma variável que não existe?', o:['NameError','SyntaxError','TypeError'], h:'Name quer dizer nome.', e:'NameError: o Python não encontrou esse nome.'},
    {t:'mc', p:'Esqueceu de fechar um parêntese. Que erro aparece?', o:['SyntaxError','NameError','TypeError'], h:'Syntax é o jeito certo de escrever.', e:'SyntaxError avisa que algo foi escrito do jeito errado.'},
    {t:'mc', p:'Qual erro esse código dá?', c:'print("Tenho " + 10)', o:['TypeError','NameError','Nenhum'], h:'Texto + número combina?', e:'Não dá para somar texto com número. Isso é um TypeError.'},
    {t:'fill', p:'Complete para consertar:', c:'pontos = 50\nprint("Fiz " + ___(pontos) + " pontos")', o:['str','int','len'], h:'Transforme o número em texto.', e:'<code>str(pontos)</code> vira "50", e aí o + consegue juntar.'},
    {t:'mc', p:'A mensagem de erro diz <b>line 3</b>. O que isso quer dizer?', o:['O problema está na linha 3','Tem 3 erros','Precisa esperar 3 segundos'], h:'Line quer dizer linha.', e:'A mensagem aponta a linha. Comece procurando por ali!'},
    {t:'out', c:'idade = 8\nprint("Tenho " + str(idade) + " anos")', o:['Tenho 8 anos','Tenho idade anos','Erro'], h:'str() transformou o 8 em texto.', e:'Com str(), tudo vira texto e o + junta: Tenho 8 anos.'}
  ]}
]},

/* ---------------- MEU PRIMEIRO JOGO ---------------- */
{ id:'game', title:'Meu primeiro jogo', desc:'Sorteios, perguntas e um jogo de adivinhar', em:'🎲', color:'#9333EA', icons:['🎲','⌨️','🏆'],
  lessons:[
  { title:'Sorteando com random',
    tips:[
      {em:'📦', t:'Importando ferramentas', x:'O Python tem caixas de ferramentas extras. Para usar a de sortear, escrevemos <code>import random</code> no começo.'},
      {em:'🎲', t:'Rolando um dado', x:'<code>random.randint(1, 6)</code> sorteia um número inteiro de 1 até 6, igualzinho a um dado.', c:'import random\ndado = random.randint(1, 6)\nprint(dado)'},
      {em:'🎁', t:'Sorteando da lista', x:'<code>random.choice(lista)</code> escolhe um item qualquer da lista.', c:'import random\nlanches = ["pizza", "fruta", "pão"]\nprint(random.choice(lanches))'}
    ],
    qs:[
    {t:'mc', p:'O que escrevemos para usar as ferramentas de sorteio?', o:['import random','print random','sortear()'], m:1, h:'Import quer dizer trazer para dentro.', e:'<code>import random</code> traz a caixa de ferramentas de sorteio.'},
    {t:'mc', p:'Qual número <b>pode</b> aparecer?', c:'import random\nprint(random.randint(1, 6))', o:['4','0','7'], h:'De 1 até 6, contando os dois.', e:'randint(1, 6) sorteia 1, 2, 3, 4, 5 ou 6.'},
    {t:'mc', p:'Qual número <b>nunca</b> aparece?', c:'import random\nprint(random.randint(1, 10))', o:['11','1','10'], h:'O sorteio vai de 1 até 10.', e:'O 1 e o 10 podem sair, mas 11 está fora!'},
    {t:'fill', p:'Complete para sortear um bichinho da lista:', c:'import random\nbichos = ["gato", "pato", "sapo"]\nprint(random.___(bichos))', o:['choice','randint','print'], h:'Choice quer dizer escolha.', e:'<code>random.choice</code> escolhe um item da lista.'},
    {t:'mc', p:'Por que jogos usam sorteios?', o:['Para cada partida ser diferente','Para o jogo ficar mais lento','Para gastar bateria'], h:'Imagine um jogo sempre igualzinho…', e:'O sorteio deixa o jogo surpreendente: cartas, dados e inimigos mudam sempre!'},
    {t:'fill', p:'Complete para sortear de 1 a 100:', c:'import random\nnumero = random.randint(1, ___)', o:['100','99','10'], h:'Qual é o último número?', e:'randint(1, 100) inclui o 100.'}
  ]},
  { title:'Conversando com input',
    tips:[
      {em:'⌨️', t:'Fazendo perguntas', x:'<code>input()</code> mostra uma pergunta e <b>espera a pessoa digitar</b>. O que ela digitar fica guardado numa variável.', c:'nome = input("Qual é o seu nome? ")\nprint("Oi, " + nome)'},
      {em:'🔤', t:'Tudo vira texto', x:'O que vem do input é sempre <b>texto</b>, mesmo que a pessoa digite um número.'},
      {em:'🔢', t:'Texto para número', x:'Para fazer contas, transforme em número com <code>int()</code>.', c:'idade = int(input("Idade? "))\nprint(idade + 1)'}
    ],
    qs:[
    {t:'mc', p:'O que o <code>input()</code> faz?', o:['Faz uma pergunta e espera a resposta','Mostra uma imagem','Desliga o computador'], h:'In = para dentro.', e:'input traz a resposta da pessoa para dentro do programa.'},
    {t:'out', p:'Se a pessoa digitar <b>Lia</b>, o que aparece?', c:'nome = input("Nome? ")\nprint("Oi, " + nome + "!")', o:['Oi, Lia!','Oi, nome!','Lia'], h:'A caixinha nome guarda o que foi digitado.', e:'nome guarda "Lia", então aparece: Oi, Lia!'},
    {t:'mc', p:'A pessoa digitou 7 no input. Para o Python, isso é…', o:['Texto','Número','Uma lista'], h:'Lembra da dica?', e:'Tudo que vem do input é texto. Por isso usamos int().'},
    {t:'fill', p:'Complete para transformar a resposta em número:', c:'anos = ___(input("Quantos anos? "))', o:['int','str','len'], h:'int vem de inteiro.', e:'<code>int()</code> transforma "9" em 9, e aí dá para fazer contas.'},
    {t:'out', p:'Se a pessoa digitar <b>9</b>, o que aparece?', c:'idade = int(input("Idade? "))\nprint(idade + 1)', o:['10','91','9 + 1'], h:'Com int(), virou número de verdade.', e:'9 + 1 = 10. Sem o int(), daria erro!'},
    {t:'order', p:'Monte um programa que pergunta a cor favorita:', b:['cor = input("Cor favorita? ")','print("Eu também amo " + cor)'], mono:1, lines:1, h:'Primeiro pergunta, depois responde.', e:'Primeiro guardamos a resposta, depois usamos!'}
  ]},
  { title:'Jogo de adivinhar',
    tips:[
      {em:'🧩', t:'Juntando tudo', x:'Um jogo usa tudo que você aprendeu: <b>variáveis</b>, <b>random</b>, <b>input</b>, <b>if</b> e <b>loops</b>!'},
      {em:'🤫', t:'O número secreto', x:'O computador sorteia um segredo, a jogadora chuta e o if diz se acertou.', c:'import random\nsegredo = random.randint(1, 10)\nchute = int(input("Chute: "))\nif chute == segredo:\n    print("Acertou! 🎉")\nelse:\n    print("Era " + str(segredo))'},
      {em:'🔁', t:'Mais chances', x:'Com um <code>while</code>, o jogo continua até ela acertar. Com <code>&gt;</code> e <code>&lt;</code> dá para dar dicas: "é maior!" ou "é menor!".'}
    ],
    qs:[
    {t:'mc', p:'Num jogo de adivinhar, quem escolhe o número secreto?', o:['O computador, com random','A jogadora','Ninguém'], h:'Se a jogadora escolhesse, já saberia!', e:'O random sorteia, assim ninguém sabe o segredo.'},
    {t:'fill', p:'Complete para ver se ela acertou:', c:'if chute ___ segredo:\n    print("Acertou! 🎉")', o:['==','=','+'], h:'Estamos comparando.', e:'<code>==</code> pergunta se o chute é igual ao segredo.'},
    {t:'out', p:'O segredo é 7 e ela chutou 4. O que aparece?', c:'segredo = 7\nchute = 4\nif chute < segredo:\n    print("É maior!")\nelse:\n    print("É menor!")', o:['É maior!','É menor!','Acertou!'], h:'4 é menor que 7?', e:'4 < 7 é True, então a dica é: o segredo é maior!'},
    {t:'order', p:'Monte o começo do jogo:', b:['import random','segredo = random.randint(1, 10)','chute = int(input("Chute: "))'], mono:1, lines:1, h:'Primeiro as ferramentas, depois o sorteio, depois a pergunta.', e:'Importar, sortear, perguntar. A ordem importa!'},
    {t:'mc', p:'Para dar várias chances até ela acertar, usamos…', o:['Um loop while','Só um print','Uma variável nova'], h:'Repetir enquanto não acertar…', e:'<code>while chute != segredo:</code> repete até acertar.'},
    {t:'out', c:'tentativas = 0\ntentativas = tentativas + 1\ntentativas = tentativas + 1\nprint("Você tentou " + str(tentativas) + " vezes")', o:['Você tentou 2 vezes','Você tentou 1 vezes','Você tentou 0 vezes'], h:'Conte quantas vezes somou 1.', e:'Somou 1 duas vezes: 0 → 1 → 2. Jogos usam contadores assim para mostrar a pontuação!'}
  ]}
]},

/* ---------------- CRIANDO SITES ---------------- */
{ id:'web', title:'Criando sites', desc:'HTML, CSS e JavaScript', em:'🎨', color:'#EA580C', icons:['🧱','🎨','⚡'],
  lessons:[
  { title:'HTML: os tijolos',
    tips:[
      {em:'🧱', t:'O esqueleto do site', x:'Todo site é feito com <b>HTML</b>. Ele diz <b>o que tem</b> na página: títulos, textos, imagens e botões.'},
      {em:'🏷️', t:'Etiquetas (tags)', x:'HTML usa etiquetas entre <code>&lt; &gt;</code>. Quase toda etiqueta <b>abre</b> e <b>fecha</b>: a de fechar tem uma barra <code>/</code>.', c:'<h1>Meu site</h1>\n<p>Eu adoro gatos!</p>'},
      {em:'🖼️', t:'Imagens e links', x:'<code>&lt;img&gt;</code> mostra uma imagem e <code>&lt;a&gt;</code> cria um link para outra página.'}
    ],
    qs:[
    {t:'mc', p:'Para que serve o HTML?', o:['Dizer o que tem na página','Deixar a página colorida','Ligar o computador'], h:'Pense no esqueleto.', e:'HTML monta a estrutura: títulos, textos, imagens.'},
    {t:'mc', p:'Qual etiqueta é para um <b>título grande</b>?', o:['<h1>','<p>','<img>'], m:1, h:'h de heading, que quer dizer título.', e:'<code>&lt;h1&gt;</code> é o maior título da página.'},
    {t:'fill', p:'Complete para fechar a etiqueta:', c:'<p>Oi, mundo!___', o:['</p>','<p>','<p/>'], h:'A de fechar tem uma barra.', e:'<code>&lt;/p&gt;</code> fecha o parágrafo.'},
    {t:'mc', p:'Qual etiqueta mostra uma <b>imagem</b>?', o:['<img>','<h1>','<p>'], m:1, h:'img vem de image.', e:'<code>&lt;img&gt;</code> coloca imagens na página.'},
    {t:'order', p:'Monte um pedacinho de página:', b:['<h1>','Meu gato','</h1>'], mono:1, h:'Abre, escreve, fecha.', e:'Abre a etiqueta, coloca o conteúdo e fecha.'},
    {t:'mc', p:'O que a etiqueta <code>&lt;a&gt;</code> faz?', o:['Cria um link','Aumenta a letra','Toca música'], h:'É clicando nela que vamos para outras páginas.', e:'Links ligam as páginas da internet como uma teia!'}
  ]},
  { title:'CSS: as roupas',
    tips:[
      {em:'👗', t:'O estilo do site', x:'Se o HTML é o esqueleto, o <b>CSS</b> é a roupa: diz a <b>cor</b>, o <b>tamanho</b> e onde cada coisa fica.'},
      {em:'🎨', t:'Propriedade e valor', x:'No CSS escrevemos <b>propriedade: valor;</b>. Por exemplo, letras roxas:', c:'h1 {\n  color: purple;\n}'},
      {em:'📏', t:'Mais estilos', x:'<code>background</code> muda a cor do fundo, <code>font-size</code> o tamanho da letra e <code>border-radius</code> deixa os cantos redondinhos.'}
    ],
    qs:[
    {t:'mc', p:'O CSS serve para…', o:['Deixar a página bonita: cores e tamanhos','Escrever os textos','Fazer contas'], h:'Pense na roupa do site.', e:'CSS cuida da aparência.'},
    {t:'fill', p:'Complete para deixar o título <b>azul</b>:', c:'h1 {\n  ___: blue;\n}', o:['color','size','print'], h:'Color quer dizer cor.', e:'<code>color: blue;</code> pinta o texto de azul.'},
    {t:'mc', p:'Qual propriedade muda a <b>cor do fundo</b>?', o:['background','color','font-size'], m:1, h:'Fundo em inglês é background.', e:'<code>background</code> pinta o fundo.'},
    {t:'mc', p:'Qual propriedade deixa os cantos <b>redondinhos</b>?', o:['border-radius','font-size','color'], m:1, h:'Radius é raio, como de um círculo.', e:'Os botões deste app usam border-radius!'},
    {t:'mc', p:'Qual sinal separa uma regra da outra?<br><code>color: red</code> ___ <code>font-size: 20px;</code>', o:['O ponto e vírgula ;','Os parênteses ( )','As aspas " "'], h:'Ele aparece no fim de cada linha de CSS.', e:'O <code>;</code> separa as regras. Na última ele é opcional, mas é bom costume colocar sempre.'},
    {t:'mc', p:'HTML é o esqueleto e CSS é…', o:['A roupa','O cérebro','O teclado'], h:'Releia a primeira dica.', e:'E o JavaScript, que vem na próxima lição, são os movimentos!'}
  ]},
  { title:'JavaScript: os movimentos',
    tips:[
      {em:'⚡', t:'Dando vida', x:'O <b>JavaScript</b> faz a página <b>reagir</b>: quando você clica num botão e algo acontece, é ele trabalhando.'},
      {em:'💬', t:'Um alerta', x:'<code>alert("Oi!")</code> mostra uma janelinha com uma mensagem. É o print do navegador!', c:'alert("Bem-vinda ao meu site!")'},
      {em:'👆', t:'Ao clicar', x:'Podemos mandar o JavaScript agir quando alguém clica num botão. Os botões deste app funcionam assim!', c:'<button onclick="alert(\'Oba!\')">Clique</button>'}
    ],
    qs:[
    {t:'mc', p:'Qual linguagem faz a página reagir aos cliques?', o:['JavaScript','HTML','CSS'], h:'É a dos movimentos.', e:'HTML = o que tem, CSS = aparência, JavaScript = ação!'},
    {t:'mc', p:'O que <code>alert("Oi!")</code> faz?', o:['Mostra uma janelinha com Oi!','Pinta a tela de vermelho','Fecha o site'], h:'Alerta é um aviso.', e:'alert mostra um aviso na tela.'},
    {t:'fill', p:'Complete para mostrar um aviso:', c:'___("Você ganhou uma estrela! ⭐")', o:['alert','print','color'], h:'No navegador, o aviso é…', e:'<code>alert</code> é o aviso do JavaScript.'},
    {t:'mc', p:'Este app (o CodeKids) foi feito com…', o:['HTML, CSS e JavaScript','Só Python','Massinha de modelar'], h:'É um site!', e:'Todo site usa os três juntos. Você está aprendendo como este app foi feito!'},
    {t:'mc', p:'O que é um <b>clique</b> para o JavaScript?', o:['Um evento que pode disparar uma ação','Um erro','Uma cor'], h:'Algo que acontece na página…', e:'Cliques, toques e teclas são <b>eventos</b>. O JavaScript escuta e responde!'},
    {t:'order', p:'Coloque as linguagens na ordem em que montamos um site:', b:['HTML: o que tem','CSS: a aparência','JavaScript: as ações'], h:'Primeiro o esqueleto.', e:'Esqueleto, roupa e movimento. Assim nasce um site!'}
  ]}
]},

/* ---------------- ROBÔS E SENSORES ---------------- */
{ id:'robo', title:'Robôs e sensores', desc:'Como as máquinas sentem e agem', em:'🦾', color:'#475569', icons:['🤖','📡','💡'],
  lessons:[
  { title:'O que é um robô',
    tips:[
      {em:'🤖', t:'Robô de verdade', x:'Um robô é uma máquina que <b>sente</b> o mundo, <b>pensa</b> com um programa e <b>age</b> sozinha.'},
      {em:'🧩', t:'As três partes', x:'<b>Sensores</b> são os sentidos. O <b>processador</b> é o cérebro. Os <b>atuadores</b> (motores, luzes, alto-falantes) fazem as ações.'},
      {em:'🏠', t:'Robôs por aí', x:'Aspirador robô, braços de fábrica, robôs que exploram Marte e até portas automáticas usam essa ideia!'}
    ],
    qs:[
    {t:'mc', p:'O que um robô precisa para funcionar sozinho?', o:['Sensores, um programa e atuadores','Só uma bateria','Só rodinhas'], h:'Sentir, pensar e agir.', e:'Sem programa, o robô não sabe o que fazer!'},
    {t:'mc', p:'Os <b>sensores</b> do robô são como…', o:['Os nossos sentidos','As nossas roupas','A nossa comida'], h:'Ver, ouvir, sentir…', e:'Sensores captam luz, som, toque e distância.'},
    {t:'mc', p:'Qual destes é um <b>atuador</b>?', o:['Um motor que gira a roda','Uma câmera','Um sensor de luz'], h:'Atuador faz uma ação.', e:'Motores, luzes e alto-falantes são atuadores: eles agem no mundo.'},
    {t:'mc', p:'Qual destes é um robô?', o:['Aspirador que desvia dos móveis sozinho','Uma vassoura','Um lápis'], h:'Qual deles sente e age sozinho?', e:'O aspirador robô usa sensores para não bater nos móveis.'},
    {t:'order', p:'Coloque na ordem o que o robô faz:', b:['Sentir 📡','Pensar 🧠','Agir 🦾'], h:'Primeiro ele precisa perceber o mundo.', e:'Sentir, pensar, agir. E repete isso o tempo todo!'},
    {t:'mc', p:'Quem diz ao robô o que fazer?', o:['O programa que alguém escreveu','O próprio robô inventa','Ninguém'], h:'Você está aprendendo a fazer isso!', e:'Programadoras escrevem as instruções que o robô segue.'}
  ]},
  { title:'Sensores: os sentidos',
    tips:[
      {em:'🦇', t:'Sensor de distância', x:'Alguns robôs mandam um som bem fininho e medem quanto tempo o eco demora para voltar, como os <b>morcegos</b>. Assim sabem se tem algo perto.'},
      {em:'☀️', t:'Luz, calor e toque', x:'Sensor de <b>luz</b> sabe se está claro, sensor de <b>temperatura</b> sabe se está quente e sensor de <b>toque</b> sabe se algo encostou.'},
      {em:'🔢', t:'Sensores dão números', x:'O sensor entrega um <b>número</b> para o programa. Por exemplo, distância = 12 quer dizer 12 centímetros.', c:'distancia = 12\nif distancia < 10:\n    print("Cuidado!")'}
    ],
    qs:[
    {t:'mc', p:'Qual sensor ajuda o robô a não bater na parede?', o:['Sensor de distância','Sensor de temperatura','Sensor de cheiro'], h:'Ele mede o quão longe as coisas estão.', e:'O sensor de distância avisa quando algo está perto.'},
    {t:'mc', p:'A luz do poste acende sozinha à noite. Que sensor ela usa?', o:['Sensor de luz','Sensor de toque','Microfone'], h:'Ela percebe quando fica escuro.', e:'Quando o sensor de luz percebe que escureceu, a lâmpada acende.'},
    {t:'mc', p:'Que animal usa eco para "enxergar", como alguns sensores?', o:['Morcego 🦇','Gato 🐱','Peixe 🐟'], h:'Ele voa à noite.', e:'Morcegos fazem sons e escutam o eco para saber onde estão as coisas.'},
    {t:'out', c:'distancia = 5\nif distancia < 10:\n    print("Pare!")\nelse:\n    print("Siga!")', o:['Pare!','Siga!'], h:'5 é menor que 10?', e:'5 < 10 é True: o robô para antes de bater!'},
    {t:'out', c:'temperatura = 30\nif temperatura > 25:\n    print("Ligar ventilador")\nelse:\n    print("Tudo certo")', o:['Ligar ventilador','Tudo certo'], h:'30 é maior que 25?', e:'Está quente, então o robô liga o ventilador.'},
    {t:'mc', p:'O sensor de distância mede 50. Isso é…', o:['Um número que o programa usa para decidir','Uma cor','Um erro'], h:'Releia a última dica.', e:'Sensores transformam o mundo em números para o programa decidir.'}
  ]},
  { title:'Programando um robô',
    tips:[
      {em:'🔁', t:'O loop do robô', x:'Robôs ficam num loop que nunca acaba: <b>sentir, pensar, agir</b>, de novo e de novo.', c:'while True:\n    # sentir\n    # pensar\n    # agir'},
      {em:'🎮', t:'Comandos do robô', x:'Imagine que nosso robô já conhece os comandos <code>andar()</code>, <code>parar()</code> e <code>girar()</code>. Eles são funções!'},
      {em:'💡', t:'Piscando um LED', x:'Um LED é uma luzinha. Ligar, esperar, desligar e esperar dentro de um loop faz ele piscar!', c:'while True:\n    ligar_led()\n    esperar(1)\n    desligar_led()\n    esperar(1)'}
    ],
    qs:[
    {t:'mc', p:'Por que robôs usam <code>while True</code>?', o:['Para ficar sentindo e agindo sem parar','Para desligar mais rápido','Para fazer uma conta só'], h:'True é sempre verdade…', e:'Com while True, o loop nunca acaba, e o robô fica sempre atento.'},
    {t:'fill', p:'Complete: se tiver algo perto, o robô deve…', c:'if distancia < 10:\n    ___()\nelse:\n    andar()', o:['parar','andar','pular'], h:'Algo perto = perigo de bater.', e:'Perto demais? Melhor parar!'},
    {t:'order', p:'Monte o código para o LED piscar:', b:['while True:','    ligar_led()','    esperar(1)','    desligar_led()','    esperar(1)'], mono:1, lines:1, h:'Liga, espera, desliga, espera.', e:'Tudo dentro do loop, então o LED pisca para sempre! 💡'},
    {t:'mc', p:'O robô deve desviar se encontrar uma parede. O que ele precisa?', o:['Um sensor e um if','Só uma luz','Mais rodas'], h:'Sentir e decidir…', e:'O sensor vê a parede e o if decide desviar.'},
    {t:'out', p:'O que o robô faz?', c:'luz = 2\nif luz < 5:\n    print("Acender farol 🔦")\nelse:\n    print("Farol apagado")', o:['Acender farol 🔦','Farol apagado'], h:'2 é menor que 5?', e:'Pouca luz, então o robô acende o farol.'},
    {t:'mc', p:'Quantas vezes o LED pisca?', c:'for i in range(3):\n    ligar_led()\n    esperar(1)\n    desligar_led()\n    esperar(1)', o:['3','1','Para sempre'], h:'Olhe o número do range.', e:'Com for e range(3), pisca 3 vezes. Com while True, piscaria para sempre!'}
  ]}
]}

);
