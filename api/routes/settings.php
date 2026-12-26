<?php

function handleGetSettings(): void {
    $user = requireAuth();
    $db = Database::getConnection();

    $stmt = $db->prepare("SELECT id, currency_code, created_at, updated_at FROM user_settings WHERE user_id = ?");
    $stmt->execute([$user['sub']]);
    $settings = $stmt->fetch();

    if (!$settings) {
        // Create default settings
        $id = Database::generateUUID();
        $stmt = $db->prepare("INSERT INTO user_settings (id, user_id, currency_code) VALUES (?, ?, 'INR')");
        $stmt->execute([$id, $user['sub']]);
        
        $settings = [
            'id' => $id,
            'currency_code' => 'INR',
            'created_at' => date('Y-m-d H:i:s'),
            'updated_at' => date('Y-m-d H:i:s'),
        ];
    }

    jsonResponse($settings);
}

function handleUpsertSettings(): void {
    $user = requireAuth();
    $data = getRequestBody();

    $currencyCode = $data['currency_code'] ?? 'INR';
    $allowedCurrencies = defined('ALLOWED_CURRENCIES') ? ALLOWED_CURRENCIES : ['INR', 'USD', 'EUR', 'GBP', 'JPY'];
    
    if (!in_array($currencyCode, $allowedCurrencies, true)) {
        jsonResponse(['error' => 'Invalid currency code'], 400);
    }

    $db = Database::getConnection();

    $stmt = $db->prepare("SELECT id FROM user_settings WHERE user_id = ?");
    $stmt->execute([$user['sub']]);
    $existing = $stmt->fetch();

    if ($existing) {
        $stmt = $db->prepare("UPDATE user_settings SET currency_code = ? WHERE user_id = ?");
        $stmt->execute([$currencyCode, $user['sub']]);
    } else {
        $id = Database::generateUUID();
        $stmt = $db->prepare("INSERT INTO user_settings (id, user_id, currency_code) VALUES (?, ?, ?)");
        $stmt->execute([$id, $user['sub'], $currencyCode]);
    }

    jsonResponse(['currency_code' => $currencyCode, 'message' => 'Settings updated']);
}
