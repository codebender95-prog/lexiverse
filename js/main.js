import { Engine } from "./engine.js";
import { WORLDS, getWorld } from "./data/worlds.js";
import { Gamification } from "./game.js";
import * as UI from "./ui.js";

/* ---------------- Tiny synth "click" sound (zero asset dependency) ---------------- */
let audioCtx;
function playBlip(freq = 660) {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
    osc.connect(gain).connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.35);
  } catch (e) { /* audio unavailable */ }
}

/* ---------------- App state ---------------- */
const engine = new Engine(document.getElementById("scene"));
const gami = new Gamification();
gami.onChange = () => UI.updateHUD(gami);

let view = "hub"; // 'hub' | 'world'
let currentWorld = null;

/* ---------------- Loader sequence ---------------- */
let progress = 0;
const loaderSteps = ["Building your universe…", "Placing objects…", "Warming up the sun…", "Almost there…"];
const loaderInterval = setInterval(() => {
  progress += 14 + Math.random() * 10;
  UI.setLoaderProgress(Math.min(progress, 100), loaderSteps[Math.floor(progress / 30) % loaderSteps.length]);
  if (progress >= 100) {
    clearInterval(loaderInterval);
    setTimeout(() => {
      UI.hideLoader();
      UI.updateHUD(gami);
      goToHub(true);
    }, 250);
  }
}, 180);

/* ---------------- Navigation ---------------- */
function goToHub(initial = false) {
  view = "hub";
  currentWorld = null;
  engine.buildHub(WORLDS, (w) => gami.isWorldUnlocked(w));
  UI.setWorldTitle("🌍", "Choose a World");
  document.getElementById("objectList").classList.add("hidden");
  document.getElementById("hubOverlay").classList.remove("hidden");
  UI.closeVocabCard();
  if (!initial) gsap.fromTo("#hubOverlay", { opacity: 0 }, { opacity: 1, duration: 0.6 });
}

function enterWorld(worldId) {
  const world = getWorld(worldId);
  if (!world) return;
  view = "world";
  currentWorld = world;
  engine.buildWorld(world);
  UI.setWorldTitle(world.emoji, world.name);
  document.getElementById("hubOverlay").classList.add("hidden");
  gami.visitWorld(world.id);
  UI.renderObjectList(world, gami, (objectId) => {
    const hit = engine.interactiveObjects.find(o => o.id === objectId);
    if (hit) handleObjectClick(hit);
  });
}

function handleObjectClick(hit) {
  engine.focusOnObject(hit);
  engine.pulseObject(hit);
  playBlip(700 + Math.random() * 200);
  const lang = document.getElementById("langSelect").value;
  UI.openVocabCard(hit.id, lang, gami);
}

/* ---------------- Engine callbacks ---------------- */
engine.onInteractiveClick = (hit) => {
  if (view === "hub" && hit.kind === "world") {
    const { world, unlocked } = hit.data;
    if (!unlocked) {
      UI.showToast(`🔒 Reach level ${world.unlockLevel} to unlock ${world.name}`, "");
      return;
    }
    if (!world.objects.length) {
      UI.showToast(`${world.emoji} ${world.name} content is coming soon!`, "");
      return;
    }
    playBlip(440);
    enterWorld(world.id);
  } else if (view === "world" && hit.kind === "object") {
    handleObjectClick(hit);
  }
};

engine.onHover = (hit, event) => {
  if (view === "hub") UI.showWorldTooltip(hit, event, gami);
  else document.body.style.cursor = hit ? "pointer" : "default";
};

/* ---------------- HUD buttons ---------------- */
document.getElementById("homeBtn").addEventListener("click", () => goToHub());
document.getElementById("dashboardBtn").addEventListener("click", () => UI.renderDashboard(gami));
document.getElementById("dashClose").addEventListener("click", () => UI.closeDashboard());
document.getElementById("langSelect").addEventListener("change", (e) => {
  gami.setLanguage(e.target.value);
  const currentId = UI.getCurrentObjectId();
  if (currentId && !document.getElementById("vocabCard").classList.contains("hidden")) {
    UI.openVocabCard(currentId, e.target.value, gami);
  }
});

/* ---------------- Vocab card buttons ---------------- */
document.getElementById("vcClose").addEventListener("click", () => UI.closeVocabCard());
document.getElementById("vcPlayNormal").addEventListener("click", () => {
  UI.playCurrentAudio(document.getElementById("langSelect").value, false);
});
document.getElementById("vcPlaySlow").addEventListener("click", () => {
  UI.playCurrentAudio(document.getElementById("langSelect").value, true);
});
document.getElementById("vcFav").addEventListener("click", () => {
  const id = UI.getCurrentObjectId();
  if (!id) return;
  const isFav = gami.toggleFavorite(id);
  const btn = document.getElementById("vcFav");
  btn.textContent = isFav ? "❤️" : "🤍";
  btn.classList.toggle("active", isFav);
  gsap.fromTo(btn, { scale: 1.4 }, { scale: 1, duration: 0.3, ease: "back.out(3)" });
});
document.getElementById("vcLearned").addEventListener("click", () => {
  const id = UI.getCurrentObjectId();
  if (!id) return;
  const result = gami.markLearned(id);
  if (result.alreadyLearned) return;
  UI.showToast(`+${result.xpGained} XP · +${result.coinsGained} coins 🪙`, "xp");
  result.newAchievements.forEach((a, i) => {
    setTimeout(() => UI.showToast(`🏆 Achievement unlocked: ${a.name}`, "achv"), 500 * (i + 1));
  });
  document.getElementById("vcLearned").textContent = "✓ Learned";
  document.getElementById("vcLearned").disabled = true;
  if (currentWorld) UI.renderObjectList(currentWorld, gami, (objectId) => {
    const hit = engine.interactiveObjects.find(o => o.id === objectId);
    if (hit) handleObjectClick(hit);
  });
  UI.updateHUD(gami);
});
document.getElementById("vcNotes").addEventListener("click", () => UI.openNotesModal(gami));
document.getElementById("notesCancel").addEventListener("click", () => UI.closeNotesModal());
document.getElementById("notesSave").addEventListener("click", () => {
  const id = UI.getCurrentObjectId();
  gami.saveNote(id, document.getElementById("notesText").value);
  UI.closeNotesModal();
  UI.showToast("📝 Note saved");
});

/* ---------------- Keyboard accessibility ---------------- */
window.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    UI.closeVocabCard();
    UI.closeDashboard();
    UI.closeNotesModal();
  }
});
