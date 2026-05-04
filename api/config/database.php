<?php
// Configuration base de données - Bibliothèque ISCOM
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE');
header('Access-Control-Allow-Headers: Content-Type');

// Paramètres de connexion WampServer
define('DB_HOST', 'localhost');
define('DB_NAME', 'bibliotheque_iscom');
define('DB_USER', 'root');
define('DB_PASS', '');  // Mot de passe vide par défaut sous WampServer

try {
    $pdo = new PDO(
        "mysql:host=" . DB_HOST . ";charset=utf8mb4",
        DB_USER,
        DB_PASS,
        [PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION]
    );
    
    // Créer la base si elle n'existe pas
    $pdo->exec("CREATE DATABASE IF NOT EXISTS " . DB_NAME);
    $pdo->exec("USE " . DB_NAME);
    
} catch(PDOException $e) {
    die(json_encode(['success' => false, 'message' => 'Erreur de connexion : ' . $e->getMessage()]));
}
?>