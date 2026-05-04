<?php
require_once 'config/database.php';

$prenom = $_POST['prenom'] ?? '';
$nom = $_POST['nom'] ?? '';
$email = $_POST['email'] ?? '';
$telephone = $_POST['telephone'] ?? '';
$motdepasse = $_POST['motdepasse'] ?? '';
$type_adhesion = $_POST['type_adhesion'] ?? 'standard';

// Validation
if (empty($prenom) || empty($nom) || empty($email) || empty($motdepasse)) {
    echo json_encode(['success' => false, 'message' => 'Tous les champs obligatoires doivent être remplis']);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    echo json_encode(['success' => false, 'message' => 'Email invalide']);
    exit;
}

if (strlen($motdepasse) < 6) {
    echo json_encode(['success' => false, 'message' => 'Le mot de passe doit contenir au moins 6 caractères']);
    exit;
}

// Vérifier si email existe déjà
$stmt = $pdo->prepare("SELECT id FROM utilisateurs WHERE email = :email");
$stmt->execute(['email' => $email]);
if ($stmt->fetch()) {
    echo json_encode(['success' => false, 'message' => 'Cet email est déjà utilisé']);
    exit;
}

// Hachage du mot de passe
$hash = password_hash($motdepasse, PASSWORD_DEFAULT);

$sql = "INSERT INTO utilisateurs (prenom, nom, email, telephone, mot_de_passe, type_adhesion) 
        VALUES (:prenom, :nom, :email, :telephone, :password, :type)";

$stmt = $pdo->prepare($sql);
$result = $stmt->execute([
    'prenom' => $prenom,
    'nom' => $nom,
    'email' => $email,
    'telephone' => $telephone,
    'password' => $hash,
    'type' => $type_adhesion
]);

if ($result) {
    echo json_encode(['success' => true, 'message' => 'Inscription réussie']);
} else {
    echo json_encode(['success' => false, 'message' => 'Erreur lors de l\'inscription']);
}
?>