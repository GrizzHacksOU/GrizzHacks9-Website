import { APPS } from "../data/apps"

interface StartMenuProps {
    onOpenApp: (id: string) => void;
    onClose: () => void;
}

export default function StartMenu({ onOpenApp, onClose }: StartMenuProps) {
    return (
        <nav className="start-menu" aria-label="Start menu">
            <ul>
                {APPS.map((app) => (
                    <li key={app.id}>
                        <button type="button"
                            onClick={() => {
                                onOpenApp(app.id);
                                onClose();
                            }}
                        >
                            <img src={app.icon} alt="" />
                            <span>{app.title}</span>
                        </button>
                    </li>
                ))}
            </ul>
        </nav>
    )
}
