/* Motor das sessões: lição, revisão, caderno de erros, nivelamento,
   simulado, chefão e desafio relâmpago. Salva a cada resposta. */
const Sessao = {
  s: null, raiz: null, ctrl: null, timer: null,

  /* ---------- Formas de começar ---------- */
  licao(tid) {
    const t = CONTEUDO.topicos[tid];
    const ids = embaralharLeve(t.exercicios.map(q => q.id));
    this.comecar({ tipo: 'licao', topico: tid, mundo: t.mundo, titulo: t.titulo, fila: ids, fase: 'teoria', slide: 0 });
  },
  revisao(ids, titulo = 'Revisão do dia') {
    this.comecar({ tipo: 'revisao', titulo, fila: embaralhar(ids).slice(0, 15), fase: 'ex' });
  },
  erros(ids) {
    this.comecar({ tipo: 'erros', titulo: 'Treino dos seus erros', fila: embaralhar(ids).slice(0, 12), fase: 'ex' });
  },
  nivelamento(mundo) {
    const ids = CONTEUDO.nivelamento[mundo].map(q => q.id);
    this.comecar({ tipo: 'nivelamento', mundo, titulo: 'Teste de nível', fila: ids, fase: 'ex' });
  },
  simulado({ ids, minutos, titulo = 'Simulado', tipo = 'simulado', mundo = null }) {
    this.comecar({ tipo, mundo, titulo, fila: ids, fase: 'ex', minutos });
  },
  relampago(manterPilha = false) {
    const pool = Banco.poolEstudado();
    this.comecar({ tipo: 'relampago', titulo: 'Desafio relâmpago', fila: embaralhar(pool), pool, fase: 'ex', segundos: 60 }, manterPilha);
  },

  comecar(cfg, manterPilha = false) {
    this.s = Object.assign({ pos: 0, erros: 0, acertos: 0, combo: 0, comboMax: 0, xp: 0, primeira: {}, respostas: {}, unicos: [...new Set(cfg.fila)].length, inicio: Date.now() }, cfg);
    if (cfg.minutos) this.s.fim = Date.now() + cfg.minutos * 60000;
    if (cfg.segundos) this.s.fim = Date.now() + cfg.segundos * 1000;
    if (cfg.tipo !== 'relampago') { Estado.d.sessao = this.s; Estado.salvar(); }
    this.abrir(manterPilha);
  },
  retomar() { this.s = Estado.d.sessao; if (this.s) this.abrir(); },

  /* ---------- Estrutura da tela ---------- */
  abrir(manterPilha = false) {
    this.fecharDom();
    this.travado = false;
    this.raiz = el(`<div class="cheia sessao">
      <div class="cheia-topo"><button class="fechar" aria-label="Sair">✕</button><div class="progresso"><i style="width:0"></i></div><span class="combo"></span><span class="relogio oculto"></span></div>
      <div class="cheia-corpo"></div>
      <div class="cheia-pe"></div>
    </div>`);
    document.body.appendChild(this.raiz);
    $('.fechar', this.raiz).onclick = () => this.pedirSaida();
    if (!manterPilha) UI.empilhar(() => this.pedirSaida(true));
    if (this.s.fim) this.iniciarRelogio();
    if (this.s.fase === 'teoria') this.teoria(); else this.exercicio();
  },
  fecharDom() {
    clearInterval(this.timer);
    if (this.raiz) this.raiz.remove();
    $$('.correcao').forEach(x => x.remove());
    this.raiz = null;
  },
  pedirSaida(veioDoVoltar) {
    if (!this.raiz) return;
    if (veioDoVoltar) UI.empilhar(() => this.pedirSaida(true)); // repõe para o próximo "voltar"
    if (this.s.fase === 'fim') return this.sair();
    if (this.s.tipo === 'relampago') return this.sair();
    const txt = this.s.fim ? 'O cronômetro continua contando enquanto você estiver fora.' : 'Seu progresso fica salvo. Você continua exatamente daqui depois.';
    UI.modal({
      capi: 'triste', titulo: 'Sair agora?', texto: txt,
      botoes: [{ txt: 'Continuar estudando', cls: 'verde' }, { txt: 'Sair', cls: 'fantasma', acao: () => this.sair() }]
    });
  },
  sair() {
    this.fecharDom();
    if (this.s && this.s.fase === 'fim') Estado.d.sessao = null;
    Estado.salvar();
    UI.desempilhar();
    UI.render();
    setTimeout(() => UI.celebrar(), 300);
  },

  progresso() {
    const s = this.s;
    let p;
    if (s.tipo === 'relampago') p = Math.max(0, (s.fim - Date.now()) / 60000);
    else if (['licao', 'revisao', 'erros'].includes(s.tipo)) p = Object.keys(s.respostas).filter(id => s.respostas[id].certo).length / s.unicos;
    else p = s.pos / s.fila.length;
    if (s.fase === 'teoria') p = 0;
    $('.progresso > i', this.raiz).style.width = Math.round(Math.min(1, p) * 100) + '%';
  },
  iniciarRelogio() {
    const r = $('.relogio', this.raiz);
    r.classList.remove('oculto');
    const tic = () => {
      const falta = (this.s.fim - Date.now()) / 1000;
      r.textContent = '⏱ ' + fmtTempo(falta);
      r.classList.toggle('acabando', falta < 30);
      if (this.s.tipo === 'relampago') this.progresso();
      if (falta <= 0 && this.s.fase !== 'fim') { clearInterval(this.timer); this.finalizar(true); }
    };
    tic(); this.timer = setInterval(tic, 500);
  },

  /* ---------- Explicação antes dos exercícios ---------- */
  teoria() {
    const s = this.s, t = CONTEUDO.topicos[s.topico];
    const slides = t.teoria, i = s.slide || 0, sl = slides[i];
    const n = CONTEUDO.mundos.find(m => m.id === t.mundo).topicos.findIndex(x => x.id === t.id) + 1;
    const corpo = $('.cheia-corpo', this.raiz);
    corpo.innerHTML = `<div class="teoria">
      <div class="pontinhos">${slides.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('')}</div>
      <span class="etiqueta">Fase ${n} · ${t.titulo}</span>
      <h2>${sl.titulo}</h2>
      ${sl.html}
      <button class="btn fantasma pequeno outro" style="margin-top:6px">💬 Explique de outro jeito</button>
      <div class="alt-area"></div>
    </div>`;
    corpo.scrollTop = 0;
    $('.outro', corpo).onclick = (e) => {
      const alt = t.outroJeito[Math.min(i, t.outroJeito.length - 1)];
      $('.alt-area', corpo).innerHTML = `<div class="alt-box"><span class="etiqueta">Outro jeito</span><h2 style="font-size:20px;margin-top:8px">${alt.titulo}</h2>${alt.html}</div>`;
      e.target.remove(); Som.tocar('virar');
      setTimeout(() => $('.alt-box', corpo).scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 50);
    };
    const ultimo = i === slides.length - 1;
    const pe = $('.cheia-pe', this.raiz);
    pe.innerHTML = `<div style="display:flex;gap:10px">${i > 0 ? '<button class="btn fantasma voltar" style="width:auto;padding:15px 18px">←</button>' : ''}<button class="btn ${ultimo ? 'verde' : ''} seguir">${ultimo ? 'Bora praticar! 💪' : 'Continuar'}</button></div>`;
    $('.seguir', pe).onclick = () => {
      Som.tocar('clique');
      if (ultimo) { s.fase = 'ex'; Estado.salvar(); this.exercicio(); }
      else { s.slide = i + 1; Estado.salvar(); this.teoria(); }
    };
    const v = $('.voltar', pe); if (v) v.onclick = () => { s.slide = i - 1; this.teoria(); };
    this.progresso();
  },

  /* ---------- Exercício ---------- */
  exercicio() {
    const s = this.s;
    if (s.pos >= s.fila.length) {
      if (s.tipo === 'relampago') s.fila.push(...embaralhar(s.pool));
      else return this.finalizar();
    }
    const q = Banco.q(s.fila[s.pos]);
    if (!q) { s.pos++; return this.exercicio(); }
    const corpo = $('.cheia-corpo', this.raiz), pe = $('.cheia-pe', this.raiz);
    corpo.innerHTML = '';
    corpo.scrollTop = 0;
    const it = Estado.d.srs[q.id];
    if (s.tipo === 'revisao' && it) corpo.appendChild(el(`<div class="ex-tipo" style="color:var(--azul)">🔁 Revisão de ${[1, 7, 30][Math.min(it.e, 2)]} dia${it.e ? 's' : ''}</div>`));
    if (s.tipo === 'licao' && q.id in s.primeira) corpo.appendChild(el(`<div class="ex-tipo" style="color:var(--laranja)">↩️ Voltou para você tentar de novo</div>`));
    const area = el('<div></div>'); corpo.appendChild(area);

    const rapido = s.tipo === 'relampago';
    const semCorrecao = ['simulado', 'chefao'].includes(s.tipo);
    pe.innerHTML = rapido ? '' : `<button class="btn verde verificar" disabled>${semCorrecao ? 'Responder' : 'Verificar'}</button>`;
    const bt = $('.verificar', pe);
    this.ctrl = Exercicios.montar(q, area, {
      aoMudar: () => { if (rapido) this.verificar(q); else bt.disabled = !this.ctrl.pronto(); },
      aoTerminar: () => this.verificar(q)
    });
    if (this.ctrl.automatico && bt) bt.classList.add('oculto');
    if (bt) bt.onclick = () => this.verificar(q);
    this.progresso();
  },

  verificar(q) {
    const s = this.s;
    if (s.fase === 'fim' || this.travado) return;
    this.travado = true;
    const r = this.ctrl.corrigir();
    const certo = r.certo;
    const primeira = !(q.id in s.primeira);
    if (primeira) s.primeira[q.id] = certo;
    s.respostas[q.id] = { certo, resposta: r.resposta };
    Jogo.registrarResposta(q, certo);

    // combo
    if (certo) { s.combo++; s.acertos++; } else { s.combo = 0; s.erros++; }
    s.comboMax = Math.max(s.comboMax, s.combo);
    Jogo.registrarCombo(s.combo);
    const cb = $('.combo', this.raiz);
    cb.textContent = s.combo >= 3 ? `🔥 ${s.combo}` : '';
    if (s.combo >= 3) { cb.classList.remove('estoura'); void cb.offsetWidth; cb.classList.add('estoura'); }

    // XP e revisão espaçada
    let xp = 0;
    const tipo = s.tipo;
    if (tipo === 'licao') {
      if (certo) xp = (primeira ? Jogo.XP.licao : Jogo.XP.licaoRepetida) + Jogo.bonusCombo(s.combo);
      else { Jogo.srsErrou(q, r.resposta); s.fila.push(q.id); }
    } else if (tipo === 'revisao' || tipo === 'erros') {
      if (tipo === 'revisao' && primeira && Jogo.pendente(q.id)) xp = Jogo.srsRevisou(q, certo, r.resposta);
      else if (certo) xp = 5;
      else Jogo.srsErrou(q, r.resposta);
      if (certo) xp += Jogo.bonusCombo(s.combo); else s.fila.push(q.id);
    } else if (tipo === 'nivelamento') {
      if (certo) xp = Jogo.XP.nivelamento;
    } else if (tipo === 'relampago') {
      if (certo) xp = Jogo.XP.relampago;
    } else { // simulado / chefão: XP no final
      if (!certo) Jogo.srsErrou(q, r.resposta);
    }
    s.xp += Jogo.ganharXP(xp);
    s.pos++;
    Estado.salvar();

    if (certo) { Som.tocar(s.combo >= 3 && s.combo % 5 === 0 ? 'combo' : 'acerto'); }
    else { Som.tocar('erro'); vibrar(120); }

    if (tipo === 'relampago') {
      setTimeout(() => { this.travado = false; this.exercicio(); }, certo ? 350 : 900);
      return;
    }
    if (['simulado', 'chefao'].includes(tipo)) {
      setTimeout(() => { this.travado = false; this.exercicio(); }, 250);
      return;
    }
    this.mostrarCorrecao(q, r, xp);
  },

  mostrarCorrecao(q, r, xp) {
    const s = this.s, certo = r.certo;
    const elogios = ['Mandou bem!', 'Isso aí!', 'Perfeito!', 'Acertou em cheio!', Estado.d.nome ? `Boa, ${esc(Estado.d.nome)}!` : 'Boa!'];
    const consolos = ['Quase!', 'Ainda não…', 'Errar faz parte!'];
    const volta = ['licao', 'revisao', 'erros'].includes(s.tipo);
    const sub = certo
      ? `${s.combo >= 3 ? `🔥 Combo de ${s.combo} · ` : ''}${xp ? `+${xp} XP` : ''}`
      : (volta ? 'Essa volta no fim da lição. 🔁' : 'Ela entrou no seu caderno de erros.');
    const erradas = Exercicios.porQueErradas(q);
    const t = q.topico && CONTEUDO.topicos[q.topico];
    const alt = q.outroJeito || (t && sortear(t.macetes));
    const marcado = !!Estado.d.marcadas[q.id];
    const c = el(`<div class="correcao ${certo ? 'ok' : 'erro'}">
      <div class="cab">${Capi.svg({ humor: certo ? 'feliz' : 'triste', classe: certo ? 'pula' : 'treme' })}<div><b>${certo ? sortear(elogios) : sortear(consolos)}</b><small>${sub}</small></div></div>
      ${!certo ? `<div class="exp"><b>Resposta certa:</b> ${r.certa}</div>` : ''}
      <div class="exp">${q.explicacao || ''}</div>
      ${erradas.length ? `<details ${certo ? '' : 'open'}><summary>Por que as outras estão erradas</summary><ul>${erradas.map(x => `<li>❌ <b>${x.op}</b>: ${x.motivo}</li>`).join('')}</ul></details>` : ''}
      <div class="alt-lugar"></div>
      <div class="acoes">
        ${alt ? '<button class="b-outro">💬 Explique de outro jeito</button>' : ''}
        <button class="b-marcar ${marcado ? 'marcado' : ''}">${marcado ? '⚑ Marcada' : '⚑ Possível erro'}</button>
      </div>
      <button class="btn ${certo ? 'verde' : 'vermelho'} continuar">Continuar</button>
    </div>`);
    this.raiz.appendChild(c);
    requestAnimationFrame(() => requestAnimationFrame(() => c.classList.add('on')));
    const bo = $('.b-outro', c);
    if (bo) bo.onclick = () => { $('.alt-lugar', c).innerHTML = `<div class="alt">💡 ${alt}</div>`; bo.remove(); Som.tocar('virar'); };
    $('.b-marcar', c).onclick = (e) => UI.marcarQuestao(q.id, e.currentTarget);
    $('.continuar', c).onclick = () => {
      Som.tocar('clique');
      c.classList.remove('on');
      setTimeout(() => c.remove(), 250);
      this.travado = false;
      this.exercicio();
    };
  },

  /* ---------- Fim da sessão ---------- */
  finalizar(acabouTempo = false) {
    const s = this.s;
    if (s.fase === 'fim') return;
    s.fase = 'fim';
    clearInterval(this.timer);
    $$('.correcao').forEach(x => x.remove());
    const d = Estado.d;
    let titulo = 'Sessão concluída!', texto = '', moedas = 0, surpresa = null, extra = '', bom = true, botoes = [];
    const unicos = Object.keys(s.primeira).length || 1;
    const certosPrimeira = Object.values(s.primeira).filter(Boolean).length;
    let pct = Math.round(certosPrimeira / unicos * 100);

    if (s.tipo === 'licao') {
      const t = CONTEUDO.topicos[s.topico];
      const perfeita = certosPrimeira === unicos;
      const reg = d.topicos[s.topico] ||= { vezes: 0, melhor: 0 };
      if (reg.status !== 'feito') d.novoConcluido = s.topico;
      reg.status = 'feito'; reg.vezes++; reg.melhor = Math.max(reg.melhor || 0, pct);
      d.stats.licoes++; if (perfeita) d.stats.perfeitas++;
      s.xp += Jogo.ganharXP(Jogo.XP.licaoFim + (perfeita ? Jogo.XP.perfeita : 0));
      moedas = 10 + (perfeita ? 5 : 0);
      Jogo.missao('licao', 1);
      titulo = perfeita ? 'Lição perfeita!' : 'Lição concluída!';
      texto = `${t.titulo} dominada. ${perfeita ? 'Nenhum erro! 💯' : 'O que você errou vai voltar na revisão.'}`;
      if (Math.random() < .2) {
        if (Math.random() < .5) { const b = s.xp; Jogo.ganharXP(b); s.xp += b; surpresa = `🎁 Bônus surpresa! XP em dobro: +${b} XP`; }
        else { moedas += 25; surpresa = '🎁 Bônus surpresa! +25 moedas'; }
      }
      botoes = [{ txt: 'Ver resumo do tópico', cls: 'verde', acao: () => this.resumo() }];
    } else if (s.tipo === 'nivelamento') {
      const lista = CONTEUDO.nivelamento[s.mundo];
      const mundo = CONTEUDO.mundos.find(m => m.id === s.mundo);
      let pulados = 0;
      for (const tp of mundo.topicos) {
        if (!tp.arquivo) break;
        const qs = lista.filter(q => q.topico === tp.id);
        if (!qs.length || !qs.every(q => s.respostas[q.id]?.certo)) break;
        if (!d.topicos[tp.id]?.status) d.topicos[tp.id] = { status: 'pulado', vezes: 0, melhor: 100 };
        pulados++;
      }
      d.nivelamento[s.mundo] = true;
      titulo = pulados ? `Você pulou ${pulados} fase${pulados > 1 ? 's' : ''}!` : 'Teste concluído!';
      texto = pulados ? 'Você já domina o começo. As fases puladas ficaram douradas e você pode revisar quando quiser.' : 'Vamos começar do início, com calma. É o melhor caminho para criar uma base forte.';
      moedas = 10;
      botoes = [{ txt: 'Ir para a trilha', cls: 'verde', acao: () => this.sair() }];
    } else if (s.tipo === 'simulado' || s.tipo === 'chefao') {
      const total = s.fila.length;
      const certos = s.fila.filter(id => s.respostas[id]?.certo).length;
      pct = Math.round(certos / total * 100);
      s.xp += Jogo.ganharXP(certos * Jogo.XP.simulado);
      moedas = Math.round(certos / 2);
      bom = pct >= 70;
      if (s.tipo === 'chefao') {
        if (bom) {
          if (!d.chefes[s.mundo]) { d.chefes[s.mundo] = hoje(); s.xp += Jogo.ganharXP(Jogo.XP.chefe); moedas += 50; }
          titulo = 'Chefão derrotado! 🐉'; texto = `Você acertou ${certos} de ${total} e venceu o chefão do mundo!`;
        } else { titulo = 'O chefão resistiu…'; texto = `Você acertou ${certos} de ${total}. Precisa de 70% para vencer. Revise os erros e volte!`; }
      } else {
        titulo = acabouTempo ? 'Tempo esgotado!' : 'Simulado concluído!';
        texto = `Você acertou ${certos} de ${total} questões.`;
      }
      extra = `<div class="secao">Correção, questão por questão</div><div class="lista-res">${s.fila.map((id, i) => {
        const q = Banco.q(id), rr = s.respostas[id];
        const erradas = Exercicios.porQueErradas(q);
        return `<div class="item ${rr?.certo ? '' : 'e'}"><b>${i + 1}. ${Exercicios.textoEnunciado(q)}</b>
          <p>${rr ? (rr.certo ? '✅' : '❌') + ' Sua resposta: ' + esc(rr.resposta) : '⏭️ Não respondida'}</p>
          ${rr?.certo ? '' : `<p>✔️ Certa: <b>${Exercicios.textoCerto(q)}</b></p>`}
          <p>${q.explicacao || ''}</p>
          ${erradas.length && !rr?.certo ? `<details><summary>Por que as outras estão erradas</summary>${erradas.map(x => `<p>❌ <b>${x.op}</b>: ${x.motivo}</p>`).join('')}</details>` : ''}
        </div>`;
      }).join('')}</div>`;
      botoes = [{ txt: 'Concluir', cls: 'verde', acao: () => this.sair() }];
    } else if (s.tipo === 'relampago') {
      const rec = d.relampago.recorde;
      if (s.acertos > rec) d.relampago.recorde = s.acertos;
      titulo = s.acertos > rec ? 'Novo recorde! ⚡' : 'Tempo!';
      texto = `Você acertou ${s.acertos} em 60 segundos. ${s.acertos > rec ? '' : `Seu recorde é ${rec}.`}`;
      pct = s.acertos + s.erros ? Math.round(s.acertos / (s.acertos + s.erros) * 100) : 0;
      moedas = Math.floor(s.acertos / 2);
      bom = s.acertos > 0;
      botoes = [{ txt: 'Jogar de novo', cls: 'verde', acao: () => this.relampago(true) }, { txt: 'Sair', cls: 'fantasma', acao: () => this.sair() }];
    } else {
      titulo = 'Revisão concluída!';
      texto = s.tipo === 'revisao' ? 'O que você acertou só volta daqui a mais tempo. Memória ficando forte! 🐘' : 'Treinar os erros é o jeito mais rápido de subir a nota.';
      moedas = 5;
      botoes = [{ txt: 'Concluir', cls: 'verde', acao: () => this.sair() }];
    }
    if (moedas) Jogo.ganharMoedas(moedas);
    Jogo.checarConquistas();
    d.sessao = null;
    Estado.salvar();

    const corpo = $('.cheia-corpo', this.raiz), pe = $('.cheia-pe', this.raiz);
    $('.progresso > i', this.raiz).style.width = '100%';
    corpo.innerHTML = `<div class="resultado">
      ${Capi.svg({ humor: bom ? 'feliz' : 'triste', classe: bom ? 'festa' : '' })}
      <h2>${titulo}</h2><p>${texto}</p>
      <div class="stats">
        <div class="stat xp"><small>XP ganho</small><b class="n-xp">0</b></div>
        <div class="stat ac"><small>Acertos</small><b>${pct}%</b></div>
        <div class="stat cb"><small>Maior combo</small><b>🔥 ${s.comboMax}</b></div>
        <div class="stat md"><small>Moedas</small><b>🪙 ${moedas}</b></div>
      </div>
      ${surpresa ? `<div class="surpresa">${surpresa}</div>` : ''}
      ${extra}
    </div>`;
    corpo.scrollTop = 0;
    contar($('.n-xp', corpo), s.xp);
    pe.innerHTML = '';
    botoes.forEach((b, i) => {
      const x = el(`<button class="btn ${b.cls}" ${i ? 'style="margin-top:10px"' : ''}>${b.txt}</button>`);
      x.onclick = () => { Som.tocar('clique'); b.acao(); };
      pe.appendChild(x);
    });
    if (bom) { Som.tocar('vitoria'); confete(); }
  },

  resumo() {
    const t = CONTEUDO.topicos[this.s.topico];
    const corpo = $('.cheia-corpo', this.raiz), pe = $('.cheia-pe', this.raiz);
    const url = 'https://www.youtube.com/results?search_query=' + encodeURIComponent(t.youtube);
    corpo.innerHTML = `<div class="teoria">
      <span class="etiqueta">Resumo para revisar</span>
      <h2>${t.titulo}</h2>
      <ul class="resumo-lista">${t.resumo.map(x => `<li>${x}</li>`).join('')}</ul>
      <div class="secao">Quer ver em vídeo?</div>
      <a class="btn fantasma" href="${url}" target="_blank" rel="noopener">▶️ Buscar no YouTube</a>
      <p style="font-size:13px;color:var(--muted);margin-top:8px">Abre a busca já pronta no YouTube (precisa de internet). Eu não coloquei links diretos porque não consegui abrir e conferir os vídeos.</p>
    </div>`;
    corpo.scrollTop = 0;
    pe.innerHTML = '<button class="btn verde">Voltar para a trilha</button>';
    $('.btn', pe).onclick = () => this.sair();
  }
};

// Embaralha, mas mantém os 2 primeiros exercícios no começo (os mais fáceis)
function embaralharLeve(ids) { return [...ids.slice(0, 2), ...embaralhar(ids.slice(2))]; }
