const canvas = document.getElementById("board");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const statusEl = document.getElementById("status");
const startBtn = document.getElementById("start");

const cell = 24;
const cols = canvas.width / cell;
const rows = canvas.height / cell;

let snake, food, dir, nextDir, score, timer;

function resetGame() {
  snake = [{ x: 10, y: 10 }, { x: 9, y: 10 }, { x: 8, y: 10 }];
  dir = nextDir = { x: 1, y: 0 };
  score = 0;
  scoreEl.textContent = score;
  placeFood();
  draw();
}

function startGame() {
  statusEl.textContent = "方向键 / WASD 控制";
  startBtn.textContent = "重新开始";
  resetGame();
  clearInterval(timer);
  timer = setInterval(gameLoop, 110);
}

function gameLoop() {
  dir = nextDir;
  const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };
  const eating = head.x === food.x && head.y === food.y;

  if (isDead(head, eating)) {
    clearInterval(timer);
    statusEl.textContent = "游戏结束";
    return;
  }

  snake.unshift(head);
  if (eating) {
    score += 10;
    scoreEl.textContent = score;
    placeFood();
  } else {
    snake.pop();
  }

  draw();
}

function draw() {
  ctx.fillStyle = "#070914";
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.strokeStyle = "rgba(0,255,240,.08)";
  for (let i = 0; i <= cols; i++) {
    ctx.beginPath();
    ctx.moveTo(i * cell, 0);
    ctx.lineTo(i * cell, canvas.height);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, i * cell);
    ctx.lineTo(canvas.width, i * cell);
    ctx.stroke();
  }

  ctx.shadowBlur = 16;
  ctx.shadowColor = "#ff2bd6";
  ctx.fillStyle = "#ff2bd6";
  ctx.fillRect(food.x * cell + 5, food.y * cell + 5, cell - 10, cell - 10);

  ctx.shadowColor = "#00fff0";
  ctx.fillStyle = "#00fff0";
  snake.forEach(p => ctx.fillRect(p.x * cell + 2, p.y * cell + 2, cell - 4, cell - 4));
  ctx.shadowBlur = 0;
}

function placeFood() {
  do {
    food = {
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows)
    };
  } while (snake.some(p => p.x === food.x && p.y === food.y));
}

function isDead(head, eating) {
  const body = eating ? snake : snake.slice(0, -1);
  return head.x < 0 || head.y < 0 || head.x >= cols || head.y >= rows ||
    body.some(p => p.x === head.x && p.y === head.y);
}

document.addEventListener("keydown", e => {
  const keys = {
    ArrowUp: { x: 0, y: -1 }, w: { x: 0, y: -1 },
    ArrowDown: { x: 0, y: 1 }, s: { x: 0, y: 1 },
    ArrowLeft: { x: -1, y: 0 }, a: { x: -1, y: 0 },
    ArrowRight: { x: 1, y: 0 }, d: { x: 1, y: 0 }
  };
  const move = keys[e.key];
  if (move && move.x + dir.x !== 0 && move.y + dir.y !== 0) nextDir = move;
});

startBtn.addEventListener("click", startGame);
resetGame();
