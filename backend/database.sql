-- Create database
CREATE DATABASE IF NOT EXISTS grokmemehub_db;
USE grokmemehub_db;

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  location_lat DECIMAL(10, 8) DEFAULT NULL,
  location_long DECIMAL(11, 8) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_username (username),
  INDEX idx_email (email)
);

-- Memes table
CREATE TABLE IF NOT EXISTS memes (
  id INT PRIMARY KEY AUTO_INCREMENT,
  title VARCHAR(200) NOT NULL,
  caption VARCHAR(140) NOT NULL,
  image_url VARCHAR(500) NOT NULL,
  category VARCHAR(50) NOT NULL,
  uploader_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (uploader_id) REFERENCES users(id) ON DELETE CASCADE,
  INDEX idx_title (title),
  INDEX idx_category (category),
  INDEX idx_uploader_id (uploader_id),
  INDEX idx_created_at (created_at)
);

-- Reactions table
CREATE TABLE IF NOT EXISTS reactions (
  id INT PRIMARY KEY AUTO_INCREMENT,
  meme_id INT NOT NULL,
  user_id INT NOT NULL,
  reaction_type VARCHAR(50) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (meme_id) REFERENCES memes(id) ON DELETE CASCADE,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  UNIQUE KEY unique_reaction (meme_id, user_id),
  INDEX idx_meme_id (meme_id),
  INDEX idx_user_id (user_id)
);

-- Insert sample memes
INSERT INTO users (username, email, password, location_lat, location_long) VALUES
('grok_admin', 'admin@grokmemehub.com', '$2b$10$dummy_hash_for_demo', 12.9716, 77.5946);

INSERT INTO memes (title, caption, image_url, category, uploader_id) VALUES
('Grok Solves World Hunger', 'Grok: "I analyzed global supply chains... let me just make one joke instead."', 'https://via.placeholder.com/400x300?text=Grok+Hunger', 'Grok', 1),
('AI vs Reality', 'My neural network vs. my ability to remember why I opened a folder', 'https://via.placeholder.com/400x300?text=AI+Reality', 'AI', 1),
('Machine Learning Mood', 'When your model has 95% accuracy but still fails on the test set', 'https://via.placeholder.com/400x300?text=ML+Mood', 'AI', 1),
('Grok Debugging Code', 'Grok: "Found the bug!" Also Grok: "It was the semicolon"', 'https://via.placeholder.com/400x300?text=Grok+Debug', 'Grok', 1),
('xAI Philosophy', 'Ground truth is just a suggestion if you have enough compute', 'https://via.placeholder.com/400x300?text=xAI+Phil', 'xAI', 1),
('Futuristic Coding', 'Year 2040: AI codes, humans get coffee. Both feel confused.', 'https://via.placeholder.com/400x300?text=Future+Code', 'Futuristic', 1),
('AI Meme Economics', 'Memes: The only asset class that gains value through suffering', 'https://via.placeholder.com/400x300?text=Meme+Economics', 'AI', 1),
('Grok Comedy Gold', 'Why did the AI go to comedy school? To increase its training data!', 'https://via.placeholder.com/400x300?text=Grok+Comedy', 'Grok', 1);
