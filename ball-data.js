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
    "wings-of-the-anointed": {
        name: "Wings of the Anointed",
        description: "Increases movement speed 40% for balls, 20% for player; negates ground hazards",
        type: "passive"
    },
    "deadeyes-cross": {
        name: "Deadeye's Cross",
        description: "Increases critical hit chance to 60%",
        type: "passive"
    },
    "tormenters-mask": {
        name: "Tormenter's Mask",
        description: "Enemies have 10% instant-death chance on first detection",
        type: "passive"
    },
    "odiferous-shell": {
        name: "Odiferous Shell",
        description: "50% instant-death chance when touching enemies",
        type: "passive"
    },
    "phantom-regalia": {
        name: "Phantom Regalia",
        description: "Balls penetrate until back wall; deal 50% bonus damage",
        type: "passive"
    },
    "gracious-impaler": {
        name: "Gracious Impaler",
        description: "Critical hits have 5% instant-kill chance",
        type: "passive"
    },

    // Empty/Unknown
    "empty": {
        name: "Empty",
        description: "No ball in this position",
        type: "empty"
    }
};

// Grid mapping (row, column) to ball ID
// This will need to be populated based on the actual chart positions
const gridMapping = {
    // Format: "r{row}_c{col}": "ball-id"
    // Example positions - these need to be verified against the actual chart
};
