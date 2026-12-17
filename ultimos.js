const APP_BASE = 'Material/Meus_Ultimos/web/';

const APPS = [
  {
    id: 'estante-livre',
    name: 'Estante Livre',
    type: 'App de leitura · Livros e HQs',
    desc: 'Uma estante digital para ler livros e HQs em EPUB e PDF, mesmo offline. Organiza tudo em coleções, salva onde você parou, ajusta tema, fonte e margens do leitor e ainda busca obras gratuitas em acervos públicos como Project Gutenberg e Open Library.',
    tags: ['EPUB & PDF', 'Offline', 'Coleções', 'Leitor personalizável'],
  },
  {
    id: 'trainkit',
    name: 'TrainKit',
    type: 'App fitness · Treinos e hábitos',
    desc: 'Fichas de treino, níveis e XP para manter a motivação, controle diário de creatina e de água com sequência de dias e widgets na tela inicial. Tem também um painel administrativo para gerenciar alunos, coaches, exercícios e pagamentos.',
    tags: ['Fichas de treino', 'Gamificação', 'Widgets', 'Painel admin'],
  },
  {
    id: 'punch-rush',
    name: 'Punch Rush',
    type: 'Jogo · Ação em pixel art',
    desc: 'Um jogo de ação em pixel art: escolha um lutador com habilidade própria, avance pelas fases encadeando combos e enfrente chefes como o Rei Caveira. Moedas compram roupas, cabelos e efeitos de impacto na loja.',
    tags: ['Pixel art', 'Combos', 'Chefes', 'Loja de skins'],
  },
  {
    id: 'chessnr',
    name: 'ChessNR',
    type: 'Jogo · Xadrez online',
    desc: 'Xadrez para jogar com quem quiser: partidas locais, mesas online, ranqueada com elos do Ferro ao Diamante e desafios contra bot em vários níveis. Dá para personalizar tabuleiros e peças e acompanhar o histórico de partidas.',
    tags: ['Online & local', 'Ranqueada', 'Bot com níveis', 'Tabuleiros'],
  },
  {
    id: 'cam-cards',
    name: 'CAM CARDS',
    type: 'Jogo · Cartas colecionáveis',
    desc: 'Fotografe objetos do mundo real e transforme cada um em uma carta colecionável, com raridade e número de série. Monte o seu álbum, peça autógrafos e negocie cartas com amigos no mercado.',
    tags: ['Câmera', 'Álbum', 'Raridades', 'Mercado de trocas'],
  },
  {
    id: 'nos-dois',
    name: 'Nós Dois',
    type: 'App para casais',
    desc: 'Um cantinho do casal: contador de dias juntos, próximos aniversários e datas especiais, as coisinhas favoritas de vocês, a música e a playlist do casal e lembretes para nunca esquecer uma data, além de widget na tela inicial.',
    tags: ['Contador', 'Datas especiais', 'Playlist', 'Lembretes'],
  },
  {
    id: 'pizza-eater',
    name: 'Pizza Eater',
    type: 'App divertido · Rodízio de pizza',
    desc: 'O contador oficial do rodízio: marca cada fatia salgada ou doce, define a meta da noite, cronometra o tempo de rodízio e guarda o seu recorde para a próxima rodada.',
    tags: ['Contador de fatias', 'Meta da noite', 'Recorde', 'Cronômetro'],
  },
];

const viewer = document.querySelector('#app-viewer');
const viewerVideo = document.querySelector('#app-viewer-video');
const el = (id) => document.querySelector(`#app-viewer-${id}`);
let current = -1;

function openApp(index, { scroll = true } = {}) {
  current = (index + APPS.length) % APPS.length;
  const app = APPS[current];

  el('index').textContent = `APP ${String(current + 1).padStart(2, '0')} / ${String(APPS.length).padStart(2, '0')}`;
  el('title').textContent = app.name;
  el('type').textContent = app.type;
  el('desc').textContent = app.desc;
  el('tags').innerHTML = app.tags.map((t) => `<li>${t}</li>`).join('');

  viewer.classList.toggle('is-landscape', app.id === 'punch-rush');
  viewerVideo.poster = `${APP_BASE}${app.id}.jpg`;
  viewerVideo.src = `${APP_BASE}${app.id}.mp4`;
  viewer.hidden = false;
  viewerVideo.play().catch(() => {});

  document.querySelectorAll('.app-chips button').forEach((b) => b.classList.toggle('is-active', b.dataset.app === app.id));
  if (scroll) viewer.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function closeApp() {
  viewerVideo.pause();
  viewerVideo.removeAttribute('src');
  viewerVideo.load();
  viewer.hidden = true;
  current = -1;
  document.querySelectorAll('.app-chips button').forEach((b) => b.classList.remove('is-active'));
  document.querySelector('#apps').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

document.querySelectorAll('[data-app]').forEach((btn) => {
  btn.addEventListener('click', () => openApp(APPS.findIndex((a) => a.id === btn.dataset.app)));
});
document.querySelector('#app-prev').addEventListener('click', () => openApp(current - 1, { scroll: false }));
document.querySelector('#app-next').addEventListener('click', () => openApp(current + 1, { scroll: false }));
document.querySelector('#app-close').addEventListener('click', closeApp);

// Garante o loop do vídeo de abertura mesmo se o autoplay demorar
const loopVideo = document.querySelector('#apps .phone__video');
if (loopVideo) loopVideo.play().catch(() => {});

const introVideo = document.querySelector('#intro-video');
const introPhone = introVideo.closest('.intro-phone');
const introButtons = document.querySelectorAll('[data-intro]');

introButtons.forEach((button) => {
  button.addEventListener('click', () => {
    if (button.getAttribute('aria-pressed') === 'true') return;

    introPhone.classList.toggle('is-landscape', button.hasAttribute('data-landscape'));
    introButtons.forEach((option) => option.setAttribute('aria-pressed', String(option === button)));
    introVideo.src = button.dataset.intro;
    introVideo.play().catch(() => {});
  });
});

// Lightbox dos prints
const lightbox = document.querySelector('#lightbox');
const lightboxImg = lightbox.querySelector('img');
document.querySelectorAll('.tool-card__zoom').forEach((btn) => {
  btn.addEventListener('click', () => {
    lightboxImg.src = btn.dataset.full;
    lightboxImg.alt = btn.querySelector('img').alt;
    lightbox.hidden = false;
  });
});
lightbox.addEventListener('click', () => { lightbox.hidden = true; });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') lightbox.hidden = true;
});
