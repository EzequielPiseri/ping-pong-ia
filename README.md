# ¿Le ganás a una IA que aprendió sola?

*Proyecto 7 de mi serie de 10 proyectos de datos.*

Un ping pong en el navegador contra una rival que nadie programó para jugar bien: aprendió por evolución. También podés entrenar la tuya y jugarle mientras mejora. Está hecho en JavaScript puro, sin librerías.

**[Jugalo acá](https://ezequielpiseri.github.io/ping-pong-ia/)**

![Ping pong contra una IA](img/ping-pong.png)

## Cómo aprende

1. Nacen 50 rivales. Cada una decide con una red neuronal de 57 números al azar.
2. Todas juegan los mismos 40 tiros.
3. Quedan las 10 que alcanzan más pelotas.
4. Las otras 40 se reemplazan por copias de las mejores, con pequeños cambios.
5. Se repite 100 veces, en unos 20 segundos.

La IA no ve la pantalla. Recibe cinco números: dónde está la pelota, hacia dónde va (de costado y de arriba a abajo) y dónde está su paleta.

## ¿Aprendió algo?

Para que hubiera algo que aprender, su paleta es más lenta que la pelota: con seguirla no alcanza. Pelotas que alcanza cada una, sobre 5.000 tiros:

| | Todos los tiros | Con rebote |
|---|---|---|
| Recién nacida | 23 % | 23 % |
| Con 10 generaciones | 53 % | 54 % |
| Sin IA, sigue la pelota | 63 % | 50 % |
| Sin IA, la sigue sin irse del todo a las puntas | 72 % | 61 % |
| **Con 100 generaciones** | **79 %** | **72 %** |
| Perfecta, calcula dónde cae | 100 % | 100 % |

**Parecía que anticipaba, y es a medias.** Al jugarle daba la impresión de ir directo adonde iba a caer la pelota. Lo medí: cuando la pelota va para un lado y va a caer del otro, se mueve hacia donde cae solo entre el 31 y el 40 % de las veces. Una parte de su mejora se explica con un truco simple, no irse del todo a las puntas. El resto, sobre todo en los rebotes, no lo explican los trucos que probé.

## Contra un humano

Jugué un partido a 5 puntos contra cada una:

| Recién nacida | 10 generaciones | 100 generaciones | Sin IA |
|---|---|---|---|
| 5 a 0 | 5 a 1 | 5 a 2 | 5 a 1 |

Gané los cuatro. Son muy pocos puntos para sacar conclusiones.

## Limitaciones

- **Depende de la suerte.** De 13 entrenamientos, 2 se trabaron en 64 y 66 %, casi igual que la que no usa IA. Los demás llegaron a entre 76 y 83 %.
- Aprende con tiros al azar, no contra una persona que le busca el punto débil.
- Solo aprende a alcanzar la pelota, no a devolverla con mala intención.

## Archivos

- `juego.js`: las reglas
- `cerebro.js`: la red neuronal
- `evolucion.js`: la selección y los hijos
- `cerebros.js`: la IA que ya viene entrenada
- `pantalla.js`: mesa, controles y puntaje
- `entrenar.js`: el botón de entrenar y el gráfico

Para correrlo, abrí `index.html`.
