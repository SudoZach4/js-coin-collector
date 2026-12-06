const canvas = document.querySelector("#game-canvas");
const ctx = canvas.getContext("2d");
const player = { x: 50, y: 50, size: 30, speed: 5 };



ctx.fillStyle = "blue";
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
    ctx.fillStyle = "blue";
    ctx.fillRect(player.x, player.y, player.size, player.size);
    requestAnimationFrame(gameLoop);
}

gameLoop();