/* As 5 abas e as telas cheias (flashcards, caderno de erros, simulado, etc.) */
const Telas = {};

/* =========================== TRILHA =========================== */
Telas.trilha = function (main) {
  const d = Estado.d, nv = Jogo.nivel();
  const tela = el('<div class="tela" style="padding-bottom:150px"></div>');
  if (nv.falta <= (nv.fim - nv.ini) * 0.35) {
    tela.appendChild(el(`<div class="faltapouco" style="margin:0 0 8px">Falta pouco! ${nv.falta} XP pro nível ${nv.n + 1} <div class="barra"><i style="width:${Math.round(nv.prog * 100)}%"></i></div></div>`));
  }
  if (d.sessao && d.sessao.tipo !== 'relampago') {
    const s = d.sessao;
    const feitos = Object.values(s.respostas || {}).filter(r => r.certo).length;
    const b = el(`<button class="continuar"><span>▶ Continuar: ${esc(s.titulo)}<small>${s.fase === 'teoria' ? 'na explicação' : `${feitos} de ${s.unicos} certos até agora`}</small></span><b style="color:#c4b5fd">▶</b></button>`);
    b.onclick = () => Sessao.retomar();
    tela.appendChild(b);
  }
  for (const m of CONTEUDO.mundos) {
    if (!m.topicos.length) {
      tela.appendChild(el(`<div class="mundo-bloq"><span>${m.icone}</span><div><small>Em breve</small><br>${m.materia} · ${m.nome}</div></div>`));
      continue;
    }
    tela.appendChild(Telas.mundo(m));
  }
  main.appendChild(tela);
  // rola até a fase atual
  const atual = $('.no.atual', tela) || $('.no.chefe:not(.bloq)', tela);
  if (atual) setTimeout(() => {
    const y = atual.getBoundingClientRect().top - main.getBoundingClientRect().top + main.scrollTop - main.clientHeight * 0.45;
    main.scrollTo({ top: Math.max(0, y), behavior: d.novoConcluido ? 'smooth' : 'auto' });
  }, 30);
  if (d.novoConcluido) setTimeout(() => { d.novoConcluido = null; Estado.salvar(); }, 1500);
};

Telas.estadoMundo = function (m) {
  const d = Estado.d;
  const itens = [];
  let achouAtual = false;
  m.topicos.forEach((t, i) => {
    const reg = d.topicos[t.id];
    let st;
    if (reg?.status) st = 'feito';
    else if (!achouAtual) { achouAtual = true; st = t.arquivo ? 'atual' : 'breve'; }
    else st = t.arquivo ? 'bloq' : 'breve';
    itens.push({ tipo: 'topico', t, i, st, pulado: reg?.status === 'pulado' });
    if (m.baus?.includes(i + 1)) {
      const chave = `${m.id}-${i + 1}`;
      itens.push({ tipo: 'bau', chave, st: d.baus[chave] ? 'aberto' : (reg?.status ? 'pronto' : 'bloq') });
    }
  });
  const disponiveis = m.topicos.filter(t => t.arquivo);
  const liberado = disponiveis.length > 0 && disponiveis.every(t => d.topicos[t.id]?.status);
  itens.push({ tipo: 'chefe', st: d.chefes[m.id] ? 'feito' : liberado ? 'atual' : 'bloq' });
  return itens;
};

Telas.mundo = function (m) {
  const d = Estado.d;
  const box = el('<div class="mundo"></div>');
  box.style.setProperty('--mundo', m.cor); box.style.setProperty('--mundo2', m.cor2); box.style.setProperty('--mundo-d', m.sombra);
  const feitos = m.topicos.filter(t => d.topicos[t.id]?.status).length;
  const podeNivelar = m.nivelamento && !d.nivelamento[m.id] && feitos === 0;
  const topo = el(`<div class="mundo-topo"><div><small>${m.materia} · ${feitos}/${m.topicos.length}</small><b>${m.nome}</b></div>
    <div class="acoes">${podeNivelar ? '<button class="b-niv">🎯 Teste</button>' : ''}<button class="b-guia">📖 Guia</button></div></div>`);
  box.appendChild(topo);
  if ($('.b-niv', topo)) $('.b-niv', topo).onclick = () => UI.confirmarNivelamento(m.id);
  $('.b-guia', topo).onclick = () => Telas.guia(m);

  const itens = Telas.estadoMundo(m);
  const W = Math.min(480, innerWidth) - 28, cx = W / 2, gap = 100, y0 = 96;
  const desloc = [0, 60, 88, 60, 0, -60, -88, -60];
  const pts = itens.map((_, i) => ({ x: cx + desloc[i % 8] * Math.min(1, W / 360), y: y0 + i * gap }));
  const H = y0 + itens.length * gap + 20;
  const mapa = el(`<div class="mapa" style="height:${H}px"></div>`);
  let caminho = `M${pts[0].x} ${pts[0].y}`;
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; caminho += ` C${a.x} ${a.y + gap / 2} ${b.x} ${b.y - gap / 2} ${b.x} ${b.y}`; }
  const ultimoFeito = itens.reduce((acc, it, i) => (it.st === 'feito' || it.st === 'aberto' || (it.tipo === 'bau' && it.st === 'pronto')) ? i : acc, -1);
  let caminhoOuro = '';
  const ateOnde = Math.min(pts.length - 1, ultimoFeito + 1);
  if (ateOnde > 0) {
    caminhoOuro = `M${pts[0].x} ${pts[0].y}`;
    for (let i = 1; i <= ateOnde; i++) { const a = pts[i - 1], b = pts[i]; caminhoOuro += ` C${a.x} ${a.y + gap / 2} ${b.x} ${b.y - gap / 2} ${b.x} ${b.y}`; }
  }
  mapa.innerHTML = `<svg class="caminho" width="${W}" height="${H}"><path d="${caminho}" stroke="var(--card2)" stroke-width="16" fill="none" stroke-linecap="round"/>
    ${caminhoOuro ? `<path d="${caminhoOuro}" stroke="var(--ouro)" stroke-width="16" fill="none" stroke-linecap="round" opacity=".9"/>` : ''}
    <path d="${caminho}" stroke="rgba(255,255,255,.08)" stroke-width="3" stroke-dasharray="2 14" fill="none" stroke-linecap="round"/></svg>`;

  itens.forEach((it, i) => {
    const p = pts[i];
    let cls = 'no', conteudo = '', rotulo = '';
    if (it.tipo === 'topico') {
      const novo = d.novoConcluido === it.t.id;
      cls += it.st === 'feito' ? ' feito' : it.st === 'atual' ? ' atual' : ' bloq';
      if (novo) cls += ' novo';
      conteudo = it.st === 'feito' ? (it.pulado ? '⏭️' : '⭐') : it.st === 'atual' ? '📘' : it.st === 'breve' ? '⏳' : '🔒';
      rotulo = it.t.titulo;
    } else if (it.tipo === 'bau') {
      cls += ' bau ' + it.st;
      conteudo = it.st === 'aberto' ? '🧰' : '🎁';
      if (it.st === 'bloq') cls += ' bloq';
    } else {
      cls += ' chefe ' + (it.st === 'bloq' ? 'bloq' : it.st === 'feito' ? 'feito' : '');
      conteudo = it.st === 'feito' ? '🏆' : '🐉';
      rotulo = 'Chefão · simulado';
    }
    const b = el(`<button class="${cls}" style="left:${p.x}px;top:${p.y}px">${conteudo}</button>`);
    b.onclick = () => { Som.tocar('clique'); Telas.tocarNo(m, it); };
    mapa.appendChild(b);
    if (rotulo && it.st !== 'atual') mapa.appendChild(el(`<div class="rotulo" style="left:${p.x}px;top:${p.y + (it.tipo === 'chefe' ? 52 : 42)}px">${rotulo}</div>`));
    if (it.st === 'atual') {
      const bx = Math.max(110, Math.min(W - 110, p.x));
      mapa.appendChild(el(`<div class="balao" style="left:${bx}px;top:${p.y + (it.tipo === 'chefe' ? 56 : 46)}px">${it.tipo === 'chefe' ? 'Enfrentar · <span>Chefão</span>' : `Começar · <span>${it.t.titulo}</span>`}</div>`));
      const lado = p.x > cx ? -1 : 1;
      mapa.appendChild(el(`<div class="capi-pos" style="position:absolute;left:${p.x + lado * 105}px;top:${p.y + 6}px;width:84px;transform:translate(-50%,-50%)">${Capi.svg({ humor: Capi.humorDoDia(), classe: d.novoConcluido ? 'festa' : '' })}</div>`));
    }
  });
  box.appendChild(mapa);
  return box;
};

Telas.tocarNo = function (m, it) {
  const d = Estado.d;
  if (it.tipo === 'topico') {
    const tp = it.t, t = CONTEUDO.topicos[tp.id];
    if (it.st === 'breve') return UI.folha(`<h3>${Capi.svg({ humor: 'normal' })}${tp.titulo}</h3><p>Esta fase chega na próxima etapa do protótipo. Por enquanto, dá para jogar as 3 primeiras fases e o chefão.</p><button class="btn fantasma fecha">Entendi</button>`);
    if (it.st === 'bloq') return UI.folha(`<h3>🔒 ${tp.titulo}</h3><p>Complete a fase anterior para liberar esta.</p><button class="btn fantasma fecha">Ok</button>`);
    const emAndamento = d.sessao && d.sessao.topico === tp.id;
    const reg = d.topicos[tp.id];
    const f = UI.folha(`<h3>${it.st === 'feito' ? '⭐' : '📘'} ${t.titulo}</h3>
      <p>${t.subtitulo}<br><small>~${t.minutos} min · explicação + ${t.exercicios.length} exercícios${reg?.melhor ? ` · melhor resultado: ${reg.melhor}%` : ''}${it.pulado ? ' · pulada no teste de nível' : ''}</small></p>
      ${emAndamento ? '<button class="btn verde b-cont">▶ Continuar de onde parei</button><div style="height:10px"></div>' : ''}
      <button class="btn ${emAndamento ? 'fantasma' : 'verde'} b-ir">${it.st === 'feito' ? 'Praticar de novo' : emAndamento ? 'Recomeçar lição' : 'Começar lição ▶'}</button>
      ${it.st === 'feito' ? '<button class="link b-res">📖 Ver resumo do tópico</button>' : ''}`);
    const ir = () => { UI.fecharFolha(); Sessao.licao(tp.id); };
    $('.b-ir', f).onclick = () => {
      if (emAndamento) UI.modal({ titulo: 'Recomeçar?', texto: 'Você perde o andamento atual desta lição.', botoes: [{ txt: 'Recomeçar', cls: 'vermelho', acao: ir }, { txt: 'Cancelar', cls: 'fantasma' }] });
      else ir();
    };
    if ($('.b-cont', f)) $('.b-cont', f).onclick = () => { UI.fecharFolha(); Sessao.retomar(); };
    if ($('.b-res', f)) $('.b-res', f).onclick = () => { UI.fecharFolha(); Telas.resumoTopico(tp.id); };
  } else if (it.tipo === 'bau') {
    if (it.st === 'bloq') return UI.folha(`<h3>🎁 Baú trancado</h3><p>Complete a fase anterior para abrir.</p><button class="btn fantasma fecha">Ok</button>`);
    if (it.st === 'aberto') return UI.folha(`<h3>🧰 Baú aberto</h3><p>Você já pegou o prêmio deste baú.</p><button class="btn fantasma fecha">Ok</button>`);
    d.baus[it.chave] = hoje();
    const pr = Jogo.abrirBau(); Estado.salvar();
    Som.tocar('bau'); confete(60);
    UI.modal({ grande: pr.e, titulo: 'Baú aberto!', texto: pr.txt, botoes: [{ txt: 'Oba!', cls: 'ouro', acao: () => UI.render() }] });
    UI.hud(true);
  } else {
    if (it.st === 'bloq') return UI.folha(`<h3>🐉 Chefão do ${m.nome}</h3><p>Complete as fases do mundo para enfrentar o chefão. Ele é um simulado com todas as fases: você precisa de 70% para vencer.</p><button class="btn fantasma fecha">Ok</button>`);
    const ids = embaralhar(Banco.poolMundo(m.id)).slice(0, 12);
    const f = UI.folha(`<h3>${it.st === 'feito' ? '🏆' : '🐉'} Chefão do ${m.nome}</h3>
      <p>Simulado com ${ids.length} questões de todo o mundo, em 12 minutos. Acerte 70% para vencer.<br><small>A correção completa aparece no final, como numa prova. Nesta versão de teste, o chefão usa as fases já disponíveis.</small></p>
      <button class="btn vermelho b-ir">⚔️ Enfrentar</button>`);
    $('.b-ir', f).onclick = () => { UI.fecharFolha(); Sessao.simulado({ ids, minutos: 12, titulo: 'Chefão', tipo: 'chefao', mundo: m.id }); };
  }
};

Telas.guia = function (m) {
  const feitos = m.topicos.filter(t => Estado.d.topicos[t.id]?.status && CONTEUDO.topicos[t.id]);
  UI.folha(`<h3>📖 Guia do ${m.nome}</h3>
    <p>${feitos.length ? 'Resumos das fases que você já passou:' : 'Os resumos aparecem aqui conforme você completa as fases.'}</p>
    ${feitos.map(t => `<button class="opcao-grande" data-t="${t.id}"><div class="i">⭐</div><div><b>${t.titulo}</b><span>Ver resumo</span></div></button>`).join('')}
    ${Estado.d.nivelamento[m.id] ? '' : '<button class="opcao-grande b-niv"><div class="i">🎯</div><div><b>Teste de nível</b><span>9 questões para pular o que você já sabe</span></div></button>'}
    <button class="btn fantasma fecha">Fechar</button>`);
  $$('.folha [data-t]').forEach(b => b.onclick = () => { UI.fecharFolha(); Telas.resumoTopico(b.dataset.t); });
  const n = $('.folha .b-niv'); if (n) n.onclick = () => { UI.fecharFolha(); UI.confirmarNivelamento(m.id); };
};

Telas.resumoTopico = function (tid) {
  const t = CONTEUDO.topicos[tid];
  const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(t.youtube);
  UI.cheia(`Resumo`, `<div class="teoria"><span class="etiqueta">Resumo</span><h2>${t.titulo}</h2>
    <ul class="resumo-lista">${t.resumo.map(x => `<li>${x}</li>`).join('')}</ul>
    <div class="secao">Macetes</div>${t.macetes.map(x => `<div class="macete">🧠 ${x}</div>`).join('')}
    <div class="secao">Vídeos</div><a class="btn fantasma" href="${url}" target="_blank" rel="noopener">▶️ Buscar no YouTube</a>
    <p style="font-size:13px;color:var(--muted);margin-top:8px">Abre a busca pronta (precisa de internet). Não coloquei links diretos porque não consegui abrir e conferir os vídeos.</p></div>`);
};

/* =========================== FEED =========================== */
const Feed = {
  lista: [], idx: 0, vistosSessao: 0, acertosSessao: 0, respSessao: 0, xpSessao: 0, combo: 0, obs: null,

  montarLote(primeiro) {
    const d = Estado.d;
    const estudados = new Set(Object.keys(d.topicos).filter(k => d.topicos[k].status));
    const pend = Jogo.pendentes().map(id => Banco.q(id)).filter(q => Exercicios.UNICA.includes(q.tipo) || q.tipo === 'flashcard');
    const lote = pend.slice(0, 8).map(q => ({ q, origem: 'revisao' }));
    const usados = new Set(lote.map(x => x.q.id));
    if (primeiro) {
      const errosRec = Jogo.caderno().filter(i => !i.dom && !usados.has(i.id) && Exercicios.UNICA.includes(Banco.q(i.id).tipo)).sort((a, b) => (b.data || '').localeCompare(a.data || '')).slice(0, 3);
      errosRec.forEach(i => { lote.push({ q: Banco.q(i.id), origem: 'erro' }); usados.add(i.id); });
    }
    const vistos = d.feedVistos || {};
    const cards = CONTEUDO.feed.filter(c => !usados.has(c.id))
      .map(c => ({ c, peso: (estudados.has(c.topico) ? 0 : 1) * 10 + (vistos[c.id] || 0) * 3 + Math.random() * 2 }))
      .sort((a, b) => a.peso - b.peso).map(x => ({ q: Banco.q(x.c.id), origem: 'feed' }));
    // intercala novidade com revisão
    const res = [];
    while ((lote.length || cards.length) && res.length < 16) {
      if (lote.length) res.push(lote.shift());
      if (cards.length) res.push(cards.shift());
      if (cards.length && res.length % 3 === 0) res.push(cards.shift());
    }
    return res.slice(0, 16);
  },

  render(main) {
    this.lista = this.montarLote(true);
    this.vistosSessao = this.acertosSessao = this.respSessao = this.xpSessao = this.combo = 0;
    const feed = el('<div class="feed"></div>');
    main.appendChild(feed);
    const topo = el(`<div class="feed-topo"><div class="stories"></div><div class="feed-info"><span class="f-cont">Cartão 1</span><span class="f-combo oculto"></span></div></div>`);
    main.appendChild(topo);
    Stories.desenharAneis($('.stories', topo));
    this.obs = new IntersectionObserver(ents => ents.forEach(e => { if (e.isIntersecting) this.viu(e.target); }), { root: feed, threshold: .6 });
    this.adicionar(feed, this.lista);
  },

  adicionar(feed, lista) {
    lista.forEach((item, k) => {
      const card = this.cartao(item, k);
      feed.appendChild(card); this.obs.observe(card);
    });
    const r = this.cartaoResumo(feed);
    feed.appendChild(r); this.obs.observe(r);
  },

  viu(card) {
    if (card.dataset.visto) { this.atualizaInfo(card); return; }
    card.dataset.visto = '1';
    const id = card.dataset.id;
    if (id) {
      this.vistosSessao++;
      const d = Estado.d;
      d.feedVistos = d.feedVistos || {};
      d.feedVistos[id] = (d.feedVistos[id] || 0) + 1;
      d.stats.feedVistos++;
      Jogo.missao('feed', 1);
      const q = Banco.q(id);
      if (q && ['macete', 'minilicao'].includes(q.tipo)) this.xpSessao += Jogo.ganharXP(Jogo.XP.feedVer);
      Jogo.checarConquistas();
      Estado.salvar();
    }
    this.atualizaInfo(card);
  },
  atualizaInfo(card) {
    const all = $$('.fcard');
    const i = all.indexOf(card);
    const c = $('.f-cont');
    if (c) c.textContent = card.classList.contains('fresumo') ? 'Resumo' : `Cartão ${i + 1 - $$('.fresumo').filter(r => all.indexOf(r) < i).length}`;
  },

  rotulo(item) {
    const q = item.q;
    if (item.origem === 'revisao') { const it = Estado.d.srs[q.id]; return `🔁 Revisão de ${[1, 7, 30][Math.min(it?.e || 0, 2)]} dia${it?.e ? 's' : ''}`; }
    if (item.origem === 'erro') return '❌ Você errou esta';
    return { multipla: '❓ Pergunta', completar: '❓ Complete', vf: '⚖️ Verdadeiro ou falso', erro: '🔍 Ache o erro', flashcard: '🃏 Flashcard', macete: '💡 Macete', minilicao: '📖 Mini lição' }[q.tipo] || '';
  },

  cartao(item, k) {
    const q = item.q;
    const g = { multipla: 'g1', completar: 'g1', vf: 'g6', erro: 'g4', flashcard: 'g2', macete: 'g4', minilicao: 'g5' }[q.tipo] || 'g3';
    const card = el(`<section class="fcard ${item.origem === 'revisao' ? 'g3' : g}" data-id="${q.id}"><div class="ftipo">${this.rotulo(item)}</div><div class="fcorpo"></div><div class="facoes"></div>${k === 0 ? '<div class="deslize">⌃ deslize para cima</div>' : ''}</section>`);
    const corpo = $('.fcorpo', card), acoes = $('.facoes', card);
    const t = q.topico && CONTEUDO.topicos[q.topico];
    const alt = q.outroJeito || (t && t.macetes[0]);

    if (q.tipo === 'macete' || q.tipo === 'minilicao') {
      corpo.innerHTML = `<h2>${q.titulo}</h2><div class="ftexto">${q.texto}</div>${q.exemplo ? `<div class="fexemplo">${q.exemplo}</div>` : ''}`;
    } else if (q.tipo === 'flashcard') {
      corpo.innerHTML = `<div class="flip"><div class="in"><div class="lado"><div>${q.frente}</div><small>toque para virar</small></div><div class="lado verso"><div>${q.verso}</div></div></div></div>
        <div class="flip-acoes oculto"><button class="btn vermelho nao">🔁 Não sabia</button><button class="btn verde sim">✅ Sabia</button></div>`;
      const flip = $('.flip', corpo);
      flip.onclick = () => { flip.classList.toggle('virado'); Som.tocar('virar'); $('.flip-acoes', corpo).classList.remove('oculto'); };
      const responder = sabia => {
        $('.flip-acoes', corpo).innerHTML = `<div class="fexp" style="grid-column:span 2">${sabia ? 'Boa! ✅' : 'Sem problema: ele volta amanhã para você revisar. 🔁'}</div>`;
        this.resposta(q, sabia, item, sabia ? 'sabia' : 'não sabia');
        Estado.d.stats.flash++; Jogo.missao('flash', 1);
      };
      $('.nao', corpo).onclick = () => responder(false);
      $('.sim', corpo).onclick = () => responder(true);
    } else {
      const ctrl = Exercicios.montar(q, corpo, {
        aoMudar: () => {
          const r = ctrl.corrigir();
          if (q.tipo === 'vf') $$('.op', corpo).forEach(b => { if (!b.classList.contains('certa') && !b.classList.contains('errada')) b.classList.add('apagado'); });
          corpo.appendChild(el(`<div class="fexp">${r.certo ? '✅ <b>Isso!</b> ' : `❌ <b>Resposta certa: ${r.certa}.</b> `}${q.explicacao || ''}</div>`));
          this.resposta(q, r.certo, item, r.resposta);
        }
      });
      $$('.ex-tipo', corpo).forEach(x => x.remove());
    }
    if (q.tipo !== 'macete' && q.tipo !== 'minilicao') {
      const mk = el(`<button class="${Estado.d.marcadas[q.id] ? 'marcado' : ''}">${Estado.d.marcadas[q.id] ? '⚑ Marcada' : '⚑ Possível erro'}</button>`);
      mk.onclick = () => UI.marcarQuestao(q.id, mk);
      acoes.appendChild(mk);
    }
    const sv = el(`<button class="${Estado.d.salvos[q.id] ? 'marcado' : ''}">${Estado.d.salvos[q.id] ? '🔖 Salvo' : '🔖 Salvar'}</button>`);
    sv.onclick = () => {
      if (Estado.d.salvos[q.id]) { delete Estado.d.salvos[q.id]; sv.textContent = '🔖 Salvar'; sv.classList.remove('marcado'); }
      else { Estado.d.salvos[q.id] = hoje(); sv.textContent = '🔖 Salvo'; sv.classList.add('marcado'); aviso('Salvo! Está em Treinar > Salvos.', '🔖'); }
      Estado.salvar();
    };
    acoes.appendChild(sv);
    if (alt && q.tipo !== 'macete') {
      const ob = el('<button>💬 Outro jeito</button>');
      ob.onclick = () => { ob.remove(); corpo.appendChild(el(`<div class="fexp">💡 ${alt}</div>`)); Som.tocar('virar'); };
      acoes.appendChild(ob);
    }
    return card;
  },

  resposta(q, certo, item, respTxt) {
    let xp = 0;
    if (q.tipo !== 'flashcard') { Jogo.registrarResposta(q, certo); this.respSessao++; }
    if (certo) { this.acertosSessao++; this.combo++; } else this.combo = 0;
    if (item.origem === 'revisao' && Jogo.pendente(q.id)) xp = Jogo.srsRevisou(q, certo, respTxt);
    else if (!certo) Jogo.srsErrou(q, respTxt);
    else xp = q.tipo === 'flashcard' ? Jogo.XP.flash : Jogo.XP.feedPergunta;
    if (certo) xp += Jogo.bonusCombo(this.combo);
    Jogo.registrarCombo(this.combo);
    this.xpSessao += Jogo.ganharXP(xp);
    const fc = $('.f-combo');
    if (fc) { fc.classList.toggle('oculto', this.combo < 2); fc.textContent = `🔥 Combo x${this.combo}`; }
    Som.tocar(certo ? 'acerto' : 'erro'); if (!certo) vibrar(80);
    if (certo && xp) aviso(`+${xp} XP`, '⭐');
    Jogo.checarConquistas();
    Estado.salvar();
  },

  cartaoResumo(feed) {
    const card = el(`<section class="fcard g5 fresumo"></section>`);
    const pintar = () => {
      card.innerHTML = `${Capi.svg({ humor: 'feliz', classe: 'festa' })}
        <h2>Olha o que você fez!</h2>
        <div class="stats">
          <div class="stat"><small>Cartões</small><b>${this.vistosSessao}</b></div>
          <div class="stat"><small>Acertos</small><b>${this.acertosSessao}</b></div>
          <div class="stat"><small>XP ganho</small><b>+${this.xpSessao}</b></div>
          <div class="stat"><small>Sequência</small><b>🔥 ${Jogo.sequenciaVisivel()}</b></div>
        </div>
        <button class="btn verde mais">Continuar rolando</button>
        <button class="link parar" style="color:#fff">Parar por aqui 👋</button>`;
      $('.mais', card).onclick = () => { Som.tocar('clique'); this.adicionar(feed, this.montarLote(false)); setTimeout(() => card.nextElementSibling?.scrollIntoView({ behavior: 'smooth' }), 50); };
      $('.parar', card).onclick = () => { UI.ir('trilha'); setTimeout(() => UI.celebrar(), 300); };
    };
    pintar();
    const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { pintar(); if (this.vistosSessao) confete(50); } }, { root: feed, threshold: .6 });
    o.observe(card);
    return card;
  }
};
Telas.feed = main => Feed.render(main);

/* =========================== STORIES =========================== */
const Stories = {
  defs() {
    const d = Estado.d;
    const disp = Object.values(CONTEUDO.topicos);
    const estudados = disp.filter(t => d.topicos[t.id]?.status);
    const base = estudados.length ? estudados : disp.slice(0, 1);
    const pend = Jogo.pendentes();
    const topPend = [...new Set(pend.map(id => Banco.q(id).topico))].map(id => CONTEUDO.topicos[id]).filter(Boolean);
    const rev = pend.length
      ? [{ html: `<h2>Revisão do dia 🔁</h2><p>Hoje você tem <b>${pend.length}</b> ${pend.length > 1 ? 'itens' : 'item'} para revisar. Antes, relembre:</p>` },
        ...topPend.slice(0, 4).map(t => ({ html: `<h2>${t.titulo}</h2>${t.resumo.slice(0, 3).map(x => `<div class="bloco">${x}</div>`).join('')}` })),
        { html: `<h2>Bora revisar?</h2><p>Revisão vale mais XP que conteúdo novo. ⭐</p><button class="btn verde st-rev" style="margin-top:14px">Revisar agora (${pend.length})</button>` }]
      : [{ html: `<h2>Nada para revisar hoje 🎉</h2><p>Quando você errar algo, ele volta aqui depois de 1, 7 e 30 dias.</p>${base[0] ? `<div class="bloco">💡 ${base[0].macetes[0]}</div>` : ''}` }];
    const erros = Jogo.caderno().sort((a, b) => (b.data || '').localeCompare(a.data || '')).slice(0, 8);
    const errosS = erros.length
      ? erros.map(i => { const q = Banco.q(i.id); return { html: `<h2 style="font-size:21px">${Exercicios.textoEnunciado(q)}</h2>${i.ultima ? `<div class="bloco no">❌ Você respondeu: ${esc(i.ultima)}</div>` : ''}<div class="bloco ok">✅ Certo: ${Exercicios.textoCerto(q)}</div><div class="bloco">${q.explicacao || ''}</div>` }; })
      : [{ html: '<h2>Nenhum erro guardado 🙌</h2><p>Os seus erros aparecem aqui, com a resposta certa e a explicação.</p>' }];
    const macetes = base.flatMap(t => t.macetes.map(m => ({ html: `<span class="ftipo">💡 ${t.titulo}</span><h2 style="margin-top:10px">${m}</h2>` }))).slice(0, 8);
    const cards = base.flatMap(t => t.flashcards).slice(0, 6).map(f => ({ html: `<h2>${f.frente}</h2><div class="bloco ok">${f.verso}</div>` }));
    return [
      { id: 'rev', nome: 'Revisão', e: '🔁', slides: rev },
      { id: 'erros', nome: 'Erros', e: '❌', slides: errosS },
      { id: 'macetes', nome: 'Macetes', e: '💡', slides: macetes },
      { id: 'cards', nome: 'Cards', e: '🃏', slides: cards }
    ];
  },
  vistos() { const s = Estado.d.stories; if (s.data !== hoje()) { s.data = hoje(); s.vistos = []; } return s.vistos; },
  desenharAneis(box) {
    box.innerHTML = '';
    const v = this.vistos();
    for (const st of this.defs()) {
      const b = el(`<button class="story ${v.includes(st.id) ? 'visto' : ''}"><div class="anel"><div>${st.e}</div></div>${st.nome}</button>`);
      b.onclick = () => this.abrir(st.id, box);
      box.appendChild(b);
    }
  },
  abrir(id, aneis) {
    const st = this.defs().find(x => x.id === id);
    let i = 0, t = null;
    const v = el(`<div class="story-view"><div class="story-barras">${st.slides.map(() => '<i><b></b></i>').join('')}</div>
      <div class="story-cab"><span style="font-size:24px">${st.e}</span> ${st.nome}<button class="x">✕</button></div>
      <div class="story-corpo"></div></div>`);
    document.body.appendChild(v);
    const fechar = (doVoltar) => { clearTimeout(t); v.remove(); if (!this.vistos().includes(id)) this.vistos().push(id); Estado.salvar(); if (aneis) this.desenharAneis(aneis); if (!doVoltar) UI.desempilhar(); };
    UI.empilhar(() => fechar(true));
    const mostrar = () => {
      clearTimeout(t);
      if (i >= st.slides.length) return fechar();
      $$('.story-barras i', v).forEach((b, k) => { b.className = k < i ? 'feito' : k === i ? 'atual' : ''; });
      const barra = $$('.story-barras i', v)[i]; barra.style.setProperty('--dur', '7s');
      const corpo = $('.story-corpo', v);
      corpo.innerHTML = `<div class="story-toque esq"></div><div class="story-toque dir"></div><div style="position:relative;z-index:3;pointer-events:none">${st.slides[i].html}</div>`;
      $$('button', corpo).forEach(b => b.style.pointerEvents = 'auto');
      $('.story-toque.esq', corpo).onclick = () => { i = Math.max(0, i - 1); mostrar(); };
      $('.story-toque.dir', corpo).onclick = () => { i++; mostrar(); };
      const rv = $('.st-rev', corpo);
      if (rv) rv.onclick = () => { fechar(); const ids = Jogo.pendentes().filter(id => Banco.q(id).tipo !== 'flashcard'); if (ids.length) Sessao.revisao(ids); else Telas.flashcards(); };
      t = setTimeout(() => { i++; mostrar(); }, 7000);
    };
    $('.x', v).onclick = () => fechar();
    mostrar();
  }
};

/* =========================== TREINAR =========================== */
Telas.treinar = function (main) {
  const d = Estado.d;
  const pend = Jogo.pendentes();
  const pendEx = pend.filter(id => Banco.q(id).tipo !== 'flashcard');
  const cad = Jogo.caderno().filter(i => !i.dom);
  const prox = Jogo.proximaRevisao();
  const tela = el(`<div class="tela"><h1 class="titulo">Treinar 🎯</h1>
    <div class="grade">
      <button class="tile t1 largo b-rev"><span class="e">🔁</span>${pendEx.length ? `<span class="num">${pendEx.length}</span>` : ''}<b>Revisão do dia</b><small>${pendEx.length ? 'O que você errou está voltando: vale mais XP' : prox ? `Nada para hoje 🎉 Próxima em ${difDias(hoje(), prox)} dia(s)` : 'Nada para revisar ainda'}</small></button>
      <button class="tile t2 b-flash"><span class="e">🃏</span><b>Flashcards</b><small>vire e teste a memória</small></button>
      <button class="tile t3 b-cad"><span class="e">📕</span>${cad.length ? `<span class="num">${cad.length}</span>` : ''}<b>Caderno de erros</b><small>seus erros com explicação</small></button>
      <button class="tile t4 b-rel"><span class="e">⚡</span><b>Desafio relâmpago</b><small>60 s · recorde ${d.relampago.recorde}</small></button>
      <button class="tile t6 b-salvos"><span class="e">🔖</span><b>Salvos e marcados</b><small>${Object.keys(d.salvos).length} salvos · ${Object.keys(d.marcadas).length} ⚑</small></button>
      <button class="tile t5 largo b-sim"><span class="e">📝</span><b>Teste ou simulado</b><small>escolha matérias, quantidade de questões e tempo</small></button>
    </div></div>`);
  $('.b-rev', tela).onclick = () => pendEx.length ? Sessao.revisao(pendEx) : aviso(prox ? 'Nada para revisar hoje. Que tal o feed?' : 'Faça uma lição primeiro: o que você errar volta aqui.', '🔁');
  $('.b-flash', tela).onclick = () => Telas.flashcards();
  $('.b-cad', tela).onclick = () => Telas.caderno();
  $('.b-rel', tela).onclick = () => Sessao.relampago();
  $('.b-salvos', tela).onclick = () => Telas.salvos();
  $('.b-sim', tela).onclick = () => Telas.configSimulado();
  main.appendChild(tela);
};

Telas.flashcards = function () {
  const d = Estado.d;
  const devidos = Jogo.pendentes().filter(id => Banco.q(id).tipo === 'flashcard');
  const outros = embaralhar(Banco.flashcards().filter(id => !devidos.includes(id)));
  const deck = [...devidos, ...outros].slice(0, 10);
  let i = 0, sabia = 0;
  const c = UI.cheia('Flashcards', '');
  const corpo = $('.cheia-corpo', c);
  const desenhar = () => {
    if (i >= deck.length) {
      corpo.innerHTML = `<div class="resultado">${Capi.svg({ humor: 'feliz', classe: 'festa' })}<h2>Baralho concluído!</h2><p>Você sabia ${sabia} de ${deck.length}. Os que você não sabia voltam amanhã.</p></div>`;
      Som.tocar('vitoria'); confete(60); return;
    }
    const q = Banco.q(deck[i]);
    corpo.innerHTML = `<div class="ex-tipo">${i + 1} de ${deck.length} ${devidos.includes(q.id) ? '· 🔁 revisão' : ''}</div>
      <div class="fcard g2" style="height:auto;padding:16px;border-radius:24px;margin-top:6px"><div class="flip"><div class="in"><div class="lado"><div>${q.frente}</div><small>toque para virar</small></div><div class="lado verso"><div>${q.verso}</div></div></div></div>
      <div class="flip-acoes oculto"><button class="btn vermelho nao">🔁 Não sabia</button><button class="btn verde sim">✅ Sabia</button></div></div>`;
    const flip = $('.flip', corpo);
    flip.onclick = () => { flip.classList.toggle('virado'); Som.tocar('virar'); $('.flip-acoes', corpo).classList.remove('oculto'); };
    const resp = ok => {
      if (ok) { sabia++; if (Jogo.pendente(q.id)) Jogo.ganharXP(Jogo.srsRevisou(q, true)); else Jogo.ganharXP(Jogo.XP.flash); Som.tocar('acerto'); }
      else { Jogo.srsErrou(q, 'não sabia'); Som.tocar('erro'); }
      d.stats.flash++; Jogo.missao('flash', 1); Estado.salvar();
      i++; desenhar();
    };
    $('.nao', corpo).onclick = () => resp(false);
    $('.sim', corpo).onclick = () => resp(true);
  };
  desenhar();
};

Telas.caderno = function () {
  const itens = Jogo.caderno().sort((a, b) => (b.data || '').localeCompare(a.data || ''));
  const ativos = itens.filter(i => !i.dom);
  const html = itens.length ? `
    <p style="color:var(--muted);margin-bottom:12px">Cada erro volta para revisão em 1, 7 e 30 dias. Acertou as três vezes? Dominado! 🐘</p>
    ${ativos.length ? `<button class="btn verde b-treinar" style="margin-bottom:16px">Treinar meus erros (${ativos.length})</button>` : ''}
    ${itens.map(i => {
      const q = Banco.q(i.id);
      return `<div class="card erro-item"><div class="q">${Exercicios.textoEnunciado(q)}</div>
        <div class="r">${i.ultima ? `<span>❌ Você: ${esc(i.ultima)}</span>` : ''}<span>✅ Certo: <b>${Exercicios.textoCerto(q)}</b></span><small>${q.explicacao || ''}</small></div>
        <div class="meta"><span>${i.dom ? '🐘 Dominado' : `Próxima revisão: ${i.prox === hoje() ? 'hoje' : i.prox <= hoje() ? 'atrasada' : new Date(paraData(i.prox)).toLocaleDateString('pt-BR')}`}</span>
        <span class="estagios">${[0, 1, 2].map(k => `<i class="${i.e > k ? 'on' : ''}"></i>`).join('')}</span></div></div>`;
    }).join('')}`
    : `<div class="vazio">${Capi.svg({ humor: 'feliz' })}<b>Caderno vazio</b><p>Quando você errar uma questão, ela aparece aqui com a explicação.</p></div>`;
  const c = UI.cheia('Caderno de erros', html);
  const b = $('.b-treinar', c);
  if (b) b.onclick = () => { UI.fecharCheia(); Sessao.erros(ativos.map(i => i.id)); };
};

Telas.salvos = function () {
  const d = Estado.d;
  const item = id => { const q = Banco.q(id); if (!q) return ''; return `<div class="card erro-item"><div class="q">${q.titulo || Exercicios.textoEnunciado(q)}</div>${q.texto ? `<small>${q.texto}</small>` : q.tipo ? `<span>✅ ${Exercicios.textoCerto(q) || ''}</span>` : ''}<div class="meta"><span>${id}</span></div></div>`; };
  const sal = Object.keys(d.salvos), mar = Object.keys(d.marcadas);
  UI.cheia('Salvos e marcados', `
    <div class="secao" style="margin-top:4px">🔖 Salvos (${sal.length})</div>
    ${sal.length ? sal.map(item).join('') : '<p style="color:var(--muted)">Toque em 🔖 Salvar no feed para guardar cartões aqui.</p>'}
    <div class="secao">⚑ Marcados com possível erro (${mar.length})</div>
    <p style="color:var(--muted);margin-bottom:10px;font-size:14px">Me mande os códigos abaixo (ex.: pt-01-q03) e o que achou estranho, que eu confiro e corrijo.</p>
    ${mar.length ? mar.map(item).join('') : '<p style="color:var(--muted)">Nenhuma questão marcada.</p>'}`);
};

Telas.configSimulado = function (pre = {}) {
  const disp = CONTEUDO.mundos.filter(m => m.topicos.some(t => t.arquivo));
  const cfg = { mundos: disp.map(m => m.id), n: pre.n || 10, min: pre.min ?? 15 };
  const c = UI.cheia(pre.titulo || 'Teste ou simulado', `
    <p style="color:var(--muted);margin-bottom:14px">Monte do seu jeito. A correção completa, com o porquê de cada alternativa, aparece no final.</p>
    <div class="secao" style="margin-top:4px">Matérias</div>
    <div class="chips-sel c-mat">${CONTEUDO.mundos.map(m => `<button data-m="${m.id}" class="${cfg.mundos.includes(m.id) ? 'on' : ''}" ${m.topicos.some(t => t.arquivo) ? '' : 'disabled'}>${m.icone} ${m.materia}${m.topicos.some(t => t.arquivo) ? '' : ' (em breve)'}</button>`).join('')}</div>
    <div class="secao">Quantidade de questões</div>
    <div class="chips-sel c-n">${[5, 10, 20, 30].map(n => `<button data-n="${n}" class="${cfg.n === n ? 'on' : ''}">${n}</button>`).join('')}</div>
    <div class="secao">Tempo</div>
    <div class="chips-sel c-t">${[0, 5, 10, 15, 20, 30, 60].map(t => `<button data-t="${t}" class="${cfg.min === t ? 'on' : ''}">${t ? t + ' min' : 'Sem limite'}</button>`).join('')}</div>
    <p class="aviso-pool" style="color:var(--muted);font-size:13.5px;margin-top:16px"></p>`, `<button class="btn verde b-ir">Começar ▶</button>`);
  const pool = () => cfg.mundos.flatMap(m => Banco.poolMundo(m));
  const atual = () => { const p = pool().length; $('.aviso-pool', c).textContent = p < cfg.n ? `Por enquanto há ${p} questões disponíveis nas matérias escolhidas; o teste terá ${p}.` : `${p} questões disponíveis no banco.`; };
  $$('.c-mat button', c).forEach(b => b.onclick = () => { const m = b.dataset.m; cfg.mundos = cfg.mundos.includes(m) ? cfg.mundos.filter(x => x !== m) : [...cfg.mundos, m]; b.classList.toggle('on'); atual(); });
  $$('.c-n button', c).forEach(b => b.onclick = () => { cfg.n = +b.dataset.n; $$('.c-n button', c).forEach(x => x.classList.toggle('on', x === b)); atual(); });
  $$('.c-t button', c).forEach(b => b.onclick = () => { cfg.min = +b.dataset.t; $$('.c-t button', c).forEach(x => x.classList.toggle('on', x === b)); });
  $('.b-ir', c).onclick = () => {
    const ids = embaralhar(pool()).slice(0, cfg.n);
    if (!ids.length) return aviso('Escolha pelo menos uma matéria.', '⚠️');
    UI.fecharCheia();
    Sessao.simulado({ ids, minutos: cfg.min || null, titulo: 'Simulado' });
  };
  atual();
};

/* =========================== MISSÕES =========================== */
Telas.missoes = function (main) {
  Jogo.gerarMissoes();
  const d = Estado.d, m = d.missoes, sem = Jogo.semana();
  const todas = m.lista.every(x => x.feita);
  const dias = ['S', 'T', 'Q', 'Q', 'S', 'S', 'D'];
  const pctRec = sem.recorde ? Math.min(100, Math.round(sem.xp / sem.recorde * 100)) : 100;
  const tela = el(`<div class="tela"><h1 class="titulo">Missões 🎁</h1>
    <div class="secao" style="margin-top:4px">Missões de hoje</div>
    ${m.lista.map(it => { const def = Jogo.MISSOES[it.tipo]; return `<div class="card missao ${it.feita ? 'feita' : ''}"><div class="i">${it.feita ? '✅' : def.e}</div><div class="t"><b>${def.txt}</b><div class="barra verde"><i style="width:${Math.round(it.p / def.n * 100)}%"></i></div></div><div class="rec">${it.feita ? 'Feita!' : `${it.p}/${def.n}`}<br>+10 🪙</div></div>`; }).join('')}
    <div class="card bau-dia ${todas && !m.bau ? 'pronto' : ''}" style="margin-top:10px"><span class="e">${m.bau ? '🧰' : '🎁'}</span><div style="flex:1"><b>Baú do dia</b><br><small>${m.bau ? 'Já aberto hoje. Volte amanhã!' : todas ? 'Liberado! Toque para abrir.' : 'Complete as 3 missões para abrir.'}</small></div>${todas && !m.bau ? '<button class="btn ouro pequeno b-bau">Abrir</button>' : ''}</div>

    <div class="secao">Meta da semana</div>
    <div class="card">
      <div class="linha-flex"><div><span class="grande-num">${sem.estudados}</span> <b style="color:var(--muted)">de ${sem.meta} dias</b></div><div class="esp"></div>
        <div class="passo"><button class="b-menos">−</button><button class="b-mais">+</button></div></div>
      <div class="semana">${sem.datas.map((x, i) => `<div><i class="${d.dias[x]?.xp > 0 ? 'on' : ''} ${x === hoje() ? 'hoje' : ''}">${d.dias[x]?.xp > 0 ? '✓' : ''}</i>${dias[i]}</div>`).join('')}</div>
      <small style="display:block;margin-top:10px">${sem.estudados >= sem.meta ? 'Meta batida! 🎉 Tudo que vier agora é bônus.' : 'Você escolhe quantos dias, não quais. Encaixe onde der.'}</small>
    </div>

    <div class="secao">Desafio da semana: você contra você</div>
    <div class="card">
      <div class="linha-flex"><div><small>Esta semana</small><div class="grande-num" style="color:var(--ouro)">${sem.xp} XP</div></div><div class="esp"></div><div style="text-align:right"><small>Seu recorde</small><div style="font-weight:900;font-size:20px">${sem.recorde} XP</div></div></div>
      <div class="barra laranja" style="margin-top:10px;height:12px"><i style="width:${pctRec}%"></i></div>
      <small style="display:block;margin-top:8px">${!sem.recorde ? 'Primeira semana: o recorde será o seu XP desta semana.' : sem.xp > sem.recorde ? 'Novo recorde semanal! 🏆' : `Faltam ${sem.recorde - sem.xp + 1} XP para bater seu recorde.`}</small>
    </div>

    <div class="secao">Sequência</div>
    <div class="card linha-flex"><span style="font-size:40px">🔥</span><div><div class="grande-num">${Jogo.sequenciaVisivel()} ${Jogo.sequenciaVisivel() === 1 ? 'dia' : 'dias'}</div><small>Recorde ${d.seq.recorde} · ${d.seq.total} ${d.seq.total === 1 ? 'dia estudado' : 'dias estudados'} no total</small></div><div class="esp"></div><div style="text-align:center"><span style="font-size:26px">🛡️</span><br><b>${d.seq.protetores}</b></div></div>
    <p style="color:var(--muted);font-size:13.5px;margin:8px 4px">Cada protetor 🛡️ segura sua sequência se você perder um dia. Você ganha um a cada 7 dias seguidos, em baús ou na loja da Capi.</p>
  </div>`);
  $('.b-menos', tela).onclick = () => { d.semana.meta = Math.max(1, d.semana.meta - 1); Estado.salvar(); UI.render(); };
  $('.b-mais', tela).onclick = () => { d.semana.meta = Math.min(7, d.semana.meta + 1); Estado.salvar(); UI.render(); };
  const bb = $('.b-bau', tela);
  if (bb) bb.onclick = () => {
    m.bau = true; const pr = Jogo.abrirBau(); Estado.salvar(); Som.tocar('bau'); confete(70);
    UI.modal({ grande: pr.e, titulo: 'Baú do dia!', texto: pr.txt, botoes: [{ txt: 'Oba!', cls: 'ouro', acao: () => UI.render() }] });
    UI.hud(true);
  };
  main.appendChild(tela);
};

/* =========================== PERFIL =========================== */
Telas.abaPerfil = 'eu';
Telas.perfil = function (main) {
  const tela = el(`<div class="tela"><div class="segmento"><button data-a="eu">Eu</button><button data-a="evolucao">Evolução</button><button data-a="ajustes">Ajustes</button></div><div class="sub"></div></div>`);
  $$('.segmento button', tela).forEach(b => { b.classList.toggle('on', b.dataset.a === Telas.abaPerfil); b.onclick = () => { Telas.abaPerfil = b.dataset.a; UI.render(); }; });
  main.appendChild(tela);
  Telas['perfil_' + Telas.abaPerfil]($('.sub', tela));
};

Telas.perfil_eu = function (box) {
  const d = Estado.d, nv = Jogo.nivel();
  const prox = Capi.NIVEIS.find(x => x.nivel > nv.n);
  box.innerHTML = `<div class="perfil-capi">${Capi.svg({ humor: Capi.humorDoDia() === 'dormindo' ? 'dormindo' : 'feliz' })}
      <h2>${d.nome ? esc(d.nome) + ' & ' : ''}Capi</h2><small>Nível ${nv.n} · ${nv.nome}</small></div>
    <div class="card" style="margin-top:14px"><div class="linha-flex"><b>⭐ ${d.xp} XP</b><div class="esp"></div><small>${nv.falta} XP pro nível ${nv.n + 1}</small></div>
      <div class="barra" style="margin-top:8px;height:12px"><i style="width:${Math.round(nv.prog * 100)}%"></i></div>
      ${prox ? `<div class="prox-item" style="margin-top:12px"><span>🎀 No nível ${prox.nivel}, a Capi ganha: <b>${prox.nome}</b></span></div>` : ''}</div>
    <div class="secao">Loja da Capi · 🪙 ${d.moedas}</div>
    <div class="loja">
      ${Capi.LOJA.map(it => { const tem = d.loja.itens.includes(it.id), eq = d.loja.equipado === it.id; return `<div class="card it">${Capi.svg({ humor: 'normal', item: it.id })}<b>${it.nome}</b><button class="btn pequeno ${eq ? 'fantasma' : tem ? 'azul' : 'ouro'}" data-it="${it.id}">${eq ? 'Tirar' : tem ? 'Usar' : `🪙 ${it.preco}`}</button></div>`; }).join('')}
      <div class="card it"><span style="font-size:50px;line-height:74px">🛡️</span><b>Protetor de sequência</b><button class="btn pequeno ouro b-prot" ${d.seq.protetores >= 3 ? 'disabled' : ''}>🪙 50</button><small>${d.seq.protetores}/3</small></div>
    </div>
    <div class="secao">Conquistas · ${Object.keys(d.conquistas).length}/${Jogo.CONQUISTAS.length}</div>
    <div class="conquistas">${Jogo.CONQUISTAS.map(c => `<div class="conq ${d.conquistas[c.id] ? '' : 'bloq'}"><span class="e">${c.e}</span><b>${c.nome}</b><small>${c.desc}</small></div>`).join('')}</div>`;
  $$('[data-it]', box).forEach(b => b.onclick = () => {
    const it = Capi.LOJA.find(x => x.id === b.dataset.it);
    if (d.loja.equipado === it.id) d.loja.equipado = null;
    else if (d.loja.itens.includes(it.id)) d.loja.equipado = it.id;
    else if (d.moedas >= it.preco) { d.moedas -= it.preco; d.loja.itens.push(it.id); d.loja.equipado = it.id; Som.tocar('bau'); confete(40); aviso(`A Capi ganhou: ${it.nome}!`, '🎀'); }
    else return aviso(`Faltam ${it.preco - d.moedas} moedas. Missões e lições dão moedas!`, '🪙');
    Estado.salvar(); UI.render();
  });
  $('.b-prot', box).onclick = () => {
    if (d.moedas < 50) return aviso(`Faltam ${50 - d.moedas} moedas.`, '🪙');
    d.moedas -= 50; d.seq.protetores++; Estado.salvar(); Som.tocar('bau'); aviso('Protetor comprado!', '🛡️'); UI.render();
  };
};

Telas.perfil_evolucao = function (box) {
  const d = Estado.d, st = d.stats;
  const datas = Array.from({ length: 14 }, (_, i) => somaDias(hoje(), i - 13));
  const vals = datas.map(x => d.dias[x]?.xp || 0);
  const max = Math.max(30, ...vals);
  const W = 320, H = 150, bw = W / 14;
  const barras = vals.map((v, i) => {
    const h = Math.max(v ? 4 : 2, v / max * (H - 34));
    return `<rect x="${i * bw + 3}" y="${H - 20 - h}" width="${bw - 6}" height="${h}" rx="5" fill="${datas[i] === hoje() ? 'url(#gr)' : v ? '#8b5cf6' : 'var(--card2)'}"/>
      ${v ? `<text x="${i * bw + bw / 2}" y="${H - 24 - h}" text-anchor="middle" font-size="9" font-weight="800" fill="var(--muted)">${v}</text>` : ''}
      <text x="${i * bw + bw / 2}" y="${H - 5}" text-anchor="middle" font-size="9" font-weight="700" fill="var(--muted)">${paraData(datas[i]).getDate()}</text>`;
  }).join('');
  const pct = st.respostas ? Math.round(st.acertos / st.respostas * 100) : 0;
  const fracos = Object.entries(st.porTopico).filter(([id, v]) => v.r >= 3 && CONTEUDO.topicos[id]).map(([id, v]) => ({ id, p: Math.round(v.a / v.r * 100), r: v.r })).sort((a, b) => a.p - b.p);
  box.innerHTML = `<div class="secao" style="margin-top:4px">XP nos últimos 14 dias</div>
    <div class="card"><svg class="grafico" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none"><defs><linearGradient id="gr" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fbbf24"/><stop offset="1" stop-color="#ec4899"/></linearGradient></defs>${barras}</svg></div>
    <div class="stats" style="margin:12px 0 0">
      <div class="stat ac"><small>Acertos</small><b>${pct}%</b></div>
      <div class="stat xp"><small>Respostas</small><b>${st.respostas}</b></div>
      <div class="stat cb"><small>Maior combo</small><b>🔥 ${st.comboMax}</b></div>
      <div class="stat md"><small>Dias estudados</small><b>${d.seq.total}</b></div>
    </div>
    <div class="secao">Pontos fracos</div>
    <div class="card">${fracos.length ? fracos.map(f => `<button class="fraco" data-t="${f.id}" style="width:100%;text-align:left"><b>${CONTEUDO.topicos[f.id].titulo}</b><div class="barra ${f.p >= 70 ? 'verde' : 'laranja'}"><i style="width:${f.p}%"></i></div><span class="pct">${f.p}%</span></button>`).join('') + '<small style="display:block;margin-top:8px">Toque em um tópico para praticar de novo.</small>' : '<p style="color:var(--muted)">Responda pelo menos 3 questões de um tópico para ver seus pontos fracos aqui.</p>'}</div>`;
  $$('.fraco', box).forEach(b => b.onclick = () => Sessao.licao(b.dataset.t));
};

Telas.perfil_ajustes = function (box) {
  const d = Estado.d;
  const linha = (cls, e, t, s, chave) => `<button class="ajuste ${cls}"><span class="e">${e}</span><span class="t"><b>${t}</b><small>${s}</small></span>${chave !== undefined ? `<span class="chave ${chave ? 'on' : ''}"></span>` : '<span style="color:var(--muted)">›</span>'}</button>`;
  box.innerHTML = `<div class="card">
      ${linha('a-nome', '🙂', 'Seu nome', d.nome ? esc(d.nome) : 'Toque para escolher')}
      ${linha('a-tema', '🌙', 'Modo escuro', 'Padrão do app', d.tema === 'escuro')}
      ${linha('a-som', '🔊', 'Sons e vibração', 'Sons curtos de acerto e erro', d.som)}
      ${linha('a-lemb', '⏰', 'Lembrete diário', 'Avisa se você ainda não estudou no dia', d.lembrete)}
    </div>
    <div class="secao">App</div>
    <div class="card">
      ${linha('a-inst', '📲', 'Instalar no celular', 'Funciona sem internet depois de instalado')}
      ${linha('a-niv', '🎯', 'Refazer teste de nível', 'Português')}
    </div>
    <div class="secao">Seu progresso</div>
    <div class="card">
      ${linha('a-exp', '💾', 'Exportar progresso', 'Baixa um arquivo com tudo')}
      ${linha('a-imp', '📂', 'Importar progresso', 'Carrega um arquivo exportado')}
      ${linha('a-apagar', '🗑️', 'Apagar tudo', 'Começa do zero')}
    </div>
    <p style="color:var(--muted);font-size:12.5px;margin:16px 4px">Seu progresso fica salvo só neste navegador, a cada resposta. Exporte de vez em quando para não perder. Questões originais, escritas para este app. Versão de teste 0.1.</p>
    <input type="file" accept="application/json,.json" class="oculto f-imp">`;
  $('.a-nome', box).onclick = () => { const n = prompt('Como posso te chamar?', d.nome || ''); if (n !== null) { d.nome = n.trim().slice(0, 30); Estado.salvar(); UI.render(); } };
  $('.a-tema', box).onclick = () => { d.tema = d.tema === 'escuro' ? 'claro' : 'escuro'; Estado.salvar(); UI.tema(); UI.render(); };
  $('.a-som', box).onclick = () => { d.som = !d.som; Estado.salvar(); if (d.som) Som.tocar('acerto'); UI.render(); };
  $('.a-lemb', box).onclick = async () => {
    if (d.lembrete) { d.lembrete = false; Estado.salvar(); Lembrete.marcar(true); return UI.render(); }
    const r = await Lembrete.ativar();
    if (r.ok) { d.lembrete = true; Estado.salvar(); Lembrete.marcar(true); }
    UI.modal({ titulo: r.ok ? 'Lembrete ativado' : 'Não deu para ativar', texto: r.msg, botoes: [{ txt: 'Ok', cls: 'verde', acao: () => UI.render() }] });
  };
  $('.a-inst', box).onclick = () => UI.instalar();
  $('.a-niv', box).onclick = () => UI.confirmarNivelamento('pt');
  $('.a-exp', box).onclick = () => { Estado.exportar(); aviso('Arquivo baixado!', '💾'); };
  const fi = $('.f-imp', box);
  $('.a-imp', box).onclick = () => fi.click();
  fi.onchange = () => {
    const f = fi.files[0]; if (!f) return;
    Estado.importar(f).then(() => { aviso('Progresso importado!', '📂'); UI.tema(); UI.render(); UI.hud(); })
      .catch(() => aviso('Esse arquivo não parece um progresso deste app.', '⚠️'));
  };
  $('.a-apagar', box).onclick = () => UI.modal({
    capi: 'triste', titulo: 'Apagar tudo?', texto: 'Isso apaga XP, sequência, erros e conquistas deste navegador. Não dá para desfazer (a não ser que você tenha exportado).',
    botoes: [{ txt: 'Cancelar', cls: 'fantasma' }, { txt: 'Apagar tudo', cls: 'vermelho', acao: () => { Estado.apagar(); location.reload(); } }]
  });
};

/* =========================== BOAS-VINDAS =========================== */
Telas.boasVindas = function () {
  const d = Estado.d;
  const c = el('<div class="cheia"><div class="cheia-corpo"></div></div>');
  document.body.appendChild(c);
  const corpo = $('.cheia-corpo', c);
  const passo1 = () => {
    corpo.innerHTML = `<div class="boas">${Capi.svg({ humor: 'feliz', classe: 'pula' })}<h1>Oi! Eu sou a Capi, uma capivara concurseira!</h1>
      <p>Vou estudar com você para os concursos, em pedacinhos que cabem no ônibus, na recepção ou antes de dormir.</p>
      <input class="nome" placeholder="Como posso te chamar?" maxlength="30" value="${esc(d.nome)}">
      <button class="btn verde seguir">Continuar</button></div>`;
    $('.seguir', corpo).onclick = () => { d.nome = $('.nome', corpo).value.trim(); Som.tocar('clique'); passo2(); };
  };
  const passo2 = () => {
    corpo.innerHTML = `<div class="boas">${Capi.svg({ humor: 'normal' })}<h1>Sua meta da semana</h1>
      <p>Quantos dias por semana você quer estudar? Você escolhe quantos, não quais. Dá para mudar depois.</p>
      <div class="chips-sel" style="justify-content:center;margin-bottom:20px">${[2, 3, 4, 5, 6, 7].map(n => `<button data-n="${n}" class="${n === d.semana.meta ? 'on' : ''}" style="min-width:52px;font-size:18px">${n}</button>`).join('')}</div>
      <button class="btn verde seguir">Continuar</button></div>`;
    $$('[data-n]', corpo).forEach(b => b.onclick = () => { d.semana.meta = +b.dataset.n; $$('[data-n]', corpo).forEach(x => x.classList.toggle('on', x === b)); Som.tocar('clique'); });
    $('.seguir', corpo).onclick = passo3;
  };
  const passo3 = () => {
    corpo.innerHTML = `<div class="boas">${Capi.svg({ humor: 'surpresa' })}<h1>Bora descobrir seu nível?</h1>
      <p>Um teste rápido de Português (9 questões, uns 3 minutos). O que você já souber, a gente pula.</p>
      <button class="btn verde teste">🎯 Fazer o teste</button><button class="link zero">Começar do zero</button></div>`;
    const fim = () => { d.boasVindas = true; Estado.salvar(); c.remove(); UI.render(); };
    $('.teste', corpo).onclick = () => { fim(); Sessao.nivelamento('pt'); };
    $('.zero', corpo).onclick = fim;
  };
  passo1();
};
