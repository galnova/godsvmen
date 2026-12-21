window.GVM = window.GVM || {};

// Every path below is relative to the site root (e.g. "img/char/yosh_gvm_char.png").
// GVM.url(path) turns one into a full address, worked out from where this script was
// loaded, so the live site, preview deploys and local copies all use their own files.
(() => {
  const script = document.currentScript;
  const root = script ? new URL("../", script.src).href : "/";
  window.GVM.url = (p) => (p ? new URL(p, root).href : "");
})();

window.GVM.gallery = [
  { char: "Taur, Delila",   charArtYear: "2026", charArtName: "Taur-Delila-asunder-poster", charArtThumb: "sm/Taur-Delila-asunder-poster-sm.jpg", charArtTitle: "Asunder Poster", featured: true },
  { char: "Ignis",          charArtYear: "2026", charArtName: "Ignis-Asunder",              charArtThumb: "sm/Ignis-Asunder-sm.jpg",              charArtTitle: "Ignis Asunder" },
  { char: "Taur",           charArtYear: "2026", charArtName: "Taur-Armor",                 charArtThumb: "sm/Taur-Armor-sm.jpg",                 charArtTitle: "Taur Armor" },
  { char: "Delila",         charArtYear: "2026", charArtName: "Delila-Broken-God",          charArtThumb: "sm/Delila-Broken-God-sm.jpg",          charArtTitle: "Delila Broken God" },
  { char: "Christopher",    charArtYear: "2026", charArtName: "Chris-Fallen-GVM",           charArtThumb: "sm/Chris-Fallen-GVM-sm.jpg",           charArtTitle: "Christopher Fallen" },
  { char: "Grandle, Ignis", charArtYear: "2026", charArtName: "Face-Off",                   charArtThumb: "sm/Face-Off-sm.jpg",                   charArtTitle: "Grandle and Ignis Face Off" },
  { char: "Flow",           charArtYear: "2026", charArtName: "Flow-2027",                  charArtThumb: "sm/Flow-2027-sm.jpg",                  charArtTitle: "Flow 2027" }
];

// ─── Characters ─────────────────────────────────────────────────────────────
// One entry per character, used everywhere: the Swordsayers cast cards, story casts
// and the character bio pages.
//   id       the bio page name: characters/<id>.html
//   stories  a story page shows the characters whose stories list includes its data-story
//   page     everything on the bio page; characters without it have no bio page.
//     title    the page heading
//     match    the fight image at the top
//     allies / rivals  { name, id }; leave out id for a name with no bio page
//     intro    may contain HTML (<br>, <strong>)
//     moves    move artwork, shown in a Moves section
// Fields not shown anywhere yet: city, weaponshot, actionshot, actionshotlink, gallery.
window.GVM.characters = [
  {
    id: "chalstolce",
    name: "Chalstolce",
    fullname: "Chalstolce Macabre",
    img: "img/char/chalstolce_gvm_char.png",
    house: "Dark",
    cityname: "Ottom, Guiresphere",
    city: "assets/ottom-GVM.png",
    job: "Macabre King",
    style: "Dark Sword Killer",
    weapon: "God Bleeder",
    weaponshot: "swordsayers/img/chalstolce-weapon.png",
    special: "Dark Fury",
    personality: "Vile",
    actionshot: "Bleeding Cut",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "1",
    filter: "ottom"
  },
  {
    id: "crin",
    name: "Crin",
    fullname: "Crin Robinson",
    img: "img/char/crin_gvm_char.png",
    house: "Robe",
    cityname: "Abya Yala, Jupiter",
    city: "assets/jupiter-GVM.png",
    job: "Robe King",
    style: "Light of Hope",
    weapon: "Star Dusk",
    weaponshot: "swordsayers/img/crin-weapon.png",
    special: "Lit Fury",
    personality: "Stoic",
    actionshot: "Sword Mastery",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "2",
    filter: "ab"
  },
  {
    id: "lem",
    name: "Lem",
    fullname: "Lem Bevin",
    img: "img/char/lem_gvm_char.png",
    house: "Wolf",
    cityname: "Lune, Kreis",
    city: "assets/lune-GVM.png",
    job: "Wolf King",
    style: "Hard Claws",
    weapon: "Basilisk",
    weaponshot: "swordsayers/img/lem-weapon.png",
    special: "Time Stop",
    personality: "Nervous",
    actionshot: "Wolf Duo",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "3",
    filter: "kreis"
  },
  {
    id: "yosh",
    name: "Yosh",
    fullname: "Yosh Baskerville",
    img: "img/char/yosh_gvm_char.png",
    house: "Robe",
    cityname: "Abya Yala, Jupiter",
    city: "assets/jupiter-GVM.png",
    job: "Robe Knight",
    style: "Slicer",
    weapon: "Rhetoric",
    weaponshot: "swordsayers/img/yosh-weapon.png",
    special: "The Answer",
    personality: "Cautious",
    actionshot: "The Robe Slayer",
    actionshotlink: "swordsayers/img/Yosh-Full.png",
    gallery: "4",
    filter: "ab",
    page: {
      title: "Yosh Direside",
      match: { img: "swordsayers/img/YoshVMouse.png", title: "Yosh V Mouse", alt: "Yosh vs Mouse" },
      allies: [{ name: "Grandle", id: "grandle" }],
      rivals: [{ name: "Samson", id: "samson" }],
      intro: "Yosh, a dedicated member of the Robe Army and Royal Guardian to the Robe Prince Grandle, is an exceptional swordsman. His family, the Diresides, has pledged loyalty to the House of Robe for generations.",
      desc: "An advanced Robe Knight who guards the prince.",
      fullImg: "swordsayers/img/Yosh-Full.png",
      stats: { strength: 60, speed: 51, intelligence: 72, durability: 49, special: 62 },
      moves: [
        { img: "swordsayers/img/moves/yosh-m-1.png", title: "Move 1" },
        { img: "swordsayers/img/moves/yosh-m-2.png", title: "Move 2" },
        { img: "swordsayers/img/moves/yosh-m-3.png", title: "Move 3" },
        { img: "swordsayers/img/moves/yosh-m-4.png", title: "Move 4" }
      ]
    }
  },
  {
    id: "samson",
    name: "Samson",
    fullname: "Samson",
    img: "img/char/samson_gvm_char.png",
    house: "None",
    cityname: "Unknown",
    city: "assets/unknown-GVM.png",
    job: "Boulevard Fighter",
    style: "Dicer",
    weapon: "Y-Calibre",
    weaponshot: "swordsayers/img/samson-weapon.png",
    special: "Y Knot",
    personality: "Bold",
    actionshot: "Y Slicer",
    actionshotlink: "swordsayers/img/Samson-Full.png",
    gallery: "5",
    filter: "unknown",
    stories: ["asunder"],
    page: {
      title: "Samson",
      match: {
        img: "swordsayers/img/SamsonVVoorhies.png",
        title: "Samson V Voorhies",
        alt: "Samson vs Voorhies"
      },
      allies: [{ name: "Chris", id: "chris" }],
      rivals: [{ name: "Yosh", id: "yosh" }],
      intro: "Samson, a charming yet formidable travelling fighter, occasionally serves as a mercenary for hire. Renowned for his dangerous allure, he frequently undertakes assignments for the House of Weber.",
      desc: "A lazy talented swordsman.",
      fullImg: "swordsayers/img/Samson-Full.png",
      stats: { strength: 51, speed: 60, intelligence: 72, durability: 49, special: 62 },
      moves: [
        { img: "swordsayers/img/moves/samson-m-1.png", title: "Move 1" },
        { img: "swordsayers/img/moves/samson-m-2.png", title: "Move 2" },
        { img: "swordsayers/img/moves/samson-m-3.png", title: "Move 3" }
      ]
    }
  },
  {
    id: "grandle",
    name: "Grandle",
    fullname: "Grandle Robinson",
    img: "img/char/grandle_gvm_char.png",
    house: "Robe",
    cityname: "Abya Yala, Jupiter",
    city: "assets/jupiter-GVM.png",
    job: "Robe Prince",
    style: "Gunner",
    weapon: "Gauntlets",
    weaponshot: "swordsayers/img/grandle-weapon.png",
    special: "Robe Ammo",
    personality: "Cocky",
    actionshot: "Chimera Punch",
    actionshotlink: "swordsayers/img/Grandle-Full.png",
    gallery: "6",
    filter: "ab",
    stories: ["asunder"],
    page: {
      title: "Grandle Robinson",
      match: { img: "swordsayers/img/GrandleVRobe.png", title: "Grandle V Robe", alt: "Grandle vs Robe" },
      allies: [{ name: "Chris", id: "chris" }],
      rivals: [{ name: "Ignis", id: "ignis" }],
      intro: "Born with the extraordinary Midas touch, Grandle's mother was <strong>*redacted*</strong>. He has an older sister, Shana, who is both a renowned Sword Master and the only female General in the Robe Army. Grandle is the sole male heir to the Robe Kingdom, is the son of Crin Robinson, the Robe King.<br><br>Despite his youth, Grandle is dedicated to mastering control over his unique ability. His aim is to harness this power effectively in combat, turning his once-cursed gift into a strategic advantage. A handpicked Robe soldier named Yosh was assigned to both train and protect young Grandle as a Royal Guardian.",
      desc: "Grandle is very fast and powerful but lacks control.",
      fullImg: "swordsayers/img/Grandle-Full.png",
      stats: { strength: 50, speed: 50, intelligence: 50, durability: 70, special: 90 },
      moves: [
        { img: "swordsayers/img/moves/grandle-m-1.png", title: "Move 1" },
        { img: "swordsayers/img/moves/grandle-m-2.png", title: "Move 2" },
        { img: "swordsayers/img/moves/grandle-m-3.png", title: "Move 3" },
        { img: "swordsayers/img/moves/grandle-m-4.png", title: "Move 4" },
        { img: "swordsayers/img/moves/f/FM-1-Grandle.png", title: "FM 1" }
      ]
    }
  },
  {
    id: "shana",
    name: "Shana",
    fullname: "Shana Robinson",
    img: "img/char/shana_gvm_char.png",
    house: "Robe",
    cityname: "Abya Yala, Jupiter",
    city: "assets/jupiter-GVM.png",
    job: "Robe General",
    style: "Slicer",
    weapon: "Robin",
    weaponshot: "swordsayers/img/shana-weapon.png",
    special: "Robe Final",
    personality: "Confident",
    actionshot: "Slash Redux",
    actionshotlink: "swordsayers/img/Shana-full.png",
    gallery: "7",
    filter: "ab",
    page: {
      title: "Shana Robinson",
      match: { img: "swordsayers/img/VolcanisVShana.png", title: "Volcanis V Shana", alt: "Volcanis vs Shana" },
      allies: [{ name: "Grandle", id: "grandle" }],
      rivals: [{ name: "Flow", id: "flow" }],
      intro: "Shana, the eldest child of Crin Robinson, known as The Robe King, and Grandle's sister, exudes confidence in her abilities. She is deeply loyal to House Robe.",
      desc: "A general with great strength and a sharp blade to match",
      fullImg: "swordsayers/img/Shana-full.png",
      stats: { strength: 52, speed: 43, intelligence: 50, durability: 46, special: 72 },
      moves: [{ img: "swordsayers/img/moves/f/FM-1-Shana.png", title: "FM 1" }]
    }
  },
  {
    id: "chris",
    name: "Christopher",
    fullname: "Christopher",
    img: "img/char/chris_gvm_char.png",
    house: "None",
    cityname: "Unknown",
    city: "assets/unknown-GVM.png",
    job: "Boulevard Fighter",
    style: "Brawler",
    weapon: "Just Gloves",
    weaponshot: "swordsayers/img/christopher-weapon.png",
    special: "Dream Punch",
    personality: "Quiet",
    actionshot: "Brute Force",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "8",
    filter: "unknown",
    stories: ["asunder"],
    page: {
      title: "Chris",
      match: { img: "swordsayers/img/ChrisVSordin.png", title: "Chris V Sordin", alt: "Chris vs Sordin" },
      allies: [{ name: "Samson", id: "samson" }],
      rivals: [{ name: "Yosh", id: "yosh" }],
      intro: "Chris, a reserved but immensely strong travel companion of Samson, often shoulders the bulk of their joint assignments. Together, they take on jobs as fighters for hire, with Chris typically handling most of the workload.",
      desc: "The bare-handed Brute.",
      fullImg: "swordsayers/img/Chris-Full.png",
      stats: { strength: 75, speed: 40, intelligence: 50, durability: 45, special: 70 }
    }
  },
  {
    id: "seth",
    name: "Seth",
    fullname: "Seth Gate",
    img: "img/char/seth_gvm_char.png",
    house: "None",
    cityname: "Unknown",
    city: "assets/unknown-GVM.png",
    job: "Olan Soldier",
    style: "Chopper",
    weapon: "Splitters",
    weaponshot: "swordsayers/img/seth-weapon.png",
    special: "Crossover",
    personality: "Proud",
    actionshot: "Cross Ax Olan",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "9",
    filter: "unknown",
    page: {
      title: "Seth",
      match: { img: "swordsayers/img/FrankerVSeth.png", title: "Franker V Seth", alt: "Franker vs Seth" },
      allies: [{ name: "Flow", id: "flow" }],
      rivals: [{ name: "Yosh", id: "yosh" }],
      intro: "Seth is now an Olan(Houseless warrior sent on a secret mission). All that is known is that the Eln (Holy Soldiers) hired him for one job.",
      desc: "Former Lit Knight",
      fullImg: "swordsayers/img/Seth-Full.png",
      stats: { strength: 40, speed: 45, intelligence: 65, durability: 53, special: 66 }
    }
  },
  {
    id: "flow",
    name: "Flow",
    fullname: "Flow Macabre",
    img: "img/char/flow_gvm_char.png",
    house: "Dark",
    cityname: "Ottom, Guiresphere",
    city: "assets/ottom-GVM.png",
    job: "Dark General",
    style: "Slayer",
    weapon: "Stormers",
    weaponshot: "swordsayers/img/flow-weapon.png",
    special: "Lights Out",
    personality: "Focused",
    actionshot: "Flower's Thorns",
    actionshotlink: "swordsayers/img/Flower_full.png",
    gallery: "10",
    filter: "ottom",
    page: {
      title: "Flower Macabre",
      match: {
        img: "swordsayers/img/Macabre_KnightVFlower.png",
        title: "Macabre Knight V Flower",
        alt: "Macabre Knight vs Flower Macabre"
      },
      allies: [{ name: "Chalstolce" }],
      rivals: [{ name: "Shana", id: "shana" }],
      intro: "Flower, the only child of Chalstolce Macabre, known as The Dark King, doesn't trust anyone and is deadly with her blades. She is deeply loyal to House Dark.",
      desc: "A fierce warrior with the twin daggers.",
      fullImg: "swordsayers/img/Flower_full.png",
      stats: { strength: 55, speed: 50, intelligence: 60, durability: 80, special: 35 }
    }
  },
  {
    id: "ripper",
    name: "Ripper",
    fullname: "Kendo the Ripper",
    img: "img/char/ripper_gvm_char.png",
    house: "None",
    cityname: "???",
    city: "assets/unknown-GVM.png",
    job: "Prisoner",
    style: "Mace Demon",
    weapon: "Ball and Chain",
    weaponshot: "swordsayers/img/kendo-weapon.png",
    special: "Choker",
    personality: "Erratic",
    actionshot: "Kendo's Chains",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "11",
    filter: "unknown",
    page: {
      title: "Ripper",
      match: { img: "swordsayers/img/SparrowVKendo.png", title: "Sparrow V Kendo", alt: "Sparrow vs Kendo" },
      rivals: [{ name: "Shana", id: "shana" }],
      intro: "A prisoner and a dangerous criminal.",
      desc: "The Mace Demon",
      fullImg: "swordsayers/img/Kendo-full.png",
      stats: { strength: 60, speed: 65, intelligence: 35, durability: 52, special: 56 },
      moves: [{ img: "swordsayers/img/moves/f/FM-1-Ripper.png", title: "FM 1" }]
    }
  },
  {
    id: "delila",
    name: "Delila",
    fullname: "Delila Gida",
    img: "img/char/delila_gvm_char.png",
    house: "None",
    cityname: "Lore, Lords",
    city: "assets/lore-GVM.png",
    job: "Rebel Leader",
    style: "Big Sword",
    weapon: "Heartless",
    weaponshot: "swordsayers/img/Delila-full.png",
    special: "Beguile",
    personality: "Indifferent",
    actionshot: "Rebel's Blade",
    actionshotlink: "swordsayers/img/Delila-full.png",
    gallery: "12",
    filter: "lords",
    stories: ["asunder"],
    page: {
      title: "Delila",
      match: { img: "swordsayers/img/PondVDelila.png", title: "Pond V Delila", alt: "Pond vs Delila" },
      allies: [{ name: "Ignis", id: "ignis" }],
      rivals: [{ name: "Samson", id: "samson" }],
      intro: "A young devorcee who fights with the power of a God.",
      desc: "The Rebel Leader",
      fullImg: "swordsayers/img/Delila-full.png",
      stats: { strength: 39, speed: 71, intelligence: 52, durability: 54, special: 42 }
    }
  },
  {
    id: "eln-delila",
    name: "Eln-Delila",
    fullname: "Eln-Delila",
    img: "img/char/eln-delila_gvm_char.png",
    house: "None",
    cityname: "Lore, Lords",
    city: "assets/lore-GVM.png",
    job: "Eln Soldier",
    style: "Big Shot",
    weapon: "Rebel's Blade",
    weaponshot: "swordsayers/img/Eln-Delila-Full.png",
    special: "Beguile",
    personality: "Confident",
    actionshot: "Rebel's Blade",
    actionshotlink: "swordsayers/img/Eln-Delila-Full.png",
    gallery: "120",
    filter: "lords",
    page: {
      title: "Eln-Delila",
      match: {
        img: "swordsayers/img/TeshaVEln-Delila.png",
        title: "Tesha V Eln-Delila",
        alt: "Tesha vs Eln-Delila"
      },
      rivals: [{ name: "Samson", id: "samson" }],
      intro: "Possessed by an ancient Eln Spirit, Delila has an equal no more.",
      desc: "The Eln Fighter",
      fullImg: "swordsayers/img/Eln-Delila-Full.png",
      stats: { strength: 49, speed: 73, intelligence: 54, durability: 55, special: 43 }
    }
  },
  {
    id: "pond",
    name: "Pond",
    fullname: "Pond",
    img: "img/char/pond_gvm_char.png",
    house: "Hanor",
    cityname: "Hanor, Heaven's Edge",
    city: "assets/hanor-GVM.png",
    job: "The Young God",
    style: "God Kicks",
    weapon: "First Arrow",
    weaponshot: "",
    special: "Halo Breach",
    personality: "Cheerful",
    actionshot: "Soul End",
    actionshotlink: "swordsayers/img/Pond-full.png",
    gallery: "13",
    filter: "hanor",
    page: {
      title: "Pond",
      match: { img: "swordsayers/img/PondVDelila.png", title: "Pond V Delila", alt: "Pond vs Delila" },
      allies: [{ name: "Volcanis", id: "volcanis" }],
      rivals: [{ name: "Grandle", id: "grandle" }],
      intro: "A God shunned from his home until he takes a large number of souls.",
      desc: "The Young God",
      fullImg: "swordsayers/img/Pond-full.png",
      stats: { strength: 60, speed: 60, intelligence: 60, durability: 40, special: 40 },
      moves: [{ img: "swordsayers/img/moves/f/FM-1-Pond.png", title: "FM 1" }]
    }
  },
  {
    id: "sordin",
    name: "Sordin",
    fullname: "Sordin",
    img: "img/char/sordin_gvm_char.png",
    house: "Hanor",
    cityname: "Hanor, Heaven's Edge",
    city: "assets/hanor-GVM.png",
    job: "The Plump Knight",
    style: "Ham Hands",
    weapon: "Needle Point",
    weaponshot: "",
    special: "Hard Castle",
    personality: "Fortified",
    actionshot: "Bleak Reaper",
    actionshotlink: "swordsayers/img/ChrisVSordin.png",
    gallery: "13",
    filter: "hanor",
    page: {
      title: "Sordin",
      match: { img: "swordsayers/img/ChrisVSordin.png", title: "Chris V Sordin", alt: "Chris vs Sordin" },
      allies: [{ name: "Pond", id: "pond" }],
      rivals: [{ name: "Chris", id: "chris" }],
      intro: "A mortal born in the land of Gods has trained with a sword to protect his homeland and it's secrets since birth.",
      desc: "The plump knight",
      fullImg: "swordsayers/img/Chris-Full.png",
      stats: { strength: 70, speed: 20, intelligence: 42, durability: 32, special: 50 }
    }
  },
  {
    id: "demoni",
    name: "Demoni",
    fullname: "Larnx Demoni",
    img: "img/char/demoni_gvm_char.png",
    house: "None",
    cityname: "Unknown",
    city: "assets/unknown-GVM.png",
    job: "The Demon Lord",
    style: "Enormous Slices",
    weapon: "Giant Scythe",
    weaponshot: "",
    special: "Dark Hallows",
    personality: "Fevered",
    actionshot: "Soul Null",
    actionshotlink: "swordsayers/img/DemoniVToth.png",
    gallery: "13",
    filter: "unknown",
    page: {
      title: "Demoni",
      match: { img: "swordsayers/img/DemoniVToth.png", title: "Demoni V Toth", alt: "Demoni vs Toth" },
      allies: [{ name: "Stormheart", id: "stormheart" }],
      rivals: [{ name: "Bruno", id: "bruno" }],
      intro: "Larnx Demoni is a purely evil creature that is an agent of chaos.",
      desc: "Pure evil cutting down anything in her way.",
      fullImg: "swordsayers/img/Demoni-Full.png",
      stats: { strength: 52, speed: 40, intelligence: 62, durability: 42, special: 50 }
    }
  },
  {
    id: "macabre-knight",
    name: "Macabre Soldier",
    fullname: "Macabre Soldier",
    img: "img/char/mac_knight_gvm_char.png",
    house: "Dark",
    cityname: "Ottom, Guiresphere",
    city: "assets/ottom-GVM.png",
    job: "Gunner",
    style: "Gunner Swordsmen",
    weapon: "Dual Swords",
    weaponshot: "swordsayers/img/chalstolce-weapon.png",
    special: "Dark Punishment",
    personality: "Nervous",
    actionshot: "Gun Slice",
    actionshotlink: "swordsayers/img/Macabre_KnightVFlower.png",
    gallery: "111",
    filter: "ottom",
    page: {
      title: "Macabre Knight",
      match: {
        img: "swordsayers/img/Macabre_KnightVFlower.png",
        title: "Macabre Knight V Flower",
        alt: "Macabre Knight vs Flower"
      },
      allies: [{ name: "Flower Macabre", id: "flow" }],
      rivals: [{ name: "Robe Knight", id: "robe" }],
      intro: "The Macabre Knight is a loyal soldier to the Ottom empire and King Chalstolce Macabre. They are strong and skilled in both guns and swords.",
      desc: "Relentless and unmoved in combat.",
      fullImg: "swordsayers/img/Mac_Knight_full.png",
      stats: { strength: 65, speed: 30, intelligence: 45, durability: 68, special: 44 }
    }
  },
  {
    id: "volcanis",
    name: "Volcanis",
    fullname: "Volcanis",
    img: "img/char/volcanis_gvm_char.png",
    house: "Hanor",
    cityname: "Hanor, Heaven's Edge",
    city: "assets/hanor-GVM.png",
    job: "The Old God",
    style: "God Palm",
    weapon: "Shield Swords",
    weaponshot: "",
    special: "God Strike",
    personality: "Manipulative",
    actionshot: "Heart of Flames",
    actionshotlink: "swordsayers/img/VolcanisVShana.png",
    gallery: "14",
    filter: "hanor",
    page: {
      title: "Volcanis",
      match: { img: "swordsayers/img/VolcanisVShana.png", title: "Volcanis V Shana", alt: "Volcanis vs Shana" },
      allies: [{ name: "Pond", id: "pond" }],
      rivals: [{ name: "Shana", id: "shana" }],
      intro: "A God sent to watch over the younger Gods here on Earth.",
      desc: "The Old God",
      fullImg: "swordsayers/img/Volcanis-full.png",
      stats: { strength: 58, speed: 58, intelligence: 62, durability: 40, special: 40 }
    }
  },
  {
    id: "mouse",
    name: "Mouse",
    fullname: "Ichabod Zanzbo",
    img: "img/char/mouse_gvm_char.png",
    house: "Weber",
    cityname: "Lore, Lords",
    city: "assets/lore-GVM.png",
    job: "Olan Soldier",
    style: "Long Bo",
    weapon: "Bo",
    weaponshot: "",
    special: "Striker Shot",
    personality: "Eager",
    actionshot: "Bo Strike",
    actionshotlink: "swordsayers/img/YoshVMouse.png",
    gallery: "151",
    filter: "lords",
    page: {
      title: "Mouse",
      match: { img: "swordsayers/img/YoshVMouse.png", title: "Yosh V Mouse", alt: "Yosh vs Mouse" },
      allies: [{ name: "Seth", id: "seth" }],
      rivals: [{ name: "Yosh", id: "yosh" }],
      intro: "Ichabod Zanzbo a.k.a. Mouse is a young veteran fighter with alot to prove.",
      desc: "A great fighter who does it to prove he's the best.",
      fullImg: "swordsayers/img/Mouse-Full.png",
      stats: { strength: 58, speed: 49, intelligence: 68, durability: 45, special: 58 }
    }
  },
  {
    id: "stormheart",
    name: "Stormheart",
    fullname: "Stormheart",
    img: "img/char/stormheart_gvm_char.png",
    house: "None",
    cityname: "Unknown",
    city: "assets/unknown-GVM.png",
    job: "The Far Killer",
    style: "Time Sword",
    weapon: "Future Shock",
    weaponshot: "",
    special: "Tremor Slice",
    personality: "Dedicated",
    actionshot: "Seconds",
    actionshotlink: "swordsayers/img/IgnisVStormheart.png",
    gallery: "13",
    filter: "unknown",
    page: {
      title: "Stormheart",
      match: {
        img: "swordsayers/img/IgnisVStormheart.png",
        title: "Ignis V Stormheart",
        alt: "Ignis vs Stormheart"
      },
      allies: [{ name: "Delila", id: "delila" }],
      rivals: [{ name: "Ignis", id: "ignis" }],
      intro: "A man from a far away land nicknamed 'The Far Killer'",
      desc: "Seeming able to predict an opponents movements.",
      fullImg: "swordsayers/img/Stormheart-Full.png",
      stats: { strength: 40, speed: 72, intelligence: 63, durability: 35, special: 36 }
    }
  },
  {
    id: "lit-knight",
    name: "Lit",
    fullname: "Lit Knight",
    img: "img/char/lit_gvm_char.png",
    house: "Weber",
    cityname: "Lore, Lords",
    city: "assets/lore-GVM.png",
    job: "Sword Mage",
    style: "Magic Sword",
    weapon: "Sword & Dagger",
    weaponshot: "",
    special: "100 Slashes",
    personality: "Playful",
    actionshot: "Perfect Pose",
    actionshotlink: "swordsayers/img/LitVLunar.png",
    gallery: "200",
    filter: "lords",
    page: {
      title: "Lit Knight",
      match: { img: "swordsayers/img/LitVLunar.png", title: "Lit V Lunar", alt: "Lit Knight vs Lunar Knight" },
      allies: [{ name: "Ignis Weber", id: "ignis" }],
      rivals: [{ name: "Lunar Knight", id: "lunar-knight" }],
      intro: "The Lit Knight is a loyal soldier to the Weber empire and The Mage Queen Taur Weber. They are highly skilled in magic and swords.",
      desc: "Magestic and evasive in combat.",
      fullImg: "swordsayers/img/Lit-full.png",
      stats: { strength: 25, speed: 34, intelligence: 85, durability: 28, special: 63 }
    }
  },
  {
    id: "lunar-knight",
    name: "Wolf Soldier",
    fullname: "Lunar Solider",
    img: "img/char/wolf_knight_gvm_char.png",
    house: "Wolf",
    cityname: "Lune, Kreis",
    city: "assets/lune-GVM.png",
    job: "Werewolf",
    style: "Hard Claws",
    weapon: "WereCutters",
    weaponshot: "swordsayers/img/lem-weapon.png",
    special: "Chronos Punch",
    personality: "Angry",
    actionshot: "Were Dive",
    actionshotlink: "swordsayers/img/LitVLunar.png",
    gallery: "3",
    filter: "kreis",
    page: {
      title: "Lunar Knight",
      match: { img: "swordsayers/img/LitVLunar.png", title: "Lit V Lunar", alt: "Lit Knight vs Lunar Knight" },
      allies: [{ name: "Quint", id: "quint" }],
      rivals: [{ name: "Lit Knight", id: "lit-knight" }],
      intro: "The Lunar Knight is a loyal soldier to the Wolf empire and Wolf King Lem Bevin. They are big brutes that are heavilly armored and good at close combat.",
      desc: "Heavilly armored and dangerous.",
      fullImg: "swordsayers/img/Lunar-full.png",
      stats: { strength: 68, speed: 18, intelligence: 40, durability: 66, special: 42 }
    }
  },
  {
    id: "lars",
    name: "Lars",
    fullname: "Lars",
    img: "img/char/lars_gvm_char.png",
    house: "Wolf",
    cityname: "Lune, Kreis",
    city: "assets/lune-GVM.png",
    job: "Werewolf",
    style: "Hard Claws",
    weapon: "WereCutters",
    weaponshot: "swordsayers/img/lem-weapon.png",
    special: "Chronos Punch",
    personality: "Angry",
    actionshot: "Were Dive",
    actionshotlink: "swordsayers/img/LarsVMaxither.png",
    gallery: "3",
    filter: "kreis",
    page: {
      title: "Lars",
      match: { img: "swordsayers/img/LarsVMaxither.png", title: "Lars V Maxither", alt: "Lars vs Maxither" },
      allies: [{ name: "Yosh", id: "yosh" }],
      rivals: [{ name: "Maxither", id: "maxither" }],
      intro: "Former Lunar Knight trying to use the last bit power to destroy Gods on Earth.",
      desc: "Heavilly armored and dangerous.",
      fullImg: "swordsayers/img/Lars-Full.png",
      stats: { strength: 68, speed: 28, intelligence: 42, durability: 56, special: 32 }
    }
  },
  {
    id: "fara",
    name: "Fara",
    fullname: "Fara Fontaine",
    img: "img/char/fara_gvm_char.png",
    house: "Goth",
    cityname: "Vortex, Gradiis",
    city: "assets/vortex-GVM.png",
    job: "Celebrity Fighter",
    style: "Star Smash",
    weapon: "Diamond Claws",
    special: "Mincer",
    personality: "Glam",
    actionshot: "Super Smasher",
    actionshotlink: "swordsayers/img/BastionVFara.png",
    gallery: "669",
    filter: "gradis",
    page: {
      title: "Fara",
      match: { img: "swordsayers/img/BastionVFara.png", title: "Bastion V Fara", alt: "Bastion vs Fara" },
      allies: [{ name: "Bruno", id: "bruno" }],
      rivals: [{ name: "Bastion", id: "bastion" }],
      intro: "Fara Fontaine is the pop-star celebrity that went on a pilgrimage to this land with her Goth friends to fight the very best in the world.",
      desc: "The celebrity with claws",
      fullImg: "swordsayers/img/Fara-Full.png",
      stats: { strength: 34, speed: 41, intelligence: 23, durability: 34, special: 31 }
    }
  },
  {
    id: "quint",
    name: "Quint",
    fullname: "Quint",
    img: "img/char/quint_gvm_char.png",
    house: "Goth",
    cityname: "Lune, Kreis",
    city: "assets/lune-GVM.png",
    job: "Relaxed Fighter",
    style: "Hard Hitting",
    weapon: "The Bat",
    special: "Zu Kicks",
    personality: "Relaxed",
    actionshot: "Round House",
    actionshotlink: "swordsayers/img/QuintVBruno.png",
    gallery: "333",
    filter: "kreis",
    page: {
      title: "Quint",
      match: { img: "swordsayers/img/QuintVBruno.png", title: "Quint V Bruno", alt: "Quint vs Bruno" },
      allies: [{ name: "Grandle", id: "grandle" }],
      rivals: [{ name: "Bruno", id: "bruno" }],
      intro: "A fighter from the land of wolves that has a knack for style.",
      desc: "Goth Leader",
      fullImg: "swordsayers/img/Quint--Full.png",
      stats: { strength: 38, speed: 40, intelligence: 35, durability: 54, special: 18 }
    }
  },
  {
    id: "tesha",
    name: "Tesha",
    fullname: "Tesha",
    img: "img/char/tesha_gvm_char.png",
    house: "None",
    cityname: "Lune, Kreis",
    city: "assets/lune-GVM.png",
    job: "Mad Merchant",
    style: "Items",
    weapon: "Hammer and Feet",
    special: "Discount",
    personality: "Angry",
    actionshot: "Hammer Time",
    actionshotlink: "swordsayers/img/TeshaVEln-Delila.png",
    gallery: "330",
    filter: "kreis",
    page: {
      title: "Tesha",
      match: {
        img: "swordsayers/img/TeshaVEln-Delila.png",
        title: "Tesha V Eln-Delila",
        alt: "Tesha vs Eln-Delila"
      },
      allies: [{ name: "Lunar Knight", id: "lunar-knight" }],
      rivals: [{ name: "Eln-Delila", id: "eln-delila" }],
      intro: "Goods sold for a price and anger is given out freely without repose.",
      desc: "The Mad Merchant",
      fullImg: "swordsayers/img/Tesha-Full.png",
      stats: { strength: 56, speed: 39, intelligence: 43, durability: 45, special: 61 }
    }
  },
  {
    id: "bastion",
    name: "Bastion",
    fullname: "Bastion",
    img: "img/char/bastion_gvm_char.png",
    house: "None",
    cityname: "Lune, Kreis",
    city: "assets/lune-GVM.png",
    job: "Lion Exile",
    style: "Cutting",
    weapon: "Angry Sword",
    special: "100 Slashes",
    personality: "Still",
    actionshot: "Claw Strike",
    actionshotlink: "swordsayers/img/BastionVFara.png",
    gallery: "333",
    filter: "kreis",
    page: {
      title: "Bastion",
      match: { img: "swordsayers/img/BastionVFara.png", title: "Bastion V Fara", alt: "Bastion vs Fara" },
      allies: [{ name: "Bruno", id: "bruno" }],
      rivals: [{ name: "Fara", id: "fara" }],
      intro: "Bastion is a Lion exile who was raised by wolves. She is searching for the truth of what happened to her family.",
      desc: "Lion exile with a big sword.",
      fullImg: "swordsayers/img/Bastion-Full.png",
      stats: { strength: 41, speed: 46, intelligence: 43, durability: 46, special: 53 }
    }
  },
  {
    id: "bruno",
    name: "Bruno",
    fullname: "Bruno Moon",
    img: "img/char/bruno_gvm_char.png",
    house: "Goth",
    cityname: "Vortex, Gradiis",
    city: "assets/vortex-GVM.png",
    job: "Goth Leader",
    style: "Earth Breaker",
    weapon: "Bare Hands",
    special: "Massive",
    personality: "Obsessed",
    actionshot: "Evil Surge",
    actionshotlink: "swordsayers/img/QuintVBruno.png",
    gallery: "660",
    filter: "gradis",
    page: {
      title: "Bruno",
      match: { img: "swordsayers/img/QuintVBruno.png", title: "Quint V Bruno", alt: "Bruno vs Quint" },
      allies: [{ name: "Franker", id: "franker" }],
      rivals: [{ name: "Yosh", id: "yosh" }],
      intro: "Goth Leader and the one of the strongest fighters walking the Earth.",
      desc: "Goth Leader",
      fullImg: "swordsayers/img/Bruno-Full.png",
      stats: { strength: 68, speed: 25, intelligence: 51, durability: 50, special: 40 }
    }
  },
  {
    id: "franker",
    name: "Franker",
    fullname: "Franker Moon",
    img: "img/char/franker_gvm_char.png",
    house: "Goth",
    cityname: "Vortex, Gradiis",
    city: "assets/vortex-GVM.png",
    job: "Swift Gutter",
    style: "Sword Breaker",
    weapon: "Long Ax",
    weaponshot: "swordsayers/img/grandle-weapon.png",
    special: "Thrice Cut",
    personality: "Motivated",
    actionshot: "Ax Fury",
    actionshotlink: "swordsayers/img/FrankerVSeth.png",
    gallery: "665",
    filter: "gradis",
    page: {
      title: "Franker",
      match: { img: "swordsayers/img/FrankerVSeth.png", title: "Franker V Seth", alt: "Franker vs Seth" },
      allies: [{ name: "Tyree", id: "tyree" }],
      rivals: [{ name: "Seth", id: "seth" }],
      intro: "Franker (The Goth Butcher) is a travelling fighter looking for a way home money to return home.",
      desc: "Goth Warrior",
      fullImg: "swordsayers/img/Franker-Full.png",
      stats: { strength: 50, speed: 40, intelligence: 42, durability: 50, special: 23 }
    }
  },
  {
    id: "tyree",
    name: "Tyree",
    fullname: "Tyree Toth",
    img: "img/char/toth_gvm_char.png",
    house: "Goth",
    cityname: "Vortex, Gradiis",
    city: "assets/vortex-GVM.png",
    job: "Demon Hunter",
    style: "Large Smash",
    weapon: "Giant Hammer",
    weaponshot: "swordsayers/img/grandle-weapon.png",
    special: "Masher",
    personality: "Serious",
    actionshot: "Super Masher",
    actionshotlink: "swordsayers/img/DemoniVToth.png",
    gallery: "664",
    filter: "gradis",
    page: {
      title: "Tyree",
      match: { img: "swordsayers/img/DemoniVToth.png", title: "Demoni V Toth", alt: "Demoni vs Toth" },
      allies: [{ name: "Bruno", id: "bruno" }],
      rivals: [{ name: "Demoni", id: "demoni" }],
      intro: "A world renouned demon hunter on a crusade to rid the world of demons.",
      desc: "Demon hunter with grace and beauty.",
      fullImg: "swordsayers/img/Toth-Full.png",
      stats: { strength: 61, speed: 22, intelligence: 42, durability: 35, special: 16 }
    }
  },
  {
    id: "sparrow",
    name: "Sparrow",
    fullname: "Sparrow Wilkerson",
    img: "img/char/sparrow_gvm_char.png",
    house: "None",
    cityname: "Abya Yala, Jupiter",
    city: "assets/unknown-GVM.png",
    job: "Demon Hunter",
    style: "Demon Hunter",
    weapon: "Sparrow's Wing",
    weaponshot: "swordsayers/img/shana-weapon.png",
    special: "Demon Rig",
    personality: "Unmoving",
    actionshot: "Sparrow's Wing",
    actionshotlink: "swordsayers/img/SparrowVKendo.png",
    gallery: "7",
    filter: "unknown",
    page: {
      title: "Sparrow",
      match: { img: "swordsayers/img/SparrowVKendo.png", title: "Sparrow V Kendo", alt: "Sparrow vs Kendo" },
      rivals: [{ name: "Ripper", id: "ripper" }],
      intro: "A Demon Hunter looking for the most alpha demons in the world.",
      desc: "Demon Hunter",
      fullImg: "swordsayers/img/Sparrow-full.png",
      stats: { strength: 60, speed: 65, intelligence: 35, durability: 52, special: 56 }
    }
  },
  {
    id: "voorhies",
    name: "Voorhies",
    fullname: "Voorhies Direside",
    img: "img/char/voorhies_gvm_char.png",
    house: "Mastery",
    cityname: "Abya Yala, Jupiter",
    city: "assets/jupiter-GVM.png",
    job: "Mastery Disciple",
    style: "Slayer",
    weapon: "X-Caliber",
    special: "Robe Final",
    personality: "Sleek",
    actionshot: "Blood Drainer",
    actionshotlink: "swordsayers/img/SamsonVVoorhies.png",
    gallery: "7",
    filter: "ab",
    page: {
      title: "Voorhies",
      match: {
        img: "swordsayers/img/SamsonVVoorhies.png",
        title: "Samson V Voorhies",
        alt: "Samson vs Voorhies"
      },
      allies: [{ name: "Yosh", id: "yosh" }],
      rivals: [{ name: "Shana", id: "shana" }],
      intro: "Voorhies Direside is the oldest living heir the the Mastery (The Archive of Powerfull Swords).",
      desc: "A weapons master.",
      fullImg: "swordsayers/img/Voorhies-Full.png",
      stats: { strength: 70, speed: 60, intelligence: 70, durability: 35, special: 51 }
    }
  },
  {
    id: "robe",
    name: "Robe",
    fullname: "Robe Knight",
    img: "img/char/robe_knight_gvm_char.png",
    house: "Robe",
    cityname: "Abya Yala, Jupiter",
    city: "assets/jupiter-GVM.png",
    job: "Robe Swordsman",
    style: "Slicer",
    weapon: "Dual Swords",
    weaponshot: "swordsayers/img/grandle-weapon.png",
    special: "Last Fury",
    personality: "Confident",
    actionshot: "Robe Decider",
    actionshotlink: "swordsayers/img/GrandleVRobe.png",
    gallery: "6",
    filter: "ab",
    page: {
      title: "Robe Knight",
      match: { img: "swordsayers/img/GrandleVRobe.png", title: "Grandle V Robe", alt: "Grandle vs Robe Knight" },
      allies: [{ name: "Shana", id: "shana" }],
      intro: "The Robe Knight is trained to use many types of weapons. What they lack in defense, they make up for in speed and skill.",
      desc: "Just a Robe Knight commands dual blades and is average at just about everything.",
      fullImg: "swordsayers/img/Robe-Knight-Full.png",
      stats: { strength: 45, speed: 45, intelligence: 45, durability: 40, special: 30 }
    }
  },
  {
    id: "ignis",
    name: "Ignis",
    fullname: "Ignis Weber",
    img: "img/char/ignis_gvm_char.png",
    house: "Weber",
    cityname: "Lore, Lords",
    city: "assets/lore-GVM.png",
    job: "The Weber Prince",
    style: "Devil Fists",
    weapon: "Hand of Hell",
    weaponshot: "",
    special: "Morne",
    personality: "Calculating",
    actionshot: "Demonic Punch",
    actionshotlink: "swordsayers/img/IgnisVStormheart.png",
    gallery: "155",
    filter: "lords",
    stories: ["asunder"],
    page: {
      title: "Ignis Weber",
      match: {
        img: "swordsayers/img/IgnisVStormheart.png",
        title: "Ignis V Stormheart",
        alt: "Ignis vs Stormheart"
      },
      allies: [{ name: "Delila", id: "delila" }],
      rivals: [{ name: "Grandle", id: "grandle" }],
      intro: "Prince of Lore and heir to the Weber dynasty, Ignis is also a master of close-range fighting.",
      desc: "Ignis is immune to spells an most magic.",
      fullImg: "swordsayers/img/Ignis-Full.png",
      stats: { strength: 55, speed: 55, intelligence: 55, durability: 60, special: 71 },
      moves: [
        { img: "swordsayers/img/moves/ignis-m-1.png", title: "Move 1" },
        { img: "swordsayers/img/moves/ignis-m-2.png", title: "Move 2" },
        { img: "swordsayers/img/moves/ignis-m-3.png", title: "Move 3" },
        { img: "swordsayers/img/moves/ignis-m-4.png", title: "Move 4" }
      ]
    }
  },
  {
    id: "maxither",
    name: "Maxither",
    fullname: "Maxither",
    img: "img/char/maxither_gvm_char.png",
    house: "Hanor",
    cityname: "Hanor, Heaven's Edge",
    city: "assets/hanor-GVM.png",
    job: "The Chosen God",
    style: "God Fury",
    weapon: "Flame Splitter",
    weaponshot: "",
    special: "God STagger",
    personality: "Confident",
    actionshot: "Heart of Fury",
    actionshotlink: "swordsayers/img/LarsVMaxither.png",
    gallery: "14",
    filter: "hanor",
    page: {
      title: "Maxither",
      match: { img: "swordsayers/img/LarsVMaxither.png", title: "Lars V Maxither", alt: "Lars vs Maxither" },
      allies: [{ name: "Pond", id: "pond" }],
      rivals: [{ name: "Chris", id: "chris" }],
      intro: "The Chosen God sent here to test the limits of mere mortals.",
      desc: "The Chosen God",
      fullImg: "swordsayers/img/Maxither-Full.png",
      stats: { strength: 80, speed: 60, intelligence: 80, durability: 80, special: 10 }
    }
  },
  {
    id: "taur",
    name: "Taur",
    fullname: "Taur Weber",
    img: "img/char/taur_gvm_char.png",
    house: "Weber",
    cityname: "Lore, Lords",
    city: "assets/lore-GVM.png",
    job: "Weber Queen",
    style: "Mag Fang",
    weapon: "Venga",
    weaponshot: "swordsayers/img/taur-weapon.png",
    special: "Mag Stop",
    personality: "Loyal",
    actionshot: "Force",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "166",
    filter: "lords",
    stories: ["asunder"]
  },
  {
    id: "sol",
    name: "Sol",
    fullname: "Sol Weber",
    img: "img/char/sol_gvm_char.png",
    house: "Weber",
    cityname: "Lore, Lords",
    city: "assets/lore-GVM.png",
    job: "The AllKing",
    style: "God Fists",
    weapon: "Hand of God",
    weaponshot: "",
    special: "Cry",
    personality: "Stubborn",
    actionshot: "G.O.D.",
    actionshotlink: "swordsayers/img/Kendo-full.png",
    gallery: "17",
    filter: "lords"
  }
];

// ─── Swordsayers ────────────────────────────────────────────────────────────
window.GVM.swordsayers = {
  // The tournament cast, in the order the cards appear.
  roster: [
    "yosh", "samson", "grandle", "shana", "robe", "chris", "seth", "flow", "ripper",
    "delila", "eln-delila", "bruno", "franker", "tyree", "sparrow", "voorhies", "pond",
    "sordin", "demoni", "macabre-knight", "volcanis", "mouse", "stormheart", "lit-knight",
    "lunar-knight", "lars", "fara", "quint", "tesha", "bastion", "ignis", "maxither"
  ],

  // The SWORDSAYERS menu in the header of every Swordsayers page.
  // Each link is [text, path]. A page opens the league that lists it.
  menu: [
    {
      league: "Sever League",
      rounds: [
        {
          title: "BOUND 16",
          links: [
            ["First Rounds", "swordsayers/rounds/sever.html"],
            ["Grandle V. Robe Knight", "swordsayers/rounds/1/1.html"],
            ["Pond V. Delila Gida", "swordsayers/rounds/1/2.html"],
            ["Volcanis V. Shana", "swordsayers/rounds/1/3.html"],
            ["Sparrow V. Kendo", "swordsayers/rounds/1/4.html"],
            ["Flower V. Mac Knight", "swordsayers/rounds/1/5.html"],
            ["Lit V. Lunar Knight", "swordsayers/rounds/1/6.html"],
            ["Yosh Direside V. Mouse", "swordsayers/rounds/1/7.html"],
            ["Seth Gate V. Franker", "swordsayers/rounds/1/8.html"]
          ]
        },
        {
          title: "ARDENT 8",
          links: [
            ["Second Rounds", "swordsayers/rounds/sever2.html"],
            ["Grandle V. Pond", "swordsayers/rounds/1/1a.html"],
            ["Shana V. The Ripper", "swordsayers/rounds/1/2a.html"],
            ["Flower V. Lunar Knight", "swordsayers/rounds/1/3a.html"],
            ["Yosh V. Seth", "swordsayers/rounds/1/4a.html"]
          ]
        },
        {
          title: "BRAVE 4",
          links: [
            ["Third Rounds", "swordsayers/rounds/sever3.html"],
            ["Grandle V. The Ripper", "swordsayers/rounds/1/1b.html"],
            ["Yosh V. Flower", "swordsayers/rounds/1/2b.html"]
          ]
        },
        {
          title: "SEVER FINALS",
          links: [
            ["Fourth Rounds", "swordsayers/rounds/sever4.html"],
            ["Grandle V. Flower", "swordsayers/rounds/sever4.html"]
          ]
        }
      ]
    },
    {
      league: "Rigor League",
      rounds: [
        {
          title: "BOUND 16",
          links: [
            ["First Rounds", "swordsayers/rounds/rigor.html"],
            ["Ignis V. Stormheart", "swordsayers/rounds/2/1.html"],
            ["Demoni V. Tyree Toth", "swordsayers/rounds/2/2.html"],
            ["Quint V. Bruno Moon", "swordsayers/rounds/2/3.html"],
            ["Bastion V. Fara", "swordsayers/rounds/2/4.html"],
            ["Samson V. Voorhies", "swordsayers/rounds/2/5.html"],
            ["Eln-Delila V. Tesha", "swordsayers/rounds/2/6.html"],
            ["Sordin V. Christopher", "swordsayers/rounds/2/7.html"],
            ["Lars V. Maxither", "swordsayers/rounds/2/8.html"]
          ]
        },
        {
          title: "ARDENT 8",
          links: [
            ["Second Rounds", "swordsayers/rounds/rigor2.html"],
            ["Ignis V. Demoni", "swordsayers/rounds/2/1a.html"],
            ["Bastion V. Bruno", "swordsayers/rounds/2/2a.html"],
            ["Samson V. Delila", "swordsayers/rounds/2/3a.html"],
            ["Chris V. Maxither", "swordsayers/rounds/2/4a.html"]
          ]
        },
        {
          title: "BRAVE 4",
          links: [
            ["Third Rounds", "swordsayers/rounds/rigor3.html"],
            ["Ignis V. Bruno", "swordsayers/rounds/2/1b.html"],
            ["Maxi V. Eln Delila", "swordsayers/rounds/2/2b.html"]
          ]
        },
        {
          title: "RIGOR FINALS",
          links: [
            ["Fourth Rounds", "swordsayers/rounds/rigor4.html"],
            ["Ignis V. Maxither", "swordsayers/rounds/rigor4.html"]
          ]
        }
      ]
    },
    { league: "Final Match", links: [["Grandle V. Ignis", "swordsayers/rounds/finals.html"]] }
  ]
};

window.GVM.contact = `
  <section id="contact" class="py-4" aria-labelledby="contactTitle">
    <div class="container">
      <div class="text-center mb-4">
        <h2 id="contactTitle" class="h3 mb-2">Contact</h2>
        <p class="mb-0">Thank you so much for visiting. I hope you enjoy the characters and world of Gods V. Men!</p>
      </div>
      <div class="row justify-content-center g-3">
        <div class="col-12 col-sm-6 col-lg-auto d-flex">
          <a href="https://www.amazon.com/dp/B0DPVTSXRN" class="btn btn-cta-secondary w-100 px-3 py-3" target="_blank" rel="noopener noreferrer">GVM Merch</a>
        </div>
        <div class="col-12 col-sm-6 col-lg-auto d-flex">
          <a href="https://www.amazon.com/dp/B0DR9K1DTL" class="btn btn-cta-tertiary w-100 px-3 py-3" target="_blank" rel="noopener noreferrer">Greyvoth Merch</a>
        </div>
        <div class="col-12 col-sm-6 col-lg-auto d-flex">
          <a href="https://www.amazon.com/dp/B0F276HNG7" class="btn btn-cta-tertiary w-100 px-3 py-3" target="_blank" rel="noopener noreferrer">Drawsesh Merch</a>
        </div>
        <div class="col-12 col-sm-6 col-lg-auto d-flex">
          <a href="https://svc.lulu.com/?items=389d697f-d994-4966-a283-708763e5ae14" class="btn btn-cta-tertiary w-100 px-3 py-3" target="_blank" rel="noopener noreferrer">Artbook on Lulu</a>
        </div>
        <div class="col-12 col-sm-6 col-lg-auto d-flex">
          <a href="https://www.tiktok.com/@greyvoth" class="btn btn-cta-outline w-100 px-3 py-3" target="_blank" rel="noopener noreferrer">TikTok</a>
        </div>
        <div class="col-12 col-sm-6 col-lg-auto d-flex">
          <a href="https://www.youtube.com/user/riotgear2007" class="btn btn-cta-outline w-100 px-3 py-3" target="_blank" rel="noopener noreferrer">YouTube</a>
        </div>
      </div>
    </div>
  </section>`;