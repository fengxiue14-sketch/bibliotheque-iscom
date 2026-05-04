<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Non authentifié']);
    exit;
}

$userId = $_SESSION['user_id'];
$action = $_GET['action'] ?? '';
$livreId = $_GET['livre_id'] ?? 0;

if ($action === 'add') {
    $stmt = $pdo->prepare("INSERT IGNORE INTO favoris (utilisateur_id, livre_id) VALUES (:user_id, :livre_id)");
    $stmt->execute(['user_id' => $userId, 'livre_id' => $livreId]);
    echo json_encode(['success' => true, 'message' => 'Ajouté aux favoris']);
    
} elseif ($action === 'remove') {
    $stmt = $pdo->prepare("DELETE FROM favoris WHERE utilisateur_id = :user_id AND livre_id = :livre_id");
    $stmt->execute(['user_id' => $userId, 'livre_id' => $livreId]);
    echo json_encode(['success' => true, 'message' => 'Retiré des favoris']);
    
} elseif ($action === 'list') {
    $stmt = $pdo->prepare("SELECT l.* FROM livres l 
                           JOIN favoris f ON l.id = f.livre_id 
                           WHERE f.utilisateur_id = :user_id");
    $stmt->execute(['user_id' => $userId]);
    $favoris = $stmt->fetchAll(PDO::FETCH_ASSOC);
    echo json_encode(['success' => true, 'favoris' => $favoris]);
} else {
    echo json_encode(['success' => false, 'message' => 'Action non reconnue']);
}
?>