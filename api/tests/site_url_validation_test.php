<?php
require_once __DIR__ . '/../config_validation.php';

$cases = [
    ['http://localhost', true, true],
    ['http://localhost:8080', true, true],
    ['http://127.0.0.1', true, true],
    ['http://[::1]', true, true],
    ['https://finance.example.com', true, false],
    ['http://finance.example.com', false, false],
    ['ftp://localhost', false, false],
];

foreach ($cases as [$url, $expectedAllowed, $expectedEmptyPasswordAllowed]) {
    if (isAllowedSiteUrl($url) !== $expectedAllowed) {
        fwrite(STDERR, "Unexpected SITE_URL validation result for {$url}\n");
        exit(1);
    }
    if (isEmptyDatabasePasswordAllowed($url) !== $expectedEmptyPasswordAllowed) {
        fwrite(STDERR, "Unexpected empty database-password rule for {$url}\n");
        exit(1);
    }
}

echo "SITE_URL validation tests passed.\n";
