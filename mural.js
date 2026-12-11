const conquistas = [
  {
    id: 'copa-gege', copa: 'Copa Gegê', tecnico: 'Igor', equipe: 'Paris Saint-Germain',
    sigla: 'PSG', escudo: 'assets/escudos/psg.svg', periodo: '1 a 4 de abril', romano: 'I', cor: '#384f87',
    resumo: 'Igor abriu a temporada com o primeiro título do ano. No comando do Paris Saint-Germain, somou 19 pontos e terminou a liga em primeiro lugar.'
  },
  {
    id: 'gege-league', copa: 'Gegê League', tecnico: 'Francisco', equipe: 'Brentford',
    sigla: 'BFC', escudo: 'assets/escudos/brentford.svg', periodo: '4 de julho a 20 de agosto', romano: 'II', cor: '#b4373b',
    resumo: 'Francisco levou o Brentford ao título com 33 pontos. Foi a competição mais longa da temporada, com 84 partidas e 430 gols.'
  },
  {
    id: 'copa-tio-armenio', copa: 'Copa Tio Armênio', tecnico: 'Francisco', equipe: 'Marrocos',
    categoria: 'Seleção campeã', sigla: 'MAR', escudo: 'assets/escudos/marrocos-frmf.svg', periodo: '26 de agosto a 23 de setembro', romano: 'III', cor: '#24785e',
    resumo: 'Francisco conquistou sua segunda taça seguida, desta vez à frente da seleção de Marrocos. Depois da fase de grupos e do mata-mata, fechou a campanha com um 5 a 0 na final.'
  },
  {
    id: 'copa-ca-va', copa: 'Copa Ça-vá', tecnico: 'Vinícius', equipe: 'Manchester United',
    sigla: 'MU', escudo: 'assets/escudos/manchester-united.svg', periodo: '1º de outubro a 11 de dezembro', romano: 'IV', cor: '#b04642',
    foto: 'assets/vinicius-bracos-cruzados.png', simbolo: 'assets/copa-ca-va-2026.png',
    resumo: 'Vinícius encerrou a temporada com a taça pelo Manchester United. Venceu os dois jogos da final, por 4 a 3 na ida e 4 a 2 na volta, e garantiu o título com 8 a 5 no agregado.'
  }
];

const el = selector => document.querySelector(selector);
const palco = el('.stage');
const pessoa = el('.person');
const navegacao = el('nav');
const simbolo = el('.cup-symbol');
const movimentoReduzido = matchMedia('(prefers-reduced-motion: reduce)');
let ativa = conquistas.length - 1;
let primeira = true;
const nome = el('.name');
// Curva longa e suave do componente Elias, usada em todas as entradas para parecerem uma sequência só.
const EASE = 'cubic-bezier(.16,1,.3,1)';

// Separar o nome em letras perde o kerning; mede cada par no canvas e devolve a diferença como margem.
function kerning(texto) {
  const estilo = getComputedStyle(nome);
  const ctx = document.createElement('canvas').getContext('2d');
  ctx.font = estilo.fontStyle + ' ' + estilo.fontWeight + ' 100px ' + estilo.fontFamily;
  const largura = t => ctx.measureText(t).width;
  return [...texto].map((letra, i, letras) =>
    letras[i + 1] ? (largura(letra + letras[i + 1]) - largura(letra) - largura(letras[i + 1])) / 100 : 0);
}

function escreverNome(texto) {
  const maiusculo = texto.toLocaleUpperCase('pt-BR');
  const ajustes = kerning(maiusculo);
  const leitura = Object.assign(document.createElement('span'), { className: 'sr-only', textContent: texto });
  const letras = [...maiusculo].map((letra, i) => {
    const mascara = document.createElement('span');
    mascara.className = 'letra';
    mascara.setAttribute('aria-hidden', 'true');
    if (ajustes[i]) mascara.style.marginRight = ajustes[i] + 'em';
    mascara.append(Object.assign(document.createElement('span'), { textContent: letra === ' ' ? '\u00a0' : letra }));
    return mascara;
  });
  const cheio = Object.assign(document.createElement('span'), { className: 'cheio' });
  cheio.append(...letras);
  nome.dataset.texto = maiusculo;
  nome.replaceChildren(leitura, cheio);
}
let reposicionarHolofote = () => {};

function animar(direcao) {
  if (movimentoReduzido.matches) return;
  // Cliques rápidos: corta a entrada anterior antes de começar a nova, para nunca misturar telas.
  palco.getAnimations({ subtree: true }).forEach(animacao => animacao.cancel());
  const ritmo = primeira ? 1.6 : 1;
  const entrar = (alvo, quadros, atraso, duracao = 700, extra) => alvo && alvo.animate(quadros,
    { delay: atraso * ritmo, duration: duracao * ritmo, easing: EASE, fill: 'backwards', ...extra });
  const escrito = [
    { opacity: 0, transform: 'translateY(.45em)', clipPath: 'inset(0 0 100% 0)' },
    { opacity: 1, transform: 'none', clipPath: 'inset(-20% -5% -35% -5%)' }
  ];
  entrar(el('.numeral'), [{ opacity: 0, transform: 'scale(1.06)' }, { opacity: 1, transform: 'none' }], 0, 900);
  entrar(el('.cup-label'), escrito, 0);
  nome.querySelectorAll('.letra > span').forEach((letra, i) =>
    entrar(letra, [{ transform: 'translateY(140%)' }, { transform: 'none' }], 80 + i * 40, 750));
  // Retrato revelado da base para o topo, sempre opaco, assentando de uma escala levemente maior.
  entrar(pessoa.firstChild, [
    { clipPath: 'inset(100% 0 0 0)', transform: 'translateX(' + direcao * 18 + 'px) scale(1.06)' },
    { clipPath: 'inset(0 0 0 0)', transform: 'none' }
  ], 60, 900);
  entrar(el('.period'), [{ transform: 'scaleX(0)' }, { transform: 'none' }], 320, 700, { pseudoElement: '::before' });
  entrar(el('.period > span'), escrito, 400);
  entrar(el('.summary'), [{ opacity: 0, transform: 'translateY(10px)' }, { opacity: 1, transform: 'none' }], 480);
  entrar(el('.team-label'), escrito, 150);
  entrar(el('.team-mark'), [{ opacity: 0, transform: 'scale(.82)' }, { opacity: 1, transform: 'none' }], 220, 800);
  entrar(el('.team h3'), escrito, 300);
  primeira = false;
}

function retrato(c, miniatura) {
  if (c.foto) {
    const img = new Image();
    img.src = c.foto;
    img.alt = '';
    return img;
  }
  const marca = document.createElement('span');
  marca.className = miniatura ? 'mini-inicial' : 'inicial';
  marca.textContent = c.tecnico[0];
  return marca;
}

const botoes = conquistas.map((c, i) => {
  const botao = document.createElement('button');
  botao.type = 'button';
  botao.setAttribute('aria-label', c.copa + ', ' + c.tecnico + ', ' + c.equipe);
  const mini = document.createElement('span');
  mini.className = 'mini';
  mini.append(retrato(c, true));
  const texto = document.createElement('span');
  const nome = document.createElement('strong');
  nome.textContent = c.copa;
  const tecnico = document.createElement('small');
  tecnico.textContent = c.tecnico;
  texto.append(nome, tecnico);
  botao.append(mini, texto);
  botao.addEventListener('click', () => mostrar(i, Math.sign(i - ativa)));
  navegacao.append(botao);
  return botao;
});

function mostrar(indice, direcao = 0) {
  ativa = (indice + conquistas.length) % conquistas.length;
  const c = conquistas[ativa];
  palco.style.setProperty('--equipe', c.cor);
  palco.dataset.conquista = c.id;
  el('.numeral').textContent = c.romano;
  el('.cup').textContent = c.copa;
  simbolo.hidden = !c.simbolo;
  if (c.simbolo) simbolo.src = c.simbolo;
  else simbolo.removeAttribute('src');
  escreverNome(c.tecnico);
  el('.period').replaceChildren(Object.assign(document.createElement('span'), { textContent: c.periodo + ' · 2026' }));
  el('.summary').textContent = c.resumo;
  pessoa.replaceChildren(retrato(c, false));
  el('.team-label').textContent = c.categoria || 'Clube campeão';
  const escudo = el('.team-mark');
  escudo.classList.toggle('com-escudo', Boolean(c.escudo));
  if (c.escudo) escudo.replaceChildren(Object.assign(new Image(), { src: c.escudo, alt: '' }));
  else escudo.textContent = c.sigla;
  const equipe = el('.team h3');
  equipe.dataset.texto = c.equipe;
  equipe.replaceChildren(Object.assign(document.createElement('span'), { className: 'cheio', textContent: c.equipe }));
  botoes.forEach((b, i) => b.setAttribute('aria-current', i === ativa ? 'true' : 'false'));
  el('p[role=status]').textContent = c.copa + '. ' + c.tecnico + ', ' + c.equipe + '.';
  animar(direcao);
  reposicionarHolofote();
}

function mover(passo) { mostrar(ativa + passo, passo); }
el('.previous').addEventListener('click', () => mover(-1));
el('.next').addEventListener('click', () => mover(1));
document.addEventListener('keydown', evento => {
  // Na tela de abertura a tecla só dá início, para o mural abrir sempre na conquista mais recente.
  if (evento.altKey || evento.ctrlKey || evento.metaKey || !el('.inicio').hidden) return;
  if (evento.key === 'ArrowLeft' || evento.key === 'ArrowRight') {
    evento.preventDefault();
    mover(evento.key === 'ArrowRight' ? 1 : -1);
  }
});
let toque;
palco.addEventListener('touchstart', evento => {
  toque = evento.touches.length === 1 ? evento.touches[0] : null;
}, { passive: true });
palco.addEventListener('touchcancel', () => { toque = null; });
palco.addEventListener('touchend', evento => {
  if (!toque) return;
  const fim = evento.changedTouches[0];
  const dx = fim.clientX - toque.clientX;
  const dy = fim.clientY - toque.clientY;
  toque = null;
  if (Math.abs(dx) > 45 && Math.abs(dx) > 1.5 * Math.abs(dy)) mover(dx < 0 ? 1 : -1);
}, { passive: true });
// O nome é medido letra por letra, então espera a fonte do título (no máximo 1,5 s).
Promise.race([document.fonts.load('900 1em "Barlow Condensed"'), new Promise(fim => setTimeout(fim, 1500))])
  .finally(() => mostrar(ativa));

// Profundidade e holofote, só com mouse: o retrato acompanha o cursor devagar, o numeral vai para o lado
// oposto, e um círculo que segue o cursor mostra o nome do técnico e o da equipe só em contorno.
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const holofotes = [nome, el('.team h3')];
  holofotes.forEach(h => h.classList.add('holofote'));
  const alvo = { x: 0, cx: 0, cy: 0, r: 0 };
  const atual = { x: 0, cx: 0, cy: 0, r: 0 };
  let quadro = 0;
  const seguir = () => {
    atual.x += (alvo.x - atual.x) * 0.07;
    atual.cx += (alvo.cx - atual.cx) * 0.3;
    atual.cy += (alvo.cy - atual.cy) * 0.3;
    atual.r += (alvo.r - atual.r) * 0.15;
    palco.style.setProperty('--profundidade', atual.x.toFixed(4));
    for (const h of holofotes) {
      const caixa = h.getBoundingClientRect();
      h.style.setProperty('--spot-x', (atual.cx - caixa.left).toFixed(1) + 'px');
      h.style.setProperty('--spot-y', (atual.cy - caixa.top).toFixed(1) + 'px');
      h.style.setProperty('--spot-r', atual.r.toFixed(1) + 'px');
    }
    const parado = Math.abs(alvo.x - atual.x) < 0.001 && Math.abs(alvo.cx - atual.cx) < 0.5 && Math.abs(alvo.cy - atual.cy) < 0.5 && Math.abs(alvo.r - atual.r) < 0.5;
    quadro = parado ? 0 : requestAnimationFrame(seguir);
  };
  reposicionarHolofote = () => { if (!quadro) quadro = requestAnimationFrame(seguir); };
  palco.addEventListener('pointerenter', evento => {
    // Abre o círculo já sob o cursor, em vez de deslizar de onde parou.
    atual.cx = alvo.cx = evento.clientX;
    atual.cy = alvo.cy = evento.clientY;
  });
  palco.addEventListener('pointermove', evento => {
    if (movimentoReduzido.matches) return;
    alvo.x = evento.clientX / innerWidth * 2 - 1;
    alvo.cx = evento.clientX;
    alvo.cy = evento.clientY;
    alvo.r = parseFloat(getComputedStyle(nome).fontSize) * 0.6;
    reposicionarHolofote();
  });
  palco.addEventListener('pointerleave', () => {
    alvo.x = 0;
    alvo.r = 0;
    reposicionarHolofote();
  });
}

// Trilha de fundo: os arquivos ficam em assets/musicas/. Faixas ausentes são puladas.
const trilha = [
  { arquivo: 'assets/musicas/ruby.mp3', titulo: 'Ruby', artista: 'Kaiser Chiefs', jogo: '' },
  { arquivo: 'assets/musicas/song-2.mp3', titulo: 'Song 2', artista: 'Blur', jogo: 'FIFA: Road to World Cup 98' },
  { arquivo: 'assets/musicas/the-rockafeller-skank.mp3', titulo: 'The Rockafeller Skank', artista: 'Fatboy Slim', jogo: 'FIFA 99' },
  { arquivo: 'assets/musicas/club-foot.mp3', titulo: 'Club Foot', artista: 'Kasabian', jogo: 'FIFA 05' },
  { arquivo: 'assets/musicas/the-nights.mp3', titulo: 'The Nights', artista: 'Avicii', jogo: 'FIFA 15' }
];
const audio = new Audio();
audio.volume = 0.2;
const botaoSom = el('.som');
const toast = el('.toast');
let faixa = -1;
let anunciada = -1;
let falhas = 0;
let esconderToast;

function tocar(indice) {
  faixa = indice % trilha.length;
  audio.src = trilha[faixa].arquivo;
  if (botaoSom.getAttribute('aria-pressed') === 'true') audio.play().catch(() => {});
}
audio.addEventListener('ended', () => tocar(faixa + 1));
// O disco gira só enquanto o som sai de verdade.
for (const [evento, girando] of [['playing', true], ['pause', false], ['waiting', false], ['emptied', false]])
  audio.addEventListener(evento, () => document.documentElement.classList.toggle('tocando', girando));
audio.addEventListener('error', () => {
  if (++falhas < trilha.length) tocar(faixa + 1);
});
audio.addEventListener('playing', () => {
  falhas = 0;
  botaoSom.hidden = false;
  if (anunciada === faixa) return;
  anunciada = faixa;
  const f = trilha[faixa];
  toast.querySelector('strong').textContent = f.titulo;
  toast.querySelector('.toast-info').textContent = f.artista + (f.jogo ? ' · ' + f.jogo : '');
  toast.classList.add('visivel');
  clearTimeout(esconderToast);
  esconderToast = setTimeout(() => toast.classList.remove('visivel'), 5000);
});
botaoSom.addEventListener('click', () => {
  const ligar = audio.paused;
  botaoSom.setAttribute('aria-pressed', String(ligar));
  if (ligar) audio.play().catch(() => {}); else audio.pause();
});
tocar(0);

// Tela de abertura: o navegador só libera som com um gesto do visitante, então o mural começa com ele.
const inicio = el('.inicio');
function comecar() {
  if (inicio.dataset.saindo) return;
  inicio.dataset.saindo = 'sim';
  inicio.style.pointerEvents = 'none';
  if (botaoSom.getAttribute('aria-pressed') === 'true') audio.play().catch(() => {});
  inicio.animate([{ opacity: 1 }, { opacity: 0 }], { duration: movimentoReduzido.matches ? 0 : 450, easing: 'ease-out', fill: 'forwards' })
    .finished.then(() => { inicio.hidden = true; });
  primeira = true;
  animar(0);
}
inicio.addEventListener('click', comecar);
// Os loaders ficam até a página, as fontes e o retrato da primeira tela carregarem; o mínimo evita um piscar.
const carregou = new Promise(fim => (document.readyState === 'complete' ? fim() : addEventListener('load', fim, { once: true })));
const retratoPronto = () => {
  const img = pessoa.querySelector('img');
  return img ? img.decode().catch(() => {}) : null;
};
Promise.all([carregou, document.fonts.ready, new Promise(fim => setTimeout(fim, 900))])
  .then(retratoPronto)
  .then(() => inicio.classList.add('pronto'));
document.addEventListener('keydown', evento => { if (!inicio.hidden && evento.key !== 'Tab') comecar(); });
inicio.focus();
