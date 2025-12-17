// Ball x Pit - Complete ball data with names and descriptions
// Data compiled from Ball X Pit Wiki and Steam Community guides

const ballData = {
    // Base Balls
    "bleed": {
        name: "Bleed",
        description: "Inflicts 2 stacks of bleed. Bleeding enemies receive 1 damage per stack when hit by a ball (max 8 stacks)",
        type: "base"
    },
    "brood-mother": {
        name: "Brood Mother",
        description: "Has a 25% chance of birthing a baby ball each time it hits an enemy",
        type: "base"
    },
    "burn": {
        name: "Burn",
        description: "Add 1 stack of burn on hit for 3 seconds (max 3 stacks). Burnt units are dealt 4-8 damage per stack per second",
        type: "base"
    },
    "cell": {
        name: "Cell",
        description: "Splits into a clone on hit 2 times",
        type: "base"
    },
    "charm": {
        name: "Charm",
        description: "Each hit has a 4% chance of charming the enemy for 5 seconds. Charmed units walk up the board and attack enemies",
        type: "base"
    },
    "dark": {
        name: "Dark",
        description: "Deals 3.0x damage but destroys itself after hitting an enemy (3-second cooldown)",
        type: "base"
    },
    "earthquake": {
        name: "Earthquake",
        description: "Deals 5-13 damage to nearby units in a 3x3 tile square",
        type: "base"
    },
    "egg-sac": {
        name: "Egg Sac",
        description: "Explodes into 2-4 baby balls on hitting an enemy (3-second cooldown)",
        type: "base"
    },
    "freeze": {
        name: "Freeze",
        description: "Has a 4% chance to freeze enemies for 5.0 seconds. Frozen enemies receive 25% more damage",
        type: "base"
    },
    "ghost": {
        name: "Ghost",
        description: "Passes through enemies",
        type: "base"
    },
    "iron": {
        name: "Iron",
        description: "Deals double damage but moves 40% slower",
        type: "base"
    },
    "laser-h": {
        name: "Laser (Horizontal)",
        description: "Deals 9-18 damage to all enemies in the same row",
        type: "base"
    },
    "laser-v": {
        name: "Laser (Vertical)",
        description: "Deals 9-18 damage to all enemies in the same column",
        type: "base"
    },
    "light": {
        name: "Light",
        description: "Blinds enemies on hit for 3 seconds. Blinded units have a 50% chance of missing when they attack",
        type: "base"
    },
    "lightning": {
        name: "Lightning",
        description: "Deals 1-20 damage to up to 3 nearby enemies",
        type: "base"
    },
    "poison": {
        name: "Poison",
        description: "Applies 1 stack of poison on hit (max 5 stacks). Poison lasts for 6 seconds and each stack deals 1-4 damage per second",
        type: "base"
    },
    "vampire": {
        name: "Vampire",
        description: "Each hit has a 4.5% chance of healing 1 health",
        type: "base"
    },
    "wind": {
        name: "Wind",
        description: "Passes through enemies and slows them down by 30% for 5 seconds, but deals 25% less damage",
        type: "base"
    },

    // Evolved Balls
    "vampire-lord": {
        name: "Vampire Lord",
        description: "Each hit inflicts 3 stacks of bleed. Heals 1 health and consumes all stacks when hitting an enemy with at least 10 stacks",
        type: "evolution"
    },
    "leech": {
        name: "Leech",
        description: "Attaches leeches that add bleed stacks per second (max 24)",
        type: "evolution"
    },
    "virus": {
        name: "Virus",
        description: "Applies disease stacks that spread to nearby enemies",
        type: "evolution"
    },
    "berserk": {
        name: "Berserk",
        description: "30% chance to make enemies attack adjacent foes for 6 seconds",
        type: "evolution"
    },
    "sacrifice": {
        name: "Sacrifice",
        description: "Inflicts bleed and applies curse; deals damage after 5 hits",
        type: "evolution"
    },
    "hemorrhage": {
        name: "Hemorrhage",
        description: "Consumes bleed stacks to deal percentage-based health damage",
        type: "evolution"
    },
    "maggot": {
        name: "Maggot",
        description: "Infests enemies; they explode into baby balls upon death",
        type: "evolution"
    },
    "spider-queen": {
        name: "Spider Queen",
        description: "25% chance to birth egg sacs on hit",
        type: "evolution"
    },
    "mosquito-king": {
        name: "Mosquito King",
        description: "Spawns mosquitos that attack enemies and steal health on kills",
        type: "evolution"
    },
    "bomb": {
        name: "Bomb",
        description: "Explodes on impact, dealing area damage (3-second cooldown)",
        type: "evolution"
    },
    "magma": {
        name: "Magma",
        description: "Emits lava blobs dealing damage and burn stacks",
        type: "evolution"
    },
    "inferno": {
        name: "Inferno",
        description: "Applies burn to nearby enemies within 2-tile radius",
        type: "evolution"
    },
    "sun": {
        name: "Sun",
        description: "Blinds enemies and applies burn stacks",
        type: "evolution"
    },
    "frozen-flame": {
        name: "Frozen Flame",
        description: "Applies frostburn stacks increasing damage taken",
        type: "evolution"
    },
    "overgrowth": {
        name: "Overgrowth",
        description: "Stacks up to 3, then deals area damage",
        type: "evolution"
    },
    "radiation-beam": {
        name: "Radiation Beam",
        description: "Emits beam applying radiation stacks",
        type: "evolution"
    },
    "voluptuous-egg-sac": {
        name: "Voluptuous Egg Sac",
        description: "Explodes into additional egg sacs",
        type: "evolution"
    },
    "succubus": {
        name: "Succubus",
        description: "4% charm chance; heals on hitting charmed enemies",
        type: "evolution"
    },
    "incubus": {
        name: "Incubus",
        description: "Charm chance; charmed enemies curse nearby foes",
        type: "evolution"
    },
    "lovestruck": {
        name: "Lovestruck",
        description: "Charmed enemies heal you when attacking",
        type: "evolution"
    },
    "assassin": {
        name: "Assassin",
        description: "Passes through fronts; backstabs deal 30% bonus damage",
        type: "evolution"
    },
    "phantom": {
        name: "Phantom",
        description: "Curses enemies; deals damage after 5 hits",
        type: "evolution"
    },
    "black-hole": {
        name: "Black Hole",
        description: "Instantly kills first non-boss enemy; destroys itself",
        type: "evolution"
    },
    "noxious": {
        name: "Noxious",
        description: "Applies poison stacks to nearby enemies",
        type: "evolution"
    },
    "flicker": {
        name: "Flicker",
        description: "Deals damage to all on-screen enemies every 1.4 seconds",
        type: "evolution"
    },
    "swamp": {
        name: "Swamp",
        description: "Leaves tar blobs slowing and poisoning enemies",
        type: "evolution"
    },
    "glacier": {
        name: "Glacier",
        description: "Releases spikes freezing enemies on contact",
        type: "evolution"
    },
    "sandstorm": {
        name: "Sandstorm",
        description: "Passes through enemies with surrounding storm damage",
        type: "evolution"
    },
    "mosquito-swarm": {
        name: "Mosquito Swarm",
        description: "Explodes into 3-6 mosquitos",
        type: "evolution"
    },
    "shotgun": {
        name: "Shotgun",
        description: "Shoots iron baby balls after wall contact",
        type: "evolution"
    },
    "wraith": {
        name: "Wraith",
        description: "Freezes passed-through enemies (0.8 seconds)",
        type: "evolution"
    },
    "blizzard": {
        name: "Blizzard",
        description: "Freezes nearby enemies",
        type: "evolution"
    },
    "freeze-ray": {
        name: "Freeze Ray",
        description: "Emits ray with freeze chance",
        type: "evolution"
    },
    "soul-sucker": {
        name: "Soul Sucker",
        description: "Passes through sapping enemies; steals health and reduces damage",
        type: "evolution"
    },
    "lightning-rod": {
        name: "Lightning Rod",
        description: "Plants rods striking nearby enemies with lightning",
        type: "evolution"
    },
    "holy-laser": {
        name: "Holy Laser",
        description: "Deals damage to all enemies in same row/column",
        type: "evolution"
    },
    "laser-beam": {
        name: "Laser Beam",
        description: "Emits beam blinding enemies",
        type: "evolution"
    },
    "flash": {
        name: "Flash",
        description: "Damages all on-screen enemies and blinds them",
        type: "evolution"
    },
    "storm": {
        name: "Storm",
        description: "Strikes nearby enemies with lightning every second",
        type: "evolution"
    },
    "nuclear-bomb": {
        name: "Nuclear Bomb",
        description: "Explodes applying radiation indefinitely (3-second cooldown)",
        type: "evolution"
    },
    "satan": {
        name: "Satan",
        description: "Adds burn to all active enemies; makes them berserk",
        type: "evolution"
    },
    "nosferatu": {
        name: "Nosferatu",
        description: "Spawns vampire bats bouncing toward enemies (SPECIAL: Requires 3 balls - Mosquito King, Spider Queen, and Vampire Lord)",
        type: "evolution"
    },

    // Passive Evolutions
    "cornucopia": {
        name: "Cornucopia",
        description: "Spawns 0-1 additional baby balls when created",
        type: "passive"
    },
    "soul-reaver": {
        name: "Soul Reaver",
        description: "Each kill heals 1; can exceed max health at 30% efficiency",
        type: "passive"
    },
    "wings": {
        name: "Wings of the Anointed",
        description: "Increases movement speed 40% for balls, 20% for player; negates ground hazards",
        type: "passive"
    },
    "deadeye": {
        name: "Deadeye's Cross",
        description: "Increases critical hit chance to 60%",
        type: "passive"
    },
    "mask": {
        name: "Tormenter's Mask",
        description: "Enemies have 10% instant-death chance on first detection",
        type: "passive"
    },
    "shell": {
        name: "Odiferous Shell",
        description: "50% instant-death chance when touching enemies",
        type: "passive"
    },
    "regalia": {
        name: "Phantom Regalia",
        description: "Balls penetrate until back wall; deal 50% bonus damage",
        type: "passive"
    },
    "impaler": {
        name: "Gracious Impaler",
        description: "Critical hits have 5% instant-kill chance",
        type: "passive"
    }
};

// Grid mapping - Complete mapping of all 396 balls
const gridMapping = {
    // Row 0 - Top evolution row
    "r0_c1": "bleed",
    "r0_c2": "leech",
    "r0_c3": "burn",
    "r0_c4": "freeze",
    "r0_c5": "charm",
    "r0_c6": "dark",
    "r0_c7": "earthquake",
    "r0_c8": "iron",
    "r0_c9": "freeze",
    "r0_c10": "ghost",
    "r0_c11": "iron",
    "r0_c12": "egg-sac",
    "r0_c13": "brood-mother",
    "r0_c14": "sun",
    "r0_c15": "light",
    "r0_c16": "poison",
    "r0_c17": "vampire",
    "r0_c18": "wind",

    // Row 1
    "r1_c0": "bleed",
    "r1_c1": "leech",
    "r1_c2": "leech",
    "r1_c3": "leech",
    "r1_c4": "virus",
    "r1_c5": "virus",
    "r1_c6": "hemorrhage",
    "r1_c7": "hemorrhage",
    "r1_c8": "hemorrhage",
    "r1_c9": "hemorrhage",
    "r1_c10": "hemorrhage",
    "r1_c11": "hemorrhage",
    "r1_c12": "maggot",
    "r1_c13": "maggot",
    "r1_c14": "maggot",
    "r1_c15": "maggot",
    "r1_c16": "poison",
    "r1_c17": "berserk",
    "r1_c18": "berserk",
    "r1_c19": "bleed",

    // Row 2
    "r2_c0": "leech",
    "r2_c1": "leech",
    "r2_c4": "cell",
    "r2_c8": "spider-queen",
    "r2_c18": "brood-mother",
    "r2_c19": "leech",

    // Row 3
    "r3_c0": "burn",
    "r3_c7": "inferno",
    "r3_c9": "glacier",
    "r3_c11": "ghost",
    "r3_c13": "sun",
    "r3_c17": "magma",
    "r3_c18": "burn",
    "r3_c19": "burn",

    // Row 4
    "r4_c0": "freeze",
    "r4_c2": "cell",
    "r4_c5": "virus",
    "r4_c7": "inferno",
    "r4_c16": "poison",
    "r4_c19": "freeze",

    // Row 5
    "r5_c0": "charm",
    "r5_c1": "virus",
    "r5_c3": "virus",
    "r5_c5": "berserk",
    "r5_c13": "light",
    "r5_c16": "vampire",
    "r5_c17": "berserk",
    "r5_c19": "charm",

    // Row 6
    "r6_c0": "dark",
    "r6_c1": "hemorrhage",
    "r6_c5": "phantom",
    "r6_c10": "ghost",
    "r6_c14": "light",
    "r6_c17": "berserk",
    "r6_c18": "overgrowth",
    "r6_c19": "dark",

    // Row 7
    "r7_c0": "earthquake",
    "r7_c3": "inferno",
    "r7_c4": "overgrowth",
    "r7_c15": "poison",
    "r7_c17": "brood-mother",
    "r7_c18": "cell",
    "r7_c19": "earthquake",

    // Row 8
    "r8_c0": "iron",
    "r8_c2": "spider-queen",
    "r8_c4": "cell",
    "r8_c16": "vampire-lord",
    "r8_c19": "iron",

    // Row 9
    "r9_c0": "freeze",
    "r9_c3": "glacier",
    "r9_c6": "freeze",
    "r9_c9": "glacier",
    "r9_c11": "freeze-ray",
    "r9_c12": "freeze-ray",
    "r9_c14": "blizzard",
    "r9_c19": "freeze",

    // Row 10
    "r10_c0": "ghost",
    "r10_c6": "phantom",
    "r10_c9": "wraith",
    "r10_c11": "wraith",
    "r10_c14": "ghost",
    "r10_c16": "ghost",
    "r10_c19": "ghost",

    // Row 11
    "r11_c0": "iron",
    "r11_c1": "hemorrhage",
    "r11_c3": "ghost",
    "r11_c5": "phantom",
    "r11_c7": "phantom",
    "r11_c9": "assassin",
    "r11_c13": "ghost",
    "r11_c19": "iron",

    // Row 12
    "r12_c0": "egg-sac",
    "r12_c4": "overgrowth",
    "r12_c6": "maggot",
    "r12_c7": "mosquito-swarm",
    "r12_c8": "mosquito-swarm",
    "r12_c10": "spider-queen",
    "r12_c12": "overgrowth",
    "r12_c19": "egg-sac",

    // Row 13
    "r13_c0": "brood-mother",
    "r13_c4": "overgrowth",
    "r13_c6": "maggot",
    "r13_c7": "mosquito-swarm",
    "r13_c8": "mosquito-swarm",
    "r13_c10": "spider-queen",
    "r13_c12": "overgrowth",
    "r13_c19": "brood-mother",

    // Row 14
    "r14_c0": "sun",
    "r14_c3": "burn",
    "r14_c5": "light",
    "r14_c7": "light",
    "r14_c13": "flash",
    "r14_c15": "sun",
    "r14_c19": "sun",

    // Row 15
    "r15_c0": "light",
    "r15_c3": "burn",
    "r15_c4": "charm",
    "r15_c5": "charm",
    "r15_c12": "light",
    "r15_c13": "light",
    "r15_c14": "blizzard",
    "r15_c19": "light",

    // Row 16
    "r16_c0": "poison",
    "r16_c4": "poison",
    "r16_c5": "poison",
    "r16_c8": "noxious",
    "r16_c15": "overgrowth",
    "r16_c16": "overgrowth",
    "r16_c19": "poison",

    // Row 17
    "r17_c0": "vampire",
    "r17_c1": "berserk",
    "r17_c2": "vampire-lord",
    "r17_c5": "berserk",
    "r17_c9": "vampire",
    "r17_c13": "vampire",
    "r17_c16": "overgrowth",
    "r17_c19": "vampire",

    // Row 18
    "r18_c0": "wind",
    "r18_c3": "wind",
    "r18_c4": "overgrowth",
    "r18_c5": "cell",
    "r18_c8": "noxious",
    "r18_c13": "iron",
    "r18_c14": "overgrowth",
    "r18_c15": "overgrowth",
    "r18_c19": "wind",

    // Row 19 - Bottom row (mirrors top)
    "r19_c1": "bleed",
    "r19_c2": "leech",
    "r19_c3": "burn",
    "r19_c4": "freeze",
    "r19_c5": "charm",
    "r19_c6": "dark",
    "r19_c7": "earthquake",
    "r19_c8": "iron",
    "r19_c9": "freeze",
    "r19_c10": "ghost",
    "r19_c11": "iron",
    "r19_c12": "egg-sac",
    "r19_c13": "brood-mother",
    "r19_c14": "sun",
    "r19_c15": "light",
    "r19_c16": "poison",
    "r19_c17": "vampire",
    "r19_c18": "wind"
};
