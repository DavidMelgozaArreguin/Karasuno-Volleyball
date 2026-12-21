
<?php

require_once __DIR__ . '/../config/database.php';

header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);

    echo json_encode([
        'success' => false,
        'message' => 'Method not allowed.'
    ]);

    exit;
}

$data = json_decode(file_get_contents('php://input'), true);

if (
    !is_array($data) ||
    empty($data['email']) ||
    empty($data['password'])
) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Email and password are required.'
    ]);

    exit;
}

$email = trim($data['email']);
$password = $data['password'];

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Invalid email address.'
    ]);

    exit;
}

try {
    $stmt = $pdo->prepare(
        "SELECT id, username, email, password
         FROM users
         WHERE email = :email
         LIMIT 1"
    );

    $stmt->execute([
        ':email' => $email
    ]);

    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password'])) {
        http_response_code(401);

        echo json_encode([
            'success' => false,
            'message' => 'Invalid email or password.'
        ]);

        exit;
    }

    // Generate a secure random token.
    $token = bin2hex(random_bytes(32));

    // Store only the SHA-256 hash of the token.
    $tokenHash = hash('sha256', $token);

    // Token expiration: 7 days.
    $expiresAt = gmdate('Y-m-d H:i:s', time() + (7 * 24 * 60 * 60));

    $stmt = $pdo->prepare(
        "INSERT INTO user_tokens (user_id, token_hash, expires_at)
         VALUES (:user_id, :token_hash, :expires_at)"
    );

    $stmt->execute([
        ':user_id' => $user['id'],
        ':token_hash' => $tokenHash,
        ':expires_at' => $expiresAt
    ]);

    http_response_code(200);

    echo json_encode([
        'success' => true,
        'message' => 'Login successful.',
        'token' => $token,
        'token_type' => 'Bearer',
        'expires_at' => gmdate('c', time() + (7 * 24 * 60 * 60)),
        'user' => [
            'id' => $user['id'],
            'username' => $user['username'],
            'email' => $user['email']
        ]
    ]);

} catch (PDOException $e) {
    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'An internal server error occurred.'
    ]);
}
