export const player = {
    x: 400,
    y: 250,
    speed: 1.5,
    size: 16
};

export function resetPlayer() {
    player.x = 400;
    player.y = 250;
}

export function updatePlayer(keys) {
    let dx = 0;
    let dy = 0;

    if (keys["w"] || keys["arrowup"]) dy--;
    if (keys["s"] || keys["arrowdown"]) dy++;
    if (keys["a"] || keys["arrowleft"]) dx--;
    if (keys["d"] || keys["arrowright"]) dx++;

    // Normalize diagonal movement
    if (dx !== 0 && dy !== 0) {
        dx *= 0.7071;
        dy *= 0.7071;
    }

    player.x += dx * player.speed;
    player.y += dy * player.speed;

    // Keep player inside the map
    player.x = Math.max(0, Math.min(800 - player.size, player.x));
    player.y = Math.max(0, Math.min(500 - player.size, player.y));
}

export function drawPlayer(ctx) {
    // Body
    ctx.fillStyle = "#d8d8b0";
    ctx.fillRect(player.x, player.y, player.size, player.size);

    // Head
    ctx.fillStyle = "#e5c49a";
    ctx.fillRect(player.x + 3, player.y - 6, 10, 7);
}