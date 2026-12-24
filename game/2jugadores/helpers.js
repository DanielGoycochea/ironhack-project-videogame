function generateVampiros() {
  if(!(frames % 100 === 0)) return
  
  let randomHeight = Math.floor(Math.random() * 650) 
  let vampiro = new Vampiros( randomHeight, canvas.height)
  obstacles.push(vampiro)
 
}
function drawVampiros() {
  for (let i = obstacles.length - 1; i >= 0; i--) {
    obstacles[i].draw();
    if (obstacles[i].x > canvas.width) obstacles.splice(i, 1);
  }
}

function generateLobos() {
  if(!(frames % 100 === 0)) return
  
  let randomHeight = Math.floor(Math.random() * 650) 
  let lobos = new Lobos( randomHeight, canvas.height)
  obstaclesLobos.push(lobos)
 
}
function drawLobos() {
  for (let i = obstaclesLobos.length - 1; i >= 0; i--) {
    obstaclesLobos[i].draw();
    if (obstaclesLobos[i].x + obstaclesLobos[i].width < 0) {
      obstaclesLobos.splice(i, 1);
    }
  }
}
function generateMomia() {
  if(!(frames % 100 === 0)) return
  
  let randomHeight = Math.floor(Math.random() * 650) 
  let momia = new Momia(randomHeight, canvas.height);
  obstaclesMomia.push(momia)
 
}
function drawMomia() {
  obstaclesMomia.forEach(function (obstaclesMomia) {
    obstaclesMomia.draw();
  });
}

function generateBalas(){
  let bala = new Bala()
  balas.push(bala);
}

function generateBalasIzq(){
  let balaIzq = new BalaIzq()
  balas.push(balaIzq);
}

function drawBalas(){
  for (let i = balas.length - 1; i >= 0; i--) {
    balas[i].draw();
    if (
      balas[i].x + balas[i].width < 0 ||
      balas[i].x > canvas.width ||
      balas[i].y + balas[i].height < 0 ||
      balas[i].y > canvas.height
    ) {
      balas.splice(i, 1);
    }
  }
}

function isTouching (a,b){
  return a.x < b.x + b.width-20 &&
  a.x + a.width-20 > b.x &&
              a.y < b.y + b.height-20 &&
              a.y + a.height-20 > b.y;

     }

     function checkColition(){
       const enemyGroups = [obstacles, obstaclesLobos];

       enemyGroups.forEach(function (enemies) {
         for (let enemyIndex = enemies.length - 1; enemyIndex >= 0; enemyIndex--) {
           if (
             isTouching(enemies[enemyIndex], player) ||
             isTouching(enemies[enemyIndex], player2)
           ) {
             enemies.splice(enemyIndex, 1);
             life--;
           }
         }
       });

       for (let bulletIndex = balas.length - 1; bulletIndex >= 0; bulletIndex--) {
         let bulletHit = false;

         enemyGroups.forEach(function (enemies) {
           if (bulletHit) return;
           for (let enemyIndex = enemies.length - 1; enemyIndex >= 0; enemyIndex--) {
             if (!isTouching(balas[bulletIndex], enemies[enemyIndex])) continue;
             enemies.splice(enemyIndex, 1);
             bulletHit = true;
             break;
           }
         });

         if (bulletHit) {
           balas.splice(bulletIndex, 1);
           score++;
         }
       }
     }
       
  function drawScore(){
    ctx.font = "36px Orbitron";
    ctx.fillStyle = "white";
    ctx.fillText ("MUERTOS: "+score,860,50);
  }

  function drawlive(){
    ctx.font = "36px Orbitron";
    ctx.fillStyle = "white";
    ctx.fillText ("VIDAS: "+life,50,50);
  }
   
  
  function gameOver(){
  
  if (life <= 0){
      window.cancelAnimationFrame(interval)
      ctx.font = "bold 40px Orbitron";
	  	ctx.fillStyle = "white";
		  ctx.fillText("GAME OVER!", canvas.height/2+150, 300);
    }
  }


