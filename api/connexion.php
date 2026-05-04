<?php
require_once 'config/database.php';

session_start();

$email = $_POST['email'] ?? '';
$password = $_POST['password'] ?? '';
$seSouvenir = isset($_POST['se_souvenir']) ? true : false;

if (empty($email) || empty($password)) {
    echo json_encode(['success' => false, 'message' => 'Veuillez remplir tous les champs']);
    exit;
}

$stmt = $pdo->prepare("SELECT * FROM utilisateurs WHERE email = :email AND actif = 1");
$stmt->execute(['email' => $email]);
$user = $stmt->fetch(PDO::FETCH_ASSOC);

if ($user && password_verify($password, $user['mot_de_passe'])) {
    $_SESSION['user_id'] = $user['id'];
    $_SESSION['user_nom'] = $user['prenom'] . ' ' . $user['nom'];
    $_SESSION['user_email'] = $user['email'];
    
    if ($seSouvenir) {
        setcookie('user_email', $user['email'], time() + 30 * 24 * 3600, '/');
    }
    
    echo json_encode([
        'success' => true,
        'redirect' => '../profil.html',
        'user' => [
            'id' => $user['id'],
            'nom' => $user['prenom'] . ' ' . $user['nom'],
            'email' => $user['email']
        ]
    ]);
} else {
    echo json_encode(['success' => false, 'message' => 'Email ou mot de passe incorrect']);
}
?>