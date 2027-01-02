import {
    auth,
    onAuthStateChanged,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendEmailVerification,
    sendPasswordResetEmail,
    signOut,
} from "/shared/scripts/firebase.js";
import {
    loadApplication,
    loadSettings,
    pickAnswers,
    queueSave,
    saveAnswers,
    submitApplication,
} from "./application.js";

console.log("Firebase project:", auth.app.options.projectId);

const byId = (id) => document.getElementById(id);

const screens = {
    welcome: byId("welcome-screen"),
    account: byId("account-screen"),
    verify: byId("verify-screen"),
    loading: byId("loading-screen"),
    form: byId("form-screen"),
};

const emailInput = byId("acct-email");
const passwordInput = byId("acct-password");
const accountMessage = byId("acct-message");
const verifyMessage = byId("verify-message");
const loadingMessage = byId("loading-message");
const formMessage = byId("form-message");

// Where the "continue" button on Firebase's email pages sends people.
const CONTINUE = { url: `${location.origin}/?open=register` };

const DEFAULT_ERROR = "Something went wrong. Please try again.";
const ERROR_MESSAGES = {
    "auth/invalid-credential": "ERROR 401: Email or password not recognized.",
    "auth/email-already-in-use": "ERROR 409: That email already has an account. Try logging on.",
    "auth/weak-password": "Password too weak. Use at least 6 characters.",
    "auth/invalid-email": "That doesn't look like an email address.",
    "auth/missing-email": "Enter your email address first.",
    "auth/missing-password": "Enter your password.",
    "auth/too-many-requests": "ERROR 429: Too many tries. Take 5 and try again.",
    "auth/network-request-failed": "Connection lost. Check your dial-up and retry.",
    // Firestore codes have no prefix
    "permission-denied": "ERROR 403: Save rejected. Registration may be closed.",
    "unavailable": "Connection lost. Check your dial-up and retry.",
};

// ---------- Screens ----------

// Show one screen and hide the others.
function showScreen(name) {
    for (const screen of Object.values(screens)) {
        screen.hidden = true;
    }
    screens[name].hidden = false;
}

// The signed-in person and the state of their application, or null.
let session = null;
let welcomeDone = false; // the welcome screen only shows to new, signed-out visitors

// The signed-in user decides which screen shows.
function render(user) {
    const uid = user ? user.uid : null;

    // Signed in, signed off, or switched accounts (possibly in another tab):
    // never leave one person's details on screen for the next.
    if (uid !== (session ? session.user.uid : null)) {
        session = user && { user, loading: false, loaded: false, exists: false, submitted: false, savedAnswers: "" };
        clearFields();
    }

    if (user) {
        welcomeDone = true;
        byId("verify-email").textContent = user.email;
        app.setAccountEmail(user.email);
    }

    showScreen(
        !user ? (welcomeDone ? "account" : "welcome")
        : !user.emailVerified ? "verify"
        : !session.loaded ? "loading"
        : "form"
    );

    if (user && user.emailVerified && !session.loaded) openApplication();
}

// `app` is the Vue form defined in index.html. Vue owns those fields, so they
// have to be changed through it rather than through the DOM.
function clearFields() {
    emailInput.value = "";
    passwordInput.value = "";
    passwordInput.autocomplete = "current-password";
    accountMessage.textContent = "";
    verifyMessage.textContent = "";
    formMessage.textContent = "";
    byId("verify-email").textContent = "";
    app.setAccountEmail("");
    app.resetForm();
}

// ---------- Application ----------

// Fetch the saved application before showing the form, so nobody can save blank
// answers over their real ones.
async function openApplication() {
    const current = session;
    if (current.loading) return;
    current.loading = true;
    loadingMessage.textContent = "Loading application... please wait.";
    byId("btn-retry").hidden = true;

    try {
        const [settings, saved] = await Promise.all([loadSettings(), loadApplication(current.user)]);
        if (current !== session) return; // they logged off while it was loading

        current.exists = saved !== null;
        current.submitted = saved !== null && saved.status === "submitted";
        app.openApplication(settings, saved ? saved.answers : {}, current.submitted);
        current.savedAnswers = JSON.stringify(pickAnswers(app.formData));
        current.loaded = true;
        render(auth.currentUser);
    } catch (error) {
        if (current !== session) return;
        showError(error, loadingMessage);
        byId("btn-retry").hidden = false;
    } finally {
        current.loading = false;
    }
}

let latestSave = 0;

// Runs one save and reports on it in the form's status line. Returns whether it worked.
async function save(action, doneText) {
    const current = session;
    const answers = pickAnswers(app.formData); // copied now, in case the form changes while it waits
    const saveId = ++latestSave;
    const report = (text) => {
        // Only the newest save, and only for the person who made it
        if (current === session && saveId === latestSave) formMessage.textContent = text;
    };

    // While offline, Firestore holds the save and finishes it after reconnecting.
    report(navigator.onLine ? "Saving..." : "Connection lost. Keep this window open and your answers will save when you're back online.");
    try {
        await queueSave(() => action(current, answers));
        current.savedAnswers = JSON.stringify(answers);
        report(`${doneText} ${new Date().toLocaleTimeString([], { hour: "numeric", minute: "2-digit" })}`);
        return current === session;
    } catch (error) {
        console.error(error);
        report(ERROR_MESSAGES[error.code] ?? "Save failed. Please try again.");
        return false;
    }
}

// The form in index.html says when to save with these events.
app.$on("save", () => {
    if (app.registrationOpen) save(saveAnswers, "Saved");
});

// Submit a draft, or save changes to an application that's already submitted.
app.$on("submit", async () => {
    app.submitting = true;
    const worked = session.submitted
        ? await save(saveAnswers, "Updated")
        : await save(submitApplication, "Submitted");
    app.submitting = false;
    if (worked) app.showSubmitted();
});

function hasUnsavedChanges() {
    return session !== null && session.loaded && app.registrationOpen
        && JSON.stringify(pickAnswers(app.formData)) !== session.savedAnswers;
}

// ---------- Account actions ----------

async function logOn() {
    passwordInput.autocomplete = "current-password";
    await signInWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value);
}

async function createAccount() {
    // Set this before they type, so the browser can offer a strong password.
    passwordInput.autocomplete = "new-password";
    if (!passwordInput.value) {
        accountMessage.textContent = "Choose a password with at least 6 characters, then select Create account again.";
        passwordInput.focus();
        return;
    }

    const { user } = await createUserWithEmailAndPassword(auth, emailInput.value.trim(), passwordInput.value);

    // Show the verify screen now instead of waiting for the listener below, so a
    // failure to send the email is reported there and isn't cleared afterward.
    render(auth.currentUser);
    try {
        await sendEmailVerification(user, CONTINUE);
    } catch (error) {
        showError(error, verifyMessage);
    }
}

async function forgotPassword() {
    try {
        await sendPasswordResetEmail(auth, emailInput.value.trim(), CONTINUE);
    } catch (error) {
        // Don't reveal whether an email has an account.
        if (error.code !== "auth/user-not-found") throw error;
    }
    accountMessage.textContent = "If an account exists for that email, a reset link is on its way.";
}

async function checkVerified() {
    await auth.currentUser.reload();
    await auth.currentUser.getIdToken(true); // so Firestore sees the verified flag too
    render(auth.currentUser); // reload() doesn't trigger onAuthStateChanged

    if (!auth.currentUser.emailVerified) {
        verifyMessage.textContent = "Still waiting on that link. Check your spam folder.";
    }
}

async function resendEmail() {
    await sendEmailVerification(auth.currentUser, CONTINUE);
    verifyMessage.textContent = "Sent again. Check your inbox and your spam folder.";
}

async function logOff() {
    if (hasUnsavedChanges() && !confirm("You have unsaved changes. Log off anyway?")) return;
    await signOut(auth); // render() clears the fields
}

// ---------- Buttons ----------

function showError(error, messageElement) {
    console.error(error);
    messageElement.textContent = ERROR_MESSAGES[error.code] ?? DEFAULT_ERROR;
}

let busy = false; // ignore clicks while a Firebase call is running

function onClick(buttonId, messageElement, action) {
    byId(buttonId).addEventListener("click", async () => {
        if (busy) return;
        busy = true;
        messageElement.textContent = "";
        try {
            await action();
        } catch (error) {
            showError(error, messageElement);
        } finally {
            busy = false;
        }
    });
}

byId("btn-welcome-next").addEventListener("click", () => {
    welcomeDone = true;
    render(auth.currentUser);
    emailInput.focus();
});

onClick("btn-log-on", accountMessage, logOn);
onClick("btn-create", accountMessage, createAccount);
onClick("btn-forgot", accountMessage, forgotPassword);
onClick("btn-verified", verifyMessage, checkVerified);
onClick("btn-resend", verifyMessage, resendEmail);
onClick("btn-log-off", verifyMessage, logOff);
onClick("btn-loading-log-off", loadingMessage, logOff);
onClick("btn-form-log-off", formMessage, logOff);
byId("btn-retry").addEventListener("click", openApplication);

// Runs once on page load, then on every sign-in and sign-out.
onAuthStateChanged(auth, async (user) => {
    // A saved sign-in keeps its old emailVerified value, so people arriving from
    // the link in their email need a refresh before we pick the screen.
    if (user && !user.emailVerified) {
        try {
            await user.reload();
            if (user.emailVerified) await user.getIdToken(true);
        } catch (error) {
            console.error(error); // offline, etc.: show what we have
        }
    }
    render(auth.currentUser);
});
