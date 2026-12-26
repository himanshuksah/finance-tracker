<?php
/**
 * Finance Tracker API Router
 * All requests are routed through this file via .htaccess
 */

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/db.php';

// Set CORS headers and handle preflight
setCorsHeaders();
handlePreflight();

$route = getRoute();
$method = $_SERVER['REQUEST_METHOD'];

// Route mapping
switch (true) {
    // Auth routes
    case $route === '/auth/register' && $method === 'POST':
        require __DIR__ . '/routes/auth.php';
        handleRegister();
        break;
        
    case $route === '/auth/login' && $method === 'POST':
        require __DIR__ . '/routes/auth.php';
        handleLogin();
        break;
        
    case $route === '/auth/logout' && $method === 'POST':
        require __DIR__ . '/routes/auth.php';
        handleLogout();
        break;
        
    case $route === '/auth/me' && $method === 'GET':
        require __DIR__ . '/routes/auth.php';
        handleGetUser();
        break;

    case $route === '/auth/verify-email' && $method === 'GET':
        require __DIR__ . '/routes/auth.php';
        handleVerifyEmail();
        break;
        
    case $route === '/auth/change-password' && $method === 'POST':
        require __DIR__ . '/routes/auth.php';
        handleChangePassword();
        break;
        
    case $route === '/auth/forgot-password' && $method === 'POST':
        require __DIR__ . '/routes/auth.php';
        handleForgotPassword();
        break;
        
    case $route === '/auth/reset-password' && $method === 'POST':
        require __DIR__ . '/routes/auth.php';
        handleResetPassword();
        break;
        
    case $route === '/auth/magic-link' && $method === 'POST':
        require __DIR__ . '/routes/auth.php';
        handleMagicLink();
        break;
        
    case $route === '/auth/verify-magic-link' && $method === 'GET':
        require __DIR__ . '/routes/auth.php';
        handleVerifyMagicLink();
        break;
    
    // Transaction routes
    case $route === '/transactions' && $method === 'GET':
        require __DIR__ . '/routes/transactions.php';
        handleGetTransactions();
        break;
        
    case $route === '/transactions' && $method === 'POST':
        require __DIR__ . '/routes/transactions.php';
        handleCreateTransaction();
        break;
        
    case preg_match('#^/transactions/([a-f0-9-]+)$#', $route, $m) && $method === 'DELETE':
        require __DIR__ . '/routes/transactions.php';
        handleDeleteTransaction($m[1]);
        break;
    
    // Budget routes
    case $route === '/budgets' && $method === 'GET':
        require __DIR__ . '/routes/budgets.php';
        handleGetBudgets();
        break;
        
    case $route === '/budgets' && $method === 'POST':
        require __DIR__ . '/routes/budgets.php';
        handleUpsertBudget();
        break;
        
    case preg_match('#^/budgets/([a-f0-9-]+)$#', $route, $m) && $method === 'DELETE':
        require __DIR__ . '/routes/budgets.php';
        handleDeleteBudget($m[1]);
        break;
    
    // Recurring transaction routes
    case $route === '/recurring' && $method === 'GET':
        require __DIR__ . '/routes/recurring.php';
        handleGetRecurring();
        break;
        
    case $route === '/recurring' && $method === 'POST':
        require __DIR__ . '/routes/recurring.php';
        handleCreateRecurring();
        break;
        
    case preg_match('#^/recurring/([a-f0-9-]+)$#', $route, $m) && $method === 'DELETE':
        require __DIR__ . '/routes/recurring.php';
        handleDeleteRecurring($m[1]);
        break;
    
    // User settings routes
    case $route === '/settings' && $method === 'GET':
        require __DIR__ . '/routes/settings.php';
        handleGetSettings();
        break;
        
    case $route === '/settings' && $method === 'POST':
        require __DIR__ . '/routes/settings.php';
        handleUpsertSettings();
        break;
    
    default:
        jsonResponse(['error' => 'Not found'], 404);
}
