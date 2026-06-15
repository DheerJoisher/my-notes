# Notes App

A full-stack MERN notes application built with React, Vite, Node.js, Express, MongoDB Atlas, and Tailwind CSS.

## Features

- User registration and login with JWT authentication
- Create, read, update, and delete personal notes
- Protect note routes so users only access their own notes
- Axios HTTP client with automatic auth header injection
- Responsive UI with Tailwind CSS
- Deployment-ready backend using environment variables and PM2

## Folder Structure

```
notes-app/
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   ├── vite.config.js
│   └── index.html
├── ecosystem.config.js
├── nginx.sample.conf
└── README.md
```

## Installation

### Backend

1. Open a terminal in `backend/`
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Fill in `MONGO_URI` and `JWT_SECRET`.

### Frontend

1. Open a terminal in `frontend/`
2. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
MONGO_URI=<your-mongodb-atlas-connection-string>
JWT_SECRET=<your-jwt-secret>
CORS_ORIGIN=http://localhost:3000
```

### Frontend (`frontend/.env`)

```env
VITE_API_URL=http://localhost:5000/api
```

## Running Locally

### Start backend

```bash
cd backend
npm run dev
```

### Start frontend

```bash
cd frontend
npm run dev
```

Open the frontend at `http://localhost:3000`.

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login and receive a JWT token
- `GET /api/auth/me` - Get the authenticated user's profile

### Notes

- `GET /api/notes` - Get all notes for the authenticated user
- `GET /api/notes/:id` - Get a single note by ID
- `POST /api/notes` - Create a new note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

## Deployment

### EC2 / Nginx

1. Clone the repository on EC2.
2. Install Node.js and npm.
3. Install PM2 globally:
   ```bash
   npm install -g pm2
   ```
4. Install backend dependencies:
   ```bash
   cd backend
   npm install
   ```
5. Create `.env` with production values.
6. Start the backend with PM2:
   ```bash
   pm2 start ../ecosystem.config.js
   ```
7. Build the frontend:
   ```bash
   cd ../frontend
   npm install
   npm run build
   ```
8. Copy `frontend/dist` to your web root, or serve with Nginx.
9. Use the provided `nginx.sample.conf` as a reverse proxy configuration.

## Deployment Readiness

- Backend listens on `process.env.PORT`
- CORS origin is configurable via `CORS_ORIGIN`
- Includes PM2 `ecosystem.config.js`
- Includes sample Nginx reverse proxy config
- Frontend is buildable with Vite and can be served separately
