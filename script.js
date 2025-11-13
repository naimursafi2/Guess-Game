let player = document.querySelector(".player");
let heading = document.querySelector(".heading");
let playerOneinput = document.querySelector(".playerOneinput");
let playerOnebtn = document.querySelector(".playerOnebtn");
let error = document.querySelector(".error")

let playerTwoinput = document.querySelector(".playerTwoinput");
let playerTwobtn = document.querySelector(".playerTwobtn");

let playerThreeinput = document.querySelector(".playerThreeinput");
let playerThreebtn = document.querySelector(".playerThreebtn");

playerOnebtn.addEventListener("click", () => {
    if (playerOneinput.value == "" || playerOneinput.value > 10 || isNaN(playerOneinput.value - 0)) {
        error.innerHTML = "Your number is invalid"

    } else {
        playerOneinput.style = "display: none";
        playerOnebtn.style = "display: none";
        player.innerHTML = "player 2";
        playerTwoinput.style = "display: block";
        playerTwobtn.style = "display: block";
        heading.innerHTML = "Guess the previous number";
    }
});

let guessValue = 3;
let chances = 3;

playerTwobtn.addEventListener("click", () => {
    if (playerTwoinput.value == "" || playerTwoinput.value > 10 || isNaN(playerTwoinput.value - 0)) {
        error.innerHTML = "Your number is invalid"
    } else {
        --guessValue;
        if (guessValue > 0) {
            heading.innerHTML = `play try again , your have ${guessValue} chance`
            if (playerOneinput.value == playerTwoinput.value) {

                playerTwoinput.style = "display = none";
                playerTwobtn.style = "display = none"
                player.innerHTML = "player 3";
                playerThreeinput.style = "display: block";
                playerThreebtn.style = "display: block"
                heading.innerHTML = `player 3, you have chance ${chances}`
            }
        } else {
            playerTwoinput.style = "display = none";
            playerTwobtn.style = "display = none"
            player.innerHTML = "player 3";
            playerThreeinput.style = "display: block";
            playerThreebtn.style = "display: block";
            heading.innerHTML = `player 3, you have chance ${chances}`;
        }
    }

});


playerThreebtn.addEventListener("click", () => {
    if (playerThreeinput.value == "" || playerThreeinput.value > 10 || isNaN(playerThreeinput.value - 0)) {
        error.innerHTML = "Your number is invalid"
    } else {
        --chances;
        if (chances >= 0) {
            heading.innerHTML = `you have ${chances} chance`
            if (playerThreeinput.value == playerOneinput.value) {
                playerThreeinput.style = "display: none";
                playerThreebtn.style = "display: none";
                player.style = "display: none"
                if (playerOneinput.value == playerTwoinput.value) {
                    playerThreeinput.style = "display: none";
                    playerThreebtn.style = "display: none";
                    player.style = "display: none";
                    heading.innerHTML = "player 2 & 3 win.."
                } else {
                    heading.innerHTML = "player 3 win the game"
                }
            }
        } else if (playerOneinput.value == playerTwoinput.value) {
            playerThreeinput.style = "display: none";
            playerThreebtn.style = "display: none";
            player.style = "display: none";
            heading.innerHTML = "player 2 win the game"
        } else {
            playerThreeinput.style = "display: none";
            playerThreebtn.style = "display: none";
            player.style = "display: none";
            heading.innerHTML = `No one can win, you are both looser, the number was ${playerOneinput.value}`

        }
    }
})