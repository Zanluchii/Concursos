/*
  LISTA DE MUNDOS (matérias) E TÓPICOS
  ------------------------------------
  - Cada mundo é uma matéria. Os tópicos vão do mais fácil ao mais difícil.
  - Para criar um tópico: escreva o arquivo (copie um de conteudo/portugues/)
    e coloque o caminho em "arquivo". Tópico sem arquivo aparece como "em breve".
  - "baus": depois de quais tópicos aparece um baú (contando a partir de 1).
  - Este arquivo também é lido pelo service worker (sw.js) para salvar tudo
    para uso sem internet, por isso usa "self" e não "window".
*/
self.CONTEUDO = {
  mundos: [
    {
      id: 'pt', materia: 'Português', nome: 'Vale das Palavras', icone: '📚',
      cor: '#8b5cf6', cor2: '#ec4899', sombra: '#6d28d9',
      nivelamento: 'portugues/nivelamento.js',
      feed: 'portugues/feed.js',
      baus: [3, 6, 9],
      topicos: [
        { id: 'pt-01', titulo: 'Ortografia', arquivo: 'portugues/01-ortografia.js' },
        { id: 'pt-02', titulo: 'Acentuação', arquivo: 'portugues/02-acentuacao.js' },
        { id: 'pt-03', titulo: 'Classes de palavras', arquivo: 'portugues/03-classes.js' },
        { id: 'pt-04', titulo: 'Interpretação de texto' },
        { id: 'pt-05', titulo: 'Sentido das palavras' },
        { id: 'pt-06', titulo: 'Pontuação' },
        { id: 'pt-07', titulo: 'Concordância nominal' },
        { id: 'pt-08', titulo: 'Concordância verbal' },
        { id: 'pt-09', titulo: 'Regência' },
        { id: 'pt-10', titulo: 'Crase' },
        { id: 'pt-11', titulo: 'Colocação pronominal' },
        { id: 'pt-12', titulo: 'Coesão e coerência' }
      ]
    },
    { id: 'rl', materia: 'Raciocínio Lógico', nome: 'Ilha dos Enigmas', icone: '🧩', cor: '#0ea5e9', cor2: '#22d3ee', sombra: '#0369a1', topicos: [] },
    { id: 'mt', materia: 'Matemática', nome: 'Cidade dos Números', icone: '🔢', cor: '#f97316', cor2: '#fbbf24', sombra: '#c2410c', topicos: [] },
    { id: 'in', materia: 'Informática', nome: 'Planeta Digital', icone: '💻', cor: '#22c55e', cor2: '#14b8a6', sombra: '#15803d', topicos: [] },
    { id: 'dc', materia: 'Direito Constitucional', nome: 'Fortaleza da Constituição', icone: '🏛️', cor: '#ef4444', cor2: '#f97316', sombra: '#b91c1c', topicos: [] },
    { id: 'da', materia: 'Direito Administrativo', nome: 'Torre da Administração', icone: '🏢', cor: '#6366f1', cor2: '#8b5cf6', sombra: '#4338ca', topicos: [] },
    { id: 'et', materia: 'Ética', nome: 'Jardim da Ética', icone: '🌱', cor: '#10b981', cor2: '#84cc16', sombra: '#047857', topicos: [] }
    // Futuro: { id: 'dp', materia: 'Direito Previdenciário', nome: 'Porto da Previdência', icone: '⚓', ... }
  ],

  // Preenchidos pelos arquivos de conteúdo:
  topicos: {},
  feed: [],
  nivelamento: {},

  registrarTopico(t) { this.topicos[t.id] = t; },
  registrarFeed(lista) { this.feed.push(...lista); },
  registrarNivelamento(mundo, lista) { this.nivelamento[mundo] = lista; },

  // Todos os arquivos de conteúdo (usado pelo app e pelo modo offline)
  arquivos() {
    const a = [];
    for (const m of this.mundos) {
      for (const t of m.topicos) if (t.arquivo) a.push(t.arquivo);
      if (m.nivelamento) a.push(m.nivelamento);
      if (m.feed) a.push(m.feed);
    }
    return a;
  }
};
