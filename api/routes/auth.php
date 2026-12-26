<?php

function handleRegister(): void {
    $data = getRequestBody();
    $email = trim($data['email'] ?? '');
    $password = $data['password'] ?? '';

    if (!isValidEmail($email)) {
        jsonResponse(['error' => 'Invalid email address'], 400);
    }
    if (!isValidPassword($password)) {
        jsonResponse(['error' => 'Password must be at least 8 characters with uppercase, lowercase, and number'], 400);
    }

    $db = Database::getConnection();

    // Check if email already exists
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([strtolower($email)]);
    if ($stmt->fetch()) {
        jsonResponse(['error' => 'Email already registered'], 409);
    }

    $userId = Database::generateUUID();
    $passwordHash = password_hash($password, PASSWORD_BCRYPT, ['cost' => BCRYPT_COST]);
    $verifyToken = generateToken();

    $stmt = $db->prepare(
        "INSERT INTO users (id, email, password_hash, email_verify_token) VALUES (?, ?, ?, ?)"
    );
    $stmt->execute([$userId, strtolower($email), $passwordHash, $verifyToken]);

    // Send verification email
    $verifyLink = API_URL . "/auth/verify-email?token=" . urlencode($verifyToken);
    $brandName = htmlspecialchars(MAIL_FROM_NAME, ENT_QUOTES, 'UTF-8');
    $year = date('Y');
    $html = <<<HTML
    <!DOCTYPE html><html><body style="font-family:Arial,sans-serif;margin:0;padding:0;background:#f5f7f8;">
    <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#22c55e 0%,#149b93 100%);padding:40px 20px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:28px;">💰 {$brandName}</h1>
    <p style="color:rgba(255,255,255,0.9);margin-top:10px;">Email Verification</p>
    </div>
    <div style="padding:40px 30px;">
    <h2 style="color:#1e293b;margin-top:0;">Verify your email</h2>
    <p style="color:#64748b;line-height:1.7;">Click the button below to verify your email address:</p>
    <div style="text-align:center;margin:35px 0;">
    <a href="{$verifyLink}" style="display:inline-block;background:linear-gradient(135deg,#22c55e 0%,#149b93 100%);color:#fff;text-decoration:none;padding:16px 48px;border-radius:10px;font-weight:600;font-size:16px;">Verify Email</a>
    </div>
    <p style="color:#94a3b8;font-size:14px;">If you didn't create an account, ignore this email.</p>
    </div>
    <div style="background:#f8fafc;padding:20px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© {$year} {$brandName}</p>
    </div></div></body></html>
    HTML;

    sendEmail($email, 'Verify your email - ' . MAIL_FROM_NAME, $html);

    // Auto-generate JWT for immediate login
    $token = generateJWT($userId, strtolower($email));
    storeSession($userId, $token);

    jsonResponse([
        'user' => [
            'id' => $userId,
            'email' => strtolower($email),
            'email_verified' => false,
        ],
        'token' => $token,
        'message' => 'Account created! Please verify your email.',
    ], 201);
}

function handleLogin(): void {
    $data = getRequestBody();
    $email = trim($data['email'] ?? '');
    $password = $data['password'] ?? '';

    if (!$email || !$password) {
        jsonResponse(['error' => 'Email and password are required'], 400);
    }

    $db = Database::getConnection();

    $stmt = $db->prepare("SELECT id, email, password_hash, email_verified FROM users WHERE email = ?");
    $stmt->execute([strtolower($email)]);
    $user = $stmt->fetch();

    if (!$user || !password_verify($password, $user['password_hash'])) {
        jsonResponse(['error' => 'Invalid email or password'], 401);
    }

    $token = generateJWT($user['id'], $user['email']);

    storeSession($user['id'], $token);

    jsonResponse([
        'user' => [
            'id' => $user['id'],
            'email' => $user['email'],
            'email_verified' => (bool)$user['email_verified'],
        ],
        'token' => $token,
    ]);
}

function handleLogout(): void {
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    if (preg_match('/^Bearer\s+(.+)$/i', $authHeader, $matches)) {
        $db = Database::getConnection();
        $stmt = $db->prepare("DELETE FROM sessions WHERE token = ?");
        $stmt->execute([$matches[1]]);
    }
    jsonResponse(['message' => 'Logged out']);
}

function handleGetUser(): void {
    $user = requireAuth();
    
    $db = Database::getConnection();
    $stmt = $db->prepare("SELECT id, email, email_verified, created_at FROM users WHERE id = ?");
    $stmt->execute([$user['sub']]);
    $userData = $stmt->fetch();

    if (!$userData) {
        jsonResponse(['error' => 'User not found'], 404);
    }

    jsonResponse([
        'user' => [
            'id' => $userData['id'],
            'email' => $userData['email'],
            'email_verified' => (bool)$userData['email_verified'],
            'created_at' => $userData['created_at'],
        ],
    ]);
}

function handleVerifyEmail(): void {
    $token = $_GET['token'] ?? '';
    $wantsJson = strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') !== false;

    if (!is_string($token) || $token === '') {
        if (!$wantsJson) {
            header('Location: ' . rtrim(SITE_URL, '/') . '/login?verified=0');
            exit;
        }
        jsonResponse(['error' => 'Verification token is required'], 400);
    }

    $db = Database::getConnection();
    $stmt = $db->prepare('SELECT id FROM users WHERE email_verify_token = ?');
    $stmt->execute([$token]);
    $user = $stmt->fetch();

    if (!$user) {
        if (!$wantsJson) {
            header('Location: ' . rtrim(SITE_URL, '/') . '/login?verified=0');
            exit;
        }
        jsonResponse(['error' => 'Invalid or expired verification link'], 400);
    }

    $stmt = $db->prepare('UPDATE users SET email_verified = 1, email_verify_token = NULL WHERE id = ?');
    $stmt->execute([$user['id']]);

    if (!$wantsJson) {
        header('Location: ' . rtrim(SITE_URL, '/') . '/login?verified=1');
        exit;
    }
    jsonResponse(['message' => 'Email address verified. You can return to the app and sign in.']);
}

function handleChangePassword(): void {
    $user = requireAuth();
    $data = getRequestBody();
    $newPassword = $data['password'] ?? '';

    if (!isValidPassword($newPassword)) {
        jsonResponse(['error' => 'Password must be at least 8 characters with uppercase, lowercase, and number'], 400);
    }

    $db = Database::getConnection();
    $passwordHash = password_hash($newPassword, PASSWORD_BCRYPT, ['cost' => BCRYPT_COST]);
    
    $stmt = $db->prepare("UPDATE users SET password_hash = ? WHERE id = ?");
    $stmt->execute([$passwordHash, $user['sub']]);

    // Invalidate all other sessions
    $authHeader = $_SERVER['HTTP_AUTHORIZATION'] ?? '';
    preg_match('/^Bearer\s+(.+)$/i', $authHeader, $matches);
    $currentToken = $matches[1] ?? '';
    
    $stmt = $db->prepare("DELETE FROM sessions WHERE user_id = ? AND token != ?");
    $stmt->execute([$user['sub'], $currentToken]);

    jsonResponse(['message' => 'Password changed successfully']);
}

function handleForgotPassword(): void {
    $data = getRequestBody();
    $email = trim($data['email'] ?? '');

    if (!isValidEmail($email)) {
        jsonResponse(['error' => 'Invalid email'], 400);
    }

    $db = Database::getConnection();
    
    // Check if user exists (don't reveal if not)
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([strtolower($email)]);
    $user = $stmt->fetch();

    // Always return success to prevent email enumeration
    if (!$user) {
        jsonResponse(['message' => 'If an account with that email exists, a reset link has been sent.']);
    }

    // Delete old tokens for this email
    $stmt = $db->prepare("DELETE FROM password_resets WHERE email = ?");
    $stmt->execute([strtolower($email)]);

    // Create new token
    $token = generateToken();
    $expiresAt = date('Y-m-d H:i:s', time() + (TOKEN_EXPIRY_HOURS * 3600));
    
    $stmt = $db->prepare("INSERT INTO password_resets (id, email, token, expires_at) VALUES (?, ?, ?, ?)");
    $stmt->execute([Database::generateUUID(), strtolower($email), $token, $expiresAt]);

    // Send email
    $resetLink = rtrim(SITE_URL, '/') . "/reset-password?token=" . urlencode($token);
    $brandName = htmlspecialchars(MAIL_FROM_NAME, ENT_QUOTES, 'UTF-8');
    $year = date('Y');
    $html = <<<HTML
    <!DOCTYPE html><html><body style="font-family:Arial,sans-serif;margin:0;padding:0;background:#f5f7f8;">
    <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#22c55e 0%,#149b93 100%);padding:40px 20px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:28px;">💰 {$brandName}</h1>
    <p style="color:rgba(255,255,255,0.9);margin-top:10px;">Password Reset</p>
    </div>
    <div style="padding:40px 30px;">
    <h2 style="color:#1e293b;margin-top:0;">Reset your password</h2>
    <p style="color:#64748b;line-height:1.7;">Click the button below to reset your password:</p>
    <div style="text-align:center;margin:35px 0;">
    <a href="{$resetLink}" style="display:inline-block;background:linear-gradient(135deg,#22c55e 0%,#149b93 100%);color:#fff;text-decoration:none;padding:16px 48px;border-radius:10px;font-weight:600;font-size:16px;">Reset Password</a>
    </div>
    <p style="color:#94a3b8;font-size:14px;">This link expires in 24 hours. If you didn't request this, ignore this email.</p>
    </div>
    <div style="background:#f8fafc;padding:20px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© {$year} {$brandName}</p>
    </div></div></body></html>
    HTML;

    sendEmail($email, 'Reset your password - ' . MAIL_FROM_NAME, $html);

    jsonResponse(['message' => 'If an account with that email exists, a reset link has been sent.']);
}

function handleResetPassword(): void {
    $data = getRequestBody();
    $token = $data['token'] ?? '';
    $newPassword = $data['password'] ?? '';

    if (!$token) {
        jsonResponse(['error' => 'Reset token is required'], 400);
    }
    if (!isValidPassword($newPassword)) {
        jsonResponse(['error' => 'Password must be at least 8 characters with uppercase, lowercase, and number'], 400);
    }

    $db = Database::getConnection();

    $stmt = $db->prepare("SELECT * FROM password_resets WHERE token = ? AND used = 0 AND expires_at > NOW()");
    $stmt->execute([$token]);
    $reset = $stmt->fetch();

    if (!$reset) {
        jsonResponse(['error' => 'Invalid or expired reset token'], 400);
    }

    // Update password
    $passwordHash = password_hash($newPassword, PASSWORD_BCRYPT, ['cost' => BCRYPT_COST]);
    $stmt = $db->prepare("UPDATE users SET password_hash = ? WHERE email = ?");
    $stmt->execute([$passwordHash, $reset['email']]);

    // Mark token as used
    $stmt = $db->prepare("UPDATE password_resets SET used = 1 WHERE id = ?");
    $stmt->execute([$reset['id']]);

    // Invalidate all sessions for this user
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([$reset['email']]);
    $user = $stmt->fetch();
    if ($user) {
        $stmt = $db->prepare("DELETE FROM sessions WHERE user_id = ?");
        $stmt->execute([$user['id']]);
    }

    jsonResponse(['message' => 'Password has been reset successfully']);
}

function handleMagicLink(): void {
    $data = getRequestBody();
    $email = trim($data['email'] ?? '');

    if (!isValidEmail($email)) {
        jsonResponse(['error' => 'Invalid email'], 400);
    }

    $db = Database::getConnection();

    // Check if user exists
    $stmt = $db->prepare("SELECT id FROM users WHERE email = ?");
    $stmt->execute([strtolower($email)]);
    $user = $stmt->fetch();

    if (!$user) {
        // Don't reveal non-existence
        jsonResponse(['message' => 'If an account exists, a magic link has been sent.']);
    }

    // Delete old magic links
    $stmt = $db->prepare("DELETE FROM magic_links WHERE email = ?");
    $stmt->execute([strtolower($email)]);

    $token = generateToken();
    $expiresAt = date('Y-m-d H:i:s', time() + 3600); // 1 hour

    $stmt = $db->prepare("INSERT INTO magic_links (id, email, token, expires_at) VALUES (?, ?, ?, ?)");
    $stmt->execute([Database::generateUUID(), strtolower($email), $token, $expiresAt]);

    $magicLink = rtrim(SITE_URL, '/') . "/login?magic_token=" . urlencode($token);
    $brandName = htmlspecialchars(MAIL_FROM_NAME, ENT_QUOTES, 'UTF-8');
    $year = date('Y');
    $html = <<<HTML
    <!DOCTYPE html><html><body style="font-family:Arial,sans-serif;margin:0;padding:0;background:#f5f7f8;">
    <div style="max-width:600px;margin:40px auto;background:#fff;border-radius:12px;overflow:hidden;box-shadow:0 4px 20px rgba(0,0,0,0.08);">
    <div style="background:linear-gradient(135deg,#22c55e 0%,#149b93 100%);padding:40px 20px;text-align:center;">
    <h1 style="color:#fff;margin:0;font-size:28px;">💰 {$brandName}</h1>
    <p style="color:rgba(255,255,255,0.9);margin-top:10px;">Magic Link Login</p>
    </div>
    <div style="padding:40px 30px;">
    <h2 style="color:#1e293b;margin-top:0;">Sign in to your account</h2>
    <p style="color:#64748b;line-height:1.7;">Click the button below to sign in:</p>
    <div style="text-align:center;margin:35px 0;">
    <a href="{$magicLink}" style="display:inline-block;background:linear-gradient(135deg,#22c55e 0%,#149b93 100%);color:#fff;text-decoration:none;padding:16px 48px;border-radius:10px;font-weight:600;font-size:16px;">Sign In</a>
    </div>
    <p style="color:#94a3b8;font-size:14px;">This link expires in 1 hour.</p>
    </div>
    <div style="background:#f8fafc;padding:20px;text-align:center;border-top:1px solid #e2e8f0;">
    <p style="color:#94a3b8;font-size:12px;margin:0;">© {$year} {$brandName}</p>
    </div></div></body></html>
    HTML;

    sendEmail($email, 'Your login link - ' . MAIL_FROM_NAME, $html);

    jsonResponse(['message' => 'If an account exists, a magic link has been sent.']);
}

function handleVerifyMagicLink(): void {
    $token = $_GET['token'] ?? '';

    if (!$token) {
        jsonResponse(['error' => 'Token is required'], 400);
    }

    $db = Database::getConnection();

    $stmt = $db->prepare("SELECT * FROM magic_links WHERE token = ? AND used = 0 AND expires_at > NOW()");
    $stmt->execute([$token]);
    $link = $stmt->fetch();

    if (!$link) {
        jsonResponse(['error' => 'Invalid or expired magic link'], 400);
    }

    // Mark as used
    $stmt = $db->prepare("UPDATE magic_links SET used = 1 WHERE id = ?");
    $stmt->execute([$link['id']]);

    // Get user
    $stmt = $db->prepare("SELECT id, email, email_verified FROM users WHERE email = ?");
    $stmt->execute([$link['email']]);
    $user = $stmt->fetch();

    if (!$user) {
        jsonResponse(['error' => 'User not found'], 404);
    }

    // Verify email if not already
    if (!$user['email_verified']) {
        $stmt = $db->prepare("UPDATE users SET email_verified = 1 WHERE id = ?");
        $stmt->execute([$user['id']]);
    }

    // Generate JWT
    $jwt = generateJWT($user['id'], $user['email']);

    storeSession($user['id'], $jwt);

    jsonResponse([
        'user' => [
            'id' => $user['id'],
            'email' => $user['email'],
            'email_verified' => true,
        ],
        'token' => $jwt,
    ]);
}
