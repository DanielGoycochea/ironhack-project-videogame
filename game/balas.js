function dibujarBalaOrientada(imagen, x, y, width, height, direccion) {
  ctx.save();
  ctx.translate(x + width / 2, y + height / 2);

  if (direccion === "derecha") {
    ctx.scale(-1, 1);
  } else if (direccion === "arriba") {
    ctx.rotate(Math.PI / 2);
  } else if (direccion === "abajo") {
    ctx.rotate(-Math.PI / 2);
  }

  ctx.drawImage(imagen, -width / 2, -height / 2, width, height);
  ctx.restore();
}
