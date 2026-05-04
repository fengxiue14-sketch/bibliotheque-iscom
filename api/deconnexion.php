<?php
session_start();
session_destroy();
setcookie('user_email', '', time() - 3600, '/');
echo json_encode(['success' => true, 'message' => 'Déconnecté']);
?>