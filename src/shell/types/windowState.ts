export const MIN_WIDTH = 320;
export const MIN_HEIGHT = 240;

export interface Rectangle {
    x: number;
    y: number;
    width: number;
    height: number;
}

export interface WindowState extends Rectangle {
    appID: string;
    z: number;
    minimized: boolean;
    maximized: boolean;
}
