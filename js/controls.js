export const keys = {};

export function setupControls(onEscape) {
    document.addEventListener("keydown", function(event) {
        const key = event.key.toLowerCase();

        keys[key] = true;

        if (
            key.startsWith("arrow") ||
            key === " "
        ) {
            event.preventDefault();
        }

        if (key === "escape") {
            onEscape();
        }
    });

    document.addEventListener("keyup", function(event) {
        const key = event.key.toLowerCase();
        keys[key] = false;
    });

    window.addEventListener("blur", function() {
        Object.keys(keys).forEach(key => {
            keys[key] = false;
        });
    });
}