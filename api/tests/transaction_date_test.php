<?php
require_once __DIR__ . '/../routes/transactions.php';

$isoDate = normalizeTransactionDate('2026-12-26T00:00:00.000Z');
if ($isoDate !== '2026-12-26 00:00:00') {
    fwrite(STDERR, 'ISO transaction dates must be converted to MySQL DATETIME format.
');
    exit(1);
}

$mysqlDate = normalizeTransactionDate('2026-12-26 12:34:56');
if ($mysqlDate !== '2026-12-26 12:34:56') {
    fwrite(STDERR, 'MySQL DATETIME input must remain valid.
');
    exit(1);
}

if (normalizeTransactionDate('not-a-date') !== null) {
    fwrite(STDERR, 'Invalid transaction dates must be rejected.
');
    exit(1);
}

echo "Transaction date normalization tests passed.
";
