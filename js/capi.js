/* Capi, a capivara mascote. Desenho original em SVG.
   humor: normal | feliz | triste | dormindo | surpresa
   Acessórios por nível e itens da loja. */
const Capi = {
  NIVEIS: [
    { nivel: 2, item: 'oculos', nome: 'Óculos de estudo' },
    { nivel: 4, item: 'cracha', nome: 'Crachá de candidato' },
    { nivel: 6, item: 'gravata', nome: 'Gravata de prova' },
    { nivel: 10, item: 'aprovado', nome: 'Crachá dourado de servidor' }
  ],
  LOJA: [
    { id: 'bone', nome: 'Boné', preco: 80 },
    { id: 'fone', nome: 'Fone de ouvido', preco: 120 },
    { id: 'cachecol', nome: 'Cachecol', preco: 60 }
  ],

  svg({ humor = 'normal', nivel = null, item, classe = '' } = {}) {
    if (nivel === null) nivel = Jogo.nivel().n;
    if (item === undefined) item = Estado.d.loja.equipado;
    const tem = k => this.NIVEIS.some(x => x.item === k && nivel >= x.nivel);

    let olho;
    if (humor === 'feliz') olho = `<path d="M47 38 q9 -11 18 0" stroke="#1f1a3d" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    else if (humor === 'dormindo') olho = `<path d="M47 37 q9 6 18 0" stroke="#1f1a3d" stroke-width="4" fill="none" stroke-linecap="round"/>`;
    else if (humor === 'triste') olho = `<circle cx="56" cy="37" r="9" fill="#fff"/><circle cx="57" cy="40" r="5" fill="#1f1a3d"/><path d="M45 26 l18 5" stroke="#5a3a1c" stroke-width="3.5" stroke-linecap="round"/>`;
    else if (humor === 'surpresa') olho = `<circle cx="56" cy="36" r="11" fill="#fff"/><circle cx="57" cy="36" r="6" fill="#1f1a3d"/><circle cx="59" cy="33" r="2" fill="#fff"/>`;
    else olho = `<circle cx="56" cy="36" r="9" fill="#fff"/><circle cx="58" cy="37" r="5" fill="#1f1a3d"/><circle cx="60" cy="35" r="1.8" fill="#fff"/>`;

    let boca;
    if (humor === 'feliz') boca = `<path d="M84 55 q8 10 16 0 z" fill="#3b2412"/><path d="M88 58 q4 4 8 0" fill="#f472b6"/>`;
    else if (humor === 'triste') boca = `<path d="M86 60 q6 -5 12 0" stroke="#3b2412" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    else if (humor === 'surpresa') boca = `<ellipse cx="92" cy="58" rx="4" ry="5" fill="#3b2412"/>`;
    else boca = `<path d="M86 57 q6 5 12 0" stroke="#3b2412" stroke-width="3" fill="none" stroke-linecap="round"/>`;

    const oculos = tem('oculos') && humor !== 'dormindo' ? `<circle cx="56" cy="36" r="12.5" fill="none" stroke="#1f1a3d" stroke-width="3"/><path d="M68.5 35 h9" stroke="#1f1a3d" stroke-width="3"/><path d="M43.5 34 l-8 -2" stroke="#1f1a3d" stroke-width="3"/>` : '';
    const aprovado = tem('aprovado');
    const cracha = (tem('cracha') || aprovado) ? `<path d="M38 66 L46 58 L54 66" stroke="${aprovado ? '#d97706' : '#8b5cf6'}" stroke-width="2.5" fill="none"/>
      <rect x="35" y="66" width="22" height="17" rx="4" fill="${aprovado ? '#fbbf24' : '#fff'}" stroke="${aprovado ? '#d97706' : '#e3ddf7'}" stroke-width="1.5"/>
      ${aprovado ? '<path d="M46 69 l2 4 4.5 .5 -3.3 3 .9 4.5 -4.1 -2.3 -4.1 2.3 .9 -4.5 -3.3 -3 4.5 -.5z" fill="#fff"/>' : '<rect x="39" y="70" width="14" height="3" rx="1.5" fill="#8b5cf6"/><rect x="39" y="75" width="9" height="3" rx="1.5" fill="#d9d5ea"/>'}` : '';
    const gravata = tem('gravata') ? `<path d="M66 62 h8 l-2 5 3 18 -5 6 -5 -6 3 -18z" fill="#ef4444" stroke="#b91c1c" stroke-width="1.2"/>` : '';

    const itens = {
      bone: `<path d="M30 28 Q60 -2 92 22 L92 28 Z" fill="#ef4444"/><rect x="78" y="22" width="30" height="7" rx="3.5" fill="#b91c1c"/><circle cx="60" cy="10" r="3" fill="#b91c1c"/>`,
      fone: `<path d="M36 32 Q62 -10 90 26" stroke="#1f1a3d" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="28" y="24" width="14" height="20" rx="6" fill="#22d3ee" stroke="#1f1a3d" stroke-width="2.5"/>`,
      cachecol: `<rect x="26" y="58" width="74" height="11" rx="5.5" fill="#22c55e"/><rect x="30" y="64" width="11" height="22" rx="4" fill="#16a34a"/><path d="M32 84 h7 M32 80 h7" stroke="#bbf7d0" stroke-width="1.5"/>`
    };
    const extra = itens[item] || '';
    const zz = humor === 'dormindo' ? `<text class="zz" x="96" y="18" font-size="16" font-weight="900" fill="#a78bfa">z</text><text class="zz" style="animation-delay:.8s" x="106" y="8" font-size="12" font-weight="900" fill="#a78bfa">z</text>` : '';
    const lagrima = humor === 'triste' ? `<path d="M52 50 q-3 6 0 8 q3 -2 0 -8z" fill="#7dd3fc"/>` : '';

    return `<svg class="capi ${classe}" viewBox="0 0 120 112" aria-label="Capi, a capivara">
      <ellipse cx="60" cy="106" rx="36" ry="5" fill="rgba(0,0,0,.18)"/>
      <g class="corpo">
        <rect x="20" y="48" width="80" height="56" rx="27" fill="#b9814f"/>
        <ellipse cx="34" cy="103" rx="9" ry="4" fill="#8a5a31"/><ellipse cx="84" cy="103" rx="9" ry="4" fill="#8a5a31"/>
        <rect x="28" y="16" width="68" height="52" rx="25" fill="#c99260"/>
        <circle cx="38" cy="19" r="8" fill="#a8703f"/><circle cx="38" cy="19" r="4" fill="#8a5a31"/>
        <circle cx="84" cy="20" r="7" fill="#a8703f"/>
        <rect x="64" y="36" width="42" height="30" rx="15" fill="#9b6537"/>
        <ellipse cx="91" cy="45" rx="3" ry="2.3" fill="#3b2412"/><ellipse cx="100" cy="45" rx="3" ry="2.3" fill="#3b2412"/>
        ${boca}
        ${olho}${lagrima}
        <circle cx="44" cy="51" r="5" fill="#f4a7a0" opacity="${humor === 'feliz' ? .95 : .6}"/>
        ${oculos}${cracha}${gravata}${extra}
      </g>${zz}
    </svg>`;
  },

  // Humor padrão conforme o dia
  humorDoDia() {
    const d = Estado.d;
    if (d.dias[hoje()]?.xp > 0) return 'feliz';
    const h = new Date().getHours();
    if (h >= 23 || h < 6) return 'dormindo';
    return 'normal';
  }
};
