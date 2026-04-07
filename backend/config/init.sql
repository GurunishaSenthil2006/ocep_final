CREATE DATABASE IF NOT EXISTS ocep_db;
USE ocep_db;
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY, name VARCHAR(100) NOT NULL,
  email VARCHAR(150) UNIQUE NOT NULL, password_hash VARCHAR(255) NOT NULL,
  role ENUM('admin','faculty','student') NOT NULL DEFAULT 'student',
  is_active BOOLEAN DEFAULT TRUE, created_at DATETIME DEFAULT NOW(), updated_at DATETIME DEFAULT NOW() ON UPDATE NOW()
);
CREATE TABLE IF NOT EXISTS goals (
  id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, title VARCHAR(200) NOT NULL,
  description TEXT, target_date DATE, status ENUM('active','completed','abandoned') DEFAULT 'active',
  created_at DATETIME DEFAULT NOW(), FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS study_plans (
  id INT AUTO_INCREMENT PRIMARY KEY, goal_id INT NOT NULL, user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL, start_date DATE, end_date DATE,
  status ENUM('draft','active','completed') DEFAULT 'active', created_at DATETIME DEFAULT NOW(),
  FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE CASCADE, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS tasks (
  id INT AUTO_INCREMENT PRIMARY KEY, study_plan_id INT NOT NULL, user_id INT NOT NULL,
  title VARCHAR(200) NOT NULL, due_date DATE, is_completed BOOLEAN DEFAULT FALSE, completed_at DATETIME,
  created_at DATETIME DEFAULT NOW(),
  FOREIGN KEY (study_plan_id) REFERENCES study_plans(id) ON DELETE CASCADE, FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS reflections (
  id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, goal_id INT NOT NULL,
  content TEXT NOT NULL, sentiment_score FLOAT DEFAULT 0.5, sentiment_label VARCHAR(20) DEFAULT 'neutral',
  burnout_risk BOOLEAN DEFAULT FALSE, submitted_at DATETIME DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS consistency_scores (
  id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, goal_id INT NOT NULL,
  task_completion_rate FLOAT DEFAULT 0, sentiment_avg FLOAT DEFAULT 0.5,
  progress_frequency FLOAT DEFAULT 0, deadline_adherence FLOAT DEFAULT 0,
  total_score FLOAT DEFAULT 0, calculated_on DATE DEFAULT (CURDATE()),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE, FOREIGN KEY (goal_id) REFERENCES goals(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS course_objectives (
  id INT AUTO_INCREMENT PRIMARY KEY, faculty_id INT NOT NULL, course_code VARCHAR(20) NOT NULL,
  objective TEXT NOT NULL, bloom_level INT DEFAULT 1, created_at DATETIME DEFAULT NOW(),
  FOREIGN KEY (faculty_id) REFERENCES users(id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS assessments (
  id INT AUTO_INCREMENT PRIMARY KEY, faculty_id INT NOT NULL, objective_id INT,
  course_code VARCHAR(20), title VARCHAR(200) NOT NULL,
  type ENUM('quiz','assignment','exam','project') DEFAULT 'assignment',
  due_date DATE, max_marks INT DEFAULT 100, created_at DATETIME DEFAULT NOW(),
  FOREIGN KEY (faculty_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (objective_id) REFERENCES course_objectives(id) ON DELETE SET NULL
);
CREATE TABLE IF NOT EXISTS notifications (
  id INT AUTO_INCREMENT PRIMARY KEY, user_id INT NOT NULL, message TEXT NOT NULL,
  type ENUM('reminder','alert','achievement','info') DEFAULT 'info',
  is_read BOOLEAN DEFAULT FALSE, created_at DATETIME DEFAULT NOW(),
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
