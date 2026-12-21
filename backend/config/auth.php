
<?php

require_once __DIR__ . '/database.php';

function authenticateUser(): array
{
    // Get the Authorization header.
    $headers = function_exists('getallheaders')
        ? getallheaders()
        : [];

    $authorization = $headers['Authorization']
        ?? $headers['authorization']
        ?? $_SERVER['HTTP_AUTHORIZATION']
        ?? $_SERVER['REDIRECT_HTTP_AUTHORIZATION']
        ?? '';

    // Check the Bearer token format.
    if (!preg_match('/^Bearer\s+(.+)$/i', trim($authorization), $matches)) {
        http_response_code(401);

        echo json_encode([
            'success' => false,
            'message' => 'Authentication token is required.'
        ]);

        exit;
    }

    $token = trim($matches[1]);

    // Hash the received token.
    $tokenHash = hash('sha256', $token);

    // Find a valid, non-expired token.
    $stmt = $GLOBALS['pdo']->prepare(
        "SELECT u.id, u.username, u.email
         FROM user_tokens t
         INNER JOIN users u ON u.id = t.user_id
         WHERE t.token_hash = :token_hash
           AND t.expires_at > UTC_TIMESTAMP()
         LIMIT 1"
    );

    $stmt->execute([
        ':token_hash' => $tokenHash
    ]);

    $user = $stmt->fetch();

    if (!$user) {
        http_response_code(401);

        echo json_encode([
            'success' => false,
            'message' => 'Invalid or expired authentication token.'
        ]);

        exit;
    }

    return $user;
}