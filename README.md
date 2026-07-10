# Parental Legacy & Life Factors Calculator

A full-stack web application that calculates seven life factors from a user's date of birth, compares maternal vs paternal influence, visualizes results with charts, and supports authenticated access with JWT.

## Features

- **Life factor calculator** — 7 factors with Mother / Father / Total values (grand total = 100)
- **Odd/even day logic** — odd birth days favor Mother; even days favor Father
- **Authentication** — register, login, logout with JWT
- **Secure refresh tokens** — stored in HTTP-only cookies
- **Protected routes** — calculator requires login
- **Charts** — Mother vs Father comparison (Recharts)
- **Exports** — PDF (with chart) and CSV + chart image (ZIP)
- **Themes** — light and dark mode
- **Responsive UI** — desktop and mobile friendly

## Tech Stack

| Layer | Technologies |
|-------|----------------|
| Frontend | React 19, TypeScript, Vite, React Router, SCSS, Recharts, jsPDF |
| Backend | Node.js, Express 5, JWT, bcrypt, cookie-parser |
| Auth | Access token (localStorage) + refresh token (HTTP-only cookie) |

## Project Structure

```
Life-Factors-Calculator/
├── frontend/          # React + Vite app
│   ├── src/
│   │   ├── api/       # API client & auth requests
│   │   ├── components/
│   │   ├── context/   # Auth & theme providers
│   │   ├── pages/     # Login, Register, Calculator
│   │   └── utils/     # Calculator logic, exports, validation
│   └── dist/          # Production build output
├── backend/           # Express API
│   ├── src/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── routes/
│   │   ├── services/
│   │   └── store/     # User persistence (JSON file)
│   └── data/          # users.json (auto-created)
└── README.md
```

## Prerequisites

- **Node.js** 18+ (Node 20+ recommended)
- **npm** 9+

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
cd Life-Factors-Calculator
```

### 2. Backend setup

```bash
cd backend
npm install
```

Create environment file:

```bash
cp .env.example .env
```

Default `backend/.env`:

```env
PORT=5000
CLIENT_URL=http://localhost:5173
JWT_ACCESS_SECRET=change-this-access-secret-in-production
JWT_REFRESH_SECRET=change-this-refresh-secret-in-production
ACCESS_TOKEN_EXPIRES_IN=15m
REFRESH_TOKEN_EXPIRES_IN=7d
```

Start the API:

```bash
npm run dev
```

API runs at: **http://localhost:5000**

### 3. Frontend setup

Open a new terminal:

```bash
cd frontend
npm install
```

Create environment file:

```bash
cp .env.example .env
```

Default `frontend/.env`:

```env
VITE_API_URL=/api
```

> In development, Vite proxies `/api` to `http://localhost:5000`.

Start the frontend:

```bash
npm run dev
```

App runs at: **http://localhost:5173**

## Usage Flow

1. Open **http://localhost:5173**
2. Click **Create account** and register
3. Sign in on the login page
4. Enter your **date of birth** on the calculator
5. View results, chart, and download PDF / CSV reports
6. Use **Logout** when finished

## Available Scripts

### Frontend (`frontend/`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start Vite dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint |

### Backend (`backend/`)

| Command | Description |
|---------|-------------|
| `npm run dev` | Start API with nodemon (auto-reload) |
| `npm start` | Start API in production mode |
| `npm run test:e2e` | Run auth end-to-end tests (API must be running) |

## API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/health` | No | Health check |
| `POST` | `/api/auth/register` | No | Create account |
| `POST` | `/api/auth/login` | No | Login (sets refresh cookie) |
| `POST` | `/api/auth/refresh` | Cookie | Refresh access token |
| `GET` | `/api/auth/me` | Bearer | Get current user |
| `POST` | `/api/auth/logout` | Optional | Logout and clear cookie |

### Example register request

```bash
curl -X POST http://localhost:5000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"name\":\"John Doe\",\"email\":\"john@example.com\",\"password\":\"secret12\"}"
```

## Environment Variables

### Backend

| Variable | Description | Example |
|----------|-------------|---------|
| `PORT` | API port | `5000` |
| `CLIENT_URL` | Frontend URL for CORS | `http://localhost:5173` |
| `JWT_ACCESS_SECRET` | Access token secret | Strong random string |
| `JWT_REFRESH_SECRET` | Refresh token secret | Strong random string |
| `ACCESS_TOKEN_EXPIRES_IN` | Access token TTL | `15m` |
| `REFRESH_TOKEN_EXPIRES_IN` | Refresh token TTL | `7d` |

### Frontend

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | API base URL | `/api` (dev) or `https://api.example.com/api` (prod) |

## Production Build

### Frontend

```bash
cd frontend
cp .env.production.example .env.production
# Set VITE_API_URL to your production API URL
npm run build
```

Deploy the `frontend/dist/` folder to a static host (Vercel, Netlify, Nginx, etc.).

### Backend

```bash
cd backend
npm ci --omit=dev
NODE_ENV=production npm start
```

**Production checklist:**

- Use HTTPS on both frontend and API
- Set strong `JWT_ACCESS_SECRET` and `JWT_REFRESH_SECRET`
- Set `CLIENT_URL` to your production frontend domain
- Back up `backend/data/users.json` or migrate to a database
- Use a process manager (PM2, Docker, Railway, Render)

## Testing

With the backend running:

```bash
cd backend
npm run test:e2e
```

This verifies: register → login → `/me` → refresh → logout.

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Login returns 401 | Register first, or restart backend if users were lost |
| API not reachable | Ensure backend is running on port 5000 |
| CORS errors | Check `CLIENT_URL` in `backend/.env` matches frontend URL |
| Cookie not set | Use `credentials: 'include'` (already configured) and same-site/proxy setup |
| TypeScript IDE errors | Reload VS Code window or restart TS server |

## License

ISC
