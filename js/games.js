// The list of games. Add, edit or remove games here.
//   image: optional, e.g. "images/my-game/cover.webp" (blank = striped sun artwork)
//   link:  optional, e.g. the game's own page, Steam or itch.io (blank = no button)

const GAMES = [
  {
    title: "Croakfinity: Chalice Depths",
    status: "Coming soon to Steam",
    description: "A mystery dungeon roguelike featuring the frog-kin. Brave the Chalice Depths, fight unique monsters, and find out what is making them act so strangely.",
    image: "images/croakfinity/cover.webp",
    link: "croakfinity.html",
  },
];

function gameCard(game) {
  const cover = game.image
    ? `<img src="${game.image}" alt="${game.title}">`
    : `<div class="sun"></div>`;
  const button = game.link
    ? `<a class="button" href="${game.link}">See the game</a>`
    : "";

  return `
    <article class="game">
      <div class="game-cover">${cover}</div>
      <div class="game-info">
        <p class="game-status">${game.status}</p>
        <h3>${game.title}</h3>
        <p>${game.description}</p>
        ${button}
      </div>
    </article>`;
}

// Fills <div id="games"></div>. Add data-limit="1" to show only the first game.
const gamesBox = document.getElementById("games");
const limit = Number(gamesBox.dataset.limit) || GAMES.length;
gamesBox.innerHTML = GAMES.slice(0, limit).map(gameCard).join("");
