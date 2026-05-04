-- ============================================
-- BIBLIOTHÈQUE ISCOM - BASE DE DONNÉES
-- À exécuter dans phpMyAdmin (WampServer)
-- ============================================

CREATE DATABASE IF NOT EXISTS bibliotheque_iscom;
USE bibliotheque_iscom;

-- Table des utilisateurs
CREATE TABLE IF NOT EXISTS utilisateurs (
    id INT PRIMARY KEY AUTO_INCREMENT,
    prenom VARCHAR(100) NOT NULL,
    nom VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    telephone VARCHAR(30),
    mot_de_passe VARCHAR(255) NOT NULL,
    type_adhesion ENUM('standard', 'etudiant', 'premium') DEFAULT 'standard',
    date_inscription DATETIME DEFAULT CURRENT_TIMESTAMP,
    actif BOOLEAN DEFAULT TRUE
);

-- Table des catégories
CREATE TABLE IF NOT EXISTS categories (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(100) NOT NULL,
    description TEXT,
    icone VARCHAR(50)
);

-- Table des livres
CREATE TABLE IF NOT EXISTS livres (
    id INT PRIMARY KEY AUTO_INCREMENT,
    titre VARCHAR(200) NOT NULL,
    auteur VARCHAR(150),
    categorie_id INT,
    prix INT NOT NULL,
    stock INT DEFAULT 0,
    annee_publication INT,
    image VARCHAR(255),
    disponible BOOLEAN DEFAULT TRUE,
    date_ajout DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (categorie_id) REFERENCES categories(id)
);

-- Table des commandes
CREATE TABLE IF NOT EXISTS commandes (
    id INT PRIMARY KEY AUTO_INCREMENT,
    numero VARCHAR(50) UNIQUE,
    utilisateur_id INT NOT NULL,
    date_commande DATETIME DEFAULT CURRENT_TIMESTAMP,
    statut ENUM('en_attente', 'validee', 'expediee', 'livree', 'annulee') DEFAULT 'en_attente',
    total INT NOT NULL,
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id)
);

-- Table des lignes de commande
CREATE TABLE IF NOT EXISTS lignes_commande (
    id INT PRIMARY KEY AUTO_INCREMENT,
    commande_id INT NOT NULL,
    livre_id INT NOT NULL,
    quantite INT NOT NULL,
    prix_unitaire INT NOT NULL,
    FOREIGN KEY (commande_id) REFERENCES commandes(id) ON DELETE CASCADE,
    FOREIGN KEY (livre_id) REFERENCES livres(id)
);

-- Table des favoris
CREATE TABLE IF NOT EXISTS favoris (
    utilisateur_id INT NOT NULL,
    livre_id INT NOT NULL,
    date_ajout DATETIME DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (utilisateur_id, livre_id),
    FOREIGN KEY (utilisateur_id) REFERENCES utilisateurs(id) ON DELETE CASCADE,
    FOREIGN KEY (livre_id) REFERENCES livres(id) ON DELETE CASCADE
);

-- Table des messages de contact
CREATE TABLE IF NOT EXISTS contacts (
    id INT PRIMARY KEY AUTO_INCREMENT,
    nom VARCHAR(200) NOT NULL,
    email VARCHAR(255) NOT NULL,
    telephone VARCHAR(30),
    sujet VARCHAR(200),
    message TEXT NOT NULL,
    newsletter BOOLEAN DEFAULT FALSE,
    date_envoi DATETIME DEFAULT CURRENT_TIMESTAMP,
    lu BOOLEAN DEFAULT FALSE
);

-- Insertion des catégories
INSERT IGNORE INTO categories (id, nom, description) VALUES
(1, 'Roman', 'Romans et fictions'),
(2, 'Science', 'Sciences et technologies'),
(3, 'Histoire', 'Histoire et civilisations'),
(4, 'Informatique', 'Programmation et Web'),
(5, 'Journalisme', 'Communication et journalisme'),
(6, 'Art', 'Art et design'),
(7, 'Personnel', 'Développement personnel');

-- Insertion des livres
INSERT IGNORE INTO livres (id, titre, auteur, categorie_id, prix, stock, annee_publication) VALUES
(1, 'HTML & CSS', 'Duckett', 4, 3000, 10, 2018),
(2, 'JavaScript', 'Flanagan', 4, 3500, 8, 2019),
(3, 'React', 'Banks', 4, 4500, 5, 2020),
(4, 'Node.js', 'Cantelon', 4, 5000, 7, 2019),
(5, 'Le Petit Prince', 'Saint-Exupéry', 1, 2500, 15, 1943),
(6, '1984', 'Orwell', 1, 3200, 12, 1949),
(7, 'Practique Du Journalisme', 'Dupont', 5, 4000, 7, 2020),
(8, 'Journalisme et Communication', 'Martin', 5, 7000, 6, 2021),
(9, 'Les Misérables', 'Hugo', 1, 4800, 8, 1862),
(10, 'Physique du Cosmos', 'Traoré', 2, 4200, 5, 2021);

-- Utilisateur test (mot de passe: admin123)
INSERT IGNORE INTO utilisateurs (id, prenom, nom, email, telephone, mot_de_passe, type_adhesion) VALUES
(1, 'Jean', 'Dupont', 'test@iscom.bf', '+226 72 83 05 05', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', 'standard');