# SamerSledge-website
Official Website for my SamerSledge Co

Plain HTML, CSS and JavaScript. Nothing to install or build: open `index.html` in a browser.

## Where things are

| I want to change... | Edit |
| --- | --- |
| Colors and fonts | `css/style.css`, section 1 |
| Game cards (Home and Games) | the `GAMES` list in `js/games.js` |
| Croakfinity's page | `croakfinity.html`, pictures in `images/croakfinity/` |
| Menu, header, footer | `js/layout.js` |
| Social links | the `SOCIALS` list in `js/layout.js` |
| Text on a page | `index.html`, `games.html`, `about.html` |
| Logo and browser tab icon | `images/logo.svg` |
| Big S + hammer on the home page | `images/emblem.svg` |
| Home page galaxy | settings at the top of `js/galaxy.js` |

## Add a page

1. Copy `about.html` and rename it, e.g. `apps.html`.
2. Change its title, description and content.
3. Add it to the `PAGES` list in `js/layout.js`.

## Add a game

1. Put its pictures in a new folder, e.g. `images/my-game/`.
2. Copy `croakfinity.html`, rename it and change the text, pictures and trailer.
3. Add the game to the `GAMES` list in `js/games.js`.

## Put it online

On GitHub: **Settings > Pages > Deploy from a branch**, then pick `main` and `/ (root)`.
