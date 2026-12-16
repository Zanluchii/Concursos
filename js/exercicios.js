/* Desenha e corrige os 6 tipos de exercício.
   montar(q, alvo, { aoMudar, aoTerminar }) devolve um controle:
   - pronto(): já dá para verificar?
   - corrigir(): { certo, resposta, certa } e pinta certo/errado na tela */
const Exercicios = {
  ROTULO: {
    multipla: 'Escolha a resposta', completar: 'Complete a frase', vf: 'Verdadeiro ou falso?',
    erro: 'Toque na palavra errada', pares: 'Ligue os pares', ordenar: 'Coloque na ordem'
  },
  UNICA: ['multipla', 'completar', 'vf', 'erro'], // tipos de resposta única (simulados, feed)

  // Texto da resposta certa, para mostrar na correção
  textoCerto(q) {
    switch (q.tipo) {
      case 'multipla': case 'completar': case 'pergunta': return q.opcoes[q.correta];
      case 'vf': return q.correta ? 'Verdadeiro' : 'Falso';
      case 'erro': return `${q.correcao} (no lugar de "${this.tokens(q).palavras[this.tokens(q).alvo]}")`;
      case 'ordenar': return q.itens.join(' → ');
      case 'pares': return q.pares.map(p => `${p[0]} = ${p[1]}`).join(' · ');
      case 'flashcard': return semTags(q.verso);
    }
    return '';
  },
  // Enunciado em texto curto (caderno de erros, listas)
  textoEnunciado(q) {
    if (q.tipo === 'completar') return (q.frase || '').replace('___', '____');
    if (q.tipo === 'vf') return q.afirmacao;
    if (q.tipo === 'erro') return q.frase.replace(/[[\]]/g, '');
    if (q.tipo === 'flashcard') return semTags(q.frente);
    return q.enunciado || '';
  },
  porQueErradas(q) {
    if (!q.erradas) return [];
    return q.opcoes.map((op, i) => ({ op, motivo: q.erradas[i] })).filter((x, i) => i !== q.correta && x.motivo);
  },
  tokens(q) {
    const palavras = q.frase.split(' ');
    const alvo = palavras.findIndex(p => p.includes('['));
    return { palavras: palavras.map(p => p.replace(/[[\]]/g, '')), alvo };
  },

  montar(q, alvo, cb = {}) {
    const f = this['_' + q.tipo];
    alvo.innerHTML = '';
    const ctrl = f.call(this, q, alvo, cb);
    return ctrl;
  },

  _botoesOpcoes(q, cont, cb, aoSel) {
    const ordem = q.tipo === 'vf' ? [] : embaralhar(q.opcoes.map((_, i) => i));
    let sel = null;
    const box = el('<div class="opcoes"></div>');
    ordem.forEach((i, pos) => {
      const b = el(`<button class="op" data-i="${i}"><span class="letra">${'ABCDE'[pos]}</span><span>${q.opcoes[i]}</span></button>`);
      b.onclick = () => {
        sel = i; $$('.op', box).forEach(x => x.classList.toggle('sel', x === b));
        Som.tocar('clique'); aoSel && aoSel(i); cb.aoMudar && cb.aoMudar();
      };
      box.appendChild(b);
    });
    cont.appendChild(box);
    return {
      box,
      sel: () => sel,
      pintar() {
        $$('.op', box).forEach(b => {
          const i = +b.dataset.i; b.disabled = true;
          if (i === q.correta) b.classList.add('certa');
          else if (i === sel) b.classList.add('errada');
          b.classList.remove('sel');
        });
      }
    };
  },

  _multipla(q, alvo, cb) {
    alvo.appendChild(el(`<div class="ex-tipo">${this.ROTULO.multipla}</div>`));
    alvo.appendChild(el(`<div class="ex-enun">${q.enunciado}</div>`));
    const ops = this._botoesOpcoes(q, alvo, cb);
    return {
      pronto: () => ops.sel() !== null,
      corrigir: () => { ops.pintar(); return { certo: ops.sel() === q.correta, resposta: q.opcoes[ops.sel()], certa: q.opcoes[q.correta] }; }
    };
  },

  _completar(q, alvo, cb) {
    alvo.appendChild(el(`<div class="ex-tipo">${this.ROTULO.completar}</div>`));
    if (q.enunciado) alvo.appendChild(el(`<div class="ex-enun" style="font-size:17px">${q.enunciado}</div>`));
    const frase = el(`<div class="ex-frase">${q.frase.replace('___', '<span class="lacuna">&nbsp;</span>')}</div>`);
    alvo.appendChild(frase);
    const lac = $('.lacuna', frase);
    const ops = this._botoesOpcoes(q, alvo, cb, i => { lac.textContent = q.opcoes[i]; });
    return {
      pronto: () => ops.sel() !== null,
      corrigir: () => {
        ops.pintar();
        const certo = ops.sel() === q.correta;
        lac.textContent = q.opcoes[q.correta];
        lac.classList.add('cheia-ok');
        return { certo, resposta: q.opcoes[ops.sel()], certa: q.opcoes[q.correta] };
      }
    };
  },

  _vf(q, alvo, cb) {
    alvo.appendChild(el(`<div class="ex-tipo">${this.ROTULO.vf}</div>`));
    alvo.appendChild(el(`<div class="ex-enun">${q.afirmacao}</div>`));
    let sel = null;
    const box = el(`<div class="vf"><button class="op f" data-v="0">Falso</button><button class="op v" data-v="1">Verdadeiro</button></div>`);
    $$('.op', box).forEach(b => b.onclick = () => {
      sel = b.dataset.v === '1'; $$('.op', box).forEach(x => x.classList.toggle('sel', x === b));
      Som.tocar('clique'); cb.aoMudar && cb.aoMudar();
    });
    alvo.appendChild(box);
    return {
      pronto: () => sel !== null,
      corrigir: () => {
        $$('.op', box).forEach(b => {
          const v = b.dataset.v === '1'; b.disabled = true; b.classList.remove('sel');
          if (v === q.correta) b.classList.add('certa'); else if (v === sel) b.classList.add('errada');
        });
        return { certo: sel === q.correta, resposta: sel ? 'Verdadeiro' : 'Falso', certa: q.correta ? 'Verdadeiro' : 'Falso' };
      }
    };
  },

  _erro(q, alvo, cb) {
    alvo.appendChild(el(`<div class="ex-tipo">${this.ROTULO.erro}</div>`));
    alvo.appendChild(el(`<div class="ex-enun" style="font-size:17px">${q.enunciado || 'Uma palavra desta frase está errada. Qual?'}</div>`));
    const { palavras, alvo: certo } = this.tokens(q);
    let sel = null;
    const box = el('<div class="tokens"></div>');
    palavras.forEach((p, i) => {
      const b = el(`<button class="token" data-i="${i}">${esc(p)}</button>`);
      b.onclick = () => { sel = i; $$('.token', box).forEach(x => x.classList.toggle('sel', x === b)); Som.tocar('clique'); cb.aoMudar && cb.aoMudar(); };
      box.appendChild(b);
    });
    alvo.appendChild(box);
    return {
      pronto: () => sel !== null,
      corrigir: () => {
        $$('.token', box).forEach(b => {
          const i = +b.dataset.i; b.disabled = true; b.classList.remove('sel');
          if (i === certo) { b.classList.add('certa'); b.innerHTML = `<s>${esc(palavras[i])}</s><span class="corr">${esc(q.correcao)}</span>`; }
          else if (i === sel) b.classList.add('errada');
        });
        return { certo: sel === certo, resposta: palavras[sel], certa: `${q.correcao} (no lugar de "${palavras[certo]}")` };
      }
    };
  },

  _pares(q, alvo, cb) {
    alvo.appendChild(el(`<div class="ex-tipo">${this.ROTULO.pares}</div>`));
    alvo.appendChild(el(`<div class="ex-enun">${q.enunciado}</div>`));
    const grade = el('<div class="pares"><div class="col esq"></div><div class="col dir"></div></div>');
    const esq = $('.esq', grade), dir = $('.dir', grade);
    let selE = null, selD = null, erros = 0, feitos = 0;
    embaralhar(q.pares.map((_, i) => i)).forEach(i => esq.appendChild(el(`<button class="par" data-i="${i}">${q.pares[i][0]}</button>`)));
    embaralhar(q.pares.map((_, i) => i)).forEach(i => dir.appendChild(el(`<button class="par" data-i="${i}">${q.pares[i][1]}</button>`)));
    const testar = () => {
      if (!selE || !selD) return;
      const a = selE, b = selD; selE = selD = null;
      if (a.dataset.i === b.dataset.i) {
        a.classList.remove('sel'); b.classList.remove('sel'); a.classList.add('ok'); b.classList.add('ok');
        Som.tocar('acerto'); feitos++;
        if (feitos === q.pares.length) setTimeout(() => cb.aoTerminar && cb.aoTerminar(), 350);
      } else {
        erros++; Som.tocar('erro'); vibrar(60);
        [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('nao'); setTimeout(() => x.classList.remove('nao'), 450); });
      }
    };
    $$('.par', esq).forEach(b => b.onclick = () => { selE = b; $$('.par', esq).forEach(x => x.classList.toggle('sel', x === b)); Som.tocar('clique'); testar(); });
    $$('.par', dir).forEach(b => b.onclick = () => { selD = b; $$('.par', dir).forEach(x => x.classList.toggle('sel', x === b)); Som.tocar('clique'); testar(); });
    alvo.appendChild(grade);
    return {
      pronto: () => feitos === q.pares.length,
      automatico: true,
      corrigir: () => ({ certo: erros === 0, resposta: erros ? `${erros} ligação(ões) errada(s)` : 'todos certos', certa: this.textoCerto(q) })
    };
  },

  _ordenar(q, alvo, cb) {
    alvo.appendChild(el(`<div class="ex-tipo">${this.ROTULO.ordenar}</div>`));
    alvo.appendChild(el(`<div class="ex-enun">${q.enunciado}</div>`));
    const curtos = q.itens.every(t => t.length <= 14);
    const resp = el(`<div class="ordem-resp ${curtos ? 'linha' : ''}"></div>`);
    const banco = el(`<div class="ordem-banco ${curtos ? 'linha' : ''}"></div>`);
    let ordem = embaralhar(q.itens.map((_, i) => i));
    if (ordem.every((v, i) => v === i)) ordem = ordem.reverse();
    const escolhidos = [];
    const redesenhar = () => {
      resp.innerHTML = '';
      escolhidos.forEach((i, pos) => {
        const c = el(`<button class="chip" data-i="${i}">${curtos ? '' : `<span class="n">${pos + 1}</span>`}${esc(q.itens[i])}</button>`);
        c.onclick = () => { escolhidos.splice(pos, 1); $(`.chip[data-i="${i}"]`, banco).classList.remove('usado'); Som.tocar('clique'); redesenhar(); cb.aoMudar && cb.aoMudar(); };
        resp.appendChild(c);
      });
    };
    ordem.forEach(i => {
      const c = el(`<button class="chip" data-i="${i}">${esc(q.itens[i])}</button>`);
      c.onclick = () => { if (c.classList.contains('usado')) return; c.classList.add('usado'); escolhidos.push(i); Som.tocar('clique'); redesenhar(); cb.aoMudar && cb.aoMudar(); };
      banco.appendChild(c);
    });
    alvo.appendChild(resp); alvo.appendChild(banco);
    return {
      pronto: () => escolhidos.length === q.itens.length,
      corrigir: () => {
        $$('.chip', resp).forEach((c, pos) => { c.disabled = true; c.classList.add(+c.dataset.i === pos ? 'certa' : 'errada'); });
        const certo = escolhidos.every((v, i) => v === i);
        return { certo, resposta: escolhidos.map(i => q.itens[i]).join(' → '), certa: q.itens.join(' → ') };
      }
    };
  }
};
