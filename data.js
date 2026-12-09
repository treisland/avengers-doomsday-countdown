// Strictly in-universe Marvel Cinematic Universe (MCU) data.
// Zero real-world actor, cast, or production references.

const DOOMSDAY_TARGET_ISO = "2026-12-18T00:00:00";
const ENDGAME_EPOCH_ISO = "2023-10-01T00:00:00"; // In-universe Blip era anchor

const DOSSIERS = [
  {
    id: "doctor-doom",
    image: "https://cdn.marvel.com/content/2x/avengersdoomsday_lob_mas_mob_03.webp",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "DOCTOR DOOM",
    subtitle: "Victor Von Doom // Sovereign of Latveria",
    universe: "MULTIVERSAL THREAT",
    status: "OMEGA ALERT",
    accent: "emerald",
    summary:
      "Armored monarch, master of both bleeding-edge hyper-science and the mystic arts. Driven by an unyielding conviction that only his absolute rule can save a collapsing multiverse from total annihilation.",
    intelLabel: "THREAT VECTOR",
    intelValue: "Sorcery + Technopathy + Incursion Mastery",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M32 6L52 16V34C52 46 43 55 32 58C21 55 12 46 12 34V16L32 6Z" />
        <path d="M20 26L28 29L22 33Z" fill="currentColor" />
        <path d="M44 26L36 29L42 33Z" fill="currentColor" />
        <path d="M23 41H41M25 45H39M28 49H36" stroke-linecap="round" />
        <path d="M32 6V18" stroke-linecap="round" />
      </svg>
    `,
  },
  {
    id: "sacred-timeline-shatter",
    image: "images/sacred_timeline_shatter_1796778531543.jpg",
    type: "event",
    categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
    title: "SHATTERING OF THE SACRED TIMELINE",
    subtitle: "Citadel at the End of Time",
    universe: "TVA / END OF TIME",
    status: "TIMELINE FRACTURED",
    accent: "emerald",
    summary:
      "When Sylvie struck down He Who Remains, the Temporal Loom lost its singular control. Countless parallel branches erupted simultaneously, reopening the multiverse to warring variants and existential incursions.",
    intelLabel: "MULTIVERSAL IMPACT",
    intelValue: "Infinite Branching Realities Unleashed",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M10 32H54" stroke-linecap="round" />
        <path d="M22 32C28 20 38 14 52 12" stroke-linecap="round" />
        <path d="M26 32C34 42 42 48 54 50" stroke-linecap="round" />
        <path d="M18 32C24 26 28 18 36 10" stroke-linecap="round" stroke-dasharray="3 3" />
        <circle cx="22" cy="32" r="4" fill="currentColor" />
      </svg>
    `,
  },
  {
    id: "captain-america-sam",
    image: "https://cdn.marvel.com/content/2x/poster_6368443549112_83dec3a764b2378742a11fc25050ad07_3.webp",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "CAPTAIN AMERICA",
    subtitle: "Sam Wilson // Shield & EXO-7 Wings",
    universe: "EARTH-616",
    status: "ACTIVE // REBUILDING",
    accent: "crimson",
    summary:
      "Chosen successor to Steve Rogers, Sam Wilson took up the vibranium shield after confronting the Global Repatriation Council. Now tasked with assembling a new Avengers line-up amid rising global and adamantium tensions.",
    intelLabel: "KEY DIRECTIVE",
    intelValue: "Reconstitute Earth's Mightiest Heroes",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <circle cx="32" cy="32" r="22" />
        <circle cx="32" cy="32" r="15" />
        <circle cx="32" cy="32" r="8" />
        <polygon points="32,25 34,30 39,30 35,33 36.5,38 32,35 27.5,38 29,33 25,30 30,30" fill="currentColor" />
      </svg>
    `,
  },
  {
    id: "the-blip-aftermath",
    image: "images/the_blip_aftermath_1796778541469.jpg",
    type: "event",
    categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
    title: "THE BLIP & GLOBAL RESURGENCE",
    subtitle: "Post-2023 Societal Upheaval",
    universe: "EARTH-616",
    status: "RESOLVED // SCARS REMAIN",
    accent: "gold",
    summary:
      "Half of all living beings returned five years after Thanos's snap, overwhelming borders, governments, and resources. The chaos birthed the Flag Smashers, eroded trust in institutions, and fractured the original Avengers.",
    intelLabel: "MULTIVERSAL IMPACT",
    intelValue: "Power Vacuum & Rise of Secret Factions",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <circle cx="32" cy="32" r="20" stroke-dasharray="5 3" />
        <path d="M32 16V32L42 38" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M14 20L10 14M50 20L54 14M32 8V12" stroke-linecap="round" />
      </svg>
    `,
  },
  {
    id: "loki-god-of-stories",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "LOKI",
    subtitle: "God of Stories // Keeper of the Multiverse",
    universe: "END OF TIME",
    status: "ASCENDED",
    accent: "emerald",
    summary:
      "After mastering time-slipping across centuries, Loki destroyed the failing Temporal Loom and seized the dying timeline strands himself—weaving them into a living Yggdrasil at the End of Time.",
    intelLabel: "CURRENT POSTURE",
    intelValue: "Sustaining All Branches; TVA Watching Doom",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M22 48C14 34 14 16 20 8C22 18 26 24 32 24C38 24 42 18 44 8C50 16 50 34 42 48" stroke-linecap="round" />
        <path d="M32 24V54" stroke-linecap="round" />
        <path d="M32 38L22 30M32 38L42 30" stroke-linecap="round" />
      </svg>
    `,
  },
  {
    id: "westview-scarlet-witch",
    image: "images/westview_scarlet_witch_1796778536247.jpg",
    type: "event",
    categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
    title: "WESTVIEW ANOMALY & DARKHOLD FALL",
    subtitle: "Hex Creation & Mount Wundagore",
    universe: "EARTH-616 / 838",
    status: "SCARLET WITCH PRESUMED FALLEN",
    accent: "crimson",
    summary:
      "Grief-stricken after Endgame, Wanda Maximoff unconsciously ensnared Westview in Chaos Magic. Corrupted by the Darkhold, she later dreamwalked across Earth-838, slaughtering its Illuminati before collapsing Wundagore.",
    intelLabel: "MULTIVERSAL IMPACT",
    intelValue: "Darkhold Destroyed Across All Realities",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M16 44L22 20L32 30L42 20L48 44" stroke-linejoin="round" />
        <path d="M26 16L32 8L38 16" stroke-linejoin="round" />
        <circle cx="32" cy="40" r="6" />
      </svg>
    `,
  },
  {
    id: "doctor-strange",
    image: "https://cdn.marvel.com/content/2x/doctorstrangeinthemultiverseofmadness_lob_mas_mob_08b.webp",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "DOCTOR STRANGE",
    subtitle: "Stephen Strange // Master of Mystic Arts",
    universe: "EARTH-616 / DARK DIMENSION",
    status: "OFF-WORLD // INCURSION DUTY",
    accent: "crimson",
    summary:
      "Having survived the Sinister Strange incursion and gained a third eye from the Darkhold, Strange departed Earth with Clea to repair a catastrophic tear between universes before reality collapses.",
    intelLabel: "KEY DIRECTIVE",
    intelValue: "Containing Multiversal Incursions",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <circle cx="32" cy="32" r="20" />
        <path d="M14 32C22 20 42 20 50 32C42 44 22 44 14 32Z" />
        <circle cx="32" cy="32" r="5" fill="currentColor" />
      </svg>
    `,
  },
  {
    id: "spiderman-memory-wipe",
    image: "images/spiderman_memory_wipe_1796778553803.jpg",
    type: "event",
    categoryLabel: "POST-ENDGAME EVENT // PHASE IV",
    title: "THE MULTIVERSE MEMORY WIPE",
    subtitle: "Statue of Liberty Rift",
    universe: "EARTH-616",
    status: "CONTAINED AT GREAT COST",
    accent: "crimson",
    summary:
      "A botched Runes of Kof-Kol spell pulled villains and Spider-Men from adjacent universes into New York. To seal the cracking sky, Doctor Strange erased all knowledge of Peter Parker's identity from Earth-616.",
    intelLabel: "MULTIVERSAL IMPACT",
    intelValue: "First Major Breach of Earth-616 Borders",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <circle cx="32" cy="32" r="22" />
        <path d="M32 10V54M10 32H54M16 16L48 48M48 16L16 48" />
        <circle cx="32" cy="32" r="9" />
      </svg>
    `,
  },
  {
    id: "fantastic-four",
    image: "https://cdn.marvel.com/content/2x/mvsrc004-001_a07_mobile_masthead.webp",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "THE FANTASTIC FOUR",
    subtitle: "Reed Richards, Sue Storm, Johnny Storm, Ben Grimm",
    universe: "EARTH-828",
    status: "INTERDIMENSIONAL",
    accent: "gold",
    summary:
      "Pioneering cosmic explorers and Earth-828's foremost defenders. Equipped with unmatched intellect, cosmic-ray abilities, and experimental bridge technology that places them directly in Doctor Doom's path.",
    intelLabel: "KEY DIRECTIVE",
    intelValue: "Dimensional Survival & Galactus Aftermath",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4">
        <circle cx="32" cy="32" r="22" />
        <path d="M36 46V18L20 36H42" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    `,
  },
  {
    id: "tiamut-adamantium",
    image: "https://cdn.marvel.com/content/2x/eternals_ar_mas_mob_01.webp",
    type: "event",
    categoryLabel: "POST-ENDGAME EVENT // PHASE IV-V",
    title: "TIAMUT EMERGENCE & ADAMANTIUM",
    subtitle: "Indian Ocean Celestial Mass",
    universe: "EARTH-616",
    status: "GEOPOLITICAL FLASHPOINT",
    accent: "gold",
    summary:
      "The Eternals halted the Emergence by turning the Celestial Tiamut to marble mid-birth. World powers soon discovered the island held adamantium—sparking an international arms race and diplomatic crisis.",
    intelLabel: "MULTIVERSAL IMPACT",
    intelValue: "Adamantium Arms Race & Red Hulk Incident",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M10 48H54" stroke-linecap="round" />
        <path d="M18 48L26 22L32 14L38 22L46 48" stroke-linejoin="round" />
        <circle cx="32" cy="28" r="3" fill="currentColor" />
      </svg>
    `,
  },
  {
    id: "thor-odinson",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "THOR ODINSON",
    subtitle: "God of Thunder // Protector with Love",
    universe: "EARTH-616 / COSMOS",
    status: "ACTIVE // COSMIC PATROL",
    accent: "gold",
    summary:
      "Having overcome grief and defeated Gorr the God Butcher, Thor regained his purpose raising Gorr's resurrected daughter, Love. Wielding Stormbreaker, he remains one of the few original Avengers still standing.",
    intelLabel: "KEY DIRECTIVE",
    intelValue: "Cosmic Defense & Legacy Protection",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <rect x="18" y="12" width="28" height="16" rx="2" />
        <path d="M32 28V52" stroke-width="3" stroke-linecap="round" />
        <path d="M24 20H40" stroke-linecap="round" />
      </svg>
    `,
  },
  {
    id: "tva-anchor-crisis",
    type: "event",
    categoryLabel: "POST-ENDGAME EVENT // PHASE V",
    title: "THE VOID & ANCHOR BEING CRISIS",
    subtitle: "Time Ripper Incident",
    universe: "EARTH-10005 / THE VOID",
    status: "STABILIZED BY TVA",
    accent: "emerald",
    summary:
      "Rogue TVA agent Paradox tried to accelerate Earth-10005's decay after its Anchor Being died. Deadpool and a variant Wolverine thwarted the Time Ripper, proving timelines can be stabilized—but remain fragile.",
    intelLabel: "MULTIVERSAL IMPACT",
    intelValue: "Anchor Beings Identified as Reality Keystones",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M20 12H44L32 32L44 52H20L32 32L20 12Z" stroke-linejoin="round" />
        <path d="M16 12H48M16 52H48" stroke-linecap="round" />
      </svg>
    `,
  },
  {
    id: "spiderman-peter",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "SPIDER-MAN",
    subtitle: "Peter Parker // Friendly Neighborhood Vigilante",
    universe: "EARTH-616",
    status: "ACTIVE // UNTRACKED",
    accent: "crimson",
    summary:
      "With Stark tech gone and no one alive remembering his true name, Peter Parker returned to his roots in a hand-stitched suit—patrolling New York alone while carrying the burden of multiversal loss.",
    intelLabel: "CURRENT POSTURE",
    intelValue: "Off-Grid Street Defender",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <ellipse cx="32" cy="32" rx="8" ry="12" fill="currentColor" />
        <path d="M24 26L12 16M24 32H10M24 38L12 48" stroke-linecap="round" />
        <path d="M40 26L52 16M40 32H54M40 38L52 48" stroke-linecap="round" />
      </svg>
    `,
  },
  {
    id: "new-avengers-formation",
    image: "https://cdn.marvel.com/content/2x/thenewavengers_lob_mas_mob_02.webp",
    type: "event",
    categoryLabel: "POST-ENDGAME EVENT // PHASE V",
    title: "THE SENTRY & NEW AVENGERS",
    subtitle: "The Void Over Manhattan",
    universe: "EARTH-616",
    status: "RECENTLY CONCLUDED",
    accent: "crimson",
    summary:
      "A covert O.X.E. super-soldier experiment unleashed The Void upon New York. An unlikely squad—Yelena Belova, Bucky Barnes, Red Guardian, Ghost, and U.S. Agent—entered the darkness to save Bob and emerged as a new Avengers unit.",
    intelLabel: "MULTIVERSAL IMPACT",
    intelValue: "Dual Avengers Claims & Sentry Containment",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M32 10V54M13 21L51 43M51 21L13 43" stroke-width="3" stroke-linecap="round" />
        <circle cx="32" cy="32" r="22" stroke-dasharray="4 4" />
      </svg>
    `,
  },
  {
    id: "shuri-black-panther",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "BLACK PANTHER",
    subtitle: "Shuri // Protector of Wakanda",
    universe: "EARTH-616",
    status: "ACTIVE // SOVEREIGN",
    accent: "gold",
    summary:
      "Synthesizing a new Heart-Shaped Herb after Namor's assault, Shuri assumed the mantle of Black Panther. She balances Wakanda's technological supremacy with a secret alliance with Talokan.",
    intelLabel: "KEY DIRECTIVE",
    intelValue: "Vibranium Defense & Global Deterrence",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <path d="M18 16L24 24H40L46 16L48 36L32 52L16 36L18 16Z" stroke-linejoin="round" />
        <path d="M23 33L28 36M41 33L36 36" stroke-linecap="round" />
      </svg>
    `,
  },
  {
    id: "captain-marvel-breach",
    image: "https://cdn.marvel.com/content/2x/themarvels_imax_digital_supplemental_tix_v3_lg.webp",
    type: "character",
    categoryLabel: "CHARACTER DOSSIER",
    title: "CAPTAIN MARVEL",
    subtitle: "Carol Danvers // Cosmic Vanguard",
    universe: "EARTH-616",
    status: "ACTIVE // BREACH WATCH",
    accent: "gold",
    summary:
      "After reigniting Hala's dying sun and losing Monica Rambeau through a space-time tear caused by the Quantum Bands, Carol Danvers now monitors cosmic anomalies linking Earth-616 to parallel realities.",
    intelLabel: "KEY DIRECTIVE",
    intelValue: "Recovering Monica & Tracking Space-Time Tears",
    emblem: `
      <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.2">
        <polygon points="32,8 37,24 54,24 40,34 45,52 32,41 19,52 24,34 10,24 27,24" stroke-linejoin="round" />
      </svg>
    `,
  },
];
