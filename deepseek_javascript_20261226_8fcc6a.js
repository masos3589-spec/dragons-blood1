// ====== data/abilities.js ======
const ABILITY_PICKS = [
  { title: "Дар крови", options: [
    { id: "fireblood", icon: "🔥", name: "Огонь в крови", desc: "+2 драконья кровь, +1 харизма", effect: s => { s.stats["драконья_кровь"] += 2; s.stats["харизма"] += 1; } },
    { id: "iceblood", icon: "❄️", name: "Холод Севера", desc: "+2 выносливость, +1 сила", effect: s => { s.stats["выносливость"] += 2; s.stats["сила"] += 1; } }
  ]},
  { title: "Путь воина", options: [
    { id: "berserk", icon: "⚔️", name: "Ярость берсерка", desc: "+2 сила, +1 выносливость", effect: s => { s.stats["сила"] += 2; s.stats["выносливость"] += 1; } },
    { id: "assassin", icon: "🗡️", name: "Тень убийцы", desc: "+2 ловкость, +1 интеллект", effect: s => { s.stats["ловкость"] += 2; s.stats["интеллект"] += 1; } }
  ]},
  { title: "Дар речи", options: [
    { id: "silvertongue", icon: "🗣️", name: "Серебряный язык", desc: "+2 харизма, +1 интеллект", effect: s => { s.stats["харизма"] += 2; s.stats["интеллект"] += 1; } },
    { id: "scholar", icon: "📚", name: "Мудрость мейстера", desc: "+2 интеллект, +1 харизма", effect: s => { s.stats["интеллект"] += 2; s.stats["харизма"] += 1; } }
  ]}
];
const STATS = ["сила", "ловкость", "интеллект", "харизма", "выносливость", "драконья_кровь"];
const STAT_LABELS = { "сила": "Сила", "ловкость": "Ловкость", "интеллект": "Интеллект", "харизма": "Харизма", "выносливость": "Выносливость", "драконья_кровь": "Драконья кровь" };
const STAT_POINTS = 12;
const STAT_MAX = 5;
console.log("✨ abilities.js loaded");