// The site menu, used by every page. Edit the lists below to add, remove or rename links.
// Paths start from the site's main folder (public_html), e.g. "grand/" or "swordsayers/rounds/finals.html".
//
// Each page needs these two lines where the menu goes, with the right number of ../ for its folder:
//   <header class="sticky-top gvm-header" id="header"></header>
//   <script src="../js/nav.js"></script>
(() => {
  // ─── Links ─────────────────────────────────────────────────────────────────

  // The Stories dropdown.
  const STORIES = [
    ["Grand", "grand/"],
    ["Asunder", "asunder/"],
    ["Swordsayers", "swordsayers/"]
  ];

  // The SWORDSAYERS megamenu, shown on tournament pages only.
  const R = "swordsayers/rounds/";
  const LEAGUES = [
    { name: "Sever League", columns: [
      { title: "BOUND 16", links: [
        ["First Rounds", R + "sever.html"],
        ["Grandle V. Robe Knight", R + "1/1.html"],
        ["Pond V. Delila Gida", R + "1/2.html"],
        ["Volcanis V. Shana", R + "1/3.html"],
        ["Sparrow V. Kendo", R + "1/4.html"],
        ["Flower V. Mac Knight", R + "1/5.html"],
        ["Lit V. Lunar Knight", R + "1/6.html"],
        ["Yosh Direside V. Mouse", R + "1/7.html"],
        ["Seth Gate V. Franker", R + "1/8.html"]
      ] },
      { title: "ARDENT 8", links: [
        ["Second Rounds", R + "sever2.html"],
        ["Grandle V. Pond", R + "1/1a.html"],
        ["Shana V. The Ripper", R + "1/2a.html"],
        ["Flower V. Lunar Knight", R + "1/3a.html"],
        ["Yosh V. Seth", R + "1/4a.html"]
      ] },
      { title: "BRAVE 4", links: [
        ["Third Rounds", R + "sever3.html"],
        ["Grandle V. The Ripper", R + "1/1b.html"],
        ["Yosh V. Flower", R + "1/2b.html"]
      ] },
      { title: "SEVER FINALS", links: [
        ["Fourth Rounds", R + "sever4.html"],
        ["Grandle V. Flower", R + "sever4.html"]
      ] }
    ] },
    { name: "Rigor League", columns: [
      { title: "BOUND 16", links: [
        ["First Rounds", R + "rigor.html"],
        ["Ignis V. Stormheart", R + "2/1.html"],
        ["Demoni V. Tyree Toth", R + "2/2.html"],
        ["Quint V. Bruno Moon", R + "2/3.html"],
        ["Bastion V. Fara", R + "2/4.html"],
        ["Samson V. Voorhies", R + "2/5.html"],
        ["Eln-Delila V. Tesha", R + "2/6.html"],
        ["Sordin V. Christopher", R + "2/7.html"],
        ["Lars V. Maxither", R + "2/8.html"]
      ] },
      { title: "ARDENT 8", links: [
        ["Second Rounds", R + "rigor2.html"],
        ["Ignis V. Demoni", R + "2/1a.html"],
        ["Bastion V. Bruno", R + "2/2a.html"],
        ["Samson V. Delila", R + "2/3a.html"],
        ["Chris V. Maxither", R + "2/4a.html"]
      ] },
      { title: "BRAVE 4", links: [
        ["Third Rounds", R + "rigor3.html"],
        ["Ignis V. Bruno", R + "2/1b.html"],
        ["Maxi V. Eln Delila", R + "2/2b.html"]
      ] },
      { title: "RIGOR FINALS", links: [
        ["Fourth Rounds", R + "rigor4.html"],
        ["Ignis V. Maxither", R + "rigor4.html"]
      ] }
    ] },
    { name: "Final Match", columns: [
      { links: [["Grandle V. Ignis", R + "finals.html"]] }
    ] }
  ];

  // ─── Where are we? ─────────────────────────────────────────────────────────

  const header = document.getElementById("header");
  if (!header) return;

  // This file is in js/, so the main folder is one level up. Works from any page depth.
  const root = new URL("../", document.currentScript.src);
  const url = (path) => new URL(path, root).href;
  // Cloudflare serves "x.html" as "x" and "dir/index.html" as "dir/", so compare without those endings.
  const bare = (path) => path.replace(/(^|\/)index(\.html)?$/, "$1").replace(/\.html$/, "").replace(/\/$/, "");
  // Current page from the main folder: "" is the home page, "grand" is Grand.
  const page = bare(window.location.pathname.slice(root.pathname.length));
  const isPage = (path) => page === bare(path);
  const isUnder = (path) => isPage(path) || page.startsWith(`${bare(path)}/`);
  const inTournament = isUnder("swordsayers/");

  // ─── Markup ────────────────────────────────────────────────────────────────

  const navLink = (label, href, current) => `
    <li class="nav-item">
      <a class="nav-link${current ? " active" : ""}"${current ? ' aria-current="page"' : ""} href="${href}">${label}</a>
    </li>`;

  const storyLink = ([label, path]) => {
    const active = isUnder(path);
    const current = isPage(path) ? "page" : "true";
    return `<li><a class="dropdown-item${active ? " active" : ""}"${active ? ` aria-current="${current}"` : ""} href="${url(path)}">${label}</a></li>`;
  };

  const storyOpen = !inTournament && STORIES.some(([, path]) => isUnder(path));
  const stories = `
    <li class="nav-item dropdown">
      <button class="nav-link dropdown-toggle${storyOpen ? " active" : ""}" type="button" id="storiesDropdown" data-bs-toggle="dropdown" aria-expanded="false">
        Stories
      </button>
      <ul class="dropdown-menu dropdown-menu-end" aria-labelledby="storiesDropdown">
        ${STORIES.map(storyLink).join("")}
      </ul>
    </li>`;

  const column = ({ title, links }) => `
    <div class="col-megamenu">
      ${title ? `<h3 class="title">${title}</h3>` : ""}
      <ul class="list-unstyled${title ? "" : " mb-0"}">
        ${links.map(([label, path]) => `<li><a href="${url(path)}">${label}</a></li>`).join("")}
      </ul>
    </div>`;

  // The megamenu starts open on the league this page belongs to, or the first one.
  const openLeague = Math.max(0, LEAGUES.findIndex(({ columns }) => columns.some(({ links }) => links.some(([, path]) => isPage(path)))));

  const league = ({ name, columns }, i) => {
    const open = i === openLeague;
    const body = columns.length > 1
      ? `<div class="row g-3">${columns.map((c) => `<div class="col-lg-3 col-12">${column(c)}</div>`).join("")}</div>`
      : column(columns[0]);
    return `
      <div class="accordion-item">
        <h2 class="accordion-header" id="leagueHeading${i}">
          <button class="accordion-button${open ? "" : " collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#leagueCollapse${i}" aria-expanded="${open}" aria-controls="leagueCollapse${i}">
            <span>${name}</span>
          </button>
        </h2>
        <div id="leagueCollapse${i}" class="accordion-collapse collapse${open ? " show" : ""}" aria-labelledby="leagueHeading${i}" data-bs-parent="#leagueAccordion">
          <div class="accordion-body">${body}</div>
        </div>
      </div>`;
  };

  const megamenu = () => `
    <li class="nav-item dropdown" id="megamenuParent">
      <button class="nav-link dropdown-toggle active" type="button" id="tournDropdown" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" aria-current="page">
        SWORDSAYERS
      </button>
      <div class="dropdown-menu megamenu" id="swordsMegamenu" aria-labelledby="tournDropdown">
        <div class="accordion accordion-flush" id="leagueAccordion">
          ${LEAGUES.map(league).join("")}
        </div>
      </div>
    </li>`;

  header.innerHTML = `
    <nav class="navbar navbar-expand-lg" aria-label="Main">
      <div class="container">
        <a class="navbar-brand d-flex align-items-center gap-2" href="${url(inTournament ? "swordsayers/index.html" : "index.html")}" aria-label="Gods V. Men Home">
          <img src="${url("img/gvm-logo-long.png")}" alt="GVM logo" class="gvm-logo">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#gvmNav" aria-controls="gvmNav" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="gvmNav">
          <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-2">
            ${navLink("Greyvoth", "https://greyvoth.com")}
            ${navLink("GVM", url("index.html"), page === "")}
            ${stories}
            ${inTournament ? megamenu() : ""}
            ${navLink("Contact", "#contact")}
          </ul>
        </div>
      </div>
    </nav>`;
})();
