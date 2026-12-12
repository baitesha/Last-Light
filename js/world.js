
const trees = [];

// Generate tree positions once
for (let i = 0; i < 65; i++) {
    trees.push({
        x: Math.random() * 760,
        y: Math.random() * 440
    });
}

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

    // Draw trees
    for (const tree of trees) {
        drawTree(ctx, tree.x, tree.y);
    }
}

// Draw one tree
function drawTree(ctx, x, y) {
    // Tree shadow
    ctx.fillStyle = "#17251a";
    ctx.fillRect(x - 5, y + 28, 50, 30);

    // Tree trunk
    ctx.fillStyle = "#65452f";
    ctx.fillRect(x + 13, y + 25, 14, 35);

    // Dark leaves
    ctx.fillStyle = "#193b25";
    ctx.fillRect(x, y, 40, 38);

    // Main leaves
    ctx.fillStyle = "#285536";
    ctx.fillRect(x + 5, y - 8, 30, 40);

    // Light details
    ctx.fillStyle = "#477b45";
    ctx.fillRect(x + 9, y, 8, 8);
    ctx.fillRect(x + 24, y + 12, 7, 7);

    // Additional leaf details
    ctx.fillStyle = "#356943";
    ctx.fillRect(x + 18, y - 3, 7, 8);
    ctx.fillRect(x + 3, y + 17, 8, 6);
}
