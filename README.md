# EduJung Co. Ltd. Website

A full-stack website clone for EduJung Co. Ltd. built with:

- **Frontend:** React + TypeScript + Vite + Tailwind CSS
- **Backend:** Node.js + Express + TypeScript
- **Database:** MongoDB + Mongoose
- **Email:** Resend
- **Image Storage:** Cloudinary (optional) / local uploads

## Folder Structure

```
EDUJUNG WEBSITE/
├── client/          # React public site & admin dashboard
├── server/          # Express API
├── logo.png         # Company logo
└── README.md
```

## Quick Start

### 1. Install dependencies

```bash
npm install
```

> **Windows/OneDrive users:** If root install fails with `EPERM` because a file is locked, run `npm install --ignore-scripts` at the root to install the `concurrently` helper (server and client dependencies must already be installed), then seed and run as shown below.

If you still need to install server/client dependencies manually:

```bash
npm install --prefix server
npm install --prefix client
```

### 2. Configure environment

Copy `server/.env.example` to `server/.env` and fill in your values.
`MONGODB_URI` and `JWT_SECRET` are required in production. Use
`MONGODB_DB` to select the database (defaults to `edujung`).

### 3. Seed the database (one-time)

```bash
npm run seed --prefix server
```

Default admin: `admin@edujung.com` / `admin123`

### 4. Run development servers

You can start both the API and the client with a single command from the project root:

```bash
npm run dev
```

Or start them separately:

```bash
# Terminal 1 - API (http://localhost:5000)
npm run dev --prefix server

# Terminal 2 - Client (http://localhost:5173)
npm run dev --prefix client
```

Open http://localhost:5173 to view the site.
Open http://localhost:5173/admin to access the admin dashboard.

> **Note:** If you see "Failed to load page", make sure MongoDB is running and the server is started as shown above.

## Production Deployment

The production server hosts both the API and the compiled React site:

```bash
npm install
npm run build
npm run seed
npm start
```

Configure these variables in the hosting provider's environment settings:

```dotenv
NODE_ENV=production
MONGODB_URI=mongodb+srv://USER:PASSWORD@HOST/?retryWrites=true&w=majority
MONGODB_DB=edujung
JWT_SECRET=use-a-long-random-secret
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=use-a-strong-password
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
RESEND_API_KEY=
RESEND_FROM_EMAIL=noreply@your-verified-domain.com
RESEND_TO_EMAIL=info@example.com
```

The hosting provider should supply `PORT`; the app defaults to `5000` when it
does not. Leave `CORS_ORIGIN` blank for the combined deployment. If the frontend
is hosted separately, set `CORS_ORIGIN` to its public URL (multiple values can be
comma-separated) and set `VITE_API_BASE` during the client build to the API URL
ending in `/api`.

Run `npm run seed` once for a new database, then remove `ADMIN_PASSWORD` from the
runtime environment if it is no longer needed. Never commit `server/.env`.

## Admin Dashboard

Login at `/admin/login`. From the dashboard you can edit every page and all content sections. Images can be uploaded to Cloudinary when credentials are provided; otherwise they are stored locally in the `uploads` folder.
