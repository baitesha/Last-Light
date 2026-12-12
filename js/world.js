export function drawWorld(ctx) {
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
            drawTree(ctx, x, y);
        }
    }
}

function drawTree(ctx, x, y) {
    // Tree trunk
    ctx.fillStyle = "#493525";
    ctx.fillRect(x + 12, y + 20, 12, 30);

    // Tree leaves
    ctx.fillStyle = "#14271c";
    ctx.fillRect(x, y, 36, 35);

    ctx.fillStyle = "#203b25";
    ctx.fillRect(x + 5, y - 8, 26, 30);
}