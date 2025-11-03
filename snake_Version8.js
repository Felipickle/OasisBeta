window.initSnake = function() {
  const canvas = document.getElementById('snake-canvas');
  const ctx = canvas.getContext('2d');
  const scoreDisplay = document.getElementById('snake-score');
  const restartBtn = document.getElementById('snake-restart');
  const fullscreenBtn = document.getElementById('snake-fullscreen');

  let box = 20,
    snake = [{ x: 7 * box, y: 7 * box }],
    direction = null,
    food = {},
    score = 0,
    interval = null,
    gameRunning = false;

  function placeFood() {
    food = {
      x: Math.floor(Math.random() * (canvas.width / box)) * box,
      y: Math.floor(Math.random() * (canvas.height / box)) * box
    };
  }

  function draw() {
    ctx.fillStyle = "#111";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Draw snake
    for (let i = 0; i < snake.length; i++) {
      ctx.fillStyle = i === 0 ? "#26ffd5" : "#13a08c";
      ctx.fillRect(snake[i].x, snake[i].y, box, box);
    }

    // Draw food
    ctx.fillStyle = "#90ffe0";
    ctx.fillRect(food.x, food.y, box, box);

    // Update score
    scoreDisplay.textContent = "Score: " + score;
  }

  function reset() {
    snake = [{ x: 7 * box, y: 7 * box }];
    direction = null;
    score = 0;
    placeFood();
    draw();
    gameRunning = false;
    if (interval) clearInterval(interval);
  }

  function collision(newHead) {
    return (
      newHead.x < 0 ||
      newHead.x >= canvas.width ||
      newHead.y < 0 ||
      newHead.y >= canvas.height ||
      snake.some(seg => seg.x === newHead.x && seg.y === newHead.y)
    );
  }

  function gameLoop() {
    let head = { ...snake[0] };
    if (!direction) return;
    if (direction === "LEFT") head.x -= box;
    if (direction === "UP") head.y -= box;
    if (direction === "RIGHT") head.x += box;
    if (direction === "DOWN") head.y += box;

    if (collision(head)) {
      gameRunning = false;
      clearInterval(interval);
      alert("Game over! Final Score: " + score);
      return;
    }

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
      score += 1;
      placeFood();
    } else {
      snake.pop();
    }
    draw();
  }

  // Controls
  function handleKey(e) {
    if (!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) return;
    if (!gameRunning) {
      direction = ({
        ArrowLeft: "LEFT", ArrowRight: "RIGHT", ArrowUp: "UP", ArrowDown: "DOWN"
      })[e.key];
      gameRunning = true;
      interval = setInterval(gameLoop, 110);
      return;
    }
    if (e.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (e.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (e.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
    if (e.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
  }

  // Fullscreen logic
  function fullscreenCanvas() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      if (canvas.requestFullscreen) {
        canvas.requestFullscreen();
      } else if (canvas.mozRequestFullScreen) {
        canvas.mozRequestFullScreen();
      } else if (canvas.webkitRequestFullscreen) {
        canvas.webkitRequestFullscreen();
      } else if (canvas.msRequestFullscreen) {
        canvas.msRequestFullscreen();
      }
    }
  }
  fullscreenBtn.onclick = fullscreenCanvas;

  // Remove previous key event to avoid duplicates
  document.removeEventListener("keydown", window.snakeKeyHandler || (() => {}));
  window.snakeKeyHandler = handleKey;
  document.addEventListener("keydown", window.snakeKeyHandler);

  restartBtn.onclick = reset;

  // Remove old intervals if re-initialized
  if (interval) clearInterval(interval);

  placeFood();
  draw();
};