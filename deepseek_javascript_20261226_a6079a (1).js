// ====== data/dialogues.js ======
const SCENES = {
  childhood: {
    title: "👶 Детство",
    text: (s) => `<p><b>7 лет.</b></p><p>Вы — ребёнок в замке <b>${s.land}</b>. Взрослые говорят о драконах и войне.</p>`,
    choices: (s) => {
      const opts = [
        { label: "🗡 Тренироваться с мечом", action: (s) => { s.stats["сила"] += 1; return "Вы учитесь держать меч. <span class='gold'>+1 сила</span>"; } },
        { label: "📚 Читать книги", action: (s) => { s.stats["интеллект"] += 1; return "Вы узнаёте о драконах. <span class='gold'>+1 интеллект</span>"; } },
        { label: "🐉 Играть с драконьим яйцом", action: (s) => {
          if (s.stats["драконья_кровь"] >= 2) { s.stats["драконья_кровь"] += 1; return "Яйцо теплеет. <span class='fire'>+1 драконья кровь</span>"; }
          return "Яйцо холодное.";
        }},
        { label: "🌊 Играть с детьми лордов", action: (s) => {
          changeRelation(s, "Рейнира", "дружба", 15);
          changeRelation(s, "Деймон", "дружба", 10);
          return "Вы знакомитесь с Рейнирой и Деймоном.";
        }}
      ];
      if (s.talents.includes("t_duelist")) opts.push({ label: "⚔️ [Дуэлянт] Вызвать на спарринг", action: (s) => { s.stats["сила"] += 2; return "Дуэлянт побеждает. <span class='gold'>+2 сила</span>"; } });
      if (s.talents.includes("t_thief")) opts.push({ label: "🗝️ [Вор] Обшарить карманы", action: (s) => { s.gold += 10; return "Вор находит кошелёк. <span class='gold'>+10 золота</span>"; } });
      return opts;
    }
  },
  teen: {
    title: "🧑 Подросток",
    text: () => `<p><b>14 лет.</b></p><p>Вы выросли. В замке готовятся к Великому совету.</p>`,
    ageAfter: 14,
    choices: (s) => {
      const opts = [
        { label: "🛡 Участвовать в турнире", action: (s) => {
          const roll = Math.floor(Math.random() * 20) + s.stats["сила"] + ((s.talentBonuses && s.talentBonuses.combat) || 0);
          if (roll >= 12) { s.stats["харизма"] += 1; s.gold += 15; return "Вы побеждаете! <span class='gold'>+1 харизма, +15 золота</span>"; }
          s.stats["сила"] += 1; return "Вы проигрываете, но получаете опыт. <span class='gold'>+1 сила</span>";
        }},
        { label: "📖 Учиться у мейстера", action: (s) => { s.stats["интеллект"] += 1; completeQuest(s, "q2"); return "Мейстер доволен. <span class='gold'>+1 интеллект</span>"; } },
        { label: "🏹 Учиться стрельбе", action: (s) => { s.stats["ловкость"] += 1; return "Вы попадаете в цель. <span class='gold'>+1 ловкость</span>"; } },
        { label: "💬 Интриги при дворе", action: (s) => {
          changeRelation(s, "Алисента", "дружба", 15);
          changeRelation(s, "Кристон", "вражда", 10);
          return "Вы вступаете в интриги.";
        }}
      ];
      if (s.talents.includes("t_spy")) opts.push({ label: "🕵️ [Тень при дворе] Подслушать секрет", action: (s) => { s.stats["интеллект"] += 2; return "Вы узнаёте тайну. <span class='gold'>+2 интеллект</span>"; } });
      if (s.talents.includes("t_maester")) opts.push({ label: "📚 [Ученик мейстера] Изучить фолиант", action: (s) => { s.stats["интеллект"] += 2; return "Вы постигаете мудрость. <span class='gold'>+2 интеллект</span>"; } });
      return opts;
    }
  },
  youngAdult: {
    title: "🧔 Молодой взрослый",
    text: () => `<p><b>18 лет.</b></p><p>Вы — взрослый. Король собирает Великий совет.</p>`,
    ageAfter: 18,
    choices: (s) => {
      const opts = [
        { label: "⚔ Показать себя", action: (s) => { s.stats["харизма"] += 1; return "Вас замечают. <span class='gold'>+1 харизма</span>"; } },
        { label: "🤝 Поддержать Рейниру", action: (s) => { s.faction = "Чёрные"; changeRelation(s, "Рейнира", "дружба", 25); return "Рейнира кивает."; } },
        { label: "⚔ Поддержать Деймона", action: (s) => { s.faction = "Деймон"; changeRelation(s, "Деймон", "дружба", 25); return "Деймон усмехается."; } },
        { label: "👑 Свои притязания", action: (s) => { s.faction = "Своя"; return "Зал замирает."; } }
      ];
      if (s.talents.includes("t_silver")) opts.push({ label: "🗣️ [Серебряный язык] Блестящая речь", action: (s) => { s.stats["харизма"] += 2; return "Ваша речь потрясла зал. <span class='gold'>+2 харизма</span>"; } });
      if (s.talents.includes("t_blackmail")) opts.push({ label: "📜 [Шантажист] Компромат на лорда", action: (s) => { s.gold += 30; return "Лорд платит за молчание. <span class='gold'>+30 золота</span>"; } });
      return opts;
    }
  },
  council: {
    title: "⚔ Великий совет",
    text: () => `<p><b>Акт I. Великий совет в Харренхолле.</b></p><p>Король объявляет о выборе наследника.</p>`,
    ageAfter: 20,
    choices: (s) => {
      const opts = [
        { label: "Поддержать Рейниру", action: (s) => { s.faction = "Чёрные"; changeRelation(s, "Рейнира", "дружба", 20); return "Рейнира замечает вас."; } },
        { label: "Сохранить нейтралитет", action: (s) => { s.faction = "Нейтрал"; return "Вы молчите."; } },
        { label: "Поддержать Деймона", action: (s) => { s.faction = "Деймон"; changeRelation(s, "Деймон", "дружба", 25); return "Деймон усмехается."; } }
      ];
      if (s.talents.includes("t_strategy")) opts.push({ label: "♟️ [Стратег] Предложить план", action: (s) => { s.stats["интеллект"] += 1; s.gold += 20; return "Ваш план оценён. <span class='gold'>+1 интеллект, +20 золота</span>"; } });
      return opts;
    }
  },
  dragon: {
    title: "🔥 Зов крови",
    text: () => `<p>Кровь отзывается. Яйцо теплеет.</p>`,
    choices: (s) => {
      if (s.stats["драконья_кровь"] + ((s.talentBonuses && s.talentBonuses.blood) || 0) >= 3) {
        const opts = [
          { label: "Пробудить дракона", action: (s) => {
            const chance = 0.6 + (s.talents.includes("t_dragonblood") ? 0.25 : 0) + (s.talents.includes("t_dragonlore") ? 0.15 : 0);
            if (Math.random() < chance) {
              s.dragon = ["Солнечный Огонь", "Кровь", "Пламя", "Сирокко"][Math.floor(Math.random() * 4)];
              completeQuest(s, "q3");
              return `🔥 Дракон пробуждён! Его имя — <b class="fire">${s.dragon}</b>.`;
            }
            return "Яйцо осталось холодным.";
          }},
          { label: "Оставить как реликвию", action: () => "Вы кладёте яйцо в сундук." }
        ];
        if (s.talents.includes("t_dragonlore")) opts.unshift({ label: "🐉 [Драконовед] Прочесть древние тексты", action: (s) => { s.stats["драконья_кровь"] += 2; return "Вы понимаете язык драконов. <span class='fire'>+2 драконья кровь</span>"; } });
        return opts;
      }
      return [{ label: "Идти дальше", action: () => "Кровь недостаточно горяча. Дракон не отвечает." }];
    }
  },
  battle: {
    title: "⚔ Битва",
    text: (s) => `<p><b>Битва при Глотке (130 г.).</b></p><p>Ваше оружие: <b>${s.weapon}</b>. Одежда: <b>${s.clothesName}</b>.</p>`,
    ageAfter: 25,
    choices: (s) => {
      const opts = [
        { label: "В бой!", action: (s) => resolveBattle(s) },
        { label: "Отступить", action: () => "Вы держитесь в тени." }
      ];
      if (s.talents.includes("t_assassin")) opts.push({ label: "🔪 [Убийца] Ударить из тени", action: (s) => { s.gold += 50; return "Убийца устраняет врага. <span class='gold'>+50 золота</span>"; } });
      if (s.talents.includes("t_berserk")) opts.push({ label: "💥 [Безумная ярость] Впасть в ярость", action: (s) => { s.stats["сила"] += 2; return "Ярость удесятеряет силы. <span class='gold'>+2 сила</span>"; } });
      return opts;
    }
  }
};

function resolveBattle(s) {
  let roll = Math.floor(Math.random() * 20) + 1 + s.stats["сила"] + s.stats["ловкость"] + ((s.talentBonuses && s.talentBonuses.combat) || 0) + ((s.talentBonuses && s.talentBonuses.strategy) || 0);
  let penalty = 0; if (s.femalePenalty) { penalty = 2; roll -= penalty; }
  let bonus = ""; if (s.dragon) { roll += 5; bonus = `<p class="fire">🐉 ${s.dragon} атакует с неба! +5</p>`; }
  if (s.talentBonuses && s.talentBonuses.assassin) { roll += s.talentBonuses.assassin; bonus += `<p class="purple">🔪 Убийца: +${s.talentBonuses.assassin}</p>`; }
  let result = roll >= 18 ? "⚔ <b class='gold'>ПОБЕДА.</b>" : roll >= 10 ? "🛡 <b>Ничья.</b>" : "💀 <b>Поражение.</b>";
  let penaltyText = penalty ? `<p class="red">Женский персонаж: -${penalty} к броску.</p>` : "";
  return `${bonus}${penaltyText}<p>Бросок: ${roll}</p><p>${result}</p>`;
}

console.log("💬 dialogues.js loaded:", Object.keys(SCENES).length, "scenes");