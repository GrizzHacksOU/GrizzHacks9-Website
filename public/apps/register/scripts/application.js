// Loads and saves applications in Firestore. What's allowed is decided by
// firestore.rules, so the fields sent here have to match it.
import {
    database,
    doc,
    getDoc,
    setDoc,
    updateDoc,
    serverTimestamp,
} from "/shared/scripts/firebase.js";

// Every answer the rules accept. npm run test:rules checks this list.
const ANSWER_FIELDS = [
    "firstName", "lastName", "phone",
    "age", "gender", "genderOther", "ethnicity", "country",
    "school", "major", "studyLevel", "graduationYear",
    "shirtSize", "dietary", "lookingFor", "track",
    "github", "linkedin", "devpost", "portfolio", "resumeFileName",
    "whyAttend", "agreeCode", "agreeShare", "agreeMarketing",
];

// A plain copy of the answers, without form-only fields like email.
export function pickAnswers(formData) {
    const answers = Object.fromEntries(ANSWER_FIELDS.map((key) => [key, formData[key]]));
    // The rules only take whole numbers, and a half-finished draft may not have one.
    if (!Number.isSafeInteger(answers.age)) answers.age = "";
    return answers;
}

const applicationRef = (user) => doc(database, "applications", user.uid);

// ---------- Loading ----------

// The deadline and track list, edited in the Firebase console.
// Like the rules, treat registration as closed if the document is missing.
export async function loadSettings() {
    const snap = await getDoc(doc(database, "config", "registration"));
    const data = snap.exists() ? snap.data() : {};
    const deadline = data.deadline ? data.deadline.toDate() : null;
    return {
        deadline,
        isOpen: deadline !== null && Date.now() < deadline.getTime(),
        tracks: data.tracks ?? [],
    };
}

// The saved application, or null if this person hasn't started one.
export async function loadApplication(user) {
    const snap = await getDoc(applicationRef(user));
    return snap.exists() ? snap.data() : null;
}

// ---------- Saving ----------
// `session` is { user, exists, submitted, ... }, made in app.js when someone signs in.

// Saves answers without touching the status, so this also updates an
// application that's already submitted.
export async function saveAnswers(session, answers) {
    if (session.exists) {
        await updateDoc(applicationRef(session.user), { answers, updatedAt: serverTimestamp() });
        return;
    }

    await setDoc(applicationRef(session.user), {
        email: session.user.email,
        status: "draft",
        decision: "pending",
        answers,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
    });
    session.exists = true;
}

export async function submitApplication(session, answers) {
    await saveAnswers(session, answers); // make sure the document exists
    await updateDoc(applicationRef(session.user), {
        status: "submitted",
        submittedAt: serverTimestamp(),
        answers,
        updatedAt: serverTimestamp(),
    });
    session.submitted = true;
}

// Saves wait in line. Otherwise two quick clicks on a new application would both
// try to create it, and the rules would reject the second.
let saveQueue = Promise.resolve();

export function queueSave(save) {
    saveQueue = saveQueue.then(save, save); // keep going even if the last one failed
    return saveQueue;
}
