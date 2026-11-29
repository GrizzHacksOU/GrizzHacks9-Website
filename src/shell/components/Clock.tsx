import { useEffect, useState } from "react";

export default function Clock() {
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const id = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <time className="taskbar-clock" dateTime={now.toISOString()}>
            {now.toLocaleTimeString([], {hour: "numeric", minute: "2-digit"})}
        </time>
    )
}
