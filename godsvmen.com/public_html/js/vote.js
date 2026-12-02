(function () {
  'use strict';

  const COLS = 9;
  const ROWS = 5;

  /* ── Roster ──────────────────────────────────────────────────────
     Order matches the left-to-right, top-to-bottom layout of
     img/gvm_char_select.png (9 columns × 5 rows = 45 cells).
     slug: filename stem in img/char/[slug]_gvm_char.png
     null entries = mystery / unassigned cells
  ────────────────────────────────────────────────────────────────── */
  const ROSTER = [
    // Row 0 — cells 0–8
    null,
    { slug: 'volcanis',      name: 'Volcanis',        house: 'Hanor',   job: 'The Old God',       bio: 'characters/volcanis.html' },
    { slug: 'lunar-knight',  name: 'Lunar Knight',    house: 'Wolf',    job: 'Wolf King',         bio: 'characters/lunar-knight.html', img: 'wolf_knight' },
    { slug: 'mouse',         name: 'Mouse',           house: 'Weber',   job: 'Olan Soldier',      bio: 'characters/mouse.html' },
    { slug: 'fara',          name: 'Fara',            house: 'Goth',    job: 'Celebrity Fighter', bio: 'characters/fara.html' },
    { slug: 'quint',         name: 'Quint',           house: 'None',    job: 'Relaxed Fighter',   bio: 'characters/quint.html' },
    { slug: 'mac_knight',    name: 'Macabre Soldier', house: 'Dark',    job: 'Gunner',            bio: 'characters/macabre-knight.html' },
    { slug: 'sordin',        name: 'Sordin',          house: 'Hanor',   job: 'The Plump Knight',  bio: 'characters/sordin.html' },
    { slug: 'eln-delila',    name: 'Eln-Delila',      house: 'None',    job: 'Eln Soldier',       bio: 'characters/eln-delila.html' },
    // Row 1 — cells 9–17
    { slug: 'ragnow',        name: 'Ragnow',          house: 'None',    job: '' },
    { slug: 'ifeatu',        name: 'Ifeatu',          house: 'None',    job: '' },
    { slug: 'zonovin',       name: 'Zonovin',         house: 'None',    job: '' },
    { slug: 'lem',           name: 'Lem',             house: 'Wolf',    job: 'Wolf King',         bio: 'characters/lem.html' },
    { slug: 'chalstolce',    name: 'Chalstolce',      house: 'Dark',    job: 'Macabre King' },
    { slug: 'wolf_knight',   name: 'Wolf',            house: 'Wolf',    job: 'Werewolf',          bio: 'characters/lunar-knight.html' },
    { slug: 'zigg',          name: 'Zigg',            house: 'None',    job: 'Protector' },
    { slug: 'taur',          name: 'Taur',            house: 'Weber',   job: 'Weber Queen',       bio: 'characters/taur.html' },
    { slug: 'sol',           name: 'Sol',             house: 'Weber',   job: 'The AllKing',       bio: 'characters/sol.html' },
    // Row 2 — cells 18–26
    { slug: 'grandle',       name: 'Grandle',         house: 'Robe',    job: 'Robe Prince',       bio: 'characters/grandle.html' },
    { slug: 'shana',         name: 'Shana',           house: 'Robe',    job: 'Robe General',      bio: 'characters/shana.html' },
    { slug: 'chris',         name: 'Christopher',     house: 'None',    job: 'Boulevard Fighter', bio: 'characters/chris.html' },
    { slug: 'seth',          name: 'Seth',            house: 'None',    job: 'Olan Soldier',      bio: 'characters/seth.html' },
    { slug: 'ripper',        name: 'Ripper',          house: 'None',    job: 'Prisoner',          bio: 'characters/ripper.html' },
    { slug: 'samson',        name: 'Samson',          house: 'None',    job: 'Boulevard Fighter', bio: 'characters/samson.html' },
    { slug: 'yosh',          name: 'Yosh',            house: 'Robe',    job: 'Robe Knight',       bio: 'characters/yosh.html' },
    { slug: 'flow',          name: 'Flow',            house: 'Dark',    job: 'Dark General',      bio: 'characters/flow.html' },
    { slug: 'ignis',         name: 'Ignis',           house: 'Weber',   job: 'The Weber Prince',  bio: 'characters/ignis.html' },
    // Row 3 — cells 27–35
    { slug: 'crin',          name: 'Crin',            house: 'Robe',    job: 'Robe King' },
    { slug: 'toth',          name: 'Tyree',           house: 'Goth',    job: 'Demon Hunter',      bio: 'characters/tyree.html' },
    { slug: 'lars',          name: 'Lars',            house: 'Wolf',    job: 'Werewolf',          bio: 'characters/lars.html' },
    { slug: 'bastion',       name: 'Bastion',         house: 'None',    job: 'Lion Exile',        bio: 'characters/bastion.html' },
    { slug: 'robe_knight',   name: 'Robe Knight',     house: 'Robe',    job: 'Robe Swordsman',    bio: 'characters/robe.html' },
    { slug: 'tesha',         name: 'Tesha',           house: 'None',    job: 'Mad Merchant',      bio: 'characters/tesha.html' },
    { slug: 'karras',        name: 'Karras',          house: 'None',    job: 'Cat Cutter' },
    { slug: 'backus',        name: 'Backus',          house: 'None',    job: 'Cat Brute' },
    { slug: 'baldischwiler', name: 'Baldischwiler',   house: 'None',    job: 'Cat Tactician' },
    // Row 4 — cells 36–44
    { slug: 'bruno',         name: 'Bruno',           house: 'Goth',    job: 'Goth Leader',       bio: 'characters/bruno.html' },
    { slug: 'stormheart',    name: 'Stormheart',      house: 'None',    job: 'The Far Killer',    bio: 'characters/stormheart.html' },
    { slug: 'demoni',        name: 'Demoni',          house: 'None',    job: 'The Demon Lord',    bio: 'characters/demoni.html' },
    { slug: 'voorhies',      name: 'Voorhies',        house: 'Mastery', job: 'Mastery Disciple',  bio: 'characters/voorhies.html' },
    { slug: 'lit',           name: 'Lit Knight',      house: 'Weber',   job: 'Sword Mage',        bio: 'characters/lit-knight.html' },
    { slug: 'pond',          name: 'Pond',            house: 'Hanor',   job: 'The Young God',     bio: 'characters/pond.html' },
    { slug: 'maxither',      name: 'Maxither',        house: 'Hanor',   job: 'The Chosen God',    bio: 'characters/maxither.html' },
    { slug: 'franker',       name: 'Franker',         house: 'Goth',    job: 'Swift Gutter',      bio: 'characters/franker.html' },
    null
  ];

  /* ── Voter identity ─────────────────────────────────────────── */

  let voterId = localStorage.getItem('gvm_voter_id');
  if (!voterId) {
    voterId = crypto.randomUUID();
    localStorage.setItem('gvm_voter_id', voterId);
  }

  let hasVoted   = !!localStorage.getItem('gvm_vote_slug');
  let myVoteSlug = localStorage.getItem('gvm_vote_slug');
  let hoveredChar = null;
  let locked      = false;

  /* slug → display name lookup */
  const slugToName = {};
  ROSTER.forEach(function (c) { if (c) slugToName[c.slug] = c.name; });

  /* ── DOM refs (assigned in DOMContentLoaded) ────────────────── */
  let grid, gridSpinner, banner, previewImg, previewName, previewHouse,
      previewJob, previewPh, previewPortrait, undoBtn,
      lockPanel, voteResults, voteConfirmModal, voteModalName, voteConfirmBtn;

  let pendingVoteChar = null;
  let modalOpener = null;   // the fighter button that opened the confirm modal

  /* ── Helpers ─────────────────────────────────────────────────── */

  function imgPath(char) {
    return 'img/char/' + (char.img || char.slug) + '_gvm_char.png';
  }

  /* Sprite tile classes for roster index i (positions live in vote.css) */
  function spriteClasses(i) {
    return ['cs-col-' + (i % COLS), 'cs-row-' + Math.floor(i / COLS)];
  }

  /* Back to the "?" placeholder with no sprite tile */
  function resetPlaceholder() {
    previewPh.className = 'cs-preview_placeholder';
    previewPh.textContent = '?';
  }

  function houseLabel(house) {
    if (!house || house === 'None') return 'Independent';
    return 'House ' + house;
  }

  /* ── Preview panel ───────────────────────────────────────────── */

  function updatePreview(char) {
    hoveredChar = char;

    if (!char) {
      if (!locked) {
        previewImg.src = '';
        previewImg.classList.add('cs-preview_img--hidden');
        resetPlaceholder();
        previewName.textContent  = 'Click a fighter';
        previewHouse.textContent = '';
        previewJob.textContent   = '';
      }
      return;
    }

    if (!locked) {
      previewImg.classList.add('cs-preview_img--hidden');
      resetPlaceholder();
      previewImg.alt = char.name;
    previewImg.onload = function () {
      previewImg.classList.remove('cs-preview_img--hidden');
      previewPh.classList.add('cs-preview_placeholder--hidden');
    };
    previewImg.onerror = function () {
      previewImg.classList.add('cs-preview_img--hidden');
      const idx = ROSTER.indexOf(char);
      if (idx >= 0) {
        previewPh.classList.add('cs-preview_placeholder--sprite', ...spriteClasses(idx));
        previewPh.textContent = '';
      }
      previewPh.classList.remove('cs-preview_placeholder--hidden');
    };
      previewImg.src = imgPath(char);
    }

    previewName.textContent  = char.name;
    previewHouse.textContent = houseLabel(char.house);
    previewJob.textContent   = char.job || '';
  }

  /* ── Lock preview to voted character ────────────────────────── */

  function lockToChar(char) {
    locked = false;
    updatePreview(char);
    locked = true;
    previewPortrait.classList.add('cs-preview_portrait--locked');
    lockPanel.hidden = false;
  }

  function unlockPreview() {
    locked = false;
    previewPortrait.classList.remove('cs-preview_portrait--locked');
    lockPanel.hidden = true;
    previewImg.src = '';
    previewImg.classList.add('cs-preview_img--hidden');
    resetPlaceholder();
    previewName.textContent  = 'Who do you like?';
    previewHouse.textContent = '';
    previewJob.textContent   = '';
  }

  /* ── Confirm modal ───────────────────────────────────────────── */

  function showConfirmModal(char) {
    if (hasVoted || !char) return;
    pendingVoteChar = char;
    if (voteConfirmModal && voteModalName) {
      voteModalName.textContent = char.name;
      modalOpener = document.activeElement;
      voteConfirmModal.show();
    } else {
      castVote(char);
    }
  }

  /* ── Vote submission ─────────────────────────────────────────── */

  async function castVote(char) {
    if (hasVoted || !char) return;

    try {
      const res  = await fetch('/api/vote', {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ character_slug: char.slug, voter_id: voterId })
      });
      const data = await res.json();

      if (data.success) {
        hasVoted   = true;
        myVoteSlug = char.slug;
        localStorage.setItem('gvm_vote_slug', char.slug);

        banner.textContent  = 'You voted for ' + char.name + '!';
        banner.dataset.state = 'voted';

        lockToChar(char);

        /* Mark the voted cell */
        grid.querySelectorAll('.cs-cell').forEach(function (cell, i) {
          if (ROSTER[i] && ROSTER[i].slug === char.slug) {
            cell.classList.add('cs-cell--voted');
            cell.setAttribute('aria-pressed', 'true');
          }
        });

        loadResults();
      } else if (data.error === 'already_voted') {
        hasVoted = true;
        banner.textContent   = 'You already voted!';
        banner.dataset.state = 'voted';
        lockToChar(char);
      }
    } catch (e) {
      banner.textContent = 'Could not submit vote - try again.';
    }
  }

  /* ── Undo vote ───────────────────────────────────────────────── */

  async function undoVote() {
    try {
      const res  = await fetch('/api/vote', {
        method:  'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify({ voter_id: voterId })
      });
      const data = await res.json();

      if (data.success) {
        hasVoted   = false;
        myVoteSlug = null;
        localStorage.removeItem('gvm_vote_slug');

        banner.textContent   = 'Choose a fighter and cast your vote';
        banner.dataset.state = 'idle';

        // The undo button is about to be hidden; keep keyboard focus on the page.
        const undoHadFocus = lockPanel.contains(document.activeElement);
        unlockPreview();
        if (undoHadFocus) {
          const firstFighter = grid.querySelector('button.cs-cell');
          if (firstFighter) firstFighter.focus();
        }

        grid.querySelectorAll('.cs-cell--voted').forEach(function (cell) {
          cell.classList.remove('cs-cell--voted');
          cell.removeAttribute('aria-pressed');
        });

        if (hoveredChar) updatePreview(hoveredChar);
        loadResults();
      }
    } catch (e) {
      banner.textContent = 'Could not undo vote - try again.';
    }
  }

  /* ── Results leaderboard ─────────────────────────────────────── */

  async function loadResults() {
    try {
      const res  = await fetch('/api/vote');
      const data = await res.json();

      if (!data.length) {
        voteResults.innerHTML = '<p class="cs-results_empty">No votes yet - be first!</p>';
        return;
      }

      const total = data.reduce(function (sum, r) { return sum + r.votes; }, 0);

      voteResults.innerHTML = data.slice(0, 10).map(function (r, i) {
        const name  = slugToName[r.character_slug] || r.character_slug;
        const pct   = Math.round((r.votes / total) * 100);
        const mine  = r.character_slug === myVoteSlug;
        return '<div class="vote-bar' + (mine ? ' vote-bar--mine' : '') + '">' +
          '<div class="vote-bar_header">' +
            '<span class="vote-bar_name">' + (i + 1) + '. ' + name + '</span>' +
            '<span class="vote-bar_pct">' + pct + '%</span>' +
          '</div>' +
          '<div class="vote-bar_track" role="progressbar" aria-label="' + name + ' votes" aria-valuenow="' + pct + '" aria-valuemin="0" aria-valuemax="100">' +
            '<div class="vote-bar_fill"></div>' +
          '</div>' +
        '</div>';
      }).join('');
    } catch (e) {
      voteResults.innerHTML = '<p class="cs-results_empty">Could not load results.</p>';
    }
  }

  /* ── Grid builder ────────────────────────────────────────────── */

  function buildGrid() {
    const frag = document.createDocumentFragment();

    for (let i = 0; i < COLS * ROWS; i++) {
      const char = ROSTER[i] || null;

      const isMystery = !char;

      // Fighters are real buttons (native Enter/Space); empty art tiles are decorative.
      const cell = document.createElement(isMystery ? 'div' : 'button');
      cell.classList.add('cs-cell', ...spriteClasses(i));

      if (isMystery) {
        cell.classList.add('cs-cell--mystery');
        cell.setAttribute('aria-hidden', 'true');
      } else {
        cell.type = 'button';
        cell.setAttribute('aria-label', 'Vote for ' + char.name);

        if (myVoteSlug && char.slug === myVoteSlug) {
          cell.classList.add('cs-cell--voted');
          cell.setAttribute('aria-pressed', 'true');
        }

        cell.addEventListener('click', function () { showConfirmModal(char); });
      }

      const label = document.createElement('span');
      label.className   = 'cs-cell_label';
      label.textContent = char ? char.name : '';
      cell.appendChild(label);

      frag.appendChild(cell);
    }

    grid.appendChild(frag);
  }

  /* ── Init ────────────────────────────────────────────────────── */

  document.addEventListener('DOMContentLoaded', function () {
    grid         = document.getElementById('csGrid');
    gridSpinner  = document.getElementById('gridSpinner');
    banner       = document.getElementById('csBanner');
    previewImg   = document.getElementById('previewImg');
    previewName  = document.getElementById('previewName');
    previewHouse = document.getElementById('previewHouse');
    previewJob   = document.getElementById('previewJob');
    previewPh       = document.getElementById('previewPlaceholder');
    previewPortrait = document.querySelector('.cs-preview_portrait');
    undoBtn         = document.getElementById('undoBtn');
    lockPanel       = document.getElementById('voteLockPanel');
    voteResults      = document.getElementById('voteResults');
    voteModalName    = document.getElementById('voteModalName');
    voteConfirmBtn   = document.getElementById('voteConfirmBtn');
    try {
      const modalEl = document.getElementById('voteConfirmModal');
      voteConfirmModal = modalEl ? new bootstrap.Modal(modalEl) : null;
      // Opened from script, so Bootstrap won't return focus: send it back to the fighter.
      if (modalEl) {
        modalEl.addEventListener('hidden.bs.modal', function () {
          if (modalOpener && modalOpener.isConnected) modalOpener.focus();
          modalOpener = null;
        });
      }
    } catch (e) {
      voteConfirmModal = null;
    }

    buildGrid();
    grid.classList.add('cs-grid--loading');
    var sprite = new Image();
    sprite.onload = sprite.onerror = function () {
      gridSpinner.hidden = true;
      grid.classList.remove('cs-grid--loading');
    };
    sprite.src = 'img/gvm_char_select.png';
    loadResults();

    if (hasVoted) {
      const votedName = slugToName[myVoteSlug] || myVoteSlug;
      const votedChar = ROSTER.find(function (c) { return c && c.slug === myVoteSlug; });
      banner.textContent   = 'You voted for ' + votedName + '. Thanks!';
      banner.dataset.state = 'voted';
      if (votedChar) lockToChar(votedChar);
      else lockPanel.hidden = false;
    }

    if (voteConfirmBtn) {
      voteConfirmBtn.addEventListener('click', function () {
        if (voteConfirmModal) voteConfirmModal.hide();
        if (pendingVoteChar) castVote(pendingVoteChar);
      });
    }

    undoBtn.addEventListener('click', undoVote);
  });

}());
