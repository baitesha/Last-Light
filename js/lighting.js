export function drawLighting(ctx, player) {
    const light = ctx.createRadialGradient(
        player.x + 8,
        player.y + 8,
        10,
        player.x + 8,
        player.y + 8,
        120
    );

    light.addColorStop(0, "rgba(255, 245, 180, 0.18)");
    light.addColorStop(1, "rgba(0, 0, 0, 0.75)");

    ctx.fillStyle = light;
    ctx.fillRect(0, 0, 800, 500);
}