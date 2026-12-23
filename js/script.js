const MAX_INFLATE = 6;
let inflateCount = 0;
const discovered = new Set();

const catalogoStickers = [
  { id: 'ardilla', src: 'assets/stickers/ardilla.png', alt: 'Ardilla' },
  { id: 'gatito',  src: 'assets/stickers/gatito.png',  alt: 'Gatito' },
  { id: 'hamster', src: 'assets/stickers/hamster.png', alt: 'Hamster' },
  { id: 'perrito', src: 'assets/stickers/perrito.png', alt: 'Perrito' }
];

const ballsData = [
  { id: 1, x: 28, y: 38, title: 'Primera chispa', text: 'Desde el primer momento hiciste que todo se sintiera más cálido.' },
  { id: 2, x: 66, y: 28, title: 'La melodía', text: 'Hay canciones que ya tienen tu nombre guardado.' },
  { id: 3, x: 48, y: 56, title: 'Nuestro refugio', text: 'En medio del ruido, siempre quiero volver a ti.' },
  { id: 4, x: 74, y: 66, title: 'Tu deseo navideño', text: 'Deja aquí lo que sueñas para este cierre de año.', isWish: true },
  { id: 5, x: 34, y: 74, title: 'Constelación J', text: 'Feliz Navidad, Jhos. Que sigamos brillando juntos.' }
];

const snowman = document.getElementById('snowman');
const inflateCountEl = document.getElementById('inflate-count');
const burstEl = document.getElementById('xmas-burst');
const btnEnterGlobe = document.getElementById('btn-enter-globe');
const inflateScreen = document.getElementById('inflate-screen');
const globeScreen = document.getElementById('globe-screen');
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

snowman.addEventListener('click', () => {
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

function openBall(ball) {
  discovered.add(ball.id);
  statusEl.textContent = `Constelación J · ${discovered.size} de 5 descubiertas`;
  modalTitle.textContent = ball.title;
  modalBody.textContent = ball.text;

  if (ball.isWish) {
    wishBox.classList.remove('hidden');
    const saved = localStorage.getItem('esfera_jhos_wish') || '';
    wishInput.value = saved;
    wishSaved.textContent = saved ? `Guardado: "${saved}"` : '';
  } else {
    wishBox.classList.add('hidden');
  }
  modal.classList.remove('hidden');
}

wishSave.addEventListener('click', () => {
  const val = wishInput.value.trim();
  localStorage.setItem('esfera_jhos_wish', val);
  wishSaved.textContent = val ? `Guardado: "${val}"` : 'Deseo borrado.';
});

modalClose.addEventListener('click', () => modal.classList.add('hidden'));

function placeSticker(src, alt, xPct = null, yPct = null) {
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.className = 'placed-sticker';
  const rx = xPct ?? (22 + Math.random() * 56);
  const ry = yPct ?? (24 + Math.random() * 48);
  img.style.left = `${rx}%`;
  img.style.top = `${ry}%`;
  stickerLayer.appendChild(img);
}

function renderTray() {
  stickerTray.innerHTML = '';
  catalogoStickers.forEach((st) => {
    const item = document.createElement('button');
    item.type = 'button';
    item.className = 'tray-item';
    item.draggable = true;
    item.innerHTML = `<img src="${st.src}" alt="${st.alt}" />`;

    item.addEventListener('click', () => placeSticker(st.src, st.alt));
    item.addEventListener('dragstart', (e) => {
      e.dataTransfer.setData('text/plain', JSON.stringify(st));
    });
    stickerTray.appendChild(item);
  });
}

const snowGlobe = document.getElementById('snow-globe');
snowGlobe.addEventListener('dragover', (e) => e.preventDefault());
snowGlobe.addEventListener('drop', (e) => {
  e.preventDefault();
  const raw = e.dataTransfer.getData('text/plain');
  if (!raw) return;
  const st = JSON.parse(raw);
  const rect = snowGlobe.getBoundingClientRect();
  const xPct = ((e.clientX - rect.left) / rect.width) * 100;
  const yPct = ((e.clientY - rect.top) / rect.height) * 100;
  placeSticker(st.src, st.alt, xPct, yPct);
});

btnClearStickers.addEventListener('click', () => {
  stickerLayer.innerHTML = '';
});
