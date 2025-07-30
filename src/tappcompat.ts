
declare global {
    interface Window {
        TrinketOS?: TrinketOSMain;
    }
}

const enableTrinketOs = false;
let trinketDataReady = false;
let trinketDataReadyCallback: undefined | (() => void);

if (enableTrinketOs) {
    document.addEventListener("trinketDataReady", () => {
        trinketDataReady = true;

        if (trinketDataReadyCallback) {
            trinketDataReadyCallback();
        }
    });
}

export function saveStat(key: string, value: any) {
    if (enableTrinketOs && window.TrinketOS) {
        window.TrinketOS.saveStat(key, value);
    } else {
        const rawData = JSON.stringify(value);
        localStorage.setItem(key, rawData);
    }
}

export function getStat(key: string) : any {
    if (enableTrinketOs && window.TrinketOS) {
        return window.TrinketOS.getStat(key);
    } else {
        const rawData = localStorage.getItem(key);
        if (rawData === null) return null;
        return JSON.parse(rawData);
    }
}

export function spriteSay(text: string) {
    if (enableTrinketOs && window.TrinketOS) {
        window.TrinketOS.spriteSay(text);
    } else {
        alert(text);
    }
}

export function waitForTrinket(timeoutMs: number) {
    if (!enableTrinketOs) return Promise.resolve(false);
    if (trinketDataReady) return Promise.resolve(true);
    
    return new Promise(async (resolve) => {
        const timeout = setTimeout(() => {
            resolve(false);
        }, timeoutMs);

        trinketDataReadyCallback = () => {
            clearTimeout(timeout);
            resolve(true);
        }
    });
}