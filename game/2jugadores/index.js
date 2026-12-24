window.onload = function () {
  let lastFrameTime = 0;
  const frameInterval = 1000 / 60;

  function update(timestamp) {
    interval = window.requestAnimationFrame(update);

    if (timestamp - lastFrameTime < frameInterval) return;
    lastFrameTime = timestamp;
    frames++;

    generateVampiros();
    generateLobos();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    board.draw();
    player.draw();
    player2.draw();
    drawVampiros();
    drawLobos();
    drawBalas();
    checkColition();
    drawScore();
    drawlive();
    gameOver();
  }

  function startGame() {
    interval = window.requestAnimationFrame(update);
  }

  startGame();
};