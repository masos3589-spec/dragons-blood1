// ====== systems/state.js ======
let state = null;
let appearance = { skin: "#e8b89a", hair: "#5c3317", eye: "#4a90d9", hairstyle: "short", build: "normal", scars: "none" };
let selectedClothes = "cloak";
let abilityChoices = {};
let selectedTalents = [];
let statPointsLeft = STAT_POINTS;
let statValues = {};
let sceneQueue = [];
let charScreenOpen = false;

function initStatValues() { statValues = {}; STATS.forEach(s => statValues[s] = 0); statPointsLeft = STAT_POINTS; }

function createState(formData) {
  const baseStats = {}; STATS.forEach(s => baseStats[s] = statValues[s] || 0);
  const relations = {}; REL_NAMES.forEach(n => relations[n] = { type: "нейтралитет", value: 0 });
  const clothes = CLOTHES.find(c => c.id === selectedClothes) || CLOTHES[0];

  state = {
    name: formData.name, gender: formData.gender,
    race: formData.race, origin: formData.origin,
    house: formData.house, land: formData.land,
    weapon: formData.weapon, bow: formData.bow,
    clothesId: selectedClothes, clothesName: clothes.name,
    stats: baseStats, appearance: { ...appearance },
    relations, abilities: {}, talents: [...selectedTalents],
    faction: "Нейтрал", dragon: null, age: 7, gold: 10,
    quests: [], sceneIndex: 0, completedQuests: [], flags: {},
    hp: 100, mp: 100, st: 100, maxHp: 100, maxMp: 100, maxSt: 100
  };

  // Бонусы
  Object.entries(HOUSES[formData.house].бонус).forEach(([k, v]) => { if (state.stats[k] !== undefined) state.stats[k] += v; });
  Object.entries(ORIGINS[formData.origin]).forEach(([k, v]) => { if (state.stats[k] !== undefined) state.stats[k] += v; });
  Object.entries(clothes.bonus).forEach(([k, v]) => { if (state.stats[k] !== undefined) state.stats[k] += v; });

  // Способности
  ABILITY_PICKS.forEach((pick, idx) => {
    const chosen = abilityChoices[idx];
    if (chosen) { const opt = pick.options.find(o => o.id === chosen); if (opt) { opt.effect(state); state.abilities[opt.id] = opt.name; } }
  });

  // Таланты
  state.talentBonuses = {};
  selectedTalents.forEach(id => {
    const t = TALENTS.find(x => x.id === id);
    if (t && t.effect) Object.entries(t.effect).forEach(([k, v]) => { state.talentBonuses[k] = (state.talentBonuses[k] || 0) + v; });
  });

  // Женская сложность
  if (state.gender === "Ж") {
    state.stats["сила"] = Math.max(0, state.stats["сила"] - 1);
    state.stats["выносливость"] = Math.max(0, state.stats["выносливость"] - 1);
    state.stats["харизма"] += 1;
    state.femalePenalty = true;
  } else state.femalePenalty = false;

  // HP/MP/ST
  state.maxHp = 100 + state.stats["выносливость"] * 10 + (state.talentBonuses.defense || 0) * 5;
  state.maxMp = 100 + state.stats["интеллект"] * 10;
  state.maxSt = 100 + state.stats["ловкость"] * 10;
  state.hp = state.maxHp; state.mp = state.maxMp; state.st = state.maxSt;

  // Квесты
  state.quests = QUEST_DEFS.map(q => ({ ...q }));
  return state;
}

console.log("⚙️ state.js loaded");