-- Migration: Create registration_settings table
-- Run this SQL in your MySQL database

CREATE TABLE IF NOT EXISTS `registration_settings` (
  `id` int NOT NULL AUTO_INCREMENT,
  `registration_open` datetime NOT NULL,
  `registration_close` datetime NOT NULL,
  `is_active` tinyint(1) DEFAULT '1',
  `created_at` datetime DEFAULT CURRENT_TIMESTAMP,
  `updated_at` datetime DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_0900_ai_ci;

-- Insert default row (inactive by default)
INSERT INTO `registration_settings` (`registration_open`, `registration_close`, `is_active`)
VALUES (NOW(), DATE_ADD(NOW(), INTERVAL 30 DAY), 0);
