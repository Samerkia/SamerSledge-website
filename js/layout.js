// The header and footer shared by every page.
// To add a page: create the .html file, then add one line to PAGES.

const PAGES = [
  { name: "Home", file: "index.html" },
  { name: "Games", file: "games.html" },
  { name: "About", file: "about.html" },
];

// The links in the footer. To add one, copy a line and change the name and link.
const SOCIALS = [
  { name: "YouTube", link: "https://www.youtube.com/@samerkia" },
  { name: "GitHub", link: "https://github.com/Samerkia" },
  { name: "Instagram", link: "https://www.instagram.com/samersledgedev" },
  // { name: "X", link: "https://x.com/YOUR-NAME" },
];

const currentFile = location.pathname.split("/").pop() || "index.html";

const navLinks = PAGES.map((page) => {
  const current = page.file === currentFile ? 'aria-current="page"' : "";
  return `<a href="${page.file}" ${current}>${page.name}</a>`;
}).join("");

const socialLinks = SOCIALS.map((social) => `<a href="${social.link}">${social.name}</a>`).join("");

document.getElementById("site-header").innerHTML = `
  <a class="logo" href="index.html">
    <img src="images/logo.svg" alt="">SamerSledge
  </a>
  <nav aria-label="Main">${navLinks}</nav>
`;

document.getElementById("site-footer").innerHTML = `
  <span>&copy; ${new Date().getFullYear()} SamerSledge</span>
  <div class="socials">${socialLinks}</div>
`;
