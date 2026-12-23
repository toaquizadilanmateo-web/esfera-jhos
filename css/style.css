const MAX_INFLATE = 6;
let inflateCount = 0;
const discovered = new Set();

// Canción principal al entrar (solo esta suena al inicio)
const MAIN_TRACK = 'assets/music/reina-pepiada.mp3';

// Canciones guardadas dentro de la bola de música
const BALL_TRACKS = [
  { title: 'Destino o casualidad', src: 'assets/music/destino-o-casualidad.mp3' },
  { title: 'La promesa', src: 'assets/music/la-promesa.mp3' },
  { title: 'And I Love Her', src: 'assets/music/and-i-love-her.mp3' }
];

let musicEnabled = true;
const mainAudio = new Audio(MAIN_TRACK);
mainAudio.loop = true;

const ballAudio = new Audio();
ballAudio.loop = false;

const catalogoStickers = [
  { id: 'ardilla', src: 'assets/stickers/ardilla.png', alt: 'Ardilla', fallback: '🐿️' },
  { id: 'gatito',  src: 'assets/stickers/gatito.png',  alt: 'Gatito',  fallback: '🐱' },
  { id: 'hamster', src: 'assets/stickers/hamster.png', alt: 'Hamster', fallback: '🐹' },
  { id: 'perrito', src: 'assets/stickers/perrito.png', alt: 'Perrito', fallback: '🐶' },
  { id: 'reno',    src: null, alt: 'Reno',   fallback: '🦌' },
  { id: 'regalo',  src: null, alt: 'Regalo', fallback: '🎁' }
];

const ballsData = [
  { id: 1, x: 28, y: 38, title: 'Primera chispa', text: 'Desde el primer momento hiciste que todo se sintiera más cálido.' },
  { id: 2, x: 68, y: 28, title: 'La melodía', text: 'Aquí guardé las otras canciones para cuando quieras escucharlas.', isMusic: true },
  { id: 3, x: 48, y: 56, title: 'Nuestro refugio', text: 'En medio del ruido, siempre quiero volver a ti.' },
  { id: 4, x: 74, y: 68, title: 'Tu deseo navideño', text: 'Deja aquí lo que sueñas para este cierre de año.', isWish: true },
  { id: 5, x: 32, y: 74, title: 'Constelación J', text: 'Feliz Navidad, Jhos. Que sigamos brillando juntos.' }
];

const snowman = document.getElementById('snowman');
const inflateCountEl = document.getElementById('inflate-count');
const burstEl = document.getElementById('xmas-burst');
const btnEnterGlobe = document.getElementById('btn-enter-globe');
const btnMusic = document.getElementById('btn-music');
const inflateScreen = document.getElementById('inflate-screen');
const globeScreen = document.getElementById('globe-screen');
const snowGlobe = document.getElementById('snow-globe');
const ballsLayer = document.getElementById('balls-layer');
const stickerTray = document.getElementById('sticker-tray');
const stickerLayer = document.getElementById('sticker-layer');
const btnClearStickers = document.getElementById('btn-clear-stickers');
const statusEl = document.getElementById('constellation-status');

const modal = document.getElementById('modal');
const modalTitle = document.getElementById('modal-title');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');
const wishBox = document.getElementById('wish-box');
const wishInput = document.getElementById('wish-input');
const wishSave = document.getElementById('wish-save');
const wishSaved = document.getElementById('wish-saved');

// Contenedor dinámico para las canciones de la bola (sin tocar index.html)
const musicBox = document.createElement('div');
musicBox.className = 'wish-box hidden';
musicBox.id = 'music-box';
modal.querySelector('.modal-card').appendChild(musicBox);

let topZ = 10;

btnMusic.addEventListener('click', () => {
  musicEnabled = !musicEnabled;
  btnMusic.textContent = musicEnabled ? 'Música: ON' : 'Música: OFF';
  if (musicEnabled) {
    ballAudio.pause();
    mainAudio.play().catch(() => {});
  } else {
    mainAudio.pause();
    ballAudio.pause();
  }
});

snowman.addEventListener('click', () => {
  if (musicEnabled && ballAudio.paused && mainAudio.paused) {
    mainAudio.play().catch(() => {});
  }
  inflateCount += 1;
  inflateCountEl.textContent = inflateCount;
  snowman.style.transform = `scale(${1 + inflateCount * 0.16})`;

  if (inflateCount >= MAX_INFLATE) {
    burstEl.classList.remove('hidden');
  }
});

btnEnterGlobe.addEventListener('click', () => {
  burstEl.classList.add('hidden');
  inflateScreen.classList.add('hidden');
  globeScreen.classList.remove('hidden');
  if (musicEnabled && ballAudio.paused) {
    mainAudio.play().catch(() => {});
  }
  renderBalls();
  renderTray();
});

function renderBalls() {
  ballsLayer.innerHTML = '';
  ballsData.forEach((b) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'snow-ball';
    btn.style.left = `${b.x}%`;
    btn.style.top = `${b.y}%`;
    btn.title = b.title;
    btn.addEventListener('click', () => openBall(b));
    ballsLayer.appendChild(btn);
  });
}

function renderMusicBox() {
  musicBox.innerHTML = '';
  BALL_TRACKS.forEach((track) => {
    const row = document.createElement('div');
    row.style.display = 'flex';
    row.style.justifyContent = 'space-between';
    row.style.alignItems = 'center';
    row.style.gap = '8px';

    const label = document.createElement('span');
    label.textContent = track.title;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-festive';
    const isPlayingThis = !ballAudio.paused && ballAudio.dataset.currentSrc === track.src;
    btn.textContent = isPlayingThis ? 'Pausar' : 'Escuchar';

    btn.addEventListener('click', () => {
      if (isPlayingThis) {
        ballAudio.pause();
        if (musicEnabled) mainAudio.play().catch(() => {});
      } else {
        mainAudio.pause();
        ballAudio.src = track.src;
        ballAudio.dataset.currentSrc = track.src;
        ballAudio.play().catch(() => {});
      }
      renderMusicBox();
    });

    row.appendChild(label);
    row.appendChild(btn);
    musicBox.appendChild(row);
  });
}

function openBall(ball) {
  discovered.add(ball.id);
  statusEl.textContent = `Constelación J · ${discovered.size} de 5 descubiertas`;
  modalTitle.textContent = ball.title;
  modalBody.textContent = ball.text;

  if (ball.isWish) {
    wishBox.classList.remove('hidden');
    musicBox.classList.add('hidden');
    const saved = localStorage.getItem('esfera_jhos_wish') || '';
    wishInput.value = saved;
    wishSaved.textContent = saved ? `Guardado: "${saved}"` : '';
  } else if (ball.isMusic) {
    wishBox.classList.add('hidden');
    musicBox.classList.remove('hidden');
    renderMusicBox();
  } else {
    wishBox.classList.add('hidden');
    musicBox.classList.add('hidden');
  }
  modal.classList.remove('hidden');
}

wishSave.addEventListener('click', () => {
  const val = wishInput.value.trim();
  localStorage.setItem('esfera_jhos_wish', val);
  wishSaved.textContent = val ? `Guardado: "${val}"` : 'Deseo borrado.';
});

modalClose.addEventListener('click', () => modal.classList.add('hidden'));

function makeDraggable(el) {
  el.style.pointerEvents = 'auto';
  el.style.touchAction = 'none';
  el.style.cursor = 'grab';
  el.draggable = false;

  let dragging = false;

  const moveAt = (clientX, clientY) => {
    const rect = snowGlobe.getBoundingClientRect();
    const xPct = Math.max(12, Math.min(88, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(12, Math.min(88, ((clientY - rect.top) / rect.height) * 100));
    el.style.left = `${xPct}%`;
    el.style.top = `${yPct}%`;
  };

  el.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    e.stopPropagation();
    dragging = true;
    el.style.cursor = 'grabbing';
    topZ += 1;
    el.style.zIndex = String(topZ);
  });

  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    moveAt(e.clientX, e.clientY);
  });

  const stopDrag = () => {
    if (!dragging) return;
    dragging = false;
    el.style.cursor = 'grab';
  };

  window.addEventListener('pointerup', stopDrag);
  window.addEventListener('pointercancel', stopDrag);
}

function placeSticker(st, xPct = null, yPct = null) {
  const rx = xPct ?? (24 + Math.random() * 52);
  const ry = yPct ?? (26 + Math.random() * 44);

  let el;
  if (st.src) {
    const img = document.createElement('img');
    img.src = st.src;
    img.alt = st.alt;
    img.className = 'placed-sticker';
    img.addEventListener('error', () => {
      const span = document.createElement('span');
      span.className = 'placed-sticker';
      span.style.left = img.style.left;
      span.style.top = img.style.top;
      span.style.display = 'grid';
      span.style.placeItems = 'center';
      span.style.fontSize = '2rem';
      span.textContent = st.fallback || '❄️';
      makeDraggable(span);
      img.replaceWith(span);
    });
    el = img;
  } else {
    const span = document.createElement('span');
    span.className = 'placed-sticker';
    span.style.display = 'grid';
    span.style.placeItems = 'center';
    span.style.fontSize = '2rem';
    span.textContent = st.fallback;
    el = span;
  }

  topZ += 1;
  el.style.zIndex = String(topZ);
  el.style.left = `${rx}%`;
  el.style.top = `${ry}%`;
  makeDraggable(el);
  stickerLayer.appendChild(el);
}

function renderTray() {
  stickerTray.innerHTML = '';
  catalogoStickers.forEach((st) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'tray-item';
    item.draggable = true;
    item.title = st.alt;

    if (st.src) {
      const img = document.createElement('img');
      img.src = st.src;
      img.alt = st.alt;
      img.addEventListener('error', () => {
        img.replaceWith(document.createTextNode(st.fallback || '❄️'));
      });
      item.appendChild(img);
    } else {
      item.textContent = st.fallback;
    }

    item.addEventListener('click', () => placeSticker(st));
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', JSON.stringify(st));
    });
    stickerTray.appendChild(item);
  });
}

snowGlobe.addEventListener('dragover', (e) => e.preventDefault());
snowGlobe.addEventListener('drop', (e) => {
  e.preventDefault();
  const raw = e.dataTransfer.getData('text/plain');
  if (!raw) return;
  const st = JSON.parse(raw);
  const rect = snowGlobe.getBoundingClientRect();
  const xPct = ((e.clientX - rect.left) / rect.width) * 100;
  const yPct = ((e.clientY - rect.top) / rect.height) * 100;
  placeSticker(st, xPct, yPct);
});

btnClearStickers.addEventListener('click', () => {
  stickerLayer.innerHTML = '';
  topZ = 10;
});

// Nieve suave de fondo
const canvas = document.getElementById('snow-canvas');
const ctx = canvas.getContext('2d');
let flakes = [];

function resizeSnow() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  flakes = Array.from({ length: 70 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: 1 + Math.random() * 2.5,
    s: 0.6 + Math.random() * 1.4
  }));
}
resizeSnow();
window.addEventListener('resize', resizeSnow);

function tickSnow() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  flakes.forEach((f) => {
    f.y += f.s;
    if (f.y > canvas.height) {
      f.y = -5;
      f.x = Math.random() * canvas.width;
    }
    ctx.beginPath();
    ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(tickSnow);
}
tickSnow();
