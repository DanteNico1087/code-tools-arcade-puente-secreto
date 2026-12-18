# El puente secreto · Code Tools Arcade

Un frasco violeta, cinco baldosas y un portal al otro lado del abismo. Este minijuego muestra cómo usar el estado de un objeto y el tiempo transcurrido para decidir cuándo se puede cruzar un puente.

<!-- Cuando la demo esté publicada y verificada, reemplazá URL_VERIFICADA y quitá el comentario.
[![Jugar demo](jugar.svg)](URL_VERIFICADA)
-->

## Cómo jugar

1. Desde el inicio, subí una casilla y avanzá dos a la derecha. Al pisar el frasco, la poción pasa al inventario.
2. Bajá una casilla y avanzá una a la derecha. La flecha celeste marca la entrada al puente.
3. Usá la poción. Se consume al instante. Esperá a que las cinco baldosas se acomoden.
4. Mantené la derecha para llegar al portal dorado. Si pisás el vacío por fuera de la fila central, podés reintentar en la misma pantalla.

| Acción | Teclado | Pantalla |
| --- | --- | --- |
| Caminar | Flechas o WASD | Tocá o mantené una flecha |
| Usar la poción | Espacio | Tocá **Usar poción** |
| Volver al inicio | R | Tocá **Reiniciar** o **Reintentar** |

## Ejecutar en local

Descargá y descomprimí el proyecto. Abrí `index.html` en el navegador. Conservá juntos los archivos. La partida funciona sin instalar paquetes, sin conexión y sin servidor.

## Dónde mirar el código

| Archivo | Contenido |
| --- | --- |
| `index.html` | Lienzo, mensajes e inventario. |
| `estilo.css` | Distribución de la pantalla y controles táctiles. |
| `juego.js` | Movimiento, estado de la poción, colisiones y reinicio. |
| `arte.js` | Ruinas, personaje, iluminación y animación en Canvas 2D. |
| `pocion.svg` | Frasco original de la serie de Code Tools. |
| `jugar.svg` | Botón del README para la versión en línea. |
| `README.md` y `LICENSE` | Guía y licencia. |

### Experimentá con la velocidad

En las primeras líneas de `juego.js`, cambiá `const MS_POR_BALDOSA = 700;` y recargá la página. Usá un número positivo. Con 700 ms, las cinco baldosas tardan 3,5 segundos. Con 350 ms, tardan 1,75 segundos. Dejá `TOTAL` en 5 porque coincide con el ancho del abismo.

`recoger()` mueve la poción del suelo al inventario. `usar()` comprueba que esté ahí, la consume y guarda el instante de inicio. En cada cuadro, `revelar()` cuenta solo las baldosas que ya terminaron de subir. Mientras `puedeCruzar()` devuelva `false`, `mover()` detiene al personaje en la entrada.

Para comprobarlo, intentá cruzar justo cuando aparece la cuarta baldosa. Volvé a intentarlo después de la quinta. Probá también usar la poción dos veces.

## Licencia y recursos

[MIT](LICENSE) para el código, la documentación y los gráficos propios de esta demo, incluidos ambos SVG. Si redistribuís el proyecto o una parte sustancial, conservá el aviso de copyright y la licencia. El juego usa las fuentes del sistema y no descarga recursos externos.
