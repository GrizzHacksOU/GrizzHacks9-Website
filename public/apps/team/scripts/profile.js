// Read the person's ID from the URL.
const params = new URLSearchParams(window.location.search);
const personId = params.get("id");

// Find the person across all teams.
const people = teams.flatMap(team => team.members || []);
const person = people.find(member => member.id === personId);

// Default theme used when a person does not define a custom theme.
const DEFAULT_THEME = {
    primary: "#245edb",
    primaryLight: "#397bea",
    primaryDark: "#174782",
    background: "#ece9d8",
    profileBackground: "#f6f4e9",
    contentBackground: "#ffffff",
    imageBackground: "#e4e4e4",
    secondary: "#d5e1f2",
    secondaryLight: "#edf3fc",
    text: "#222222",
    link: "#174782",
    border: "#aca899",
    imageBorder: "#919191"
};

// Convert the theme properties in data.js into CSS custom properties.
function applyTheme(customTheme = {}) {
    // Merge custom values with defaults so partial themes work too.
    const theme = {
        ...DEFAULT_THEME,
        ...(customTheme || {})
    };

    const cssVariables = {
        primary: "--primary",
        primaryLight: "--primary-light",
        primaryDark: "--primary-dark",
        background: "--bg-main",
        profileBackground: "--bg-profile",
        contentBackground: "--bg-content",
        imageBackground: "--bg-image",
        secondary: "--secondary",
        secondaryLight: "--secondary-light",
        text: "--text-main",
        link: "--text-link",
        border: "--border-main",
        imageBorder: "--border-image"
    };

    const root = document.documentElement;

    Object.entries(cssVariables).forEach(([themeKey, cssName]) => {
        const color = theme[themeKey];

        // Accept valid CSS colors only. Invalid values leave the CSS default intact.
        if (typeof color === "string" && CSS.supports("color", color)) {
            root.style.setProperty(cssName, color);
        }
    });
}

// Get the HTML elements.
const profileName = document.getElementById("profileName");
const profileRole = document.getElementById("profileRole");
const profileMajor = document.getElementById("profileMajor");
const profileQuote = document.getElementById("profileQuote");
const profileFunFact = document.getElementById("profileFunFact");
const profilePicture = document.getElementById("profilePicture");
const picturePlaceholder = document.getElementById("picturePlaceholder");
const profileLinks = document.getElementById("profileLinks");

if (person) {
    // Apply this person's theme, or the default theme if they have none.
    applyTheme(person.theme);
    document.title = `${person.name} | Team Member Profile`;

    // Basic information.
    profileName.textContent = person.name || "Unnamed Person";
    profileRole.textContent = person.role || "";
    profileMajor.textContent = person.major
        ? `${person.major}, Class of ${person.graduationYear || "N/A"}`
        : "";

    // Away message and fun fact.
    profileQuote.textContent = person.quote || "";
    profileFunFact.textContent = person.funFact || "";

    // Profile picture. Keep the placeholder visible when no image is provided
    // or when the requested image cannot be loaded.
    if (person.image) {
        profilePicture.alt = `Profile picture of ${person.name}`;
        profilePicture.onload = () => {
            profilePicture.hidden = false;
            picturePlaceholder.hidden = true;
        };
        profilePicture.onerror = () => {
            profilePicture.hidden = true;
            picturePlaceholder.hidden = false;
        };
        profilePicture.src = person.image;
    } else {
        profilePicture.hidden = true;
        picturePlaceholder.hidden = false;
    }

    // Create the person's links.
    const links = Array.isArray(person.links) ? person.links : [];

    links.forEach(linkData => {
        if (!linkData || typeof linkData.url !== "string") {
            return;
        }

        let url;

        try {
            url = new URL(linkData.url, window.location.href);
        } catch (error) {
            return;
        }

        // Only allow normal web links.
        if (url.protocol !== "https:" && url.protocol !== "http:") {
            return;
        }

        const li = document.createElement("li");
        const link = document.createElement("a");

        link.textContent = linkData.label || url.hostname;
        link.href = url.href;
        link.target = "_blank";
        link.rel = "noopener noreferrer";

        li.appendChild(link);
        profileLinks.appendChild(li);
    });

    if (links.length === 0 || profileLinks.children.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No links yet";
        profileLinks.appendChild(li);
    }
} else {
    // Handle missing or invalid profile IDs.
    applyTheme();
    document.title = "Profile Not Found";
    profileName.textContent = "Profile Not Found";
    profileRole.textContent = "This person does not exist.";
    profileMajor.textContent = "";
    profileQuote.textContent = "";
    profileFunFact.textContent = "";
    profilePicture.hidden = true;
    picturePlaceholder.hidden = false;

    const li = document.createElement("li");
    li.textContent = "No profile is available.";
    profileLinks.appendChild(li);
}
