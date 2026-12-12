# Frontend

React single-page application built with Vite.

## Stack
- React
- Vite
- React Router
- Axios
- Firebase client SDK
- LINE LIFF
- QR-code and PDF/export utilities

## Local setup
1. Install Node.js.
2. From this directory, run `npm install`.
3. Configure the required frontend environment variables in a local `.env` file (Vite variables must use the `VITE_` prefix).
4. Run `npm run dev` to start the development server.
5. Run `npm run build` to create a production build.

Do not put private server credentials or secrets in frontend environment variables. Values prefixed with `VITE_` are bundled into the browser and are public.
