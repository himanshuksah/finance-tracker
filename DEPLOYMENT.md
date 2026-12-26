# Self-Hosted Deployment Guide (Any Domain)

This guide is for Hostinger and compatible Apache/PHP/MySQL hosting. It deploys the app and PHP API at the **web root** of an **HTTPS domain or subdomain**, for example `https://finance.example.com` (do not deploy inside a subfolder like `https://example.com/finance-tracker/`). The frontend calls `/api` on that same origin, so changing the domain later does not require rebuilding the frontend.

## Requirements

- PHP 8.1 or newer with `pdo_mysql`, `openssl`, `mbstring`, and `json`
- MySQL or a compatible MariaDB server
- Apache with `mod_rewrite` and `.htaccess` overrides enabled
- HTTPS enabled for the domain
- PHP `mail()` configured if you want verification, password-reset, or magic-link emails
- Node.js and npm on your computer to build the frontend

The included `public/.htaccess` is copied into `dist/.htaccess` by the build. It sends browser routes to the React app and leaves `/api` requests for the PHP router. The included `api/.htaccess` handles those API routes.

## 1. Create the MySQL database

1. Create a database and a dedicated database user in your hosting panel.
2. Grant that user access only to this app's database.
3. Import `api/database.sql` through phpMyAdmin or the MySQL command line.
4. If the host does not allow the SQL file to create databases, create `finance_tracker` first and remove the first two `CREATE DATABASE` and `USE` lines from your import copy.

Do not use a shared or passwordless database account on a public server.

## 2. Add private API settings

Copy `api/config.example.php` to `api/config.local.php`. Edit `config.local.php` on your computer or hosting file manager with the database values and your exact HTTPS site address (no trailing slash), such as `https://finance.example.com`. Set these values:

- `DB_HOST`, `DB_NAME`, `DB_USER`, and `DB_PASS`
- `JWT_SECRET`
- `SITE_URL`
- `MAIL_FROM_NAME` and `MAIL_FROM_EMAIL`

Generate a new signing key for this installation:

```sh
php -r "echo bin2hex(random_bytes(32)), PHP_EOL;"
```

Copy that output into `JWT_SECRET`. Never reuse a sample key or commit `config.local.php`. The application rejects an empty database password for non-localhost deployments.

The current code sends mail with PHP `mail()`; it does not use the SMTP_HOST/SMTP_PORT/SMTP_USERNAME/SMTP_PASSWORD settings. Configure the host's mail transport and test delivery, or add an SMTP mailer before relying on email features.

## 3. Build and upload

From the project root on your computer:

```sh
npm ci
npm run build
```

Upload the **contents** of `dist/` to the domain's document root (often `public_html/`). Upload the full `api/` directory next to the frontend files. Then upload your private `api/config.local.php` into the server's `api/` directory over a private method. Do not add it to GitHub.

Expected layout:

```text
public_html/
├── index.html
├── .htaccess                 # included in dist/
├── assets/
├── manifest.webmanifest
├── favicon.svg
├── icon-192.png
├── icon-512.png
└── api/
    ├── .htaccess
    ├── config.php
    ├── config.example.php
    ├── config.local.php      # private; not in the public source
    ├── config_validation.php
    ├── db.php
    ├── helpers.php
    ├── index.php
    └── routes/
```

The `dist/.htaccess` file handles browser page refreshes and leaves `/api` requests alone. The `api/.htaccess` file sends API requests to `api/index.php`. If the host blocks `.htaccess` or `mod_rewrite`, ask the host panel to enable Apache overrides or use an equivalent Apache rewrite configuration.

## 4. Set permissions

- Directories: usually `755`
- Public static files and PHP files: usually `644`
- `api/config.local.php`: `600` where supported, otherwise the narrowest permission PHP requires

Never use `777`. Keep the private settings file inside `api/`, where the supplied `.htaccess` denies direct requests.

## 5. Create the first app account and verify

There is no built-in app username or password. Open the site's **Sign Up** page and create an account with an email address and a password containing at least 8 characters, including an uppercase letter, a lowercase letter, and a number.

Then test sign-in, create and remove a test transaction, budget, and recurring entry, change currency, refresh `/login`, sign out, and test password reset and email links. Email-dependent features require a working mail transport. Do not use real financial information until the deployment has been checked.

## 6. Change the domain later

For another same-domain deployment, update only `SITE_URL` in the private `api/config.local.php`, for example:

```php
define('SITE_URL', 'https://your-new-domain.example');
```

Upload the updated private config. Since the frontend uses the relative `/api` path, no frontend rebuild is needed. Keep HTTPS enabled.

This package assumes the frontend and API use the same origin. Hosting them on separate domains requires extra CORS configuration and is not covered by this one-setting setup.

## Troubleshooting

### Refreshing `/login` or another page gives a 404

Confirm `dist/.htaccess` reached the document root and Apache rewrite/override support is enabled.

### API says setup is incomplete

Confirm `api/config.local.php` exists on the server and its required values are filled in. Never paste private values into public issues.

### API reports a database connection error

Check the database host, name, user, password, grants, and the PHP `pdo_mysql` extension.

### API returns 404

Confirm `api/.htaccess` and `api/index.php` were uploaded and Apache allows overrides.

### Email does not arrive

This version uses PHP `mail()`, not authenticated SMTP. Check the host's outgoing mail setup and sender address.
