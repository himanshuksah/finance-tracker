# Finance Tracker

A personal finance and budgeting web app maintained by **Technical Himanshu**.

Website: [www.technicalhimanshu.in](https://www.technicalhimanshu.in)

Finance Tracker is designed to run on hosting you control. The browser app talks to a PHP API on the same domain, and the API stores account and finance records in the MySQL database you configure. The app does not require a third-party managed backend.

## Features

- Email/password accounts, password reset, and email verification
- Transactions for income and expenses
- Category budgets and recurring transaction records
- Dashboard summaries and spending charts
- Currency preferences and light/dark themes
- Installable web-app manifest and device icons

## Technology

- React, TypeScript, Vite, and Tailwind CSS
- PHP 8.1+ API
- MySQL with PDO MySQL
- Apache rewrite rules for API and single-page app paths

## Run locally

For the complete local PHP/MySQL setup, follow [LOCAL_SETUP.md](LOCAL_SETUP.md). It covers Apache, database import, private configuration, building, and signing up for your own account. There is no shared default username or password.

`npm run dev` is only a frontend preview; it does not run PHP or MySQL.

## Build for hosting

```sh
npm ci
npm run build
```

Upload the **contents** of `dist/` (including its generated `.htaccess`) to your website's document root and upload `api/` to the matching `/api/` folder. Follow [DEPLOYMENT.md](DEPLOYMENT.md) for database setup, private configuration, Apache rules, permissions, and verification.

## Checks

```sh
npm run build
npm run test:php
```

## Private configuration

Never commit live database passwords, signing keys, or mail credentials. Copy `api/config.example.php` to `api/config.local.php`, fill in the private values on your own server, and keep the local settings out of version control. This public source package contains no `.env` files, editor metadata, or live database, signing, or mail credentials. The React app defaults to the same-domain `/api` address. This release expects the frontend and API to share one origin. Never put private credentials in a `VITE_` variable because frontend values are included in the browser bundle. Generate a new JWT signing key for every deployment; do not reuse a sample or another site's key.

The current email sender uses PHP's `mail()` function. It does not log in to an SMTP server; the hosting provider must have its mail transport configured, or the code must be changed to use an SMTP library.

## Customization

You can rebrand and adapt this project for your own deployment from a few central files:

- **Branding, contact, and social links:** Edit `src/lib/siteConfig.ts` (and page metadata in `index.html`). Set `showSampleTestimonials: true` in `src/lib/siteConfig.ts` only after replacing the sample reviews in `src/pages/Landing.tsx` with real feedback.
- **Currencies and categories:** Edit `src/lib/constants.ts`. If you add or remove currency codes, also define `ALLOWED_CURRENCIES` in `api/config.local.php` so the PHP API accepts them.
- **Email sender name:** Set `MAIL_FROM_NAME` and `MAIL_FROM_EMAIL` in `api/config.local.php`; transactional email templates automatically use `MAIL_FROM_NAME`.
- **Legal pages:** Update the pages in `src/pages/` (`PrivacyPolicy.tsx`, `CookiePolicy.tsx`, `TermsAndConditions.tsx`, `Disclaimer.tsx`, `DMCA.tsx`) to match your hosting setup.

## Data and deployment responsibility

This repository supplies the application code. Each operator chooses the hosting provider, database, backups, TLS certificate, and operational security settings. The operator controls user data and must adapt the included privacy, cookie, and legal pages to the actual deployment and applicable requirements. The included pages are starting-point copy, not legal advice or a compliance certification.

## Public release

This project is released under the [MIT License](LICENSE). Keep the license notice with copies and substantial portions of the software.

## Maintainer

**Technical Himanshu** — [www.technicalhimanshu.in](https://www.technicalhimanshu.in)