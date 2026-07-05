import { Router } from "express";
import { query } from "../db.js";
import { requireAuth } from "../middleware/requireAuth.js";

const router = Router();
router.use(requireAuth); // every route below requires a logged-in user

// Mark a word as learned + award XP/coins atomically
router.post("/learned/:objectId", async (req, res, next) => {
  try {
    const userId = req.user.sub;
    const { objectId } = req.params;

    const already = await query("SELECT 1 FROM progress WHERE user_id=$1 AND object_id=$2", [userId, objectId]);
    if (already.rows.length) return res.status(200).json({ alreadyLearned: true });

    await query("BEGIN");
    await query("INSERT INTO progress (user_id, object_id) VALUES ($1, $2)", [userId, objectId]);
    await query("UPDATE profiles SET xp = xp + 10, coins = coins + 5 WHERE user_id = $1", [userId]);
    await query("INSERT INTO activity_logs (user_id, action, meta) VALUES ($1, 'word_learned', $2)", [userId, { objectId }]);
    await query("COMMIT");

    res.json({ alreadyLearned: false, xpGained: 10, coinsGained: 5 });
  } catch (err) {
    await query("ROLLBACK");
    next(err);
  }
});

router.get("/dashboard", async (req, res, next) => {
  try {
    const userId = req.user.sub;
    const profile = await query("SELECT xp, coins, level, streak FROM profiles WHERE user_id = $1", [userId]);
    const learnedCount = await query("SELECT COUNT(*) FROM progress WHERE user_id = $1", [userId]);
    res.json({ ...profile.rows[0], wordsLearned: Number(learnedCount.rows[0].count) });
  } catch (err) { next(err); }
});

router.post("/favorite/:objectId", async (req, res, next) => {
  try {
    const userId = req.user.sub;
    const { objectId } = req.params;
    const existing = await query("SELECT id FROM favorites WHERE user_id=$1 AND object_id=$2", [userId, objectId]);
    if (existing.rows.length) {
      await query("DELETE FROM favorites WHERE id = $1", [existing.rows[0].id]);
      return res.json({ favorited: false });
    }
    await query("INSERT INTO favorites (user_id, object_id) VALUES ($1, $2)", [userId, objectId]);
    res.json({ favorited: true });
  } catch (err) { next(err); }
});

router.put("/notes/:objectId", async (req, res, next) => {
  try {
    const userId = req.user.sub;
    const { objectId } = req.params;
    const { text } = req.body;
    await query(
      `INSERT INTO notes (user_id, object_id, text) VALUES ($1, $2, $3)
       ON CONFLICT (user_id, object_id) DO UPDATE SET text = $3, updated_at = NOW()`,
      [userId, objectId, text]
    );
    res.json({ success: true });
  } catch (err) { next(err); }
});

export default router;
