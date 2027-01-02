// Tests for firestore.rules. Run with: npm run test:rules
// They use a local emulator with a demo project, never the live database.
import { readFileSync } from "node:fs";
import { afterAll, beforeAll, beforeEach, describe, expect, test } from "vitest";
import { assertFails, assertSucceeds, initializeTestEnvironment } from "@firebase/rules-unit-testing";
import {
    Timestamp,
    collection,
    deleteDoc,
    deleteField,
    doc,
    getDoc,
    getDocs,
    serverTimestamp,
    setDoc,
    setLogLevel,
    updateDoc,
} from "firebase/firestore";

const DAY = 24 * 60 * 60 * 1000;
const FUTURE = Timestamp.fromMillis(Date.now() + DAY);
const PAST = Timestamp.fromMillis(Date.now() - DAY);
const TRACKS = ["AI / ML", "Interactive Media", "Automotive", "Fintech"];

// What the form sends before anything is filled in
const BLANK_ANSWERS = {
    firstName: "", lastName: "", phone: "",
    age: "", gender: "", genderOther: "", ethnicity: "", country: "",
    school: "", major: "", studyLevel: "", graduationYear: "",
    shirtSize: "", dietary: "", lookingFor: "", track: "",
    github: "", linkedin: "", devpost: "", portfolio: "", resumeFileName: "",
    whyAttend: "", agreeCode: false, agreeShare: false, agreeMarketing: false,
};

const REQUIRED_ANSWERS = {
    firstName: "Alice", lastName: "Smith", phone: "555-1234", age: 20, country: "United States",
    school: "Oakland University", major: "Computer Science",
    studyLevel: "Undergraduate University (3+ year)", graduationYear: "2028",
    shirtSize: "M", track: "AI / ML", whyAttend: "To build things.",
    agreeCode: true, agreeShare: true,
};
const FULL_ANSWERS = { ...BLANK_ANSWERS, ...REQUIRED_ANSWERS };

// Character limits. Keep in step with firestore.rules.
const LIMITS = {
    firstName: 100, lastName: 100, phone: 40, gender: 50, genderOther: 100,
    ethnicity: 200, country: 100, school: 200, major: 200, studyLevel: 100,
    graduationYear: 50, shirtSize: 10, dietary: 500, lookingFor: 50, track: 100,
    github: 300, linkedin: 300, devpost: 300, portfolio: 300,
    resumeFileName: 255, whyAttend: 2000,
};

let env;

// ---------- Helpers ----------

function as(name, { verified = true } = {}) {
    return env.authenticatedContext(name, {
        email: `${name}@example.com`,
        email_verified: verified,
    }).firestore();
}

const signedOut = () => env.unauthenticatedContext().firestore();
const application = (db, name) => doc(db, "applications", name);
const config = (db) => doc(db, "config/registration");

// Writes that skip the rules, for setting up a test
const seed = (action) => env.withSecurityRulesDisabled((context) => action(context.firestore()));
const setConfig = (data) => seed((db) => setDoc(config(db), { deadline: FUTURE, tracks: TRACKS, ...data }));

// Valid documents. Each failing test changes one thing about one of these.
function draft(changes) {
    return {
        email: "alice@example.com",
        status: "draft",
        decision: "pending",
        answers: BLANK_ANSWERS,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
        ...changes,
    };
}

function submission(changes) {
    return draft({ status: "submitted", answers: FULL_ANSWERS, submittedAt: serverTimestamp(), ...changes });
}

const create = (data) => setDoc(application(as("alice"), "alice"), data);
const update = (changes) => updateDoc(application(as("alice"), "alice"), { updatedAt: serverTimestamp(), ...changes });
const seedApplication = (data, name = "alice") => seed((db) => setDoc(application(db, name), data));

// ---------- Setup ----------

beforeAll(async () => {
    setLogLevel("silent"); // denied writes are expected here, so don't log them
    env = await initializeTestEnvironment({
        projectId: "demo-grizzhacks9",
        firestore: { rules: readFileSync(new URL("../firestore.rules", import.meta.url), "utf8") },
    });
});

beforeEach(async () => {
    await env.clearFirestore();
    await setConfig();
});

afterAll(() => env?.cleanup());

// ---------- Tests ----------

describe("scenarios", () => {
    test("1. signed-out user can't read or write any application", async () => {
        await seedApplication(draft());
        await assertFails(getDoc(application(signedOut(), "alice")));
        await assertFails(getDocs(collection(signedOut(), "applications")));
        await assertFails(updateDoc(application(signedOut(), "alice"), { updatedAt: serverTimestamp() }));
        await assertFails(setDoc(application(signedOut(), "new"), draft()));
        await assertFails(deleteDoc(application(signedOut(), "alice")));
    });

    test("2. Alice can't write to applications/bob", async () => {
        const bob = application(as("alice"), "bob");
        await assertFails(setDoc(bob, draft()));

        await seedApplication(draft(), "bob");
        await assertFails(updateDoc(bob, { updatedAt: serverTimestamp() }));
    });

    test("3. Alice can't read Bob's application", async () => {
        await seedApplication(draft({ email: "bob@example.com" }), "bob");
        await assertFails(getDoc(application(as("alice"), "bob")));
        await assertSucceeds(getDoc(application(as("bob"), "bob")));
    });

    test("4. can't create with decision: accepted", async () => {
        await assertFails(create(draft({ decision: "accepted" })));
    });

    test("5. can't change decision", async () => {
        await seedApplication(draft());
        await assertFails(update({ decision: "accepted" }));
        await assertFails(update({ decision: deleteField() }));
    });

    test("6. can't add an unknown field", async () => {
        await assertFails(create(draft({ admin: true })));
        await assertFails(create(draft({ answers: { ...BLANK_ANSWERS, extra: "x" } })));
    });

    test("7. email must match the signed-in account", async () => {
        await assertFails(create(draft({ email: "bob@example.com" })));
    });

    test("8. can't update after the deadline", async () => {
        await seedApplication(draft());
        await assertSucceeds(update({}));
        await setConfig({ deadline: PAST });
        await assertFails(update({}));
    });

    describe("9. can't submit without a required answer", () => {
        test.each(Object.keys(REQUIRED_ANSWERS))("%s", async (field) => {
            const missing = { ...FULL_ANSWERS };
            delete missing[field];
            await assertFails(create(submission({ answers: missing })));
            await assertFails(create(submission({ answers: { ...FULL_ANSWERS, [field]: BLANK_ANSWERS[field] } })));
        });
    });

    test("10. can't submit with a track that isn't in tracks", async () => {
        await assertFails(create(submission({ answers: { ...FULL_ANSWERS, track: "Underwater Basket Weaving" } })));
    });

    test("nobody can submit while the track list is empty", async () => {
        await setConfig({ tracks: [] });
        await assertFails(create(submission()));
        await assertSucceeds(create(draft()));
    });

    test("11. can send a complete, valid submission", async () => {
        await assertSucceeds(create(submission()));
    });

    test("12. can edit a submitted application before the deadline", async () => {
        await create(submission());
        await assertSucceeds(update({ answers: { ...FULL_ANSWERS, major: "Mathematics" } }));
    });

    test("13. can't delete your own application", async () => {
        await seedApplication(draft());
        await assertFails(deleteDoc(application(as("alice"), "alice")));
    });

    test("14. anyone can read config/registration", async () => {
        await assertSucceeds(getDoc(config(signedOut())));
        await assertSucceeds(getDoc(config(as("alice"))));
    });
});

describe("protected fields", () => {
    test("can't change email to another address", async () => {
        await seedApplication(draft());
        await assertFails(update({ email: "bob@example.com" }));
    });

    test.each(["decision", "createdAt"])("can't create without %s", async (field) => {
        const data = draft();
        delete data[field];
        await assertFails(create(data));
    });

    test("can't backdate submittedAt on a submitted application", async () => {
        await create(submission());
        await assertFails(update({ submittedAt: PAST }));
    });
});

describe("access", () => {
    test("can read your own application, even before it exists", async () => {
        await assertSucceeds(getDoc(application(as("alice"), "alice")));
    });

    test("can't list everyone's applications", async () => {
        await assertFails(getDocs(collection(as("alice"), "applications")));
    });

    test("can't save with an unverified email", async () => {
        const unverified = application(as("alice", { verified: false }), "alice");
        await assertFails(setDoc(unverified, draft()));
    });

    test("can't create after the deadline", async () => {
        await setConfig({ deadline: PAST });
        await assertFails(create(draft()));
    });

    test("registration is closed until the config exists", async () => {
        await seed((db) => deleteDoc(config(db)));
        await assertFails(create(draft()));
    });

    test("can't write config or other collections", async () => {
        await assertFails(setDoc(config(as("alice")), { deadline: FUTURE, tracks: TRACKS }));
        await assertFails(setDoc(doc(as("alice"), "other/thing"), { a: 1 }));
    });
});

describe("drafts", () => {
    test("can be blank or incomplete", async () => {
        await assertSucceeds(create(draft()));
        await assertSucceeds(update({ answers: {} }));
        await assertSucceeds(update({ answers: { ...BLANK_ANSWERS, firstName: "Alice" } }));
    });

    test("can be submitted, then turned back into a draft", async () => {
        await create(draft());
        await assertSucceeds(update({ status: "submitted", answers: FULL_ANSWERS, submittedAt: serverTimestamp() }));
        await assertSucceeds(update({ status: "draft", submittedAt: deleteField() }));
    });

    test("can't have submittedAt", async () => {
        await assertFails(create(draft({ submittedAt: serverTimestamp() })));
    });

    test("status must be draft or submitted", async () => {
        await assertFails(create(draft({ status: "done" })));
    });
});

describe("timestamps come from the server", () => {
    test("createdAt", async () => {
        await assertFails(create(draft({ createdAt: PAST })));
        await create(draft());
        await assertFails(update({ createdAt: serverTimestamp() }));
    });

    test("updatedAt", async () => {
        await assertFails(create(draft({ updatedAt: PAST })));
    });

    test("submittedAt", async () => {
        await assertFails(create(submission({ submittedAt: PAST })));
        const missing = submission();
        delete missing.submittedAt;
        await assertFails(create(missing));
    });
});

describe("answers", () => {
    test("must be a map", async () => {
        await assertFails(create(draft({ answers: "hello" })));
    });

    test("can't include email, which is a top-level field", async () => {
        await assertFails(create(draft({ answers: { ...BLANK_ANSWERS, email: "alice@example.com" } })));
    });

    test("must have the right types", async () => {
        await assertFails(create(draft({ answers: { ...BLANK_ANSWERS, age: "twenty" } })));
        await assertFails(create(draft({ answers: { ...BLANK_ANSWERS, firstName: 5 } })));
        await assertFails(create(draft({ answers: { ...BLANK_ANSWERS, agreeMarketing: "yes" } })));
    });

    test.each(
        Object.keys(REQUIRED_ANSWERS).filter((field) => typeof REQUIRED_ANSWERS[field] === "string"),
    )("%s can't be just spaces when submitting", async (field) => {
        await assertFails(create(submission({ answers: { ...FULL_ANSWERS, [field]: "   " } })));
    });

    test("age must be 18 to 120 to submit", async () => {
        await assertFails(create(submission({ answers: { ...FULL_ANSWERS, age: 17 } })));
        await assertFails(create(submission({ answers: { ...FULL_ANSWERS, age: 121 } })));
        await assertSucceeds(create(submission({ answers: { ...FULL_ANSWERS, age: 18 } })));
    });

    test.each(Object.entries(LIMITS))("%s is limited to %i characters", async (field, limit) => {
        await assertFails(create(draft({ answers: { ...BLANK_ANSWERS, [field]: "a".repeat(limit + 1) } })));
        await assertSucceeds(create(draft({ answers: { ...BLANK_ANSWERS, [field]: "é".repeat(limit) } })));
    });

    // Firestore caps how much work one rules check can do
    test("can submit with every answer at its limit", async () => {
        const answers = { ...FULL_ANSWERS };
        for (const [field, limit] of Object.entries(LIMITS)) {
            if (field !== "track") answers[field] = "é".repeat(limit);
        }
        await assertSucceeds(create(submission({ answers })));
    });

    test("the app sends exactly the fields the rules allow", () => {
        const source = readFileSync(new URL("../public/apps/register/scripts/application.js", import.meta.url), "utf8");
        const list = source.match(/const ANSWER_FIELDS = \[([^\]]*)\]/)[1];
        const fields = [...list.matchAll(/"(\w+)"/g)].map((match) => match[1]);
        expect(fields.sort()).toEqual(Object.keys(BLANK_ANSWERS).sort());
    });

    test("the form's maxlength attributes match the rules", () => {
        const html = readFileSync(new URL("../public/apps/register/index.html", import.meta.url), "utf8");
        const inputs = [...html.matchAll(/v-model\.trim="formData\.(\w+)" maxlength="(\d+)"/g)];
        expect(inputs).toHaveLength(15);
        for (const [, field, maxLength] of inputs) {
            expect(Number(maxLength), field).toBe(LIMITS[field]);
        }
    });
});
