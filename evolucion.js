// Hace evolucionar cerebros: juegan todos, quedan los mejores y tienen hijos con cambios.
const POBLACION = 50;
const MEJORES = 10;
const TIROS = 40;

// un tiro es una altura y un ángulo de ida, y un ángulo de vuelta
function tirosAlAzar(cantidad) {
  return Array.from({ length: cantidad }, () => ({
    y: RADIO + Math.random() * (ALTO - 2 * RADIO),
    ida: Math.random() * 16 - 8,
    vuelta: Math.random() * 16 - 8
  }));
}

// juega todos los tiros sin dibujar y devuelve el % que alcanzó
function probar(mover, tiros) {
  let rivalY = ALTO / 2;
  let alcanzados = 0;
  for (const tiro of tiros) {
    const pelota = { x: X_VOS, y: tiro.y, vx: 8, vy: tiro.ida };
    while (pelota.x < X_RIVAL) {
      moverPelota(pelota);
      rivalY = mover(rivalY, pelota);
    }
    if (leDa(pelota, rivalY)) alcanzados += 1;

    pelota.vx = -8;
    pelota.vy = tiro.vuelta;
    while (pelota.x > X_VOS) {
      moverPelota(pelota);
      rivalY = mover(rivalY, pelota);
    }
  }
  return 100 * alcanzados / tiros.length;
}

// si siguiera derecho sin paredes, ¿se iría de la mesa? entonces rebota
function rebota(tiro) {
  const pasos = (X_RIVAL - X_VOS) / 8;
  const llegada = tiro.y + tiro.ida * pasos;
  return llegada < RADIO || llegada > ALTO - RADIO;
}

// un hijo es una copia con algunos números un poco cambiados
function hijo(cerebro) {
  return cerebro.map((numero) =>
    Math.random() < 0.3 ? numero + (Math.random() - 0.5) * 1.5 : numero
  );
}

// recibe los cerebros con su puntaje y devuelve los de la siguiente generación
function siguienteGeneracion(resultados) {
  const mejores = resultados
    .sort((a, b) => b.puntaje - a.puntaje)
    .slice(0, MEJORES)
    .map((resultado) => resultado.cerebro);

  const nuevos = [...mejores];
  while (nuevos.length < POBLACION) {
    const padre = mejores[Math.floor(Math.random() * MEJORES)];
    nuevos.push(hijo(padre));
  }
  return nuevos;
}
