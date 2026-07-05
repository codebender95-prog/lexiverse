import { Router } from "express";
import { query } from "../db.js";

const router = Router();

// Public — anyone can browse world/vocab content
router.get("/", async (req, res, next) => {
  try {
    const worlds = await query("SELECT * FROM worlds ORDER BY sort_order ASC");
    res.json(worlds.rows);
  } catch (err) { next(err); }
});

router.get("/:slug/objects", async (req, res, next) => {
  try {
    const { slug } = req.params;
    const result = await query(
      `SELECT o.id, o.slug, o.shape_key, o.color, o.pos_x, o.pos_y, o.pos_z,
              v.english_word, v.definition, v.example_sentence, v.interesting_fact
       FROM objects o
       JOIN worlds w ON w.id = o.world_id
       JOIN vocabulary v ON v.object_id = o.id
       WHERE w.slug = $1`,
      [slug]
    );
    res.json(result.rows);
  } catch (err) { next(err); }
});

export default router;
