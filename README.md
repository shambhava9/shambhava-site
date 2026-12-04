# shambhava.net

My personal site: research and CV on one side, life, photos and a journal on the other.

## What's in this folder

| File or folder | What it is | Edit it? |
|---|---|---|
| `content.js` | All the words, links and photo paths on the site | **Yes** |
| `posts.js` | Journal posts | **Yes** |
| `images/` | Photos for the site and for posts | Add files here |
| `files/` | Your CV (`cv.pdf`) | Add files here |
| `index.html` | The page's skeleton | Rarely |
| `assets/style.css` | Colours, fonts, layout | Rarely |
| `assets/site.js` | Animations and behaviour | No |

## Everyday edits

**Change any text or link:** open `content.js`, find the section (they're labelled), and change the words between the quotes.

**Add a photo:**
1. Put the image in `images/`, e.g. `images/friends.jpg`.
2. In `content.js`, set the slot's `image`, e.g. `image: 'images/friends.jpg'`.
   An empty `image: ''` shows the animated placeholder. A misspelled path also falls back to the placeholder, so nothing breaks.

**Add your CV:** save it as `files/cv.pdf`.

**Write a journal post:** open `posts.js`, copy one whole post block from `{` to `},` and paste it at the top of the list. Change the `slug`, `date`, `title`, `tags`, `summary` and `body`.
In the body:

```
Leave an empty line between paragraphs.

**bold**  *italic*  [a link](https://example.com)

## A heading

> A quote or a poem
> keeps its line breaks

![Caption under the picture](images/photo.jpg)
```

Each post gets its own shareable link: `shambhava.net/#post-your-slug`.

**Add a paper:** in `content.js` under `research.publications`, copy one `{ ... },` block and edit it. Your name is bolded in the author list automatically.

## Checking your changes

Double-click `index.html` to open it in your browser. If you made a typo in `content.js` or `posts.js`, a red message appears at the bottom saying which file to look at. It's almost always a missing comma, quote or backtick near the last thing you edited.

## Useful links

- Professional side: `shambhava.net/#work`
- Personal side: `shambhava.net/#life`
- All journal posts: `shambhava.net/#blog`

## Publishing (GitHub Pages)

Upload the whole folder to the repository, keeping the folder structure. After that, any file you change on GitHub goes live within about a minute.
