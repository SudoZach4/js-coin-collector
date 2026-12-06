const canvas = document.querySelector("#game-canvas");
const scoreText = document.querySelector("#score-text")
let score = 0
const ctx = canvas.getContext("2d");
const coin = { x: 200, y: 200, size: 20 };
const player = { x: 50, y: 50, size: 30, speed: 5 };



window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowRight") {
    player.x += player.speed;
  }
   if (event.key === "ArrowLeft") {
    player.x -= player.speed;
  }
  if (event.key === "ArrowDown") {
    player.y += player.speed;
  }
  if (event.key === "ArrowUp") {
    player.y -= player.speed;
  }
});

function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "gold";
    ctx.fillRect(coin.x, coin.y, coin.size, coin.size);
    ctx.fillStyle = "blue";

    ctx.fillRect(player.x, player.y, player.size, player.size);
    if (
  player.x < coin.x + coin.size &&
  player.x + player.size > coin.x &&
  player.y < coin.y + coin.size &&
  player.y + player.size > coin.y
) {
    score += 1;
    scoreText.textContent = "Score: " + score;
    coin.x = Math.floor(Math.random() * 450);
    coin.y = Math.floor(Math.random() * 350);

}
    requestAnimationFrame(gameLoop);

}

gameLoop();