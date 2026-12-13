
export const battery = {
    charge: 100,
    maxCharge: 100
};

export function updateBattery(deltaTime) {
    battery.charge = Math.max(
        0,
        battery.charge - deltaTime * 0.4
    );
}

export function rechargeBattery(amount) {
    battery.charge = Math.min(
        battery.maxCharge,
        battery.charge + amount
    );
}

export function resetBattery() {
    battery.charge = 100;
}

export function getLightRadius() {
    return 120 * (battery.charge / 100);
}

export function drawBattery(ctx) {
    ctx.save();

    const x = 15;
    const y = 15;

    // Battery outline
    ctx.strokeStyle = "#c4cec0";
    ctx.lineWidth = 2;
    ctx.strokeRect(x, y, 36, 16);

    // Battery terminal
    ctx.fillStyle = "#c4cec0";
    ctx.fillRect(x + 37, y + 5, 4, 6);

    // Battery charge
    ctx.fillStyle = battery.charge > 25
        ? "#83b85c"
        : "#d94b4b";

    ctx.fillRect(
        x + 3,
        y + 3,
        30 * battery.charge / 100,
        10
    );

    // Percentage
    ctx.fillStyle = "#ffffff";
    ctx.font = "12px monospace";
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";

    ctx.fillText(
        Math.ceil(battery.charge) + "%",
        x + 48,
        y + 8
    );

    ctx.restore();
}
