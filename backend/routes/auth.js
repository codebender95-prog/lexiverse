import { Router } from "express";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { body, validationResult } from "express-validator";
import { query } from "../db.js";

const router = Router();
const SALT_ROUNDS = 12;

function signToken(user) {
  return jwt.sign({ sub: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d"
  });
}

router.post(
  "/register",
  [
    body("email").isEmail().normalizeEmail(),
    body("password").isLength({ min: 8 }).withMessage("Password must be at least 8 characters")
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ error: errors.array()[0].msg });

      const { email, password, displayName } = req.body;
      const existing = await query("SELECT id FROM users WHERE email = $1", [email]);
      if (existing.rows.length) return res.status(409).json({ error: "An account with this email already exists." });

      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
      const result = await query(
        "INSERT INTO users (email, password_hash) VALUES ($1, $2) RETURNING id, email, role",
        [email, passwordHash]
      );
      const user = result.rows[0];
      await query("INSERT INTO profiles (user_id, display_name) VALUES ($1, $2)", [user.id, displayName || email.split("@")[0]]);

      const token = signToken(user);
      res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" });
      res.status(201).json({ user: { id: user.id, email: user.email, role: user.role } });
    } catch (err) { next(err); }
  }
);

router.post(
  "/login",
  [body("email").isEmail().normalizeEmail(), body("password").notEmpty()],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) return res.status(400).json({ error: "Invalid credentials." });

      const { email, password } = req.body;
      const result = await query("SELECT * FROM users WHERE email = $1", [email]);
      const user = result.rows[0];
      // Deliberately generic error message — don't reveal whether the email exists
      if (!user) return res.status(401).json({ error: "Invalid email or password." });

      const valid = await bcrypt.compare(password, user.password_hash);
      if (!valid) return res.status(401).json({ error: "Invalid email or password." });

      const token = signToken(user);
      res.cookie("token", token, { httpOnly: true, secure: process.env.NODE_ENV === "production", sameSite: "lax" });
      res.json({ user: { id: user.id, email: user.email, role: user.role } });
    } catch (err) { next(err); }
  }
);

router.post("/logout", (req, res) => {
  res.clearCookie("token");
  res.json({ success: true });
});

export default router;
