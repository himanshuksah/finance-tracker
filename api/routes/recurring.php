<?php

function handleGetRecurring(): void {
    $user = requireAuth();
    $db = Database::getConnection();

    $stmt = $db->prepare(
        "SELECT id, amount, type, category, description, frequency, created_at 
         FROM recurring_transactions WHERE user_id = ?"
    );
    $stmt->execute([$user['sub']]);
    $items = $stmt->fetchAll();

    foreach ($items as &$item) {
        $item['amount'] = (float)$item['amount'];
    }

    jsonResponse($items);
}

function handleCreateRecurring(): void {
    $user = requireAuth();
    $data = getRequestBody();

    $amount = (float)($data['amount'] ?? 0);
    $type = $data['type'] ?? '';
    $category = $data['category'] ?? '';
    $description = isset($data['description']) ? substr($data['description'], 0, 500) : null;
    $frequency = $data['frequency'] ?? 'Monthly';

    if ($amount <= 0 || $amount > 999999999) {
        jsonResponse(['error' => 'Invalid amount'], 400);
    }
    if (!in_array($type, ['Income', 'Expense'])) {
        jsonResponse(['error' => 'Invalid type'], 400);
    }
    if (empty($category) || strlen($category) > 100) {
        jsonResponse(['error' => 'Invalid category'], 400);
    }
    if (!is_string($frequency) || $frequency === '' || strlen($frequency) > 50) {
        jsonResponse(['error' => 'Invalid frequency'], 400);
    }

    $db = Database::getConnection();
    $id = Database::generateUUID();

    $stmt = $db->prepare(
        "INSERT INTO recurring_transactions (id, user_id, amount, type, category, description, frequency) 
         VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([$id, $user['sub'], $amount, $type, $category, $description, $frequency]);

    jsonResponse([
        'id' => $id,
        'user_id' => $user['sub'],
        'amount' => $amount,
        'type' => $type,
        'category' => $category,
        'description' => $description,
        'frequency' => $frequency,
    ], 201);
}

function handleDeleteRecurring(string $id): void {
    $user = requireAuth();
    $db = Database::getConnection();

    $stmt = $db->prepare("DELETE FROM recurring_transactions WHERE id = ? AND user_id = ?");
    $stmt->execute([$id, $user['sub']]);

    if ($stmt->rowCount() === 0) {
        jsonResponse(['error' => 'Recurring transaction not found'], 404);
    }

    jsonResponse(['message' => 'Recurring transaction deleted']);
}
