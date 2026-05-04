<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Veuillez vous connecter']);
    exit;
}

$data = json_decode(file_get_contents('php://input'), true);
$panier = $data['panier'] ?? [];

if (empty($panier)) {
    echo json_encode(['success' => false, 'message' => 'Panier vide']);
    exit;
}

$userId = $_SESSION['user_id'];
$total = 0;

foreach ($panier as $item) {
    $total += $item['prix'] * $item['quantite'];
}

// Générer numéro de commande unique
$numero = 'CMD-' . date('Ymd') . '-' . rand(1000, 9999);

$pdo->beginTransaction();

try {
    // Insérer commande
    $stmt = $pdo->prepare("INSERT INTO commandes (numero, utilisateur_id, total) VALUES (:numero, :user_id, :total)");
    $stmt->execute(['numero' => $numero, 'user_id' => $userId, 'total' => $total]);
    $commandeId = $pdo->lastInsertId();
    
    // Insérer lignes de commande et mettre à jour stock
    foreach ($panier as $item) {
        $stmt = $pdo->prepare("INSERT INTO lignes_commande (commande_id, livre_id, quantite, prix_unitaire) 
                               VALUES (:commande_id, :livre_id, :quantite, :prix)");
        $stmt->execute([
            'commande_id' => $commandeId,
            'livre_id' => $item['id'],
            'quantite' => $item['quantite'],
            'prix' => $item['prix']
        ]);
        
        // Mettre à jour stock
        $stmt = $pdo->prepare("UPDATE livres SET stock = stock - :quantite WHERE id = :id");
        $stmt->execute(['quantite' => $item['quantite'], 'id' => $item['id']]);
    }
    
    $pdo->commit();
    echo json_encode(['success' => true, 'message' => 'Commande passée avec succès', 'numero' => $numero]);
    
} catch(Exception $e) {
    $pdo->rollBack();
    echo json_encode(['success' => false, 'message' => 'Erreur lors de la commande']);
}
?>