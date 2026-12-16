/*
  MODELO DE TÓPICO — copie este arquivo para criar outros.
  Tipos de exercício: multipla, completar, vf, erro, pares, ordenar.
  Em "erro", a palavra errada vai entre colchetes: "Vamos [analizar] isso."
  Em "erradas", escreva por que cada alternativa errada está errada (null na certa).
  Questões originais, escritas para este app.
*/
CONTEUDO.registrarTopico({
  id: 'pt-01',
  mundo: 'pt',
  titulo: 'Ortografia',
  subtitulo: 'Porquês, mal ou mau, S ou Z, X ou CH',
  minutos: 8,
  youtube: 'os quatro porquês mal ou mau ortografia concurso',

  teoria: [
    {
      titulo: 'Os 4 porquês',
      html: `
        <p>Eles têm o mesmo som, mas cada um tem uma função. Repare nesta conversa:</p>
        <div class="chat">
          <p class="msg in"><b>Por que</b> você não veio?</p>
          <p class="msg out">Não deu, <b>porque</b> o ônibus quebrou 😩</p>
          <p class="msg in">Sério? <b>Por quê</b>?</p>
          <p class="msg out">Sei lá o <b>porquê</b>. Só sei que parou.</p>
        </div>`
    },
    {
      titulo: 'Quando usar cada um',
      html: `
        <table class="tab">
          <tr><th>Forma</th><th>Quando</th><th>Exemplo</th></tr>
          <tr><td><b>por que</b></td><td>pergunta, ou "pelo qual"</td><td>Por que atrasou?</td></tr>
          <tr><td><b>por quê</b></td><td>no fim da frase</td><td>Atrasou por quê?</td></tr>
          <tr><td><b>porque</b></td><td>explicação (= pois)</td><td>Atrasei porque choveu.</td></tr>
          <tr><td><b>porquê</b></td><td>substantivo (o porquê)</td><td>Não sei o porquê.</td></tr>
        </table>
        <div class="macete">🧠 <b>Macete:</b> tem "o" antes → <b>porquê</b>. Fim da frase → <b>por quê</b>. Dá para trocar por "pois" → <b>porque</b>. Nenhum desses casos → <b>por que</b>.</div>`
    },
    {
      titulo: 'Mal ou mau?',
      html: `
        <p>Troque pelo oposto e veja qual faz sentido:</p>
        <div class="duelo">
          <div><b>MAL</b><span>oposto de <b>bem</b></span><i>Dormi mal. (dormi bem)</i></div>
          <div><b>MAU</b><span>oposto de <b>bom</b></span><i>Um mau motorista. (bom motorista)</i></div>
        </div>
        <div class="macete">🧠 <b>Macete:</b> se "bem" encaixa na frase, é <b>mal</b>. Se "bom" encaixa, é <b>mau</b>.</div>`
    },
    {
      titulo: 'S, Z, X ou CH?',
      html: `
        <ul class="esquema">
          <li><span>🌎</span><div><b>-ês / -esa</b> → origem ou título<br><small>português, japonesa, princesa</small></div></li>
          <li><span>✨</span><div><b>-ez / -eza</b> → qualidade que vem de adjetivo<br><small>rapidez (rápido), beleza (belo)</small></div></li>
          <li><span>🔎</span><div><b>-isar</b> se a palavra de origem tem S · <b>-izar</b> se não tem<br><small>análise → analisar · real → realizar</small></div></li>
          <li><span>❌</span><div><b>X</b> depois de ditongo, de EN e de ME<br><small>caixa, enxergar, mexer (exceções: encher, mecha)</small></div></li>
        </ul>`
    }
  ],

  outroJeito: [
    {
      titulo: 'Porquês como placas',
      html: `
        <ul class="esquema">
          <li><span>❓</span><div>Começou uma pergunta? <b>Por que</b>, separado e sem acento.</div></li>
          <li><span>🎩</span><div>Ficou sozinho no fim? Ele "põe um chapéu": <b>por quê</b>.</div></li>
          <li><span>💬</span><div>Está respondendo? Junto, igual a "pois": <b>porque</b>.</div></li>
          <li><span>📦</span><div>Virou uma "coisa", com "o" antes? <b>porquê</b>.</div></li>
        </ul>`
    },
    {
      titulo: 'Detetive da palavra-mãe',
      html: `
        <p>Quase toda dúvida de S ou Z se resolve achando a palavra de onde a outra veio.</p>
        <p><b>Pesquisa</b> → pesquisar: a mãe tem S, a filha herda o S.</p>
        <p><b>Real</b> → realizar: a mãe não tem S, então entra o -izar.</p>
        <div class="macete">🧠 É herança: o que a palavra-mãe tem, a filha herda.</div>`
    },
    {
      titulo: 'Teste do oposto',
      html: `
        <p>Em dúvida entre <b>mal</b> e <b>mau</b>? Leia a frase trocando por <b>bem</b> e por <b>bom</b>:</p>
        <p>"Ele é um ___ vizinho" → "um <b>bom</b> vizinho" soa certo → <b>mau</b>.</p>
        <p>"Ele foi ___ na prova" → "foi <b>bem</b> na prova" soa certo → <b>mal</b>.</p>`
    }
  ],

  macetes: [
    'Porquê com artigo; por quê no fim; porque = pois; por que no resto.',
    'Mal é o contrário de bem. Mau é o contrário de bom.',
    'Palavra-mãe com S → -isar (pesquisar). Sem S → -izar (realizar).',
    'Depois de ditongo vem X: caixa, peixe, frouxo.'
  ],

  resumo: [
    '<b>Por que</b>: pergunta ou "pelo qual". <b>Por quê</b>: no fim da frase. <b>Porque</b>: explicação (= pois). <b>Porquê</b>: substantivo, com artigo.',
    '<b>Mal</b> é o contrário de bem. <b>Mau</b> é o contrário de bom.',
    '<b>-ês/-esa</b> para origem e títulos. <b>-ez/-eza</b> para qualidades.',
    '<b>-isar</b> quando a palavra de origem tem S. <b>-izar</b> quando não tem.',
    '<b>X</b> depois de ditongo, de EN e de ME (exceções: encher, encharcar, mecha).'
  ],

  flashcards: [
    { id: 'pt-01-f01', frente: 'Não sei ___ ele faltou.<br><small>por que ou porque?</small>', verso: '<b>por que</b>: dá para trocar por "o motivo pelo qual".' },
    { id: 'pt-01-f02', frente: 'Ele é um ___ exemplo.<br><small>mal ou mau?</small>', verso: '<b>mau</b>: o oposto é "bom exemplo".' },
    { id: 'pt-01-f03', frente: 'Analisar ou analizar?', verso: '<b>analisar</b>: vem de "análise", que tem S.' },
    { id: 'pt-01-f04', frente: 'Enxergar ou enchergar?', verso: '<b>enxergar</b>: depois de EN, use X.' },
    { id: 'pt-01-f05', frente: 'Qualidade vinda de adjetivo: -esa ou -eza?', verso: '<b>-eza</b>: beleza, pobreza. O -esa é para origem e título: francesa, princesa.' }
  ],

  exercicios: [
    {
      id: 'pt-01-q01', tipo: 'completar',
      frase: '___ você não foi à academia ontem?',
      opcoes: ['Por que', 'Por quê', 'Porque', 'Porquê'], correta: 0,
      erradas: [null,
        '"Por quê", com acento, só aparece no fim da frase.',
        '"Porque", junto, é usado na resposta, quando explica algo (= pois).',
        '"Porquê", junto e com acento, é substantivo: vem com artigo ("o porquê").'],
      explicacao: 'É uma pergunta, e o "por que" está no início: separado e sem acento.',
      outroJeito: 'Pergunta começando? Placa de "Por que", separado. O acento só aparece quando ele fica sozinho no fim.'
    },
    {
      id: 'pt-01-q02', tipo: 'completar',
      frase: 'Não fui ao treino ___ choveu o dia inteiro.',
      opcoes: ['por que', 'porque', 'por quê', 'porquê'], correta: 1,
      erradas: ['"Por que" separado é para pergunta ou para "pelo qual". Aqui a frase explica o motivo.',
        null,
        '"Por quê", com acento, só aparece no fim da frase.',
        '"Porquê" é substantivo ("o porquê"). Aqui não há artigo.'],
      explicacao: 'A frase explica o motivo. Dá para trocar por "pois": "Não fui ao treino, pois choveu". Então é "porque", junto.',
      outroJeito: 'Faça o teste do "pois". Se encaixar, é "porque", junto e sem acento.'
    },
    {
      id: 'pt-01-q03', tipo: 'completar',
      frase: 'Você chegou atrasado ___?',
      opcoes: ['por que', 'porque', 'por quê', 'porquê'], correta: 2,
      erradas: ['Separado e sem acento não fica no fim da frase. No final, ele ganha acento.',
        '"Porque" junto é para resposta, não para pergunta.',
        null,
        '"Porquê" junto é substantivo, com artigo ("o porquê").'],
      explicacao: 'Está no fim da frase, logo antes do ponto de interrogação: "por quê", separado e com acento.',
      outroJeito: 'Quando o "por que" fica sozinho no fim, ele põe um chapéu: o acento. Por quê?'
    },
    {
      id: 'pt-01-q04', tipo: 'multipla',
      enunciado: 'Em qual frase o porquê está correto?',
      opcoes: ['Ninguém explicou o porquê do atraso.', 'Ele saiu cedo porquê estava cansado.', 'Porque você não respondeu a mensagem?', 'Não sei por quê ele faltou.'],
      correta: 0,
      erradas: [null,
        'É uma explicação (= pois). O certo é "porque", sem acento.',
        'É uma pergunta. O certo é "Por que", separado.',
        'O "por que" está no meio da frase (= o motivo pelo qual). O certo é "Não sei por que ele faltou", sem acento.'],
      explicacao: '"O porquê" tem artigo antes: virou substantivo, por isso é junto e com acento.',
      outroJeito: 'Procure o "o" antes. Se ele aparece, a palavra virou uma "coisa" (substantivo): porquê.'
    },
    {
      id: 'pt-01-q05', tipo: 'vf',
      afirmacao: 'A frase "Dormi mau esta noite" está correta.',
      correta: false,
      explicacao: 'O certo é "Dormi mal". Mal é o oposto de bem ("dormi bem"). Mau é o oposto de bom.',
      outroJeito: 'Teste do oposto: "dormi bem" soa certo; "dormi bom", não. Então é mal, com L.'
    },
    {
      id: 'pt-01-q06', tipo: 'completar',
      frase: 'Ele é um ___ exemplo para a equipe.',
      opcoes: ['mal', 'mau'], correta: 1,
      erradas: ['"Mal" é o oposto de "bem". "Um bem exemplo" não faz sentido.', null],
      explicacao: 'O oposto é "um bom exemplo". Bom e mau são opostos.',
      outroJeito: 'Troque por "bom": "um bom exemplo" encaixa? Então é mau, com U.'
    },
    {
      id: 'pt-01-q07', tipo: 'pares',
      enunciado: 'Ligue cada situação ao porquê certo',
      pares: [
        ['Pergunta no início da frase', 'por que'],
        ['Fim da frase, antes do "?"', 'por quê'],
        ['Explicação, igual a "pois"', 'porque'],
        ['Com artigo: "o ___"', 'porquê']
      ],
      explicacao: 'Cada porquê tem sua função: pergunta, fim de frase, explicação e substantivo.',
      outroJeito: 'Pense nas placas: ❓ começo de pergunta, 🎩 chapéu no fim, 💬 resposta e 📦 coisa com artigo.'
    },
    {
      id: 'pt-01-q08', tipo: 'erro',
      frase: 'Precisamos [analizar] o relatório antes da reunião.',
      correcao: 'analisar',
      explicacao: '"Analisar" vem de "análise", que já tem S. Quando a palavra de origem tem S, o verbo fica com -isar.',
      outroJeito: 'Herança: a mãe "análise" tem S, então a filha "analisar" herda o S.'
    },
    {
      id: 'pt-01-q09', tipo: 'ordenar',
      enunciado: 'Ordene os passos para decidir entre -isar e -izar',
      itens: ['Ache a palavra de origem (ex.: pesquisa)', 'Veja se ela tem S', 'Tem S? Use -isar. Não tem? Use -izar'],
      explicacao: 'Primeiro a palavra-mãe, depois o S, depois a decisão. Pesquisa (tem S) → pesquisar. Real (sem S) → realizar.',
      outroJeito: 'É como um "if" no código: pegue a origem, teste se tem S e escolha o sufixo.'
    },
    {
      id: 'pt-01-q10', tipo: 'multipla',
      enunciado: 'Qual palavra está escrita corretamente?',
      opcoes: ['enxergar', 'mecher', 'caicha', 'enxer'], correta: 0,
      erradas: [null,
        'O certo é "mexer": depois de ME usamos X (a exceção é "mecha").',
        'O certo é "caixa": depois de ditongo (ai) usamos X.',
        'O certo é "encher". É exceção, porque vem de "cheio".'],
      explicacao: 'Depois de EN usamos X: enxergar, enxada, enxurrada.',
      outroJeito: 'Lembre do trio do X: depois de ditongo (caixa), de EN (enxergar) e de ME (mexer).'
    },
    {
      id: 'pt-01-q11', tipo: 'vf',
      afirmacao: '"Princesa" se escreve com S porque o sufixo -esa indica título.',
      correta: true,
      explicacao: '-ês e -esa indicam origem (francesa) ou título (princesa, duquesa). Já -eza forma qualidades: beleza, pobreza.',
      outroJeito: 'Título ou origem → S (princesa, inglesa). Qualidade → Z (beleza, firmeza).'
    }
  ]
});
