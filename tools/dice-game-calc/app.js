class Player {
    static players = [];
    static scoreHistory = [];
    static greaterIndicator = document.querySelector("#bigger");
    
    constructor(playerUI) {
        this.playerUI = playerUI;
        this.score = 0;
        this.buttons = playerUI.querySelectorAll(".scoreButton");
        this.scoreCounter = playerUI.querySelector(".total-value");
        this.undoButton = playerUI.querySelector(".undo");
        this.resetButton = playerUI.querySelector(".reset");

        for (const button of this.buttons) {
            button.addEventListener("click", () => {
                if (button.textContent === "1K") {
                    this.addScore(1000);
                    return
                }

                const value = parseInt(button.textContent);
                this.addScore(value);
            });
        }
        
        this.undoButton.addEventListener("click", Player.undoLastAction);
        this.resetButton.addEventListener("click", () => {
            this.setScore(0);
        });
        
        this.danger = 0;

        Player.players.push(this);
    }

    setScore(value) {
        this.newAction();
        this.score = value;
        Player.updateScores();
    }

    addScore(value) {
        this.newAction();
        this.score += value;
        Player.updateScores();
    }

    updateScore() {
        this.scoreCounter.textContent = this.score;
    }

    newAction() {
        Player.scoreHistory.push({
            player: this,
            score: this.score,
            dangers: Player.players.map(player => player.danger)
        });
    }

    static undoLastAction() {
        const lastAction = Player.scoreHistory.pop();
        if (lastAction) {
            const {player, score, dangers} = lastAction;
            player.score = score;
            Player.players.forEach((currentPlayer, index) => {
                currentPlayer.danger = dangers[index];
            });
            Player.updateScores();
        }
    }

    static updateScores() {
        const player1 = Player.players[0];
        const player2 = Player.players[1];

        for (const player of Player.players) {
            player.updateScore();
        }

        this.greaterIndicator.classList.toggle("hide", player1.score === player2.score);
        this.greaterIndicator.classList.toggle("down", player1.score < player2.score);

        // clear danger
        if (player1.score >= player2.score) {
            player1.danger = 0;
        }
        if (player2.score >= player1.score) {
            player2.danger = 0;
        }

        const difference = player1.score - player2.score;
        if (difference >= 1000) {
            player2.danger = 2;
        } else if (difference >= 500) {
            player2.danger = Math.max(player2.danger, 1);
        } else if (difference <= -1000) {
            player1.danger = 2;
        } else if (difference <= -500) {
            player1.danger = Math.max(player1.danger, 1);
        }

        const danger = Math.max(player1.danger, player2.danger);
        this.greaterIndicator.classList.toggle("doubleDanger", danger === 2);
        this.greaterIndicator.classList.toggle("danger", danger === 1);
    }
}

const player1 = new Player(document.querySelector("#player-1"));
const player2 = new Player(document.querySelector("#player-2"));