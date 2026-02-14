-- The Solve Hub Database Setup Script for MySQL

-- Create database
CREATE DATABASE IF NOT EXISTS solvehub_db;

-- Use the database
USE solvehub_db;

-- Users table
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('SEEKER', 'PROVIDER', 'ADMIN')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- Problems table
CREATE TABLE problems (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(100) NOT NULL,
    budget DECIMAL(10,2),
    deadline TIMESTAMP NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'OPEN' CHECK (status IN ('OPEN', 'CLOSED')),
    created_by_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (created_by_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Proposals table
CREATE TABLE proposals (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    message TEXT NOT NULL,
    estimated_cost DECIMAL(10,2) NOT NULL,
    timeline VARCHAR(100) NOT NULL,
    problem_id BIGINT NOT NULL,
    provider_id BIGINT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    FOREIGN KEY (problem_id) REFERENCES problems(id) ON DELETE CASCADE,
    FOREIGN KEY (provider_id) REFERENCES users(id) ON DELETE CASCADE
);

-- Create indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_problems_status ON problems(status);
CREATE INDEX idx_problems_created_by ON problems(created_by_id);
CREATE INDEX idx_proposals_problem ON proposals(problem_id);
CREATE INDEX idx_proposals_provider ON proposals(provider_id);

-- Sample Users
INSERT INTO users (name, email, password, role) VALUES
('Alice Seeker', 'alice@example.com', '$2a$10$nxKQpF0yYxr5wKfVBmxdWO8WvYPqGxMrWFGBsHx3H5bZVPqxz7D2C', 'SEEKER'),
('Bob Provider', 'bob@example.com', '$2a$10$nxKQpF0yYxr5wKfVBmxdWO8WvYPqGxMrWFGBsHx3H5bZVPqxz7D2C', 'PROVIDER'),
('Charlie Provider', 'charlie@example.com', '$2a$10$nxKQpF0yYxr5wKfVBmxdWO8WvYPqGxMrWFGBsHx3H5bZVPqxz7D2C', 'PROVIDER');

-- Sample Problems
INSERT INTO problems (title, description, category, budget, deadline, status, created_by_id) VALUES
('Need a logo design', 'Looking for a modern, minimalist logo for my tech startup', 'Design', 500.00, '2024-03-15 23:59:59', 'OPEN', 1),
('Website development', 'Need a responsive website with React and Node.js', 'Technology', 3000.00, '2024-04-30 23:59:59', 'OPEN', 1),
('Marketing strategy', 'Looking for help creating a social media marketing strategy', 'Marketing', 1500.00, '2024-03-31 23:59:59', 'OPEN', 1);

-- Sample Proposals
INSERT INTO proposals (message, estimated_cost, timeline, problem_id, provider_id) VALUES
('I can create a unique logo that represents your brand. Portfolio available upon request.', 450.00, '1 week', 1, 2),
('Experienced full-stack developer with 5+ years in React/Node. Can deliver within budget.', 2800.00, '6 weeks', 2, 2),
('I specialize in tech startup marketing. Let me help you grow your audience.', 1400.00, '3 weeks', 3, 3);
