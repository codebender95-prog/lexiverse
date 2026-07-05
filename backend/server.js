import express from "express";
import cors from "cors";
import helmet from "helmet";
import cookieParser from "cookie-parser";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

import authRoutes from "./routes/auth.js";
import progressRoutes from "./routes/progress.js";
import worldsRoutes from "./routes/worlds.js";

dotenv.config();

const app = express();

// ---- Security middleware ----
app.use(helmet());                                   // sets secure HTTP headers
app.use(cors({ origin: process.env.CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "200kb" }));            // body size cap
app.use(cookieParser(process.env.COOKIE_SECRET));

const globalLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 300 });
app.use(globalLimiter);

const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 20 }); // stricter on auth endpoints

// ---- Routes ----
app.use("/api/auth", authLimiter, authRoutes);
app.use("/api/progress", progressRoutes);
app.use("/api/worlds", worldsRoutes);

app.get("/api/health", (req, res) => res.json({ status: "ok" }));

// ---- Centralized error handler ----
app.use((err, req, res, next) => {
  console.error(err);
  const status = err.status || 500;
  res.status(status).json({ error: err.publicMessage || "Something went wrong. Please try again." });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Lexiverse API running on port ${PORT}`));
