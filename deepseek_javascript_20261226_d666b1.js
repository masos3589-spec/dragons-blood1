// ====== data/talents.js ======
const TALENTS = [
  { id: "t_duelist", cat: "Воинские", icon: "⚔️", name: "Дуэлянт", desc: "+3 к броску в дуэли.", effect: { combat: 3 } },
  { id: "t_archer", cat: "Воинские", icon: "🏹", name: "Меткий стрелок", desc: "+2 к броску с луком.", effect: { archery: 2 } },
  { id: "t_shield", cat: "Воинские", icon: "🛡️", name: "Стена щитов", desc: "+2 к защите.", effect: { defense: 2 } },
  { id: "t_berserk", cat: "Воинские", icon: "💥", name: "Безумная ярость", desc: "При низком HP +4 к атаке.", effect: { rage: 4 } },
  { id: "t_silver", cat: "Интриги", icon: "🗣️", name: "Серебряный язык", desc: "+2 к харизме.", effect: { charisma: 2 } },
  { id: "t_spy", cat: "Интриги", icon: "🕵️", name: "Тень при дворе", desc: "+2 к интеллекту.", effect: { intrigue: 2 } },
  { id: "t_poison", cat: "Интриги", icon: "☠️", name: "Знаток ядов", desc: "+1 к скрытности.", effect: { poison: 1 } },
  { id: "t_blackmail", cat: "Интриги", icon: "📜", name: "Шантажист", desc: "+2 к влиянию.", effect: { blackmail: 2 } },
  { id: "t_maester", cat: "Мудрость", icon: "📚", name: "Ученик мейстера", desc: "+2 к интеллекту.", effect: { intellect: 2 } },
  { id: "t_dragonlore", cat: "Мудрость", icon: "🐉", name: "Драконовед", desc: "+2 к драконьей крови.", effect: { dragonlore: 2 } },
  { id: "t_healer", cat: "Мудрость", icon: "🌿", name: "Целитель", desc: "+1 к выносливости.", effect: { heal: 1 } },
  { id: "t_strategy", cat: "Мудрость", icon: "♟️", name: "Стратег", desc: "+2 к броску в битве.", effect: { strategy: 2 } },
  { id: "t_dragonblood", cat: "Кровь", icon: "🔥", name: "Драконья кровь", desc: "+3 к драконьей крови.", effect: { blood: 3 } },
  { id: "t_fireproof", cat: "Кровь", icon: "🌋", name: "Не горит в огне", desc: "+2 к выносливости.", effect: { fireproof: 2 } },
  { id: "t_dreamer", cat: "Кровь", icon: "👁️", name: "Драконьи сны", desc: "+1 к интеллекту.", effect: { dreamer: 1 } },
  { id: "t_warg", cat: "Кровь", icon: "🐺", name: "Варг", desc: "+2 к ловкости.", effect: { warg: 2 } },
  { id: "t_thief", cat: "Тень", icon: "🗝️", name: "Вор", desc: "+2 к ловкости.", effect: { thief: 2 } },
  { id: "t_assassin", cat: "Тень", icon: "🔪", name: "Убийца", desc: "+3 к атаке из тени.", effect: { assassin: 3 } },
  { id: "t_smuggler", cat: "Тень", icon: "📦", name: "Контрабандист", desc: "+1 к золоту.", effect: { smuggler: 1 } },
  { id: "t_face", cat: "Тень", icon: "🎭", name: "Меняющий лица", desc: "+2 к скрытности.", effect: { face: 2 } },
  { id: "t_wolf", cat: "Дух", icon: "🐺", name: "Волчья кровь", desc: "+2 к силе.", effect: { wolf: 2 } },
  { id: "t_raven", cat: "Дух", icon: "🐦‍⬛", name: "Ворон", desc: "+2 к интеллекту.", effect: { raven: 2 } },
  { id: "t_stag", cat: "Дух", icon: "🦌", name: "Олень", desc: "+2 к харизме.", effect: { stag: 2 } },
  { id: "t_lion", cat: "Дух", icon: "🦁", name: "Лев", desc: "+2 к силе.", effect: { lion: 2 } }
];
const TALENT_CATEGORIES = ["Воинские", "Интриги", "Мудрость", "Кровь", "Тень", "Дух"];
const TALENT_POINTS = 3;
console.log("✨ talents.js loaded");