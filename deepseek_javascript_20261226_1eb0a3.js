// ====== systems/character3d.js ======
let playerMesh = null;
let npcMeshes = {};

function createCharacter3D(appearance, clothes, gender = "М") {
  const group = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: appearance.skin, roughness: 0.8 });
  const hairMat = new THREE.MeshStandardMaterial({ color: appearance.hair, roughness: 0.9 });
  const clothesMat = new THREE.MeshStandardMaterial({ color: clothes.c3d, roughness: 0.85 });
  const trimMat = new THREE.MeshStandardMaterial({ color: clothes.t3d, roughness: 0.5, metalness: 0.3 });
  const eyeMat = new THREE.MeshStandardMaterial({ color: appearance.eye, roughness: 0.2, metalness: 0.1 });
  const buildWidth = { slim: 0.85, normal: 1, muscular: 1.15, heavy: 1.25 }[appearance.build] || 1;

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.35 * buildWidth, 0.4 * buildWidth, 1.3, 12), clothesMat);
  torso.position.y = 1.1; torso.castShadow = true; group.add(torso);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.32 * buildWidth, 0.05, 8, 16), trimMat);
  collar.position.y = 1.78; collar.rotation.x = Math.PI / 2; group.add(collar);

  [-0.42, 0.42].forEach(x => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1, 8), clothesMat);
    arm.position.set(x * buildWidth, 1.2, 0); arm.castShadow = true; group.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), skinMat);
    hand.position.set(x * buildWidth, 0.65, 0); group.add(hand);
  });

  [-0.15, 0.15].forEach(x => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 1, 8), clothesMat);
    leg.position.set(x * buildWidth, 0.45, 0); leg.castShadow = true; group.add(leg);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.35), new THREE.MeshStandardMaterial({ color: 0x1a0f08, roughness: 0.9 }));
    boot.position.set(x * buildWidth, 0.08, 0.05); boot.castShadow = true; group.add(boot);
  });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), skinMat);
  head.position.y = 2.05; head.castShadow = true; group.add(head);

  if (appearance.hairstyle !== "bald") {
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat);
    hairCap.position.y = 2.1; group.add(hairCap);
    if (appearance.hairstyle === "long") {
      [-0.22, 0.22].forEach(x => {
        const lock = new THREE.Mesh(new THREE.CylinderGeometry(0.08, 0.06, 0.7, 8), hairMat);
        lock.position.set(x, 1.75, 0.1); group.add(lock);
      });
    } else if (appearance.hairstyle === "braid") {
      const braid = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.03, 0.8, 8), hairMat);
      braid.position.set(0, 1.5, 0.25); group.add(braid);
    }
  }

  [-0.1, 0.1].forEach(x => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), eyeMat);
    eye.position.set(x, 2.08, 0.25); group.add(eye);
  });

  if (appearance.scars !== "none") {
    const scarMat = new THREE.MeshStandardMaterial({ color: 0x7a2a2a });
    if (appearance.scars === "cheek") {
      const scar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.15, 0.02), scarMat);
      scar.position.set(-0.12, 1.95, 0.25); group.add(scar);
    } else if (appearance.scars === "eye") {
      const scar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.2, 0.02), scarMat);
      scar.position.set(-0.05, 2.05, 0.26); scar.rotation.z = 0.3; group.add(scar);
    }
  }

  const swordMat = new THREE.MeshStandardMaterial({ color: 0x8b9dc3, metalness: 0.9, roughness: 0.2 });
  const sword = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.9, 0.02), swordMat);
  sword.position.set(0.45, 0.9, 0.3); sword.rotation.z = 0.2; group.add(sword);
  const hilt = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.05, 0.05), new THREE.MeshStandardMaterial({ color: 0xd4a017 }));
  hilt.position.set(0.45, 1.35, 0.3); group.add(hilt);

  if (clothes.id === "cloak" || clothes.id === "dragon") {
    const cloakMat = new THREE.MeshStandardMaterial({ color: clothes.t3d, roughness: 0.95, side: THREE.DoubleSide });
    const cloak = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.6), cloakMat);
    cloak.position.set(0, 1.2, -0.35); cloak.rotation.y = Math.PI; group.add(cloak);
  }

  if (gender === "Ж") {
    const chest = new THREE.Mesh(new THREE.SphereGeometry(0.15, 8, 6), clothesMat);
    chest.position.set(0, 1.5, 0.15); chest.scale.set(1.3, 0.7, 0.7); group.add(chest);
  }

  return group;
}

function createNPC3D(name, x, z, colors) {
  const group = new THREE.Group();
  const skinMat = new THREE.MeshStandardMaterial({ color: colors.skin, roughness: 0.8 });
  const hairMat = new THREE.MeshStandardMaterial({ color: colors.hair, roughness: 0.9 });
  const clothesMat = new THREE.MeshStandardMaterial({ color: colors.clothes, roughness: 0.85 });
  const trimMat = new THREE.MeshStandardMaterial({ color: colors.trim, roughness: 0.5, metalness: 0.3 });

  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.4, 1.3, 12), clothesMat);
  torso.position.y = 1.1; torso.castShadow = true; group.add(torso);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.05, 8, 16), trimMat);
  collar.position.y = 1.78; collar.rotation.x = Math.PI / 2; group.add(collar);

  [-0.42, 0.42].forEach(xx => {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 1, 8), clothesMat);
    arm.position.set(xx, 1.2, 0); arm.castShadow = true; group.add(arm);
    const hand = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 6), skinMat);
    hand.position.set(xx, 0.65, 0); group.add(hand);
  });

  [-0.15, 0.15].forEach(xx => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.15, 1, 8), clothesMat);
    leg.position.set(xx, 0.45, 0); leg.castShadow = true; group.add(leg);
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.15, 0.35), new THREE.MeshStandardMaterial({ color: 0x1a0f08 }));
    boot.position.set(xx, 0.08, 0.05); group.add(boot);
  });

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), skinMat);
  head.position.y = 2.05; head.castShadow = true; group.add(head);

  if (colors.hairStyle === "long") {
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat);
    hairCap.position.y = 2.1; group.add(hairCap);
    [-0.22, 0.22].forEach(xx => {
      const lock = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.07, 1.0, 8), hairMat);
      lock.position.set(xx, 1.6, 0.1); group.add(lock);
    });
  } else if (colors.hairStyle === "braid") {
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.6), hairMat);
    hairCap.position.y = 2.1; group.add(hairCap);
    const braid = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.04, 0.9, 8), hairMat);
    braid.position.set(0, 1.4, 0.25); group.add(braid);
  } else if (colors.hairStyle === "short") {
    const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), hairMat);
    hairCap.position.y = 2.08; group.add(hairCap);
  }

  [-0.1, 0.1].forEach(xx => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshStandardMaterial({ color: 0x111 }));
    eye.position.set(xx, 2.08, 0.25); group.add(eye);
  });

  if (colors.cloak) {
    const cloakMat = new THREE.MeshStandardMaterial({ color: colors.cloak, roughness: 0.95, side: THREE.DoubleSide });
    const cloak = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.7), cloakMat);
    cloak.position.set(0, 1.15, -0.35); cloak.rotation.y = Math.PI; group.add(cloak);
  }

  group.position.set(x, 0, z);
  group.userData = { name, description: colors.description };
  return group;
}

function spawnPlayer3D() {
  if (playerMesh) scene.remove(playerMesh);
  const clothes = CLOTHES.find(c => c.id === state.clothesId) || CLOTHES[0];
  const ap = {
    skin: parseInt(state.appearance.skin.replace('#', '0x')),
    hair: parseInt(state.appearance.hair.replace('#', '0x')),
    eye: parseInt(state.appearance.eye.replace('#', '0x')),
    hairstyle: state.appearance.hairstyle,
    build: state.appearance.build,
    scars: state.appearance.scars
  };
  playerMesh = createCharacter3D(ap, clothes, state.gender);
  playerMesh.position.set(0, 0, 0);
  scene.add(playerMesh);
  CONTROLS.refs.playerMesh = playerMesh;
  CONTROLS.refs.camera = camera;
  CONTROLS.reset();
}

function spawnNPCs() {
  Object.entries(NPCS).forEach(([name, data]) => {
    const npc = createNPC3D(name, data.x, data.z, data);
    scene.add(npc);
    npcMeshes[name] = npc;
  });
}

console.log("👤 character3d.js loaded");