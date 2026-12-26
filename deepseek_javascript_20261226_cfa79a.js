function interactWithNearestNPC() {
  if (!state || !playerMesh) return;
  let nearest = null;
  let nearestDist = 3;  // радиус взаимодействия
  Object.entries(npcMeshes).forEach(([name, mesh]) => {
    const dx = mesh.position.x - playerMesh.position.x;
    const dz = mesh.position.z - playerMesh.position.z;
    const dist = Math.sqrt(dx * dx + dz * dz);
    if (dist < nearestDist) {
      nearestDist = dist;
      nearest = name;
    }
  });
  if (nearest) {
    // Показать диалог с NPC
    showNPCDialogue(nearest);
  }
}

function showNPCDialogue(npcName) {
  const npcData = TEXTURES.npc[npcName];
  if (!npcData) return;
  const r = state.relations[npcName] || { type: "нейтралитет", value: 0 };
  renderScene(
    `💬 ${npcName}`,
    `<p>${npcData.description}</p><p><b>Отношения:</b> ${REL_LABELS[r.type]} (${r.value}/100)</p>`,
    [
      { label: "💬 Поговорить", action: () => {
        changeRelation(npcName, "дружба", 5);
        renderResult(`${npcName} кивает вам.`, () => { CONTROLS.setMode("game"); renderScene("…", "", []); document.getElementById("dialogue-box").classList.remove("visible"); });
      }},
      { label: "🎁 Сделать комплимент", action: () => {
        changeRelation(npcName, "дружба", 10);
        renderResult(`${npcName} улыбается.`, () => { CONTROLS.setMode("game"); document.getElementById("dialogue-box").classList.remove("visible"); });
      }},
      { label: "← Уйти", action: () => {
        CONTROLS.setMode("game");
        document.getElementById("dialogue-box").classList.remove("visible");
      }}
    ]
  );
}