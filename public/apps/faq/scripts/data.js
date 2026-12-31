// All the content for the FAQ forum lives here.
// To add a question just add another object to THREADS.
//
// IMPORTANT!! dont change thread ids or reply ids (r1, r2...) once the site is live.
// votes get saved in the browser using those ids, so if u rename them peoples votes
// will either disappear or end up on the wrong post. adding new ones is fine

const USERS = {
  GrizzAdmin: {
    name: 'GrizzAdmin',
    role: 'admin',
    joined: 'Jan 2001',
    posts: 9001,
    location: 'Rochester, MI',
    sig: 'GrizzHacks Staff | Please read the stickies before posting!!'
  },
  xX_c0d3r_Xx: {
    name: 'xX_c0d3r_Xx',
    role: 'member',
    rank: 'Senior Member',
    joined: 'Mar 2002',
    posts: 1337,
    location: 'my basement',
    sig: 'There are 10 types of people: those who understand binary and those who don\'t'
  },
  sk8rgrl2003: {
    name: 'sk8rgrl2003',
    role: 'member',
    rank: 'Newbie',
    joined: 'Jun 2003',
    posts: 14,
    location: 'Detroit',
    sig: 'AIM: sk8rgrl2003 ~ leave a msg!! ~'
  },
  lan_party_dave: {
    name: 'lan_party_dave',
    role: 'member',
    rank: 'Member',
    joined: 'Nov 2001',
    posts: 486,
    location: 'Troy, MI',
    sig: 'Pentium 4 @ 2.4GHz | 512MB RAM | GeForce4 Ti 4200'
  },
  n00b_hax0r: {
    name: 'n00b_hax0r',
    role: 'member',
    rank: 'Newbie',
    joined: 'Sep 2003',
    posts: 9,
    location: '',
    sig: 'first post!!1!'
  },
  Neo_1999: {
    name: 'Neo_1999',
    role: 'member',
    rank: 'Member',
    joined: 'Apr 2002',
    posts: 101,
    location: 'the Matrix',
    sig: '"There is no spoon."'
  }
};

const CATEGORIES = [
  { id: 'general', name: 'General', desc: 'The basics. What is GrizzHacks anyway?' },
  { id: 'registration', name: 'Registration', desc: 'Signing up, eligibility, teams.' },
  { id: 'travel', name: 'Travel & Parking', desc: 'Getting to campus and where to park.' },
  { id: 'during', name: 'During the Event', desc: 'Food, sleeping, what to bring.' },
  { id: 'prizes', name: 'Prizes & Judging', desc: 'How projects get judged and what you can win.' }
];

// author = whoever asked the question, the answer is always from GrizzAdmin
// dates are 'YYYY-MM-DD HH:MM' (24h), app.js turns them into the old forum format
// replies get sorted by votes (highest first), the admin answer always stays on top
// quote: put the id of the post being quoted ('question', 'answer' or a reply id like 'r1')
// banned: true instead of author hides the username and shows the "Banned User" badge
// reports: how many times a reply was already reported (optional, default 0)
// modNote: little note from the admin under a reply (optional)
const THREADS = [
  // ---------- General ----------
  {
    id: 'what-is-grizzhacks',
    category: 'general',
    sticky: true,
    locked: true,
    title: 'What can I expect at GrizzHacks?',
    author: 'n00b_hax0r',
    views: 4821,
    date: '2003-09-14 21:07',
    votes: 12,
    question: 'first time hearing about this. what do u actually do there??',
    quick: '24 hours to build your project, plus events, games, and workshops.',
    answer: 'During the 24 hour event you will be free to develop your project the whole time, but if you need a ' +
      'break we will have events, games, and workshops for you to partake in.',
    answerDate: '2003-09-15 09:30',
    answerVotes: 48,
    edited: true,
    replies: [
      // necro post lol. modNote shows up under the post as a note from the admin
      { id: 'r5', author: 'lan_party_dave', date: '2026-11-21 03:14', votes: 27, text: 'bump. anyone still here?? GTA VI finally came out btw',
        modNote: 'Please don\'t bump 23 year old threads. -GrizzAdmin' }
    ]
  },
  {
    id: 'what-is-a-hackathon',
    category: 'general',
    sticky: false,
    locked: true,
    title: 'What is a hackathon?',
    author: 'sk8rgrl2003',
    views: 2164,
    date: '2003-09-20 18:32',
    votes: 9,
    question: 'is it like... illegal?',
    answer: 'A Hackathon is a 24 hour engineering event where developers, designers, and engineers build innovative ' +
      'software and hardware projects to compete for prizes.',
    answerDate: '2003-09-20 19:05',
    answerVotes: 31,
    edited: false,
    replies: []
  },
  {
    id: 'do-i-need-to-code',
    category: 'general',
    sticky: false,
    locked: true,
    title: 'What if I don\'t know how to code?',
    author: 'sk8rgrl2003',
    views: 1290,
    date: '2003-10-02 16:22',
    votes: 5,
    question: 'ok so i have literally never written a line of code. is GrizzHacks even for me?? ' +
      'i don\'t want to be the person slowing my team down :(',
    quick: 'That\'s okay! We\'ll have workshops and mentors to help you get started.',
    answer: 'That\'s okay! Everyone begins somewhere, and hackathons are a great place to learn and grow. We\'ll have ' +
      'workshops and mentors available to kickstart your journey, and you don\'t have to submit a project or ' +
      'present (even though it\'s highly encouraged).',
    answerDate: '2003-10-02 18:05',
    answerVotes: 21,
    edited: false,
    replies: [
      // banned: true -> no username shown, gets the "Banned User" badge instead
      { id: 'r1', banned: true, reports: 37, date: '2003-10-02 16:51', votes: -14, text: 'lol you\'ve never coded and you want to go to a HACKathon?? ' +
        'go watch a hello world tutorial first. you\'re gonna be dead weight for whatever team gets stuck with you' },
      { id: 'r2', author: 'Neo_1999', date: '2003-10-02 17:30', votes: 11, text: 'ignore this guy. everyone starts somewhere :)', quote: 'r1' }
    ]
  },
  {
    id: 'how-much-does-it-cost',
    category: 'general',
    sticky: false,
    locked: true,
    title: 'How much does it cost to attend?',
    author: 'lan_party_dave',
    views: 976,
    date: '2003-11-20 01:13',
    votes: 3,
    question: 'im broke. whats the damage?',
    quick: 'Nothing! It\'s free.',
    answer: 'There is no cost to attend. There is no registration fee, and all food provided is free. We don\'t cover ' +
      'travel or hotel costs.',
    answerDate: '2003-11-20 10:45',
    answerVotes: 17,
    edited: false,
    replies: []
  },
  {
    id: 'other-questions',
    category: 'general',
    sticky: false,
    locked: true,
    title: 'Other questions?',
    author: 'Neo_1999',
    views: 402,
    date: '2004-01-30 13:26',
    votes: 2,
    question: 'what if my question isnt on here',
    answer: 'You can email <a href="mailto:grizzhacks@oakland.edu">Grizzhacks@oakland.edu</a> with any other ' +
      'questions.',
    answerDate: '2004-01-30 14:02',
    answerVotes: 12,
    edited: false,
    replies: []
  },

  // duplicates (people who didnt read before posting lol)
  // duplicateOf = id of the real thread. the admin reply gets made automatically so no answer needed
  {
    id: 'cant-code',
    category: 'general',
    duplicateOf: 'do-i-need-to-code',
    sticky: false,
    locked: true,
    title: 'can i come if i cant code??',
    author: 'n00b_hax0r',
    views: 64,
    date: '2004-02-11 23:52',
    votes: -2,
    question: 'i dont know any code at all. can i still come?? sry if this was asked already',
    answerDate: '2004-02-12 08:15',
    answerVotes: 9,
    edited: false,
    replies: []
  },
  {
    id: 'wat-is-this',
    category: 'general',
    duplicateOf: 'what-is-grizzhacks',
    sticky: false,
    locked: true,
    title: 'wat is this',
    author: 'Neo_1999',
    views: 41,
    date: '2004-03-03 14:07',
    votes: 0,
    question: 'saw a poster in the hallway. wat is this, some kind of matrix thing?',
    answerDate: '2004-03-03 15:30',
    answerVotes: 6,
    edited: false,
    replies: []
  },

  // ---------- Registration ----------
  {
    id: 'how-do-i-register',
    category: 'registration',
    sticky: true,
    locked: true,
    title: 'How do I register?',
    author: 'Neo_1999',
    views: 3507,
    date: '2004-01-08 19:55',
    votes: 8,
    question: 'i clicked register up top and it says registration is closed??',
    quick: 'Use the Register for GrizzHacks app on the desktop.',
    answer: 'Close this window and open the <b>Register for GrizzHacks</b> app on the desktop, then follow the steps. ' +
      'The Register link at the top of this page is only for the forum.',
    answerDate: '2004-01-08 20:10',
    answerVotes: 35,
    edited: true,
    replies: []
  },
  {
    id: 'who-can-attend',
    category: 'registration',
    sticky: false,
    locked: true,
    title: 'Who can attend?',
    author: 'n00b_hax0r',
    views: 1544,
    date: '2004-01-12 23:41',
    votes: 4,
    question: 'do i have to go to OU? does my major matter??',
    quick: 'Students 18+ from any school or major, and anyone who graduated within the last year.',
    answer: 'Anyone who is 18+ and currently a student (school/major doesn\'t matter) or anyone who has graduated ' +
      'within the last year are free to apply. All participants must adhere to the ' +
      '<a href="https://static.mlh.io/docs/mlh-code-of-conduct.pdf" target="_blank" rel="noopener">MLH code of ' +
      'conduct</a>.',
    answerDate: '2004-01-13 11:20',
    answerVotes: 14,
    edited: false,
    replies: []
  },
  {
    id: 'teams',
    category: 'registration',
    sticky: false,
    locked: true,
    title: 'What if I don\'t have a team?',
    author: 'sk8rgrl2003',
    views: 1102,
    date: '2004-02-03 15:30',
    votes: 6,
    question: 'none of my friends can make it. can i still come??',
    quick: 'You can find a team on our discord, or compete by yourself.',
    answer: 'We will have a dedicated channel in the discord for group formation. You <i>are</i> allowed to compete ' +
      'by yourself but we encourage hacking with a team!',
    answerDate: '2004-02-03 17:42',
    answerVotes: 19,
    edited: false,
    replies: []
  },
  {
    id: 'team-size',
    category: 'registration',
    sticky: false,
    locked: true,
    title: 'How many people can be in a team?',
    author: 'lan_party_dave',
    views: 918,
    date: '2004-02-05 20:11',
    votes: 5,
    question: 'my whole LAN clan wants in. whats the max?',
    quick: '1-4 people.',
    answer: 'Each team may have 1-4 participants. If you don\'t have a team, you can participate solo or join a team ' +
      'looking for an extra member. There will be a dedicated channel in our discord for team formation.',
    answerDate: '2004-02-05 21:03',
    answerVotes: 18,
    edited: false,
    replies: []
  },
  {
    id: 'application-deadline',
    category: 'registration',
    sticky: false,
    locked: true,
    title: 'When is the application deadline?',
    author: 'xX_c0d3r_Xx',
    views: 1206,
    date: '2004-02-08 23:59',
    votes: 7,
    question: 'asking for a friend who procrastinates',
    quick: 'March 12th, or when all spots are filled.',
    answer: 'Applications will remain open until March 12th or until all available spots are filled. We review ' +
      'applications on a rolling basis so get yours in ASAP!',
    answerDate: '2004-02-09 09:12',
    answerVotes: 22,
    edited: false,
    replies: []
  },

  // ---------- Travel & Parking ----------
  {
    id: 'where-is-it',
    category: 'travel',
    sticky: true,
    locked: true,
    title: 'Where/When is GrizzHacks?',
    author: 'lan_party_dave',
    views: 2033,
    date: '2004-02-19 10:08',
    votes: 7,
    question: 'need the date + building so i can put it in my palm pilot',
    quick: 'March 13-14th, Engineering Center, Oakland University.',
    answer: 'March 13-14th at Oakland University\'s Engineering Center. There is free parking outside of the building ' +
      'or in a nearby parking garage.',
    answerDate: '2004-02-19 10:55',
    answerVotes: 29,
    edited: true,
    replies: []
  },
  {
    id: 'parking',
    category: 'travel',
    sticky: false,
    locked: true,
    title: 'Is there parking on campus?',
    author: 'xX_c0d3r_Xx',
    views: 845,
    date: '2004-02-25 08:44',
    votes: 2,
    question: 'driving in from off campus. where do i put my car?',
    answer: 'There is free parking outside of the Engineering Center or in a nearby parking garage.',
    answerDate: '2004-02-25 12:16',
    answerVotes: 13,
    edited: false,
    replies: []
  },
  {
    id: 'travel-reimbursement',
    category: 'travel',
    sticky: false,
    locked: true,
    title: 'Will there be travel reimbursements?',
    author: 'Neo_1999',
    views: 610,
    date: '2004-03-01 20:19',
    votes: 1,
    question: 'coming from out of town. do u guys help with gas or tickets?',
    answer: 'Unfortunately, we are unable to provide travel reimbursements at this time.',
    answerDate: '2004-03-02 09:05',
    answerVotes: 9,
    edited: false,
    replies: []
  },
  {
    id: 'where-do-i-park',
    category: 'travel',
    duplicateOf: 'parking',
    sticky: false,
    locked: true,
    title: 'where do i park my car??',
    author: 'n00b_hax0r',
    views: 88,
    date: '2004-03-08 07:58',
    votes: -1,
    question: 'title says it all. pls help',
    answerDate: '2004-03-08 09:20',
    answerVotes: 5,
    edited: false,
    replies: []
  },

  // ---------- During the Event ----------
  {
    id: 'what-to-bring',
    category: 'during',
    sticky: true,
    locked: true,
    title: 'What should I bring?',
    author: 'sk8rgrl2003',
    views: 2710,
    date: '2004-03-05 17:36',
    votes: 9,
    question: 'packing my bag rn, what do i need',
    quick: 'Laptop, charger, blanket, pillow, water bottle, and a power strip.',
    answer: 'Here is what we ' +
      'recommend:<ul><li>Laptop</li><li>Charger</li><li>Blanket</li><li>Pillow</li><li>Refillable water ' +
      'bottle</li><li>Power strip (we have some, but they run out quick)</li></ul>',
    answerDate: '2004-03-05 18:02',
    answerVotes: 41,
    edited: true,
    replies: []
  },
  {
    id: 'food',
    category: 'during',
    sticky: false,
    locked: true,
    title: 'Will food be provided?',
    author: 'lan_party_dave',
    views: 1888,
    date: '2004-03-10 12:00',
    votes: 14,
    question: 'or do i need to pack 24 hours of hot pockets',
    answer: 'We\'ve got you covered! We\'ll have four meals throughout the event with all dietary restrictions ' +
      'accounted for.',
    answerDate: '2004-03-10 12:30',
    answerVotes: 37,
    edited: false,
    replies: []
  },
  {
    id: 'fasting',
    category: 'during',
    sticky: false,
    locked: true,
    title: 'What if I\'m fasting during the event?',
    author: 'Neo_1999',
    views: 377,
    date: '2004-03-11 16:48',
    votes: 6,
    question: 'will i miss the meals?',
    quick: 'We\'ll hold your meals. Message a coordinator on discord or email us.',
    answer: 'We\'ve got you covered there too! We\'ll be saving meals until after sunset for those fasting during the ' +
      'day, and offering an early breakfast before the fasting period resumes. If you need your meal held, ' +
      'message one of the coordinators on discord or <a href="mailto:grizzhacks@oakland.edu">email us</a>!',
    answerDate: '2004-03-11 17:20',
    answerVotes: 19,
    edited: false,
    replies: []
  },
  {
    id: 'own-materials',
    category: 'during',
    sticky: false,
    locked: true,
    title: 'Can I bring my own materials?',
    author: 'lan_party_dave',
    views: 689,
    date: '2004-03-12 19:14',
    votes: 4,
    question: 'got a box of spare parts in the garage',
    quick: 'Yes, but say what you brought vs what you built.',
    answer: 'Yes, you can bring materials but you MUST be sure to specify what you brought vs what you built in your ' +
      'project submission.',
    answerDate: '2004-03-12 20:01',
    answerVotes: 15,
    edited: false,
    replies: []
  },
  {
    id: 'sleeping',
    category: 'during',
    sticky: false,
    locked: true,
    title: 'Can I sleep at the venue?',
    author: 'n00b_hax0r',
    views: 734,
    date: '2004-03-14 03:22',
    votes: 3,
    question: 'or do i have to stay up all 24 hours',
    quick: 'Yes, the quiet/sleeping room opens at 11 PM.',
    answer: 'Yes! We have a quiet/sleeping room that opens at 11 PM on Saturday. Bring a blanket and a pillow.',
    answerDate: '2004-03-14 11:40',
    answerVotes: 16,
    edited: false,
    replies: []
  },
  {
    id: 'dont-finish',
    category: 'during',
    sticky: false,
    locked: true,
    title: 'What if I don\'t finish?',
    author: 'sk8rgrl2003',
    views: 531,
    date: '2004-03-16 21:37',
    votes: 8,
    question: '24 hrs is not a lot of time :(',
    quick: 'Present what you have. You won\'t be marked down for it.',
    answer: 'You can present whatever you finish and explain what you would do if you had more time. We understand ' +
      'you can\'t get every feature added in 24 hours and won\'t mark you down for it.',
    answerDate: '2004-03-16 22:10',
    answerVotes: 23,
    edited: false,
    replies: []
  },

  // ---------- Prizes & Judging ----------
  {
    id: 'how-judging-works',
    category: 'prizes',
    sticky: true,
    locked: true,
    title: 'How does judging work?',
    author: 'xX_c0d3r_Xx',
    views: 1650,
    date: '2004-03-20 14:10',
    votes: 10,
    question: 'who picks the winners?',
    answer: 'After hacking is done, each team will present their project to a group of judges who will agree on ' +
      'winners.',
    answerDate: '2004-03-20 16:33',
    answerVotes: 33,
    edited: true,
    replies: []
  },
  {
    id: 'what-are-the-prizes',
    category: 'prizes',
    sticky: false,
    locked: true,
    title: 'How do prizes work?',
    author: 'Neo_1999',
    views: 2299,
    date: '2004-03-22 22:58',
    votes: 11,
    question: 'is there just 1 winner or what?',
    quick: 'Judges pick the winners, and there are multiple prizes to compete for.',
    answer: 'After hacking is done, each team will present their project to a group of judges who will agree on ' +
      'winners. There are multiple prizes that your project may be in contention for.',
    answerDate: '2004-03-23 09:15',
    answerVotes: 24,
    edited: false,
    replies: []
  },
  {
    id: 'old-projects',
    category: 'prizes',
    sticky: false,
    locked: true,
    title: 'Can I work on a project I started before the event?',
    author: 'lan_party_dave',
    views: 512,
    date: '2004-03-27 18:40',
    votes: -2,
    question: 'been working on something since last summer. can i submit it?',
    quick: 'No, but you can bring an idea.',
    answer: 'No. Your idea can be from before the event, but the project repository and all pertaining assets and ' +
      'code should be started after hacking begins (12:00 PM on March 13th) and finished before the deadline.',
    answerDate: '2004-03-27 19:12',
    answerVotes: 20,
    edited: false,
    replies: []
  }
];
