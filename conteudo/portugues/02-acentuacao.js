// Questões originais, escritas para este app. Regras conforme o Acordo Ortográfico em vigor.
CONTEUDO.registrarTopico({
  id: 'pt-02',
  mundo: 'pt',
  titulo: 'Acentuação',
  subtitulo: 'Sílaba tônica, regras e o Novo Acordo',
  minutos: 9,
  youtube: 'acentuação gráfica regras novo acordo ortográfico concurso',

  teoria: [
    {
      titulo: 'Ache a sílaba forte',
      html: `
        <p>Toda palavra tem uma sílaba mais forte, a <b>tônica</b>. É ela que decide se a palavra leva acento.</p>
        <table class="tab">
          <tr><th>Nome</th><th>Sílaba forte</th><th>Exemplo</th></tr>
          <tr><td><b>Oxítona</b></td><td>última</td><td>ca-<b>FÉ</b>, Pa-ra-<b>NÁ</b></td></tr>
          <tr><td><b>Paroxítona</b></td><td>penúltima</td><td>Lon-<b>DRI</b>-na, <b>FÁ</b>-cil</td></tr>
          <tr><td><b>Proparoxítona</b></td><td>antepenúltima</td><td><b>Ô</b>-ni-bus, <b>SÁ</b>-ba-do</td></tr>
        </table>
        <div class="macete">🧠 <b>Teste do grito:</b> fale a palavra como se chamasse alguém do outro lado da rua. A sílaba que você estica é a tônica.</div>`
    },
    {
      titulo: 'As regras principais',
      html: `
        <ul class="esquema">
          <li><span>⭐</span><div><b>Proparoxítona:</b> sempre tem acento.<br><small>ônibus, lâmpada, médico</small></div></li>
          <li><span>🎯</span><div><b>Oxítona:</b> acento se terminar em A, E, O, EM, ENS (com ou sem S).<br><small>sofá, café, avô, também, parabéns · mas caju e funil, não</small></div></li>
          <li><span>🔄</span><div><b>Paroxítona:</b> faz o contrário. Acento se terminar em L, N, R, X, PS, I(S), US, UM, Ã, ÃO ou ditongo.<br><small>fácil, açúcar, tórax, vírus, órfã, órgão, história · mas casa, jovem e itens, não</small></div></li>
          <li><span>🔹</span><div><b>Monossílabo forte</b> terminado em A, E, O (com ou sem S).<br><small>pá, pé, pó, mês, três</small></div></li>
        </ul>`
    },
    {
      titulo: 'O que o Novo Acordo mudou',
      html: `
        <ul class="esquema">
          <li><span>✂️</span><div><b>ÉI e ÓI em paroxítona</b> perderam o acento.<br><small>ideia, assembleia, heroico, jiboia · mas herói e papéis mantêm (oxítonas)</small></div></li>
          <li><span>👯</span><div><b>Letras dobradas</b> perderam o acento.<br><small>voo, enjoo, leem, veem, creem, deem</small></div></li>
          <li><span>🛑</span><div><b>Para</b> (do verbo parar) perdeu o acento.<br><small>O ônibus para no ponto.</small></div></li>
          <li><span>🔊</span><div><b>I e U fortes</b> sozinhos na sílaba têm acento (hiato).<br><small>saída, baú, país, saúde · exceção antes de NH: rainha</small></div></li>
        </ul>`
    },
    {
      titulo: 'Acento que muda o sentido',
      html: `
        <table class="tab">
          <tr><th>Com acento</th><th>Sem acento</th></tr>
          <tr><td><b>pôr</b> (verbo, colocar)</td><td><b>por</b> (preposição)</td></tr>
          <tr><td><b>pôde</b> (passado)</td><td><b>pode</b> (presente)</td></tr>
          <tr><td>eles <b>têm</b> / <b>vêm</b></td><td>ele <b>tem</b> / <b>vem</b></td></tr>
        </table>
        <div class="macete">🧠 "Ontem ele não <b>pôde</b> ir; hoje ele <b>pode</b>." · "Ele tem prova; eles <b>têm</b> prova."</div>`
    }
  ],

  outroJeito: [
    {
      titulo: 'Pense no treino',
      html: `
        <p>A sílaba tônica é o exercício mais pesado do treino. Primeiro você descobre <b>onde está o peso</b> (última, penúltima ou antepenúltima sílaba). Depois olha <b>como a palavra termina</b>. São só esses dois passos.</p>`
    },
    {
      titulo: 'Fluxograma do acento',
      html: `
        <ol class="passos">
          <li>A sílaba forte é a <b>antepenúltima</b>? → tem acento. Fim.</li>
          <li>É a <b>última</b>? Termina em A, E, O, EM, ENS? → tem acento.</li>
          <li>É a <b>penúltima</b>? Termina em qualquer outra coisa (L, R, X, N, I, US, UM, PS, Ã, ÃO, ditongo)? → tem acento.</li>
        </ol>`
    },
    {
      titulo: 'O Acordo em uma frase',
      html: `<p>Se a palavra é paroxítona com <b>ÉI/ÓI</b>, ou tem <b>letra dobrada</b> (oo, ee), o acento caiu: ideia, heroico, voo, leem.</p>`
    }
  ],

  macetes: [
    'Proparoxítona é VIP: sempre tem acento.',
    'Oxítona: acento em A, E, O, EM, ENS. Paroxítona: faz o contrário.',
    'Ideia, heroico, voo e leem: o Novo Acordo tirou o acento.',
    'Ele tem, eles têm. Ele vem, eles vêm.',
    'Pôde é passado; pode é presente. Pôr é verbo; por é preposição.'
  ],

  resumo: [
    'A sílaba forte define o tipo: <b>oxítona</b> (última), <b>paroxítona</b> (penúltima), <b>proparoxítona</b> (antepenúltima).',
    'Toda <b>proparoxítona</b> tem acento.',
    '<b>Oxítonas</b> com acento: terminadas em A, E, O, EM, ENS. <b>Paroxítonas</b>: o contrário (L, R, X, N, I, US, UM, PS, Ã, ÃO, ditongo).',
    'Novo Acordo: <b>ideia, heroico, voo, leem</b> e <b>para</b> (verbo) ficaram sem acento.',
    'Acentos que mudam o sentido: <b>pôr/por</b>, <b>pôde/pode</b>, <b>têm/tem</b>, <b>vêm/vem</b>.'
  ],

  flashcards: [
    { id: 'pt-02-f01', frente: '"Ônibus" é oxítona, paroxítona ou proparoxítona?', verso: '<b>Proparoxítona</b> (Ô-ni-bus). Toda proparoxítona tem acento.' },
    { id: 'pt-02-f02', frente: 'Ideia ou idéia?', verso: '<b>Ideia</b>, sem acento: ditongo aberto ÉI em paroxítona perdeu o acento.' },
    { id: 'pt-02-f03', frente: 'Eles tem ou eles têm?', verso: '<b>Eles têm</b>: no plural, leva circunflexo.' },
    { id: 'pt-02-f04', frente: 'Por que "fácil" tem acento?', verso: 'É <b>paroxítona terminada em L</b>.' },
    { id: 'pt-02-f05', frente: 'Voo ou vôo?', verso: '<b>Voo</b>, sem acento (letras dobradas).' }
  ],

  exercicios: [
    {
      id: 'pt-02-q01', tipo: 'multipla',
      enunciado: 'A palavra "ônibus" é:',
      opcoes: ['oxítona', 'paroxítona', 'proparoxítona', 'monossílaba'], correta: 2,
      erradas: ['Oxítona tem a última sílaba forte (ca-FÉ). Em ônibus, a forte é Ô.',
        'Paroxítona tem a penúltima forte (FÁ-cil). Em ônibus, é a antepenúltima.',
        null,
        'Monossílaba tem uma sílaba só. Ônibus tem três: ô-ni-bus.'],
      explicacao: 'Ô-ni-bus: a sílaba forte é a antepenúltima. E toda proparoxítona tem acento.',
      outroJeito: 'Conte de trás para frente: bus (1), ni (2), Ô (3). Forte na terceira de trás para frente = proparoxítona.'
    },
    {
      id: 'pt-02-q02', tipo: 'vf',
      afirmacao: '"Ideia" não tem acento desde o Novo Acordo Ortográfico.',
      correta: true,
      explicacao: 'Paroxítonas com ditongo aberto ÉI e ÓI perderam o acento: ideia, assembleia, heroico, jiboia.',
      outroJeito: 'I-DEI-a: a forte é a penúltima e tem "ei". Paroxítona com ÉI/ÓI ficou sem acento.'
    },
    {
      id: 'pt-02-q03', tipo: 'multipla',
      enunciado: 'Qual palavra está acentuada corretamente?',
      opcoes: ['heróico', 'vôo', 'herói', 'idéia'], correta: 2,
      erradas: ['"Heroico" é paroxítona com ditongo aberto ÓI: perdeu o acento.',
        '"Voo" perdeu o acento (letras dobradas).',
        null,
        '"Ideia" perdeu o acento (ditongo aberto ÉI em paroxítona).'],
      explicacao: '"Herói" é oxítona. O ditongo aberto ÓI na última sílaba mantém o acento, como em "papéis" e "anéis".',
      outroJeito: 'O acento de ÉI/ÓI só caiu na penúltima sílaba. Na última (he-RÓI), ele continua.'
    },
    {
      id: 'pt-02-q04', tipo: 'completar',
      frase: 'Ontem ele não ___ ir ao treino, mas hoje ele pode.',
      opcoes: ['pôde', 'pode'], correta: 0,
      erradas: [null, '"Pode", sem acento, é presente (hoje). A frase fala de ontem.'],
      explicacao: '"Pôde", com circunflexo, é passado. O acento diferencia de "pode" (presente).',
      outroJeito: 'Ontem → pôde (com chapéu). Hoje → pode.'
    },
    {
      id: 'pt-02-q05', tipo: 'pares',
      enunciado: 'Ligue cada palavra à sua classificação',
      pares: [['sábado', 'proparoxítona'], ['café', 'oxítona'], ['fácil', 'paroxítona'], ['pé', 'monossílabo tônico']],
      explicacao: 'SÁ-ba-do (antepenúltima), ca-FÉ (última), FÁ-cil (penúltima) e pé (uma sílaba só, forte).',
      outroJeito: 'Use o teste do grito em cada uma e conte as sílabas de trás para frente.'
    },
    {
      id: 'pt-02-q06', tipo: 'erro',
      frase: 'Os vereadores [tem] reunião toda segunda-feira.',
      correcao: 'têm',
      explicacao: 'O sujeito está no plural (os vereadores). No plural, "têm" leva circunflexo. Ele tem; eles têm.',
      outroJeito: 'Mais de um? Põe o chapéu: têm.'
    },
    {
      id: 'pt-02-q07', tipo: 'vf',
      afirmacao: 'A palavra "caju" deveria ter acento, porque é oxítona.',
      correta: false,
      explicacao: 'Só as oxítonas terminadas em A, E, O, EM e ENS levam acento. "Caju" termina em U, então fica sem acento, como "tatu" e "urubu".',
      outroJeito: 'Ser oxítona não basta: confira a terminação. Terminou em U? Sem acento.'
    },
    {
      id: 'pt-02-q08', tipo: 'multipla',
      enunciado: 'Por que "fácil" tem acento?',
      opcoes: ['É paroxítona terminada em L', 'Toda palavra com A forte tem acento', 'É oxítona terminada em L', 'É proparoxítona'], correta: 0,
      erradas: [null,
        'Essa regra não existe: "casa" tem A forte e não tem acento.',
        '"Fácil" é paroxítona (FÁ-cil), não oxítona.',
        '"Fácil" tem duas sílabas; não pode ser proparoxítona.'],
      explicacao: 'FÁ-cil: penúltima sílaba forte (paroxítona) e termina em L, que não está em A, E, O, EM, ENS. Por isso leva acento.',
      outroJeito: 'Paroxítona faz o contrário da oxítona. Oxítona em L não tem acento (funil); paroxítona em L tem (fácil).'
    },
    {
      id: 'pt-02-q09', tipo: 'completar',
      frase: 'Vou ___ o celular para carregar.',
      opcoes: ['pôr', 'por'], correta: 0,
      erradas: [null, '"Por", sem acento, é preposição: "passei por aqui". Aqui precisamos do verbo (colocar).'],
      explicacao: '"Pôr" é verbo (= colocar) e mantém o acento diferencial.',
      outroJeito: 'Troque por "colocar". Encaixou? É o verbo pôr, com acento.'
    },
    {
      id: 'pt-02-q10', tipo: 'ordenar',
      enunciado: 'Ordene os passos para saber se uma palavra tem acento',
      itens: ['Leia a palavra em voz alta', 'Descubra a sílaba mais forte', 'Classifique: oxítona, paroxítona ou proparoxítona', 'Aplique a regra da terminação'],
      explicacao: 'Primeiro a pronúncia, depois a sílaba forte, depois a classificação e por fim a regra da terminação.',
      outroJeito: 'Ouvir → achar o peso → dar o nome → conferir o final.'
    },
    {
      id: 'pt-02-q11', tipo: 'erro',
      frase: 'O [vôo] para Curitiba atrasou duas horas.',
      correcao: 'voo',
      explicacao: 'Palavras com OO e EE perderam o acento no Novo Acordo: voo, enjoo, leem, veem.',
      outroJeito: 'Letra dobrada = sem acento.'
    }
  ]
});
