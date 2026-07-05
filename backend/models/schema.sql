-- =========================================================
-- LEXIVERSE — PostgreSQL Schema
-- Normalized relational design. Run with:
--   psql -U postgres -d lexiverse -f schema.sql
-- =========================================================

CREATE TABLE users (
  id             SERIAL PRIMARY KEY,
  email          VARCHAR(255) UNIQUE NOT NULL,
  password_hash  VARCHAR(255) NOT NULL,        -- bcrypt hash, never plaintext
  role           VARCHAR(20) NOT NULL DEFAULT 'student', -- student | teacher | admin
  created_at     TIMESTAMP DEFAULT NOW(),
  is_active      BOOLEAN DEFAULT TRUE
);

CREATE TABLE profiles (
  id             SERIAL PRIMARY KEY,
  user_id        INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  display_name   VARCHAR(100),
  avatar_url     TEXT,
  native_language VARCHAR(10) DEFAULT 'en',
  target_language VARCHAR(10) DEFAULT 'es',
  xp             INTEGER DEFAULT 0,
  coins          INTEGER DEFAULT 0,
  level          INTEGER DEFAULT 1,
  streak         INTEGER DEFAULT 0,
  last_active_date DATE
);

CREATE TABLE languages (
  code  VARCHAR(10) PRIMARY KEY,   -- 'es', 'fr', 'de', 'ja', 'ur', ...
  name  VARCHAR(50) NOT NULL
);

CREATE TABLE categories (
  id    SERIAL PRIMARY KEY,
  name  VARCHAR(50) NOT NULL       -- Furniture, Food, Nature, Space, ...
);

CREATE TABLE worlds (
  id             SERIAL PRIMARY KEY,
  slug           VARCHAR(50) UNIQUE NOT NULL,   -- 'home', 'kitchen', ...
  name           VARCHAR(100) NOT NULL,
  emoji          VARCHAR(10),
  description    TEXT,
  unlock_level   INTEGER DEFAULT 1,
  sky_top        VARCHAR(10),
  sky_bottom     VARCHAR(10),
  ground_color   VARCHAR(10),
  accent_color   VARCHAR(10),
  sort_order     INTEGER DEFAULT 0
);

CREATE TABLE objects (
  id             SERIAL PRIMARY KEY,
  world_id       INTEGER REFERENCES worlds(id) ON DELETE CASCADE,
  slug           VARCHAR(50) NOT NULL,          -- 'chair', 'apple', ...
  shape_key      VARCHAR(50) NOT NULL,          -- maps to engine SHAPE_LIBRARY / GLTF file
  color          VARCHAR(10),
  pos_x REAL, pos_y REAL, pos_z REAL,
  category_id    INTEGER REFERENCES categories(id),
  difficulty     VARCHAR(20) DEFAULT 'easy',    -- easy | medium | hard
  UNIQUE(world_id, slug)
);

CREATE TABLE vocabulary (
  id             SERIAL PRIMARY KEY,
  object_id      INTEGER REFERENCES objects(id) ON DELETE CASCADE,
  english_word   VARCHAR(100) NOT NULL,
  part_of_speech VARCHAR(20),
  definition     TEXT,
  example_sentence TEXT,
  interesting_fact TEXT
);

CREATE TABLE translations (
  id             SERIAL PRIMARY KEY,
  vocabulary_id  INTEGER REFERENCES vocabulary(id) ON DELETE CASCADE,
  language_code  VARCHAR(10) REFERENCES languages(code),
  word           VARCHAR(150) NOT NULL,
  ipa            VARCHAR(150),
  UNIQUE(vocabulary_id, language_code)
);

CREATE TABLE synonyms (
  id             SERIAL PRIMARY KEY,
  vocabulary_id  INTEGER REFERENCES vocabulary(id) ON DELETE CASCADE,
  word           VARCHAR(100) NOT NULL,
  is_antonym     BOOLEAN DEFAULT FALSE
);

CREATE TABLE pronunciations (
  id             SERIAL PRIMARY KEY,
  translation_id INTEGER REFERENCES translations(id) ON DELETE CASCADE,
  audio_url      TEXT,           -- normal-speed native audio
  audio_slow_url TEXT            -- slow-speed audio
);

CREATE TABLE progress (
  id             SERIAL PRIMARY KEY,
  user_id        INTEGER REFERENCES users(id) ON DELETE CASCADE,
  object_id      INTEGER REFERENCES objects(id) ON DELETE CASCADE,
  learned_at     TIMESTAMP DEFAULT NOW(),
  review_count   INTEGER DEFAULT 0,
  next_review_at TIMESTAMP,       -- spaced-repetition scheduling
  UNIQUE(user_id, object_id)
);

CREATE TABLE favorites (
  id        SERIAL PRIMARY KEY,
  user_id   INTEGER REFERENCES users(id) ON DELETE CASCADE,
  object_id INTEGER REFERENCES objects(id) ON DELETE CASCADE,
  UNIQUE(user_id, object_id)
);

CREATE TABLE notes (
  id        SERIAL PRIMARY KEY,
  user_id   INTEGER REFERENCES users(id) ON DELETE CASCADE,
  object_id INTEGER REFERENCES objects(id) ON DELETE CASCADE,
  text      TEXT,
  updated_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, object_id)
);

CREATE TABLE quizzes (
  id          SERIAL PRIMARY KEY,
  world_id    INTEGER REFERENCES worlds(id) ON DELETE CASCADE,
  title       VARCHAR(150),
  quiz_type   VARCHAR(30)   -- matching | fill_blank | spelling | listening
);

CREATE TABLE quiz_questions (
  id          SERIAL PRIMARY KEY,
  quiz_id     INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
  object_id   INTEGER REFERENCES objects(id),
  question    TEXT,
  correct_answer VARCHAR(150),
  options     JSONB          -- distractors for multiple choice
);

CREATE TABLE quiz_results (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  quiz_id     INTEGER REFERENCES quizzes(id) ON DELETE CASCADE,
  score       INTEGER,
  taken_at    TIMESTAMP DEFAULT NOW()
);

CREATE TABLE badges (
  id          SERIAL PRIMARY KEY,
  slug        VARCHAR(50) UNIQUE,
  name        VARCHAR(100),
  emoji       VARCHAR(10),
  criteria    TEXT
);

CREATE TABLE user_badges (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  badge_id    INTEGER REFERENCES badges(id) ON DELETE CASCADE,
  earned_at   TIMESTAMP DEFAULT NOW(),
  UNIQUE(user_id, badge_id)
);

CREATE TABLE leaderboard (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  period      VARCHAR(20),      -- 'weekly' | 'monthly' | 'all_time'
  xp_total    INTEGER DEFAULT 0,
  rank        INTEGER
);

CREATE TABLE activity_logs (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  action      VARCHAR(50),      -- 'word_learned' | 'world_visited' | 'quiz_completed' | 'login'
  meta        JSONB,
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE notifications (
  id          SERIAL PRIMARY KEY,
  user_id     INTEGER REFERENCES users(id) ON DELETE CASCADE,
  message     TEXT,
  is_read     BOOLEAN DEFAULT FALSE,
  created_at  TIMESTAMP DEFAULT NOW()
);

CREATE TABLE settings (
  id             SERIAL PRIMARY KEY,
  user_id        INTEGER UNIQUE REFERENCES users(id) ON DELETE CASCADE,
  sound_enabled  BOOLEAN DEFAULT TRUE,
  reduced_motion BOOLEAN DEFAULT FALSE,
  email_reminders BOOLEAN DEFAULT TRUE
);

-- Indexes for common lookups
CREATE INDEX idx_progress_user ON progress(user_id);
CREATE INDEX idx_objects_world ON objects(world_id);
CREATE INDEX idx_translations_vocab ON translations(vocabulary_id);
CREATE INDEX idx_activity_user ON activity_logs(user_id);
