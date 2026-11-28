document.addEventListener('DOMContentLoaded', () => {
    const heroSelect = document.getElementById('myHero');
    const enemyContainer = document.getElementById('enemySelection');
    
    // Populate Hero Selection
    heroes.sort((a, b) => a.name.localeCompare(b.name)).forEach(hero => {
        let option = new Option(hero.name, hero.name);
        heroSelect.add(option);
    });

    // Populate 5 Enemy Selects
    for (let i = 1; i <= 5; i++) {
        const select = document.createElement('select');
        select.id = `enemy${i}`;
        select.className = "w-full p-2 bg-gray-700 text-white rounded mb-2";
        select.innerHTML = `<option value="">Pilih Musuh ${i}</option>`;
        heroes.forEach(hero => {
            select.innerHTML += `<option value="${hero.name}">${hero.name}</option>`;
        });
        enemyContainer.appendChild(select);
    }
});

function generateBuild() {
    const myHeroName = document.getElementById('myHero').value;
    const myHero = heroes.find(h => h.name === myHeroName);
    
    let enemies = [];
    for (let i = 1; i <= 5; i++) {
        const name = document.getElementById(`enemy${i}`).value;
        if (name) enemies.push(heroes.find(h => h.name === name));
    }

    if (!myHero || enemies.length === 0) {
        alert("Pilih hero Anda dan minimal 1 musuh!");
        return;
    }

    // Analisis Musuh
    let magicCount = enemies.filter(e => e.damageType === "Magic").length;
    let physicalCount = enemies.filter(e => e.damageType === "Physical").length;
    let highRegen = enemies.some(e => e.highRegen);

    let recommendedBuild = [];

    // 1. Movement Item
    if (magicCount > 2) recommendedBuild.push(items.Movement[1]); // Tough Boots
    else if (physicalCount > 2) recommendedBuild.push(items.Movement[0]); // Warrior Boots
    else recommendedBuild.push(items.Movement[2]); // Magic Shoes default

    // 2. Core Damage Items (3 Items)
    if (myHero.role === "Marksman" || myHero.role === "Assassin" || (myHero.role === "Fighter" && myHero.damageType === "Physical")) {
        recommendedBuild.push(items.Physical[0]); // BoD
        recommendedBuild.push(items.Physical[1]); // Crit
        recommendedBuild.push(items.Physical[3]); // Pen
    } else if (myHero.role === "Mage") {
        recommendedBuild.push(items.Magic[0]); // Holy Crystal
        recommendedBuild.push(items.Magic[3]); // Genius Wand
        recommendedBuild.push(items.Magic[1]); // Divine Glaive
    } else {
        // Tank/Support Core Defense
        recommendedBuild.push(items.Defense[5]); // Immortality
        recommendedBuild.push(items.Defense[4]); // Dominance Ice
        recommendedBuild.push(items.Defense[0]); // Athena
    }

    // 3. Situational Counter Item
    if (highRegen) {
        if (myHero.damageType === "Physical") recommendedBuild.push(items.Physical[4]); // Sea Halberd
        else if (myHero.damageType === "Magic") recommendedBuild.push(items.Magic[4]); // NOD
        else recommendedBuild.push(items.Defense[4]); // Dominance Ice
    } else {
        recommendedBuild.push(items.Defense[5]); // Immortality default
    }

    // 4. Last Item (Defense based on highest threat)
    if (magicCount >= 3) {
        recommendedBuild.push(items.Defense[0]); // Athena's Shield
    } else {
        recommendedBuild.push(items.Defense[2]); // Antique Cuirass
    }

    displayBuild(recommendedBuild);
}

function displayBuild(build) {
    const container = document.getElementById('buildResult');
    container.innerHTML = '';
    
    // Ensure uniqueness
    const uniqueBuild = Array.from(new Set(build.map(a => a.name)))
        .map(name => build.find(a => a.name === name)).slice(0, 6);

    uniqueBuild.forEach(item => {
        const div = document.createElement('div');
        div.className = "bg-blue-900 p-4 rounded-lg border border-blue-400 text-center flex flex-col items-center";
        div.innerHTML = `
            <div class="w-12 h-12 bg-gray-500 rounded-full mb-2 flex items-center justify-center font-bold text-xs">IMG</div>
            <span class="font-bold text-yellow-400 text-sm">${item.name}</span>
            <span class="text-xs text-white opacity-75">${item.stat}</span>
        `;
        container.appendChild(div);
    });
}
