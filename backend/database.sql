-- ============================================================
--  User Management System — Database Setup
--  รันไฟล์นี้ใน MySQL Workbench หรือ mysql CLI
--  คำสั่ง: mysql -u root -p < database.sql
-- ============================================================

CREATE DATABASE IF NOT EXISTS user_management_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE user_management_db;

-- ── ตารางกลุ่มผู้ใช้งาน (สร้างก่อน เพราะ users อ้างอิง FK) ──
CREATE TABLE IF NOT EXISTS user_groups (
  group_id   INT AUTO_INCREMENT PRIMARY KEY,
  group_name VARCHAR(100) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- ── ตารางผู้ใช้งาน ──
CREATE TABLE IF NOT EXISTS users (
  user_id    INT AUTO_INCREMENT PRIMARY KEY,
  username   VARCHAR(100) NOT NULL UNIQUE,
  password   VARCHAR(255) NOT NULL,
  group_id   INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  CONSTRAINT fk_user_group
    FOREIGN KEY (group_id)
    REFERENCES user_groups(group_id)
    ON DELETE RESTRICT
    ON UPDATE CASCADE
);

-- ── ข้อมูลตัวอย่างกลุ่ม ──
INSERT INTO user_groups (group_name) VALUES
  ('Administrator'),
  ('Manager'),
  ('Staff')
ON DUPLICATE KEY UPDATE group_name = VALUES(group_name);

-- ── ข้อมูลตัวอย่างผู้ใช้งาน ──
-- รหัสผ่านทุกคนคือ: password123  (bcrypt hash)
INSERT INTO users (username, password, group_id) VALUES
  ('admin',    '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 1),
  ('manager1', '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 2),
  ('staff1',   '$2a$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 3)
ON DUPLICATE KEY UPDATE username = VALUES(username);

SELECT 'Database setup complete!' AS status;
