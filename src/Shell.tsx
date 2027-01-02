import { useEffect, useRef, useState } from "react";
import { MIN_HEIGHT, MIN_WIDTH, type Rectangle, type WindowState } from "./shell/types/windowState";
import Window from "./shell/components/Window";
import DesktopIcons from "./shell/components/DesktopIcons";
import StartButton from "./shell/components/StartButton";
import { APPS } from "./shell/data/apps";
import Wallpaper from "./shell/components/Wallpaper";
import StartMenu from "./shell/components/StartMenu";
import Clock from "./shell/components/Clock";
import { useMediaQuery } from "./shell/hooks/useMediaQuery";

const MOBILE_QUERY = "(max-width: 640px)";
const DEFAULT_WIDTH = 800;
const DEFAULT_HEIGHT = 800;
const OPEN_X = 104; // clears the first column of icons
const OPEN_Y = 40;
const TASKBAR_HEIGHT = 36; // matches .taskbar in shell.css

function getTopZ(windows: WindowState[]): number {
    return Math.max(0, ...windows.map((win) => win.z))
}

function createWindow(appID: string, index: number, z: number, deskWidth: number, deskHeight: number): WindowState {
    // Open at the default size, or smaller if the desktop can't fit it
    const width = Math.max(MIN_WIDTH, Math.min(DEFAULT_WIDTH, deskWidth - OPEN_X));
    const height = Math.max(MIN_HEIGHT, Math.min(DEFAULT_HEIGHT, deskHeight - OPEN_Y));
    const offset = index * 24;

    return {
        appID,
        x: Math.max(0, Math.min(OPEN_X + offset, deskWidth - width)),
        y: Math.max(0, Math.min(OPEN_Y + offset, deskHeight - height)),
        width,
        height,
        z,
        minimized: false,
        maximized: false
    };
}

// Deep links: /?open=<app id> starts the desktop with that app open
function windowsFromURL(): WindowState[] {
    const id = new URLSearchParams(location.search).get("open");
    const app = APPS.find((app) => app.id === id);
    if (!app) return [];

    // The desktop isn't on the page yet, so measure the viewport instead
    return [createWindow(app.id, 0, 1, window.innerWidth, window.innerHeight - TASKBAR_HEIGHT)];
}

function Shell() {
    const [windows, setWindows] = useState<WindowState[]>(windowsFromURL);
    const activeZ = getTopZ(windows.filter((win) => !win.minimized));
    const [startOpen, setStartOpen] = useState(false);
    const isMobile = useMediaQuery(MOBILE_QUERY);
    const desktopRef = useRef<HTMLElement>(null);

    // Once the deep link is read, drop it so a refresh doesn't reopen the app
    useEffect(() => {
        if (location.search.includes("open=")) {
            history.replaceState(null, "", location.pathname);
        }
    }, []);

    useEffect(() => {
        if (!startOpen) return;

        function handleKeyDown(e: KeyboardEvent) {
            if (e.key === 'Escape') {
                setStartOpen(false);
            }
        }

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.removeEventListener("keydown", handleKeyDown);
        }
    }, [startOpen]);

    function openApp(appID: string) {
        const deskWidth = desktopRef.current?.clientWidth ?? 0;
        const deskHeight = desktopRef.current?.clientHeight ?? 0;

        setWindows((prev) => {
            const nextZ = getTopZ(prev) + 1;

            if (prev.some((win) => win.appID === appID)) {
                return prev.map((win) => (win.appID === appID ? {...win, z: nextZ, minimized: false} : win));
            }

            return [...prev, createWindow(appID, prev.length, nextZ, deskWidth, deskHeight)];
        });
    }

    function closeApp(appID: string) {
        setWindows((prev) => prev.filter((win) => win.appID !== appID));
    }

    function focusApp(appID: string) {
        setWindows((prev) => {
            const topZ = getTopZ(prev);
            const target = prev.find((win) => win.appID === appID);

            if (!target || (target.z === topZ && !target.minimized)) {
                return prev;
            }

            return prev.map((win) => (win.appID === appID ? {...win, z: topZ + 1, minimized: false} : win));
        });
    }

    function moveApp(appID: string, x: number, y: number) {
        setWindows((prev) => {
            const target = prev.find((win) => win.appID === appID);

            if (!target || (target.x === x && target.y === y)) {
                return prev;
            }

            return prev.map((win) => (win.appID === appID ? {...win, x: x, y: y} : win));
        });
    }

    function resizeApp(appID: string, rect: Rectangle) {
        setWindows((prev) => {
            const target = prev.find((win) => win.appID === appID);

            if (!target || (
                    target.width === rect.width &&
                    target.height === rect.height &&
                    target.x === rect.x &&
                    target.y === rect.y)) {
                return prev;
            }

            return prev.map((win) => (win.appID === appID ? {...win, ...rect} : win));
        });
    }

    function minimizeApp(appID: string) {
        setWindows((prev) => {
            const target = prev.find((win) => win.appID === appID);

            if (!target || target.minimized) {
                return prev;
            }

            return prev.map((win) => (win.appID === appID ? {...win, minimized: true} : win));
        });
    }

    function toggleMaximize(appID: string) {
        setWindows((prev) => {
            const target = prev.find((win) => win.appID === appID);

            if (!target) return prev;

            return prev.map((win) => (win.appID === appID ? {...win, maximized: !win.maximized} : win));
        });
    }

    function taskClick(appID: string) {
        const win = windows.find((w) => w.appID === appID);
        if (!win) return;

        if (!win.minimized && win.z === activeZ) {
            handleMinimize(appID);
        } else {
            focusApp(appID);
        }
    }

    function minimizeAll() {
        setWindows((prev) => {
            if (prev.every((win) => win.minimized)) {
                return prev;
            };

            return prev.map((win) => (win.minimized === false ? {...win, minimized: true} : win));
        });
    }

    function handleMinimize(appID: string) {
        if (isMobile) minimizeAll();
        else minimizeApp(appID);
    }

    return (
        <div className={isMobile ? "shell is-mobile" : "shell"}>
            <main className="desktop" ref={desktopRef}>
                <Wallpaper />
                <DesktopIcons
                    onOpenApp={openApp}
                    mobile={isMobile}
                />
                <div className="window-layer">
                    {windows.map((win) => (
                        <Window
                            key={win.appID}
                            win={win}
                            active={!win.minimized && win.z === activeZ}
                            mobile={isMobile}
                            onFocus={focusApp}
                            onClose={closeApp}
                            onMove={moveApp}
                            onResize={resizeApp}
                            onMinimize={handleMinimize}
                            onMaximizeToggle={toggleMaximize}
                        />
                    ))}
                </div>
            </main>
            <footer className="taskbar">
                <StartButton open={startOpen} onToggle={() => setStartOpen((open) => !open)}/>
                <button type="button" className="show-desktop-button" onClick={minimizeAll}>
                    {isMobile ? "Home" : "Show Desktop"}
                </button>
                    <div className="taskbar-tasks">
                        {windows.map((win) => {
                            const classes = ["task-button"];
                            if (!win.minimized && win.z === activeZ) classes.push("is-active");
                            if (win.minimized) classes.push("is-minimized");

                            return (
                                <button
                                    key={win.appID}
                                    className={classes.join(" ")}
                                    onClick={() => taskClick(win.appID)}
                                >
                                    {APPS.find((app) => app.id === win.appID)?.title}
                                </button>
                            );
                        })}
                    </div>
                <div className="taskbar-tray">
                        <Clock></Clock>
                </div>
                {startOpen && (
                    <>
                        <div className="start-backdrop" onPointerDown={() => setStartOpen(false)}></div>
                        <StartMenu onOpenApp={openApp} onClose={() => setStartOpen(false)}></StartMenu>
                    </>
                )}
            </footer>
        </div>
    );
}

export default Shell
