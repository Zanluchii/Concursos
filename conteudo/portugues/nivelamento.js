/*
  TESTE DE NIVELAMENTO DO MUNDO
  Cada questão indica o tópico que ela mede. Se você acertar todas as questões
  de um tópico (na ordem da trilha), esse tópico é marcado como dominado e pulado.
  Questões originais, escritas para este app.
*/
CONTEUDO.registrarNivelamento('pt', [
  {
    id: 'pt-niv-01', topico: 'pt-01', tipo: 'completar',
    frase: 'Não sei ___ ela saiu tão cedo.',
    opcoes: ['por que', 'porque', 'por quê', 'porquê'], correta: 0,
    erradas: [null, '"Porque" junto é explicação (= pois). Aqui equivale a "o motivo pelo qual".', '"Por quê" com acento só no fim da frase.', '"Porquê" é substantivo, vem com artigo.'],
    explicacao: 'No meio da frase, com sentido de "o motivo pelo qual": por que, separado e sem acento.'
  },
  {
    id: 'pt-niv-02', topico: 'pt-01', tipo: 'multipla',
    enunciado: 'Qual frase está correta?',
    opcoes: ['Ele é um mau aluno.', 'Ele foi mau na prova.', 'Ela dormiu mau.', 'O dia começou mau.'], correta: 0,
    erradas: [null, 'O certo é "foi mal" (oposto de "foi bem").', 'O certo é "dormiu mal" (oposto de "dormiu bem").', 'O certo é "começou mal" (oposto de "começou bem").'],
    explicacao: '"Mau aluno" é o oposto de "bom aluno": mau, com U.'
  },
  {
    id: 'pt-niv-03', topico: 'pt-01', tipo: 'multipla',
    enunciado: 'Qual palavra está escrita corretamente?',
    opcoes: ['pesquisar', 'analizar', 'realisar', 'avizar'], correta: 0,
    erradas: [null, 'Vem de "análise" (com S): analisar.', 'Vem de "real" (sem S): realizar.', 'Vem de "aviso" (com S): avisar.'],
    explicacao: '"Pesquisar" vem de "pesquisa", que tem S.'
  },
  {
    id: 'pt-niv-04', topico: 'pt-02', tipo: 'vf',
    afirmacao: '"Herói" tem acento, mas "heroico" não tem.',
    correta: true,
    explicacao: 'O acento de ÓI caiu só nas paroxítonas (heroico). Na oxítona "herói", ele continua.'
  },
  {
    id: 'pt-niv-05', topico: 'pt-02', tipo: 'multipla',
    enunciado: 'Qual frase está correta?',
    opcoes: ['Eles têm prova amanhã.', 'Eles tem prova amanhã.', 'Ele têm prova amanhã.', 'Eles tém prova amanhã.'], correta: 0,
    erradas: [null, 'No plural, "têm" leva circunflexo.', 'No singular é "tem", sem acento.', 'O acento de "têm" é circunflexo (^), não agudo.'],
    explicacao: 'Plural (eles) → têm, com circunflexo.'
  },
  {
    id: 'pt-niv-06', topico: 'pt-02', tipo: 'multipla',
    enunciado: 'Qual palavra é proparoxítona?',
    opcoes: ['lâmpada', 'caderno', 'café', 'fácil'], correta: 0,
    erradas: [null, 'ca-DER-no: paroxítona.', 'ca-FÉ: oxítona.', 'FÁ-cil: paroxítona.'],
    explicacao: 'LÂM-pa-da: a sílaba forte é a antepenúltima.'
  },
  {
    id: 'pt-niv-07', topico: 'pt-03', tipo: 'multipla',
    enunciado: 'Em "Ela ficou meio nervosa", a palavra "meio" é:',
    opcoes: ['advérbio', 'numeral', 'substantivo', 'adjetivo'], correta: 0,
    erradas: [null, 'Seria numeral com sentido de metade (meia pizza).', 'Não dá nome a nada aqui.', 'Não qualifica um substantivo; intensifica "nervosa".'],
    explicacao: '"Meio" = um pouco. Modifica o adjetivo "nervosa": é advérbio e não muda.'
  },
  {
    id: 'pt-niv-08', topico: 'pt-03', tipo: 'vf',
    afirmacao: 'Preposições, como "de" e "para", mudam de gênero e número.',
    correta: false,
    explicacao: 'Preposição é invariável: nunca muda.'
  },
  {
    id: 'pt-niv-09', topico: 'pt-03', tipo: 'multipla',
    enunciado: 'Em "Nossa! Que prova difícil!", a palavra "Nossa!" é:',
    opcoes: ['interjeição', 'pronome', 'substantivo', 'adjetivo'], correta: 0,
    erradas: [null, 'Aqui não indica posse; expressa espanto.', 'Não dá nome a nada.', 'Não qualifica nenhum substantivo.'],
    explicacao: 'Expressa emoção (espanto): é interjeição.'
  }
]);
