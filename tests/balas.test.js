const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

for (const modo of ["unjugador", "2jugadores"]) {
  test(`las balas se orientan sin alterar su movimiento: ${modo}`, () => {
    const llamadas = [];
    const context = {
      ctx: {
        save: () => llamadas.push(["save"]),
        translate: (x, y) => llamadas.push(["translate", x, y]),
        scale: (x, y) => llamadas.push(["scale", x, y]),
        rotate: (angulo) => llamadas.push(["rotate", angulo]),
        drawImage: (imagen, x, y, width, height) =>
          llamadas.push(["drawImage", x, y, width, height]),
        restore: () => llamadas.push(["restore"])
      },
      Image: function () {},
      player: { x: 100, y: 200 },
      player2: { x: 300, y: 400 }
    };

    for (const archivo of ["game/balas.js", `game/${modo}/classes.js`]) {
      vm.runInNewContext(fs.readFileSync(path.join(__dirname, "..", archivo), "utf8"), context);
    }

    const casos = [
      ["Bala", 155, 240, ["scale", -1, 1]],
      ["BalaIzq", modo === "unjugador" ? 145 : 345, modo === "unjugador" ? 240 : 440, null]
    ];
    if (modo === "unjugador") {
      casos.push(
        ["BalaUp", 150, 235, ["rotate", Math.PI / 2]],
        ["BalaDown", 150, 245, ["rotate", -Math.PI / 2]]
      );
    }

    for (const [clase, x, y, transformacion] of casos) {
      llamadas.length = 0;
      const bala = new context[clase]();
      bala.draw();
      assert.equal(bala.x, x);
      assert.equal(bala.y, y);
      assert.deepEqual(llamadas, [
        ["save"],
        ["translate", x + 10, y + 10],
        ...(transformacion ? [transformacion] : []),
        ["drawImage", -10, -10, 20, 20],
        ["restore"]
      ]);
    }
  });
}
