// ============================================================
//  DRAGON'S BLOOD — textures.js
//  Все текстуры, цвета и материалы в одном месте
// ============================================================

const TEXTURES = {

  // ================== UI-ЦВЕТА ==================
  ui: {
    gold: "#d4a017",
    goldLight: "#f5d76e",
    blood: "#7a1f1f",
    bloodDark: "#4a0f0f",
    parchment: "#e8d9b8",
    parchmentDark: "#d4b88a",
    ink: "#2a1a0a",
    text: "#e8d9b8",
    textDim: "#a89070",
    fire: "#ff6a2a",
    green: "#4ad68a",
    red: "#d44a4a",
    pink: "#ff6ba0",
    purple: "#d490ff",
    blue: "#4a8aff",
    black: "#0a0303",
  },

  // ================== ПАЛИТРЫ СОЗДАНИЯ ==================
  skinColors: ["#f5d6c6", "#e8b89a", "#d4a373", "#b08050", "#8b5a3c", "#5e3a22", "#3d2415"],
  hairColors: ["#e8e8e8", "#c0c0c0", "#8b6f47", "#5c3317", "#2a1a0a", "#d4a017", "#7a1f1f", "#4a0f0f"],
  eyeColors: ["#8b5cf6", "#4a90d9", "#2a7a4a", "#8b6914", "#6b4423", "#555", "#c0392b"],

  // ================== ОДЕЖДА (2D + 3D) ==================
  clothes: {
    armor:    { color: "#555a60", trim: "#d4a017", c3d: 0x555a60, t3d: 0xd4a017 },
    leather:  { color: "#5c3317", trim: "#8b6914", c3d: 0x5c3317, t3d: 0x8b6914 },
    maester:  { color: "#3a3a3a", trim: "#888888", c3d: 0x3a3a3a, t3d: 0x888888 },
    dragon:   { color: "#4a0f0f", trim: "#d4a017", c3d: 0x4a0f0f, t3d: 0xd4a017 },
    cloak:    { color: "#2a1a0a", trim: "#8b6f47", c3d: 0x2a1a0a, t3d: 0x8b6f47 },
    royal:    { color: "#1a1a3a", trim: "#d4a017", c3d: 0x1a1a3a, t3d: 0xd4a017 },
    dress:    { color: "#7a1f3f", trim: "#d4a017", c3d: 0x7a1f3f, t3d: 0xd4a017 },
    peasant:  { color: "#6b5a3a", trim: "#3a2a1a", c3d: 0x6b5a3a, t3d: 0x3a2a1a },
    wildling: { color: "#3a2a1a", trim: "#8b5a3c", c3d: 0x3a2a1a, t3d: 0x8b5a3c },
  },

  // ================== ДОМА ==================
  houses: {
    "Таргариен": { color: 0x7a1f1f, trim: 0xd4a017 },
    "Ланнистер": { color: 0xd4a017, trim: 0x7a1f1f },
    "Старк":     { color: 0x555a60, trim: 0x8b9dc3 },
    "Веларион":  { color: 0x1a4a7a, trim: 0xd4a017 },
    "Грейджой":  { color: 0x2a2a2a, trim: 0x8b5a3c },
    "СвойДом":   { color: 0x555555, trim: 0xd4a017 },
  },

  // ================== 3D-МАТЕРИАЛЫ СЦЕНЫ ==================
  scene: {
    // Земля
    ground:    { color: 0x1a1208, roughness: 0.95, metalness: 0.05 },
    hill:      { color: 0x1a1408, roughness: 1.0 },

    // Замок
    castleStone: { color: 0x2a1a12, roughness: 0.9 },
    castleRoof:  { color: 0x0d0404, roughness: 0.8 },
    castleWall:  { color: 0x3a2018, roughness: 0.95 },
    castleWindow:{ color: 0xff6a2a, emissive: 0xff6a2a, emissiveIntensity: 0.8 },

    // Деревья
    treeTrunk: { color: 0x1a0f08, roughness: 1.0 },
    treeLeaf:  { color: 0x0a0805, roughness: 1.0 },

    // Факелы
    torchPole:  { color: 0x1a0f08 },
    torchFlame: { color: 0xff6a2a, emissive: 0xff6a2a, emissiveIntensity: 1.5 },

    // Оружие
    sword:  { color: 0x8b9dc3, metalness: 0.9, roughness: 0.2 },
    hilt:   { color: 0xd4a017, metalness: 0.8, roughness: 0.3 },
    boot:   { color: 0x1a0f08, roughness: 0.9 },
  },

  // ================== 3D-МАТЕРИАЛЫ КАРТЫ ==================
  map: {
    parchment:  { color: 0xd4b88a, roughness: 0.95 },
    continent:  { color: 0x8b6f47, roughness: 0.9 },
    road:       { color: 0x3a1a0a },
    compass:    { color: 0xd4a017, metalness: 0.5, roughness: 0.3 },
    arrow:      { color: 0x7a1f1f },
    cloud:      { color: 0xffffff, opacity: 0.15 },
  },

  // ================== ЛОКАЦИИ НА КАРТЕ ==================
  mapLocations: [
    { id: "dragonstone",  name: "Драконий Камень",     x: -18, z: -8,  color: 0x4a0f0f, icon: "🐉" },
    { id: "kingslanding", name: "Королевская Гавань",  x: 8,   z: 4,   color: 0xd4a017, icon: "👑" },
    { id: "winterfell",   name: "Винтерфелл",          x: -4,  z: -22, color: 0x8b9dc3, icon: "🐺" },
    { id: "casterly",     name: "Утёс Кастерли",       x: -22, z: 8,   color: 0xd4a017, icon: "🦁" },
    { id: "highgarden",   name: "Хайгарден",           x: 12,  z: 18,  color: 0x4ad68a, icon: "🌹" },
    { id: "pyke",         name: "Пайк",                x: -24, z: -12, color: 0x555555, icon: "🦑" },
    { id: "stormends",    name: "Штормовое",           x: 16,  z: 10,  color: 0x2a3a5a, icon: "🦌" },
  ],

  // ================== NPC (главные герои) ==================
  npc: {
    "Рейнира": {
      skin: 0xf5d6c6, hair: 0xe8e8e8, clothes: 0x1a0a0a, trim: 0xd4a017,
      cloak: 0x7a1f1f, hairStyle: "long",
      description: "Принцесса, наследница Железного трона"
    },
    "Деймон": {
      skin: 0xe8b89a, hair: 0x1a0f08, clothes: 0x0d0404, trim: 0x8b9dc3,
      cloak: 0x0a0202, hairStyle: "short",
      description: "Принц-консорт, Rogue-принц"
    },
    "Алисента": {
      skin: 0xf5d6c6, hair: 0x5c3317, clothes: 0x1a4a2a, trim: 0xd4a017,
      cloak: 0x0a2a15, hairStyle: "braid",
      description: "Королева, мать Эйгона II"
    },
    "Кристон": {
      skin: 0xe8b89a, hair: 0x1a0f08, clothes: 0x555a60, trim: 0xd4a017,
      cloak: null, hairStyle: "short",
      description: "Лорд-командующий Королевской гвардии"
    },
    "Лейнор": {
      skin: 0xd4a373, hair: 0xe8e8e8, clothes: 0x1a3a5a, trim: 0x4a8aff,
      cloak: 0x0a1a3a, hairStyle: "long",
      description: "Наследник Веларионов"
    },
  },

  // ================== ЦВЕТА ОТНОШЕНИЙ ==================
  relations: {
    romance:  "fill-romance",
    friend:   "fill-friend",
    rival:    "fill-rival",
    neutral:  "fill-neutral",
  },

  // ================== ЦВЕТА СТАТОВ ==================
  stats: {
    hp: { from: "#7a0f0f", to: "#ff4a4a" },
    mp: { from: "#0f2a7a", to: "#4a8aff" },
    st: { from: "#0f5a2a", to: "#4aff8a" },
  },
};

// ============================================================
//  ХЕЛПЕР-ФУНКЦИИ ДЛЯ РАБОТЫ С ТЕКСТУРАМИ
// ============================================================

// Получить hex-строку цвета из 3D-числа
function hexFrom3D(c) {
  return "#" + c.toString(16).padStart(6, "0");
}

// Получить 3D-число из hex-строки
function threeFromHex(s) {
  return parseInt(s.replace("#", "0x"));
}

// Создать THREE-материал из объекта
function makeMaterial(opts) {
  const mat = new THREE.MeshStandardMaterial({
    color: opts.color,
    roughness: opts.roughness !== undefined ? opts.roughness : 0.8,
    metalness: opts.metalness !== undefined ? opts.metalness : 0.0,
  });
  if (opts.emissive) {
    mat.emissive = new THREE.Color(opts.emissive);
    mat.emissiveIntensity = opts.emissiveIntensity || 1.0;
  }
  if (opts.opacity !== undefined) {
    mat.transparent = true;
    mat.opacity = opts.opacity;
  }
  return mat;
}

// Применить тему UI к CSS-переменным
function applyUITheme() {
  const root = document.documentElement;
  root.style.setProperty("--gold", TEXTURES.ui.gold);
  root.style.setProperty("--gold-light", TEXTURES.ui.goldLight);
  root.style.setProperty("--blood", TEXTURES.ui.blood);
  root.style.setProperty("--blood-dark", TEXTURES.ui.bloodDark);
  root.style.setProperty("--text", TEXTURES.ui.text);
  root.style.setProperty("--text-dim", TEXTURES.ui.textDim);
}

console.log("🎨 textures.js загружен:", Object.keys(TEXTURES).length, "групп текстур");