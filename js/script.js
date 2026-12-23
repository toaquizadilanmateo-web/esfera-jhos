const universo = document.querySelector(".universo");
const lienzoNieve = document.getElementById("lienzoNieve");
const ctxNieve = lienzoNieve ? lienzoNieve.getContext("2d") : null;

const portada = document.getElementById("portada");
const btnInflarMuneco = document.getElementById("btnInflarMuneco");
const munecoNieve = document.getElementById("munecoNieve");
const progresoInflado = document.getElementById("progresoInflado");

const bienvenidaNavidad = document.getElementById("bienvenidaNavidad");
const continuarEsfera = document.getElementById("continuarEsfera");

const galaxia = document.getElementById("galaxia");
const esferaPrincipal = document.getElementById("esferaPrincipal");
const musicaAmbiente = document.getElementById("musicaAmbiente");
const botonAmbiente = document.getElementById("toggleAmbiente");

const contenedorEstrellas = document.getElementById("estrellasInteractivas");
const svgConstelacion = document.getElementById("constelacionSvg");
const estadoConstelacion = document.getElementById("estadoConstelacion");

const listaStickersEl = document.getElementById("listaStickers");
const capaStickersColocados = document.getElementById("capaStickersColocados");
const btnLimpiarStickers = document.getElementById("limpiarStickers");

const modalEstrella = document.getElementById("modalEstrella");
const tituloEstrella = document.getElementById("tituloEstrella");
const subtituloEstrella = document.getElementById("subtituloEstrella");
const mensajeEstrella = document.getElementById("mensajeEstrella");
const modalExtra = document.getElementById("modalExtra");
const botonCerrarModal = document.getElementById("cerrarModal");

/* Canciones en assets/music/ (conservadas intactas) */
const listaCanciones = [
    {
        id: "promesa",
        titulo: "La Promesa",
        artista: "Melendi",
        src: "assets/music/la-promesa.mp3",
        motivo: "Elegí esta canción porque no quiero prometerte algo que no pueda cumplir. Prefiero que lo que diga sea tan sincero como lo que hago."
    },
    {
        id: "destino",
        titulo: "Destino o casualidad",
        artista: "Melendi",
        src: "assets/music/destino-o-casualidad.mp3",
        motivo: "Quién diría que una fiesta terminaría convirtiéndose en el inicio de esta pequeña historia. ¿Será destino o casualidad? Eso todavía no lo sé."
    },
    {
        id: "beatles",
        titulo: "And I Love Her",
        artista: "The Beatles",
        src: "assets/music/and-i-love-her.mp3",
        motivo: "Esta canción me recuerda que el cariño verdadero no necesita grandes discursos, sino pequeños detalles que nacen de corazón."
    }
];

/* 5 bolas de nieve con el contenido original de las estrellas */
const estrellasEspeciales = [
    {
        id: "melodia",
        etiqueta: "La melodía",
        titulo: "BOLA 1 · LA MELODÍA",
        subtitulo: "Canciones elegidas para este viaje",
        mensaje: "Elige una canción y reprodúcela solo si te apetece escucharla.",
        x: 80,
        y: 22,
        esMusical: true
    },
    {
        id: "observo",
        etiqueta: "Lo que observo",
        titulo: "BOLA 2 · LO QUE OBSERVO",
        subtitulo: "Detalles sinceros",
        mensaje: "Me gusta descubrir poco a poco esa persona que hay detrás de cada conversación. Tus gustos, tus ocurrencias, tu manera de ver las cosas… son pequeños detalles que hacen que quiera seguir conociéndote.",
        x: 44,
        y: 22
    },
    {
        id: "pensamiento",
        etiqueta: "Un pensamiento",
        titulo: "BOLA 3 · UN PENSAMIENTO",
        subtitulo: "Lo que a veces cuesta decir",
        mensaje: "Quizá no siempre encuentre la manera correcta de decir lo que pienso cuando estoy contigo, pero eso no significa que no tenga cosas bonitas que quisiera compartirte. Y bueno, este pequeño universo es una de ellas.",
        x: 58,
        y: 62
    },
    {
        id: "desconocido",
        etiqueta: "Un mundo desconocido",
        titulo: "BOLA 4 · UN MUNDO DESCONOCIDO",
        subtitulo: "Solo una pregunta",
        mensaje: "🎁 ¿Cuál es el regalo que quieres esta Navidad? Dilo con confianza, aquí los deseos son bienvenidos. ☃️",
        x: 41,
        y: 78,
        esInteractiva: true
    },
    {
        id: "infinito",
        etiqueta: "Nuestro infinito",
        titulo: "BOLA 5 · NUESTRO INFINITO",
        subtitulo: "Cierre del viaje",
        mensaje: "Bueno, Jhoselyn, espero que te haya gustado este pequeño detalle. Sé que quizá no sea la gran cosa, pero lo hice con mucho cariño, pensando en ti y en cada pequeño detalle que quería compartirte. Y ¿sabes qué es lo bonito? Que este pequeño universo siempre estará aquí. No desaparecerá cuando cierres la página, porque está en internet y ahora también es tuyo. Puedes volver a visitarlo cuando quieras.",
        x: 24,
        y: 64
    }
];

const segmentosJ = [
    ["melodia", "observo"],
    ["observo", "pensamiento"],
    ["pensamiento", "desconocido"],
    ["desconocido", "infinito"]
];

/* Stickers navideños + tus 4 imágenes locales en assets/stickers/ */
const catalogoStickers = [
    { id: "meme-ardilla", tipo: "img", src: "assets/stickers/ardilla.png", alt: "Sticker ardilla" },
    { id: "meme-perrito", tipo: "img", src: "assets/stickers/perrito.jpg", alt: "Sticker perrito" },
    { id: "meme-gatito", tipo: "img", src: "assets/stickers/gatito.jpg", alt: "Sticker gatito" },
    { id: "meme-hamster", tipo: "img", src: "assets/stickers/hamster.jpg", alt: "Sticker hamster" },
    { id: "muneco", tipo: "emoji", valor: "⛄", alt: "Muñeco de nieve" },
    { id: "pinguino", tipo: "emoji", valor: "🐧", alt: "Pingüino" },
    { id: "reno", tipo: "emoji", valor: "🦌", alt: "Reno" },
    { id: "arbol", tipo: "emoji", valor: "🎄", alt: "Árbol navideño" },
    { id: "copo", tipo: "emoji", valor: "❄️", alt: "Copo de nieve" },
    { id: "regalo", tipo: "emoji", valor: "🎁", alt: "Regalo" },
    { id: "corazon", tipo: "emoji", valor: "❤️", alt: "Corazón" },
    { id: "estrella", tipo: "emoji", valor: "✨", alt: "Estrellita" }
];

const descubiertas = new Set();
let indiceCancionActual = 0;
let ambienteSilenciado = false;

/* Inflado del muñeco */
const MAX_INFLADO = 6;
let toquesInflado = 0;
let explotando = false;

/* Partículas de nieve y explosión */
let copos = [];
let particulasExplosion = [];

function redimensionarLienzo() {
    if (!lienzoNieve) return;
    lienzoNieve.width = window.innerWidth;
    lienzoNieve.height = window.innerHeight;
}

function crearCopos(cantidad = 75) {
    copos = Array.from({ length: cantidad }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: 1.2 + Math.random() * 2.8,
        velY: 0.6 + Math.random() * 1.4,
        velX: -0.4 + Math.random() * 0.8,
        opacidad: 0.35 + Math.random() * 0.55
    }));
}

function lanzarExplosionNieve() {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight * 0.48;

    for (let i = 0; i < 85; i++) {
        const angulo = Math.random() * Math.PI * 2;
        const velocidad = 2 + Math.random() * 7;
        particulasExplosion.push({
            x: cx,
            y: cy,
            vx: Math.cos(angulo) * velocidad,
            vy: Math.sin(angulo) * velocidad - 1.5,
            r: 2.5 + Math.random() * 5,
            vida: 1,
            esBola: i % 4 === 0
        });
    }
}

function animarNieve() {
    if (!ctxNieve || !lienzoNieve) return;
    ctxNieve.clearRect(0, 0, lienzoNieve.width, lienzoNieve.height);

    copos.forEach((c) => {
        c.y += c.velY;
        c.x += c.velX;
        if (c.y > lienzoNieve.height) {
            c.y = -8;
            c.x = Math.random() * lienzoNieve.width;
        }
        if (c.x < -8) c.x = lienzoNieve.width + 8;
        if (c.x > lienzoNieve.width + 8) c.x = -8;

        ctxNieve.beginPath();
        ctxNieve.arc(c.x, c.y, c.r, 0, Math.PI * 2);
        ctxNieve.fillStyle = `rgba(235, 247, 255, ${c.opacidad})`;
        ctxNieve.fill();
    });

    for (let i = particulasExplosion.length - 1; i >= 0; i--) {
        const p = particulasExplosion[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.12;
        p.vida -= 0.018;

        if (p.vida <= 0) {
            particulasExplosion.splice(i, 1);
            continue;
        }

        ctxNieve.beginPath();
        ctxNieve.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctxNieve.fillStyle = p.esBola
            ? `rgba(255, 214, 224, ${p.vida})`
            : `rgba(255, 255, 255, ${p.vida})`;
        ctxNieve.fill();
    }

    requestAnimationFrame(animarNieve);
}

/* Música ambiente */
function actualizarTextoAmbiente() {
    if (!botonAmbiente) return;
    botonAmbiente.textContent = ambienteSilenciado ? "Música: OFF" : "Música: ON";
    botonAmbiente.setAttribute("aria-pressed", String(ambienteSilenciado));
}

function iniciarMusicaAmbiente() {
    if (!musicaAmbiente || ambienteSilenciado) return;
    musicaAmbiente.volume = 0.25;
    musicaAmbiente.play().catch(() => {});
}

if (botonAmbiente) {
    botonAmbiente.addEventListener("click", () => {
        ambienteSilenciado = !ambienteSilenciado;
        actualizarTextoAmbiente();
        if (!musicaAmbiente) return;
        if (ambienteSilenciado) musicaAmbiente.pause();
        else iniciarMusicaAmbiente();
    });
}

/* Inflado y explosión del muñeco */
if (btnInflarMuneco) {
    btnInflarMuneco.addEventListener("click", () => {
        if (explotando) return;
        iniciarMusicaAmbiente();

        toquesInflado += 1;
        const escala = 1 + toquesInflado * 0.16;
        if (munecoNieve) {
            munecoNieve.style.setProperty("--escala-muneco", escala.toFixed(2));
        }
        if (progresoInflado) {
            progresoInflado.textContent = `Inflado: ${Math.min(toquesInflado, MAX_INFLADO)} / ${MAX_INFLADO}`;
        }

        if (toquesInflado >= MAX_INFLADO) {
            explotando = true;
            btnInflarMuneco.classList.add("estallando");
            lanzarExplosionNieve();

            setTimeout(() => {
                if (portada) {
                    portada.classList.add("oculta");
                    portada.classList.add("eliminada");
                }
                if (bienvenidaNavidad) {
                    bienvenidaNavidad.classList.add("activa");
                    bienvenidaNavidad.setAttribute("aria-hidden", "false");
                }
            }, 520);
        }
    });
}

if (continuarEsfera) {
    continuarEsfera.addEventListener("click", () => {
        if (bienvenidaNavidad) {
            bienvenidaNavidad.classList.remove("activa");
            bienvenidaNavidad.setAttribute("aria-hidden", "true");
        }
        if (galaxia) galaxia.classList.add("activa");
        if (universo) universo.classList.add("en-galaxia");
    });
}

/* Constelación J y 5 bolas de nieve */
function obtenerEstrellaPorId(id) {
    return estrellasEspeciales.find((estrella) => estrella.id === id);
}

function actualizarConstelacion() {
    if (estadoConstelacion) {
        const total = estrellasEspeciales.length;
        const actual = descubiertas.size;
        estadoConstelacion.textContent = actual === total
            ? "Constelación J completa · 5 de 5 bolas descubiertas"
            : `Constelación J · ${actual} de ${total} descubiertas`;
    }

    if (!svgConstelacion) return;
    svgConstelacion.innerHTML = "";

    segmentosJ.forEach(([origenId, destinoId]) => {
        if (!descubiertas.has(origenId) || !descubiertas.has(destinoId)) return;
        const origen = obtenerEstrellaPorId(origenId);
        const destino = obtenerEstrellaPorId(destinoId);
        if (!origen || !destino) return;

        const linea = document.createElementNS("http://www.w3.org/2000/svg", "line");
        linea.setAttribute("x1", origen.x);
        linea.setAttribute("y1", origen.y);
        linea.setAttribute("x2", destino.x);
        linea.setAttribute("y2", destino.y);
        linea.setAttribute("stroke", "rgba(234, 245, 255, 0.85)");
        linea.setAttribute("stroke-width", "0.7");
        linea.setAttribute("stroke-dasharray", "1.6 1.2");
        svgConstelacion.appendChild(linea);
    });
}

function crearBolasNieve() {
    if (!contenedorEstrellas) return;

    estrellasEspeciales.forEach((estrella) => {
        const boton = document.createElement("button");
        boton.type = "button";
        boton.className = "estrella-btn";
        boton.style.left = `${estrella.x}%`;
        boton.style.top = `${estrella.y}%`;
        boton.setAttribute("aria-label", `Abrir ${estrella.etiqueta}`);

        const etiqueta = document.createElement("span");
        etiqueta.className = "estrella-etiqueta";
        etiqueta.textContent = estrella.etiqueta;
        boton.appendChild(etiqueta);

        boton.addEventListener("click", () => {
            descubiertas.add(estrella.id);
            boton.classList.add("descubierta");
            actualizarConstelacion();
            abrirModalEstrella(estrella);
        });

        contenedorEstrellas.appendChild(boton);
    });
}

/* Stickers arrastrables dentro de la esfera */
function hacerArrastrableEnEsfera(el) {
    let arrastrando = false;

    el.addEventListener("pointerdown", (e) => {
        arrastrando = true;
        el.setPointerCapture(e.pointerId);
    });

    el.addEventListener("pointermove", (e) => {
        if (!arrastrando || !esferaPrincipal) return;
        const rect = esferaPrincipal.getBoundingClientRect();
        const x = Math.max(14, Math.min(rect.width - 14, e.clientX - rect.left));
        const y = Math.max(14, Math.min(rect.height - 14, e.clientY - rect.top));
        el.style.left = `${(x / rect.width) * 100}%`;
        el.style.top = `${(y / rect.height) * 100}%`;
    });

    const terminar = () => { arrastrando = false; };
    el.addEventListener("pointerup", terminar);
    el.addEventListener("pointercancel", terminar);
}

function colocarStickerEnEsfera(sticker, xPct = 50, yPct = 52) {
    if (!capaStickersColocados) return;

    const nodo = document.createElement("div");
    nodo.className = "sticker-colocado";
    nodo.style.left = `${xPct}%`;
    nodo.style.top = `${yPct}%`;
    nodo.title = "Arrastra para mover";

    if (sticker.tipo === "img") {
        const img = document.createElement("img");
        img.src = sticker.src;
        img.alt = sticker.alt;
        img.onerror = () => {
            nodo.textContent = "❄️";
        };
        nodo.appendChild(img);
    } else {
        nodo.textContent = sticker.valor;
    }

    hacerArrastrableEnEsfera(nodo);
    capaStickersColocados.appendChild(nodo);
}

function renderizarBandejaStickers() {
    if (!listaStickersEl) return;

    catalogoStickers.forEach((sticker) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "sticker-item";
        btn.setAttribute("aria-label", `Agregar ${sticker.alt}`);

        if (sticker.tipo === "img") {
            const img = document.createElement("img");
            img.src = sticker.src;
            img.alt = sticker.alt;
            img.onerror = () => {
                btn.textContent = "❄️";
            };
            btn.appendChild(img);
        } else {
            btn.textContent = sticker.valor;
        }

        btn.addEventListener("click", () => {
            const jitterX = 32 + Math.random() * 36;
            const jitterY = 38 + Math.random() * 34;
            colocarStickerEnEsfera(sticker, jitterX, jitterY);
        });

        listaStickersEl.appendChild(btn);
    });
}

if (btnLimpiarStickers && capaStickersColocados) {
    btnLimpiarStickers.addEventListener("click", () => {
        capaStickersColocados.innerHTML = "";
    });
}

/* Reproductor musical de la Bola 1 */
function renderizarReproductorMusical(contenedor) {
    const cancion = listaCanciones[indiceCancionActual];

    contenedor.innerHTML = `
        <div class="tarjeta-cancion">
            <p><strong>${cancion.titulo}</strong> — ${cancion.artista}</p>
            <p>${cancion.motivo}</p>
            <audio id="reproductorEstrella" controls preload="none" src="${cancion.src}"></audio>
            <div style="display:flex; gap:8px; margin-top:8px; flex-wrap:wrap;">
                ${listaCanciones.map((item, i) => `
                    <button type="button" data-indice="${i}" class="btn-pista" style="padding:7px 12px; font-size:12px; opacity:${i === indiceCancionActual ? "1" : "0.7"};">
                        ${item.titulo}
                    </button>
                `).join("")}
            </div>
        </div>
    `;

    const audioEstrella = contenedor.querySelector("#reproductorEstrella");
    if (audioEstrella) {
        audioEstrella.addEventListener("play", () => {
            if (musicaAmbiente) musicaAmbiente.pause();
        });
    }

    contenedor.querySelectorAll(".btn-pista").forEach((btn) => {
        btn.addEventListener("click", () => {
            indiceCancionActual = Number(btn.dataset.indice);
            renderizarReproductorMusical(contenedor);
        });
    });
}

/* Pregunta navideña de la Bola 4 */
function renderizarPreguntaNavidena(contenedor) {
    const claveGuardada = "esfera_jhos_regalo_navidad";
    const deseoPrevio = localStorage.getItem(claveGuardada) || "";

    contenedor.innerHTML = `
        <div class="pregunta-box">
            <label for="inputDeseoNavidad">Escribe tu deseo navideño:</label>
            <textarea
                id="inputDeseoNavidad"
                placeholder="Ej. Un detalle, una salida, algo dulce..."
            >${deseoPrevio}</textarea>
            <button type="button" id="guardarDeseoNavidad">Enviar deseo</button>
            <span class="respuesta-guardada" id="estadoDeseo">
                ${deseoPrevio ? `Deseo guardado: ${deseoPrevio}` : "Aún no envías tu deseo."}
            </span>
        </div>
    `;

    const inputDeseo = contenedor.querySelector("#inputDeseoNavidad");
    const btnGuardar = contenedor.querySelector("#guardarDeseoNavidad");
    const estadoDeseo = contenedor.querySelector("#estadoDeseo");

    if (btnGuardar && inputDeseo) {
        btnGuardar.addEventListener("click", () => {
            const texto = inputDeseo.value.trim();
            if (!texto) {
                if (estadoDeseo) estadoDeseo.textContent = "Escribe algo antes de enviar.";
                return;
            }
            localStorage.setItem(claveGuardada, texto);
            if (estadoDeseo) estadoDeseo.textContent = `Deseo guardado: ${texto}`;
        });
    }
}

/* Modal */
function abrirModalEstrella(estrella) {
    if (!modalEstrella || !tituloEstrella || !subtituloEstrella || !mensajeEstrella || !modalExtra) return;

    tituloEstrella.textContent = estrella.titulo;
    subtituloEstrella.textContent = estrella.subtitulo;
    mensajeEstrella.textContent = estrella.mensaje;
    modalExtra.innerHTML = "";

    if (estrella.esMusical) renderizarReproductorMusical(modalExtra);
    if (estrella.esInteractiva) renderizarPreguntaNavidena(modalExtra);

    modalEstrella.classList.add("activa");
    modalEstrella.setAttribute("aria-hidden", "false");
}

function cerrarModalEstrella() {
    if (!modalEstrella) return;
    const audioActivo = modalEstrella.querySelector("audio");
    if (audioActivo) audioActivo.pause();
    modalEstrella.classList.remove("activa");
    modalEstrella.setAttribute("aria-hidden", "true");
}

if (botonCerrarModal) botonCerrarModal.addEventListener("click", cerrarModalEstrella);
if (modalEstrella) {
    modalEstrella.addEventListener("click", (e) => {
        if (e.target === modalEstrella) cerrarModalEstrella();
    });
}
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") cerrarModalEstrella();
});

/* Inicialización */
window.addEventListener("resize", redimensionarLienzo);
redimensionarLienzo();
crearCopos();
animarNieve();

actualizarTextoAmbiente();
crearBolasNieve();
actualizarConstelacion();
renderizarBandejaStickers();
