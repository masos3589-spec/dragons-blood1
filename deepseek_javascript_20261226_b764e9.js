// ====== systems/relations.js ======
function changeRelation(s, name, type, delta) {
  const r = s.relations[name]; if (!r) return;
  if (r.type !== type) { r.value = Math.floor(r.value / 2) + delta; r.type = type; }
  else { r.value = Math.max(0, Math.min(100, r.value + delta)); }
  if (r.value >= 60 && r.type === "нейтралитет") r.type = "дружба";
  if (r.value < 0) r.type = "вражда";
  if (type === "романтика" && r.value >= 50) r.type = "романтика";
}

function completeQuest(s, id) {
  const q = s.quests.find(x => x.id === id);
  if (q && !q.done) { q.done = true; s.completedQuests.push(id); return true; }
  return false;
}

function hasTalent(s, id) { return s.talents && s.talents.includes(id); }
function talentBonus(s, key) { return (s.talentBonuses && s.talentBonuses[key]) || 0; }

console.log("💞 relations.js loaded");