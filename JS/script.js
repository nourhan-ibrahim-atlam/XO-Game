let headerTitle = document.getElementById("header-title");
let squares = document.querySelectorAll(".square");
let resetBtn = document.getElementById("reast-btn");
let resultX = document.getElementById("result-x");
let resultO = document.getElementById("result-o");
let currentValue = "X";
let gameIsFinished = false;


let boardArray = [
    "0", "1", "2",
    "3", "4", "5",
    "6", "7", "8"
];

let winX = 0;
let winO = 0;


squares.forEach((item) => {
    item.addEventListener("click", function () {
        let value = item.getAttribute("value");
        let squareContent = document.querySelector(`.square[value="${value}"]`);

        if (gameIsFinished) {
            return
        }

        if (boardArray[value] != "X" && boardArray[value] != "O") {
            squareContent.innerHTML = currentValue;
            boardArray[value] = currentValue;

            if (currentValue == "X") {
                currentValue = "O";
            } else {
                currentValue = "X";
            }

            headerTitle.innerHTML = `${currentValue} turn`;
        }

        evaluateBoard();
    })
});

function evaluateBoard() {
    if (
        // Rows
        (boardArray[0] == boardArray[1] && boardArray[1] == boardArray[2]) ||
        (boardArray[3] == boardArray[4] && boardArray[4] == boardArray[5]) ||
        (boardArray[6] == boardArray[7] && boardArray[7] == boardArray[8]) ||

        // cols
        (boardArray[0] == boardArray[3] && boardArray[3] == boardArray[6]) ||
        (boardArray[1] == boardArray[4] && boardArray[4] == boardArray[7]) ||
        (boardArray[2] == boardArray[5] && boardArray[5] == boardArray[8]) ||

        // Diagonal 
        (boardArray[0] == boardArray[4] && boardArray[4] == boardArray[8]) ||
        (boardArray[2] == boardArray[4] && boardArray[4] == boardArray[6]) 

        
    )
    {
        var winner = currentValue == "O" ? "X" : "O";
        
        if (winner == "X") {
            winX++;
            resultX.innerHTML = winX;
        } else {
            winO++;
            resultO.innerHTML = winO;
        }

        gameIsFinished = true;
        alertify.success(`${winner} Won!`);
        return
    }

    // check for draw..
    let isDraw = true;
    for (let square of boardArray) {
        if (square != "X" && square != "O") {
            isDraw = false;
        }
    }

    if (isDraw) {
        alertify.error("players are draw");
        gameIsFinished = true;
    }
};

// reast btn
resetBtn.addEventListener("click", function(){
    reset()
})

function reset() {
    for (let item of squares) {
        let value = item.getAttribute("value");
        let squareContent = document.querySelector(`.square[value="${value}"]`);
        squareContent.innerHTML = "";
    };
    
    boardArray = [
        "0", "1", "2",
        "3", "4", "5",
        "6", "7", "8"
    ];

    gameIsFinished = false;
    currentValue = "X";
    headerTitle.innerHTML = `${currentValue} turn`

}
