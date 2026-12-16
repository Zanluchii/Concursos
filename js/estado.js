/* Estado salvo no navegador + regras do jogo (XP, níveis, sequência,
   revisão espaçada, missões, conquistas). Tudo é salvo a cada resposta. */
const CHAVE = 'capi-concursos-v1';

function ehObj(x) { return x && typeof x === 'object' && !Array.isArray(x); }
function mesclar(base, s) {
  for (const k of Object.keys(s || {})) {
    if (ehObj(base[k]) && ehObj(s[k])) mesclar(base[k], s[k]); else base[k] = s[k];
  }
  return base;
}

const Estado = {
  d: null,
  padrao() {
    return {
      versao: 1, criado: hoje(), boasVindas: false, nome: '',
      tema: 'escuro', som: true, lembrete: false,
      xp: 0, moedas: 0,
      seq: { atual: 0, recorde: 0, ultimo: null, protetores: 1, total: 0 },
      dias: {},            // 'AAAA-MM-DD': { xp, q, a }
      topicos: {},         // 'pt-01': { status: 'feito' | 'pulado', melhor, vezes }
      nivelamento: {},     // 'pt': true
      baus: {},            // 'pt-3': true
      chefes: {},          // 'pt': true
      srs: {},             // id: { e, prox, erros, acertos, ultima, topico, dom, tipo }
      stats: { respostas: 0, acertos: 0, revisoesCertas: 0, licoes: 0, perfeitas: 0, feedVistos: 0, flash: 0, comboMax: 0, porTopico: {} },
      marcadas: {},        // id: data
      salvos: {},          // id: data
      sessao: null,        // lição em andamento (para continuar de onde parou)
      conquistas: {},
      missoes: { data: null, lista: [], bau: false },
      semana: { meta: 4 },
      loja: { itens: [], equipado: null },
      relampago: { recorde: 0 },
      stories: { data: null, vistos: [] },
      novoConcluido: null
    };
  },
  carregar() {
    let s = null;
    try { s = JSON.parse(localStorage.getItem(CHAVE)); } catch (e) {}
    this.d = mesclar(this.padrao(), s || {});
  },
  salvar() {
    try { localStorage.setItem(CHAVE, JSON.stringify(this.d)); }
    catch (e) { aviso('Não consegui salvar no navegador. Exporte seu progresso em Perfil > Ajustes.', '⚠️'); }
    if (window.Lembrete) Lembrete.marcar();
  },
  exportar() {
    const blob = new Blob([JSON.stringify(this.d, null, 1)], { type: 'application/json' });
    const a = el(`<a download="capi-progresso-${hoje()}.json"></a>`);
    a.href = URL.createObjectURL(blob);
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  },
  importar(arquivo) {
    return arquivo.text().then(txt => {
      const s = JSON.parse(txt);
      if (!ehObj(s) || typeof s.xp !== 'number' || !ehObj(s.seq)) throw new Error('arquivo inválido');
      this.d = mesclar(this.padrao(), s);
      this.salvar();
    });
  },
  apagar() { localStorage.removeItem(CHAVE); this.carregar(); }
};

/* ================== REGRAS DO JOGO ================== */
const Jogo = {
  NOMES: ['Calouro', 'Estudante', 'Aplicado', 'Focado', 'Concurseiro', 'Determinado', 'Classificado', 'Convocado', 'Nomeado', 'Servidor Aprovado'],
  INTERVALOS: [1, 7, 30],           // revisão espaçada: 1, 7 e 30 dias
  XP_REVISAO: [15, 25, 40],         // revisão vale mais que passar telas
  XP: { licao: 10, licaoRepetida: 5, feedPergunta: 8, feedVer: 2, licaoFim: 20, perfeita: 10, chefe: 100, nivelamento: 5, relampago: 3, simulado: 6, flash: 3 },
  eventos: [],                      // comemorações pendentes (subir de nível)

  /* ---------- Nível ---------- */
  xpDoNivel(n) { return 50 * n * (n - 1); },
  nivel(xp = Estado.d.xp) {
    let n = 1;
    while (xp >= this.xpDoNivel(n + 1)) n++;
    const ini = this.xpDoNivel(n), fim = this.xpDoNivel(n + 1);
    return { n, nome: this.NOMES[Math.min(n, 10) - 1], ini, fim, prog: (xp - ini) / (fim - ini), falta: fim - xp };
  },
  dia() { return Estado.d.dias[hoje()] ||= { xp: 0, q: 0, a: 0 }; },

  ganharXP(qtd) {
    if (!qtd || qtd <= 0) return 0;
    const antes = this.nivel().n;
    Estado.d.xp += qtd;
    this.dia().xp += qtd;
    this.estudouHoje();
    this.missao('xp', qtd);
    const depois = this.nivel().n;
    if (depois > antes) this.eventos.push({ tipo: 'nivel', n: depois });
    UI.hud();
    return qtd;
  },
  ganharMoedas(qtd) { Estado.d.moedas += qtd; UI.hud(true); },
  bonusCombo(combo) { return combo >= 10 ? 6 : combo >= 5 ? 4 : combo >= 3 ? 2 : 0; },

  /* ---------- Sequência de dias (com protetor) ---------- */
  estudouHoje() {
    const s = Estado.d.seq, h = hoje();
    if (s.ultimo === h) return;
    if (s.ultimo) {
      const pulados = difDias(s.ultimo, h) - 1;
      if (pulados <= 0) s.atual++;
      else if (s.protetores >= pulados) {
        s.protetores -= pulados; s.atual++;
        setTimeout(() => aviso(`Protetor usado! Sua sequência de ${s.atual} dias foi salva.`, '🛡️'), 600);
      } else s.atual = 1;
    } else s.atual = 1;
    s.ultimo = h; s.total++;
    s.recorde = Math.max(s.recorde, s.atual);
    if (s.atual > 1 && s.atual % 7 === 0 && s.protetores < 3) {
      s.protetores++;
      setTimeout(() => aviso(`${s.atual} dias seguidos! Você ganhou um protetor de sequência.`, '🛡️'), 900);
    }
    this.checarConquistas();
  },
  sequenciaVisivel() {
    const s = Estado.d.seq;
    if (!s.ultimo) return 0;
    const pulados = difDias(s.ultimo, hoje()) - 1;
    if (pulados <= 0 || s.protetores >= pulados) return s.atual;
    return 0;
  },

  /* ---------- Respostas e estatísticas ---------- */
  registrarResposta(q, certo) {
    const st = Estado.d.stats, dia = this.dia();
    st.respostas++; dia.q++;
    if (certo) { st.acertos++; dia.a++; this.missao('acerto', 1); }
    const tid = q.topico;
    if (tid) {
      const t = st.porTopico[tid] ||= { r: 0, a: 0 };
      t.r++; if (certo) t.a++;
    }
  },
  registrarCombo(c) {
    if (c > Estado.d.stats.comboMax) Estado.d.stats.comboMax = c;
    this.missao('combo', c);
  },

  /* ---------- Revisão espaçada (1, 7 e 30 dias) ---------- */
  srsErrou(q, respostaTexto) {
    const it = Estado.d.srs[q.id] ||= { e: 0, erros: 0, acertos: 0 };
    Object.assign(it, { e: 0, prox: somaDias(hoje(), 1), dom: false, topico: q.topico, tipo: q.tipo, ultima: respostaTexto || it.ultima || '', data: hoje() });
    it.erros++;
  },
  // Retorna o XP ganho
  srsRevisou(q, certo, respostaTexto) {
    const it = Estado.d.srs[q.id];
    if (!it) return 0;
    if (!certo) { this.srsErrou(q, respostaTexto); return 0; }
    const xp = this.XP_REVISAO[Math.min(it.e, 2)];
    it.acertos++; it.e++;
    if (it.e >= 3) { it.dom = true; it.prox = null; } else it.prox = somaDias(hoje(), this.INTERVALOS[it.e]);
    Estado.d.stats.revisoesCertas++;
    this.missao('revisao', 1);
    return xp;
  },
  pendente(id) { const it = Estado.d.srs[id]; return !!(it && !it.dom && it.prox && it.prox <= hoje()); },
  pendentes() { return Object.keys(Estado.d.srs).filter(id => this.pendente(id) && Banco.q(id)); },
  proximaRevisao() {
    const datas = Object.values(Estado.d.srs).filter(i => !i.dom && i.prox > hoje()).map(i => i.prox).sort();
    return datas[0] || null;
  },
  caderno() { return Object.entries(Estado.d.srs).filter(([id, i]) => i.erros > 0 && Banco.q(id) && i.tipo !== 'flashcard').map(([id, i]) => ({ id, ...i })); },

  /* ---------- Missões diárias ---------- */
  MISSOES: {
    licao: { txt: 'Complete 1 lição', n: 1, e: '📘' },
    acerto: { txt: 'Acerte 10 exercícios', n: 10, e: '🎯' },
    combo: { txt: 'Faça um combo de 5 acertos', n: 5, e: '🔥' },
    feed: { txt: 'Veja 8 cartões no feed', n: 8, e: '📱' },
    flash: { txt: 'Revise 5 flashcards', n: 5, e: '🃏' },
    xp: { txt: 'Ganhe 60 XP', n: 60, e: '⭐' },
    revisao: { txt: 'Acerte 3 revisões', n: 3, e: '🔁' }
  },
  gerarMissoes() {
    const m = Estado.d.missoes;
    if (m.data === hoje()) return;
    let semente = hoje().split('-').reduce((a, b) => a * 31 + Number(b), 7);
    const rnd = () => (semente = (semente * 9301 + 49297) % 233280) / 233280;
    const pega = lista => lista[Math.floor(rnd() * lista.length)];
    const a = pega(['licao', 'acerto']);
    const b = pega(['combo', 'feed', 'flash']);
    const c = this.pendentes().length >= 3 ? 'revisao' : 'xp';
    Estado.d.missoes = { data: hoje(), bau: false, lista: [a, b, c].map(t => ({ tipo: t, p: 0, feita: false })) };
  },
  missao(tipo, qtd) {
    this.gerarMissoes();
    const m = Estado.d.missoes;
    for (const it of m.lista) {
      if (it.tipo !== tipo || it.feita) continue;
      it.p = tipo === 'combo' ? Math.max(it.p, qtd) : it.p + qtd;
      const def = this.MISSOES[tipo];
      if (it.p >= def.n) {
        it.feita = true; it.p = def.n;
        Estado.d.moedas += 10;
        setTimeout(() => { aviso(`Missão cumprida: ${def.txt} (+10 🪙)`, '🏅'); Som.tocar('combo'); UI.hud(true); }, 400);
        if (m.lista.every(x => x.feita)) setTimeout(() => aviso('Baú do dia liberado! Abra na aba Missões.', '🎁'), 1500);
      }
    }
    UI.badges();
  },

  /* ---------- Semana ---------- */
  semana() {
    const ini = inicioSemana();
    const datas = Array.from({ length: 7 }, (_, i) => somaDias(ini, i));
    const estudados = datas.filter(x => Estado.d.dias[x]?.xp > 0).length;
    const xp = datas.reduce((s, x) => s + (Estado.d.dias[x]?.xp || 0), 0);
    const porSemana = {};
    for (const [dt, v] of Object.entries(Estado.d.dias)) {
      const s = inicioSemana(dt);
      if (s !== ini) porSemana[s] = (porSemana[s] || 0) + (v.xp || 0);
    }
    const recorde = Math.max(0, ...Object.values(porSemana));
    return { datas, estudados, xp, recorde, meta: Estado.d.semana.meta };
  },

  /* ---------- Conquistas ---------- */
  CONQUISTAS: [
    { id: 'primeira', e: '👣', nome: 'Primeiro passo', desc: 'Concluir 1 lição', ok: d => d.stats.licoes >= 1 },
    { id: 'perfeita', e: '💯', nome: 'Gabaritou', desc: 'Lição sem nenhum erro', ok: d => d.stats.perfeitas >= 1 },
    { id: 'combo5', e: '🔥', nome: 'Embalado', desc: 'Combo de 5 acertos', ok: d => d.stats.comboMax >= 5 },
    { id: 'combo10', e: '☄️', nome: 'Imparável', desc: 'Combo de 10 acertos', ok: d => d.stats.comboMax >= 10 },
    { id: 'seq3', e: '📅', nome: 'Constância', desc: '3 dias seguidos', ok: d => d.seq.recorde >= 3 },
    { id: 'seq7', e: '🗓️', nome: 'Semana firme', desc: '7 dias seguidos', ok: d => d.seq.recorde >= 7 },
    { id: 'seq30', e: '🏆', nome: 'Hábito de aprovado', desc: '30 dias seguidos', ok: d => d.seq.recorde >= 30 },
    { id: 'revisor', e: '🐘', nome: 'Memória de elefante', desc: '10 revisões certas', ok: d => d.stats.revisoesCertas >= 10 },
    { id: 'chefe', e: '🐉', nome: 'Caçador de chefão', desc: 'Vencer um chefão', ok: d => Object.keys(d.chefes).length >= 1 },
    { id: 'feed50', e: '📱', nome: 'Rolagem do bem', desc: '50 cartões no feed', ok: d => d.stats.feedVistos >= 50 },
    { id: 'raio', e: '⚡', nome: 'Raio', desc: '10 acertos no relâmpago', ok: d => d.relampago.recorde >= 10 },
    { id: 'olho', e: '🔍', nome: 'Olho vivo', desc: 'Marcar possível erro', ok: d => Object.keys(d.marcadas).length >= 1 },
    { id: 'coruja', e: '🦉', nome: 'Coruja', desc: 'Estudar depois das 22h', ok: () => new Date().getHours() >= 22 && Jogo.dia().xp > 0 },
    { id: 'cedo', e: '🌅', nome: 'Madrugador', desc: 'Estudar antes das 7h', ok: () => new Date().getHours() < 7 && Jogo.dia().xp > 0 },
    { id: 'nivel5', e: '⭐', nome: 'Concurseiro', desc: 'Chegar ao nível 5', ok: () => Jogo.nivel().n >= 5 }
  ],
  checarConquistas() {
    for (const c of this.CONQUISTAS) {
      if (Estado.d.conquistas[c.id]) continue;
      let ok = false; try { ok = c.ok(Estado.d); } catch (e) {}
      if (ok) {
        Estado.d.conquistas[c.id] = hoje();
        Estado.d.moedas += 15;
        setTimeout(() => { aviso(`Conquista: <b>${c.nome}</b> (+15 🪙)`, c.e); Som.tocar('bau'); }, 700);
      }
    }
  },

  /* ---------- Baú (recompensa aleatória) ---------- */
  abrirBau() {
    const r = Math.random();
    let premio;
    if (r < .15 && Estado.d.seq.protetores < 3) { Estado.d.seq.protetores++; premio = { e: '🛡️', txt: 'Protetor de sequência!' }; }
    else if (r < .35) { const x = 30; this.ganharXP(x); premio = { e: '⭐', txt: `+${x} XP` }; }
    else { const m = 20 + Math.floor(Math.random() * 4) * 10; Estado.d.moedas += m; premio = { e: '🪙', txt: `+${m} moedas` }; }
    return premio;
  }
};
