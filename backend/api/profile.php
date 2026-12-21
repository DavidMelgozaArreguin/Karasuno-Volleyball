<?php

require_once __DIR__ . '/../config/auth.php';

header('Content-Type: application/json; charset=utf-8');

// Authenticate the request.
$user = authenticateUser();

// Return the authenticated user's information.
http_response_code(200);

echo json_encode([
    'success' => true,
    'user' => [
        'id' => $user['id'],
        'username' => $user['username'],
        'email' => $user['email']
    ]
]);