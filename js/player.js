

const playerImage = new Image();
export let playerReady = false;
const spriteCanvas = document.createElement("canvas");
const spriteCtx = spriteCanvas.getContext("2d");
import { isBlocked } from "./world.js";

playerImage.onload = function () {
    spriteCanvas.width = playerImage.width;
    spriteCanvas.height = playerImage.height;

    spriteCtx.drawImage(playerImage, 0, 0);

    const imageData = spriteCtx.getImageData(
        0, 0, spriteCanvas.width, spriteCanvas.height
    );

    const pixels = imageData.data;

    // Remove green background
    for (let i = 0; i < pixels.length; i += 4) {
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];

        if (g > r + 5 && g > b + 5) {
            pixels[i + 3] = 0;
        }
    }

    spriteCtx.putImageData(imageData, 0, 0);
    playerReady = true;
};

playerImage.src = "assets/player.png";
playerImage.fetchPriority = "high";
playerImage.onerror = function () {
    console.error("Player image failed to load!");
};


export const player = {
    x: 400,
    y: 250,
    speed: 0.9,
    size: 16,
    direction: 0,
    moving: false,
    frame: 0,
    frameTimer: 0
};

// Sprite coordinates
const frameX = [390, 590, 750, 930];
const frameY = [75, 300, 515, 735];

export function resetPlayer() {
    player.x = 400;
    player.y = 250;
    player.direction = 0;
    player.frame = 0;
    player.frameTimer = 0;
    player.moving = false;
}

export function updatePlayer(keys) {
    let dx = 0;
    let dy = 0;

    if (keys["w"] || keys["arrowup"]) {
        dy--;
        player.direction = 1;
    }

    if (keys["s"] || keys["arrowdown"]) {
        dy++;
        player.direction = 0;
    }

    if (keys["a"] || keys["arrowleft"]) {
        dx--;
        player.direction = 2;
    }

    if (keys["d"] || keys["arrowright"]) {
        dx++;
        player.direction = 3;
    }

    player.moving = dx !== 0 || dy !== 0;

    // Normalize diagonal movement
    if (dx !== 0 && dy !== 0) {
        dx *= 0.7071;
        dy *= 0.7071;
    }


// Calculate next position
const nextX = player.x + dx * player.speed;
const nextY = player.y + dy * player.speed;

// Horizontal collision
if (!isBlocked(nextX + 3, player.y + 12, 10)) {
    player.x = nextX;
}

// Vertical collision
if (!isBlocked(player.x + 3, nextY + 12, 10)) {
    player.y = nextY;
}


    // Map boundaries
    player.x = Math.max(0, Math.min(800 - player.size, player.x));
    player.y = Math.max(0, Math.min(500 - player.size, player.y));

    // Walking animation
    if (player.moving) {
        player.frameTimer++;

        if (player.frameTimer >= 15) {
            player.frame = (player.frame + 1) % 4;
            player.frameTimer = 0;
        }
    } else {
        player.frame = 0;
        player.frameTimer = 0;
    }
}


export function drawPlayer(ctx) {
    if (playerImage.complete && playerImage.naturalWidth > 0) {
        ctx.imageSmoothingEnabled = false;

        ctx.drawImage(
            spriteCanvas,
            frameX[player.frame],
            frameY[player.direction],
            110,
            150,
            player.x - 6,
            player.y - 16,
            28,
            38
        );
    }
}

