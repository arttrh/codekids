/* =========================================================
   MAIS CONTEÚDO
   (lições e unidades novas + perguntas e dicas extras,
    juntadas no UNITS logo abaixo)
   ========================================================= */
const NEW_LESSONS = {
  pc: { icon:'🔌', lesson:{ title:'Outras peças importantes',
    tips:[
      {em:'🟩', t:'Placa-mãe', x:'A <b>placa-mãe</b> é a placa principal. Todas as peças se encaixam nela e conversam por ela, como as ruas de uma cidade.'},
      {em:'🎮', t:'Placa de vídeo (GPU)', x:'A <b>GPU</b> é especialista em desenhar imagens. Jogos com gráficos bonitos precisam de uma GPU forte. Ela também é usada para treinar inteligências artificiais!'},
      {em:'🔋', t:'Energia', x:'A <b>fonte</b> leva a energia da tomada para as peças. No celular e no notebook, quem faz isso é a <b>bateria</b>.'},
      {em:'📡', t:'Sensores', x:'O celular tem vários <b>sensores</b>: um que percebe quando você gira a tela, o <b>GPS</b> que sabe onde você está, e o leitor de digital.'}
    ],
    qs:[
    {t:'mc', p:'Qual peça liga todas as outras?', o:['Placa-mãe','Mouse','Monitor'], h:'Todas as peças se encaixam nela.', e:'A placa-mãe é como a cidade onde todas as peças moram e conversam.'},
    {t:'mc', p:'Qual peça é especialista em desenhar os gráficos dos jogos?', o:['Placa de vídeo (GPU)','Teclado','Fonte'], h:'G de gráficos.', e:'GPU = Unidade de Processamento Gráfico. 🎮'},
    {t:'mc', p:'No celular, quem dá energia para as peças?', o:['A bateria','A tela','A câmera'], h:'É ela que você carrega na tomada.', e:'A bateria guarda energia para o celular funcionar longe da tomada.'},
    {t:'mc', p:'Como o celular sabe que você girou a tela?', o:['Por um sensor de movimento','Ele adivinha','Pela câmera'], h:'Tem uma pecinha que sente o movimento.', e:'Esse sensor se chama acelerômetro. É ele que faz a tela girar!'},
    {t:'mc', p:'O GPS serve para...', o:['Saber onde você está no mapa','Tirar fotos','Tocar música'], h:'Pense nos aplicativos de mapa.', e:'O GPS conversa com satélites no espaço para descobrir onde você está! 🛰️'},
    {t:'order', p:'Coloque o caminho da energia na ordem:', b:['Tomada 🔌','Fonte','Placa-mãe','Processador'], h:'A energia sai da parede...', e:'A energia vem da tomada, passa pela fonte, pela placa-mãe e chega em cada peça.'}
  ]}},
  dentro: { icon:'🎨', lesson:{ title:'Pixels e cores',
    tips:[
      {em:'🔲', t:'Pixels', x:'Toda imagem na tela é feita de quadradinhos minúsculos chamados <b>pixels</b>. Uma tela de celular tem milhões deles!'},
      {em:'🎨', t:'RGB', x:'Cada pixel mistura 3 luzes: <b>vermelho (R)</b>, <b>verde (G)</b> e <b>azul (B)</b>. Misturando as três, dá para fazer qualquer cor!'},
      {em:'⚪', t:'Branco e preto', x:'Todas as luzes no máximo = <b>branco</b>. Todas apagadas = <b>preto</b>. E vermelho + verde = <b>amarelo</b>!'}
    ],
    qs:[
    {t:'mc', p:'As imagens na tela são feitas de...', o:['Pixels','Tinta','Papel'], h:'Quadradinhos minúsculos.', e:'Olhe uma tela bem de perto com uma lupa e você vai ver os pixels!'},
    {t:'mc', p:'RGB quer dizer...', o:['Vermelho, verde e azul','Rosa, guarda e bola','Redondo, grande e bonito'], h:'Red, Green e Blue, em inglês.', e:'Com essas 3 luzes a tela faz milhões de cores.'},
    {t:'mc', p:'Todas as luzes do pixel no máximo formam...', o:['Branco','Preto','Marrom'], h:'Luz misturada fica mais clara.', e:'Com luz é diferente de tinta: misturar tudo dá branco!'},
    {t:'mc', p:'Todas as luzes apagadas formam...', o:['Preto','Branco','Azul'], h:'Sem luz nenhuma...', e:'Pixel apagado = preto. 🌑'},
    {t:'mc', p:'Vermelho + verde, em luz, dá...', o:['Amarelo','Roxo','Cinza'], h:'É a cor do sol ☀️', e:'Na luz, vermelho + verde = amarelo. Surpreendente, né?'},
    {t:'mc', p:'Uma foto com MAIS pixels...', o:['Tem mais detalhes','Fica mais escura','Fica menor'], h:'Mais quadradinhos = mais...', e:'Por isso as câmeras falam em megapixels: milhões de pixels!'}
  ]}},
  net: { icon:'✨', at:2, lesson:{ title:'Inteligência artificial',
    tips:[
      {em:'🤖', t:'O que é IA', x:'<b>Inteligência artificial</b> são programas que aprendem com muitos exemplos. Ver milhares de fotos de gatos ensina a IA a reconhecer um gato. 🐱'},
      {em:'💬', t:'Onde tem IA', x:'Assistentes de voz, filtros de foto, recomendação de vídeos e chatbots usam IA.'},
      {em:'🧐', t:'A IA pode errar', x:'A IA às vezes inventa coisas erradas com toda a confiança. Por isso <b>confira</b> as informações importantes em outras fontes ou com um adulto.'},
      {em:'🙋', t:'Use com sabedoria', x:'IA é ótima para tirar dúvidas e ter ideias, mas o aprendizado é seu! Use para <b>entender</b>, não só para copiar a resposta da lição de casa.'}
    ],
    qs:[
    {t:'mc', p:'Como uma IA aprende?', o:['Vendo muitos e muitos exemplos','Dormindo','Sozinha, sem nada'], h:'Lembra das fotos de gatos?', e:'Quanto mais exemplos, melhor ela reconhece padrões.'},
    {t:'mc', p:'Qual destes usa inteligência artificial?', o:['Um filtro de foto que acha seu rosto','Uma régua','Um lápis'], h:'Qual deles "reconhece" coisas?', e:'O filtro precisa reconhecer onde estão seus olhos e sua boca!'},
    {t:'mc', p:'A IA sempre acerta?', o:['Não, ela pode errar e inventar coisas','Sim, nunca erra','Só erra de noite'], h:'Ela é um programa feito por pessoas...', e:'Sempre confira informações importantes!'},
    {t:'mc', p:'Qual é um bom jeito de usar IA na lição de casa?', o:['Pedir explicação para entender a matéria','Copiar a resposta sem ler','Pedir para ela fazer tudo'], h:'O aprendizado tem que ficar com você.', e:'A IA pode ser uma ótima professora particular, se você usar para aprender. 🧠'},
    {t:'mc', p:'Quem cria as inteligências artificiais?', o:['Programadores e cientistas','Os computadores, sozinhos','Ninguém'], h:'Quem escreve programas?', e:'Por trás de toda IA tem muita gente programando. Quem sabe você no futuro? 🚀'}
  ]}}
};

const LIST_UNIT = { id:'list', title:'Listas: várias coisas juntas', desc:'Guardar e organizar muitos itens', em:'📋', color:'#65A30D', icons:['📋','🔢','🎒'],
  lessons:[
  { title:'Criando listas',
    tips:[
      {em:'📋', t:'Lista', x:'Uma <b>lista</b> guarda várias coisas numa variável só, entre colchetes <code>[ ]</code> e separadas por vírgula.', c:'frutas = ["maçã", "uva", "banana"]'},
      {em:'🎒', t:'Como uma mochila', x:'Se a variável é uma caixinha com uma coisa, a lista é uma <b>mochila</b> com várias coisas dentro, em ordem.'},
      {em:'📏', t:'Tamanho', x:'<code>len(lista)</code> conta quantos itens a lista tem.', c:'cores = ["azul", "rosa"]\nprint(len(cores))  # mostra 2'}
    ],
    qs:[
    {t:'mc', p:'Uma lista serve para...', o:['Guardar várias coisas numa variável só','Guardar só um número','Apagar variáveis'], h:'Pense numa mochila.', e:'Listas guardam vários valores, em ordem.'},
    {t:'mc', p:'Listas ficam entre...', o:['Colchetes [ ]','Aspas " "','Parênteses ( )'], h:'São quadradinhos, não redondos.', e:'<code>[ ]</code> são colchetes.'},
    {t:'out', c:'animais = ["gato", "cão", "pato"]\nprint(len(animais))', o:['3','gato','1'], h:'Conte os itens.', e:'Três animais na lista: len dá 3.'},
    {t:'fill', p:'Complete para criar a lista:', c:'notas = ___8, 9, 10]', o:['[','(','"'], h:'A lista começa com colchete.', e:'Abre com <code>[</code> e fecha com <code>]</code>.'},
    {t:'out', c:'jogos = ["Roblox", "Minecraft"]\nprint(jogos)', o:["['Roblox', 'Minecraft']",'Roblox','jogos'], h:'O print mostra a lista inteira.', e:'O print mostra a lista com os colchetes. O Python usa aspas simples quando mostra.'},
    {t:'mc', p:'Qual destes é uma lista?', m:1, o:['[1, 2, 3]','"1, 2, 3"','123'], h:'Procure os colchetes.', e:'Colchetes e vírgulas: é lista!'}
  ]},
  { title:'Posições (índices)',
    tips:[
      {em:'0️⃣', t:'Começa no zero', x:'Cada item tem uma <b>posição</b> (índice). E lembra? O computador começa a contar do <b>0</b>!', c:'cores = ["azul", "rosa", "verde"]\nprint(cores[0])  # azul\nprint(cores[2])  # verde'},
      {em:'🔙', t:'O último', x:'<code>lista[-1]</code> pega o <b>último</b> item, não importa o tamanho da lista.'},
      {em:'✏️', t:'Trocar um item', x:'Dá para trocar um item usando a posição:', c:'cores[1] = "roxo"'}
    ],
    qs:[
    {t:'out', c:'cores = ["azul", "rosa", "verde"]\nprint(cores[0])', o:['azul','rosa','verde'], h:'Posição 0 é o primeiro.', e:'O primeiro item fica na posição 0.'},
    {t:'out', c:'cores = ["azul", "rosa", "verde"]\nprint(cores[1])', o:['rosa','azul','verde'], h:'Conte: 0, 1...', e:'Posição 1 é o segundo item: rosa.'},
    {t:'out', c:'pets = ["gato", "peixe", "hamster"]\nprint(pets[-1])', o:['hamster','gato','peixe'], h:'-1 é o último.', e:'<code>[-1]</code> sempre pega o último. 🐹'},
    {t:'out', c:'nums = [5, 6, 7]\nnums[0] = 9\nprint(nums)', o:['[9, 6, 7]','[5, 6, 7]','[5, 9, 7]'], h:'Trocamos o item da posição 0.', e:'O 5 (posição 0) virou 9.'},
    {t:'mc', p:'Numa lista com 3 itens, qual é a posição do último?', o:['2','3','1'], h:'Começa no 0: 0, 1, ...', e:'Posições 0, 1 e 2. O último é o 2.'},
    {t:'fill', p:'Complete para mostrar "uva":', c:'frutas = ["maçã", "uva"]\nprint(frutas[___])', o:['1','2','0'], h:'maçã é 0, uva é...', e:'uva está na posição 1.'}
  ]},
  { title:'Listas e loops',
    tips:[
      {em:'➕', t:'append', x:'<code>append</code> coloca um item novo no <b>final</b> da lista.', c:'lista = ["a"]\nlista.append("b")\n# agora a lista tem "a" e "b"'},
      {em:'🔁', t:'Passar por todos', x:'Com <code>for</code> dá para passar por cada item da lista, um de cada vez.', c:'for fruta in ["maçã", "uva"]:\n    print(fruta)'},
      {em:'🎮', t:'Nos jogos', x:'Listas estão em todo jogo: inventário de itens, ranking de pontos, lista de inimigos na tela...'}
    ],
    qs:[
    {t:'out', c:'mochila = ["lápis"]\nmochila.append("borracha")\nprint(len(mochila))', o:['2','1','borracha'], h:'Tinha 1, colocamos mais 1.', e:'append adicionou a borracha: agora são 2 itens. ✏️'},
    {t:'mc', p:'<code>append</code> coloca o item...', o:['No final da lista','No começo da lista','No meio da lista'], h:'Append = acrescentar no fim.', e:'Sempre no final!'},
    {t:'out', c:'for c in ["🔴", "🟢"]:\n    print(c)', o:['🔴\n🟢','🟢\n🔴','🔴🟢'], h:'Um item por linha, em ordem.', e:'O for passa por cada item na ordem da lista.'},
    {t:'out', c:'pontos = [3, 5, 2]\ntotal = 0\nfor p in pontos:\n    total = total + p\nprint(total)', o:['10','3','352'], h:'Some todos: 3 + 5 + 2.', e:'O loop somou cada item: 10 pontos!'},
    {t:'order', p:'Monte o código que mostra cada amigo:', b:['amigos = ["Ana", "Leo"]','for a in amigos:','    print(a)'], mono:1, lines:1, h:'Primeiro a lista, depois o loop, depois o print dentro.', e:'Lista, loop e print. Perfeito!'},
    {t:'out', c:'inventario = ["espada", "escudo"]\ninventario.append("poção")\nprint(inventario[-1])', o:['poção','espada','escudo'], h:'append coloca no final, e -1 é o último.', e:'A poção foi para o final, então ela é a última! 🧪'}
  ]}
]};

/* perguntas extras: entram no final de cada lição */
const EXTRA_QS = {
'pc-0':[
  {t:'mc', p:'Qual destas coisas NÃO é hardware?', o:['Um aplicativo de desenho','A tela do tablet','O fone de ouvido'], h:'Qual delas não dá para segurar na mão?', e:'Aplicativos são programas (software). Tela e fone são peças físicas (hardware).'},
  {t:'order', p:'Coloque do MENOR para o MAIOR computador:', b:['Relógio inteligente ⌚','Celular 📱','Notebook 💻','Supercomputador 🏢'], h:'Pense no tamanho de cada um.', e:'Computadores existem de todos os tamanhos! Supercomputadores ocupam salas inteiras e ajudam a prever o tempo.'}],
'pc-1':[
  {t:'mc', p:'A <b>tela touch</b> do celular é...', o:['Entrada e saída ao mesmo tempo','Só entrada','Só saída'], h:'Você toca nela E ela mostra imagens.', e:'Ela recebe o toque do seu dedo (entrada) e mostra imagens (saída). Dois em um!'},
  {t:'mc', p:'A <b>câmera</b> do computador é de...', o:['Entrada','Saída','Armazenamento'], h:'Ela pega a sua imagem e manda para o computador.', e:'Câmera e microfone captam coisas do mundo e mandam para o computador.'}],
'pc-2':[
  {t:'mc', p:'Um computador com MAIS memória RAM consegue...', o:['Abrir mais programas ao mesmo tempo sem ficar lento','Ter uma tela maior','Fazer o mouse andar mais rápido'], h:'A RAM é a mesa de trabalho. Mesa maior = ...', e:'Com mais RAM cabem mais coisas na "mesa" ao mesmo tempo, então o computador trava menos.'},
  {t:'mc', p:'Qual guarda MAIS coisas?', o:['Um SSD de 512 GB','Um SSD de 128 GB','Um SSD de 64 GB'], h:'Compare os números.', e:'Quanto maior o número de GB, mais fotos, jogos e vídeos cabem.'}],
'dentro-0':[
  {t:'mc', p:'Onde fica o processador?', o:['Dentro do computador, na placa-mãe','Dentro do mouse','Na tomada'], h:'Ele fica escondido lá dentro.', e:'A CPU fica encaixada na placa-mãe, a placa principal que liga todas as peças.'},
  {t:'mc', p:'Celulares também têm processador?', o:['Sim, todo celular tem um','Não, só computadores grandes','Só celulares de jogo'], h:'Celular é um computador de bolso, lembra?', e:'Todo celular tem um processador, só que pequenininho e econômico para a bateria durar mais.'}],
'dentro-1':[
  {t:'mc', p:'Em binário, <code>101</code> vale...', o:['5','101','3'], h:'Casas 4, 2, 1. Tem 1 na casa do 4 e 1 na casa do 1.', e:'4 + 0 + 1 = 5!'},
  {t:'mc', p:'Por que o computador usa binário?', o:['Porque lá dentro só existe ligado e desligado','Porque é mais bonito','Porque não sabe contar até 10'], h:'Pense em eletricidade passando ou não.', e:'Bilhões de interruptores minúsculos (transistores) ficam ligados (1) ou desligados (0).'}],
'dentro-2':[
  {t:'mc', p:'O que é um <b>aplicativo</b> (app)?', o:['Um programa, ou seja, software','Uma peça do celular','Um tipo de cabo'], h:'Dá para tocar num app com a mão?', e:'Apps são programas que alguém escreveu usando código!'},
  {t:'mc', p:'Uma <b>atualização</b> de app serve para...', o:['Consertar bugs e trazer coisas novas','Deixar o celular mais pesado','Apagar suas fotos'], h:'Os programadores melhoram o programa.', e:'Programadores corrigem erros e criam novidades, e a atualização leva isso até você.'}],
'algo-0':[
  {t:'order', p:'Coloque em ordem o algoritmo para plantar uma semente:', b:['Fazer um buraco na terra','Colocar a semente','Cobrir com terra','Regar 💧'], h:'Primeiro preparamos a terra.', e:'Algoritmos estão em tudo, até na jardinagem! 🌱'},
  {t:'mc', p:'Qual instrução é mais clara para um robô?', o:['Ande 3 passos para frente','Vai lá rapidinho','Faz aquilo'], h:'O robô não adivinha nada.', e:'Instruções precisam ser exatas. "Faz aquilo" não diz nada para um computador!'}],
'algo-1':[
  {t:'out', c:'print("Meu nome é Bit")\nprint("Eu sou um robô")', o:['Meu nome é Bit\nEu sou um robô','Eu sou um robô\nMeu nome é Bit','Meu nome é Bit'], h:'Cada print mostra uma linha, de cima para baixo.', e:'Cada print vira uma linha na tela, na ordem do código.'},
  {t:'fill', p:'Complete para mostrar um coração:', c:'print(___)', o:['"❤️"','❤️','(❤️)'], h:'Texto e emoji precisam de aspas.', e:'Tudo que é texto (até emoji!) vai entre aspas.'}],
'algo-2':[
  {t:'mc', p:'O que significa <b>depurar</b>?', o:['Achar e consertar erros no código','Apagar o programa todo','Desligar o computador'], h:'Tem a ver com bugs.', e:'Todo programador passa muito tempo depurando. É normal e faz parte!'},
  {t:'fill', p:'Corrija o bug: faltou algo no texto!', c:'print("Olá___)', o:['"','(','!'], h:'O texto começou com aspas, então precisa terminar com...', e:'Aspas também andam em dupla: abriu, fechou.'}],
'var-0':[
  {t:'out', c:'jogo = "Minecraft"\nprint("Eu jogo " + jogo)', o:['Eu jogo Minecraft','Eu jogo jogo','jogo Minecraft'], h:'Troque "jogo" pelo que está dentro da caixinha.', e:'O computador abre a caixinha jogo e cola o valor no texto.'},
  {t:'mc', p:'Qual é um bom nome de variável?', m:1, o:['idade_da_ana','x9!@','a b c'], h:'Nomes não podem ter espaços nem símbolos estranhos.', e:'Use nomes que explicam o que tem dentro, com letras e _ no lugar dos espaços.'}],
'var-1':[
  {t:'out', c:'print(10 / 2)', o:['5.0','8','102'], h:'/ é dividir.', e:'10 dividido por 2 = 5. O Python mostra 5.0 quando divide (o .0 é a parte depois da vírgula).'},
  {t:'out', c:'moedas = 3\nmoedas = moedas * 2\nprint(moedas)', o:['6','3','5'], h:'Começa com 3 e multiplica por 2.', e:'3 × 2 = 6 moedas! 🪙'}],
'var-2':[
  {t:'out', c:'print(len("gato"))', o:['4','gato','1'], h:'len conta quantas letras tem.', e:'<code>len</code> mede o tamanho do texto: g-a-t-o = 4 letras.'},
  {t:'out', c:'a = "Bom"\nb = "dia"\nprint(a + " " + b)', o:['Bom dia','Bomdia','a b'], h:'Tem um espaço " " no meio.', e:'Colamos "Bom" + " " + "dia". Sem o espaço ficaria "Bomdia".'}],
'if-0':[
  {t:'out', c:'idade = 8\nif idade > 10:\n    print("Pode ir")\nprint("Fim")', o:['Fim','Pode ir\nFim','Pode ir'], h:'8 é maior que 10? E o último print está dentro do if?', e:'O if era falso, então pulou o "Pode ir". Mas "Fim" está fora do if e sempre aparece.'},
  {t:'mc', p:'O resultado de <code>5 &gt; 3</code> é...', m:1, o:['True','False','8'], h:'5 é maior que 3?', e:'Comparações sempre dão True ou False.'}],
'if-1':[
  {t:'out', c:'senha = "1234"\nif senha == "bit":\n    print("Entrou!")\nelse:\n    print("Senha errada")', o:['Senha errada','Entrou!','1234'], h:'"1234" é igual a "bit"?', e:'É assim que os sites conferem a senha! 🔐'},
  {t:'mc', p:'O que <code>!=</code> significa?', o:['Diferente de','Igual a','Muito igual'], h:'É o contrário de ==.', e:'<code>!=</code> pergunta "é diferente?". 3 != 5 é True.'}],
'if-2':[
  {t:'out', c:'nota = 7\nif nota >= 9:\n    print("Ótimo")\nelif nota >= 6:\n    print("Bom")\nelse:\n    print("Estude")', o:['Bom','Ótimo','Estude'], h:'elif é "senão, se". 7 é maior ou igual a 9? E a 6?', e:'<code>elif</code> testa outra condição quando a primeira falha. 7 não é ≥ 9, mas é ≥ 6: Bom!'},
  {t:'mc', p:'<code>elif</code> quer dizer...', o:['senão, se','sempre','fim do if'], h:'É a junção de else + if.', e:'Com elif dá para ter mais de dois caminhos!'}],
'loop-0':[
  {t:'out', c:'for i in range(3):\n    print("🐟")\nprint("Acabou")', o:['🐟\n🐟\n🐟\nAcabou','🐟\nAcabou\n🐟\nAcabou\n🐟\nAcabou','Acabou'], h:'"Acabou" está dentro ou fora do loop?', e:'Só o que tem espaço repete. "Acabou" está fora e aparece uma vez no final.'},
  {t:'mc', p:'Em qual situação um loop ajuda?', o:['Desenhar 50 estrelas no jogo','Mostrar uma mensagem uma vez','Guardar um nome'], h:'Loops servem para repetir.', e:'Sempre que tiver repetição, pense em loop!'}],
'loop-1':[
  {t:'out', c:'for i in range(3):\n    print(i * 10)', o:['0\n10\n20','10\n20\n30','30'], h:'i vale 0, 1, 2. Multiplique cada um por 10.', e:'0×10, 1×10, 2×10 = 0, 10, 20.'},
  {t:'out', c:'for i in range(0, 10, 2):\n    print(i)', o:['0\n2\n4\n6\n8','2\n4\n6\n8\n10','0\n1\n2'], h:'O terceiro número é o tamanho do pulo.', e:'range(início, fim, pulo): conta de 2 em 2 e para antes do 10.'}],
'loop-2':[
  {t:'out', c:'agua = 0\nwhile agua < 3:\n    agua = agua + 1\nprint(agua)', o:['3','0','4'], h:'Repete enquanto agua for menor que 3.', e:'Vai 1, 2, 3... quando chega a 3, a condição fica falsa e o loop para.'},
  {t:'mc', p:'Qual a diferença entre <code>for</code> e <code>while</code>?', o:['for repete um número certo de vezes; while repete enquanto algo for verdade','São iguais','while é mais bonito'], h:'Um tem range, o outro tem condição.', e:'Use for quando sabe quantas vezes. Use while quando depende de uma condição.'}],
'func-0':[
  {t:'out', c:'def pula():\n    print("Pulei!")\n\nfor i in range(2):\n    pula()', o:['Pulei!\nPulei!','Pulei!','pula()'], h:'O loop chama a função 2 vezes.', e:'Dá para chamar funções dentro de loops. Combo de superpoderes! ⚡'},
  {t:'mc', p:'Por que criar funções é útil?', o:['Para não repetir o mesmo código várias vezes','Para deixar o código maior','Porque é obrigatório'], h:'Pense em economizar trabalho.', e:'Escreva uma vez, use quantas vezes quiser!'}],
'func-1':[
  {t:'out', c:'def apresenta(nome, idade):\n    print(nome + " tem " + idade + " anos")\n\napresenta("Bia", "11")', o:['Bia tem 11 anos','nome tem idade anos','Bia 11'], h:'"Bia" vai para nome e "11" vai para idade.', e:'Funções podem receber mais de um parâmetro, na ordem certa.'},
  {t:'out', c:'def quadrado(n):\n    print(n * n)\n\nquadrado(4)', o:['16','8','44'], h:'4 vezes 4.', e:'4 × 4 = 16.'}],
'func-2':[
  {t:'out', c:'def soma(a, b):\n    return a + b\n\nx = soma(3, 4)\nprint(x * 2)', o:['14','7','34'], h:'A função devolve 3 + 4. Depois multiplica por 2.', e:'soma devolve 7, guardamos em x, e 7 × 2 = 14.'},
  {t:'mc', p:'Qual a diferença entre <code>print</code> e <code>return</code>?', o:['print mostra na tela; return devolve o valor para o código usar','São iguais','return mostra na tela'], h:'Um é para você ver, o outro é para o código usar.', e:'print é para a gente ver. return é para o programa continuar usando o resultado.'}],
'net-0':[
  {t:'mc', p:'O que é <b>download</b>?', o:['Baixar algo da internet para o seu aparelho','Enviar uma foto','Desligar a internet'], h:'Down = para baixo.', e:'Download = baixar. Upload = enviar (subir) para a internet.'},
  {t:'mc', p:'O cadeado 🔒 perto do endereço do site significa...', o:['A conexão é protegida','O site está fechado','Você não pode entrar'], h:'Tem a ver com segurança.', e:'O cadeado (https) embaralha os dados no caminho. Mas atenção: até site falso pode ter cadeado!'}],
'net-1':[
  {t:'mc', p:'É seguro usar a mesma senha em todos os sites?', o:['Não, se descobrirem uma, entram em tudo','Sim, é mais fácil','Sim, se for bonita'], h:'Pense numa chave que abre todas as portas.', e:'Uma senha diferente para cada conta. Um adulto pode te ajudar a organizar.'},
  {t:'mc', p:'Antes de postar uma foto, é bom pensar...', o:['Se ela mostra onde moro ou estudo','Se tem muitos filtros','Nada, posta logo'], h:'Dados pessoais...', e:'Fotos podem mostrar uniforme da escola, endereço ou placa do carro. Na dúvida, pergunte a um adulto.'}],
'net-3':[
  {t:'mc', p:'Quanto vale <code>11</code> em binário?', o:['3','11','2'], h:'Casas 2 e 1.', e:'2 + 1 = 3. Você lembrou! 🧠'},
  {t:'out', c:'frutas = ["uva", "kiwi"]\nfor f in frutas:\n    print(f)', o:['uva\nkiwi','frutas','kiwi\nuva'], h:'O loop passa por cada item da lista, em ordem.', e:'Listas + loops = combo perfeito!'}]
};

/* dicas extras (com exemplos de código) */
const EXTRA_TIPS = {
'dentro-1':[{em:'🔤', t:'Letras em binário', x:'Cada letra tem um número. A letra <b>A</b> é 65, que em binário é <code>01000001</code>. Tudo vira 0 e 1!'}],
'algo-1':[{em:'🧪', t:'Exemplo', x:'Cada print vira uma linha na tela:', c:'print("Oi!")\nprint("Estou aprendendo Python")'}],
'var-0':[{em:'🧪', t:'Exemplo', x:'Guardando e mostrando valores:', c:'nome = "Bit"\nidade = 2\nprint(nome)\nprint(idade)'}],
'var-1':[{em:'📐', t:'Mais contas', x:'A divisão com <code>/</code> mostra o resultado com ponto: <code>10 / 2</code> dá <b>5.0</b>.', c:'print(3 * 4)   # 12\nprint(10 / 2)  # 5.0'}],
'var-2':[{em:'📏', t:'Tamanho do texto', x:'<code>len</code> conta quantas letras um texto tem:', c:'print(len("Bit"))  # 3'}],
'if-0':[{em:'🧪', t:'Exemplo', x:'Se for verdade, roda o que está dentro:', c:'fome = True\nif fome:\n    print("Hora do lanche! 🍪")'}],
'if-1':[{em:'🚫', t:'Diferente', x:'<code>!=</code> pergunta "é diferente?".', c:'cor = "rosa"\nif cor != "azul":\n    print("Não é azul")'}],
'if-2':[{em:'🪜', t:'elif', x:'<code>elif</code> ("senão, se") testa mais uma condição. Assim dá para ter 3 ou mais caminhos!', c:'if nota >= 9:\n    print("Ótimo")\nelif nota >= 6:\n    print("Bom")\nelse:\n    print("Estude")'}],
'loop-0':[{em:'🧪', t:'Exemplo', x:'Duas linhas fazem 3 repetições:', c:'for i in range(3):\n    print("Pula!")'}],
'loop-1':[{em:'🦘', t:'Pulando números', x:'Um terceiro número no range diz o tamanho do pulo:', c:'for i in range(0, 10, 2):\n    print(i)  # 0 2 4 6 8'}],
'loop-2':[{em:'🧪', t:'Exemplo', x:'Contagem regressiva com while:', c:'n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1'}],
'func-0':[{em:'🧪', t:'Exemplo', x:'Criando e chamando uma função:', c:'def acenar():\n    print("👋")\n\nacenar()\nacenar()'}],
'func-1':[{em:'👯', t:'Vários parâmetros', x:'Uma função pode receber mais de uma informação, separadas por vírgula.', c:'def soma(a, b):\n    print(a + b)\n\nsoma(2, 3)  # 5'}],
'func-2':[{em:'🆚', t:'print x return', x:'<b>print</b> mostra para você ver. <b>return</b> entrega o valor para o programa continuar usando.', c:'def dobro(n):\n    return n * 2\n\nx = dobro(4)\nprint(x + 1)  # 9'}]
};

/* junta tudo no UNITS */
(function merge(){
  UNITS.splice(UNITS.findIndex(u=>u.id==='loop')+1, 0, LIST_UNIT);
  for(const id in NEW_LESSONS){
    const U=UNITS.find(u=>u.id===id), N=NEW_LESSONS[id], at=N.at??U.lessons.length;
    U.lessons.splice(at,0,N.lesson); U.icons.splice(at,0,N.icon);
  }
  UNITS.forEach(U=>U.lessons.forEach((Ls,l)=>{
    const k=U.id+'-'+l;
    if(EXTRA_QS[k]) Ls.qs.push(...EXTRA_QS[k]);
    if(EXTRA_TIPS[k]) Ls.tips.push(...EXTRA_TIPS[k]);
  }));
  UNITS.find(u=>u.id==='net').icons=['🌐','🔐','✨','🎓'];
})();

