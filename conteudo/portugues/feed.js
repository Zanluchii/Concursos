/*
  CARTÕES DO FEED
  Tipos: pergunta (múltipla escolha), vf, flashcard, macete, minilicao.
  "topico" diz de qual fase o cartão é. Cartões de fases que você já estudou
  aparecem primeiro. Conteúdo original, escrito para este app.
*/
CONTEUDO.registrarFeed([
  {
    id: 'pt-feed-01', topico: 'pt-01', tipo: 'macete',
    titulo: 'Os 4 porquês em 4 perguntas',
    texto: 'Tem "o" antes? → <b>porquê</b><br>Está no fim? → <b>por quê</b><br>Dá para trocar por "pois"? → <b>porque</b><br>Nenhum desses? → <b>por que</b>'
  },
  {
    id: 'pt-feed-02', topico: 'pt-01', tipo: 'pergunta',
    enunciado: 'Ninguém entendeu o ___ da mudança.',
    opcoes: ['porquê', 'por que', 'porque', 'por quê'], correta: 0,
    erradas: [null, 'Separado e sem acento é para pergunta ou "pelo qual".', '"Porque" é explicação (= pois).', 'Com acento e separado só no fim da frase.'],
    explicacao: 'Tem o artigo "o" antes: virou substantivo → porquê.'
  },
  {
    id: 'pt-feed-03', topico: 'pt-01', tipo: 'flashcard',
    frente: 'Mal ou mau?<br>"Ele se sentiu ___ depois do treino."',
    verso: '<b>mal</b>: o oposto é "se sentiu bem".'
  },
  {
    id: 'pt-feed-04', topico: 'pt-02', tipo: 'vf',
    afirmacao: '"Voo" e "enjoo" perderam o acento no Novo Acordo.',
    correta: true,
    explicacao: 'Letras dobradas (oo, ee) ficaram sem acento: voo, enjoo, leem, veem.'
  },
  {
    id: 'pt-feed-05', topico: 'pt-02', tipo: 'minilicao',
    titulo: 'Teste do grito',
    texto: 'Para achar a sílaba forte, fale a palavra como se chamasse alguém do outro lado da rua: "ca-FÉÉÉ!", "Ô-ni-bus!". A sílaba que você estica é a tônica.',
    exemplo: 'Lon-DRI-na → paroxítona · Pa-ra-NÁ → oxítona'
  },
  {
    id: 'pt-feed-06', topico: 'pt-02', tipo: 'pergunta',
    enunciado: 'Qual palavra se escreve SEM acento?',
    opcoes: ['ideia', 'papéis', 'sábado', 'também'], correta: 0,
    erradas: [null, 'Oxítona com ÉI mantém o acento: papéis.', 'Proparoxítona: sempre tem acento.', 'Oxítona terminada em EM: tem acento.'],
    explicacao: 'Paroxítona com ditongo aberto ÉI perdeu o acento no Novo Acordo: ideia.'
  },
  {
    id: 'pt-feed-07', topico: 'pt-03', tipo: 'macete',
    titulo: 'A Preguiça Come Inteira',
    texto: '<b>A</b>dvérbio, <b>P</b>reposição, <b>C</b>onjunção e <b>I</b>nterjeição: as 4 classes que <b>nunca mudam</b>.'
  },
  {
    id: 'pt-feed-08', topico: 'pt-03', tipo: 'vf',
    afirmacao: 'Em "Ela está meio cansada", o certo seria "meia cansada".',
    correta: false,
    explicacao: '"Meio" aqui é advérbio (= um pouco) e não muda: meio cansada.'
  },
  {
    id: 'pt-feed-09', topico: 'pt-03', tipo: 'flashcard',
    frente: '"Elas falam alto": "alto" é adjetivo ou advérbio?',
    verso: '<b>Advérbio</b>: no plural continua "alto".'
  },
  {
    id: 'pt-feed-10', topico: 'pt-02', tipo: 'pergunta',
    enunciado: 'Ontem ela não ___ vir à reunião.',
    opcoes: ['pôde', 'pode'], correta: 0,
    erradas: [null, '"Pode", sem acento, é presente. A frase fala de ontem.'],
    explicacao: '"Pôde", com circunflexo, é passado.'
  }
]);
