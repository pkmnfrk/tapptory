import { SaveFormat } from "./types.js";
import * as Widgets from "./widgets.js";
import { saveStat, getStat, waitForTrinket } from "./tappcompat.js";
import { showElement, hideElement } from "./util.js";

const loading = document.getElementById("loading")!;

function save() {
    const data = {} as SaveFormat;
    Widgets.save(data);

    saveStat("save", data);
}

function load() {
    let data = getStat("save") as SaveFormat;
    if (!data) data = {} as SaveFormat;

    Widgets.load(data);
}

function saveTimer() {
    save();
    setTimeout(saveTimer, 5000);
}

function onFinishedLoading() {
    load();
    saveTimer();
    hideElement(loading);
    showElement(Widgets.container);
    onFrame();

    window.addEventListener("beforeunload", (e) => {
        save();
    });
}

function onFrame() {
    
    Widgets.draw();

    requestAnimationFrame(onFrame);
}

waitForTrinket(1000).then(() => {
    onFinishedLoading();
});

