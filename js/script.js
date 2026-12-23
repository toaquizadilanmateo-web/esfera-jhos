(() => {
  const MAX_INFLATE = 6;
  let inflateCount = 0;
  const discovered = new Set();

  // ÚNICA canción al entrar (forzamos ruta + cache-buster opcional si quieres probar)
  const MAIN_TRACK = 'assets/music/reina-pepiada.mp3';

  const BALL_TRACKS = [
    { title: 'Destino o casualidad', src: 'assets/music/destino-o-casualidad.mp3' },
    { title: 'La promesa', src: 'assets/music/la-promesa.mp3' },
    { title: 'And I Love Her', src: 'assets/music/and-i-love-her.mp3' }
  ];

  let musicEnabled = true;

  // Un solo reproductor principal en bucle; nunca avanza solo a BALL_TRACKS
  const mainAudio = new Audio();
  mainAudio.preload = 'auto';
  mainAudio.loop = true;
  mainAudio.src = MAIN_TRACK;

  // Reproductor aparte solo para cuando abras la Bola 2
  const ballAudio = new Audio();
  ballAudio.preload = 'auto';
  ballAudio.loop = false;

  // Si por algún motivo mainAudio falla al cargar, NO cambies a los Beatles en silencio: avisa
  mainAudio.addEventListener('error', () => {
    console.warn('No se pudo cargar reina-pepiada.mp3. Revisa assets/music/reina-pepiada.mp3');
  });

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

  let musicBox = document.getElementById('music-box');
  if (!musicBox && modal) {
    musicBox = document.createElement('div');
    musicBox.className = 'wish-box hidden';
    musicBox.id = 'music-box';
    modal.querySelector('.modal-card').appendChild(musicBox);
  }

  let topZ = 50;
  let activeDragEl = null;
  let dragMoved = false;

  function playMainOnly() {
    if (!musicEnabled) return;
    ballAudio.pause();
    ballAudio.currentTime = 0;
    ballAudio.dataset.currentSrc = '';
    if (mainAudio.src.indexOf('reina-pepiada.mp3') === -1) {
      mainAudio.src = MAIN_TRACK;
    }
    mainAudio.play().catch(() => {});
  }

  btnMusic?.addEventListener('click', () => {
    musicEnabled = !musicEnabled;
    btnMusic.textContent = musicEnabled ? 'Música: ON' : 'Música: OFF';
    if (musicEnabled) {
      playMainOnly();
    } else {
      mainAudio.pause();
      ballAudio.pause();
    }
  });

  snowman?.addEventListener('click', () => {
    if (musicEnabled && mainAudio.paused && ballAudio.paused) {
      playMainOnly();
    }
    inflateCount += 1;
    if (inflateCountEl) inflateCountEl.textContent = inflateCount;
    snowman.style.transform = `scale(${1 + inflateCount * 0.16})`;

    if (inflateCount >= MAX_INFLATE) {
      burstEl?.classList.remove('hidden');
    }
  });

  btnEnterGlobe?.addEventListener('click', () => {
    burstEl?.classList.add('hidden');
    inflateScreen?.classList.add('hidden');
    globeScreen?.classList.remove('hidden');
    if (musicEnabled && ballAudio.paused) {
      playMainOnly();
    }
    renderBalls();
    renderTray();
  });

  function renderBalls() {
    if (!ballsLayer) return;
    ballsLayer.innerHTML = '';
    ballsData.forEach((b) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'snow-ball';
      btn.style.left = `${b.x}%`;
      btn.style.top = `${b.y}%`;
      btn.style.zIndex = '10';
      btn.title = b.title;
      btn.addEventListener('click', () => openBall(b));
      ballsLayer.appendChild(btn);
    });
  }

  function renderMusicBox() {
    if (!musicBox) return;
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
          ballAudio.dataset.currentSrc = '';
          if (musicEnabled) playMainOnly();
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
    if (statusEl) {
      statusEl.textContent = `Constelación J · ${discovered.size} de 5 descubiertas`;
    }
    if (modalTitle) modalTitle.textContent = ball.title;
    if (modalBody) modalBody.textContent = ball.text;

    if (ball.isWish) {
      wishBox?.classList.remove('hidden');
      musicBox?.classList.add('hidden');
      const saved = localStorage.getItem('esfera_jhos_wish') || '';
      if (wishInput) wishInput.value = saved;
      if (wishSaved) wishSaved.textContent = saved ? `Guardado: "${saved}"` : '';
    } else if (ball.isMusic) {
      wishBox?.classList.add('hidden');
      musicBox?.classList.remove('hidden');
      renderMusicBox();
    } else {
      wishBox?.classList.add('hidden');
      musicBox?.classList.add('hidden');
    }
    modal?.classList.remove('hidden');
  }

  wishSave?.addEventListener('click', () => {
    const val = (wishInput?.value || '').trim();
    localStorage.setItem('esfera_jhos_wish', val);
    if (wishSaved) wishSaved.textContent = val ? `Guardado: "${val}"` : 'Deseo borrado.';
  });

  modalClose?.addEventListener('click', () => modal?.classList.add('hidden'));

  // Arrastre unificado (mouse + touch) sin depender de setPointerCapture ni HTML5 drag
  function attachDrag(el) {
    el.draggable = false;
    el.style.pointerEvents = 'auto';
    el.style.touchAction = 'none';
    el.style.cursor = 'grab';
    el.style.userSelect = 'none';

    const startDrag = (clientX, clientY, e) => {
      e.preventDefault();
      e.stopPropagation();
      activeDragEl = el;
      dragMoved = false;
      topZ += 1;
      el.style.zIndex = String(topZ);
      el.style.cursor = 'grabbing';
      el.dataset.startX = String(clientX);
      el.dataset.startY = String(clientY);
    };

    el.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return;
      startDrag(e.clientX, e.clientY, e);
    });

    el.addEventListener('touchstart', (e) => {
      if (!e.touches.length) return;
      const t = e.touches[0];
      startDrag(t.clientX, t.clientY, e);
    }, { passive: false });
  }

  function moveActive(clientX, clientY) {
    if (!activeDragEl || !snowGlobe) return;
    const sx = Number(activeDragEl.dataset.startX || clientX);
    const sy = Number(activeDragEl.dataset.startY || clientY);
    if (Math.hypot(clientX - sx, clientY - sy) > 4) dragMoved = true;

    const rect = snowGlobe.getBoundingClientRect();
    const xPct = Math.max(14, Math.min(86, ((clientX - rect.left) / rect.width) * 100));
    const yPct = Math.max(14, Math.min(86, ((clientY - rect.top) / rect.height) * 100));
    activeDragEl.style.left = `${xPct}%`;
    activeDragEl.style.top = `${yPct}%`;
  }

  window.addEventListener('mousemove', (e) => moveActive(e.clientX, e.clientY));
  window.addEventListener('touchmove', (e) => {
    if (!activeDragEl || !e.touches.length) return;
    const t = e.touches[0];
    moveActive(t.clientX, t.clientY);
  }, { passive: false });

  function endDrag() {
    if (!activeDragEl) return;
    activeDragEl.style.cursor = 'grab';
    activeDragEl = null;
  }

  window.addEventListener('mouseup', endDrag);
  window.addEventListener('touchend', endDrag);
  window.addEventListener('touchcancel', endDrag);

  function placeSticker(st, xPct = null, yPct = null) {
    if (!stickerLayer) return;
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
        span.style.zIndex = img.style.zIndex;
        span.style.display = 'grid';
        span.style.placeItems = 'center';
        span.style.fontSize = '2rem';
        span.textContent = st.fallback || '❄️';
        attachDrag(span);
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
    attachDrag(el);
    stickerLayer.appendChild(el);
  }

  function renderTray() {
    if (!stickerTray) return;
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
        e.dataTransfer?.setData('text/plain', JSON.stringify(st));
      });
      stickerTray.appendChild(item);
    });
  }

  snowGlobe?.addEventListener('dragover', (e) => e.preventDefault());
  snowGlobe?.addEventListener('drop', (e) => {
    e.preventDefault();
    const raw = e.dataTransfer?.getData('text/plain');
    if (!raw) return;
    try {
      const st = JSON.parse(raw);
      const rect = snowGlobe.getBoundingClientRect();
      const xPct = ((e.clientX - rect.left) / rect.width) * 100;
      const yPct = ((e.clientY - rect.top) / rect.height) * 100;
      placeSticker(st, xPct, yPct);
    } catch (_) {}
  });

  btnClearStickers?.addEventListener('click', () => {
    if (stickerLayer) stickerLayer.innerHTML = '';
    topZ = 50;
  });

  // Nieve suave de fondo
  const canvas = document.getElementById('snow-canvas');
  const ctx = canvas?.getContext('2d');
  let flakes = [];

  function resizeSnow() {
    if (!canvas) return;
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
    if (ctx && canvas) {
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
    }
    requestAnimationFrame(tickSnow);
  }
  tickSnow();
})();
