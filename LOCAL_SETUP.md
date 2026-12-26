# Local Setup (XAMPP, MAMP, or Apache/PHP/MySQL)

This runs the complete app on one computer at `http://localhost`. It uses Apache for the website and PHP API, plus a local MySQL database. The local HTTP exception is limited to loopback hosts (`localhost`, `127.0.0.1`, and `::1`); public deployments must use HTTPS.

## What you need

- XAMPP on Windows/Linux, MAMP on macOS, or Apache + PHP + MySQL/MariaDB installed separately
- PHP 8.1+ with `pdo_mysql`, `openssl`, `mbstring`, and `json`
- Apache `mod_rewrite` and `.htaccess` overrides enabled
- Node.js and npm

`npm run dev` alone only previews the frontend; it does not start PHP or MySQL. Follow all steps below for login and saved finance data.

## 1. Start Apache and MySQL

Open the local server control panel and start **Apache** and **MySQL**. On XAMPP the website folder is commonly `C:\xampp\htdocs`; on MAMP it is commonly `/Applications/MAMP/htdocs`. Place the app at the **web root** (not inside a subfolder like `htdocs/finance-tracker/`), because the frontend and `.htaccess` route requests to `/api` at the root.

If your local Apache uses a non-default port (such as MAMP's `8888`), include that port in `SITE_URL` (for example, `http://localhost:8888`).

Make sure Apache permits `.htaccess` and has `mod_rewrite` enabled.

## 2. Build the browser app

In a terminal, open the downloaded project folder and run:

```sh
npm ci
npm run build
```

The completed frontend is in `dist/`. The build copies the app's root-route rules to `dist/.htaccess`.

## 3. Create the local database

1. Open the local phpMyAdmin page from your stack's control panel.
2. Import `api/database.sql` (it creates and selects the `finance_tracker` database).
3. If your local MySQL user cannot create databases, create `finance_tracker` in phpMyAdmin first and remove the first two `CREATE DATABASE` and `USE` lines from an import copy.

## 4. Configure the PHP API

Make a private copy of the example settings:

```sh
cp api/config.example.php api/config.local.php
```

On Windows Command Prompt, use `copy api\config.example.php api\config.local.php`. Edit `api/config.local.php` for the local MySQL installation. Typical XAMPP defaults are shown below; if you set a MySQL password, use it instead of the empty one. These database defaults are for a computer that is not exposed to the internet—never use an empty database password on a public server.

```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'finance_tracker');
define('DB_USER', 'root');
define('DB_PASS', '');
define('SITE_URL', 'http://localhost');
define('MAIL_FROM_NAME', 'Finance Tracker (Local)');
define('MAIL_FROM_EMAIL', 'noreply@localhost');
```

Generate a unique JWT signing key and paste the output into `JWT_SECRET`:

```sh
php -r "echo bin2hex(random_bytes(32)), PHP_EOL;"
```

If `php` is not on your command path, run the PHP executable inside XAMPP/MAMP's PHP folder. Do not commit `api/config.local.php`; `.gitignore` excludes it.

## 5. Copy the app to Apache

Copy the **contents** of `dist/` into the Apache document root, and copy the project's full `api/` folder next to those frontend files. Also copy your private `api/config.local.php` into that `api/` folder. The final layout should look like this:

```text
htdocs/
├── index.html
├── .htaccess
├── assets/
└── api/
    ├── .htaccess
    ├── config.php
    ├── config.local.php
    ├── config_validation.php
    ├── db.php
    ├── helpers.php
    ├── index.php
    └── routes/
```

## 6. Open the app and create your login

Visit `http://localhost`, choose **Sign Up**, and create your own email/password account. There is no preset admin or demo login. The password must be at least 8 characters and include an uppercase letter, a lowercase letter, and a number.

You can now sign in and use the local database. Local stacks often do not send email by default, so verification, password-reset, and magic-link messages need a separate mail setup; PHP `mail()` is used by this version, not SMTP credentials.

## Local-only safety

- Keep the app on your own computer; do not expose this HTTP local setup to the internet or a shared network.
- The blank database password example is only for local loopback development. Use a dedicated database user and a strong password on any public host.
- Do not put real financial data into a test installation until you have secured the machine and verified backups.
- For public hosting, switch to an HTTPS domain and follow [DEPLOYMENT.md](DEPLOYMENT.md).

## Troubleshooting

- **Apache shows a 404 after refreshing a page:** check that `dist/.htaccess` was copied and `mod_rewrite`/`.htaccess` overrides are enabled.
- **API setup incomplete:** verify `api/config.local.php` exists beside `api/config.php` and the required values are filled.
- **Database connection error:** check that MySQL is running and the DB host/name/user/password match your local stack.
- **API 404:** ensure the `api/` folder was copied beside `index.html` and its `.htaccess` file is present.
- **Email not delivered:** local PHP installations usually need mail transport configured; email flows will not deliver until it is.
