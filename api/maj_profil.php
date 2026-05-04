<?php
session_start();
require_once 'config/database.php';

if (!isset($_SESSION['user_id'])) {
    echo json_encode(['success' => false, 'message' => 'Non authentifié']);
    exit;
}

$userId = $_SESSION['user_id'];
$prenom = $_POST['prenom'] ?? '';
$nom = $_POST['nom'] ?? '';
$telephone = $_POST['telephone'] ?? '';
$newPassword = $_POST['motdepasse'] ?? '';

$sql = "UPDATE utilisateurs SET prenom = :prenom, nom = :nom, telephone = :telephone";
$params = [
    'prenom' => $prenom,
    'nom' => $nom,
    'telephone' => $telephone,
    'id' => $userId
];

if (!empty($newPassword)) {
    $hash = password_hash($newPassword, PASSWORD_DEFAULT);
    $sql .= ", mot_de_passe = :password";
    $params['password'] = $hash;
}

$sql .= " WHERE id = :id";
$stmt = $pdo->prepare($sql);
$result = $stmt->execute($params);

if ($result) {
    $_SESSION['user_nom'] = $prenom . ' ' . $nom;
    echo json_encode(['success' => true, 'message' => 'Profil mis à jour']);
} else {
    echo json_encode(['success' => false, 'message' => 'Erreur lors de la mise à jour']);
}
?>