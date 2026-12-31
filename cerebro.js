// El cerebro de la rival: una red neuronal chiquita, hecha de 57 números.
const ENTRADAS = 5;
const OCULTAS = 8;
const TAMANIO = OCULTAS * (ENTRADAS + 1) + (OCULTAS + 1);

// una rival recién nacida: 57 números al azar entre -1 y 1
function cerebroAlAzar() {
  return Array.from({ length: TAMANIO }, () => Math.random() * 2 - 1);
}

// lo que la rival "ve": cinco números, achicados para que sean parecidos entre sí
function mirar(pelota, rivalY) {
  return [
    pelota.x / ANCHO,
    pelota.y / ALTO - 0.5,
    pelota.vx / 8,
    pelota.vy / 8,
    rivalY / ALTO - 0.5
  ];
}

// mezcla lo que ve con sus 57 números y contesta entre -1 (subir) y 1 (bajar)
function decidir(cerebro, numeros) {
  let i = 0;
  const intermedios = [];
  for (let n = 0; n < OCULTAS; n++) {
    let suma = cerebro[i++];
    for (const numero of numeros) suma += numero * cerebro[i++];
    intermedios.push(Math.tanh(suma));
  }
  let salida = cerebro[i++];
  for (const valor of intermedios) salida += valor * cerebro[i++];
  return Math.tanh(salida);
}

function moverConCerebro(cerebro, rivalY, pelota) {
  const decision = decidir(cerebro, mirar(pelota, rivalY));
  return limitar(rivalY + decision * VEL_RIVAL, LARGO / 2, ALTO - LARGO / 2);
}
