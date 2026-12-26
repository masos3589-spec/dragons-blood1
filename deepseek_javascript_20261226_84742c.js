// ====== data/quests.js ======
const QUEST_DEFS = [
  { id: "q1", title: "Первый клинок", desc: "Научись держать меч.", reward: "+1 сила", done: false },
  { id: "q2", title: "Тайна мейстера", desc: "Найди редкую книгу.", reward: "+1 интеллект, +5 золота", done: false },
  { id: "q3", title: "Драконье яйцо", desc: "Пробуди дракона.", reward: "Дракон", done: false },
  { id: "q4", title: "Сердце Рейниры", desc: "Доверие Рейниры ≥50.", reward: "Романтика", done: false },
  { id: "q5", title: "Враг Кристона", desc: "Вражда с Кристоном ≥30.", reward: "+2 к бою", done: false }
];
console.log("📜 quests.js loaded:", QUEST_DEFS.length, "quests");