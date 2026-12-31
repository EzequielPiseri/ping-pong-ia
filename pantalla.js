// Dibuja la mesa, lee el mouse y lleva el puntaje.
const FUERA = 150;            // cuánto sigue de largo antes de contar el punto
const PASO = 1000 / 120;      // 120 pasos por segundo, igual en cualquier monitor
const mesa = document.getElementById("mesa");
const lienzo = mesa.getContext("2d");
const empezar = document.getElementById("empezar");

// cada rival es una función que dice a dónde mover la paleta
const rivales = {
  regla: seguirPelota,
  generacion1: conCerebro(GUARDADA.generacion1),
  generacion10: conCerebro(GUARDADA.generacion10),
  generacion100: conCerebro(GUARDADA.generacion100)
};

let moverRival = rivales.generacion100;
let pelota = nuevaPelota();
let estela = [];
let vosY = ALTO / 2;
let rivalY = ALTO / 2;
let puntosVos = 0;
let puntosRival = 0;
let jugando = false;
let teclas = 0;

function conCerebro(cerebro) {
  return (rivalY, pelota) => moverConCerebro(cerebro, rivalY, pelota);
}

function escribirPuntos() {
  document.getElementById("puntosVos").textContent = puntosVos;
  document.getElementById("puntosRival").textContent = puntosRival;
}

function nuevoPunto() {
  pelota = nuevaPelota();
  estela = [];
  escribirPuntos();
}

function elegirRival(mover, nombre) {
  moverRival = mover;
  document.getElementById("nombreRival").textContent = nombre;
  puntosVos = 0;
  puntosRival = 0;
  nuevoPunto();
}

const botonesRival = document.querySelectorAll("[data-rival]");
function marcarRival(clave) {
  for (const otro of botonesRival) {
    otro.setAttribute("aria-pressed", String(otro.dataset.rival === clave));
  }
}
for (const boton of botonesRival) {
  boton.addEventListener("click", () => {
    marcarRival(boton.dataset.rival);
    elegirRival(rivales[boton.dataset.rival], boton.textContent);
  });
}

empezar.addEventListener("click", () => {
  jugando = true;
  empezar.hidden = true;
  mesa.focus({ preventScroll: true });
});

// la mesa se achica en el celular, así que paso de píxeles de pantalla a píxeles de mesa
window.addEventListener("pointermove", (evento) => {
  // con el dedo, solo si empezó en la mesa: afuera se usa para desplazar la página
  if (evento.pointerType === "touch" && evento.target !== mesa) return;
  const caja = mesa.getBoundingClientRect();
  const y = (evento.clientY - caja.top) * ALTO / caja.height;
  vosY = limitar(y, LARGO / 2, ALTO - LARGO / 2);
});
mesa.addEventListener("keydown", (evento) => {
  if (evento.key === "ArrowUp") teclas = -1;
  else if (evento.key === "ArrowDown") teclas = 1;
  else return;
  evento.preventDefault();
});
mesa.addEventListener("keyup", () => { teclas = 0; });
mesa.addEventListener("blur", () => { teclas = 0; });

function jugar() {
  const antes = pelota.x;
  estela.push({ x: pelota.x, y: pelota.y });
  if (estela.length > 9) estela.shift();

  moverPelota(pelota);
  vosY = limitar(vosY + teclas * 8, LARGO / 2, ALTO - LARGO / 2);
  rivalY = moverRival(rivalY, pelota);

  // solo se le puede pegar en el momento en que cruza la línea de la paleta
  const cruzaVos = antes > X_VOS && pelota.x <= X_VOS;
  const cruzaRival = antes < X_RIVAL && pelota.x >= X_RIVAL;
  if (cruzaVos && leDa(pelota, vosY)) golpear(pelota, vosY);
  if (cruzaRival && leDa(pelota, rivalY)) golpear(pelota, rivalY);

  // el punto se cuenta cuando ya se fue de la pantalla
  if (pelota.x < -FUERA) {
    puntosRival += 1;
    nuevoPunto();
  } else if (pelota.x > ANCHO + FUERA) {
    puntosVos += 1;
    nuevoPunto();
  }
}

function circulo(x, y, radio, color) {
  lienzo.fillStyle = color;
  lienzo.beginPath();
  lienzo.arc(x, y, radio, 0, 2 * Math.PI);
  lienzo.fill();
}

function paleta(x, y, color) {
  lienzo.fillStyle = color;
  lienzo.beginPath();
  lienzo.roundRect(x, y - LARGO / 2, 16, LARGO, 8);
  lienzo.fill();
}

function dibujar() {
  lienzo.fillStyle = "#1f3fd6";
  lienzo.fillRect(0, 0, ANCHO, ALTO);

  // líneas de la mesa y red
  lienzo.fillStyle = "white";
  lienzo.fillRect(0, 0, ANCHO, 6);
  lienzo.fillRect(0, ALTO - 6, ANCHO, 6);
  lienzo.fillRect(0, 0, 6, ALTO);
  lienzo.fillRect(ANCHO - 6, 0, 6, ALTO);
  lienzo.fillRect(0, ALTO / 2 - 1.5, ANCHO, 3);
  lienzo.fillStyle = "#1c1233";
  lienzo.fillRect(ANCHO / 2 - 3, 0, 6, ALTO);

  paleta(X_VOS - RADIO - 16, vosY, "#ff3b4e");
  paleta(X_RIVAL + RADIO, rivalY, "#1c1233");

  if (!jugando) return;
  estela.forEach((punto, i) => {
    circulo(punto.x, punto.y, RADIO * (i + 1) / 11, "rgba(255, 225, 90, " + (i + 1) / 18 + ")");
  });
  circulo(pelota.x, pelota.y, RADIO, "#ffe15a");
}

let ultimo = performance.now();
let pendiente = 0;
function cuadro(ahora) {
  // si la pestaña estuvo oculta, no intenta recuperar todo el tiempo perdido
  pendiente += Math.min(100, Math.max(0, ahora - ultimo));
  ultimo = ahora;
  while (pendiente >= PASO) {
    if (jugando) jugar();
    pendiente -= PASO;
  }
  dibujar();
  requestAnimationFrame(cuadro);
}

requestAnimationFrame(cuadro);
