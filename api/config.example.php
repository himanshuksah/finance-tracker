<?php
/**
 * Safe configuration template. Copy this file to config.local.php,
 * enter private values there, and never commit config.local.php.
 */
define('DB_HOST', '');
define('DB_NAME', '');
define('DB_USER', '');
define('DB_PASS', '');

// Generate with: openssl rand -hex 32
define('JWT_SECRET', '');

// Your deployed site origin, for example: https://www.example.com
define('SITE_URL', '');

// PHP mail() uses the hosting mail configuration; SMTP credentials are not used here.
define('MAIL_FROM_NAME', 'Finance Tracker');
define('MAIL_FROM_EMAIL', '');

// Optional: customize allowed currency codes (keep in sync with src/lib/constants.ts)
// define('ALLOWED_CURRENCIES', ['INR', 'USD', 'EUR', 'GBP', 'JPY']);