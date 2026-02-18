const board = document.getElementById("board");
const scoreDisplay = document.getElementById("score");
const timerDisplay = document.getElementById("timer");
const restartBtn = document.getElementById("restart");

const width = 8;
let squares = [];
let score = 0;
let timeLeft = 60;

const colors = ["red", "yellow", "green", "blue", "purple", "orange"];

/* Create Board */
function createBoard() {
    board.innerHTML = "";
    squares = [];

    for (let i = 0; i < width * width; i++) {
        const square = document.createElement("div");
        square.setAttribute("draggable", true);
        square.setAttribute("id", i);

        let randomColor = colors[Math.floor(Math.random() * colors.length)];
        square.classList.add("square", randomColor);

        board.appendChild(square);
        squares.push(square);
    }

    addDragEvents();
}

createBoard();

/* Drag Logic */
let colorDragged, colorReplaced, idDragged, idReplaced;

function addDragEvents() {
    squares.forEach(square => {
        square.addEventListener("dragstart", dragStart);
        square.addEventListener("dragover", e => e.preventDefault());
        square.addEventListener("drop", dragDrop);
        square.addEventListener("dragend", dragEnd);
    });
}

function dragStart() {
    colorDragged = this.classList[1];
    idDragged = parseInt(this.id);
}

function dragDrop() {
    colorReplaced = this.classList[1];
    idReplaced = parseInt(this.id);

    squares[idDragged].classList.replace(colorDragged, colorReplaced);
    squares[idReplaced].classList.replace(colorReplaced, colorDragged);
}

function dragEnd() {
    let validMoves = [
        idDragged - 1,
        idDragged + 1,
        idDragged - width,
        idDragged + width
    ];

    if (!validMoves.includes(idReplaced)) {
        squares[idDragged].classList.replace(colorReplaced, colorDragged);
        squares[idReplaced].classList.replace(colorDragged, colorReplaced);
    } else {
        checkMatches();
    }
}

/* Match Logic */
function checkRowMatch() {
    for (let i = 0; i < 62; i++) {
        let row = [i, i+1, i+2];
        let color = squares[i].classList[1];

        if (row.every(index => squares[index].classList[1] === color)) {
            row.forEach(index => squares[index].classList.remove(color));
            score += 10;
            scoreDisplay.textContent = score;
        }
    }
}

function checkColumnMatch() {
    for (let i = 0; i < 48; i++) {
        let column = [i, i+width, i+width*2];
        let color = squares[i].classList[1];

        if (column.every(index => squares[index].classList[1] === color)) {
            column.forEach(index => squares[index].classList.remove(color));
            score += 10;
            scoreDisplay.textContent = score;
        }
    }
}

function moveDown() {
    for (let i = 0; i < 56; i++) {
        if (!squares[i + width].classList[1]) {
            squares[i + width].className = squares[i].className;
            squares[i].className = "square";
        }
    }

    for (let i = 0; i < width; i++) {
        if (!squares[i].classList[1]) {
            let randomColor = colors[Math.floor(Math.random() * colors.length)];
            squares[i].classList.add(randomColor);
        }
    }
}

function checkMatches() {
    checkRowMatch();
    checkColumnMatch();
}

setInterval(() => {
    moveDown();
    checkMatches();
}, 200);

/* Timer */
let timer = setInterval(() => {
    timeLeft--;
    timerDisplay.textContent = timeLeft;

    if (timeLeft <= 0) {
        clearInterval(timer);
        alert("Game Over! Final Score: " + score);
    }
}, 1000);

/* Restart */
restartBtn.addEventListener("click", () => {
    score = 0;
    timeLeft = 60;
    scoreDisplay.textContent = score;
    timerDisplay.textContent = timeLeft;
    createBoard();
});
