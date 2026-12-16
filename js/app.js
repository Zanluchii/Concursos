/* Inicialização, banco de questões, navegação e componentes de interface */

/* =========================== BANCO =========================== */
const Banco = {
  m: {},
  montar() {
    for (const t of Object.values(CONTEUDO.topicos)) {
      t.exercicios.forEach(q => this.m[q.id] = { ...q, topico: t.id });
      t.flashcards.forEach(f => this.m[f.id] = { ...f, tipo: 'flashcard', topico: t.id });
    }
    for (const lista of Object.values(CONTEUDO.nivelamento)) lista.forEach(q => this.m[q.id] = { ...q });
    CONTEUDO.feed.forEach(c => this.m[c.id] = c.tipo === 'pergunta' ? { ...c, tipo: 'multipla' } : { ...c });
  },
  q(id) { return this.m[id]; },
  topicosDisp(mundo) { const m = CONTEUDO.mundos.find(x => x.id === mundo); return m ? m.topicos.filter(t => CONTEUDO.topicos[t.id]).map(t => CONTEUDO.topicos[t.id]) : []; },
  poolMundo(mundo) { return this.topicosDisp(mundo).flatMap(t => t.exercicios).filter(q => Exercicios.UNICA.includes(q.tipo)).map(q => q.id); },
  estudados() {
    const todos = Object.values(CONTEUDO.topicos);
    const est = todos.filter(t => Estado.d.topicos[t.id]?.status);
    return est.length ? est : todos.slice(0, 1);
  },
  poolEstudado() { return this.estudados().flatMap(t => t.exercicios).filter(q => Exercicios.UNICA.includes(q.tipo)).map(q => q.id); },
  flashcards() { return this.estudados().flatMap(t => t.flashcards).map(f => f.id); },
  proximaLicao() {
    for (const m of CONTEUDO.mundos) for (const t of m.topicos) if (CONTEUDO.topicos[t.id] && !Estado.d.topicos[t.id]?.status) return t;
    return null;
  }
};

/* =========================== LEMBRETE =========================== */
const Lembrete = {
  ultimo: null,
  async ativar() {
    if (!('Notification' in window)) return { ok: false, msg: 'Este navegador não permite notificações. Dica: crie um alarme diário no celular com o nome "Capi".' };
    const p = await Notification.requestPermission();
    if (p !== 'granted') return { ok: false, msg: 'A permissão de notificação foi negada. Dá para liberar nas configurações do navegador.' };
    try {
      const reg = await navigator.serviceWorker?.ready;
      if (reg && 'periodicSync' in reg) {
        await reg.periodicSync.register('lembrete-diario', { minInterval: 12 * 60 * 60 * 1000 });
        return { ok: true, msg: 'Pronto! Se você não estudar no dia, a Capi te chama no fim da tarde. Funciona melhor com o app instalado (Android/Chrome).' };
      }
    } catch (e) {}
    return { ok: true, msg: 'Ativei o que o seu navegador permite: o lembrete automático só funciona com o app instalado no Android (Chrome). No iPhone, o mais garantido é um alarme diário no celular.' };
  },
  marcar(forcar) {
    const d = Estado.d;
    const chave = `${d.seq.ultimo}|${d.lembrete}`;
    if (!forcar && chave === this.ultimo) return;
    this.ultimo = chave;
    if ('caches' in window) caches.open('capi-meta').then(c => c.put('ultimo-estudo', new Response(JSON.stringify({ ultimo: d.seq.ultimo, lembrete: d.lembrete })))).catch(() => {});
  }
};

/* =========================== INTERFACE =========================== */
const UI = {
  aba: 'trilha', pilha: [], guarda: false, promptInstalar: null,

  montar() {
    document.getElementById('app').innerHTML = `
      <header class="hud"></header>
      <main></main>
      <button class="botao-tempo">⏱️ Quanto tempo você tem?</button>
      <nav class="abas">
        <button data-aba="trilha"><span class="e">🗺️</span>Trilha</button>
        <button data-aba="feed"><span class="e">📱</span>Feed</button>
        <button data-aba="treinar"><span class="e">🎯</span>Treinar</button>
        <button data-aba="missoes"><span class="e">🎁</span>Missões</button>
        <button data-aba="perfil"><span class="e capi-ico"></span>Perfil</button>
      </nav>`;
    $('.capi-ico').innerHTML = Capi.svg({ humor: 'normal', nivel: 1, item: null });
    $$('nav.abas button').forEach(b => b.onclick = () => { Som.tocar('clique'); this.ir(b.dataset.aba); });
    $('.botao-tempo').onclick = () => { Som.tocar('clique'); this.tempo(); };
    // Botão "voltar" do celular fecha a janela de cima, sem sair do app.
    // Usa uma única entrada extra no histórico ("guarda") para evitar corridas.
    addEventListener('popstate', () => {
      this.guarda = false;
      const fn = this.pilha.pop();
      if (fn) fn();
      if (this.pilha.length && !this.guarda) { history.pushState({ capi: 1 }, ''); this.guarda = true; }
    });
  },
  ir(aba) { this.aba = aba; this.render(); $('main').scrollTop = 0; },
  render() {
    const main = $('main');
    main.innerHTML = '';
    const feed = this.aba === 'feed';
    $('.hud').classList.toggle('oculto', feed);
    $('.botao-tempo').classList.toggle('oculto', this.aba !== 'trilha');
    $$('nav.abas button').forEach(b => b.classList.toggle('ativo', b.dataset.aba === this.aba));
    Telas[this.aba](main);
    this.hud(); this.badges();
  },
  hud(pulsar) {
    const h = $('.hud'); if (!h) return;
    const d = Estado.d, nv = Jogo.nivel();
    h.innerHTML = `<button class="pill fogo">🔥 ${Jogo.sequenciaVisivel()}<span class="escudo">🛡️${d.seq.protetores}</span></button><div class="esp"></div>
      <button class="pill moeda ${pulsar ? 'pulsa' : ''}">🪙 ${d.moedas}</button><button class="pill nivel">⭐ Nv ${nv.n}</button>`;
    $('.fogo', h).onclick = () => this.ir('missoes');
    $('.moeda', h).onclick = () => { Telas.abaPerfil = 'eu'; this.ir('perfil'); };
    $('.nivel', h).onclick = () => { Telas.abaPerfil = 'eu'; this.ir('perfil'); };
  },
  badges() {
    const d = Estado.d;
    const pend = Jogo.pendentes().length;
    const m = d.missoes;
    const bau = m.data === hoje() && m.lista.every(x => x.feita) && !m.bau;
    const marca = (aba, txt) => {
      const b = $(`nav.abas [data-aba="${aba}"]`); if (!b) return;
      $('.badge', b)?.remove();
      if (txt) b.appendChild(el(`<span class="badge">${txt}</span>`));
    };
    marca('treinar', pend || '');
    marca('missoes', bau ? '!' : '');
  },
  tema() {
    const claro = Estado.d.tema === 'claro';
    document.documentElement.classList.toggle('claro', claro);
    document.body.classList.toggle('claro', claro);
    $('meta[name=theme-color]').content = claro ? '#f6f3ff' : '#0f0c22';
  },

  /* ---- Pilha do botão voltar (Android) ---- */
  empilhar(fn) { this.pilha.push(fn); if (!this.guarda) { history.pushState({ capi: 1 }, ''); this.guarda = true; } },
  desempilhar() { this.pilha.pop(); },

  /* ---- Folha inferior ---- */
  folha(html) {
    this.fecharFolha();
    const veu = el('<div class="veu folha-veu"></div>');
    const f = el(`<div class="folha"><div class="alca"></div>${html}</div>`);
    document.body.append(veu, f);
    requestAnimationFrame(() => { veu.classList.add('on'); f.classList.add('on'); });
    veu.onclick = () => this.fecharFolha();
    $$('.fecha', f).forEach(b => b.onclick = () => this.fecharFolha());
    this.empilhar(() => this.fecharFolha(true));
    return f;
  },
  fecharFolha(doVoltar) {
    const f = $('.folha'), v = $('.folha-veu');
    if (!f) return;
    f.classList.remove('folha'); // evita ser achada de novo
    f.style.transform = 'translate(-50%, 105%)'; f.style.transition = 'transform .25s'; f.style.position = 'fixed'; f.style.left = '50%'; f.style.bottom = '0';
    v && v.classList.remove('on', 'folha-veu');
    setTimeout(() => { f.remove(); v && v.remove(); }, 260);
    if (!doVoltar) this.desempilhar();
  },

  /* ---- Janela no meio da tela ---- */
  modal({ capi, grande, titulo, texto = '', botoes = [{ txt: 'Ok', cls: 'verde' }] }) {
    const veu = el('<div class="veu modal-veu"></div>');
    const m = el(`<div class="modal">${capi ? Capi.svg({ humor: capi, classe: capi === 'feliz' ? 'festa' : '' }) : ''}${grande ? `<div class="grande">${grande}</div>` : ''}<h2>${titulo}</h2><p>${texto}</p></div>`);
    let fechado = false;
    const fechar = (doVoltar) => {
      if (fechado) return; fechado = true;
      m.classList.remove('on'); veu.classList.remove('on');
      setTimeout(() => { m.remove(); veu.remove(); }, 250);
      if (!doVoltar) this.desempilhar();
    };
    botoes.forEach(b => {
      const x = el(`<button class="btn ${b.cls || 'verde'}">${b.txt}</button>`);
      x.onclick = () => { Som.tocar('clique'); fechar(); b.acao && setTimeout(b.acao, 60); };
      m.appendChild(x);
    });
    document.body.append(veu, m);
    requestAnimationFrame(() => { veu.classList.add('on'); m.classList.add('on'); });
    this.empilhar(() => fechar(true));
  },

  /* ---- Tela cheia genérica ---- */
  cheia(titulo, html, pe = '') {
    const c = el(`<div class="cheia generica"><div class="cheia-topo"><button class="fechar" aria-label="Fechar">✕</button><span class="titulo">${titulo}</span></div><div class="cheia-corpo">${html}</div>${pe ? `<div class="cheia-pe">${pe}</div>` : ''}</div>`);
    document.body.appendChild(c);
    $('.fechar', c).onclick = () => this.fecharCheia();
    this.empilhar(() => this.fecharCheia(true));
    return c;
  },
  fecharCheia(doVoltar) {
    const c = $$('.cheia.generica').pop();
    if (!c) return;
    c.remove();
    if (!doVoltar) this.desempilhar();
    this.render();
  },

  /* ---- Comemorações (subir de nível) ---- */
  celebrar() {
    const ev = Jogo.eventos.shift();
    if (!ev) return;
    if (ev.tipo === 'nivel') {
      const ganho = Capi.NIVEIS.find(x => x.nivel === ev.n);
      Som.tocar('nivel'); confete(140);
      this.modal({
        capi: 'feliz', titulo: `Nível ${ev.n}! ${Jogo.NOMES[Math.min(ev.n, 10) - 1]}`,
        texto: ganho ? `A Capi ganhou: <b>${ganho.nome}</b> 🎀` : 'Você está evoluindo. Continue assim!',
        botoes: [{ txt: 'Bora!', cls: 'ouro', acao: () => { this.render(); this.celebrar(); } }]
      });
    }
  },

  marcarQuestao(id, btn) {
    const d = Estado.d;
    if (d.marcadas[id]) { delete d.marcadas[id]; if (btn) { btn.textContent = '⚑ Possível erro'; btn.classList.remove('marcado'); } }
    else {
      d.marcadas[id] = hoje();
      if (btn) { btn.textContent = '⚑ Marcada'; btn.classList.add('marcado'); }
      aviso(`Questão marcada (${id}). Veja em Treinar › Salvos e marcados.`, '⚑');
      Jogo.checarConquistas();
    }
    Estado.salvar();
  },

  confirmarNivelamento(mundo) {
    this.modal({
      capi: 'surpresa', titulo: 'Teste de nível',
      texto: '9 questões rápidas. Se você acertar todas de uma fase, ela fica dourada e você pula para a próxima.',
      botoes: [{ txt: '🎯 Fazer o teste', cls: 'verde', acao: () => Sessao.nivelamento(mundo) }, { txt: 'Agora não', cls: 'fantasma' }]
    });
  },

  /* ---- "Quanto tempo você tem?" ---- */
  tempo() {
    const d = Estado.d;
    const prox = Banco.proximaLicao();
    const pend = Jogo.pendentes().length;
    const sess = d.sessao && d.sessao.tipo === 'licao' ? d.sessao : null;
    const f = this.folha(`<h3>${Capi.svg({ humor: 'feliz' })}Quanto tempo você tem?</h3>
      <button class="opcao-grande t5m"><div class="i" style="background:#fef3c7">⚡</div><div><b>5 min</b><span>Feed, flashcards e seus erros${pend ? ` · ${pend} para revisar` : ''}</span></div></button>
      <button class="opcao-grande dest t15"><div class="i" style="background:#ede9fe">📘</div><div><b>15 min</b><span>${sess ? `Continuar: ${esc(sess.titulo)}` : prox ? `Uma lição: ${prox.titulo}` : 'Praticar e revisar'}</span></div></button>
      <button class="opcao-grande t30"><div class="i" style="background:#fee2e2">⚔️</div><div><b>30 min ou mais</b><span>Lição, teste ou simulado</span></div></button>`);
    $('.t5m', f).onclick = () => { this.fecharFolha(); setTimeout(() => this.ir('feed'), 50); };
    $('.t15', f).onclick = () => {
      this.fecharFolha();
      if (sess) Sessao.retomar();
      else if (prox) Sessao.licao(prox.id);
      else if (pend) Sessao.revisao(Jogo.pendentes().filter(id => Banco.q(id).tipo !== 'flashcard'));
      else Sessao.simulado({ ids: embaralhar(Banco.poolEstudado()).slice(0, 10), minutos: 15, titulo: 'Teste rápido' });
    };
    $('.t30', f).onclick = () => setTimeout(() => this.tempo30(), 280);
  },
  tempo30() {
    const prox = Banco.proximaLicao();
    const f = this.folha(`<h3>⚔️ 30 minutos ou mais</h3><p>O que você quer fazer?</p>
      <button class="opcao-grande o-lic" ${prox ? '' : 'disabled style="opacity:.5"'}><div class="i">📘</div><div><b>Lição</b><span>${prox ? prox.titulo : 'Todas as fases disponíveis já foram feitas'}</span></div></button>
      <button class="opcao-grande o-teste"><div class="i">📝</div><div><b>Teste</b><span>10 questões em 15 minutos</span></div></button>
      <button class="opcao-grande o-sim"><div class="i">🏁</div><div><b>Simulado</b><span>Você escolhe matérias, quantidade e tempo</span></div></button>`);
    $('.o-lic', f).onclick = () => { if (!prox) return; this.fecharFolha(); Sessao.licao(prox.id); };
    $('.o-teste', f).onclick = () => { this.fecharFolha(); Sessao.simulado({ ids: embaralhar(Banco.poolEstudado()).slice(0, 10), minutos: 15, titulo: 'Teste' }); };
    $('.o-sim', f).onclick = () => { this.fecharFolha(); setTimeout(() => Telas.configSimulado({ n: 20, min: 30, titulo: 'Simulado' }), 50); };
  },

  instalar() {
    if (this.promptInstalar) {
      this.promptInstalar.prompt();
      this.promptInstalar.userChoice.finally(() => this.promptInstalar = null);
      return;
    }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    const instalado = matchMedia('(display-mode: standalone)').matches;
    this.modal({
      grande: '📲', titulo: instalado ? 'Já está instalado!' : 'Instalar no celular',
      texto: instalado ? 'Você já está usando a versão instalada. 🎉' : ios
        ? 'No Safari, toque em <b>Compartilhar</b> (quadrado com seta) e depois em <b>Adicionar à Tela de Início</b>.'
        : 'No Chrome, toque no menu <b>⋮</b> e depois em <b>Instalar app</b> ou <b>Adicionar à tela inicial</b>.'
    });
  }
};

/* =========================== INÍCIO =========================== */
function carregarScript(src) {
  return new Promise(ok => {
    const s = document.createElement('script');
    s.src = src; s.onload = ok;
    s.onerror = () => { console.warn('Não carregou', src); ok(); };
    document.head.appendChild(s);
  });
}

async function iniciar() {
  Estado.carregar();
  UI.tema();
  await Promise.all(CONTEUDO.arquivos().map(a => carregarScript('conteudo/' + a)));
  Banco.montar();
  Jogo.gerarMissoes();
  Estado.salvar();
  UI.montar();
  UI.render();
  if (!Estado.d.boasVindas) Telas.boasVindas();
  addEventListener('beforeinstallprompt', e => { e.preventDefault(); UI.promptInstalar = e; });
  document.addEventListener('visibilitychange', () => {
    // virou o dia com o app aberto: atualiza missões e trilha
    if (!document.hidden && Estado.d.missoes.data !== hoje()) { Jogo.gerarMissoes(); Estado.salvar(); UI.render(); }
  });
  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    navigator.serviceWorker.register('sw.js').catch(e => console.warn('SW', e));
  }
}
iniciar();
