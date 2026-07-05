import { VOCAB } from "./data/vocabulary.js";
import { ACHIEVEMENTS } from "./data/achievements.js";
import { WORLDS } from "./data/worlds.js";
import { speak } from "./game.js";

const $ = (id) => document.getElementById(id);

/* ---------------- HUD ---------------- */
export function updateHUD(gami) {
  $("statStreak").textContent = gami.state.streak;
  $("statCoins").textContent = gami.state.coins;
  $("statLevel").textContent = gami.level;
  $("xpBarFill").style.width = `${Math.round(gami.xpProgress * 100)}%`;
  const ring = document.querySelector(".xp-ring");
  ring.style.background = `conic-gradient(var(--green) ${gami.xpProgress * 360}deg, var(--grey-light) 0deg)`;
}

export function setWorldTitle(emoji, name) {
  $("currentWorldEmoji").textContent = emoji;
  $("currentWorldName").textContent = name;
}

/* ---------------- Toasts ---------------- */
export function showToast(message, type = "") {
  const el = document.createElement("div");
  el.className = `toast ${type}`;
  el.textContent = message;
  $("toastContainer").appendChild(el);
  gsap.fromTo(el, { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.35, ease: "back.out(2)" });
  setTimeout(() => {
    gsap.to(el, { opacity: 0, y: -10, duration: 0.3, onComplete: () => el.remove() });
  }, 2600);
}

/* ---------------- World hover tooltip ---------------- */
export function showWorldTooltip(hit, event, gami) {
  const tooltip = $("worldTooltip");
  if (!hit || hit.kind !== "world") { tooltip.classList.add("hidden"); document.body.style.cursor = "default"; return; }
  const { world, unlocked } = hit.data;
  $("wtEmoji").textContent = world.emoji;
  $("wtName").textContent = world.name;
  $("wtMeta").textContent = unlocked ? world.description : `🔒 Unlocks at level ${world.unlockLevel}`;
  tooltip.classList.remove("hidden");
  if (event) { tooltip.style.left = `${event.clientX}px`; tooltip.style.top = `${event.clientY}px`; }
  document.body.style.cursor = "pointer";
}

/* ---------------- Vocab card ---------------- */
let currentObjectId = null;

export function openVocabCard(objectId, lang, gami) {
  currentObjectId = objectId;
  const entry = VOCAB[objectId];
  if (!entry) return;
  const t = entry.translations[lang] || entry.translations.es;

  $("vcImage").textContent = entry.emoji;
  $("vcWord").textContent = t.word;
  $("vcTranslation").textContent = entry.english;
  $("vcIpa").textContent = t.ipa;
  $("vcPos").textContent = entry.pos;
  $("vcDifficulty").textContent = entry.difficulty;
  $("vcCategory").textContent = entry.category;
  $("vcDefinition").textContent = entry.definition;
  $("vcExample").textContent = entry.example;
  $("vcFact").textContent = entry.fact;

  $("vcSynonyms").innerHTML = entry.synonyms.length
    ? entry.synonyms.map(s => `<span class="chip">${s}</span>`).join("")
    : `<span class="chip">—</span>`;
  $("vcAntonyms").innerHTML = entry.antonyms.length
    ? entry.antonyms.map(s => `<span class="chip">${s}</span>`).join("")
    : `<span class="chip">—</span>`;

  const isFav = gami.state.favorites.includes(objectId);
  const favBtn = $("vcFav");
  favBtn.textContent = isFav ? "❤️" : "🤍";
  favBtn.classList.toggle("active", isFav);

  const learned = gami.state.wordsLearned.includes(objectId);
  const learnedBtn = $("vcLearned");
  learnedBtn.textContent = learned ? "✓ Learned" : "✓ Mark as Learned (+10 XP)";
  learnedBtn.disabled = learned;

  const card = $("vocabCard");
  card.classList.remove("hidden");
  gsap.fromTo(card, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" });
}

export function closeVocabCard() {
  const card = $("vocabCard");
  gsap.to(card, { x: 30, opacity: 0, duration: 0.25, onComplete: () => card.classList.add("hidden") });
}

export function getCurrentObjectId() { return currentObjectId; }

export function playCurrentAudio(lang, slow) {
  const entry = VOCAB[currentObjectId];
  if (!entry) return;
  const t = entry.translations[lang] || entry.translations.es;
  speak(t.word.replace(/\(.*?\)/g, "").trim(), lang, slow);
}

/* ---------------- Object list sidebar ---------------- */
export function renderObjectList(worldConfig, gami, onSelect) {
  const list = $("objectList");
  if (!worldConfig.objects.length) { list.classList.add("hidden"); return; }
  list.classList.remove("hidden");

  const learnedCount = worldConfig.objects.filter(o => gami.state.wordsLearned.includes(o.id)).length;
  $("olProgressLabel").textContent = `${learnedCount} / ${worldConfig.objects.length} learned`;
  $("olProgressFill").style.width = `${(learnedCount / worldConfig.objects.length) * 100}%`;

  $("olItems").innerHTML = worldConfig.objects.map(o => {
    const entry = VOCAB[o.id];
    const learned = gami.state.wordsLearned.includes(o.id);
    return `<div class="ol-item ${learned ? "learned" : ""}" data-id="${o.id}">
      <span class="ol-dot"></span> ${entry.emoji} ${entry.english}
    </div>`;
  }).join("");

  list.querySelectorAll(".ol-item").forEach(item => {
    item.addEventListener("click", () => onSelect(item.dataset.id));
  });
}

/* ---------------- Notes modal ---------------- */
export function openNotesModal(gami) {
  const objectId = currentObjectId;
  $("notesText").value = gami.state.notes[objectId] || "";
  $("notesModal").classList.remove("hidden");
}
export function closeNotesModal() { $("notesModal").classList.add("hidden"); }

/* ---------------- Dashboard ---------------- */
export function renderDashboard(gami) {
  $("dashLevel").textContent = gami.level;
  $("dashXp").textContent = gami.state.xp;
  $("dashCoins").textContent = gami.state.coins;
  $("dashWords").textContent = gami.state.wordsLearned.length;
  $("dashStreak").textContent = gami.state.streak;

  $("dashAchievements").innerHTML = ACHIEVEMENTS.map(a => {
    const unlocked = gami.state.unlockedAchievements.includes(a.id);
    return `<div class="achv ${unlocked ? "unlocked" : ""}" title="${a.name}">${a.emoji}</div>`;
  }).join("");

  $("dashWorlds").innerHTML = WORLDS.map(w => {
    const unlocked = gami.level >= w.unlockLevel;
    return `<div class="wpl-item ${unlocked ? "" : "wpl-locked"}">
      <span>${w.emoji} ${w.name}</span>
      <span>${unlocked ? "Unlocked" : `Lvl ${w.unlockLevel}`}</span>
    </div>`;
  }).join("");

  $("dashboard").classList.remove("hidden");
}
export function closeDashboard() { $("dashboard").classList.add("hidden"); }

/* ---------------- Loader ---------------- */
export function setLoaderProgress(pct, label) {
  $("loaderFill").style.width = `${pct}%`;
  if (label) $("loaderSub").textContent = label;
}
export function hideLoader() {
  $("loader").classList.add("fade-out");
  $("hud").classList.remove("hidden");
}
