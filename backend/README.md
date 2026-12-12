# Backend API

Node.js and Express API for the e-commerce application.

## Stack
- Node.js and Express
- PostgreSQL via `pg`
- JWT-based authentication
- Multer for file uploads
- QR-code generation

## Local setup
1. Install a supported Node.js version.
2. From this directory, run `npm install`.
3. Copy `.env.example` to `.env`.
4. Set the PostgreSQL connection values and a strong, unique `JWT_SECRET`.
5. Create or select the PostgreSQL database named in `DB_NAME`.
6. Run `npm run dev` for development or `npm start` to start the API.

The server initializes the application's database tables on startup. Review `config/database.js` before running it against an existing database.

## Notes
- Keep `.env` private; it is excluded by the repository's ignore rules.
- Configure any third-party credentials locally and never commit them.
- The API currently mounts authentication, payment, admin, product, cart, order, promotion, banner, upload, and public ingredient routes.
