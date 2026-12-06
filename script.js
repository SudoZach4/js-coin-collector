const canvas = document.querySelector("#game-canvas");
const scoreText = document.querySelector("#score-text")
const ctx = canvas.getContext("2d");
const coin = { x: 200, y: 200, size: 20 };
const player = { x: 50, y: 50, size: 30, speed: 3};
const keys = {};
const boostButton = document.querySelector("#speed-boost-btn");
let score = 0
let isBoostActive = false;



window.addEventListener("keydown", (event) => {
  keys[event.key] = true;
});
window.addEventListener("keyup", (event) => {
  keys[event.key] = false;
});

boostButton.addEventListener("click", () => {
    if (score >= 5 && !isBoostActive) {
        score -= 5;
        scoreText.textContent = "Score: " + score;
        isBoostActive = true;
        player.speed = 10;
         setTimeout(() => {
            player.speed = 3;
            isBoostActive = false;
         }, 3000);
         boostButton.blur();
    }
 })


function gameLoop() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "gold";
    ctx.fillRect(coin.x, coin.y, coin.size, coin.size);
    ctx.fillStyle = "blue";
    ctx.fillRect(player.x, player.y, player.size, player.size);
    if (
        keys["ArrowRight"]
    ) {
         player.x += player.speed;
    }
    if (
        keys["ArrowLeft"] 
    ) {
        player.x -= player.speed;
    }
      if (
        keys["ArrowDown"]
    ) {
         player.y += player.speed;
    }
    if (
        keys["ArrowUp"]
    ) {
        player.y -= player.speed;
    }  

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