export const ACHIEVEMENTS = [
  { id: "first_word", emoji: "🌱", name: "First Word", check: (s) => s.wordsLearned.length >= 1 },
  { id: "ten_words", emoji: "📚", name: "Word Collector", check: (s) => s.wordsLearned.length >= 10 },
  { id: "twenty_words", emoji: "🎓", name: "Vocabulary Master", check: (s) => s.wordsLearned.length >= 20 },
  { id: "streak_3", emoji: "🔥", name: "3-Day Streak", check: (s) => s.streak >= 3 },
  { id: "streak_7", emoji: "⚡", name: "Week Warrior", check: (s) => s.streak >= 7 },
  { id: "level_3", emoji: "🥉", name: "Level 3 Reached", check: (s) => s.level >= 3 },
  { id: "level_5", emoji: "🥈", name: "Level 5 Reached", check: (s) => s.level >= 5 },
  { id: "explorer", emoji: "🧭", name: "World Explorer", check: (s) => s.worldsVisited.length >= 3 },
  { id: "favoriter", emoji: "🤍", name: "Curator", check: (s) => s.favorites.length >= 5 },
  { id: "coins_100", emoji: "🪙", name: "Coin Hoarder", check: (s) => s.coins >= 100 },
  { id: "space_cadet", emoji: "🚀", name: "Space Cadet", check: (s) => s.worldsVisited.includes("space") },
  { id: "note_taker", emoji: "📝", name: "Note Taker", check: (s) => Object.keys(s.notes).length >= 1 }
];
