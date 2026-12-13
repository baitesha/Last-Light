import { rechargeBattery, getLightRadius } from "./battery.js";
import { isBlocked } from "./world.js";

const items = [];
let ePressed = false;


export function resetItems() {
    items.length = 0;

    // Generate 5 random batteries
    for (let i = 0; i < 5; i++) {
        let x, y;

        do {
            x = Math.floor(30 + Math.random() * 740);
            y = Math.floor(30 + Math.random() * 440);
        } while (
            isBlocked(x - 6, y - 10, 20) ||
            Math.hypot(x - 408, y - 258) < 80 ||
            items.some(item =>
                Math.hypot(x - item.x, y - item.y) < 60
            )
        );

        items.push({
            x: x,
            y: y,
            collected: false
        });
    }

    ePressed = false;
}

function getDistance(player, item) {
    return Math.hypot(
        player.x + 8 - item.x,
        player.y + 8 - item.y
    );
}

export function updateItems(player, keys) {
    if (keys["e"] && !ePressed) {
        for (const item of items) {
            if (item.collected) continue;

            const distance = getDistance(player, item);

            if (distance < 25 && distance < getLightRadius()) {
                rechargeBattery(30);
                item.collected = true;
                break;
            }
        }
    }

    ePressed = Boolean(keys["e"]);
}

export function drawItems(ctx, player) {
    for (const item of items) {
        if (item.collected) continue;

        const distance = getDistance(player, item);
        const radius = getLightRadius();

        // Hide items outside the flashlight
        if (distance >= radius) continue;

        ctx.save();

        // Fade near the edge of the light
        ctx.globalAlpha = Math.min(
            1, (radius - distance) / 20
        );

        // Battery body
        ctx.fillStyle = "#c4cec0";
        ctx.fillRect(item.x - 5, item.y - 8, 10, 16);

        // Battery terminal
        ctx.fillStyle = "#eeeeee";
        ctx.fillRect(item.x - 2, item.y - 11, 4, 3);

        // Green charge
        ctx.fillStyle = "#83b85c";
        ctx.fillRect(item.x - 3, item.y - 5, 6, 10);
        ctx.restore();
    }
}
export function drawItemPrompt(ctx, player) {
    for (const item of items) {
        if (item.collected) continue;

        const distance = getDistance(player, item);

        if (distance < 25 && distance < getLightRadius()) {
            ctx.save();

            ctx.font = "12px monospace";
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";

            ctx.strokeStyle = "#000000";
            ctx.lineWidth = 3;

            ctx.strokeText(
                "Press E to collect",
                player.x + 8,
                player.y - 28
            );

            ctx.fillStyle = "#ffffff";

            ctx.fillText(
                "Press E to collect",
                player.x + 8,
                player.y - 28
            );

            ctx.restore();
            break;
        }
    }
}