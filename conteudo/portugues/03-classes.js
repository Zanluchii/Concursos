// Questões originais, escritas para este app.
CONTEUDO.registrarTopico({
  id: 'pt-03',
  mundo: 'pt',
  titulo: 'Classes de palavras',
  subtitulo: 'As 10 classes e como reconhecer cada uma',
  minutos: 10,
  youtube: 'classes de palavras morfologia concurso',

  teoria: [
    {
      titulo: 'Cada palavra tem uma profissão',
      html: `
        <p>Toda palavra faz um "trabalho" na frase. Veja:</p>
        <div class="anotada">
          <span><b>Nossa!</b><i>interjeição</i></span>
          <span><b>O</b><i>artigo</i></span>
          <span><b>ônibus</b><i>substantivo</i></span>
          <span><b>novo</b><i>adjetivo</i></span>
          <span><b>chegou</b><i>verbo</i></span>
          <span><b>bem</b><i>advérbio</i></span>
          <span><b>cedo</b><i>advérbio</i></span>
          <span><b>e</b><i>conjunção</i></span>
          <span><b>eu</b><i>pronome</i></span>
          <span><b>corri</b><i>verbo</i></span>
          <span><b>para</b><i>preposição</i></span>
          <span><b>ele</b><i>pronome</i></span>
        </div>`
    },
    {
      titulo: 'As 10 classes',
      html: `
        <table class="tab">
          <tr><th>Classe</th><th>O que faz</th><th>Exemplo</th></tr>
          <tr><td><b>Substantivo</b></td><td>dá nome</td><td>ônibus, Londrina</td></tr>
          <tr><td><b>Adjetivo</b></td><td>dá qualidade</td><td>ônibus <u>lotado</u></td></tr>
          <tr><td><b>Artigo</b></td><td>acompanha o nome</td><td>o, a, um, uma</td></tr>
          <tr><td><b>Numeral</b></td><td>quantidade, ordem</td><td>dois, segundo</td></tr>
          <tr><td><b>Pronome</b></td><td>substitui ou acompanha</td><td>ele, meu, este</td></tr>
          <tr><td><b>Verbo</b></td><td>ação, estado</td><td>correr, estar</td></tr>
          <tr><td><b>Advérbio</b></td><td>modo, tempo, lugar, intensidade</td><td>bem, ontem, aqui, muito</td></tr>
          <tr><td><b>Preposição</b></td><td>liga palavras</td><td>de, para, com</td></tr>
          <tr><td><b>Conjunção</b></td><td>liga ideias</td><td>e, mas, porque</td></tr>
          <tr><td><b>Interjeição</b></td><td>emoção</td><td>Ufa! Nossa!</td></tr>
        </table>`
    },
    {
      titulo: 'Quem muda e quem não muda',
      html: `
        <div class="duelo">
          <div><b>MUDAM</b><span>gênero, número, tempo</span><i>substantivo, adjetivo, artigo, numeral, pronome, verbo</i></div>
          <div><b>NÃO MUDAM</b><span>sempre iguais</span><i>advérbio, preposição, conjunção, interjeição</i></div>
        </div>
        <div class="macete">🧠 <b>Macete:</b> "<b>A</b> <b>P</b>reguiça <b>C</b>ome <b>I</b>nteira": <b>A</b>dvérbio, <b>P</b>reposição, <b>C</b>onjunção e <b>I</b>nterjeição são as 4 preguiçosas que nunca mudam.</div>`
    },
    {
      titulo: 'A classe depende do uso',
      html: `
        <ul class="esquema">
          <li><span>🍽️</span><div>"<b>O jantar</b> estava ótimo" → substantivo (tem artigo).<br>"Vamos <b>jantar</b>" → verbo.</div></li>
          <li><span>📏</span><div>"Prédio <b>alto</b>" → adjetivo (prédios <u>altos</u>).<br>"Ela fala <b>alto</b>" → advérbio (elas falam <u>alto</u>).</div></li>
          <li><span>🌗</span><div>"Ela está <b>meio</b> cansada" → advérbio (= um pouco), não muda.<br>"Comi <b>meia</b> pizza" → numeral (metade), concorda.</div></li>
        </ul>
        <div class="macete">🧠 <b>Teste do plural:</b> passe a frase para o plural. Se a palavra mudou junto, é adjetivo. Se ficou igual, é advérbio.</div>`
    }
  ],

  outroJeito: [
    {
      titulo: 'A frase é um programa',
      html: `
        <ul class="esquema">
          <li><span>📦</span><div><b>Substantivo</b> = o objeto: <code>onibus</code></div></li>
          <li><span>🏷️</span><div><b>Adjetivo</b> = atributo do objeto: <code>onibus.lotado</code></div></li>
          <li><span>⚙️</span><div><b>Verbo</b> = a função: <code>chegar()</code></div></li>
          <li><span>🎛️</span><div><b>Advérbio</b> = parâmetro da função (como, quando, onde): <code>chegar(cedo)</code></div></li>
          <li><span>🔗</span><div><b>Preposição e conjunção</b> = operadores que ligam: <code>&amp;&amp;</code>, <code>||</code></div></li>
          <li><span>🚨</span><div><b>Interjeição</b> = um <code>alert()</code> de emoção: Ufa!</div></li>
        </ul>`
    },
    {
      titulo: 'Teste do plural, passo a passo',
      html: `
        <p>"Ela fala <b>alto</b>" → "Elas falam <b>alto</b>". A palavra não mudou → <b>advérbio</b>.</p>
        <p>"O prédio <b>alto</b>" → "Os prédios <b>altos</b>". A palavra mudou → <b>adjetivo</b>.</p>`
    }
  ],

  macetes: [
    'A Preguiça Come Inteira: Advérbio, Preposição, Conjunção e Interjeição não mudam.',
    'Teste do plural: mudou junto → adjetivo; ficou igual → advérbio.',
    '"Meio" = um pouco → advérbio, não muda: "meio cansada".',
    'Com artigo antes, vira substantivo: o jantar, o porquê, o sim.'
  ],

  resumo: [
    'São <b>10 classes</b>: substantivo, adjetivo, artigo, numeral, pronome, verbo, advérbio, preposição, conjunção e interjeição.',
    '<b>Mudam</b>: substantivo, adjetivo, artigo, numeral, pronome e verbo. <b>Não mudam</b>: advérbio, preposição, conjunção e interjeição.',
    'A classe depende do <b>uso na frase</b>: "o jantar" (substantivo) × "vamos jantar" (verbo).',
    '<b>Teste do plural</b> separa adjetivo (muda) de advérbio (não muda).',
    '"<b>Meio</b>" com sentido de "um pouco" é advérbio: "ela está meio cansada".'
  ],

  flashcards: [
    { id: 'pt-03-f01', frente: 'Quais são as 4 classes que não mudam?', verso: '<b>A</b>dvérbio, <b>P</b>reposição, <b>C</b>onjunção e <b>I</b>nterjeição ("A Preguiça Come Inteira").' },
    { id: 'pt-03-f02', frente: '"Elas falam alto": "alto" é adjetivo ou advérbio?', verso: '<b>Advérbio</b>: no plural, continua "alto".' },
    { id: 'pt-03-f03', frente: 'Meio cansada ou meia cansada?', verso: '<b>Meio cansada</b>: "meio" = um pouco, advérbio, não muda.' },
    { id: 'pt-03-f04', frente: '"Vamos jantar": "jantar" é…', verso: '<b>verbo</b>. Em "o jantar", com artigo, seria substantivo.' },
    { id: 'pt-03-f05', frente: 'O que o adjetivo faz?', verso: 'Dá <b>qualidade</b> ao substantivo: ônibus <b>lotado</b>.' }
  ],

  exercicios: [
    {
      id: 'pt-03-q01', tipo: 'multipla',
      enunciado: 'Em "O ônibus lotado atrasou", a palavra "lotado" é:',
      opcoes: ['adjetivo', 'substantivo', 'verbo', 'advérbio'], correta: 0,
      erradas: [null,
        'Substantivo dá nome. Quem dá nome aqui é "ônibus".',
        'O verbo da frase é "atrasou". "Lotado" está descrevendo o ônibus.',
        'Advérbio modifica verbo. "Lotado" modifica o substantivo "ônibus".'],
      explicacao: '"Lotado" dá uma qualidade ao ônibus. Quem qualifica substantivo é o adjetivo.',
      outroJeito: 'Teste do plural: "Os ônibus lotados". "Lotado" mudou junto → adjetivo.'
    },
    {
      id: 'pt-03-q02', tipo: 'pares',
      enunciado: 'Ligue cada palavra à sua classe',
      pares: [['Ufa!', 'interjeição'], ['rapidamente', 'advérbio'], ['com', 'preposição'], ['mas', 'conjunção']],
      explicacao: '"Ufa!" expressa emoção; "rapidamente" indica modo; "com" liga palavras; "mas" liga ideias com sentido de oposição.',
      outroJeito: 'Palavras terminadas em -mente costumam ser advérbios de modo.'
    },
    {
      id: 'pt-03-q03', tipo: 'vf',
      afirmacao: 'Na frase "Elas falam alto", a palavra "alto" é adjetivo.',
      correta: false,
      explicacao: '"Alto" modifica o verbo "falam" (diz como elas falam) e não foi para o plural. É advérbio.',
      outroJeito: 'Teste do plural: não virou "altos" → advérbio.'
    },
    {
      id: 'pt-03-q04', tipo: 'multipla',
      enunciado: 'Qual grupo tem só classes que NÃO mudam (invariáveis)?',
      opcoes: ['advérbio, preposição, conjunção, interjeição', 'substantivo, verbo, adjetivo', 'artigo, numeral, advérbio', 'pronome, conjunção, verbo'], correta: 0,
      erradas: [null,
        'Substantivo, verbo e adjetivo mudam (gênero, número, tempo).',
        'Artigo e numeral mudam (o/os, um/uma).',
        'Pronome e verbo mudam (ele/eles, corro/corri).'],
      explicacao: 'As invariáveis são exatamente quatro: advérbio, preposição, conjunção e interjeição.',
      outroJeito: 'A Preguiça Come Inteira: A, P, C, I.'
    },
    {
      id: 'pt-03-q05', tipo: 'completar',
      frase: 'O ___ de hoje foi pesado.',
      enunciado: 'Qual palavra completa a frase funcionando como SUBSTANTIVO?',
      opcoes: ['treino', 'treinou', 'treinaremos', 'rapidamente'], correta: 0,
      erradas: [null,
        '"Treinou" é verbo e não combina com o artigo "o" antes.',
        '"Treinaremos" é verbo (futuro).',
        '"Rapidamente" é advérbio de modo.'],
      explicacao: 'Depois do artigo "o" vem um substantivo: "o treino".',
      outroJeito: 'Artigo é o "crachá" do substantivo: onde tem "o" ou "a", vem um nome.'
    },
    {
      id: 'pt-03-q06', tipo: 'erro',
      frase: 'Ela ficou [meia] cansada depois do treino.',
      correcao: 'meio',
      explicacao: 'Aqui "meio" significa "um pouco" e é advérbio. Advérbio não muda: "meio cansada", "meio cansados".',
      outroJeito: 'Troque por "um pouco": "ficou um pouco cansada". Encaixou? Então é "meio", sem mudar.'
    },
    {
      id: 'pt-03-q07', tipo: 'multipla',
      enunciado: 'Em "Vamos jantar cedo", a palavra "jantar" é:',
      opcoes: ['verbo', 'substantivo', 'adjetivo', 'advérbio'], correta: 0,
      erradas: [null,
        'Seria substantivo com artigo: "o jantar". Aqui ela indica uma ação.',
        'Adjetivo dá qualidade a um substantivo, e não há isso aqui.',
        'O advérbio da frase é "cedo".'],
      explicacao: '"Jantar" indica a ação que vamos fazer: é verbo.',
      outroJeito: 'Dá para conjugar? "Eu janto, nós jantamos" → verbo.'
    },
    {
      id: 'pt-03-q08', tipo: 'vf',
      afirmacao: 'Em "Comprei meia dúzia de ovos", "meia" concorda com "dúzia" porque indica metade.',
      correta: true,
      explicacao: 'Com sentido de metade, "meio" concorda com o substantivo: meia dúzia, meio quilo, meia hora.',
      outroJeito: 'Metade de algo → concorda. Um pouco → não muda.'
    },
    {
      id: 'pt-03-q09', tipo: 'ordenar',
      enunciado: 'Monte a frase na ordem: artigo + substantivo + adjetivo + verbo + advérbio',
      itens: ['O', 'ônibus', 'novo', 'chegou', 'cedo'],
      explicacao: 'O (artigo) ônibus (substantivo) novo (adjetivo) chegou (verbo) cedo (advérbio).',
      outroJeito: 'Comece pelo "crachá" (o), depois o nome, a qualidade, a ação e quando ela aconteceu.'
    },
    {
      id: 'pt-03-q10', tipo: 'multipla',
      enunciado: 'Em "Este celular é meu", as palavras "Este" e "meu" são:',
      opcoes: ['pronomes', 'artigos', 'adjetivos', 'advérbios'], correta: 0,
      erradas: [null,
        'Os artigos são só o, a, os, as, um, uma, uns, umas.',
        'Elas não dão qualidade: indicam posição (este) e posse (meu).',
        'Não modificam verbo, adjetivo ou advérbio.'],
      explicacao: '"Este" é pronome demonstrativo (aponta) e "meu" é pronome possessivo (indica dono).',
      outroJeito: 'Pronome aponta ou mostra de quem é: este, esse, aquele, meu, seu, nosso.'
    },
    {
      id: 'pt-03-q11', tipo: 'completar',
      frase: 'Ele treinou ___ ontem.',
      enunciado: 'Qual palavra completa a frase como ADVÉRBIO de intensidade?',
      opcoes: ['muito', 'academia', 'cansaço', 'musculação'], correta: 0,
      erradas: [null,
        '"Academia" é substantivo (nome de lugar).',
        '"Cansaço" é substantivo (nome de um estado).',
        '"Musculação" é substantivo (nome de atividade).'],
      explicacao: '"Muito" indica intensidade e modifica o verbo "treinou": é advérbio.',
      outroJeito: 'Pergunte ao verbo: "treinou quanto?" → muito. Resposta de "quanto" com verbo = advérbio de intensidade.'
    }
  ]
});
