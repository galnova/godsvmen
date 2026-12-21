(() => {
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  const escHtml = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const norm = (s) => String(s ?? "").trim().toLowerCase();

  const FILTER_BTN_CLASS = "btn btn-cta-outline";
  const BIO_BTN_CLASS = "btn btn-sm btn-cta-outline w-100";

  const isSwordsayersPage = () => window.location.pathname.includes("/swordsayers");

  // Paths in gvm.js are relative to the site root; GVM.url makes them full addresses.
  const url = (p) => (window.GVM?.url ? window.GVM.url(p) : p);
  const characters = () => window.GVM?.characters || [];
  const characterById = (id) => characters().find((c) => c.id === id);
  const bioUrl = (c) => (c?.page ? url(`characters/${c.id}.html`) : "");

  // ─── Shared helpers ────────────────────────────────────────────────────────

  // Rebuilds a filter bar: keeps its "All" button, adds one button per value,
  // and calls onPick(value) when a button is pressed.
  const buildFilters = (filtersEl, values, label, onPick) => {
    const allBtn = filtersEl.querySelector('[data-filter="all"]');
    filtersEl.replaceChildren(...(allBtn ? [allBtn] : []));
    for (const v of values) {
      const b = document.createElement("button");
      b.type = "button";
      b.className = FILTER_BTN_CLASS;
      b.dataset.filter = v;
      b.setAttribute("aria-pressed", "false");
      b.textContent = label(v);
      filtersEl.appendChild(b);
    }
    filtersEl.addEventListener("click", (e) => {
      const btn = e.target.closest("button[data-filter]");
      if (!btn) return;
      $$("button[data-filter]", filtersEl).forEach((b) => {
        b.classList.toggle("active", b === btn);
        b.setAttribute("aria-pressed", String(b === btn));
      });
      onPick(btn.dataset.filter || "all");
    });
  };

  // Opens an image in one of the page's lightbox modals.
  // The modal is opened from script, so Bootstrap doesn't know the trigger:
  // send keyboard focus back to it ourselves when the modal closes.
  const showImage = (modalEl, title, src, opener) => {
    if (!modalEl || typeof bootstrap === "undefined") return false;
    const img = modalEl.querySelector(".modal-body img");
    modalEl.querySelector(".modal-title").textContent = title;
    img.alt = title;
    img.src = src;
    if (opener) {
      modalEl.addEventListener("hidden.bs.modal", () => {
        if (opener.isConnected) opener.focus();
      }, { once: true });
    }
    bootstrap.Modal.getOrCreateInstance(modalEl).show();
    return true;
  };

  // One click handler for every image trigger on the site.
  const initImageModals = () => {
    document.addEventListener("click", (e) => {
      const card = e.target.closest("#galleryGrid [data-open], #castGrid [data-open]");
      if (card) {
        const modalEl = card.closest("#galleryGrid") ? $("#galleryModal") : ($("#castModal") || $("#bracketModal"));
        showImage(modalEl, card.dataset.title || "", card.dataset.img || "", card);
        return;
      }
      const bracket = e.target.closest(".bracket-open");
      if (bracket) {
        showImage($("#bracketModal"), bracket.dataset.title || "", bracket.dataset.img || "", bracket);
        return;
      }
      const world = e.target.closest(".world-open");
      if (world && showImage($("#worldModal"), world.querySelector("img")?.alt || "World Image", world.getAttribute("href") || "", world)) {
        e.preventDefault();
      }
    });
    // Drop the large image when a modal closes so it doesn't linger in memory.
    $$(".modal .modal-body img").forEach((img) => {
      img.closest(".modal").addEventListener("hidden.bs.modal", () => img.removeAttribute("src"));
    });
  };

  // ─── Page features ─────────────────────────────────────────────────────────

  const initFooter = () => {
    const yearEl = $("#year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    const backTop = $("#backToTop");
    if (!backTop) return;
    const onScroll = () => backTop.classList.toggle("d-none", window.scrollY < 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    backTop.addEventListener("click", (e) => {
      e.preventDefault();
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      // Move keyboard focus to the top too, so the next Tab starts at the header.
      $(".navbar-brand")?.focus({ preventScroll: true });
    });
  };

  const initGallery = () => {
    const filtersEl = $("#galleryFilters");
    const gridEl = $("#galleryGrid");
    const data = window.GVM?.gallery || [];
    if (!filtersEl || !gridEl || !data.length) return;

    // An entry's char may list several names, e.g. "Grandle, Ignis".
    const charsOf = (it) => String(it.char || "").split(",").map((c) => c.trim()).filter(Boolean);
    const GRID_COL = "col-12 col-sm-6 col-lg-4";

    // A featured entry gets its own centered row under "All", and joins the grid when filtered.
    const layoutFeatured = (col, ownRow) => {
      const card = col.querySelector("article");
      col.className = ownRow ? "col-12" : GRID_COL;
      if (!ownRow) { col.replaceChildren(card); return; }
      const row = document.createElement("div");
      row.className = "row justify-content-center";
      const inner = document.createElement("div");
      inner.className = "col-12 col-sm-8 col-md-6 col-lg-5";
      inner.appendChild(card);
      row.appendChild(inner);
      col.replaceChildren(row);
    };

    gridEl.replaceChildren();
    for (const it of data) {
      const col = document.createElement("div");
      col.className = GRID_COL;
      col.dataset.char = charsOf(it).map(norm).join("|");
      if (it.featured) col.dataset.featured = "1";
      const dir = url(`img/${it.charArtYear}/`);
      const hasExt = /\.[a-z0-9]+$/i.test(it.charArtName || "");
      const src = dir + it.charArtName + (hasExt ? "" : ".png");
      const thumb = it.charArtThumb ? dir + it.charArtThumb : src;
      const title = it.charArtTitle || it.charArtName || it.char || "Art";
      col.innerHTML = `
        <article class="card h-100 shadow-sm overflow-hidden">
          <button type="button" class="p-0 border-0 bg-transparent text-start" data-open="1"
                  data-img="${escHtml(src)}" data-title="${escHtml(title)}" aria-label="Open ${escHtml(title)} full size">
            <img src="${escHtml(thumb)}" class="img-fluid w-100" alt="" loading="lazy" decoding="async">
          </button>
          <div class="card-body text-center">
            <h3 class="h6 mb-0">${escHtml(title)}</h3>
          </div>
        </article>`;
      gridEl.appendChild(col);
    }

    const apply = (filterVal) => {
      const f = norm(filterVal);
      $$("[data-char]", gridEl).forEach((col) => {
        col.classList.toggle("d-none", !(f === "all" || col.dataset.char.split("|").includes(f)));
      });
      $$("[data-featured]", gridEl).forEach((col) => layoutFeatured(col, f === "all"));
    };

    const chars = [...new Set(data.flatMap(charsOf))].sort((a, b) => a.localeCompare(b));
    buildFilters(filtersEl, chars, (c) => c, apply);
    apply("all");
  };

  const initCast = () => {
    const filtersEl = $("#castFilters");
    const gridEl = $("#castGrid");
    if (!gridEl || gridEl.children.length) return;

    const roster = isSwordsayersPage();
    let data;
    if (roster) {
      // Swordsayers: the tournament roster, in its own order
      data = (window.GVM?.swordsayers?.roster || []).map(characterById).filter(Boolean);
    } else {
      // Story pages: characters whose stories list includes the grid's data-story
      const story = norm(gridEl.dataset.story);
      data = story ? characters().filter((c) => (c.stories || []).map(norm).includes(story)) : [];
    }
    if (!data.length) return;

    for (const it of data) {
      const col = document.createElement("div");
      col.className = "col-12 col-sm-6 col-lg-3";
      col.dataset.group = norm(it.filter);
      const title = it.fullname || it.name || "Fighter";
      // Swordsayers cards shorten "Heaven's Edge" to "HE" so the city fits on one line.
      const city = roster && it.cityname ? it.cityname.replace("Heaven's Edge", "HE") : it.cityname;
      const subtitle = [it.house, city].filter(Boolean).join(" • ");
      const stats = [["Job", it.job], ["Style", it.style], ["Weapon", it.weapon], ["Special", it.special], ["Personality", it.personality]]
        .filter(([, v]) => v)
        .map(([k, v]) => `<li><strong>${k}:</strong> ${escHtml(v)}</li>`)
        .join("");
      // Only the Swordsayers roster links to bio pages.
      const bio = roster && it.page
        ? `<div class="mt-3"><a class="${BIO_BTN_CLASS}" href="${escHtml(bioUrl(it))}">${escHtml(it.name)}'s Bio</a></div>`
        : "";
      const img = url(it.img);
      col.innerHTML = `
        <article class="card h-100 shadow-sm overflow-hidden">
          <button type="button" class="p-0 border-0 bg-transparent text-start" data-open="1"
                  data-img="${escHtml(img)}" data-title="${escHtml(title)}" aria-label="Open ${escHtml(title)} full size">
            <img src="${escHtml(img)}" class="img-fluid w-100" alt="" loading="lazy" decoding="async">
          </button>
          <div class="card-body">
            <h3 class="h5 mb-1">${escHtml(title)}</h3>
            ${subtitle ? `<p class="mb-2 text-muted small">${escHtml(subtitle)}</p>` : ""}
            <ul class="list-unstyled mb-0 small">${stats}</ul>
            ${bio}
          </div>
        </article>`;
      gridEl.appendChild(col);
    }

    // Filters are optional; story casts have none.
    if (filtersEl) {
      const groups = [...new Set(data.map((x) => (x.filter || "").trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
      buildFilters(filtersEl, groups, (g) => g.toUpperCase(), (filterVal) => {
        const f = norm(filterVal);
        $$("[data-group]", gridEl).forEach((col) => {
          col.classList.toggle("d-none", !(f === "all" || col.dataset.group.includes(f)));
        });
      });
    }
  };

  // The SWORDSAYERS header menu, built from GVM.swordsayers.menu into #swordsMegamenu.
  // The league that lists the current page starts open; on other pages, the first one.
  const initMegamenu = () => {
    const menuEl = $("#swordsMegamenu");
    const leagues = window.GVM?.swordsayers?.menu || [];
    if (!menuEl || !leagues.length) return;

    // Cloudflare Pages serves "x.html" as "x" and "dir/index.html" as "dir/", so compare without those.
    const bare = (u) => u.split(/[?#]/)[0].replace(/(\/index)?\.html$/, "").replace(/\/$/, "");
    const here = bare(window.location.href);
    const linksOf = (lg) => lg.links || (lg.rounds || []).flatMap((r) => r.links);
    const openIdx = Math.max(0, leagues.findIndex((lg) => linksOf(lg).some(([, p]) => bare(url(p)) === here)));
    const NUM = ["One", "Two", "Three", "Four", "Five", "Six"];
    const list = (links, cls) =>
      `<ul class="${cls}">${links.map(([text, p]) => `<li><a href="${escHtml(url(p))}">${escHtml(text)}</a></li>`).join("")}</ul>`;

    const items = leagues.map((lg, i) => {
      const n = NUM[i] || String(i + 1);
      const open = i === openIdx;
      const body = lg.rounds
        ? `<div class="row g-3">${lg.rounds.map((r) => `
            <div class="col-lg-3 col-12">
              <div class="col-megamenu">
                <h3 class="title">${escHtml(r.title)}</h3>
                ${list(r.links, "list-unstyled")}
              </div>
            </div>`).join("")}
          </div>`
        : `<div class="col-megamenu">${list(lg.links, "list-unstyled mb-0")}</div>`;
      return `
        <div class="accordion-item">
          <h2 class="accordion-header" id="flush-heading${n}">
            <button class="accordion-button${open ? "" : " collapsed"}" type="button" data-bs-toggle="collapse" data-bs-target="#flush-collapse${n}" aria-expanded="${open}" aria-controls="flush-collapse${n}">
              <span>${escHtml(lg.league)}</span>
            </button>
          </h2>
          <div id="flush-collapse${n}" class="accordion-collapse collapse${open ? " show" : ""}" aria-labelledby="flush-heading${n}" data-bs-parent="#accordionFlushExample">
            <div class="accordion-body">${body}</div>
          </div>
        </div>`;
    });
    menuEl.innerHTML = `<div class="accordion accordion-flush" id="accordionFlushExample">${items.join("")}</div>`;
  };

  // Character bio pages: <main data-character="id"> is filled from that character's
  // entry in GVM.characters (its page fields, plus the card fields for the profile).
  const initCharacterPage = () => {
    const mainEl = $("main[data-character]");
    if (!mainEl) return;
    const c = characterById(mainEl.dataset.character);
    const p = c?.page;
    if (!p) {
      mainEl.innerHTML = `<div class="char-hero py-4"><div class="container"><p class="bio-text">Character not found.</p></div></div>`;
      return;
    }
    const e = escHtml;
    const title = p.title || c.fullname || c.name;
    const people = (list) => list.map((x) => (x.id ? `<a href="${e(url(`characters/${x.id}.html`))}">${e(x.name)}</a>` : e(x.name))).join(", ");
    const rows = [
      ["House", c.house],
      ["Origin", c.cityname],
      ["Style", c.style],
      ["Weapon", c.weapon],
      ["Personality", c.personality],
    ].map(([k, v]) => `<li><strong>${k}</strong>${e(v)}</li>`);
    if (p.allies?.length) rows.push(`<li><strong>Ally</strong>${people(p.allies)}</li>`);
    if (p.rivals?.length) rows.push(`<li><strong>Rival</strong>${people(p.rivals)}</li>`);

    const s = p.stats || {};
    const stats = [["Strength", s.strength], ["Speed", s.speed], ["Intelligence", s.intelligence], ["Durability", s.durability], ["Special Ability", s.special]]
      .map(([k, v]) => `
                  <div class="stat-row"><span class="stat-label">${k}</span><span class="stat-pct" aria-hidden="true">${Number(v) || 0}%</span></div>
                  <div class="progress" role="progressbar" aria-label="${k}" aria-valuenow="${Number(v) || 0}" aria-valuemin="0" aria-valuemax="100"><div class="progress-bar"></div></div>`)
      .join("");

    // Moves: the regular moves in a grid; a finishing move (FM) gets a wider slot.
    const moves = (p.moves || []).map((m) => {
      const label = `${c.name}: ${m.title}`;
      const col = /^FM/i.test(m.title) ? "col-12 col-md-6" : "col-6 col-md-3";
      return `
            <div class="${col}">
              <button type="button" class="bracket-open p-0 border-0 bg-transparent w-100" data-img="${e(url(m.img))}" data-title="${e(label)}">
                <img src="${e(url(m.img))}" class="img-fluid w-100" alt="${e(label)}" loading="lazy" decoding="async">
              </button>
            </div>`;
    }).join("");
    const movesHtml = moves
      ? `
          <h2 class="h3 bio-heading mt-4">Moves</h2>
          <div class="row g-2 justify-content-center mt-1">${moves}
          </div>`
      : "";

    mainEl.innerHTML = `
  <div class="char-hero py-2 py-md-4">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-12 col-md-9 col-lg-7 d-flex flex-column">
          <h1 class="mb-0">${e(title)}</h1>
          <button type="button" class="bracket-open p-0 border-0 bg-transparent w-100" data-img="${e(url(p.match.img))}" data-title="${e(p.match.title)}">
            <img src="${e(url(p.match.img))}" class="img-fluid w-100" alt="${e(p.match.alt)}">
          </button>
          <div class="portfolio-info mb-2 mb-md-4">
            <h2>Profile</h2>
            <ul>${rows.join("")}</ul>
          </div>
          <h2 class="h3 bio-heading mt-2 mt-md-4">Introduction</h2>
          <p class="bio-text">${p.intro || ""}</p>
          <div class="card char">
            <div class="power-header">${e(title)}'s Power Level</div>
            <div class="row g-0">
              <div class="col-md-4 p-0">
                <button type="button" class="bracket-open p-0 border-0 bg-transparent w-100 h-100" data-img="${e(url(p.fullImg))}" data-title="${e(title)} Full">
                  <img src="${e(url(p.fullImg))}" class="char-img" alt="Full character illustration">
                </button>
              </div>
              <div class="col-md-8">
                <div class="card-body p-3">
                  <p class="char-desc">${e(p.desc)}</p>${stats}
                </div>
              </div>
            </div>
          </div>${movesHtml}
        </div>
      </div>
    </div>
  </div>`;
  };

  // Round-page quote cards: the caret button swaps the first and second half of the quote.
  const initCharToggle = () => {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".nuest");
      if (!btn) return;
      const card = btn.closest(".char_wrap") || btn.parentElement;
      const expand = card.classList.toggle("is-expanded");
      btn.setAttribute("aria-expanded", String(expand));
      btn.setAttribute("aria-label", expand ? "Show the start of the quote" : "Show the rest of the quote");
    });
  };

  const initContact = () => {
    const el = $("#site-contact");
    if (el && window.GVM?.contact) el.outerHTML = window.GVM.contact;
  };

  const boot = () => {
    initContact();
    initMegamenu();
    initCharacterPage();
    initFooter();
    initGallery();
    initCast();
    initImageModals();
    initCharToggle();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
