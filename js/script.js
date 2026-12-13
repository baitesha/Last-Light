
import { player, resetPlayer, updatePlayer, drawPlayer, playerReady } from "./player.js";
import { drawWorld, drawForeground } from "./world.js";
import { drawLighting } from "./lighting.js";
import { keys, setupControls } from "./controls.js";
import { updateBattery, resetBattery, drawBattery } from "./battery.js";

const menu = document.getElementById("menu");
const game = document.getElementById("game");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let lastTime = performance.now();

function startGame() {
    if (!playerReady) {
        setTimeout(startGame, 50);
        return;
    }

    menu.classList.add("hidden");
    game.classList.remove("hidden");

    resetPlayer();
    resetBattery();
    drawGame();
}
function showCredits() {
    alert("LAST LIGHT\nCreated for Hack Club");
}

function drawGame() {
    drawWorld(ctx);
    drawPlayer(ctx);
    drawForeground(ctx, player);
    drawLighting(ctx, player);

    // Battery HUD
    drawBattery(ctx);
}

function updateGame(deltaTime) {
    updatePlayer(keys);
    updateBattery(deltaTime);
    drawGame();
}

function gameLoop(currentTime) {
    const deltaTime = Math.min(
        (currentTime - lastTime) / 1000,
        0.1
    );

    lastTime = currentTime;

    if (!game.classList.contains("hidden")) {
        updateGame(deltaTime);
    }

    requestAnimationFrame(gameLoop);
}

function returnToMenu() {
    game.classList.add("hidden");
    menu.classList.remove("hidden");
}

setupControls(returnToMenu);

window.startGame = startGame;
window.showCredits = showCredits;

requestAnimationFrame(gameLoop);
