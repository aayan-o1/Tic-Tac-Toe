const backBtn = document.getElementById("backBtn");
const player1Label = document.getElementById("player1Label");
const player2Label = document.getElementById("player2Label");
const welcomeScreen = document.getElementById("welcomeScreen");
const playerSetup = document.getElementById("playerSetup");
const gameScreen = document.getElementById("gameScreen");
const choosePVP = document.getElementById("choosePVP");
const chooseAI = document.getElementById("chooseAI");
const setupTitle = document.getElementById("setupTitle");
const player1Input = document.getElementById("player1");
const player2Input = document.getElementById("player2");
const startGame = document.getElementById("startGame");
const winSound = new Audio("assets/win.mp3");
const clickSound = new Audio("assets/click.mp3");
const popup = document.getElementById("popup");
const popupText = document.getElementById("popupText");
const closePopup = document.getElementById("closePopup");
const themeToggle = document.getElementById("themeToggle");
const xScore = document.getElementById("xScore");
const oScore = document.getElementById("oScore");
const restartBtn = document.getElementById("restart");
const status = document.getElementById("status");
const cells = document.querySelectorAll(".cell");
const symbolRadios = document.querySelectorAll('input[name="symbol"]');

let aiMode = false;
let player1Name = "";
let player2Name = "";
let player1Symbol = "X";
let player2Symbol = "O";
let currentMode = "";
let startingPlayer = "X";
let x = 0;
let o = 0;
let currentPlayer = "X";
let gameOver = false;
const winningCombinations = [
    [0,1,2],
    [3,4,5],
    [6,7,8],

    [0,3,6],
    [1,4,7],
    [2,5,8],

    [0,4,8],
    [2,4,6]
];

cells.forEach((cell) => {

    cell.addEventListener("click", () => {

        if(gameOver){
        return;
        }
        if(cell.textContent === ""){

            cell.textContent = currentPlayer;
            clickSound.play();
            if(currentPlayer === "X"){
                cell.style.color = "#3498db";
            }else{
                cell.style.color = "#e74c3c";
            }
            if(checkWinner()){
                winSound.play();
            return;
            }
            checkDraw();
            if (gameOver) {
            return;
            }
            if (currentPlayer === player1Symbol) {
    currentPlayer = player2Symbol;
} else {
    currentPlayer = player1Symbol;
}
if (currentPlayer === "X") {
    status.textContent = player1Name + "'s Turn";
} else {
    status.textContent = player2Name + "'s Turn";
}
if (aiMode && currentPlayer === "O" && !gameOver) {

    setTimeout(() => {
        computerMove();
    }, 500);

}
        }

    });

});

function checkWinner(){

    for(let combination of winningCombinations){

        let a = combination[0];
        let b = combination[1];
        let c = combination[2];

        if(
            cells[a].textContent !== "" &&
            cells[a].textContent === cells[b].textContent &&
            cells[b].textContent === cells[c].textContent
        ){
            cells[a].classList.add("winner");
            cells[b].classList.add("winner");
            cells[c].classList.add("winner");
            gameOver = true;
            if(cells[a].textContent === "X"){
                x++;
                xScore.textContent = x;
            }
            else{
                o++;
                oScore.textContent = o;
            }

let winnerName;

if (cells[a].textContent === "X") {
    winnerName = player1Name;
} else {
    winnerName = player2Name;
}

status.textContent = winnerName + " Wins!";
popup.classList.remove("hidden");
popupText.textContent = "🏆 " + winnerName + " Wins!";
confetti({
    particleCount: 150,
    spread: 90,
    origin: { y: 0.6 }
});
            return true;

        }

    }

    return false;

}
function checkDraw() {

    let isDraw = true;

    cells.forEach((cell) => {
        if (cell.textContent === "") {
            isDraw = false;
        }
    });

if (isDraw) {

    gameOver = true;

    status.textContent = "It's a Draw!";

    popup.classList.remove("hidden");
    popupText.textContent = "🤝 It's a Draw!";

    return true;
}

return false;
}
function computerMove() {

    let emptyCells = [];

    cells.forEach((cell, index) => {
        if (cell.textContent === "") {
            emptyCells.push(index);
        }
    });

    if (emptyCells.length === 0 || gameOver) return;

    let randomIndex =
        emptyCells[Math.floor(Math.random() * emptyCells.length)];

    let cell = cells[randomIndex];

    cell.textContent = "O";
    cell.style.color = "#e74c3c";
    clickSound.play();

    if (checkWinner()) {
        winSound.play();
        return;
    }

    if (checkDraw()) {
        return;
    }

    currentPlayer = "X";
    status.textContent = "Player X Turn";
}
restartBtn.addEventListener("click", () => {

    popup.classList.add("hidden");
    cells.forEach((cell) => {
    cell.textContent = "";
    cell.style.color = "";
    cell.classList.remove("winner");
});
 startingPlayer = startingPlayer === "X" ? "O" : "X";
gameOver = false;
currentPlayer = startingPlayer;

if (currentPlayer === "X") {
    status.textContent = player1Name + "'s Turn";
} else {
    status.textContent = player2Name + "'s Turn";
}
});
themeToggle.addEventListener("change", () => {

    document.body.classList.toggle("light");

    if(document.body.classList.contains("light")){
        localStorage.setItem("theme","light");
    }else{
        localStorage.setItem("theme","dark");
    }

});

if(localStorage.getItem("theme") === "light"){

    document.body.classList.add("light");

    themeToggle.checked = true;

}
closePopup.addEventListener("click", () => {

    popup.classList.add("hidden");

    restartBtn.click();

});
choosePVP.addEventListener("click", () => {

    aiMode = false;

    welcomeScreen.style.display = "none";
    playerSetup.style.display = "flex";

    setupTitle.textContent = "Enter Player Names";

    player2Input.style.display = "block";
    player2Input.placeholder = "Enter Player 2 Name";

});

chooseAI.addEventListener("click", () => {

    aiMode = true;

    welcomeScreen.style.display = "none";
    playerSetup.style.display = "flex";

    setupTitle.textContent = "Enter Your Name";

    player2Input.style.display = "none";

});
startGame.addEventListener("click", () => {

    player1Name = player1Input.value.trim();

    if (player1Name === "") {
        alert("Please enter Player 1 name");
        return;
    }

    if (aiMode) {
        player2Name = "Computer";
    } else {

        player2Name = player2Input.value.trim();

        if (player2Name === "") {
            alert("Please enter Player 2 name");
            return;
        }

    }
    let selectedSymbol = document.querySelector('input[name="symbol"]:checked').value;

player1Symbol = selectedSymbol;

player2Symbol = (selectedSymbol === "X") ? "O" : "X";

currentPlayer = player1Symbol;
startingPlayer = player1Symbol;
    playerSetup.style.display = "none";
    gameScreen.style.display = "block";
    player1Label.textContent = player1Name;
    player2Label.textContent = player2Name;

    currentPlayer = startingPlayer;
    if (currentPlayer === "X") {
    status.textContent = player1Name + "'s Turn";
} else {
    status.textContent = player2Name + "'s Turn";
}

});
backBtn.addEventListener("click", () => {

    // Board reset
    restartBtn.click();

    // Screens
    gameScreen.style.display = "none";
    playerSetup.style.display = "none";
    welcomeScreen.style.display = "flex";

    // Score reset
    x = 0;
    o = 0;

    xScore.textContent = 0;
    oScore.textContent = 0;

    // Clear names
    player1Input.value = "";
    player2Input.value = "";

    player1Label.textContent = "Player 1";
    player2Label.textContent = "Player 2";

});