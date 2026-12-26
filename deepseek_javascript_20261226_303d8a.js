// ====== data/npcs.js ======
const NPCS = {
  "Рейнира": {
    skin: 0xf5d6c6, hair: 0xe8e8e8, clothes: 0x1a0a0a, trim: 0xd4a017,
    cloak: 0x7a1f1f, hairStyle: "long",
    description: "Принцесса, наследница Железного трона",
    x: -3, z: 2
  },
  "Деймон": {
    skin: 0xe8b89a, hair: 0x1a0f08, clothes: 0x0d0404, trim: 0x8b9dc3,
    cloak: 0x0a0202, hairStyle: "short",
    description: "Принц-консорт, Rogue-принц",
    x: 3, z: 2
  },
  "Алисента": {
    skin: 0xf5d6c6, hair: 0x5c3317, clothes: 0x1a4a2a, trim: 0xd4a017,
    cloak: 0x0a2a15, hairStyle: "braid",
    description: "Королева, мать Эйгона II",
    x: -5, z: -1
  },
  "Кристон": {
    skin: 0xe8b89a, hair: 0x1a0f08, clothes: 0x555a60, trim: 0xd4a017,
    cloak: null, hairStyle: "short",
    description: "Лорд-командующий Королевской гвардии",
    x: 5, z: -1
  },
  "Лейнор": {
    skin: 0xd4a373, hair: 0xe8e8e8, clothes: 0x1a3a5a, trim: 0x4a8aff,
    cloak: 0x0a1a3a, hairStyle: "long",
    description: "Наследник Веларионов",
    x: 0, z: -5
  }
};
const REL_NAMES = Object.keys(NPCS);
const REL_LABELS = { "романтика": "💗 Романтика", "дружба": "💚 Дружба", "вражда": "💔 Вражда", "нейтралитет": "⚪ Нейтралитет" };
const REL_COLORS = { "романтика": "fill-romance", "дружба": "fill-friend", "вражда": "fill-rival", "нейтралитет": "fill-neutral" };
console.log("🎭 npcs.js loaded:", REL_NAMES.length, "NPC");