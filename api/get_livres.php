<?php
header('Content-Type: application/json');
require_once 'config/database.php';

$categorie = $_GET['categorie'] ?? '';
$recherche = $_GET['recherche'] ?? '';
$prixMax = $_GET['prix_max'] ?? 10000;

$sql = "SELECT l.*, c.nom as categorie_nom 
        FROM livres l
        LEFT JOIN categories c ON l.categorie_id = c.id
        WHERE l.disponible = 1 AND l.prix <= :prixMax";

$params = ['prixMax' => $prixMax];

if (!empty($categorie) && $categorie !== 'all') {
    $sql .= " AND c.nom = :categorie";
    $params['categorie'] = $categorie;
}

if (!empty($recherche)) {
    $sql .= " AND (l.titre LIKE :recherche OR l.auteur LIKE :recherche)";
    $params['recherche'] = "%$recherche%";
}

$stmt = $pdo->prepare($sql);
$stmt->execute($params);
$livres = $stmt->fetchAll(PDO::FETCH_ASSOC);

echo json_encode(['success' => true, 'livres' => $livres]);
?>