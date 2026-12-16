/* Utilidades gerais: DOM, datas, sons, confete, avisos */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];

function el(html) {
  const t = document.createElement('template');
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}
function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
// Remove tags (para mostrar texto de conteúdo em lugares simples)
function semTags(s) { const d = document.createElement('div'); d.innerHTML = s; return d.textContent; }
function embaralhar(a) {
  const b = [...a];
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
function sortear(a) { return a[Math.floor(Math.random() * a.length)]; }

/* ---------- Datas (sempre no horário local) ---------- */
function dataStr(d = new Date()) {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}
function hoje() { return dataStr(); }
function paraData(s) { const [a, m, d] = s.split('-').map(Number); return new Date(a, m - 1, d); }
function somaDias(s, n) { const d = paraData(s); d.setDate(d.getDate() + n); return dataStr(d); }
function difDias(a, b) { return Math.round((paraData(b) - paraData(a)) / 86400000); }
function inicioSemana(s = hoje()) { const d = paraData(s); const dia = (d.getDay() + 6) % 7; d.setDate(d.getDate() - dia); return dataStr(d); }
function fmtTempo(seg) { seg = Math.max(0, Math.round(seg)); return `${Math.floor(seg / 60)}:${String(seg % 60).padStart(2, '0')}`; }

/* ---------- Sons curtos, gerados no próprio código ---------- */
const Som = {
  ctx: null,
  tocar(tipo) {
    if (!Estado.d.som) return;
    try {
      this.ctx = this.ctx || new (window.AudioContext || window.webkitAudioContext)();
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const notas = {
        acerto: [[660, 0, .09], [990, .08, .16]],
        erro: [[220, 0, .14, 'triangle'], [165, .12, .2, 'triangle']],
        clique: [[520, 0, .04]],
        combo: [[660, 0, .07], [880, .06, .07], [1175, .12, .14]],
        nivel: [[523, 0, .12], [659, .1, .12], [784, .2, .12], [1046, .3, .3]],
        bau: [[784, 0, .08], [988, .07, .08], [1318, .14, .08], [1568, .21, .25]],
        vitoria: [[523, 0, .1], [659, .1, .1], [784, .2, .1], [1046, .3, .1], [784, .42, .1], [1046, .52, .35]],
        virar: [[440, 0, .05], [660, .04, .06]]
      }[tipo] || [];
      const t0 = this.ctx.currentTime;
      for (const [f, ini, dur, forma] of notas) {
        const o = this.ctx.createOscillator(), g = this.ctx.createGain();
        o.type = forma || 'sine'; o.frequency.value = f;
        g.gain.setValueAtTime(0.0001, t0 + ini);
        g.gain.exponentialRampToValueAtTime(0.18, t0 + ini + 0.01);
        g.gain.exponentialRampToValueAtTime(0.0001, t0 + ini + dur);
        o.connect(g).connect(this.ctx.destination);
        o.start(t0 + ini); o.stop(t0 + ini + dur + 0.02);
      }
    } catch (e) { /* sem som, tudo bem */ }
  }
};
function vibrar(ms) { if (Estado.d.som && navigator.vibrate) try { navigator.vibrate(ms); } catch (e) {} }

/* ---------- Confete leve (canvas) ---------- */
function confete(qtd = 110) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const c = el('<canvas class="confete"></canvas>');
  document.body.appendChild(c);
  const ctx = c.getContext('2d');
  const dpr = Math.min(2, devicePixelRatio || 1);
  c.width = innerWidth * dpr; c.height = innerHeight * dpr; ctx.scale(dpr, dpr);
  const cores = ['#8b5cf6', '#ec4899', '#fbbf24', '#22c55e', '#0ea5e9', '#f97316'];
  const ps = Array.from({ length: qtd }, () => ({
    x: innerWidth / 2 + (Math.random() - .5) * 80, y: innerHeight * .35,
    vx: (Math.random() - .5) * 13, vy: -Math.random() * 13 - 4,
    r: Math.random() * 6 + 4, a: Math.random() * 6, va: (Math.random() - .5) * .4,
    cor: sortear(cores)
  }));
  let t = 0;
  (function quadro() {
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const p of ps) {
      p.vy += .35; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.va;
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.cor;
      ctx.globalAlpha = Math.max(0, 1 - t / 110);
      ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); ctx.restore();
    }
    if (++t < 110) requestAnimationFrame(quadro); else c.remove();
  })();
}

/* ---------- Avisos rápidos ---------- */
// Fila: mostra um aviso por vez, para não poluir a tela
const filaAvisos = [];
let avisoAtivo = false;
function aviso(texto, emoji = '✨') {
  filaAvisos.push({ texto, emoji });
  if (filaAvisos.length > 4) filaAvisos.splice(0, filaAvisos.length - 4);
  if (!avisoAtivo) proximoAviso();
}
function proximoAviso() {
  const a = filaAvisos.shift();
  if (!a) { avisoAtivo = false; return; }
  avisoAtivo = true;
  let box = $('.toasts');
  if (!box) { box = el('<div class="toasts"></div>'); document.body.appendChild(box); }
  const t = el(`<div class="toast"><span class="e">${a.emoji}</span><span>${a.texto}</span></div>`);
  box.appendChild(t);
  setTimeout(() => { t.remove(); proximoAviso(); }, 2600);
}

/* ---------- Número subindo (contador animado) ---------- */
function contar(elem, ate, ms = 900) {
  const ini = performance.now();
  (function passo(agora) {
    const p = Math.min(1, (agora - ini) / ms);
    elem.textContent = Math.round(ate * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(passo);
  })(ini);
}
