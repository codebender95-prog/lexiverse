import { ACHIEVEMENTS } from "./data/achievements.js";

const STORAGE_KEY = "lexiverse_state_v1";
const XP_PER_LEVEL = 100;

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

function defaultState() {
  return {
    xp: 0,
    coins: 0,
    streak: 0,
    lastActiveDate: null,
    wordsLearned: [],      // array of objectIds
    favorites: [],         // array of objectIds
    notes: {},             // objectId -> text
    worldsVisited: [],     // array of worldIds
    unlockedAchievements: [],
    language: "es"
  };
}

export class Gamification {
  constructor(onChange) {
    this.onChange = onChange || (() => {});
    this.state = this._load();
    this._applyStreak();
  }

  _load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      return { ...defaultState(), ...JSON.parse(raw) };
    } catch (e) {
      return defaultState();
    }
  }

  _save() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state)); } catch (e) { /* storage unavailable */ }
    this.onChange(this.state);
  }

  _applyStreak() {
    const today = todayStr();
    if (this.state.lastActiveDate === today) {
      // already counted today
    } else if (!this.state.lastActiveDate) {
      this.state.streak = 1;
      this.state.lastActiveDate = today;
    } else {
      const last = new Date(this.state.lastActiveDate);
      const diffDays = Math.round((new Date(today) - last) / 86400000);
      this.state.streak = diffDays === 1 ? this.state.streak + 1 : 1;
      this.state.lastActiveDate = today;
    }
    this._save();
  }

  get level() { return Math.floor(this.state.xp / XP_PER_LEVEL) + 1; }
  get xpIntoLevel() { return this.state.xp % XP_PER_LEVEL; }
  get xpProgress() { return this.xpIntoLevel / XP_PER_LEVEL; }

  isWorldUnlocked(world) { return this.level >= world.unlockLevel; }

  visitWorld(worldId) {
    if (!this.state.worldsVisited.includes(worldId)) {
      this.state.worldsVisited.push(worldId);
      this._checkAchievements();
      this._save();
    }
  }

  markLearned(objectId) {
    if (this.state.wordsLearned.includes(objectId)) return { alreadyLearned: true };
    this.state.wordsLearned.push(objectId);
    this.state.xp += 10;
    this.state.coins += 5;
    const newAchievements = this._checkAchievements();
    this._save();
    return { alreadyLearned: false, xpGained: 10, coinsGained: 5, newAchievements };
  }

  toggleFavorite(objectId) {
    const idx = this.state.favorites.indexOf(objectId);
    if (idx >= 0) this.state.favorites.splice(idx, 1);
    else this.state.favorites.push(objectId);
    this._checkAchievements();
    this._save();
    return this.state.favorites.includes(objectId);
  }

  saveNote(objectId, text) {
    if (text && text.trim()) this.state.notes[objectId] = text.trim();
    else delete this.state.notes[objectId];
    this._checkAchievements();
    this._save();
  }

  setLanguage(lang) {
    this.state.language = lang;
    this._save();
  }

  _checkAchievements() {
    const unlocked = [];
    for (const a of ACHIEVEMENTS) {
      if (!this.state.unlockedAchievements.includes(a.id) && a.check(this.state)) {
        this.state.unlockedAchievements.push(a.id);
        unlocked.push(a);
      }
    }
    return unlocked;
  }
}

// ---------------- Audio (Web Speech API — zero asset dependency) ----------------
const LANG_TO_BCP47 = { es: "es-ES", fr: "fr-FR", de: "de-DE", ja: "ja-JP", ur: "ur-PK" };

export function speak(text, langCode, slow = false) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = LANG_TO_BCP47[langCode] || "en-US";
  utter.rate = slow ? 0.6 : 1.0;
  utter.pitch = 1.0;
  window.speechSynthesis.speak(utter);
}
