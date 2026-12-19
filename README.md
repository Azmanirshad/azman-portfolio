# Azman Irshad: portfolio

One-page portfolio site. Plain HTML, CSS and JavaScript, no build step.

## Files
- `index.html`: the page content
- `css/style.css`: all styles, split into sections (Nav, Hero, About, Story, ...)
- `js/main.js`: tickers, departments, story word reveal, pinned skills cards, footer fill, copy email

## Run it
1. Open this folder in VS Code (File > Open Folder).
2. Install the **Live Server** extension (VS Code will suggest it).
3. Right-click `index.html` and choose **Open with Live Server**.

You can also just double-click `index.html` to open it in a browser.

Fonts (Anton, Manrope, JetBrains Mono) load from Google Fonts, so you need to be online for them.

## Adding a project
Departments live in `js/main.js` in the `depts` array. To file a project, add `{name, about, href}` to that department's list (see Build My PC under Tech and NexaOS under Business). Departments without one show "No projects filed yet". Case study pages live in `projects/`, share `css/project.css`, and keep their images in `img/<project>/`.
