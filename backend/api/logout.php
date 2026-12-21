<?php

require_once __DIR__ . '/../config/auth.php';

header('Content-Type: application/json; charset=utf-8');

// Authenticate the request.
$user = authenticateUser();

// Get the token from the Authorization header.
$headers = function_exists('getallheaders')
    ? getallheaders()
    : [];

$authorization = $headers['Authorization']
    ?? $headers['authorization']
    ?? $_SERVER['HTTP_AUTHORIZATION']
    ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
    ?? '';

preg_match('/^Bearer\s+(.+)$/i', trim($authorization), $matches);

$token = trim($matches[1]);

// Hash the token before deleting it.
$tokenHash = hash('sha256', $token);

// Revoke the token.
$stmt = $pdo->prepare(
    "DELETE FROM user_tokens
     WHERE token_hash = :token_hash"
);

$stmt->execute([
    ':token_hash' => $tokenHash
]);

http_response_code(200);

echo json_encode([
    'success' => true,
    'message' => 'Logout successful.'
]);