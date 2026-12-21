
<?php

header('Content-Type: application/json; charset=utf-8');

// Get the API key from the environment.
$apiKey = getenv('API_SPORTS_KEY');

if (!$apiKey) {
    http_response_code(500);

    echo json_encode([
        'success' => false,
        'message' => 'API key is not configured.'
    ]);

    exit;
}

// Get the league and season parameters.
$league = $_GET['league'] ?? '';
$season = $_GET['season'] ?? '';

if (!ctype_digit((string) $league) || (int) $league <= 0) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'A valid league ID is required.'
    ]);

    exit;
}

if (!ctype_digit((string) $season) || (int) $season < 2022 || (int) $season > 2024) {
    http_response_code(400);

    echo json_encode([
        'success' => false,
        'message' => 'Season must be between 2022 and 2024.'
    ]);

    exit;
}

// Configure the API request.
$query = http_build_query([
    'league' => $league,
    'season' => $season
]);

$url = 'https://v1.volleyball.api-sports.io/games?' . $query;

$options = [
    'http' => [
        'method' => 'GET',
        'header' => "x-apisports-key: $apiKey\r\nAccept: application/json\r\n",
        'timeout' => 15,
        'ignore_errors' => true
    ]
];

$context = stream_context_create($options);

// Send the request.
$response = file_get_contents($url, false, $context);

if ($response === false) {
    http_response_code(502);

    echo json_encode([
        'success' => false,
        'message' => 'Could not connect to API-Sports.'
    ]);

    exit;
}

// Get the HTTP status code.
$statusLine = $http_response_header[0] ?? '';
preg_match('/\s(\d{3})\s/', $statusLine, $matches);

$statusCode = isset($matches[1]) ? (int) $matches[1] : 502;

http_response_code($statusCode);

// Return the API response.
echo $response;
