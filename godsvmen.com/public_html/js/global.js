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
              <span class="carousel-control-prev-icon bg-dark rounded-circle" aria-hidden="true"></span>
            </button>
            <button type="button" class="carousel-control-next w-50 justify-content-end px-2" data-step="1" aria-label="Next image">
              <span class="carousel-control-next-icon bg-dark rounded-circle" aria-hidden="true"></span>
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
      const dir = `img/${it.charArtYear}/`;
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

    const fighters = window.GVM?.fighters || [];
    const roster = isSwordsayersPage();
    let data;
    if (roster) {
      // Swordsayers: the tournament roster
      data = window.GVM?.ofighters?.length ? window.GVM.ofighters : fighters;
    } else {
      // Story pages: fighters whose stories list includes the grid's data-story
      const story = norm(gridEl.dataset.story);
      data = story ? fighters.filter((f) => (f.stories || []).map(norm).includes(story)) : [];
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
      const bio = roster && it.bio
        ? `<div class="mt-3"><a class="${BIO_BTN_CLASS}" href="${escHtml(it.bio)}">${escHtml(it.name)}'s Bio</a></div>`
        : "";
      col.innerHTML = `
        <article class="card h-100 shadow-sm overflow-hidden">
          <button type="button" class="p-0 border-0 bg-transparent text-start" data-open="1"
                  data-img="${escHtml(it.img || "")}" data-title="${escHtml(title)}" aria-label="Open ${escHtml(title)} full size">
            <img src="${escHtml(it.img || "")}" class="img-fluid w-100" alt="" loading="lazy" decoding="async">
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
