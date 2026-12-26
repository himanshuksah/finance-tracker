<?php

function normalizeTransactionDate(mixed $dateInput): ?string {
    if (!is_string($dateInput) || trim($dateInput) === '') {
        return null;
    }

    try {
        return (new DateTimeImmutable($dateInput))->format('Y-m-d H:i:s');
    } catch (Throwable) {
        return null;
    }
}

function handleGetTransactions(): void {
    $user = requireAuth();
    $db = Database::getConnection();

    $stmt = $db->prepare(
        "SELECT id, amount, type, category, description, date, created_at 
         FROM transactions WHERE user_id = ? ORDER BY date DESC LIMIT 1000"
    );
    $stmt->execute([$user['sub']]);
    $transactions = $stmt->fetchAll();

    // Convert amount to float for consistency
    foreach ($transactions as &$t) {
        $t['amount'] = (float)$t['amount'];
    }

    jsonResponse($transactions);
}

function handleCreateTransaction(): void {
    $user = requireAuth();
    $data = getRequestBody();

    $amount = (float)($data['amount'] ?? 0);
    $type = $data['type'] ?? '';
    $category = $data['category'] ?? '';
    $description = isset($data['description']) ? substr($data['description'], 0, 500) : null;
    $dateInput = $data['date'] ?? date('Y-m-d H:i:s');
    $date = normalizeTransactionDate($dateInput);
    if ($date === null) {
        jsonResponse(['error' => 'Invalid date'], 400);
    }

    // Validation
    if ($amount <= 0 || $amount > 999999999) {
        jsonResponse(['error' => 'Invalid amount'], 400);
    }
    if (!in_array($type, ['Income', 'Expense'])) {
        jsonResponse(['error' => 'Invalid type'], 400);
    }
    if (empty($category) || strlen($category) > 100) {
        jsonResponse(['error' => 'Invalid category'], 400);
    }

    $db = Database::getConnection();
    $id = Database::generateUUID();

    $stmt = $db->prepare(
        "INSERT INTO transactions (id, user_id, amount, type, category, description, date) 
         VALUES (?, ?, ?, ?, ?, ?, ?)"
    );
    $stmt->execute([$id, $user['sub'], $amount, $type, $category, $description, $date]);

    jsonResponse([
        'id' => $id,
        'user_id' => $user['sub'],
        'amount' => $amount,
        'type' => $type,
        'category' => $category,
        'description' => $description,
        'date' => $date,
    ], 201);
}

function handleDeleteTransaction(string $id): void {
    $user = requireAuth();
    $db = Database::getConnection();

    $stmt = $db->prepare("DELETE FROM transactions WHERE id = ? AND user_id = ?");
    $stmt->execute([$id, $user['sub']]);

    if ($stmt->rowCount() === 0) {
        jsonResponse(['error' => 'Transaction not found'], 404);
    }

    jsonResponse(['message' => 'Transaction deleted']);
}
