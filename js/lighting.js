
import { getLightRadius } from "./battery.js";

export function drawLighting(ctx, player) {
    const radius = Math.max(20, getLightRadius());

    const light = ctx.createRadialGradient(
        player.x + 8,
        player.y + 8,
        10,
        player.x + 8,
        player.y + 8,
        radius
    );

    light.addColorStop(0, "rgba(0, 0, 0, 0)");
    light.addColorStop(0.5, "rgba(0, 0, 0, 0.05)");
    light.addColorStop(1, "rgba(0, 0, 0, 0.85)");

    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 800, 500);
}
