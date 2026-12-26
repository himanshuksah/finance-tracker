<?php

function handleGetBudgets(): void {
    $user = requireAuth();
    $db = Database::getConnection();

    $stmt = $db->prepare(
        "SELECT id, category, limit_amount, created_at, updated_at 
         FROM budgets WHERE user_id = ?"
    );
    $stmt->execute([$user['sub']]);
    $budgets = $stmt->fetchAll();

    foreach ($budgets as &$b) {
        $b['limit_amount'] = (float)$b['limit_amount'];
    }

    jsonResponse($budgets);
}

function handleUpsertBudget(): void {
    $user = requireAuth();
    $data = getRequestBody();

    $category = $data['category'] ?? '';
    $limitAmount = (float)($data['limit_amount'] ?? 0);

    if (empty($category) || strlen($category) > 100) {
        jsonResponse(['error' => 'Invalid category'], 400);
    }
    if ($limitAmount <= 0 || $limitAmount > 999999999) {
        jsonResponse(['error' => 'Invalid budget amount'], 400);
    }

    $db = Database::getConnection();

    // Upsert: update if exists, insert if not
    $stmt = $db->prepare("SELECT id FROM budgets WHERE user_id = ? AND category = ?");
    $stmt->execute([$user['sub'], $category]);
    $existing = $stmt->fetch();

    if ($existing) {
        $stmt = $db->prepare("UPDATE budgets SET limit_amount = ? WHERE id = ?");
        $stmt->execute([$limitAmount, $existing['id']]);
        $id = $existing['id'];
    } else {
        $id = Database::generateUUID();
        $stmt = $db->prepare(
            "INSERT INTO budgets (id, user_id, category, limit_amount) VALUES (?, ?, ?, ?)"
        );
        $stmt->execute([$id, $user['sub'], $category, $limitAmount]);
    }

    jsonResponse([
        'id' => $id,
        'user_id' => $user['sub'],
        'category' => $category,
        'limit_amount' => $limitAmount,
    ]);
}

function handleDeleteBudget(string $id): void {
    $user = requireAuth();
    $db = Database::getConnection();

    $stmt = $db->prepare("DELETE FROM budgets WHERE id = ? AND user_id = ?");
    $stmt->execute([$id, $user['sub']]);

    if ($stmt->rowCount() === 0) {
        jsonResponse(['error' => 'Budget not found'], 404);
    }

    jsonResponse(['message' => 'Budget deleted']);
}
