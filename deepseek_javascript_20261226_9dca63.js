// ====== data/locations.js ======
const MAP_LOCATIONS = [
  { id: "dragonstone", name: "Драконий Камень", x: -18, z: -8, color: 0x4a0f0f, icon: "🐉" },
  { id: "kingslanding", name: "Королевская Гавань", x: 8, z: 4, color: 0xd4a017, icon: "👑" },
  { id: "winterfell", name: "Винтерфелл", x: -4, z: -22, color: 0x8b9dc3, icon: "🐺" },
  { id: "casterly", name: "Утёс Кастерли", x: -22, z: 8, color: 0xd4a017, icon: "🦁" },
  { id: "highgarden", name: "Хайгарден", x: 12, z: 18, color: 0x4ad68a, icon: "🌹" },
  { id: "pyke", name: "Пайк", x: -24, z: -12, color: 0x555555, icon: "🦑" },
  { id: "stormends", name: "Штормовое", x: 16, z: 10, color: 0x2a3a5a, icon: "🦌" }
];
const LANDS = {
  "Драконий Камень": "вулкан",
  "Винтерфелл": "снег",
  "Королевская Гавань": "город",
  "Пайк": "море",
  "Хайгарден": "плодородие"
};
console.log("🗺 locations.js loaded:", MAP_LOCATIONS.length, "locations");