// ====== data/textures.js ======
const TEXTURES = {
  ui: {
    gold: "#d4a017", goldLight: "#f5d76e", blood: "#7a1f1f", bloodDark: "#4a0f0f",
    parchment: "#e8d9b8", parchmentDark: "#d4b88a", ink: "#2a1a0a",
    text: "#e8d9b8", textDim: "#a89070", fire: "#ff6a2a", green: "#4ad68a",
    red: "#d44a4a", pink: "#ff6ba0", purple: "#d490ff", blue: "#4a8aff", black: "#0a0303"
  },
  skinColors: ["#f5d6c6", "#e8b89a", "#d4a373", "#b08050", "#8b5a3c", "#5e3a22", "#3d2415"],
  hairColors: ["#e8e8e8", "#c0c0c0", "#8b6f47", "#5c3317", "#2a1a0a", "#d4a017", "#7a1f1f", "#4a0f0f"],
  eyeColors: ["#8b5cf6", "#4a90d9", "#2a7a4a", "#8b6914", "#6b4423", "#555", "#c0392b"],
  clothes: {
    armor:    { color: "#555a60", trim: "#d4a017", c3d: 0x555a60, t3d: 0xd4a017 },
    leather:  { color: "#5c3317", trim: "#8b6914", c3d: 0x5c3317, t3d: 0x8b6914 },
    maester:  { color: "#3a3a3a", trim: "#888888", c3d: 0x3a3a3a, t3d: 0x888888 },
    dragon:   { color: "#4a0f0f", trim: "#d4a017", c3d: 0x4a0f0f, t3d: 0xd4a017 },
    cloak:    { color: "#2a1a0a", trim: "#8b6f47", c3d: 0x2a1a0a, t3d: 0x8b6f47 },
    royal:    { color: "#1a1a3a", trim: "#d4a017", c3d: 0x1a1a3a, t3d: 0xd4a017 },
    dress:    { color: "#7a1f3f", trim: "#d4a017", c3d: 0x7a1f3f, t3d: 0xd4a017 },
    peasant:  { color: "#6b5a3a", trim: "#3a2a1a", c3d: 0x6b5a3a, t3d: 0x3a2a1a },
    wildling: { color: "#3a2a1a", trim: "#8b5a3c", c3d: 0x3a2a1a, t3d: 0x8b5a3c }
  },
  scene: {
    ground: { color: 0x1a1208, roughness: 0.95, metalness: 0.05 },
    hill: { color: 0x1a1408, roughness: 1.0 },
    castleStone: { color: 0x2a1a12, roughness: 0.9 },
    castleRoof: { color: 0x0d0404, roughness: 0.8 },
    castleWall: { color: 0x3a2018, roughness: 0.95 },
    castleWindow: { color: 0xff6a2a, emissive: 0xff6a2a, emissiveIntensity: 0.8 },
    treeTrunk: { color: 0x1a0f08, roughness: 1.0 },
    treeLeaf: { color: 0x0a0805, roughness: 1.0 },
    torchPole: { color: 0x1a0f08 },
    torchFlame: { color: 0xff6a2a, emissive: 0xff6a2a, emissiveIntensity: 1.5 },
    sword: { color: 0x8b9dc3, metalness: 0.9, roughness: 0.2 },
    hilt: { color: 0xd4a017, metalness: 0.8, roughness: 0.3 },
    boot: { color: 0x1a0f08, roughness: 0.9 }
  },
  map: {
    parchment: { color: 0xd4b88a, roughness: 0.95 },
    continent: { color: 0x8b6f47, roughness: 0.9 },
    road: { color: 0x3a1a0a },
    compass: { color: 0xd4a017, metalness: 0.5, roughness: 0.3 },
    arrow: { color: 0x7a1f1f },
    cloud: { color: 0xffffff, opacity: 0.15 }
  }
};

function makeMaterial(opts) {
  const mat = new THREE.MeshStandardMaterial({
    color: opts.color,
    roughness: opts.roughness !== undefined ? opts.roughness : 0.8,
    metalness: opts.metalness !== undefined ? opts.metalness : 0.0
  });
  if (opts.emissive) { mat.emissive = new THREE.Color(opts.emissive); mat.emissiveIntensity = opts.emissiveIntensity || 1.0; }
  if (opts.opacity !== undefined) { mat.transparent = true; mat.opacity = opts.opacity; }
  return mat;
}
console.log("🎨 textures.js loaded");