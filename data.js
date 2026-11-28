const heroes = [
    { name: "Miya", role: "Marksman", damageType: "Physical" },
    { name: "Balmond", role: "Fighter", damageType: "Physical" },
    { name: "Nana", role: "Mage", damageType: "Magic" },
    { name: "Tigreal", role: "Tank", damageType: "Physical" },
    { name: "Alucard", role: "Assassin", damageType: "Physical" },
    { name: "Karina", role: "Assassin", damageType: "Magic" },
    { name: "Eudora", role: "Mage", damageType: "Magic" },
    { name: "Zilong", role: "Fighter", damageType: "Physical" },
    { name: "Layla", role: "Marksman", damageType: "Physical" },
    { name: "Franco", role: "Tank", damageType: "Physical" },
    { name: "Esmeralda", role: "Mage/Tank", damageType: "Magic", highRegen: true },
    { name: "Estes", role: "Support", damageType: "Magic", highRegen: true },
    { name: "Gusion", role: "Assassin", damageType: "Magic" },
    { name: "Chou", role: "Fighter", damageType: "Physical" },
    { name: "Beatrix", role: "Marksman", damageType: "Physical" },
    { name: "Lancelot", role: "Assassin", damageType: "Physical" },
    { name: "Ling", role: "Assassin", damageType: "Physical" },
    { name: "Wanwan", role: "Marksman", damageType: "Physical" },
    { name: "Yve", role: "Mage", damageType: "Magic" },
    { name: "Valentina", role: "Mage", damageType: "Magic" }
];

const items = {
    Physical: [
        { name: "Blade of Despair", stat: "High Physical Attack" },
        { name: "Berserker's Fury", stat: "Crit Chance/Damage" },
        { name: "Endless Battle", stat: "True Damage/Sustain" },
        { name: "Malefic Roar", stat: "Physical Pen (Anti-Tank)" },
        { name: "Sea Halberd", stat: "Anti-Regen" }
    ],
    Magic: [
        { name: "Holy Crystal", stat: "High Magic Power" },
        { name: "Divine Glaive", stat: "Magic Pen (Anti-Tank)" },
        { name: "Blood Wings", stat: "Magic Power & HP" },
        { name: "Genius Wand", stat: "Magic Pen Reduction" },
        { name: "Necklace of Durance", stat: "Anti-Regen" }
    ],
    Defense: [
        { name: "Athena's Shield", stat: "Anti-Magic Burst", counter: "Magic" },
        { name: "Radiant Armor", stat: "Anti-Magic DPS", counter: "Magic" },
        { name: "Antique Cuirass", stat: "Anti-Physical Skill", counter: "Physical" },
        { name: "Blade Armor", stat: "Anti-Basic Attack", counter: "Physical" },
        { name: "Dominance Ice", stat: "Anti-Regen/Attack Speed", counter: "Physical" },
        { name: "Immortality", stat: "Resurrection", counter: "General" }
    ],
    Movement: [
        { name: "Warrior Boots", stat: "Physical Def" },
        { name: "Tough Boots", stat: "Magic Def & CC Reduction" },
        { name: "Magic Shoes", stat: "CD Reduction" },
        { name: "Arcane Boots", stat: "Magic Pen" },
        { name: "Swift Boots", stat: "Attack Speed" }
    ]
};
