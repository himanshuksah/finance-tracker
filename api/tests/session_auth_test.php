<?php

declare(strict_types=1);

$tempDir = sys_get_temp_dir() . '/finance-auth-test-' . bin2hex(random_bytes(6));
if (!mkdir($tempDir, 0700, true)) {
    throw new RuntimeException('Could not create the temporary test folder.');
}

try {
    file_put_contents($tempDir . '/config.php', <<<'CONFIG'
<?php
define('JWT_SECRET', bin2hex(random_bytes(32)));
define('JWT_EXPIRY', 3600);
CONFIG
    );
    copy(__DIR__ . '/../helpers.php', $tempDir . '/helpers.php');

    class Database {
        private static ?PDO $connection = null;

        public static function getConnection(): PDO {
            if (self::$connection === null) {
                self::$connection = new PDO('sqlite::memory:');
                self::$connection->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
                @self::$connection->sqliteCreateFunction('NOW', fn() => date('Y-m-d H:i:s'));
                self::$connection->exec('CREATE TABLE sessions (id TEXT, user_id TEXT, token TEXT, expires_at TEXT)');
            }
            return self::$connection;
        }

        public static function generateUUID(): string {
            return bin2hex(random_bytes(16));
        }
    }

    require $tempDir . '/helpers.php';
    $db = Database::getConnection();
    $token = generateJWT('user-1', 'person@example.test');
    $stmt = $db->prepare('INSERT INTO sessions (id, user_id, token, expires_at) VALUES (?, ?, ?, ?)');
    $stmt->execute(['session-1', 'user-1', $token, date('Y-m-d H:i:s', time() + 3600)]);
    $_SERVER['HTTP_AUTHORIZATION'] = 'Bearer ' . $token;

    if (getAuthUser()['sub'] !== 'user-1') {
        throw new RuntimeException('A valid active session was rejected.');
    }

    $db->exec('DELETE FROM sessions');
    if (getAuthUser() !== null) {
        throw new RuntimeException('A revoked session was accepted.');
    }

    $stmt->execute(['session-2', 'another-user', $token, date('Y-m-d H:i:s', time() + 3600)]);
    if (getAuthUser() !== null) {
        throw new RuntimeException('A session belonging to another user was accepted.');
    }

    echo "Session authorization tests passed.\n";
} finally {
    foreach (glob($tempDir . '/*') ?: [] as $file) {
        unlink($file);
    }
    rmdir($tempDir);
}