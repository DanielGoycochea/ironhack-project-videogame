const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

function crearControles() {
  const handlers = {};
  const acciones = [];
  const context = {
    addEventListener: (tipo, handler) => { handlers[tipo] = handler; },
    player: {
      moveUp: () => acciones.push("mover arriba"),
      moveDown: () => acciones.push("mover abajo"),
      moveLeft: () => acciones.push("mover izquierda"),
      moveRight: () => acciones.push("mover derecha")
    },
    generateBalasUp: () => acciones.push("disparar arriba"),
    generateBalasDown: () => acciones.push("disparar abajo"),
    generateBalasIzq: () => acciones.push("disparar izquierda"),
    generateBalas: () => acciones.push("disparar derecha")
  };
  const archivo = path.join(__dirname, "../game/unjugador/listeners.js");
  vm.runInNewContext(fs.readFileSync(archivo, "utf8"), context);

  return {
    acciones,
    enviar(tipo, key) {
      let prevenido = false;
      handlers[tipo]({ key, preventDefault() { prevenido = true; } });
      return prevenido;
    }
  };
}

test("las flechas mueven y espacio dispara en la dirección pulsada", () => {
  const direcciones = [
    ["ArrowUp", "arriba"],
    ["ArrowDown", "abajo"],
    ["ArrowLeft", "izquierda"],
    ["ArrowRight", "derecha"]
  ];

  for (const [tecla, direccion] of direcciones) {
    const controles = crearControles();
    assert.equal(controles.enviar("keydown", tecla), true);
    assert.deepEqual(controles.acciones, [`mover ${direccion}`]);
    assert.equal(controles.enviar("keydown", " "), true);
    assert.deepEqual(controles.acciones, [`mover ${direccion}`, `disparar ${direccion}`]);
  }
});

test("espacio dispara a la derecha al comenzar y cambia de dirección con una flecha", () => {
  const controles = crearControles();
  controles.enviar("keydown", " ");
  assert.deepEqual(controles.acciones, ["disparar derecha"]);
  controles.enviar("keydown", "ArrowLeft");
  assert.deepEqual(controles.acciones, ["disparar derecha", "mover izquierda", "disparar izquierda"]);
  controles.enviar("keyup", " ");
  controles.enviar("keydown", "ArrowLeft");
  assert.deepEqual(controles.acciones, ["disparar derecha", "mover izquierda", "disparar izquierda", "mover izquierda"]);
});

test("espacio sin flechas usa la última dirección de movimiento", () => {
  for (const [tecla, direccion] of [
    ["ArrowUp", "arriba"],
    ["ArrowDown", "abajo"],
    ["ArrowLeft", "izquierda"],
    ["ArrowRight", "derecha"]
  ]) {
    const controles = crearControles();
    controles.enviar("keydown", tecla);
    controles.enviar("keyup", tecla);
    controles.enviar("keydown", " ");
    assert.deepEqual(controles.acciones, [`mover ${direccion}`, `disparar ${direccion}`]);
  }
});

test("al soltar la última flecha se usa la anterior y blur limpia las teclas", () => {
  const controles = crearControles();
  controles.enviar("keydown", "ArrowUp");
  controles.enviar("keydown", "ArrowRight");
  controles.enviar("keyup", "ArrowRight");
  controles.enviar("keydown", " ");
  assert.deepEqual(controles.acciones, ["mover arriba", "mover derecha", "disparar arriba"]);
  controles.enviar("blur");
  controles.enviar("keydown", " ");
  assert.deepEqual(controles.acciones, ["mover arriba", "mover derecha", "disparar arriba", "disparar derecha"]);
});
