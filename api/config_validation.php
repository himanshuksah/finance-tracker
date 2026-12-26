<?php
/** URL and local-development configuration checks. */
function isLocalHttpSiteUrl(string $url): bool {
    if (!filter_var($url, FILTER_VALIDATE_URL)) {
        return false;
    }

    $parts = parse_url($url);
    if (!is_array($parts) || strtolower($parts['scheme'] ?? '') !== 'http') {
        return false;
    }

    $host = strtolower(trim((string)($parts['host'] ?? ''), '[]'));
    return in_array($host, ['localhost', '127.0.0.1', '::1'], true);
}

function isAllowedSiteUrl(string $url): bool {
    if (!filter_var($url, FILTER_VALIDATE_URL)) {
        return false;
    }

    return strtolower((string)parse_url($url, PHP_URL_SCHEME)) === 'https'
        || isLocalHttpSiteUrl($url);
}

function isEmptyDatabasePasswordAllowed(string $siteUrl): bool {
    return isLocalHttpSiteUrl($siteUrl);
}
