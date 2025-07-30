import { SaveFormat } from "./types";

let widgetCount = 0;

export const container = document.getElementById("widget-container")!;
const widgetButton = document.getElementById("widget")!;
const widgetCountLabel = document.getElementById("widget-count")!;

let canClick = true;
widgetButton?.addEventListener("click", (ev) => {
    ev.preventDefault();
    if (canClick) {
        console.log("Click");
        onWidgetClick();
    }
});
widgetButton.addEventListener("touchstart", (ev) => {
    ev.preventDefault();
    if (canClick) {
        canClick = false;
        console.log("Touch");
        onWidgetClick();
    }
})

widgetButton.addEventListener("touchend", (ev) => {
    ev.preventDefault();
    if (ev.targetTouches.length === 0) {
        canClick = true;
    }
})


export function getWidgetCount() {
    return widgetCount;
}

export function load(data: SaveFormat) {
    widgetCount = data.num_widgets ?? 0
}

export function save(data: SaveFormat) {
    data.num_widgets = widgetCount;
}

export function draw() {
    widgetCountLabel.innerText = widgetCount.toString();
}

function onWidgetClick() {
    widgetCount += 1;
}