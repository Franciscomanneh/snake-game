const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const gameOverContainer = document.getElementById('gameOver');
const restartButton = document.getElementById('restartButton');
const speedControl = document.getElementById('speedControl');

const box = 20;
let snake = [];
snake[0] = { x: 10 * box, y: 10 * box };
snake[1] = { x: 9 * box, y: 10 * box };
snake[2] = { x: 8 * box, y: 10 * box };

let food = {
    x: Math.floor(Math.random() * 20) * box,
    y: Math.floor(Math.random() * 20) * box
};

let score = 0;
let d = 'RIGHT';
let speed = 150;
let game;

document.addEventListener('keydown', direction);
restartButton.addEventListener('click', restartGame);
speedControl.addEventListener('input', changeSpeed);

function direction(event) {
    if (event.keyCode == 37 && d != 'RIGHT') {
        d = 'LEFT';
    } else if (event.keyCode == 38 && d != 'DOWN') {
        d = 'UP';
    } else if (event.keyCode == 39 && d != 'LEFT') {
        d = 'RIGHT';
    } else if (event.keyCode == 40 && d != 'UP') {
        d = 'DOWN';
    }
}

function collision(head, array) {
    for (let i = 0; i < array.length; i++) {
        if (head.x == array[i].x && head.y == array[i].y) {
            return true;
        }
    }
    return false;
}

function roundRect(x, y, width, height, radius = 5) {
  if (width < 2 * radius) radius = width / 2;
  if (height < 2 * radius) radius = height / 2;
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.arcTo(x + width, y, x + width, y + height, radius);
  ctx.arcTo(x + width, y + height, x, y + height, radius);
  ctx.arcTo(x, y + height, x, y, radius);
  ctx.arcTo(x, y, x + width, y, radius);
  ctx.closePath();
}

function draw() {
    ctx.fillStyle = 'lightgreen';
    ctx.fillRect(0, 0, 20 * box, 20 * box);

    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = (i == 0) ? 'deeppink' : 'lightpink';
        roundRect(snake[i].x, snake[i].y, box, box, 5);
        ctx.fill();
        ctx.strokeStyle = 'red';
        ctx.stroke();
    }

    ctx.fillStyle = 'red';
    ctx.beginPath();
    ctx.arc(food.x + box / 2, food.y + box / 2, box / 2, 0, 2 * Math.PI);
    ctx.fill();

    let snakeX = snake[0].x;
    let snakeY = snake[0].y;

    if (d == 'LEFT') snakeX -= box;
    if (d == 'UP') snakeY -= box;
    if (d == 'RIGHT') snakeX += box;
    if (d == 'DOWN') snakeY += box;

    if (snakeX == food.x && snakeY == food.y) {
        score++;
        food = {
            x: Math.floor(Math.random() * 20) * box,
            y: Math.floor(Math.random() * 20) * box
        };
    } else {
        snake.pop();
    }

    let newHead = {
        x: snakeX,
        y: snakeY
    };

    if (snakeX < 0 || snakeX >= 20 * box || snakeY < 0 || snakeY >= 20 * box || collision(newHead, snake)) {
        clearInterval(game);
        gameOverContainer.style.display = 'block';
        return;
    }

    snake.unshift(newHead);

    ctx.fillStyle = 'black';
    ctx.font = '45px Changa one';
    ctx.fillText(score, 2 * box, 1.6 * box);
}

function startGame() {
    d = 'RIGHT';
    score = 0;
    snake = [];
    snake[0] = { x: 10 * box, y: 10 * box };
    snake[1] = { x: 9 * box, y: 10 * box };
    snake[2] = { x: 8 * box, y: 10 * box };

    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    gameOverContainer.style.display = 'none';
    game = setInterval(draw, speed);
}

function restartGame() {
    clearInterval(game);
    startGame();
}

function changeSpeed(event) {
    speed = 250 - event.target.value;
    clearInterval(game);
    game = setInterval(draw, speed);
}

startGame();
