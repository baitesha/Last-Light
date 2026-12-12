import { player, resetPlayer, updatePlayer, drawPlayer } from "./player.js";
import { drawWorld } from "./world.js";
import { drawLighting } from "./lighting.js";
import { keys, setupControls } from "./controls.js";

const menu = document.getElementById("menu");
const game = document.getElementById("game");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

function startGame() {
    menu.classList.add("hidden");
    game.classList.remove("hidden");

    resetPlayer();
    drawGame();
}

function showCredits() {
    alert("LAST LIGHT\nCreated for Hack Club");
}

function drawGame() {
    drawWorld(ctx);
    drawPlayer(ctx);
    drawLighting(ctx, player);
}

function updateGame() {
    updatePlayer(keys);
    drawGame();
}

function gameLoop() {
    if (!game.classList.contains("hidden")) {
        updateGame();
    }

    requestAnimationFrame(gameLoop);
}

function returnToMenu() {
    game.classList.add("hidden");
    menu.classList.remove("hidden");
}

setupControls(returnToMenu);

// Keep HTML buttons working with JavaScript modules
window.startGame = startGame;
window.showCredits = showCredits;

gameLoop();