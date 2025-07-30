interface TrinketOSMain {
    saveStat(key: string, value: any): void;
    getStat<T>(key: string): T;
    spriteSay(text: string): void;
    showMenu(json: string): void;
}
interface DataReadyEvent {

}

interface MenuEvent {
    detail: {
        result: string
    }
}

declare global {
    interface Window {
        TrinketOS?: TrinketOSMain;
    }
    interface DocumentEventMap {
        "trinketDataReady": DataReadyEvent
        "trinketMenuResult": MenuEvent
    }
}
