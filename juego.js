// Distancia entre las dos orillas y tiempo de aparición de cada piedra.
const TOTAL = 5;
const MS_POR_BALDOSA = 700;
const PASO_MS = 185;
const aviso = document.querySelector('#aviso');
const inventario = document.querySelector('#usar');
const reset = document.querySelector('#reset');
const cantidad = document.querySelector('#cantidad');
const direcciones = {
  arriba: [0,-1], abajo: [0,1], izquierda: [-1,0], derecha: [1,0]
};
const teclas = {
  ArrowRight:'derecha', ArrowLeft:'izquierda', ArrowUp:'arriba', ArrowDown:'abajo',
  KeyA:'izquierda', KeyD:'derecha', KeyW:'arriba', KeyS:'abajo'
};
let pocion, visibles, fase, inicio, caida, victoria, jugador;
let retenida, pendiente, mensaje, hasta;

function reiniciar() {
  pocion = "suelo";
  visibles = 0;
  fase = "jugando";
  inicio = caida = victoria = null;
  jugador = {x:1, y:2, desdeX:1, desdeY:2, paso:-Infinity, cara:1};
  soltar();
  pendiente = null;
  hasta = 0;
  actualizarPanel();
}

function recoger() {
  if (pocion === "suelo") {
    pocion = "inventario";
    hasta = 0;
  }
}

function enInventario() {
  return pocion === "inventario";
}

function avisarSinPocion() {
  avisar(pocion === "suelo" ? "Primero recogé la poción." : "Ya usaste la poción.");
}

function usar() {
  if (fase !== "jugando") return;
  if (!enInventario()) {
    avisarSinPocion();
    return;
  }
  pocion = "consumida";
  inicio = performance.now();
  hasta = 0;
}

function revelar(ahora) {
  const tiempo = Math.max(0, ahora - inicio);
  const n = Math.floor(
    tiempo / MS_POR_BALDOSA
  );
  visibles = Math.min(n, TOTAL);
}

function puedeCruzar() {
  return visibles === TOTAL;
}

function avisar(texto) {
  mensaje = texto;
  hasta = performance.now() + 1250;
}

function bloquearPaso() {
  const falta = enInventario() ? "Usá la poción." : "Buscá la poción.";
  avisar(inicio === null ? "Paso cerrado. " + falta : "Esperá la última baldosa.");
  soltar();
}

function mover(dir, ahora) {
  const [dx,dy] = direcciones[dir];
  const x = jugador.x + dx, y = jugador.y + dy;
  if (dx) jugador.cara = dx;
  if (x < 1 || x > 13 || y < 0 || y > 4) return;
  if (x >= 5 && x <= 4 + TOTAL) {
    if (y !== 2) {
      fase = "cayendo";
      caida = ahora;
      soltar();
    }
    if (y === 2 && !puedeCruzar()) {
      bloquearPaso();
      return;
    }
  }
  hasta = 0;
  Object.assign(jugador, {desdeX:jugador.x, desdeY:jugador.y, x,y,paso:ahora});
}

function alLlegar() {
  const {x,y} = jugador;
  if (x === 3 && y === 1) recoger();
  if (x === 13 && y === 2) {
    fase = "ganaste";
    victoria = performance.now();
    soltar();
  }
}

function pista() {
  if (fase === "ganaste") return "¡Nivel completado! Llegaste al portal.";
  if (fase === "cayendo") return "¡Caíste al abismo! Tocá Reintentar o pulsá R.";
  if (performance.now() < hasta) return mensaje;
  if (pocion === "suelo") return "Caminá hasta el frasco violeta para recogerlo.";
  if (pocion === "inventario") return "¡La tenés! Usá la poción desde el inventario.";
  if (!puedeCruzar()) return "Aparece el puente… " + visibles + " de " + TOTAL;
  return "¡Puente listo! Cruzá por el centro hasta el portal.";
}

function actualizarPanel() {
  const texto = pista();
  if (aviso.textContent !== texto) aviso.textContent = texto;
  if (inventario.dataset.estado !== pocion) {
    inventario.dataset.estado = pocion;
    inventario.classList.toggle("lleno", pocion === "inventario");
    cantidad.textContent = {suelo:"Vacío",inventario:"1 disponible",consumida:"Consumida"}[pocion];
  }
  const accion = fase === "cayendo" ? "↻ Reintentar" : "↻ Reiniciar";
  if (reset.textContent !== accion) reset.textContent = accion;
  aviso.classList.toggle("fin",fase !== "jugando");
}

function presionar(dir) {
  if (fase !== "jugando") return;
  soltar();
  retenida = pendiente = dir;
  document.querySelector('[data-dir="'+dir+'"]').classList.add("activo");
}
function soltar() {
  retenida = null;
  document.querySelector(".activo")?.classList.remove("activo");
}
for (const boton of document.querySelectorAll("[data-dir]")) {
  const dir = boton.dataset.dir;
  boton.onpointerdown = e => {
    if (e.button !== 0) return;
    boton.setPointerCapture(e.pointerId);
    presionar(dir);
  };
  boton.onlostpointercapture = boton.onpointerup = boton.onpointercancel = () => {
    if (retenida === dir) soltar();
  };
  boton.onclick = e => { if (e.detail === 0) { presionar(dir); soltar(); } };
  boton.oncontextmenu = e => e.preventDefault();
}
inventario.onclick = usar;
reset.onclick = reiniciar;
window.addEventListener("keydown", e => {
  if (e.ctrlKey || e.altKey || e.metaKey) return;
  const dir = teclas[e.code];
  if (!dir && !["Space","KeyR"].includes(e.code)) return;
  e.preventDefault();
  if (e.repeat) return;
  if (dir) presionar(dir);
  else if (e.code === "KeyR") reiniciar();
  else usar();
});
window.addEventListener("keyup", e => { if (teclas[e.code] === retenida) soltar(); });
window.addEventListener("blur", () => {soltar(); pendiente = null;});

function cuadro(ahora) {
  if (fase === "jugando") {
    if (inicio !== null && !puedeCruzar()) {
      revelar(ahora);
      if (puedeCruzar()) hasta = 0;
    }
    if (ahora - jugador.paso >= PASO_MS) {
      if (jugador.paso !== -Infinity) {
        jugador.paso = -Infinity;
        alLlegar();
      }
      if (fase === "jugando" && (pendiente || retenida)) mover(pendiente || retenida, ahora);
      pendiente = null;
    }
  }
  actualizarPanel();
  dibujar(ahora);
  requestAnimationFrame(cuadro);
}
reiniciar();
requestAnimationFrame(cuadro);
