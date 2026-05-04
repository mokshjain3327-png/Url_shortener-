-- Run this file in MySQL Workbench to set up the database

CREATE DATABASE IF NOT EXISTS url_shortener;

USE url_shortener;

CREATE TABLE IF NOT EXISTS urls (
  id          INT AUTO_INCREMENT PRIMARY KEY,
  original    TEXT NOT NULL,
  short_code  VARCHAR(10) NOT NULL UNIQUE,
  clicks      INT DEFAULT 0,
  created_at  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
