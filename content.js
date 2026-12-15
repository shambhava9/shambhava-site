/* =====================================================================
   CONTENT FOR SHAMBHAVA.NET
   Everything you'd want to change lives in this file (and posts.js).

   Rules of thumb
   - Text goes between quotes: 'like this'. If your text contains an
     apostrophe, use straight double quotes instead: "it's fine".
   - Every item in a list ends with a comma.
   - In any text: *italic*, **bold**, [link text](https://example.com),
     \n for a line break, \n\n for a line break with a small gap.
   - Photos: put the image in the images/ folder, then write its path,
     for example  image: 'images/friends.jpg'.
     Leave it as '' (empty) to show the animated placeholder instead.
   - After editing, open index.html in your browser to check it.
   ===================================================================== */

const SITE = {

  /* ---------- Coming-soon mode ----------
     true:  visitors only see the front page (greeting, puzzle, name trivia)
            plus the note below. You still see everything at
            shambhava.net/#preview while you work.
     false: the full site is live. */
  comingSoon: true,
  comingSoonNote: { label: 'Coming soon', title: 'The rest is on its way', small: 'Research, CV, photos and a journal. Meanwhile, fix the puzzle.' },

  /* ---------- Hide sections ----------
     Anything listed here disappears from the page and the menu.
     Choose from: 'work', 'research', 'cv', 'life', 'photos', 'chess', 'design', 'journal', 'contact'
     Example: hidden: ['photos', 'design'],
     Note: hidden text is still readable in this file on GitHub, so leave
     anything truly private out of the repository altogether. */
  hidden: [],

  /* ---------- Your name ---------- */
  name: {
    full: 'Shambhava Sood',            // used in the nav and to bold you in author lists
    puzzle: 'SHAMBHAVA',               // the jigsaw on the front page (capital letters)
    // The name trivia card that pops up when the puzzle is solved.
    // It reads top to bottom: how it's written, how it's said, what it means.
    devanagari: 'शाम्भव',
    spelled: 'Shambhav(a)',            // letters in ( ) are shown faded and crossed out: silent
    ipa: '/ʃaːm.bʱəʋ/',
    soundsLike: 'The *a* at the end is silent, so it’s pronounced “sha-mbuff”.',
    meaning: 'My name is derived from *Shambhu*, an epithet of *Lord Shiva* in Hinduism. My mother chose it, and funnily enough, *Shambhu* is also the nickname I’ve gone by back home.',
  },

  /* ---------- Front page ---------- */
  hero: {
    intro: 'A fourth-year undergraduate student at the Institute of Science Tokyo, currently researching student-AI interactions.\n\nThough that’s hardly the complete picture. Think of this website as a convergence of my **A-side** and **B-side**: the professional and the personal, the pre- and post-9-to-5 versions of me. Explore various facets of my life and get to know “Shambhava” better.',
    professionalNote: { label: 'Professional', title: 'Research and CV', small: 'Papers, roles and links' },
    personalNote:     { label: 'Personal',     title: 'Life and photos', small: 'Chess, posters and writing' },
  },

  /* ---------- Work ---------- */
  work: {
    intro: "I'm a fourth-year undergraduate in Transdisciplinary Science and Engineering (Global Scientists and Engineers Program) at the Institute of Science Tokyo, and a member of Associate Professor Takumi Ohashi's lab. My research looks at how K–12 students learn languages with AI, and what that does to their motivation. I plan to continue to graduate school and an academic career.",
    headshot: '',                      // e.g. 'images/headshot.jpg'
    links: [
      { label: 'Google Scholar', url: 'https://scholar.google.com/' },
      { label: 'ORCID',          url: 'https://orcid.org/' },
      { label: 'LinkedIn',       url: 'https://www.linkedin.com/in/shambhava-sood' },
      { label: 'CV (PDF)',       url: 'files/cv.pdf' },
    ],
  },

  /* ---------- Research ---------- */
  research: {
    publications: [
      {
        title: 'Motivational Outcomes of AI-Mediated Language Learning among K–12 Students: A Scoping Review',
        authors: 'Shambhava Sood, Seiya Moro, Sota Takagi, Takumi Ohashi',
        venue: "ICA-SYMP 2027, King Mongkut's Institute of Technology Ladkrabang, Bangkok. Accepted; presenting January 2027.",
        links: [
          { label: 'Paper',                url: '#' },
          { label: 'Supplementary (OSF)',  url: 'https://osf.io/' },
        ],
      },
      /* To add a paper, copy everything from { to }, including the comma. */
    ],
    chart: {
      title: '164 of 1,092 records made it into the review',
      steps: [
        ['Records identified', 1092],
        ['Screened after removing duplicates', 1063],
        ['Full texts assessed', 255],
        ['Included', 164],
      ],
    },
    interests: [
      { title: 'Students and AI', text: 'How school-age learners experience chatbots and AI tutors in language classes.' },
      { title: 'Motivation',      text: 'Self-Determination Theory as a lens on autonomy, competence and relatedness when AI is in the room.' },
      { title: 'Overreliance',    text: 'Principles for student–AI interaction that keep the learner doing the thinking.' },
    ],
  },

  /* ---------- CV ----------
     Each line is  ['when', 'title', 'detail'].  Detail can be ''. */
  cv: {
    file: 'files/cv.pdf',
    education: [
      ['2023–2027', 'Institute of Science Tokyo', 'Bachelor’s program, Transdisciplinary Science and Engineering (GSEP). Expected March 2027. MEXT Scholar.'],
      ['2026–',     'Ohashi Lab',                 'Undergraduate researcher under Assoc. Prof. Takumi Ohashi.'],
    ],
    experience: [
      ['Current',   'Academic Writing Tutor',       'Science Tokyo Writing Center'],
      ['2026',      'Teaching Assistant',           'Science Tokyo'],
      ['Part-time', 'English immersion instructor', 'Programs for secondary school students in Japan'],
      ['2022–2023', 'Intern, ChessBase India',      'August 2022 to March 2023'],
    ],
    leadership: [
      ['Current', 'President, SAGE',        'Student association; organizes events such as Tokyo Orienteering'],
      ['Current', 'Vice President, S-TISA', ''],
    ],
    languages: [
      ['English',  'TOEFL iBT 116/120',     ''],
      ['Japanese', 'Studying for JLPT N3',  ''],
    ],
  },

  /* ---------- Life ---------- */
  life: {
    dialogue: [
      'Hey! This is the half of me that doesn’t fit on a CV.',
      'I play chess, design posters, write poems, and I’m learning Japanese and Spanish.',
      'Pick something from the menu below, or scroll on for photos.',
    ],
    /* The hobby menu. symbol is one or two characters shown in the box.
       link can jump to a section ('#chess', '#design', '#journal') or be ''. */
    hobbies: [
      { symbol: '♞',  name: 'Chess',    text: 'Interned at ChessBase India before university. Student Prize (学生賞) at the All-Japan Team Chess Championship 2026, Group A.', link: '#chess',   linkText: 'Play the board' },
      { symbol: '“',  name: 'Poetry',   text: 'I write poems. “Murk” became the case study for an essay on Roman Jakobson and New Criticism.',                         link: '#journal', linkText: 'Read the journal' },
      { symbol: 'Aa', name: 'Design',   text: 'Posters and visuals for SAGE events, built from photo collage, layered type and texture.',                              link: '#design',  linkText: 'See posters' },
      { symbol: 'あ', name: 'Japanese', text: 'Studying for JLPT N3, nine university credits in and plenty of self-study on top.',                                      link: '',         linkText: '' },
      { symbol: 'ñ',  name: 'Spanish',  text: 'Learning it on the side, one conversation at a time.',                                                                   link: '',         linkText: '' },
      { symbol: '¶',  name: 'Reading',  text: 'Books where human–computer interaction meets psychology and education.',                                                link: '',         linkText: '' },
    ],
  },

  /* ---------- Photos ----------
     Six slots, each a different shape, in this order:
     1 tall print, 2 wide flip-tiles, 3 arch, 4 rounded square, 5 wide capsule, 6 rounded square. */
  photos: [
    { image: '', caption: 'Friends' },
    { image: '', caption: 'SAGE events' },
    { image: '', caption: 'Travel' },
    { image: '', caption: 'Tokyo' },
    { image: '', caption: 'Campus' },
    { image: '', caption: 'Tournaments' },
  ],

  /* ---------- Chess ---------- */
  chess: {
    text: 'Chess has been the constant. Before university I spent seven months at ChessBase India, and in 2026 I won the Student Prize (学生賞) at the All-Japan Team Chess Championship, Group A.',
  },

  /* ---------- Design ---------- */
  design: {
    text: 'I design posters and visuals for SAGE events: photo collage, layered type and a lot of texture.',
    posters: [
      { image: '', caption: 'Tokyo Orienteering' },
      { image: '', caption: 'Next poster' },
    ],
    // The note under the text. It opens the portfolio viewer below.
    more: { title: 'See more posters' },
    // Everything shown in the portfolio viewer, in order. It loops round.
    // Put the files in /images and write e.g. image: 'images/poster-3.jpg'.
    // Empty image = striped placeholder. Remove the whole list to show just the posters above.
    gallery: [
      { image: '', caption: 'Tokyo Orienteering' },
      { image: '', caption: 'Next poster' },
      { image: '', caption: 'Poster three' },
      { image: '', caption: 'Poster four' },
    ],
  },

  /* ---------- Journal (the posts themselves live in posts.js) ---------- */
  journal: {
    intro: 'Thoughts, half-finished ideas and the occasional poem. One of them, “Murk”, became the case study for an essay arguing that Roman Jakobson’s poetic function underpins New Criticism.',
    readerIntro: 'Thoughts, half-finished ideas and the occasional poem.',
    postsOnFrontPage: 3,
  },

  /* ---------- Contact ---------- */
  contact: {
    work: [
      { label: 'Email',    value: 'work@shambhava.net', url: 'mailto:work@shambhava.net' },
      { label: 'LinkedIn', value: 'shambhava-sood',     url: 'https://www.linkedin.com/in/shambhava-sood' },
      { label: 'Scholar',  value: 'Google Scholar',     url: 'https://scholar.google.com/' },
    ],
    personal: [
      { label: 'Instagram', value: '@shambhava',       url: 'https://www.instagram.com/shambhava' },
      { label: 'Email',     value: 'hi@shambhava.net', url: 'mailto:hi@shambhava.net' },
    ],
    footer: '© 2026 Shambhava Sood, Tokyo',
  },
};
