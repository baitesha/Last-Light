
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

    // HUD background
    ctx.fillStyle = "rgba(10, 15, 12, 0.85)";
    ctx.fillRect(15, 15, 190, 65);

    // Battery text
    ctx.fillStyle = "#ffffff";
    ctx.font = "14px monospace";
    ctx.textAlign = "left";
    ctx.textBaseline = "top";

    ctx.fillText(
        "BATTERY: " + Math.ceil(battery.charge) + "%",
        25, 25
    );

    // Empty battery bar
    ctx.fillStyle = "#303b30";
    ctx.fillRect(25, 48, 170, 16);

    // Current charge
    ctx.fillStyle = battery.charge > 25
        ? "#83b85c"
        : "#d94b4b";

    ctx.fillRect(
        25, 48,
        170 * battery.charge / 100,
        16
    );

    ctx.restore();
}
