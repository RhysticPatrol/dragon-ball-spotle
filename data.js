const characters = [
    { name: "Goku", gender: "Male", species: "Saiyan", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "Yes" },
    { name: "Vegeta", gender: "Male", species: "Saiyan", affiliation: "Z Fighter", debutSaga: "DBZ: Saiyan", canTransform: "Yes" },
    { name: "Piccolo", gender: "Male", species: "Namekian", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "Yes" },
    { name: "Gohan", gender: "Male", species: "Half-Saiyan", affiliation: "Z Fighter", debutSaga: "DBZ: Saiyan", canTransform: "Yes" },
    { name: "Krillin", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "No" },
    { name: "Bulma", gender: "Female", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "No" },
    { name: "Master Roshi", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "Yes" },
    { name: "Tien Shinhan", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "No" },
    { name: "Yamcha", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "No" },
    { name: "Chiaotzu", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "No" },
    { name: "Future Trunks", gender: "Male", species: "Half-Saiyan", affiliation: "Z Fighter", debutSaga: "DBZ: Cell", canTransform: "Yes" },
    { name: "Trunks", gender: "Male", species: "Half-Saiyan", affiliation: "Z Fighter", debutSaga: "DBZ: Cell", canTransform: "Yes" },
    { name: "Goten", gender: "Male", species: "Half-Saiyan", affiliation: "Z Fighter", debutSaga: "DBZ: Buu", canTransform: "Yes" },
    { name: "Frieza", gender: "Male", species: "Frieza Race", affiliation: "Frieza Force", debutSaga: "DBZ: Frieza", canTransform: "Yes" },
    { name: "Cell", gender: "Male", species: "Android", affiliation: "Red Ribbon Army", debutSaga: "DBZ: Cell", canTransform: "Yes" },
    { name: "Majin Buu", gender: "Male", species: "Majin", affiliation: "Z Fighter", debutSaga: "DBZ: Buu", canTransform: "Yes" },
    { name: "Kid Buu", gender: "Male", species: "Majin", affiliation: "None", debutSaga: "DBZ: Buu", canTransform: "Yes" },
    { name: "Android 18", gender: "Female", species: "Android", affiliation: "Z Fighter", debutSaga: "DBZ: Cell", canTransform: "No" },
    { name: "Android 17", gender: "Male", species: "Android", affiliation: "Z Fighter", debutSaga: "DBZ: Cell", canTransform: "No" },
    { name: "Android 16", gender: "Male", species: "Android", affiliation: "Red Ribbon Army", debutSaga: "DBZ: Cell", canTransform: "No" },
    { name: "Raditz", gender: "Male", species: "Saiyan", affiliation: "Frieza Force", debutSaga: "DBZ: Saiyan", canTransform: "Yes" },
    { name: "Nappa", gender: "Male", species: "Saiyan", affiliation: "Frieza Force", debutSaga: "DBZ: Saiyan", canTransform: "Yes" },
    { name: "Captain Ginyu", gender: "Male", species: "Unknown", affiliation: "Frieza Force", debutSaga: "DBZ: Frieza", canTransform: "No" },
    { name: "Bardock", gender: "Male", species: "Saiyan", affiliation: "Frieza Force", debutSaga: "DBZ: Frieza", canTransform: "Yes" },
    { name: "Beerus", gender: "Male", species: "Deity", affiliation: "Deity", debutSaga: "DB Super", canTransform: "No" },
    { name: "Whis", gender: "Male", species: "Deity", affiliation: "Deity", debutSaga: "DB Super", canTransform: "No" },
    { name: "Jiren", gender: "Male", species: "Unknown", affiliation: "Pride Trooper", debutSaga: "DB Super", canTransform: "No" },
    { name: "Broly", gender: "Male", species: "Saiyan", affiliation: "Neutral", debutSaga: "DB Super", canTransform: "Yes" },
    { name: "Goku Black", gender: "Male", species: "Deity", affiliation: "None", debutSaga: "DB Super", canTransform: "Yes" },
    { name: "Hit", gender: "Male", species: "Unknown", affiliation: "Neutral", debutSaga: "DB Super", canTransform: "No" },
    { name: "Videl", gender: "Female", species: "Earthling", affiliation: "Z Fighter", debutSaga: "DBZ: Buu", canTransform: "No" },
    { name: "Mr. Satan", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "DBZ: Cell", canTransform: "No" },
    { name: "Dende", gender: "Male", species: "Namekian", affiliation: "Z Fighter", debutSaga: "DBZ: Frieza", canTransform: "No" },
    { name: "Yajirobe", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "No" },
    { name: "Oolong", gender: "Male", species: "Earthling", affiliation: "Z Fighter", debutSaga: "Dragon Ball", canTransform: "Yes" },
    { name: "Zamasu", gender: "Male", species: "Deity", affiliation: "None", debutSaga: "DB Super", canTransform: "Yes" },
    { name: "Zarbon", gender: "Male", species: "Unknown", affiliation: "Frieza Force", debutSaga: "DBZ: Frieza", canTransform: "Yes" },
    { name: "Dodoria", gender: "Male", species: "Unknown", affiliation: "Frieza Force", debutSaga: "DBZ: Frieza", canTransform: "No" },
    { name: "Toppo", gender: "Male", species: "Unknown", affiliation: "Pride Trooper", debutSaga: "DB Super", canTransform: "Yes" }
];

// Helper to get daily character based on current date
function getDailyCharacterIndex() {
    const date = new Date();
    const dateString = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}-reroll1`;
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
        hash = ((hash << 5) - hash) + dateString.charCodeAt(i);
        hash |= 0;
    }
    
    // Seeded PRNG logic identical to other Spotle clones
    let m_w = Math.abs(hash);
    let m_z = 987654321;
    let mask = 0xffffffff;

    m_w = (m_w * 36969 + m_w) & mask;
    m_z = (m_z * 18000 + m_w) & mask;
    let result = ((m_z << 16) + m_w) & mask;
    result ^= result >>> 15;
    result *= 0x1ff26;
    result ^= result >>> 14;

    const randomIndex = Math.abs(result) % characters.length;
    return randomIndex;
}

window.characters = characters;
window.getDailyCharacterIndex = getDailyCharacterIndex;
