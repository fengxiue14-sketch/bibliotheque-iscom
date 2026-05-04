<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Non authentifié']);
    exit;
}

$userId = $_SESSION['user_id'];

$sql = "SELECT c.*, 
        (SELECT COUNT(*) FROM lignes_commande WHERE commande_id = c.id) as nb_articles
        FROM commandes c
        WHERE c.utilisateur_id = :user_id
        ORDER BY c.date_commande DESC";

$stmt = $pdo->prepare($sql);
$stmt->execute(['user_id' => $userId]);
$commandes = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(['success' => true, 'commandes' => $commandes]);
?>