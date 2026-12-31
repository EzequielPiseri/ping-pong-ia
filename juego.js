// Las reglas del juego. Acá no se dibuja nada.
const ANCHO = 800;
const ALTO = 500;
const RADIO = 8;
const LARGO = 90;             // largo de las paletas
const X_VOS = 30;             // tu paleta está a la izquierda
const X_RIVAL = ANCHO - 30;   // la rival, a la derecha
const VEL_RIVAL = 3;          // lo máximo que se mueve la rival por paso

function limitar(valor, minimo, maximo) {
  return Math.max(minimo, Math.min(maximo, valor));
}

function nuevaPelota() {
  const haciaDonde = Math.random() < 0.5 ? -1 : 1;
  return {
    x: ANCHO / 2,
    y: ALTO / 2,
    vx: 8 * haciaDonde,              // cuánto avanza de costado en cada paso
    vy: Math.random() * 8 - 4        // cuánto sube o baja en cada paso
  };
}

function moverPelota(pelota) {
  pelota.x += pelota.vx;
  pelota.y += pelota.vy;

  const tocaArriba = pelota.y < RADIO && pelota.vy < 0;
  const tocaAbajo = pelota.y > ALTO - RADIO && pelota.vy > 0;
  if (tocaArriba || tocaAbajo) {
    pelota.vy = -pelota.vy;
  }
}

// ¿la pelota está a la altura de la paleta?
function leDa(pelota, paletaY) {
  return Math.abs(pelota.y - paletaY) < LARGO / 2 + RADIO;
}

// el ángulo depende de dónde pega: en el medio sale derecha, en la punta sale cruzada
function golpear(pelota, paletaY) {
  pelota.vx = -pelota.vx;
  pelota.vy = 8 * (pelota.y - paletaY) / (LARGO / 2 + RADIO);
}

// la rival sin IA: persigue la pelota, pero no puede moverse más de VEL_RIVAL
function seguirPelota(rivalY, pelota) {
  const paso = limitar(pelota.y - rivalY, -VEL_RIVAL, VEL_RIVAL);
  return limitar(rivalY + paso, LARGO / 2, ALTO - LARGO / 2);
}
