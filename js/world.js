
const trees = [
    [30, 20], [120, 30], [220, 15],
    [300, 60], [500, 25], [610, 40],
    [730, 20], [50, 130], [160, 120],
    [260, 170], [540, 130], [680, 150],
    [30, 250], [140, 280], [240, 310],
    [530, 260], [650, 290], [730, 240],
    [60, 400], [180, 420], [300, 390],
    [490, 410], [600, 390], [730, 420]
].map(([x, y]) => ({ x, y }));

const rocks = [
    { x: 100, y: 200 },
    { x: 280, y: 120 },
    { x: 510, y: 210 },
    { x: 620, y: 350 },
    { x: 200, y: 380 },
    { x: 720, y: 100 }
];

const bushes = [
    { x: 80, y: 90 },
    { x: 190, y: 230 },
    { x: 290, y: 280 },
    { x: 480, y: 170 },
    { x: 580, y: 320 },
    { x: 690, y: 400 }
];

export function drawWorld(ctx) {
    // Forest ground
    ctx.fillStyle = "#263d29";
    ctx.fillRect(0, 0, 800, 500);

    // Forest path
    ctx.fillStyle = "#57583c";
    ctx.beginPath();
    ctx.moveTo(350, 500);
    ctx.lineTo(460, 500);
    ctx.lineTo(450, 350);
    ctx.lineTo(470, 200);
    ctx.lineTo(430, 0);
    ctx.lineTo(340, 0);
    ctx.lineTo(380, 200);
    ctx.lineTo(360, 350);
    ctx.closePath();
    ctx.fill();

    // Grass details
    for (let x = 0; x < 800; x += 25) {
        for (let y = 0; y < 500; y += 25) {
            if (x > 330 && x < 480) continue;

            ctx.fillStyle = "#355034";
            ctx.fillRect(x + 5, y + 5, 3, 7);
            ctx.fillRect(x + 9, y + 8, 3, 4);
        }
    }

    for (const bush of bushes) {
        drawBush(ctx, bush.x, bush.y);
    }

    for (const rock of rocks) {
        drawRock(ctx, rock.x, rock.y);
    }

    for (const tree of trees) {
        drawTree(ctx, tree.x, tree.y);
    }
}


function drawTree(ctx, x, y) {
    ctx.save();

    ctx.translate(x + 30, y + 59);
    ctx.scale(1.5, 1.5);
    ctx.translate(-30, -59);

    // Shadow
    ctx.fillStyle = "#19291c";
    ctx.fillRect(4, 44, 52, 14);

    // Trunk
    ctx.fillStyle = "#59402b";
    ctx.fillRect(23, 25, 14, 34);

    ctx.fillStyle = "#856044";
    ctx.fillRect(23, 32, 5, 25);

    // Crown outline
    ctx.fillStyle = "#122b1b";
    ctx.fillRect(10, 0, 40, 48);
    ctx.fillRect(0, 12, 60, 26);

    // Main foliage
    ctx.fillStyle = "#285333";
    ctx.fillRect(12, 4, 36, 38);
    ctx.fillRect(5, 15, 50, 20);

    // Upper foliage
    ctx.fillStyle = "#396c40";
    ctx.fillRect(16, 5, 28, 22);
    ctx.fillRect(9, 14, 14, 15);

    // Highlights
    ctx.fillStyle = "#52834a";
    ctx.fillRect(18, 8, 12, 7);
    ctx.fillRect(12, 17, 8, 6);
    ctx.fillRect(34, 16, 9, 6);

    // Leaf shadows
    ctx.fillStyle = "#1c4028";
    ctx.fillRect(15, 32, 30, 8);
    ctx.fillRect(40, 23, 12, 10);

    ctx.restore();
}
function drawBush(ctx, x, y) {
    ctx.fillStyle = "#193a24";
    ctx.fillRect(x, y + 6, 32, 18);
    ctx.fillRect(x + 6, y, 20, 25);

    ctx.fillStyle = "#356b38";
    ctx.fillRect(x + 5, y + 5, 22, 12);

    ctx.fillStyle = "#51834a";
    ctx.fillRect(x + 8, y + 5, 8, 6);
    ctx.fillRect(x + 20, y + 10, 6, 5);
}
function drawRock(ctx, x, y) {
    ctx.fillStyle = "#303b35";
    ctx.fillRect(x, y + 8, 30, 15);

    ctx.fillStyle = "#626e65";
    ctx.fillRect(x + 4, y, 22, 19);
    ctx.fillRect(x, y + 6, 30, 10);

    ctx.fillStyle = "#89958a";
    ctx.fillRect(x + 7, y + 3, 13, 5);
}
    

// Collision detection
export function isBlocked(x, y, size) {
    const obstacles = [
        ...trees.map(tree => ({
            x: tree.x + 19.5,
            y: tree.y + 30.5,
            w: 21,
            h: 28.5
        })),

        ...rocks.map(rock => ({
            x: rock.x,
            y: rock.y,
            w: 30,
            h: 23
        }))
    ];

    return obstacles.some(object =>
        x < object.x + object.w &&
        x + size > object.x &&
        y < object.y + object.h &&
        y + size > object.y
    );
}

// Draw trees in front of the player
export function drawForeground(ctx, player) {
    for (const tree of trees) {
        const treeBottom = tree.y + 59;
        const playerBottom = player.y + 22;

        const behindTree = playerBottom < treeBottom;

        const nearTree =
            player.x + 22 > tree.x - 15 &&
            player.x - 6 < tree.x + 75 &&
            player.y + 22 > tree.y - 30 &&
            player.y - 16 < treeBottom;

        if (behindTree && nearTree) {
            ctx.save();

            // Make tree transparent
            ctx.globalAlpha = 0.35;

            drawTree(ctx, tree.x, tree.y);

            ctx.restore();
        }
    }
}
