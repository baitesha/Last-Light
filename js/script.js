const menu = document.getElementById("menu");
const game = document.getElementById("game");

const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

let player = {
    x: 400,
    y: 250,
    speed: 1.5,
    size: 16
};

let keys = {};

function startGame() {
    menu.classList.add("hidden");
    game.classList.remove("hidden");

    player.x = 400;
    player.y = 250;

    drawGame();
}

function showCredits() {
    alert("LAST LIGHT\nCreated for Hack Club");
}

function drawGame() {
    // Forest background
    ctx.fillStyle = "#263d29";
    ctx.fillRect(0, 0, 800, 500);

    // Grass details
    for (let x = 0; x < 800; x += 40) {
        for (let y = 0; y < 500; y += 40) {
            ctx.fillStyle = "#304b30";
            ctx.fillRect(x + 10, y + 10, 5, 5);
        }
    }

    // Trees
    for (let x = 30; x < 800; x += 100) {
        for (let y = 30; y < 500; y += 100) {
            drawTree(x, y);
        }
    }

    // Player
    ctx.fillStyle = "#d8d8b0";
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // Player's head
    ctx.fillStyle = "#e5c49a";
    ctx.fillRect(player.x + 3, player.y - 6, 10, 7);

    // Flashlight effect
    const light = ctx.createRadialGradient(
        player.x + 8, player.y + 8, 10,
        player.x + 8, player.y + 8, 120
    );

    light.addColorStop(0, "rgba(255, 245, 180, 0.18)");
    light.addColorStop(1, "rgba(0, 0, 0, 0.75)");

    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 800, 500);
}

function drawTree(x, y) {
    ctx.fillStyle = "#493525";
    ctx.fillRect(x + 12, y + 20, 12, 30);

    ctx.fillStyle = "#14271c";
    ctx.fillRect(x, y, 36, 35);

    ctx.fillStyle = "#203b25";
    ctx.fillRect(x + 5, y - 8, 26, 30);
}

function updateGame() {
    if (keys["w"] || keys["ArrowUp"]) {
        player.y -= player.speed;
    }

    if (keys["s"] || keys["ArrowDown"]) {
        player.y += player.speed;
    }

    if (keys["a"] || keys["ArrowLeft"]) {
        player.x -= player.speed;
    }

    if (keys["d"] || keys["ArrowRight"]) {
        player.x += player.speed;
    }

    // Keep player inside the forest
    player.x = Math.max(0, Math.min(800 - player.size, player.x));
    player.y = Math.max(0, Math.min(500 - player.size, player.y));

    drawGame();
}

document.addEventListener("keydown", function(event) {
    keys[event.key.toLowerCase()] = true;

    if (event.key === "Escape") {
        game.classList.add("hidden");
        menu.classList.remove("hidden");
    }
});

document.addEventListener("keyup", function(event) {
    keys[event.key.toLowerCase()] = false;
});

function gameLoop() {
    if (!game.classList.contains("hidden")) {
        updateGame();
    }

    requestAnimationFrame(gameLoop);
}

gameLoop();