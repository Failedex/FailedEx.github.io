import { addAchievement } from "../achievements/achievements.js";
import { BlackJack } from "./blackjack.js";
import { tilemsg } from "../js/components.js";

let gambling = 0;

function startgame () {
    gambling++;
    if (gambling === 10) {
        if (addAchievement("gambling")) {
            tilemsg("Achievement unlocked: Gambling Addiction", "99% of gamblers quit right before they win big", 6000);
        }
    }

    const button = document.getElementById("start");
    const dealBoard = document.getElementById("dealer");
    const playBoard = document.getElementById("player");
    const hit = document.getElementById("hit");
    const stand = document.getElementById("stand");
    const result = document.getElementById("result")

    if (!dealBoard || !playBoard || !hit || !stand || !result)
        return;

    button.disabled = true;
    result.innerText = "Good luck";

    const game = new BlackJack(hit, stand, dealBoard, playBoard);

    hit.onclick = () => {
        if (!game.hit()) {
            result.innerText = "You Lost";
            button.disabled = false;
            return;
        } 
        if (game.player.length === 5) {
            result.innerText = "You win";
            hit.disabled = true;
            stand.disabled = true;
            button.disabled = false;
        }
    };

    stand.onclick = () => {
        const win = game.stand();
        if (win) {
            result.innerText = "You win";
        } else if (win === false) {
            result.innerText = "You lost";
        } else {
            result.innerText = "Tie"
        }
        button.disabled = false;
    };
}

document.getElementById("start").onclick = startgame;
