import logo from "../../assets/logo.svg";
import "../css/wallpaper.css";

interface Star {
    id: number;
    x: number;
    y: number;
    size: number;
    opacity: number;
}

const STAR_COUNT = 80;
const STAR_SIZES = [1, 1, 1, 1, 2, 2, 3]; // mostly 1px

function makeStars(count: number): Star[] {
    return Array.from({ length: count }, (_, id) => ({
        id,
        x: Math.random() * 100,
        y: Math.random() * 100,
        size: STAR_SIZES[Math.floor(Math.random() * STAR_SIZES.length)],
        opacity: 0.3 + Math.random() * 0.7
    }));
}

// Made once, outside the component, so re-renders don't move the stars
const STARS = makeStars(STAR_COUNT);

// Ridges start and end outside the 100x20 view to hide their end strokes
const BACK_RIDGE = "-2,22 -2,12 7,6 14,11 23,3 32,10 41,7 50,13 59,8 68,11 78,2 87,9 94,5 102,11 102,22";
const FRONT_RIDGE = "-2,22 5,13 12,17 20,10 29,18 38,14 47,19 56,15 64,18 73,11 82,17 91,9 102,22";

export default function Wallpaper() {
    return (
        <div className="wallpaper" aria-hidden="true">
            <div className="wallpaper__sky" />
            <div className="wallpaper__stars">
                {STARS.map((star) => (
                    <span
                        key={star.id}
                        style={{
                            left: `${star.x}%`,
                            top: `${star.y}%`,
                            width: star.size,
                            height: star.size,
                            opacity: star.opacity
                        }}
                    />
                ))}
            </div>
            <svg className="wallpaper__mountains" viewBox="0 0 100 20" preserveAspectRatio="none">
                <polygon className="wallpaper__ridge wallpaper__ridge--back" points={BACK_RIDGE} />
                <polygon className="wallpaper__ridge" points={FRONT_RIDGE} />
            </svg>
            <div className="wallpaper__floor">
                <div className="wallpaper__grid" />
            </div>
            <img className="wallpaper__logo" src={logo} alt="" />
        </div>
    );
}
