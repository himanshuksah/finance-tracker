<?php
require_once __DIR__ . '/config.php';

/**
 * Set CORS headers
 */
function setCorsHeaders(): void {
    $origin = $_SERVER['HTTP_ORIGIN'] ?? '';

    if (in_array($origin, ALLOWED_ORIGINS, true)) {
        header("Access-Control-Allow-Origin: $origin");
        header('Vary: Origin');
    }
    
    header("Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS");
    header("Access-Control-Allow-Headers: Content-Type, Authorization");
    header("Content-Type: application/json; charset=utf-8");
}

/**
 * Handle OPTIONS preflight
 */
function handlePreflight(): void {
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        setCorsHeaders();
        http_response_code(200);
        exit;
    }
}

/**
 * Generate JWT token
 */
function generateJWT(string $userId, string $email): string {
    $header = base64url_encode(json_encode(['alg' => 'HS256', 'typ' => 'JWT']));
    $payload = base64url_encode(json_encode([
        'sub' => $userId,
        'email' => $email,
        'iat' => time(),
        'exp' => time() + JWT_EXPIRY,
    ]));
    
    $signature = base64url_encode(
        hash_hmac('sha256', "$header.$payload", JWT_SECRET, true)
    );
    
    return "$header.$payload.$signature";
}

/** Store a server-side session so logout and password changes revoke JWTs. */
function storeSession(string $userId, string $token): void {
    $stmt = Database::getConnection()->prepare(
        'INSERT INTO sessions (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)'
    );
    $stmt->execute([
        Database::generateUUID(),
        $userId,
        $token,
        date('Y-m-d H:i:s', time() + JWT_EXPIRY),
    ]);
}

/**
 * Verify JWT token and return payload
 */
function verifyJWT(string $token): ?array {
    $parts = explode('.', $token);
    if (count($parts) !== 3) return null;
    
    [$header, $payload, $signature] = $parts;
    
    $expectedSig = base64url_encode(
        hash_hmac('sha256', "$header.$payload", JWT_SECRET, true)
    );
    
    if (!hash_equals($expectedSig, $signature)) return null;
    
    $data = json_decode(base64url_decode($payload), true);
    if (!$data) return null;
    
    // Check expiry
    if (isset($data['exp']) && $data['exp'] < time()) return null;
    
    return $data;
}

/**
 * Get authenticated user from Authorization header
 */
function getAuthUser(): ?array {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    
    if (!preg_match('/^Bearer\s+(.+)$/i', $authHeader, $matches)) {
        return null;
    }
    
    $user = verifyJWT($matches[1]);
    if (!$user || empty($user['sub'])) {
        return null;
    }

    $db = Database::getConnection();
    $stmt = $db->prepare('SELECT id FROM sessions WHERE token = ? AND user_id = ? AND expires_at > NOW()');
    $stmt->execute([$matches[1], $user['sub']]);

    return $stmt->fetch() ? $user : null;
}

/**
 * Require authentication - returns user data or sends 401
 */
function requireAuth(): array {
    $user = getAuthUser();
    if (!$user) {
        http_response_code(401);
        echo json_encode(['error' => 'Unauthorized']);
        exit;
    }
    return $user;
}

/**
 * Get JSON request body
 */
function getRequestBody(): array {
    $body = file_get_contents('php://input');
    $data = json_decode($body, true);
    return $data ?: [];
}

/**
 * Send JSON response
 */
function jsonResponse(mixed $data, int $status = 200): void {
    http_response_code($status);
    echo json_encode($data);
    exit;
}

/**
 * Base64 URL-safe encode
 */
function base64url_encode(string $data): string {
    return rtrim(strtr(base64_encode($data), '+/', '-_'), '=');
}

/**
 * Base64 URL-safe decode
 */
function base64url_decode(string $data): string {
    return base64_decode(strtr($data, '-_', '+/'));
}

/**
 * Generate a secure random token
 */
function generateToken(int $length = 64): string {
    return bin2hex(random_bytes($length / 2));
}

/**
 * Validate email format
 */
function isValidEmail(string $email): bool {
    return filter_var($email, FILTER_VALIDATE_EMAIL) !== false && strlen($email) <= 255;
}

/**
 * Validate password strength
 */
function isValidPassword(string $password): bool {
    return strlen($password) >= 8 
        && preg_match('/[A-Z]/', $password) 
        && preg_match('/[a-z]/', $password) 
        && preg_match('/[0-9]/', $password);
}

/**
 * Send email using PHP mail() or SMTP
 */
function sendEmail(string $to, string $subject, string $html): bool {
    // Using PHPMailer-compatible approach with mail()
    $headers = [
        'MIME-Version: 1.0',
        'Content-type: text/html; charset=UTF-8',
        'From: ' . MAIL_FROM_NAME . ' <' . MAIL_FROM_EMAIL . '>',
        'Reply-To: ' . MAIL_FROM_EMAIL,
        'X-Mailer: PHP/' . phpversion(),
    ];
    
    return mail($to, $subject, $html, implode("\r\n", $headers));
}

/**
 * Get route from request URI
 */
function getRoute(): string {
    $uri = $_SERVER['REQUEST_URI'];
    $basePath = '/api';
    
    // Remove base path
    if (strpos($uri, $basePath) === 0) {
        $uri = substr($uri, strlen($basePath));
    }
    
    // Remove query string
    $uri = strtok($uri, '?');
    
    // Remove trailing slash
    return rtrim($uri, '/') ?: '/';
}
