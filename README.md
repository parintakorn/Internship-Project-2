# E-commerce Platform (Internship Project)

A full-stack e-commerce application developed as an internship project. The repository is organized into a React frontend and a Node.js/Express backend.

## Main features

Based on the implemented API routes and project structure:
- User authentication
- Product browsing and product management
- Shopping cart and order management
- Payment workflows and QR-code generation
- Promotions and promotional banners
- Admin endpoints and warehouse/ingredient-related functions
- Image upload handling

Some integrations (such as LINE LIFF and Firebase) are present in the frontend dependencies and may require local provider configuration.

## Tech stack

**Frontend**
- React 19
- Vite
- React Router
- Axios
- Firebase client SDK
- LINE LIFF
- QR-code and PDF/export utilities

**Backend**
- Node.js
- Express 5
- PostgreSQL (`pg`)
- JWT
- Multer

## Repository structure

```text
.
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── public/
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── src/
    ├── public/
    └── package.json
```

## Run locally

### 1. Backend

```bash
cd backend
npm install
```

Copy `.env.example` to `.env`, then set the PostgreSQL connection values and a strong unique `JWT_SECRET`. Create the database named in `DB_NAME`.

```bash
npm run dev
```

The API defaults to port 3000. The database initialization code creates application tables on startup; review it before connecting to an existing database.

### 2. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Configure the required Vite environment variables locally. Browser-exposed variables must not contain private credentials.

## Security

- Never commit `.env` files, access tokens, private keys, or production credentials.
- Frontend variables prefixed with `VITE_` are public after build.
- Use separate credentials for local development and production.
- The Firebase web API key is client-side configuration, not a private secret; restrict its allowed HTTP referrers and review Firebase Authentication and database/storage security rules.
- Do not use real customer data when demonstrating this project publicly.

## Project context

This repository represents an internship project. Provider credentials, deployment settings, and production data are intentionally not included.
