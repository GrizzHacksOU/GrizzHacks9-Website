// ============================================================
//  GrizzHacks 9 - Event Schedule data
//  TENTATIVE: times and rooms may still change. This is the only
//  file that should need to change. It is public, so keep
//  staff-only items out of it (comments included).
//
//  Times are ISO 8601 with the Michigan UTC offset. Clocks spring
//  forward DURING the event, at 2 AM on Sunday, March 14:
//    before that: -05:00 (EST)    after that: -04:00 (EDT)
//  Everything is displayed in the event's time zone no matter
//  where the visitor is.
//
//  `end`, `host` and `description` are optional. Without an `end`,
//  only the start time is shown.
// ============================================================

window.SCHEDULE = {
    eventName: "GrizzHacks 9",
    timeZone: "America/Detroit",

    // Used by the countdown. The end is the hard deadline.
    hackingStarts: "2027-03-13T12:00:00-05:00",
    hackingEnds: "2027-03-14T12:30:00-04:00",

    // One entry per day of the event (YYYY-MM-DD, event time zone).
    // `startHour` / `endHour` set the visible range of the Day view.
    days: [
        { date: "2027-03-13", label: "Saturday", startHour: 9, endHour: 24 },
        { date: "2027-03-14", label: "Sunday", startHour: 0, endHour: 17 },
    ],

    // Colors for the Day view blocks and the legend.
    categories: {
        general: { label: "General", color: "#3a6ea5" },
        talk: { label: "Tech Talks", color: "#2e8b57" },
        food: { label: "Food", color: "#d2691e" },
        deadline: { label: "Deadlines", color: "#b22222" },
        activity: { label: "Activity", color: "#7b4fa0" },
    },

    events: [
        // ---- Saturday ----
        {
            id: "checkin", title: "Hacker Check-in", category: "general",
            start: "2027-03-13T10:00:00-05:00", end: "2027-03-13T11:00:00-05:00",
            location: "Atrium",
        },
        {
            id: "sponsor-expo", title: "Sponsor Expo", category: "activity",
            start: "2027-03-13T10:00:00-05:00", end: "2027-03-13T13:00:00-05:00",
            location: "Atrium",
        },
        {
            id: "opening", title: "Opening Ceremony", category: "general",
            start: "2027-03-13T11:00:00-05:00", end: "2027-03-13T11:30:00-05:00",
            location: "EC 116",
        },
        {
            id: "team-matching", title: "Team Matching", category: "activity",
            start: "2027-03-13T11:30:00-05:00", end: "2027-03-13T12:00:00-05:00",
            location: "EC 116",
        },
        {
            id: "hacking-begins", title: "Hacking Begins", category: "deadline",
            start: "2027-03-13T12:00:00-05:00",
            location: "EC 116",
        },
        {
            id: "hardware-table", title: "Hardware Table Opens", category: "general",
            start: "2027-03-13T12:30:00-05:00",
            location: "EC 116",
        },
        {
            id: "sat-lunch", title: "Lunch", category: "food",
            start: "2027-03-13T13:00:00-05:00", end: "2027-03-13T14:00:00-05:00",
            location: "Atrium",
        },
        {
            id: "tech-talk-1", title: "Tech Talk", category: "talk",
            start: "2027-03-13T13:30:00-05:00", end: "2027-03-13T14:00:00-05:00",
            location: "EC 254",
            description: "Topic TBA.",
        },
        {
            id: "tech-talk-2", title: "Tech Talk", category: "talk",
            start: "2027-03-13T14:00:00-05:00", end: "2027-03-13T14:30:00-05:00",
            location: "EC 254",
            description: "Topic TBA.",
        },
        {
            id: "tech-talk-3", title: "Tech Talk", category: "talk",
            start: "2027-03-13T14:30:00-05:00", end: "2027-03-13T15:00:00-05:00",
            location: "EC 254",
            description: "Topic TBA.",
        },
        {
            id: "tech-talk-4", title: "Tech Talk", category: "talk",
            start: "2027-03-13T15:00:00-05:00", end: "2027-03-13T15:30:00-05:00",
            location: "EC 254",
            description: "Topic TBA.",
        },
        {
            id: "tech-talk-5", title: "Tech Talk / Workshop", category: "talk",
            start: "2027-03-13T15:30:00-05:00", end: "2027-03-13T16:00:00-05:00",
            location: "EC 254",
            description: "Topic TBA.",
        },
        {
            id: "tech-talk-6", title: "Tech Talk / Workshop", category: "talk",
            start: "2027-03-13T16:00:00-05:00", end: "2027-03-13T16:30:00-05:00",
            location: "EC 254",
            description: "Topic TBA.",
        },
        {
            id: "tech-talk-7", title: "Tech Talk / Workshop", category: "talk",
            start: "2027-03-13T16:30:00-05:00", end: "2027-03-13T17:00:00-05:00",
            location: "EC 254",
            description: "Topic TBA.",
        },
        {
            id: "dinner", title: "Dinner", category: "food",
            start: "2027-03-13T18:00:00-05:00", end: "2027-03-13T19:00:00-05:00",
            location: "Atrium",
        },
        {
            id: "video-games", title: "Video Games with Gerard", category: "activity",
            start: "2027-03-13T19:00:00-05:00", end: "2027-03-13T21:00:00-05:00",
            location: "EC 281",
        },
        {
            id: "karaoke", title: "Karaoke (tentative)", category: "activity",
            start: "2027-03-13T21:00:00-05:00", end: "2027-03-13T23:00:00-05:00",
            location: "EC 281",
        },
        {
            id: "quiet-room", title: "Quiet/Sleeping Room Opens", category: "general",
            start: "2027-03-13T23:00:00-05:00",
            location: "EC 279",
        },
        // ---- Sunday (midnight onward) ----
        {
            id: "devpost-due", title: "Devpost Submissions Due", category: "deadline",
            start: "2027-03-14T00:00:00-05:00",
            location: "Devpost",
        },
        {
            id: "trivia", title: "Trivia", category: "activity",
            start: "2027-03-14T00:00:00-05:00",
            location: "EC 116",
        },
        {
            id: "bingo", title: "Bingo", category: "activity",
            start: "2027-03-14T01:00:00-05:00",
            location: "EC 116",
        },
        {
            id: "breakfast", title: "Breakfast", category: "food",
            start: "2027-03-14T08:00:00-04:00", end: "2027-03-14T09:00:00-04:00",
            location: "Outside EC 116",
        },
        {
            id: "soft-deadline", title: "Hacking Ends (soft deadline)", category: "deadline",
            start: "2027-03-14T12:00:00-04:00",
            location: "",
        },
        {
            id: "hard-deadline", title: "Hacking Ends (hard deadline)", category: "deadline",
            start: "2027-03-14T12:30:00-04:00",
            location: "",
        },
        {
            id: "judging", title: "Demos & Judging", category: "general",
            start: "2027-03-14T12:30:00-04:00", end: "2027-03-14T14:00:00-04:00",
            location: "EC 116",
        },
        {
            id: "sun-lunch", title: "Lunch", category: "food",
            start: "2027-03-14T14:00:00-04:00", end: "2027-03-14T15:00:00-04:00",
            location: "Outside EC 116",
        },
        {
            id: "closing", title: "Closing Ceremony", category: "general",
            start: "2027-03-14T15:00:00-04:00", end: "2027-03-14T15:30:00-04:00",
            location: "EC 116",
        },
    ],
};
