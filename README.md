# mahinxas.github.io

My personal website. It is plain HTML and CSS, with one small JavaScript file for the test grid. There is nothing to install and no build step.

## Look at it on your own computer

1. Open a terminal in this folder.
2. Run `python3 -m http.server 8000`.
3. Open <http://localhost:8000> in a browser. Press Ctrl and C in the terminal to stop.

## Where things are

| File | What it is |
|---|---|
| `index.html` | The home page: who I am, and one piece of evidence |
| `projects.html` | The list of all projects |
| `projects/` | One page for each main project |
| `about.html` | My story, skills, studies and languages |
| `contact.html` | What I am looking for, and my email |
| `css/style.css` | All colours, fonts and layout. The colours are at the top. |
| `js/grid.js` | Opens and closes the rows of the test grid on the Local AI Lab page |
| `assets/` | The icon and the picture shown when someone shares a link |
| `fonts/` | The two typefaces and their free licences |
| `404.html` | Shown when an address does not exist |

## Change some text

Open the HTML file in an editor, change the words between the tags, save, and refresh the browser. If you change a number, check it against its source first.

## Add the CV

1. Make a web version of the CV that has no private contact details in it, only the email address.
2. Save it as `assets/cv.pdf`.
3. In `css/style.css`, find `CV LINK SWITCH` and delete the line under it. The link then appears on every page.

## Change the photo

1. Make a square WebP picture, about 700 pixels wide, with a transparent background and the location data removed.
2. Save it as `assets/photo.webp` in place of the old one.

## Add a project

1. Copy a file in `projects/` and give it a new name.
2. Change the title, the description, the three web addresses in the `<head>`, and the text.
3. Copy one `<article>` in `projects.html` and change its text and links.
4. Point the "Next project" link of the page before it to the new page.
5. Add the new address to `sitemap.xml`.

## Add a notes page later

Copy `projects/fairprompt.html` to `notes.html` in the main folder, change `../` to nothing in its links, and add a Notes link to the menu on each page.

## Publish

1. On GitHub, create a public repository named `mahinxas.github.io`.
2. Put everything from this folder in it, with `index.html` at the top level.
3. In the repository, open Settings, then Pages. Under "Build and deployment", choose "Deploy from a branch", then `main` and `/ (root)`.
4. Wait a few minutes and open <https://mahinxas.github.io>.
