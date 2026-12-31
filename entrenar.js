// El botón Entrenar: trabaja de a ratitos para que el juego no se trabe.
const GENERACIONES = 100;
const RATITO = 8;   // milisegundos de entrenamiento por cuadro
const boton = document.getElementById("entrenar");
const estado = document.getElementById("estado");
const examen = tirosAlAzar(400);   // los mismos tiros para todos, nunca usados para aprender
const notaRegla = Math.round(probar(seguirPelota, examen));

function puntuar(cerebro, tiros) {
  return probar(conCerebro(cerebro), tiros);
}

// el gráfico: generación de costado, % de pelotas alcanzadas hacia arriba
function dibujarGrafico(curva) {
  const x = (generacion) => 48 + generacion * 4.3;
  const y = (nota) => 282 - nota * 2.6;
  const lineas = [0, 50, 100].map((nota) =>
    `<path d="M48 ${y(nota)}H478" stroke="#1c1233" stroke-width="2" opacity="0.3"></path>
     <text x="40" y="${y(nota) + 6}" text-anchor="end">${nota}</text>`).join("");
  const [ultimaGen, ultimaNota] = curva[curva.length - 1];
  const camino = curva.map(([generacion, nota], i) => (i ? "L" : "M") + x(generacion) + " " + y(nota)).join("");

  document.getElementById("grafico").innerHTML = `${lineas}
    <path d="M48 ${y(notaRegla)}H478" stroke="#1c1233" stroke-width="4" stroke-dasharray="3 9" stroke-linecap="round"></path>
    <text x="478" y="${y(notaRegla) + 48}" text-anchor="end">sin IA: ${notaRegla} %</text>
    <path d="${camino}" fill="none" stroke="#1f3fd6" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"></path>
    <circle cx="${x(ultimaGen)}" cy="${y(ultimaNota)}" r="10" fill="#ffe15a" stroke="#1c1233" stroke-width="4"></circle>
    <text x="${Math.min(x(ultimaGen), 456)}" y="${y(ultimaNota) - 20}" text-anchor="middle">${ultimaNota} %</text>
    <text x="48" y="318">generación 0</text>
    <text x="478" y="318" text-anchor="end">100</text>`;
}

// compara la IA con la regla simple, separando los tiros que rebotan
function informe(cerebro) {
  const conRebote = examen.filter((tiro) => rebota(tiro));
  const sinRebote = examen.filter((tiro) => !rebota(tiro));
  console.table({
    "seguir la pelota": {
      "sin rebote": Math.round(probar(seguirPelota, sinRebote)),
      "con rebote": Math.round(probar(seguirPelota, conRebote))
    },
    "IA entrenada": {
      "sin rebote": Math.round(puntuar(cerebro, sinRebote)),
      "con rebote": Math.round(puntuar(cerebro, conRebote))
    }
  });
}

boton.addEventListener("click", () => {
  boton.disabled = true;
  for (const otro of botonesRival) otro.disabled = true;
  marcarRival("ninguno");
  document.getElementById("tituloGrafico").textContent = "Pelotas que alcanza la tuya";

  let cerebros = Array.from({ length: POBLACION }, cerebroAlAzar);
  let resultados = [];
  let tiros = tirosAlAzar(TIROS);
  let generacion = 0;
  const curva = [];
  elegirRival(conCerebro(cerebros[0]), "Aprendiendo");

  function terminarGeneracion() {
    cerebros = siguienteGeneracion(resultados);
    resultados = [];
    tiros = tirosAlAzar(TIROS);
    generacion += 1;
    moverRival = conCerebro(cerebros[0]);
    estado.textContent = "Generación " + generacion + " de " + GENERACIONES;

    // guardo tres momentos para poder jugar después contra cada uno
    if ([1, 10, 100].includes(generacion)) {
      rivales["generacion" + generacion] = moverRival;
    }
    if (generacion === 1 || generacion % 10 === 0) {
      curva.push([generacion, Math.round(puntuar(cerebros[0], examen))]);
      dibujarGrafico(curva);
    }
  }

  function entrenarUnRato() {
    const hasta = performance.now() + RATITO;
    while (performance.now() < hasta && generacion < GENERACIONES) {
      const candidato = cerebros[resultados.length];
      resultados.push({ cerebro: candidato, puntaje: puntuar(candidato, tiros) });
      if (resultados.length === POBLACION) terminarGeneracion();
    }
    if (generacion < GENERACIONES) {
      requestAnimationFrame(entrenarUnRato);
      return;
    }

    boton.disabled = false;
    boton.textContent = "Entrenar otra";
    for (const otro of botonesRival) otro.disabled = false;
    marcarRival("generacion100");
    elegirRival(rivales.generacion100, "Entrenada");
    const nota = curva[curva.length - 1][1];
    estado.textContent = nota > notaRegla + 5
      ? "Listo: alcanza " + nota + " de cada 100 pelotas. Los botones de arriba ahora son la tuya."
      : "Se quedó en " + nota + " de cada 100, casi como la que no usa IA. A veces pasa: probá entrenar otra.";
    informe(cerebros[0]);
  }
  entrenarUnRato();
});

dibujarGrafico(GUARDADA.curva);
