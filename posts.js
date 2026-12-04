/* =====================================================================
   JOURNAL POSTS
   To add a post: copy one whole block from {  to  }, (including the
   comma at the end), paste it at the top of the list, and edit it.
   Posts are sorted by date automatically, newest first.

   slug     short name used in the post's link: shambhava.net/#post-slug
            (lowercase letters, numbers and dashes only; must be unique)
   date     'YYYY-MM' or 'YYYY-MM-DD'
   tags     words used for the filter buttons in the journal
   summary  one line shown in lists
   cover    optional picture at the top: 'images/my-photo.jpg' or ''
   draft    optional: add  draft: true,  to hide a post until it's ready
   body     the post itself, between the two backticks ` `

   Writing the body
   - Leave an empty line between paragraphs.
   - A single line break stays a line break (handy for poems).
   - **bold**   *italic*   [link text](https://example.com)
   - ## A heading
   - > A quote or a poem (start each line with > )
   - ![Caption under the picture](images/photo.jpg)
   ===================================================================== */

const POSTS = [

  {
    slug: 'chatbot',
    date: '2026-11',
    title: 'What a chatbot can’t give a twelve-year-old',
    tags: ['research', 'AI'],
    summary: 'Notes from a scoping review on motivation and AI in language classes.',
    cover: '',
    body: `
Most of the studies in our scoping review report that students felt more motivated after learning with AI. That is good news, and it is also the easiest thing to measure.

What the studies rarely ask is where that motivation comes from. A chatbot can make practice feel less embarrassing and always available. It is much harder for it to give a student the feeling that someone noticed their progress.

That gap is where I want to go next: which parts of motivation AI can support on its own, and which still need a teacher in the room.
`,
  },

  {
    slug: 'endgames',
    date: '2026-10',
    title: 'Endgames and editing',
    tags: ['chess', 'writing'],
    summary: 'Why the last ten moves of a game feel like the last draft of a poem.',
    cover: '',
    body: `
In an endgame there are fewer pieces and every move matters more. Editing a poem feels the same: by the last draft there are only a few words left to move, and each one changes the whole thing.

Both reward patience over inspiration. The good move is usually the quiet one you almost skipped.
`,
  },

  {
    slug: 'japanese',
    date: '2026-09',
    title: 'Learning Japanese the slow way',
    tags: ['languages'],
    summary: 'Textbooks, immersion and not rushing N3.',
    cover: '',
    body: `
I have nine university credits of Japanese and a lot of self-study on top. The trick so far has been doing a little every day rather than a lot on weekends.

Next up is the **JLPT N3**. The goal is not the certificate, it is reading a menu without guessing.
`,
  },

  {
    slug: 'poster',
    date: '2026-08',
    title: 'How I make an event poster',
    tags: ['design'],
    summary: 'Photo collage, layered type and a lot of texture, for SAGE events.',
    cover: '',
    body: `
Every SAGE poster starts with one photo that feels like the event, then type that sits on top of it rather than beside it.

For Tokyo Orienteering I layered a metro map behind the title, set the date big enough to read from across a hallway, and put the QR code where a thumb would find it.

Texture does the rest. A flat poster looks printed by a machine; a little grain makes it look made by a person.
`,
  },

];
