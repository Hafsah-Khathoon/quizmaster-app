-- QuizMaster Database Initialization Script
CREATE DATABASE IF NOT EXISTS quizdb;
USE quizdb;

-- Create admin user if not exists
INSERT IGNORE INTO user (id, email, name, password, role) 
VALUES (1, 'admin@gmail.com', 'Admin', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9tYoHA8t0r5lDvC', 'ADMIN');

-- Create sample user if not exists  
INSERT IGNORE INTO user (id, email, name, password, role)
VALUES (2, 'user@gmail.com', 'Test User', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9tYoHA8t0r5lDvC', 'USER');

-- Note: Password is 'admin' and 'user' respectively, hashed with BCrypt