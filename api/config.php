<?php
/**
 * Loads private, host-specific settings from config.local.php.
 * Copy config.example.php to config.local.php and fill in its values.
 */
require_once __DIR__ . '/config_validation.php';

$localConfig = __DIR__ . '/config.local.php';

if (!is_file($localConfig)) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'API setup is incomplete. Copy config.example.php to config.local.php and configure it.']);
    exit;
}

require_once $localConfig;

$requiredSettings = ['DB_HOST', 'DB_NAME', 'DB_USER', 'DB_PASS', 'JWT_SECRET', 'SITE_URL', 'MAIL_FROM_NAME', 'MAIL_FROM_EMAIL'];
foreach ($requiredSettings as $setting) {
    if (!defined($setting) || ($setting !== 'DB_PASS' && constant($setting) === '')) {
        http_response_code(503);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode(['error' => 'API setup is incomplete. Review config.local.php.']);
        exit;
    }
}

if (!isAllowedSiteUrl(SITE_URL)) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'SITE_URL must use HTTPS, except for localhost loopback development.']);
    exit;
}

if (DB_PASS === '' && !isEmptyDatabasePasswordAllowed(SITE_URL)) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'A database password is required outside localhost development.']);
    exit;
}

if (strlen(JWT_SECRET) < 64) {
    http_response_code(503);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode(['error' => 'API setup is incomplete. Configure a random JWT secret of at least 64 characters.']);
    exit;
}

define('JWT_EXPIRY', 86400 * 7);
define('TOKEN_EXPIRY_HOURS', 24);
define('BCRYPT_COST', 12);
define('API_URL', rtrim(SITE_URL, '/') . '/api');

if (!defined('ALLOWED_CURRENCIES')) {
    define('ALLOWED_CURRENCIES', ['INR', 'USD', 'EUR', 'GBP', 'JPY']);
}

// Keep PHP and MySQL session timestamps aligned in UTC.
date_default_timezone_set('UTC');

$siteHost = parse_url(SITE_URL, PHP_URL_HOST) ?: '';
$baseHost = preg_replace('/^www\./', '', $siteHost);
define('ALLOWED_ORIGINS', array_values(array_unique(array_filter([
    rtrim(SITE_URL, '/'),
    $baseHost ? 'https://' . $baseHost : null,
    $baseHost ? 'https://www.' . $baseHost : null,
    'http://localhost:8080',
    'http://localhost:5173',
]))));

error_reporting(E_ALL);
ini_set('display_errors', '0');
ini_set('log_errors', '1');
