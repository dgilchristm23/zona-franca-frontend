# Zona Franca Parque Central - Frontend (demo)

This is a Vite + React demo frontend that calls the backend at the
environment variable `VITE_API_BASE`.

**Quick start**

1. Copy `.env.example` to `.env` and edit the values if necessary (for
   example, adjust `VITE_API_BASE` to point at your backend during local
   development).
2. Install dependencies:

   ```bash
   npm install
   ```

3. Run the development server:

   ```bash
   npm run dev
   ```

**Deploy**

When you deploy to Vercel, set the following environment variables:

- `VITE_API_BASE` – The public URL of your backend (for example, the Render
  service URL)
- `VITE_PUBLIC_BASE_URL` – The public URL of your Vercel deployment (this is
  optional if you don't use share links from the frontend)

For Vercel you typically set the build command to `npm run build` and set
the output directory to `dist`.
