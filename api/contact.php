<?php
require_once 'config/database.php';

$nom = $_POST['nom'] ?? '';
$email = $_POST['email'] ?? '';
$telephone = $_POST['telephone'] ?? '';
$sujet = $_POST['sujet'] ?? 'Demande';
$message = $_POST['message'] ?? '';
$newsletter = isset($_POST['newsletter']) ? 1 : 0;

if (empty($nom) || empty($email) || empty($message)) {
    echo json_encode(['success' => false, 'message' => 'Veuillez remplir tous les champs obligatoires']);
    exit;
}

$sql = "INSERT INTO contacts (nom, email, telephone, sujet, message, newsletter) 
        VALUES (:nom, :email, :telephone, :sujet, :message, :newsletter)";

$stmt = $pdo->prepare($sql);
$result = $stmt->execute([
    'nom' => $nom,
    'email' => $email,
    'telephone' => $telephone,
    'sujet' => $sujet,
    'message' => $message,
    'newsletter' => $newsletter
]);

if ($result) {
    echo json_encode(['success' => true, 'message' => 'Message envoyé avec succès']);
} else {
    echo json_encode(['success' => false, 'message' => 'Erreur lors de l\'envoi']);
}
?>