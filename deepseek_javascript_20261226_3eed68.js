// ====== systems/save.js ======
const SAVE_KEY = "dragonsblood_v7_save";

function saveGame() {
  if (!state) return;
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  const btn = document.getElementById("btn-continue");
  if (btn) btn.disabled = false;
}

function loadGame() {
  const data = localStorage.getItem(SAVE_KEY);
  if (!data) return null;
  state = JSON.parse(data);
  if (!state.appearance) state.appearance = { ...appearance };
  if (!state.relations) { state.relations = {}; REL_NAMES.forEach(n => state.relations[n] = { type: "нейтралитет", value: 0 }); }
  if (!state.quests) state.quests = QUEST_DEFS.map(q => ({ ...q }));
  if (!state.talents) state.talents = [];
  if (!state.talentBonuses) state.talentBonuses = {};
  if (state.hp === undefined) { state.hp = 100; state.mp = 100; state.st = 100; state.maxHp = 100; state.maxMp = 100; state.maxSt = 100; }
  return state;
}

function hasSave() { return !!localStorage.getItem(SAVE_KEY); }
function deleteSave() { localStorage.removeItem(SAVE_KEY); }

console.log("💾 save.js loaded");