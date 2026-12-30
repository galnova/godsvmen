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

  // ─── Image popup ───────────────────────────────────────────────────────────

  // One popup for every clickable image on the site, built here so pages don't need their own copy.
  // A trigger is any of these; the large image comes from data-img (or a link's href)
  // and the title from data-title (or the image's alt text).
  const IMAGE_TRIGGERS = ".bracket-open, .world-open, #galleryGrid [data-open], #castGrid [data-open]";

  const buildImageModal = () => {
    const el = document.createElement("div");
    el.className = "modal fade";
    el.id = "imageModal";
    el.tabIndex = -1;
    el.setAttribute("aria-labelledby", "imageModalTitle");
    el.setAttribute("aria-hidden", "true");
    el.innerHTML = `
      <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content bg-dark text-white border-0">
          <div class="modal-header border-0">
            <h2 class="modal-title h5" id="imageModalTitle" aria-live="polite"></h2>
            <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body p-0 pb-4">
            <img id="imageModalImg" alt="" class="img-fluid w-100" decoding="async">
            <button type="button" class="carousel-control-prev w-50 justify-content-start px-2" data-step="-1" aria-label="Previous image">
              <span class="carousel-control-prev-icon" aria-hidden="true"></span>
            </button>
            <button type="button" class="carousel-control-next w-50 justify-content-end px-2" data-step="1" aria-label="Next image">
              <span class="carousel-control-next-icon" aria-hidden="true"></span>
            </button>
          </div>
        </div>
      </div>`;
    document.body.appendChild(el);
    return el;
  };

  const initImageModal = () => {
    if (typeof bootstrap === "undefined") return;
    let modalEl = null;
    let opener = null;
    let items = [];
    let index = 0;

    const srcOf = (el) => el.dataset.img || el.getAttribute("href") || "";
    const titleOf = (el) => el.dataset.title || el.querySelector("img")?.alt || "Image";

    // The outermost tab an image is in, or null outside tabs.
    const tabOf = (el) => {
      let tab = null;
      for (let t = el.closest(".tab-pane"); t; t = t.parentElement.closest(".tab-pane")) tab = t;
      return tab;
    };

    const show = (i) => {
      index = (i + items.length) % items.length;
      const title = titleOf(items[index]);
      const img = $("#imageModalImg", modalEl);
      $("#imageModalTitle", modalEl).textContent = title;
      img.alt = title;
      img.src = srcOf(items[index]);
    };

    const build = () => {
      modalEl = buildImageModal();
      // Tap the left or right half of the image, or use the arrow keys.
      modalEl.addEventListener("click", (e) => {
        const btn = e.target.closest("[data-step]");
        if (btn) show(index + Number(btn.dataset.step));
      });
      modalEl.addEventListener("keydown", (e) => {
        if (e.key === "ArrowLeft") show(index - 1);
        if (e.key === "ArrowRight") show(index + 1);
      });
      // Swipe: left for the next image, right for the previous one. Mostly vertical
      // drags, pinches and drags around a zoomed-in screen are left to the browser.
      const bodyEl = $(".modal-body", modalEl);
      let start = null;
      bodyEl.addEventListener("touchstart", (e) => {
        const zoomed = (window.visualViewport?.scale || 1) > 1.01;
        start = e.touches.length === 1 && !zoomed ? e.touches[0] : null;
      }, { passive: true });
      bodyEl.addEventListener("touchend", (e) => {
        if (!start || items.length < 2) return;
        const dx = e.changedTouches[0].clientX - start.clientX;
        const dy = e.changedTouches[0].clientY - start.clientY;
        start = null;
        if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
        e.preventDefault(); // so the swipe doesn't also count as a tap
        show(index + (dx < 0 ? 1 : -1));
      });
      modalEl.addEventListener("hidden.bs.modal", () => {
        // Drop the large image so it doesn't linger in memory, and since the popup
        // is opened from script, send keyboard focus back ourselves.
        $("#imageModalImg", modalEl).removeAttribute("src");
        if (opener?.isConnected) opener.focus();
      });
    };

    document.addEventListener("click", (e) => {
      const trigger = e.target.closest(IMAGE_TRIGGERS);
      if (!trigger) return;
      e.preventDefault();
      if (!modalEl) build();
      opener = trigger;
      // Page through the images showing in the same tab, or on the page if there are no tabs.
      // Filtered-out images and closed tabs are skipped.
      const tab = tabOf(trigger);
      items = $$(IMAGE_TRIGGERS).filter((el) => el.getClientRects().length && tabOf(el) === tab);
      $$("[data-step]", modalEl).forEach((b) => b.classList.toggle("d-none", items.length < 2));
      show(items.indexOf(trigger));
      bootstrap.Modal.getOrCreateInstance(modalEl).show();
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
      // Layout resets the column's classes, so it has to run before d-none is applied.
      $$("[data-featured]", gridEl).forEach((col) => layoutFeatured(col, f === "all"));
      $$("[data-char]", gridEl).forEach((col) => {
        col.classList.toggle("d-none", !(f === "all" || col.dataset.char.split("|").includes(f)));
      });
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
    initCharacterPage();
    initFooter();
    initGallery();
    initCast();
    initImageModal();
    initCharToggle();
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
