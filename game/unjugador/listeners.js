const direccionesPulsadas = [];
let espacioPulsado = false;
let ultimaDireccion = "ArrowRight";

function dispararEnDireccion(direccion) {
  switch (direccion) {
    case "ArrowUp":
      generateBalasUp();
      break;
    case "ArrowDown":
      generateBalasDown();
      break;
    case "ArrowLeft":
      generateBalasIzq();
      break;
    case "ArrowRight":
      generateBalas();
      break;
  }
}

addEventListener("keydown", function (e) {
  if (e.key === " ") {
    e.preventDefault();
    espacioPulsado = true;
    dispararEnDireccion(direccionesPulsadas[direccionesPulsadas.length - 1] || ultimaDireccion);
    return;
  }

  switch (e.key) {
    case "ArrowUp":
      player.moveUp();
      break;
    case "ArrowDown":
      player.moveDown();
      break;
    case "ArrowLeft":
      player.moveLeft();
      break;
    case "ArrowRight":
      player.moveRight();
      break;
    default:
      return;
  }

  e.preventDefault();
  ultimaDireccion = e.key;
  if (!direccionesPulsadas.includes(e.key)) direccionesPulsadas.push(e.key);
  if (espacioPulsado) dispararEnDireccion(e.key);
});

addEventListener("keyup", function (e) {
  if (e.key === " ") {
    espacioPulsado = false;
    return;
  }

  const indice = direccionesPulsadas.indexOf(e.key);
  if (indice !== -1) direccionesPulsadas.splice(indice, 1);
});

addEventListener("blur", function () {
  espacioPulsado = false;
  direccionesPulsadas.length = 0;
});
